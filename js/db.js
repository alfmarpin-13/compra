// Capa de datos: Firebase Auth + Cloud Firestore con caché persistente.
// La app no habla con Firestore directamente: usa estas funciones.

import { EMAIL_DOMAIN, STORES_SEED, CAT } from "./data.js";
import { startOfDay, nameKey } from "./util.js";

export const FIREBASE_VERSION = "10.14.1";
// El SDK va dentro de la app (vendor/firebase, copiado del paquete npm oficial): no se ejecuta código de fuera.
const BASE = new URL("../vendor/firebase/", import.meta.url).href;
export const FIREBASE_URLS = [`${BASE}firebase-app.js`, `${BASE}firebase-auth.js`, `${BASE}firebase-firestore.js`];

let A, F, auth, db;
// ¿La copia local de Firestore se guarda en el dispositivo? Si no (sin «Recordarme» o el navegador no la deja),
// el historial se pide entero al servidor, porque no hay nada guardado de la vez anterior.
let persistente = false;
const REMEMBER_KEY = "compra.remember";
/** ¿Se entró sin «Recordarme»? Entonces no se deja nada guardado en el dispositivo. */
export const sinRecordar = () => { try { return localStorage.getItem(REMEMBER_KEY) === "0"; } catch (e) { return false; } };
/** La app instalada en la pantalla de inicio o un iPhone/iPad: una sola pestaña, y se fuerza (ver connect). */
const unaPestana = () => {
  try {
    return navigator.standalone === true || matchMedia("(display-mode: standalone)").matches
      || /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  } catch (e) { return true; }
};

export async function connect(config) {
  const [appMod, authMod, fsMod] = await Promise.all(FIREBASE_URLS.map((u) => import(u)));
  A = authMod; F = fsMod;
  const app = appMod.initializeApp(config);
  // initializeAuth sin «popupRedirectResolver»: getAuth() carga a escondidas un iframe de authDomain
  // (solo sirve para entrar con Google/Facebook) y no da la sesión hasta que termina; en el iPhone con
  // datos móviles eso tardaba 40-50 s. Solo usamos correo y contraseña, así que no hace falta.
  auth = A.initializeAuth(app, { persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence, A.browserSessionPersistence] });
  try {
    // En el iPhone con datos móviles, la conexión «en streaming» de Firestore puede quedarse colgada y tardar
    // 30-60 s en pasar a long polling: se usa long polling desde el principio. En la app instalada y en el
    // iPhone, caché de una sola pestaña (forceOwnership) para no esperar a coordinarse con pestañas que no
    // existen; en el ordenador, varias pestañas (con forceOwnership la primera dejaba de guardar sin avisar).
    // Sin «Recordarme», la caché va solo en memoria: no queda nada en el dispositivo al cerrar.
    const tabManager = unaPestana() ? F.persistentSingleTabManager({ forceOwnership: true }) : F.persistentMultipleTabManager();
    persistente = !sinRecordar();
    db = F.initializeFirestore(app, {
      experimentalForceLongPolling: true,
      localCache: persistente ? F.persistentLocalCache({ tabManager }) : F.memoryLocalCache(),
    });
  } catch (e) {
    persistente = false;
    console.warn("Sin caché persistente", e);
    db = F.getFirestore(app);
  }
}

/* ---------------- Sesión ---------------- */
export const emailFor = (user) => `${user}@${EMAIL_DOMAIN}`;
export const whoFromEmail = (email) => { const u = String(email || "").split("@")[0]; return u.charAt(0).toUpperCase() + u.slice(1); };

export function onUser(cb) { return A.onAuthStateChanged(auth, cb); }
export async function login(user, pass, remember) {
  try { localStorage.setItem(REMEMBER_KEY, remember ? "1" : "0"); } catch (e) {}
  await A.setPersistence(auth, remember ? A.browserLocalPersistence : A.browserSessionPersistence);
  return A.signInWithEmailAndPassword(auth, emailFor(user), pass);
}
/** ¿Quedan cambios sin subir? Espera hasta `ms` a que se suban; devuelve true si ya no queda nada pendiente. */
export async function subirPendiente(ms = 3000) {
  if (!db) return true;
  try { return await Promise.race([F.waitForPendingWrites(db).then(() => true), new Promise((r) => setTimeout(() => r(false), ms))]); }
  catch (e) { return true; }
}
/** Cierra la sesión y borra del dispositivo la copia local de Firestore (lista, despensa, historial),
 *  para que no quede nada legible en el iPhone. Después hay que recargar la app. */
export async function logout() {
  olvidarHistorial();
  try { localStorage.removeItem(REMEMBER_KEY); } catch (e) {}
  try { await A.signOut(auth); } catch (e) {}
  try { await F.terminate(db); await F.clearIndexedDbPersistence(db); } catch (e) { console.warn("No se pudo borrar la caché local", e); }
}

/* ---------------- Lectura en tiempo real ---------------- */
// Una categoría que la app no conoce (escrita por una versión más nueva o a mano) se ve como «Otros».
const ts = (v) => (v && typeof v.toMillis === "function" ? v.toMillis() : typeof v === "number" ? v : null);
function itemFrom(d) {
  const x = d.data({ serverTimestamps: "estimate" });
  return {
    id: d.id, productId: x.productId || null, name: x.name || "", category: CAT[x.category] ? x.category : "otros", storeId: x.storeId ?? null,
    addedBy: x.addedBy || "", addedAt: ts(x.addedAt), checked: !!x.checked, checkedAt: ts(x.checkedAt), checkedBy: x.checkedBy || null,
    local: d.metadata.hasPendingWrites,
  };
}
function productFrom(d) {
  const x = d.data({ serverTimestamps: "estimate" });
  return { id: d.id, name: x.name || "", nameKey: x.nameKey || nameKey(x.name), category: CAT[x.category] ? x.category : "otros", storeId: x.storeId ?? null, icon: x.icon ?? null, createdAt: ts(x.createdAt), createdBy: x.createdBy || null, local: d.metadata.hasPendingWrites };
}
function storeFrom(d) {
  const x = d.data();
  const kind = x.kind === "unique" || x.kind === "specialty" ? x.kind : "generic";
  const cats = kind === "specialty" && Array.isArray(x.cats) ? x.cats.filter((c) => CAT[c]) : [];
  return { id: d.id, name: x.name || d.id, kind, cats, order: typeof x.order === "number" ? x.order : 99, aliases: Array.isArray(x.aliases) ? x.aliases : [], icon: typeof x.icon === "string" ? x.icon : null };
}

/**
 * Se suscribe a tiendas, despensa, pendientes y tachados de hoy.
 * h: { stores(list), products(list), pending(list, changes), today(list), error(e) }
 */
export function subscribe(h) {
  const unsubs = [];
  const col = (n) => F.collection(db, n);
  let seeded = false;
  unsubs.push(F.onSnapshot(col("stores"), { includeMetadataChanges: false }, (s) => {
    if (s.empty && !s.metadata.fromCache && !seeded) { seeded = true; seedStores(); }
    h.stores(s.docs.map(storeFrom).sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)));
  }, h.error));
  unsubs.push(F.onSnapshot(col("products"), (s) => h.products(s.docs.map(productFrom), s.docChanges().filter((c) => c.type === "added").map((c) => ({ id: c.doc.id, local: c.doc.metadata.hasPendingWrites })), s.metadata.fromCache), h.error));
  unsubs.push(F.onSnapshot(F.query(col("items"), F.where("checked", "==", false)), (s) => {
    h.pending(s.docs.map(itemFrom), s.docChanges().filter((c) => c.type === "added").map((c) => ({ id: c.doc.id, local: c.doc.metadata.hasPendingWrites })), s.metadata.fromCache);
  }, h.error));

  // Tachados de hoy: se rehace la consulta al cambiar de día.
  let todayUnsub = null, todayStart = 0;
  const listenToday = () => {
    const s0 = startOfDay(Date.now());
    if (s0 === todayStart && todayUnsub) return false;
    todayStart = s0;
    if (todayUnsub) todayUnsub();
    todayUnsub = F.onSnapshot(F.query(col("items"), F.where("checkedAt", ">=", F.Timestamp.fromMillis(s0))),
      (s) => h.today(s.docs.map(itemFrom).filter((i) => i.checked)), h.error);
    return true;
  };
  listenToday();
  return {
    refreshDay: listenToday,
    stop() { unsubs.forEach((u) => u()); if (todayUnsub) todayUnsub(); },
  };
}

function seedStores() {
  const b = F.writeBatch(db);
  for (const s of STORES_SEED) b.set(F.doc(db, "stores", s.id), { name: s.name, kind: s.kind, order: s.order, aliases: s.aliases, ...(s.cats ? { cats: s.cats } : {}) });
  b.commit().catch((e) => {
    console.warn("No se pudieron crear las tiendas", e);
    // Reglas antiguas (sin «especialidad»): se crean como «única» para no quedarse sin tiendas.
    if (e && e.code === "permission-denied") batch(STORES_SEED.map((s) => ({ op: "set", col: "stores", id: s.id, data: { name: s.name, kind: s.kind === "specialty" ? "unique" : s.kind, order: s.order, aliases: s.aliases } })));
  });
}

/* ---------------- Historial (carga incremental) ---------------- */
const HIST_KEY = "compra.histSync";
/** Sin la copia local (al cerrar sesión se borra), el historial no puede pedir «solo lo nuevo»: se olvida la marca. */
export const olvidarHistorial = () => { try { localStorage.removeItem(HIST_KEY); } catch (e) {} };
/**
 * Devuelve lo tachado antes de hoy en los últimos 12 meses.
 * Lee primero de la caché local y luego pide al servidor solo lo nuevo desde la última vez,
 * para no gastar lecturas en cada apertura.
 */
export async function loadHistory() {
  const now = Date.now(), today = startOfDay(now), cutoff = now - 365 * 864e5;
  const col = F.collection(db, "items");
  const range = (from) => F.query(col, F.where("checkedAt", ">=", F.Timestamp.fromMillis(from)), F.where("checkedAt", "<", F.Timestamp.fromMillis(today)));
  const map = new Map();
  const add = (s) => s.docs.forEach((d) => { const i = itemFrom(d); if (i.checked) map.set(i.id, i); else map.delete(i.id); });
  let enCache = 0;
  try { const c = await F.getDocsFromCache(range(cutoff)); enCache = c.size; add(c); } catch (e) { /* caché vacía */ }
  let last = 0;
  try { last = +localStorage.getItem(HIST_KEY) || 0; } catch (e) {}
  // Margen de 3 días para lo que el otro teléfono tachó sin conexión y subió tarde. Si la caché no guarda nada
  // (recién entrado, caché en memoria o borrada), se piden los 12 meses: si no, el historial se quedaba en 3 días.
  const from = last && persistente && enCache ? Math.max(cutoff, last - 3 * 864e5) : cutoff;
  try {
    add(await F.getDocsFromServer(range(from)));
    try { localStorage.setItem(HIST_KEY, String(today)); } catch (e) {}
  } catch (e) { /* sin conexión: nos quedamos con la caché */ }
  return [...map.values()].filter((i) => i.checkedAt && i.checkedAt >= cutoff && i.checkedAt < today);
}

/** Borra de forma perezosa lo tachado hace más de 12 meses. Devuelve true si se ha podido comprobar. */
export async function pruneHistory() {
  const cutoff = Date.now() - 365 * 864e5;
  try {
    const s = await F.getDocs(F.query(F.collection(db, "items"), F.where("checkedAt", "<", F.Timestamp.fromMillis(cutoff)), F.limit(400)));
    if (s.empty) return true;
    const b = F.writeBatch(db);
    s.docs.forEach((d) => b.delete(d.ref));
    await b.commit();
    return true;
  } catch (e) { console.warn("No se pudo limpiar el historial", e); return false; }
}

/* ---------------- Escritura ----------------
   Las escrituras no se esperan: con la caché persistente se aplican al momento en local
   (y los listeners se disparan), y se suben al servidor cuando haya conexión. */
// Una escritura que el servidor rechaza no debe desaparecer en silencio: la app avisa (setOnFail).
let avisoFallo = null;
export const setOnFail = (f) => { avisoFallo = f; };
const fail = (e, chunk) => {
  console.warn("Error al guardar", e);
  const n = (chunk || []).map((o) => o.data && o.data.name).find(Boolean);
  if (avisoFallo) try { avisoFallo(n || null); } catch (x) {}
};
/** Los nombres se recortan al tamaño que admiten las reglas (80; tiendas, 40), en lugar de que la escritura se rechace. */
const MAXN = { items: 80, products: 80, stores: 40 };
function recorta(o) {
  const max = MAXN[o.col], n = o.data && o.data.name;
  if (!max || typeof n !== "string" || n.length <= max) return o;
  const name = n.slice(0, max).trim();
  const data = { ...o.data, name };
  if ("nameKey" in data) data.nameKey = nameKey(name);
  return { ...o, data };
}
// Las escrituras se pueden preparar antes de que Firebase esté listo (arranque instantáneo):
// las fechas van como marcas y se convierten al escribir; el lote espera a que haya sesión.
const T = (ms) => ({ __ts: ms });
const SERVER = { __server: true };
let readyResolve;
const ready = new Promise((r) => (readyResolve = r));
export const markReady = () => readyResolve();
/** Espera a que haya Firebase y sesión (para leer el historial sin adelantarse al arranque). */
export const whenReady = () => ready;
// Lo que se tocó antes de saber quién eres y resulta que no hay sesión no se sube después con otra cuenta.
let gen = 0;
export const descartarPendientes = () => { gen++; };
function conv(data) {
  if (!data) return data;
  const o = {};
  for (const [k, v] of Object.entries(data)) {
    o[k] = v && typeof v === "object" && "__ts" in v ? F.Timestamp.fromMillis(v.__ts) : v && v.__server ? F.serverTimestamp() : v;
  }
  return o;
}
const ID_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
/** Identificador como los de Firestore (20 caracteres aleatorios), sin necesitar Firebase cargado. */
export const newId = () => { const a = crypto.getRandomValues(new Uint8Array(20)); let id = ""; for (const x of a) id += ID_CHARS[x % 62]; return id; };

/** Lote de operaciones: ops = [{op:"set"|"update"|"delete", col, id, data}] */
/** Devuelve una promesa que dice si se ha guardado todo (true) o no (false). */
export function batch(ops) {
  ops = ops.map(recorta);
  const g = gen;
  return ready.then(() => {
    if (g !== gen) return false;
    const commits = [];
    for (let i = 0; i < ops.length; i += 450) {
      const b = F.writeBatch(db);
      for (const o of ops.slice(i, i + 450)) {
        const ref = F.doc(db, o.col, o.id);
        if (o.op === "set") b.set(ref, conv(o.data));
        else if (o.op === "update") b.update(ref, conv(o.data));
        else if (o.op === "delete") b.delete(ref);
      }
      const chunk = ops.slice(i, i + 450);
      commits.push(b.commit().then(() => true, (e) => {
        // Si las reglas de Firestore aún no conocen «createdBy» o las tiendas de especialidad (no se han pegado
        // las nuevas), se repite sin ello: no se pierde nada.
        const viejo = (o) => o.data && ("createdBy" in o.data || (o.col === "stores" && (o.data.kind === "specialty" || "cats" in o.data)));
        if (e && e.code === "permission-denied" && chunk.some(viejo)) {
          batch(chunk.map((o) => {
            if (!viejo(o)) return o;
            const { createdBy, cats, ...r } = o.data;
            if (r.kind === "specialty") r.kind = "unique";
            return { ...o, data: r };
          }));
          return false;
        }
        fail(e, chunk);
        return false;
      }));
    }
    return Promise.all(commits).then((r) => r.every(Boolean));
  });
}

export const itemData = (x) => ({
  productId: x.productId, name: x.name, category: x.category, storeId: x.storeId ?? null,
  addedBy: x.addedBy, addedAt: T(x.addedAt || Date.now()),
  checked: !!x.checked, checkedAt: x.checkedAt ? T(x.checkedAt) : null, checkedBy: x.checkedBy || null,
});
// Quién usa la app en este dispositivo («Alfonso» o «Mariluz»), para apuntar quién crea cada producto.
let yo = "";
export const setMe = (n) => { yo = n || ""; };
export const productData = (x, isNew) => {
  const d = { name: x.name, nameKey: nameKey(x.name), category: x.category, storeId: x.storeId ?? null, icon: x.icon ?? null, updatedAt: SERVER };
  if (isNew) { d.createdAt = SERVER; const by = x.createdBy || yo; if (by) d.createdBy = by; }
  return d;
};
export const checkData = (by) => ({ checked: true, checkedAt: T(Date.now()), checkedBy: by });
export const uncheckData = () => ({ checked: false, checkedAt: null, checkedBy: null });
export const touch = () => ({ updatedAt: SERVER });

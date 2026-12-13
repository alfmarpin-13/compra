// Pruebas del intérprete (secciones 5.3, 5.4 y 13 de CLAUDE.md). Sin npm: `node --test` desde la raíz del repo (Node 20 o más).
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseUtterance, parseCommand, isClear, inStore, guessCategory } from "../js/parser.js";
import { STORES_SEED } from "../js/data.js";
import { nameKey } from "../js/util.js";

const stores = STORES_SEED.map((s) => ({ ...s, cats: s.cats || [] }));
const P = (name, category, storeId = null) => ({ id: nameKey(name).replace(/ /g, "-"), name, nameKey: nameKey(name), category, storeId });
const products = [
  P("Plátanos", "fruta"), P("Leche entera", "lacteos", "mercadona"), P("Pan", "pan"), P("Huevos", "lacteos"),
  P("Vino blanco cocinar", "bebidas"), P("Pasta de lentejas", "pasta"), P("Tomate frito", "conservas"), P("Caldo", "conservas"),
];
const pending = [
  { id: "i1", name: "Huevos", category: "lacteos", storeId: null },
  { id: "i3", name: "Ibuprofeno", category: "medicamentos", storeId: null },
];
const ctx = (extra = {}) => ({ products, stores, pending, store: null, ...extra });
const parse = (t, o, c) => parseUtterance(t, c || ctx(), o).map((e) => ({ n: e.name, c: e.category, s: e.storeId, known: e.known, cor: e.corrected, dup: e.dup }));
const st = (id) => stores.find((s) => s.id === id);

test("«platnos, pan de la panadería y pañales para la niña» (§13)", () => {
  const r = parse("platnos, pan de la panadería y pañales para la niña");
  assert.equal(r.length, 3);
  assert.deepEqual([r[0].n, r[0].cor], ["Plátanos", "platnos"]);
  // Pan es de las categorías de la Panadería: se guarda en «Cualquier súper» y sale allí solo (v58).
  assert.deepEqual([r[1].n, r[1].s], ["Pan", null]);
  assert.ok(inStore({ storeId: r[1].s, category: r[1].c }, st("panaderia"), stores));
  assert.deepEqual([r[2].n, r[2].c], ["Pañales", "lucia"]);
});

test("las cantidades se descartan", () => {
  assert.equal(parse("dos pimientos")[0].n, "Pimientos");
  assert.equal(parse("6 huevos")[0].n, "Huevos");
  assert.equal(parse("dos bolsas de patatas")[0].n, "Patatas");
});

test("dónde sale cada cosa", () => {
  const huevos = pending[0], ibu = pending[1];
  for (const id of ["mercadona", "hipercor", "lidl"]) assert.ok(inStore(huevos, st(id), stores), id);
  for (const id of ["farmacia", "fruteria"]) assert.ok(!inStore(huevos, st(id), stores), id);
  assert.ok(inStore(ibu, st("farmacia"), stores));
  assert.ok(!inStore(ibu, st("mercadona"), stores));
  assert.equal(guessCategory("ibuprofeno"), "medicamentos");
  const pl = parse("plátanos de la frutería")[0];
  assert.equal(pl.s, null);
});

test("tienda con «de/del/en» al final", () => {
  assert.deepEqual(parse("leche entera del mercadona").map((e) => [e.n, e.s]), [["Leche entera", "mercadona"]]);
  assert.deepEqual(parse("leche entera mercadona").map((e) => e.s), ["mercadona"]);
  assert.deepEqual(parse("leche entera en el merca").map((e) => e.s), ["mercadona"]);
  assert.deepEqual(parse("caldo del mercadona y pan").map((e) => [e.n, e.s]), [["Caldo", "mercadona"], ["Pan", null]]);
  assert.deepEqual(parse("tomates en cualquier super").map((e) => e.s), [null]);
});

test("«horno» solo es la Panadería con artículo (v79)", () => {
  assert.deepEqual(parse("papel de horno").map((e) => [e.n, e.s]), [["Papel de horno", null]]);
  assert.deepEqual(parse("pizza al horno").map((e) => [e.n, e.s]), [["Pizza al horno", null]]);
  const pan = parse("pan del horno")[0];
  assert.equal(pan.n, "Pan");
  assert.equal(pan.s, null); // Panadería por categoría, guardado en «Cualquier súper»
  const bz = parse("bizcocho del horno")[0];
  assert.equal(bz.n, "Bizcocho");
});

test("un producto de la despensa escrito tal cual gana a la tienda (v79)", () => {
  const c = ctx({ products: [...products, P("Leche de farmacia", "lucia"), P("Papel de horno", "hogar")] });
  assert.deepEqual(parse("leche de farmacia", undefined, c).map((e) => [e.n, e.s, e.known]), [["Leche de farmacia", null, true]]);
  assert.deepEqual(parse("papel de horno", undefined, c).map((e) => [e.n, e.known]), [["Papel de horno", true]]);
});

test("faltas, palabras y nombres contenidos", () => {
  const v = parseUtterance("vino blanco", ctx())[0];
  assert.equal(v.known, false);
  assert.equal(v.maybe?.name, "Vino blanco cocinar");
  const pd = parse("pasta de dientes")[0];
  assert.equal(pd.known, false);
  assert.equal(pd.c, "higiene");
});

test("duplicados y claro", () => {
  const r = parseUtterance("huevos", ctx());
  assert.equal(r[0].dup, true);
  assert.equal(isClear(parseUtterance("leche entera", ctx())), true);
});

test("voz: sin comas, tiendas y muletillas mal oídas (§5.4)", () => {
  assert.deepEqual(parse("leche entera pan de la panaderia", { voice: true }).map((e) => e.n), ["Leche entera", "Pan"]);
  assert.deepEqual(parse("huevos de lipercor", { voice: true }).map((e) => [e.n, e.s]), [["Huevos", "hipercor"]]);
  assert.deepEqual(parse("abunta leche entera", { voice: true }).map((e) => e.n), ["Leche entera"]);
});

test("orden de tachado por voz", () => {
  const items = [
    { id: "a", name: "Huevos", category: "lacteos", storeId: null, productId: "huevos" },
    { id: "b", name: "Leche entera", category: "lacteos", storeId: "mercadona", productId: "leche-entera" },
  ];
  const cmd = parseCommand("he comprado todo lo de mercadona menos los huevos", ctx({ pending: items }));
  assert.ok(cmd && cmd.rows.length === 2);
  assert.equal(cmd.rows.find((r) => r.id === "a").on, false);
  assert.equal(cmd.rows.find((r) => r.id === "b").on, true);
});

test("categorías de productos nuevos (v79)", () => {
  const casos = {
    "leche de almendras": "lacteos", "yogur de fresa": "lacteos", "pan de leche": "pan", "cacao": "cafe",
    "sardinas en lata": "conservas", "toallitas desmaquillantes": "higiene", "pañales": "lucia",
    "zumo de naranja": "bebidas", "crema de calabacín": "verdura", "pastillas para el lavavajillas": "limpieza",
  };
  for (const [t, c] of Object.entries(casos)) assert.equal(guessCategory(t), c, t);
});

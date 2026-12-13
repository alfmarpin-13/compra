# Historial de versiones

La versión de la app se ve en Opciones, debajo de «Cerrar sesión». Cada versión llega a `main` mediante un PR con el número en el título.

## v83 · 13/12/2026
- La barra de tiendas solo difumina su borde derecho cuando queda algo más a la derecha; si caben todas, o al llegar al final, se ve normal.

## v82 · 13/12/2026
- Limpieza: fuera el menú de tres puntos y la hoja de Preferencias antiguos, los estilos de pestañas descartados, animaciones y variables sin uso (unas 120 líneas). El worker de voz usa la misma distancia de edición que el resto de la app.
- La franja roja de error se quita al tocarla o sola a los 10 s.
- El manifiesto lleva `id`, para que el iPhone y el ordenador reconozcan siempre la misma app instalada.

## v81 · 13/12/2026
- Más fluida, sobre todo con la despensa llena: buscar, tachar, cambiar entre Lista y Despensa o apuntar desde la Despensa cuestan entre un 20 y un 75 % menos (medido con el procesador frenado 4× y 296 productos; la primera letra del buscador pasa de unos 370 a 260 ms).
- La animación de recolocar ya no hace copias de lo que está fuera de la pantalla.
- Ya no se repinta todo cada minuto: solo al cambiar el día, una vez por hora o al volver a la app.
- Arrastrar entre Lista y Despensa mueve la página una vez por fotograma, como los demás gestos.
- El gris de la tienda y de quién lo apuntó se lee mejor sobre las casillas y filas de color (contraste AA en todas las categorías, claro y oscuro).
- Lo que queda tapado (la otra página o la pantalla de debajo) no se puede enfocar: las flechas del teclado del iPhone ya no saltan a un buscador oculto.
- Los buscadores tienen una zona de toque de 44 px de alto sin cambiar su aspecto.

## v80 · 13/12/2026
- El historial vuelve a tener sus 12 meses después de cerrar sesión y volver a entrar (antes se quedaba en unos 3 días, y «Os toca reponer» se quedaba casi vacío).
- Al abrir el Historial mientras la app aún arranca, pone «Cargando…» en lugar de decir que está vacío.
- Si entras sin «Recordarme en este iPhone», no se guarda ninguna copia en el aparato ni se enseña al abrir.
- Cerrar sesión sin conexión ya no pierde lo que aún no se había subido: avisa y deja cerrar igualmente si quieres.
- Mientras arranca sin saber aún quién eres, la cabecera y la barra no responden (antes se podía apuntar algo sin sesión).
- En el ordenador se puede tener la app abierta en varias pestañas sin que la primera deje de guardar.
- Lo apuntado en una tienda que ya no existe pasa a «Cualquier súper».
- El modelo de voz ya no se puede cargar desde otro servidor en la app publicada (solo en pruebas locales).

## v79 · 13/12/2026
- Al añadir escribiendo, lo escrito se borra también cuando se apunta directamente (con la flecha o con Intro); antes se quedaba y lo siguiente se pegaba detrás.
- «Papel de horno» o «pizza al horno» ya no se apuntan en la Panadería: la tienda solo cuenta al final y con «de/del/en», y «horno» necesita artículo («pan del horno»). Si lo que escribes es tal cual un producto de la despensa, gana el producto.
- Mejores categorías para lo nuevo: «yogur de fresa» y «leche de almendras» van a Lácteos, «zumo de naranja» a Bebidas, «sardinas en lata» a Conservas, «cacao» a Café e infusiones y «toallitas desmaquillantes» a Higiene.
- Renombrar un artículo con el nombre de otro producto de la despensa ya no le cambia la categoría a ese producto; si ya estaba en la lista, avisa en lugar de duplicarlo.
- Nombres de 80 caracteres como mucho (tiendas, 40); un nombre sin letras avisa «Escribe un nombre con letras», y si algo no se puede guardar, sale un aviso en lugar de desaparecer sin más.
- Un producto con una categoría desconocida se ve en «Otros» y ya no rompe la hoja «Esto es lo que he entendido».
- Despensa vacía: «También puedes añadir productos con «Añadir»».
- Pruebas automáticas del intérprete en `tests/` (`node --test`).

## v78 · 04/12/2026
- Mientras escribes, lo que ya está apuntado y coincide sale arriba como «Ya en la lista» (en la Despensa, «Ya en la despensa»), con un check, aunque lo escribas con alguna falta. Así no se apunta dos veces con otro nombre. Si lo tocas, avisa y borra lo escrito.

## v77 · 03/12/2026
- Los avisos con «Deshacer» se van antes: a los 3,5 s (antes 6 s).
- Al tachar, la casilla con «Deshacer» pasa a «Comprado hoy» a los 2,5 s (antes 4,5 s).

## v76 · 29/11/2026
- Icono propio para los pañuelos de papel: una caja con uno asomando (también «Kleenex» o «Clinex»).

## v75 · 27/11/2026
- Al tocar un producto sugerido mientras escribes, se apunta y se borra lo que habías escrito; el campo sigue abierto para lo siguiente.

## v74 · 26/11/2026
- Casillas o lista, por separado en la Lista y en la Despensa: cambiar una no cambia la otra, y cada una se recuerda.

## v73 · 21/11/2026
- El hummus lleva el icono del tarro, como una salsa (también «hummus de garbanzos», que además va a Conservas y salsas).

## v72 · 21/11/2026
- El aceite de oliva para cocinar (o para freír) vuelve a la botella normal, como el de girasol; la aceitera catalana es solo para el de oliva de servir.

## v71 · 21/11/2026
- Iconos nuevos: aceite de oliva (aceitera catalana), altramuces, nueces, almendras, vino de cocinar (brick), pechuguitas y fiambre en bandeja, ketchup (botella de cristal), champú, suavizante de pelo, queso rallado (mozzarella), feta, cottage, queso fresco de Burgos, garbanzos, lentejas, fregona, pastillas de lavavajillas y pimientos para asar (tipo Padrón).
- Kiwi redibujado (entero y medio); macarrones centrados; la pasta de lentejas usa el icono de pasta.
- Categorías al apuntarlos nuevos: altramuces en Aperitivos, suavizante de pelo en Higiene, pasta de lentejas en Pasta y arroz.

## v70 · 20/11/2026
- Cada casilla y cada fila de la lista (también en la Despensa) tiene de fondo el color de su categoría, más claro: la fruta en naranja suave, la carne en rosa, la higiene en malva…

## v69 · 20/11/2026
- Los buscadores de la Despensa y del Historial muestran una X para borrar lo escrito en cuanto hay algo.

## v68 · 20/11/2026
- «Pasta de dientes» ya no se toma por «Pasta de lentejas»: al corregir faltas, cada palabra tiene que parecerse a la suya (una falta cambia letras, no palabras).
- Cuando se corrige una falta, la hoja lo dice y deja elegir: «Es «Plátanos»» o «Es otro producto» (que lo crea con lo escrito). También en la Despensa, donde antes solo decía «Ya está en la despensa».

## v67 · 20/11/2026
- La franja de la hora la pinta ahora la propia app, así que cambia al instante con el modo, sin recargar: en oscuro, del fondo oscuro; en claro, verde bosque (la hora y la batería salen en blanco). Se quita la recarga al cambiar de modo de la v66.

## v66 · 20/11/2026
- La franja de la hora por fin sigue al modo: el iPhone solo la pinta al abrir la app, así que al cambiar entre claro y oscuro (o si cambia el iPhone con «Como el iPhone») la app se vuelve a abrir sola al instante, en Opciones, y la franja sale del color bueno. En Safari normal no hace falta.

## v65 · 20/11/2026
- El botón de Opciones de la cabecera es ahora un engranaje (los tres puntos se confundían con el botón de cambiar entre casillas y lista).

## v64 · 20/11/2026
- Hoja «Esto es lo que he entendido» / «¿Dónde lo apunto?»: cada artículo lleva los rótulos «Tienda» y «Categoría» encima de sus botones, para que se vea que son dos cosas distintas. «Cambiar tienda» muestra la tienda elegida.

## v63 · 20/11/2026
- La franja de la hora se quedaba con el color del modo anterior (oscura en claro, clara en oscuro) y solo se corregía al rato. Ahora el cambio de modo es de golpe, sin fundido, y se le repite al iPhone el color nuevo durante el primer segundo y al volver a la app.

## v62 · 20/11/2026
- Iconos nuevos para lo de la despensa que salía con el icono de su categoría: albahaca (y perejil, hierbabuena…), orégano y tomillo (ramita), albóndigas, alcachofas, calabaza, ciruelas, espárragos, estrellitas, Fairy (lavavajillas), pistachos, bote de especias (pimentón, comino, ajo y cebolla en polvo…), molinillo de pimienta y embutido curado (lomito, caña de lomo, chorizo, salchichón, fuet).
- Con dibujo que ya existía: cherry (tomate), feta (queso), tila (infusión), fregasuelos y «papel de culo».
- Categorías deducidas para esos productos cuando se apuntan nuevos (cherry → Verdura, feta → Quesos, Fairy → Limpieza, lomito → Charcutería…).

## v61 · 20/11/2026
- Tipos de tienda que se eligen a mano al crearla o editarla: **Supermercado** (sale todo lo de «Cualquier súper»), **Especialidad** (eliges qué vende y sale sola cuando hay algo de eso apuntado, como la fruta en la frutería) y **Única** (solo lo que apuntéis en ella). Antes la especialidad se adivinaba por el nombre.
- Las tiendas que ya funcionaban como especialidad (Frutería, Farmacia…) pasan solas a ese tipo. Hay que pegar las reglas nuevas de Firestore.
- Lo apuntado en una tienda concreta que no es supermercado sale solo en esa tienda.

## v60 · 20/11/2026
- Arreglado: al volver del Historial a Opciones con el gesto, se veía la Lista mezclada por debajo de Opciones (su cabecera, el texto y la barra de abajo asomando).

## v59 · 20/11/2026
- Logo de Niño Manuel en una tinta, como los de Mercadona, Hipercor, Lidl y Domi Vélez. Sale solo en la tienda que se llame «Niño Manuel» y se puede elegir en el lápiz de cualquier tienda.

## v58 · 20/11/2026
- La fruta ya no se apunta «en la Frutería», ni la carne «en la Carnicería»: se guarda en «Cualquier súper» y esas tiendas salen solas en la barra cuando hay algo suyo apuntado. Para esas cosas, la Frutería (o la Carnicería…) ya no sale entre las tiendas a elegir. Lo que estaba guardado así se arregla solo al abrir la app.
- Categorías nuevas: Medicamentos (solo salen en la Farmacia, no en los súper) y Parafarmacia (tiritas, termómetro, vitaminas…, en la Farmacia y en los súper). Lo de Higiene que es de farmacia se mueve solo.

## v57 · 20/11/2026
- Al tocar «Añadir» y cerrar tocando fuera, la barra de abajo se quedaba a veces pegada al borde de la pantalla, más baja que su sitio. Ahora vuelve siempre a su posición.

## v56 · 20/11/2026
- Frutería, Carnicería, Panadería y demás tiendas de especialidad ya no son excluyentes: al abrir la Frutería salen también la fruta y la verdura de «Cualquier súper», y lo apuntado en la Frutería sale también en el Mercadona, Hipercor y Lidl. La Farmacia sigue mostrando solo lo suyo.
- La cruz de la farmacia va rellena.
- Cambiar entre claro y oscuro es de una vez, sin que cada parte cambie a su ritmo, y la franja de la hora se pinta del color del tema.

## v55 · 20/11/2026
- Al añadir, la categoría sugerida se puede cambiar en la misma hoja (como la tienda) y se recuerda en la despensa. Lo nuevo siempre pasa por la hoja para poder revisarlo.
- «Vino blanco» ya no se da por «Vino blanco cocinar»: si el nombre está dentro de otro producto, la hoja pregunta si es ese o es otro (por defecto, otro).
- Historial: un artículo se borra deslizándolo hacia la izquierda (con Deshacer).
- Si la tienda abierta se queda sin artículos suyos (por ejemplo, al quitarlos desde la despensa), su filtro desaparece y se vuelve a «Todas».
- Tachar y deshacer, limpios: el filtro de la tienda y los contadores no cambian mientras está el «Deshacer», y al deshacer ya no asoma «Comprado hoy» ni la casilla se va y vuelve.
- Iconos nuevos: granos de café (café en grano) y macarrones. Multiusos con el bote de spray; oxicolor, oxiblanco y jabón Marsella con el de detergente; guacamole con el aguacate.
- Categorías: guacamole, hummus y caldos en Conservas y salsas; lo «congelado» en Congelados.
- Arreglado un fallo de la v54 por el que, en algunos casos, las pantallas se rehacían enteras en vez de conservarse (quedaban copias saliendo).

## v54 · 20/11/2026
- Gesto de volver fluido: la pantalla de debajo ya está montada (antes se construía al empezar a arrastrar y daba un tirón), se mueve una vez por fotograma y el oscurecido es una capa en vez de un filtro.
- Las hojas (Tiendas, editar, «Esto es lo que he entendido»…) se cierran deslizándolas hacia abajo, como en el iPhone.
- Más fluidez en general: al tachar, cambiar de pestaña o abrir el micro solo se repinta lo que cambia; lo que llega de la base de datos se pinta una vez por fotograma; al tachar, la casilla ya no desaparece un instante (la rejilla daba un salto).

## v53 · 20/11/2026
- Avisos de lo que añade la otra persona: con la app abierta, mini aviso al momento («Ilu ha añadido Leche a la lista»); al volver a la app, cartel «Mientras no estabas: Ilu ha añadido 7 cosas a la lista y 2 a la despensa».
- Mariluz se llama «Ilu» en toda la app. Al entrar vale escribir «ilu» o «mariluz».
- La despensa guarda quién creó cada producto (hay que pegar las reglas nuevas de Firestore para que se guarde).
- Micro: si al arrancar daba unos instantes de silencio absoluto, después confundía el ruido de fondo con voz y se inventaba palabras. Arreglado.

## v52 · 20/11/2026
- Sugerencias de la despensa al escribir: la fila solo se desplaza en horizontal (antes también se movía en vertical y las pastillas quedaban cortadas).

## v51 · 20/11/2026
- Opciones: fuera la línea de tiempos del arranque («Arranque: Firebase… sesión… datos… servidor»).

## v50 · 20/11/2026
- Icono propio para el «papel culo» (papel higiénico húmedo): un rollo con una gota de agua. Se reconoce solo al escribir «papel culo», «papel húmedo» o «papel higiénico húmedo».

## v49 · 20/11/2026
- Iconos de productos propios: los 126 dibujos de OpenMoji se sustituyen por dibujos hechos para Compra, de línea y monocromos, con el mismo trazo que el resto de iconos. Ya no hace falta citar a nadie en Opciones.

## v48 · 20/11/2026
- Seguridad: Firebase va dentro de la app (ya no se carga de servidores de Google al abrir) y una política de seguridad (CSP) impide ejecutar código de fuera o conectar con sitios que no sean Firebase y el modelo de voz.
- La app no se deja abrir dentro de otra página web.
- Cerrar sesión borra también los datos que Firestore guarda en el iPhone.
- Reglas de Firestore más estrictas (tamaños, tipos, nombres de quién apunta, identificadores), probadas en el emulador. Hay que pegarlas en la consola.
- La copia de seguridad nocturna se guarda cifrada (el repositorio es público). Necesita el secreto COPIA_CLAVE.

## v47 · 19/11/2026
- Escribiendo, la barra queda pegada al teclado: 12 px más cerca de la barra de flechas que pone el iPhone (esa barra no se puede quitar desde una web).

## v46 · 19/11/2026
- Al tocar el micro ya no se mueve la lista: el cartel «Te escucho…» flota encima del contenido, justo sobre la barra, en la Lista y en la Despensa.

## v45 · 19/11/2026
- Barra de abajo: «Añadir» sin el «+», y el texto que escribes empieza justo donde ponía «Añadir». Al tocarla ya no cambia de color: es la misma pastilla, con el cursor y la flecha.

## v44 · 19/11/2026
- Gesto de volver del iPhone en Opciones e Historial: deslizando hacia la derecha (desde el borde o desde cualquier sitio) la pantalla sigue al dedo y debajo asoma la anterior; al soltar pasado un tercio, o con un golpe rápido, vuelve; si no, se recoloca con muelle.

## v43 · 19/11/2026
- Micro nuevo, como una nota de voz: graba lo que dices y luego lo transcribe en el propio iPhone con Whisper (ya no se usa el reconocimiento de voz de Safari, que tras cancelar o tras la primera vez se quedaba sordo y se comía palabras). Cada toque abre y cierra el micro de cero, así que funciona todas las veces.
- Termina solo tras ~2 s de silencio, o al volver a tocar. La X o tocar fuera cancelan, también mientras «Entendiendo…». Si no has dicho nada (o solo hay ruido), avisa en vez de inventarse algo.
- Mientras grabas, unas barritas siguen tu voz. La primera vez se descarga el modelo (unos 100 MB, con el porcentaje en pantalla) y queda guardado: después funciona sin conexión.
- A Whisper se le dan los productos de la despensa y las tiendas como pista: acierta mucho más con vuestros nombres. Con una despensa grande, una segunda pasada rápida con los productos que se parecen a lo entendido.
- Intérprete de voz más tolerante: separa productos aunque no se digan comas, entiende tiendas mal oídas («lipercor», «frutiría») y muletillas deformadas («abunta» por «apunta»). Lo escrito no cambia («tomate frito» sigue siendo un producto).

## v42 · 19/11/2026
- Micro: al tocarlo se ensancha de forma fluida hasta ocupar la barra; a la izquierda queda solo un botón para cancelar (sin el «+»). La barra no cambia de tamaño ni de sitio (arreglado un choque de estilos con la burbuja «Te escucho…» que la movía y la hacía saltar).
- Filtros de tienda instantáneos, sin animación de fundido entre casillas.

## v41 · 19/11/2026
- Micrófono más fiable: un solo reconocedor en modo continuo (antes se cortaba tras cada frase y se perdían palabras al rearrancar), sin las repeticiones que mete Safari, y fin automático tras ~2 s de silencio después de hablar o al tocar el micro (esperando las últimas palabras).

## v40 · 19/11/2026
- Barra de abajo única: al tocar «Añadir», la misma pastilla se convierte en el campo de escribir (sin cambiarse por otra barra) y sube pegada al teclado. El micro se queda a la derecha. Dentro del campo, solo una flecha para añadir; se cierra tocando fuera o bajando el teclado.

## v39 · 19/11/2026
- Lista y Despensa van una al lado de la otra, como páginas: al arrastrar se ve llegar la otra pestaña y al soltar se coloca con el muelle (o vuelve). Al tocar las pestañas se desliza igual. Cada una conserva dónde estabas.

## v38 · 19/11/2026
- Sesión al instante: Firebase ya no carga a escondidas la página de inicio de sesión con Google (que no usamos) antes de decir quién eres. Era lo que hacía tardar 40-50 s en «comprobando la sesión».

## v37 · 19/11/2026
- Conexión con Firebase pensada para datos móviles (long polling desde el principio): evita esperas de 30-60 s cuando la conexión en streaming se queda colgada.
- Caché de Firestore de una sola pestaña: no espera a coordinarse con otras pestañas.
- Opciones muestra cuánto tardó el último arranque (Firebase, sesión, datos y servidor).

## v36 · 19/11/2026
- Arranque instantáneo: la app enseña al abrir lo último que mostró (guardado en el iPhone) y lo cambia por los datos al día en cuanto Firebase está listo. Lo que se toque en ese momento se guarda al conectar.
- El programa de Firebase empieza a descargarse a la vez que la app.

## v35 · 19/11/2026
- Si la app no termina de arrancar en 8 s, dice en qué paso se ha quedado y ofrece «Reparar la app» (borra lo guardado en el iPhone y vuelve a cargar; hay que volver a entrar). También en Opciones.

## v34 · 19/11/2026
- Diagnóstico visible: si Firebase no deja leer los datos, si tarda demasiado o si la app falla al pintar, se ve un aviso con el motivo exacto en vez de una pantalla vacía.

## v33 · 19/11/2026
- Actualización segura: al instalar una versión nueva, cada archivo se descarga con su número de versión y se comprueba que todo es de la misma versión. Evita que el iPhone mezcle archivos viejos y nuevos (despensa vacía o iconos raros justo después de publicar).

## v32 · 19/11/2026
- Las hojas ya no oscurecen el fondo (así no queda la franja de la hora clara sobre fondo oscuro); se separan con una sombra suave. Tocar fuera sigue cerrándolas.
- «Repasar la despensa» sin nada que reponer: el botón dice «Cerrar».

## v31 · 19/11/2026
- Créditos en Opciones reducidos a una línea: «Iconos de productos: OpenMoji (CC BY-SA 4.0)».

## v30 · 19/11/2026
- Lista y Despensa: categorías por orden alfabético (Otros al final) y, dentro de cada una, artículos por orden alfabético.

## v29 · 19/11/2026
- Despensa: «+ Añadir» abre el mismo campo de escribir que la lista; se pueden escribir o dictar varios productos y sale la hoja «Esto es lo que he entendido» con categoría y tienda sugeridas. Se guardan solo en la despensa (sin apuntarlos en la lista) y avisa de lo que ya estaba.

## v28 · 19/11/2026
- Las tipografías (Bricolage Grotesque para títulos y Figtree para el texto) van dentro de la app: ya no se descargan de Google Fonts.

## v27 · 19/11/2026
- Avisos sin «Deshacer» centrados y con el mismo margen a los dos lados; todos con la misma altura.

## v26 · 19/11/2026
- Al abrir la app, las casillas salen ya con su recuadro blanco (antes aparecían en gris y con un fundido).
- Tachar en el sitio: la casilla se queda donde está, tachada, con una marca, «Deshacer» dentro y una barrita de tiempo; a los pocos segundos se recoge hacia «Comprado hoy». Sin aviso abajo.

## v25 · 19/11/2026
- Categorías en orden alfabético al añadir o editar (Otros al final).
- Icono de pañal de verdad para los pañales (antes salía un imperdible).
- Arreglado: en la hoja de confirmación, los botones de tienda salían uno debajo de otro a todo lo ancho.

## v24 · 19/11/2026
- El menú ⋮ abre una pantalla completa de Opciones (como los Ajustes del iPhone): Tiendas, Repasar la despensa, Historial, modo Como el iPhone / Claro / Oscuro, cuenta, Compartida con y Cerrar sesión.
- La barra de «Añadir» y el micro flotan, translúcidas, y la lista pasa por debajo hasta el borde.
- Campos de nombre de tipo búsqueda: el iPhone deja de ofrecer «Autorrellenar contacto».
- Navegación entre pantallas siempre en la dirección correcta (entrar por la derecha, volver por la izquierda).

## v23 · 19/11/2026
- Arrastrar a izquierda o derecha: el contenido sigue al dedo y, al soltar, termina de deslizarse a la otra pestaña (o vuelve a su sitio).
- Con el teclado abierto, las hojas (como «Nuevo producto») quedan justo encima del teclado, sin irse hacia arriba ni dejar hueco.
- El iPhone ya no ofrece «Autorrellenar contacto» en los campos de nombre (rótulos «Producto», «Artículo» y «Tienda»).
- Al abrir la app se ve entera desde el primer instante, sin el icono solo arriba.
- Al buscar en la Despensa (o escribir en una hoja), la barra de «Añadir» no sube con el teclado.
- Las primeras casillas de Lista y Despensa quedan a la misma altura.
- El Historial sale de la cabecera y queda solo en el menú ⋮.
- Animación del Historial arreglada: la pantalla entra limpia por la derecha, con sombra, sin mezclarse con la de debajo.

## v22 · 19/11/2026
- Pestañas con icono: la cesta es la Lista y la estantería, la Despensa. La activa se abre y enseña su nombre, y una pastilla lima se desliza de una a otra.
- Deslizar el dedo a la izquierda o a la derecha cambia entre Lista y Despensa.
- Al crear un producto o una tienda, el cursor va directo al nombre.
- Sin zoom al tocar dos veces ni con dos dedos.
- La app ya no se desplaza entera como una página (por ejemplo, al arrastrar una hoja con el teclado abierto); solo se mueven las listas y las hojas.
- Al cambiar entre casillas y lista, los recuadros aparecen al instante.
- Avisos en una pastilla compacta de una línea, con «Deshacer» al lado.
- Animaciones tipo iOS: hojas que suben y bajan con muelle, menú que se despliega desde su botón, Historial que entra y sale por la derecha, cambio de pestaña deslizado, casillas que se recolocan al tachar o añadir, y botones que se hunden al tocarlos.
- Casillas: la tienda va como logo pequeño en la esquina superior derecha, sin texto debajo; la inicial de quien lo apuntó pasa a la izquierda.
- Farmacia con el icono de la cruz.
- Con el campo de escribir abierto, la lista se puede desplazar sin tirones; tocar fuera lo cierra.

## v21 · 19/11/2026
- Historial: botón con papelera para borrar lo seleccionado (artículos o un día entero), con Deshacer.
- Los nombres se guardan sin espacios sobrantes (al principio, al final o dobles), y los que ya estaban guardados así se corrigen solos.

## v20 · 19/11/2026
- Voz más estable: si el iPhone corta por una pausa, sigue escuchando y junta lo dicho; termina tras un silencio largo o al tocar el micro.
- Aviso de cuándo hablar: «Un momento…» mientras se prepara y «Te escucho…» cuando ya oye.
- La línea con cursor se cambia por una burbuja con ondas que muestra lo que vas diciendo.
- Con el micro activo, tocar en cualquier otro sitio cancela la escucha sin apuntar nada.
- Las pestañas «Lista» y «Despensa» pasan a la cabecera, en el sitio del título «Compra» (sin la carpeta de la v19).
- En la Despensa, «+ Añadir» está abajo, en el mismo sitio que en la lista, y crea un producto nuevo.

## v19 · 19/11/2026
- «Lista» y «Despensa» pasan a ser pestañas de archivador bajo la cabecera, en vez de una pantalla aparte.
- La barra de abajo queda con «+ Añadir» y el micro; el + de producto nuevo va junto al buscador de la despensa.

## v18 · 19/11/2026
- Micrófono a la derecha: botón redondo solo con el icono; al tocarlo se ensancha con «Escuchando… toca para parar».

## v17 · 19/11/2026
- Más margen a la izquierda en el campo de escribir.
- Sin botón de micrófono mientras se escribe.

## v16 · 19/11/2026
- Botones de la cabecera: solo iconos, sin fondo.
- Micrófono: ya no se abre el campo de escribir por su cuenta; el aviso dice la causa exacta si falla, para poder arreglarlo.

## v15 · 19/11/2026
- Versión visible también en el menú ⋮, debajo de «Cerrar sesión».
- El campo de escribir tiene una X para cerrarlo, y al cerrarlo ya no aparece la barra de abajo flotando sobre el teclado.

## v14 · 19/11/2026
- La barra de estado del iPhone (hora y batería) también se oscurece al abrir una hoja.

## v13 · 19/11/2026
- Micrófono: ahora se toca para hablar (antes había que mantener pulsado, y el iPhone no lo permitía). Termina solo al callarse o al volver a tocar.
- Sin botón «Dictar»: siempre es el micrófono. Si la voz no va, abre el campo de escribir para usar el micro del teclado.

## v12 · 19/11/2026
- Sin selección de texto ni menú «Copiar / Consultar» al mantener pulsado (solo en los campos de escribir).

## v11 · 19/11/2026
- Iconos de tienda a una tinta, sin recuadro, igual que los logos.

## v10 · 19/11/2026
- Voz más robusta en iOS: una sola frase, sin cortes por el sistema; si no llega nada, pasa a «Dictar» (se puede volver a probar en Preferencias).
- Con el teclado abierto, la app se ajusta a la parte visible.
- Franja superior mínima en la app instalada.
- Sin botón de editar tiendas en la barra de filtros (sigue en el menú ⋮).
- Logos de Mercadona y Lidl sin círculo.

## v9 · 19/11/2026
- La franja superior se oscurece al abrir una hoja.
- El logo ya no salta al arrancar.

## v8 · 19/11/2026
- Versión visible en Preferencias.
- Mismo ancho para todos los iconos y logos de tienda.
- Actualización fiable en el iPhone (sin quedarse con archivos viejos).
- Logos de Mercadona, Hipercor, Lidl y Domi Vélez en una tinta.
- Elegir el icono de cada tienda.
- Cabecera apartada de la difuminación de iOS.

## v1–v2 · 19/11/2026
- Primera versión de la app y conexión con el proyecto Firebase `alfilu-compra`.

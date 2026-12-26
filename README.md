# Constructor de portafolio — guía para editar el proyecto

Dos páginas HTML autocontenidas, generadas a partir de `src/`:

| Archivo | Qué es |
|---|---|
| `index.html` | **El editor** (arrastrar elementos, inspector, idiomas, SEO, exportar zip). Guarda en IndexedDB del navegador. |
| `portfolio_arquitectura.html` | **La web pública** de ejemplo: monta el mismo motor sobre unos datos fijos. |
| `src/runtime.js` | El motor: componentes, plantillas, dibujado, animaciones, traducción, exportación estática. Lo comparten editor y web pública. |
| `src/sitio.css` | Todo el CSS de los componentes. |
| `src/editor.src.html` | Plantilla del editor (UI, inspector, guardado, importar/exportar, SEO, zip). |
| `src/publico.src.html` | Plantilla de la web pública. |
| `src/build.py` | Inserta `sitio.css` y `runtime.js` en las dos plantillas. |
| `tests/run.js` | Pruebas de humo y regresión (Playwright). |
| `AUDITORIA.md` | Hallazgos de la auditoría, estado y lista de mejoras pendientes. |

> **Regla de oro:** `index.html` y `portfolio_arquitectura.html` son *salidas compiladas*. No se editan a mano; se edita `src/` y se recompila.

## Flujo de trabajo

```bash
python3 src/build.py          # compila (valida sintaxis y que no haya «</script» en el runtime)
python3 src/build.py --check  # falla si los HTML compilados no coinciden con src/ (útil antes de entregar)

# pruebas (primera vez: npm i -D playwright && npx playwright install chromium)
node tests/run.js
PORTAFOLIO_DIR=/otra/copia node tests/run.js     # probar otra copia del proyecto
```

Después de tocar `runtime.js` o `editor.src.html`: **compilar → `node tests/run.js` → abrir `index.html` y probar a mano** lo que cambió.
Si arreglas un bug, añade su prueba en `tests/run.js` (`await t('nombre', async () => { … assert(…) })`).

## Cómo funciona (lo imprescindible)

- **Datos.** Un sitio es `{ version:2, sitio:{…ajustes…}, componentes:[…], paginas:[{id,nombre,slug,componentes}], media:{id:dataURL} }`. Cada componente es `{ id, tipo, p:{contenido}, e:{estilo} }`.
- **Imágenes.** En los datos aparecen como `"@m123abc"`; el binario vive en `media`. `U(ref)` resuelve la referencia a una URL; `externalizarMedia` convierte los `data:` en referencias; `gcMedia` limpia las que ya nadie usa.
- **Un solo punto de entrada de datos:** `normalizar(d)`. Todo lo que entra (IndexedDB, importar JSON, plantillas) pasa por ahí: allí se garantizan tipos, ids seguros y códigos de idioma válidos. **Si añades un campo nuevo a un componente, dale valor por defecto en `p()` y no hace falta tocar más.**
- **Dibujado.** `renderSitio(d, ed)` → `renderComp(c, ed)` → `DEFS[tipo].render(p, x)`. Devuelven HTML (string). Después `activar`/`activarComp` conectan el comportamiento (carruseles, contadores, lightbox, formulario…). `ed` es `true` en el lienzo del editor.
- **Todo lo que pone la persona usuaria se escapa con `esc()`;** los enlaces con `safe()`. Mantén esta regla en cualquier render nuevo.
- **Navegación pública.** Rutas por hash (`#/pagina/seccion`); `cambiarPagina` anima y llama a `pintar`. La exportación SEO genera páginas estáticas con `paginaEstatica` y `activarEstatico`.

## Puntos de extensión

**Componente nuevo.** En `runtime.js`: `def('tipo', { n, i, c, d, p(), campos:[…], render(p, x), … })`.
Además: su icono en el objeto `IC` del editor (si falta usa el de `html`), su CSS en `sitio.css`, si lleva imágenes añadirlo a la lista de «ajuste de imagen», comportamiento en `activarComp` si es interactivo y entrada en `ITEM_SEL` si sus tarjetas se animan escalonadas. Aparece solo en el menú (`CATS`).

**Campo nuevo en el inspector.** Helpers `F.*` (texto, área, select, lista, imágenes…) y su `case` en `campoHTML` (editor). `_SIN_TRAD` decide qué textos se excluyen de la traducción.

**Opciones de estilo / animación.** `O_ANIM`, `O_HOVER`, `O_FX`, `O_TXT`, `O_BGFX`, `O_TRANS` y `estiloCampos`. Para que se apliquen hay que enlazar la clase o atributo en `renderComp` y escribir su CSS.

**Ajuste global del sitio.** `SITIO_DEF` (valor por defecto), `AJUSTES` (editor) y `renderSitio`.

**Plantilla.** Entrada en `PLANTILLAS` con `make()`; aparece sola en el menú de plantillas. Cuidado: `aplicarPlantilla` conserva los ajustes de SEO/idiomas del sitio (`CLAVES_SEO`, `CLAVES_PAG`); si añades un ajuste que no sea «de aspecto», añádelo a esas listas.

**Skin nuevo** (aspecto completo con un clic: paleta + tipografías + estilo). Hoy hay cinco: `medianoche`, `revista`, `terracota`, `brutalista` y `lujo`. En `runtime.js`: (1) si hace falta, una paleta nueva en `PALETAS` (comprueba contraste ≥ 4,5 entre `warm`/`acento` y `cream`/`arena`/`blanco`), (2) una entrada en `SKINS` con `paleta`, `fuente`, `fuenteTxt` (ids de `FUENTES_LISTA`, así no se toca `FONTS_URL`) y **todas** las claves de `ajustes` (las listadas en `SKIN_CLAVES`, para que cambiar de skin no deje restos). Aparece solo en el desplegable «Skin» de Ajustes del sitio. Un skin no toca identidad, SEO ni idiomas. Si cambias a mano paleta o fuentes, el sitio pasa a «Personalizado» (`sitio.skin = ''`). Los degradados de relleno (`GRAD`) y el trazo del arte de relleno se recalculan desde la paleta con `ajustarGrad()` (la paleta `calido` conserva los originales; el extremo claro se limita a luminancia ≤ .14 para que el texto blanco siga legible). Aplicar una plantilla **conserva el skin activo** (`aplicarPlantilla` lo reaplica). Cada cambio de skin/paleta/fuente es un paso propio de deshacer. `tests/run.js` valida automáticamente cualquier skin nuevo.

**Paletas y tipografías.** `PALETAS`, `PAREJAS`, `FUENTES_LISTA` y `FONTS_URL` (mantén sincronizada la URL de Google Fonts con la lista).

**Exportación.** `buildStandalone` (una sola página), `construirSEO` (zip con páginas por idioma, sitemap, redirecciones), `paginaEstatica` (runtime). Las tipografías se descargan y se alojan en el zip.

**Revisor de calidad.** Reglas nuevas en `revisar()` con `add(nivel, cid, título, detalle, fix?)`.

**Persistencia y migraciones.** `KEY2`/`idbSet` y `salida()`/`normalizar()` son el contrato del formato `version:2`. Para cambiar el formato: subir la versión y migrar en `boot()`.

## Gotchas

- `runtime.js` y `sitio.css` se incrustan dentro de `<script>`/`<style>`: **no escribas la secuencia `</script` ni `</style`** (el build avisa).
- El script principal del editor va dentro de una función; para las pruebas expone `window.__editor` (solo lectura de piezas internas). Si añades algo que quieras probar, agrégalo ahí.
- Los HTML compilados pesan ~0,45 MB (editor) y ~0,24 MB (público); el CSS y el runtime están duplicados en cada uno, y el editor lleva además una copia en `<script type="text/plain" id="src-css">`/`#src-runtime` para poder exportar.
- Las páginas estáticas exportadas calculan al **exportar** el blog programado, los eventos próximos y el año del pie (ver `AUDITORIA.md`, «Limitaciones»).
- Los formularios usan servicios externos (FormSubmit pide confirmar el correo la primera vez).
- Datos corruptos en el editor: se conserva una copia en IndexedDB (`portfolio_data_v2_rota`) y se arranca en blanco.

## Siguientes mejoras sugeridas

Ver tabla «Pendiente» de `AUDITORIA.md` (P1–P8). Las de más impacto: guardar las imágenes por separado (P1), evitar que dos pestañas se pisen (P2) y reducir el trabajo por pulsación (P3).


**Plantilla nueva con skin propio:** en `PLANTILLAS` (runtime.js) crea el `sitio` y llama a `aplicarSkin(sitio, 'clave')` antes de `normalizar`; si la plantilla trae skin, `aplicarPlantilla` lo respeta; si no, mantiene el skin que tuviera activo la persona. Hoy hay 10: blanco, arquitectura, monumento, programador, artista, estudio, fotografo, disenador, consultor y landing.

**Capas del editor:** `#top` (z 40) > `#pagebar` (30) > `#stage` (0, contexto propio). El lienzo no puede tapar menús del editor aunque la web use z-index altos (cabecera 50, barra de progreso 70).

**Mapa en vivo:** el botón «Mapa» abre el mapa del sitio; «⬓ Fijar abajo» lo deja anclado bajo el editor (altura ajustable arrastrando su borde, preferencia en `localStorage` `mapa_dock`/`mapa_alto`). Mientras está fijado se redibuja solo con cada cambio (`mapaVivo()`, llamado desde `commit`, `restore`, `renderAll` y `select`), la sección seleccionada se marca y un clic en una sección del mapa lleva a ella. Escape no lo cierra; el botón «Mapa» o ✕ sí.

**Mapa en vivo, más útil:** con el mapa abierto, la mirilla `◎` de cualquier campo de enlace del inspector también suelta sobre una sección (`.mp-sec`) o sobre una tarjeta de página (`.mp-card`) del mapa (`destinoMira`, marcados con `mapa:true`; no se abre la página tras 750 ms, porque ya se ve entera). Mientras dura el arrastre `mapaVivo` no repinta (guarda `mira`). Cada tarjeta lleva su posición en el menú (`.ord`) y botones `.mp-op` ← → ⧉ 🗑 que llaman a `accionPagina('izq'|'der'|'dup'|'del', i)`; cada acción es un paso de deshacer. Inicio no se puede mover ni eliminar. Para añadir otra acción, un `data-op` nuevo + un caso en `accionPagina`.

**Auditoría de interfaz (revisión de solapes):** la barra superior se compacta por pasos con *container queries* (`#top`, ver `@container` en `editor.src.html`): a <1560 px sin texto en las vistas, a <1330 px sin texto en Idiomas/Revisar/Medidas/Vista previa, a <1150 px solo iconos y a <900 px sin marca; «Exportar» siempre cabe. Con el mapa fijado, el aviso (`#toast`) sube sobre él. El texto de la portada de imagen deja siempre el alto de la cabecera (`.hi-in` + `min-height`), y los dibujos de relleno ya no cuentan como «imagen que no carga» en Revisar.

**Ayuda guiada:** botón **?** de la barra superior, tecla **F1** (o `?` fuera de un campo) o «Ayuda: recorrido guiado» en Ctrl K. Es un recorrido de 14 pasos con foco sobre el elemento, tarjeta explicativa y teclado (←/→/Esc). Los pasos están en `PASOS_TOUR` (editor.src.html): `sel` (selector o lista de selectores), `t`, `x` (HTML), `antes()` para preparar la interfaz, `dentro` si la tarjeta debe ir dentro del elemento. En la primera visita se ofrece una sola vez (`localStorage` `ayuda_vista`). Si añades una función a la interfaz, añade su paso; `tests/run.js` recorre todos los pasos y comprueba que la tarjeta cabe, no tapa el elemento resaltado y que hay algo resaltado.

**Auditoría de solapes (web pública):** se revisaron 10 plantillas × 6 aspectos (original + 5 skins) × 360/768/1280 px midiendo las cajas reales del texto, solapes entre bloques, texto fuera de pantalla, recortes y palabras de 45 letras. La cabecera pasa sola a menú desplegable cuando el menú no cabe (`ajustarNav()` en runtime.js + `.s-nav.compacto` en sitio.css, vigilado con `ResizeObserver`), y la máscara del efecto «cortina» deja margen para acentos. Los tests de `tests/run.js` lo vigilan.

## Revisión previa a publicar, recorrido avanzado y pistas «?»

**Revisión del sitio entero** (`revisarSitio` en `editor.src.html`). El botón *Revisar* recorre todas las páginas (salta a cada una con `irPagina` y vuelve a la página y la selección de partida), ejecuta `revisar(true)` en cada una y añade una sola vez los enlaces rotos (`itemsEnlaces`) y la auditoría SEO (`seoAuditar`). Arriba muestra un resumen (`resumenRevision`): veredicto *Listo / Casi listo / Aún no está listo* (importante = no listo, mejorable = casi listo, las sugerencias no bloquean), seis áreas (`REV_CATS`: contenido, enlaces, legibilidad, imágenes, buscadores, idiomas), peso de imágenes y SEO por página, y botones a SEO y a *Publicar*. Peso: solo se mide lo incrustado (las imágenes externas se cuentan aparte); más de 2,5 MB por página es *mejorable* y más de 6 MB *importante*; hay sugerencias para PNG pesados y fotos de más de 2400 px. Los avisos llevan `cat` (o se infiere en `catRev`), `pag` (se muestra la página) y, si procede, `fix` (acción que repite la revisión) o `abre` (`seo`|`idi`). En los elementos nuevos usa `bien` y no `ok` como clase (`.rev .ok` es otra cosa).

**Título SEO propio por página.** `tituloSEO` en `sitio` y en cada página (máx. 120). Manda sobre el título automático en el zip (`paginaEstatica` lo devuelve como `tituloSEO`), entra en las traducciones (`recorrerTextos`) y la auditoría lo cuenta. Se edita en el diálogo SEO.

**Recorrido avanzado.** `PASOS_AVANZADO` (7 pasos) junto a `PASOS_TOUR`; `iniciarTour('avanzado')`. Se llega desde el último paso del básico, desde Ctrl+K («Ayuda: recorrido avanzado») y el último paso ofrece volver al básico (`data-tour`). Un paso puede abrir un menú con `antes`; los clics dentro de `#tour` ya no cierran los desplegables.

**Pistas «?».** Añade `ayuda: 'texto'` a cualquier campo de `AJUSTES` (o de un campo de componente) y `campoHTML` pinta un botón `.q` junto a la etiqueta; al pulsarlo se abre una nota `.q-nota` bajo el campo (solo una a la vez, accesible por teclado, no toca los datos). En diálogos estáticos usa `btnAyuda('texto')`.

Para los tests: `tests/run.js` ya cubre la revisión (con una imagen de ~6 MB), el título SEO, ambos recorridos y las pistas (35 pruebas).

## Auditoría de errores (diciembre)

Encontrados y corregidos: (1) el título SEO propio de cada página (`tituloSEO`) se perdía al recargar y al deshacer, porque el guardado, la carga y los instantáneos de deshacer copian los campos de página a mano (`salida`, la carga y `V()`); ahora lo incluyen y `CLAVES_PAG` lo conserva al cambiar de plantilla; (2) si `sitio.descripcion` (u otros textos del sitio) no era texto, `seoAuditar` fallaba y la revisión no se pintaba; `normalizar` sanea ahora los textos del sitio y la revisión aísla ese fallo. **Regla para ediciones futuras:** un campo nuevo de página debe añadirse a `normalizar`, `salida`, la carga, `V()` y `CLAVES_PAG`.

Comprobado sin errores: revisión + SEO + idiomas + ambos recorridos + pistas en las 10 plantillas (0 errores de consola), revisión de 24 páginas (~2 s) restaurando la página de partida, sitio vacío, datos corruptos, triple clic en Revisar, y el zip SEO real (cada página lleva su `<title>` propio). Sin probar por falta de red: fuentes reales y el zip con fuentes locales.

## Editor en móvil y tablet

El editor se bloquea con el aviso «funciona mejor en un ordenador» solo por debajo de **700 px** de ancho (antes 860), así que un móvil o una tablet en horizontal sí lo abren. Entre 700 y 820 px los paneles se estrechan (176/224 px). Añadir con un toque, seleccionar y mover con ↑/↓ funcionan sin arrastrar. Con el ratón, arrastrar usa HTML5 drag and drop; con el dedo hay un **arrastre táctil propio** (ver más abajo).

## Paneles laterales plegables

Las pestañas `‹ ›` del borde (`#panL`, `#panR`), las teclas `[` y `]` o la paleta (Ctrl+K) ocultan el panel de elementos y el de ajustes. Las columnas de la rejilla son variables CSS (`--cl`, `--cr`) y `body.sin-izq` / `body.sin-der` las ponen a 0 (el panel queda `visibility:hidden`, fuera del orden de tabulación). Se guarda en `localStorage` (`panel_izq`, `panel_der`). La guía los muestra mientras dura y luego los devuelve a como estaban. Si añades un panel nuevo, usa estas variables en vez de fijar anchos en `grid-template-columns`.



## Pruebas automáticas (CI) y `.gitignore`

`.github/workflows/pruebas.yml` compila (`python3 src/build.py --check`) y pasa `node tests/run.js` en cada push a `main` y en cada pull request (Node 20 + Chromium de Playwright). `.gitignore` excluye `node_modules/`, zips y archivos del sistema. Si cambias `src/`, ejecuta `python3 src/build.py` y sube también `index.html` y `portfolio_arquitectura.html` (los compilados): son lo que sirve GitHub Pages.

## Guía de publicación

En **Exportar → Publicar en internet** hay pestañas Netlify / GitHub Pages / Cloudflare Pages: el paso 3 cambia según el servicio (`pubPaso3()`), con enlaces y una lista «Si algo no sale bien». Para añadir un servicio, amplía `pubSrv` y `pubPaso3()`.

## Accesibilidad de la web pública

`renderSitio` genera un enlace «Saltar al contenido» (`.s-skip`, solo visible al enfocarlo; no se pinta en el editor), un único `<main id="contenido" tabindex="-1">` alrededor de los bloques y `<nav aria-label="Principal">`. Las tarjetas de blog que abren un artículo son `div[role=button]` (no `article`). Auditado con axe-core: sin infracciones en las 10 plantillas salvo «sin h1» en la plantilla vacía (legítimo).

## Versiones y copias de seguridad

**Exportar → Versiones y copias…** (o Ctrl+K). El editor guarda versiones automáticas en IndexedDB (`portfolio_versiones` + `ver_<id>`): una cada ≥10 min de edición (y al ocultar la pestaña), sin duplicar contenido idéntico (hash), máx. 8 automáticas y 15 con nombre, sin pasar de ~150 MB. Antes de aplicar una plantilla, borrar todo, importar un JSON o restaurar se guarda «Antes de…». Un aviso discreto (máx. 1 al día) recuerda descargar una copia si pasaron 3 días de uso sin ninguna o >14 días desde la última (`localStorage`: `inicio_uso`, `copia_aviso`, `ultima_copia`). Las copias viven en el navegador: no sustituyen a descargar el `.json`.

## Skins de forma y «Mis skins»

Además de paleta y tipografías, un skin fija ahora **esquinas** (`esquinas`: recta / suave / redonda → clases `esq-*`, variable `--rad`) y **densidad** (`densidad`: normal / compacta / amplia → clases `den-*`, que reescalan `--py`). Están en `SKIN_CLAVES`, en cada skin, en `SITIO_DEF` y se validan en `normalizar`. CSS al final de `sitio.css`. Si añades un elemento con bordes nuevo, inclúyelo en el selector `:is(.esq-suave,.esq-redonda) :is(…)`.

**Mis skins:** Ajustes del sitio → «★ Guardar el aspecto actual como mi skin…» (hasta 12). Se guardan en `sitio.misSkins` (viajan con el proyecto y con el JSON; `sanearMisSkins` valida todo lo que llega de un archivo), aparecen con ★ en el desplegable, sobreviven a cambiar de plantilla (`CLAVES_SEO` incluye `misSkins`) y se eliminan con «🗑 Eliminar este skin propio». Funciones: `skinDe`, `guardarMiSkin`, `borrarMiSkin`.

## Arrastre táctil

Con el dedo (`pointerType === 'touch'`) el arrastre HTML5 se desactiva y entra el propio (`tFuente`…`tSoltar` en `editor.src.html`): mantener ~⅓ de segundo un elemento o una capa y arrastrar (un deslizamiento rápido sigue desplazando el panel), o el asa ⠿ de un bloque (inmediato). Aparece un «fantasma», la línea de destino y el lienzo se desplaza solo cerca de los bordes. Un toque normal sigue añadiendo o seleccionando. Probado con eventos táctiles emulados (CDP) en Chromium; **no en un móvil o tableta reales** (iOS Safari puede comportarse distinto con el gesto de pulsación larga).

## Plantilla «Diario y perfil capilar» y bloque «Línea de tiempo»

`PLANTILLAS.capilar` (diario personal, 5 páginas: Inicio, Evolución, Peinados, Cuidados, Contacto; skin Terracota): ficha del perfil capilar, cifras, antes/después, **línea de tiempo** de avances, fotos de seguimiento filtrables, diario (bloque Blog con fechas), archivo de peinados, rutina de lavado, calendario de tratamientos, productos, preguntas frecuentes y formulario de cita. Está pensada para sustituir los textos de ejemplo y borrar lo que sobre. Las imágenes vacías muestran el dibujo genérico de relleno de la app hasta que subas fotos.

El bloque nuevo **`linea_tiempo`** (`def('linea_tiempo', …)` en `runtime.js`, CSS «Línea de tiempo» en `sitio.css`) sirve para cualquier cronología: cada etapa tiene fecha/etapa, título, texto, foto opcional, cifra destacada y estado (hecho / en curso / próximo). Disposición alternada (zigzag) en pantallas anchas o lista; en móvil siempre una columna con la línea a la izquierda. Es una `<ol>` y el estado se dice con texto, no solo con color. Auditado con axe-core en las 5 páginas (escritorio y móvil): sin infracciones.

### Versión de negocio: `PLANTILLAS.peluqueria`

Derivada de la anterior para quien vive de los peinados y quiere promocionarse (6 páginas: Inicio, Servicios con tarifas, Trabajos con filtros, Transformaciones con la línea de tiempo como plan de tratamiento y casos antes/después, Consejos en formato blog, y Contacto con formulario de cita, horario y mapa). Lleva el tipo de datos estructurados `LocalBusiness` para Google. Cambia nombre, precios, textos y fotos de ejemplo.

## Imagen promocional (al compartir el enlace)

`imagen-promocional.png` (1200×630, <1 MB) es la imagen que muestran WhatsApp, Telegram, X, LinkedIn, Facebook, etc. al pegar la dirección de la página; las dos páginas llevan las etiquetas `og:*` y `twitter:*` en su `<head>`. Las redes necesitan una **URL absoluta**: está en `src/build.py` (`URL_SITIO`, ahora `https://lhamat123.github.io/portafolio/`). Si publicas en otra dirección, cámbiala allí, ejecuta `python3 src/build.py` y sube los dos HTML.

Para rediseñarla edita `src/imagen-promocional.html` y ejecuta `npm run imagen` (necesita Playwright). Súbela siempre junto a `index.html`: debe quedar en la misma carpeta.

**Ojo con el enlace del repositorio en GitHub** (`github.com/…/portafolio`): esa vista no lee las etiquetas del HTML, usa la «vista previa social» del repositorio, que se sube a mano en *Settings → General → Social preview → Edit → Upload an image* (sirve este mismo PNG; GitHub recomienda 1280×640 y recorta un poco 1200×630). Las redes sociales no actualizan al instante las vistas ya vistas: usa el depurador de Facebook/LinkedIn para forzar el refresco.

Las webs que exportas con **Exportar** ya generan su propia imagen social y sus etiquetas; esto solo afecta a las páginas del propio proyecto.

# Auditoría del constructor de portafolio

Fecha: 2026-12-10 · Alcance: `src/runtime.js` (motor + componentes), `src/editor.src.html` (editor, exportación, SEO), `src/sitio.css`, `src/build.py`.
Método: lectura completa del código, ejecución en Chromium sin red de todas las plantillas y componentes, y pruebas dirigidas de cada sospecha. Cada hallazgo marcado «verificado» se reprodujo en el navegador antes de corregirlo; `tests/run.js` los vuelve a comprobar (contra el código original, 14 de 17 pruebas fallan; contra el corregido pasan 17/17).

Estado: ✅ corregido · 🟡 pendiente (recomendado) · ℹ️ limitación conocida (decisión de diseño)

## Lo que ya estaba bien

- Todas las plantillas (7) y los 34 componentes se dibujan sin errores, en modo editor y en modo público.
- El texto de usuario pasa por `esc()` de forma consistente al dibujar la web; los enlaces por `safe()`.
- ZIP de exportación: cabecera UTF-8 y CRC correctos. Sin `</script` dentro del runtime ni del CSS.
- Carrera `putMedia`/`gcMedia`: descartada (no hay `await` entre subir una imagen y enlazarla).

## Críticos / altos

| # | Hallazgo | Dónde | Estado |
|---|---|---|---|
| 1 | **Editor «brickeado» por datos corruptos.** `normalizar` solo comprobaba que `tipo` existiera; un `items` que llegase como texto hacía fallar `renderAll()` en cada arranque (verificado) y el estado roto ya estaba guardado. | `normalizar`/`normComps` | ✅ `normalizar` fuerza objetos y listas, filtra elementos no válidos; `boot()` tiene `try/catch`: conserva una copia en IndexedDB (`portfolio_data_v2_rota`) y arranca en blanco |
| 2 | **XSS al importar un proyecto ajeno** (verificado: se ejecutaba código al abrir Capas/Idiomas y al importar un bloque HTML). Faltaba `esc()` en `data-id`, `data-go`, `data-idi`, `hreflang`. | editor | ✅ `esc()` en los 4 puntos; `normalizar` fuerza ids `[\w-]` únicos y códigos de idioma válidos; el bloque HTML se previsualiza en el editor dentro de un iframe `sandbox` sin scripts (la web publicada lo sigue insertando tal cual) |
| 3 | **Hash malformado deja la web en blanco** (`#/%E0%A4%A` → `decodeURIComponent` lanza). Verificado. | `leerRuta` | ✅ `try/catch` |
| 4 | **Aplicar una plantilla borraba ajustes del sitio**: `url`, verificaciones de Google/Bing, imagen social, redirecciones, idiomas, traducciones, descripción. | `aplicarPlantilla` | ✅ se conservan (`CLAVES_SEO`, y `CLAVES_PAG` en plantillas de una página) |
| 5 | **Lector del blog**: tras pulsar un enlace interno (`#/gira`) el lector quedaba abierto encima de la página nueva y con el scroll bloqueado (verificado); las tarjetas con solo enlace abrían un lector vacío. | `activarComp` blog | ✅ se cierra al navegar; tarjeta «solo enlace» navega directamente (`data-solo`) |
| 6 | **`safe()` se saltaba con `java\tscript:`** (los navegadores ignoran tabs/saltos de línea en el esquema). Verificado. | `safe` | ✅ se evalúa sobre la URL sin caracteres de control ni espacios |

## Medios

| # | Hallazgo | Estado |
|---|---|---|
| 7 | Fuga de oyentes: 2 `addEventListener` en `document` por cada cambio de página o de idioma (verificado: 12 tras 6 cambios) | ✅ registro único + referencia mutable (`NAV_ACT`, `NAV_DOC`, `IDI_DOC`) |
| 8 | `externalizarMedia` ignoraba `paginas` y `sitio`: las imágenes `data:` de las páginas 2+ quedaban incrustadas y se duplicaban en los 80 estados del historial | ✅ recorre componentes, páginas y sitio |
| 9 | Blog programado: una entrada con la fecha de hoy se publicaba a las **12:00**, no a las 00:00 | ✅ medianoche local |
| 10 | Componentes de tipo desconocido se descartaban sin avisar al importar | ✅ aviso en el toast («N elementos de un tipo desconocido no se importaron») |
| 11 | Tema e idioma elegidos por el visitante se guardaban con el nombre **traducido** del sitio como clave, así que se perdían al cambiar de idioma | ✅ `claveSitio()` usa siempre el nombre base |
| 12 | `cambiarPagina`: si `pintar` fallaba, `RT.busy` quedaba en `true` y la navegación se bloqueaba | ✅ `try/finally` |
| 13 | Cada guardado abría una conexión nueva a IndexedDB sin cerrarla; `pagehide` no garantiza que la transacción termine | ✅ conexión única reutilizada + `visibilitychange` + solo guarda si hay cambios pendientes |
| 14 | Un `alert()` bloqueante en cada edición cuando falla el guardado | ✅ una sola vez hasta que un guardado funcione |
| 15 | HEIC/imagen corrupta: `optimizarImagen` quedaba pendiente para siempre (el mensaje de HEIC era inalcanzable) | ✅ `onerror` en lector e imagen, la promesa se rechaza |
| 16 | `familiasUsadas` buscaba el nombre como subcadena: «Interiorismo» activaba Inter, «Floral» Lora, «Antonio» Anton, y el zip incluía tipografías no usadas | ✅ solo nombre entre comillas, id exacto o `font-family` |
| 17 | Hash del CSS exportado sin las `@font-face`: al cambiar de tipografía la URL no cambiaba y la caché `immutable` (1 año) servía CSS viejo | ✅ el hash usa el CSS final |

## Bajos

| # | Hallazgo | Estado |
|---|---|---|
| 18 | Redirecciones: `JSON.stringify(dest)` dentro de `<script>` sin escapar `<`; `r.de` con `../` generaba rutas fuera de la carpeta del zip | ✅ |
| 19 | Apple Music: el trozo de ruta capturado podía llevar `../` | ✅ |
| 20 | `build.py` con ruta absoluta fija (`/home/claude/portfolio/`): no funcionaba en ningún otro equipo | ✅ portable, con `--check`, validación y comprobación de sintaxis |
| 21 | Código muerto: variable `n` en `formulario`, `n/ini` en `proyectos`, clave `ancla` duplicada en `G.SITIO` | ✅ eliminado |

## Pendiente (recomendado, no aplicado por riesgo o tamaño)

| # | Mejora | Por qué | Esfuerzo |
|---|---|---|---|
| P1 | **Guardar las imágenes aparte** (`media:<id>`) en vez de un único objeto con todo en base64 | Cada pausa de 450 ms al teclear reescribe decenas de MB y congela la pestaña; consume cuota | Medio: tocar `salida()`, `doSave`, `boot` y migrar datos existentes |
| P2 | **Dos pestañas del editor se pisan** (gana la última en guardar) | Pérdida silenciosa de trabajo | Bajo: guardar un `rev` y avisar si cambió, o `BroadcastChannel` |
| P3 | **Rendimiento por pulsación**: `JSON.stringify` del sitio entero en `commit`, `gcMedia` escanea los 80 snapshots, los campos `sitio.*` llaman a `renderAll()` por tecla | Lag con sitios grandes | Medio: debounce de `snap` y `sincAnclas` |
| P4 | El buscador de elementos recrea el `<input>` en cada tecla | Rompe teclas muertas (´+a) e IME | Bajo: repintar solo el contenedor de resultados |
| P5 | Accesibilidad del panel: diálogos sin `aria-modal`, foco inicial ni trampa de foco; botones dentro de `<summary>`; 4 `outline:none` frente a 1 `:focus-visible` | Uso con teclado y lector de pantalla | Medio |
| P6 | Cambiar de paleta pisa el acento personalizado | Probablemente intencionado; decidir | Bajo |
| P7 | Código muerto en el editor: `<datalist id="dlLinks">`/`refrescarEnlaces`, `setPathAny`/`_set`, parámetro `sinCommit`; `mapaPos` conserva páginas borradas | Limpieza | Bajo |
| P8 | `<h1>` único por página y jerarquía de títulos (`h2`→`h3`) en componentes; `aria-label` en titulares que se parten por letras (`dividir`) | SEO y lectores de pantalla | Bajo |

## Limitaciones conocidas (diseño)

- **Páginas estáticas exportadas (SEO):** el blog programado, la lista de «próximos eventos» y el año del pie se calculan **al exportar**, no al visitar. Una entrada fechada en el futuro no aparece sola: hay que volver a exportar. Solución posible: hidratar en cliente (`activarEstatico`) filtrando por un `data-fecha` en cada tarjeta.
- **Componente «HTML»:** inserta el código tal cual en la web publicada (es su función). Quien edite el sitio es responsable de lo que pegue ahí.
- **Formulario:** depende de servicios externos (Web3Forms/FormSubmit/Formspree); FormSubmit exige confirmar el correo la primera vez. Sin límite de envíos propio.

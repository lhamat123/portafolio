/* ═══ MOTOR DEL SITIO ═══
   Registro de componentes (campos editables + valores por defecto + cómo se dibuja),
   migración del formato antiguo, comportamientos (slides, carrusel, contadores…).
   Lo usan tanto el editor como la página pública, así lo que ves al editar es lo que se publica. */
(function (G) {
'use strict';

const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lora:wght@400;600;700&family=EB+Garamond:wght@400;600;700&family=Libre+Baskerville:wght@400;700&family=Crimson+Pro:wght@300;400;600;700&family=Merriweather:wght@300;400;700&family=Fraunces:wght@300;400;600;700&family=Bodoni+Moda:wght@400;600;700&family=Cinzel:wght@400;600;700&family=DM+Serif+Display&family=Abril+Fatface&family=Montserrat:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;600;700&family=Raleway:wght@300;400;600;700&family=Jost:wght@300;400;500;600;700&family=Work+Sans:wght@300;400;600;700&family=DM+Sans:wght@300;400;500;700&family=Outfit:wght@300;400;600;700&family=Space+Grotesk:wght@300;400;500;700&family=Syne:wght@400;600;700;800&family=Oswald:wght@300;400;500;700&family=Bebas+Neue&family=Anton&family=Space+Mono:wght@400;700&family=Caveat:wght@400;600;700&family=Dancing+Script:wght@400;600;700&family=Great+Vibes&family=Pacifico&display=swap';
const FUENTES_LISTA = [
  ['cormorant', 'Cormorant Garamond · elegante serif', "'Cormorant Garamond',serif"],
  ['playfair', 'Playfair Display · serif clásica', "'Playfair Display',serif"],
  ['lora', 'Lora · serif de lectura', "'Lora',serif"],
  ['ebgaramond', 'EB Garamond · serif humanista', "'EB Garamond',serif"],
  ['baskerville', 'Libre Baskerville · serif editorial', "'Libre Baskerville',serif"],
  ['crimson', 'Crimson Pro · serif literaria', "'Crimson Pro',serif"],
  ['merriweather', 'Merriweather · serif robusta', "'Merriweather',serif"],
  ['fraunces', 'Fraunces · serif con carácter', "'Fraunces',serif"],
  ['bodoni', 'Bodoni Moda · moda / contraste', "'Bodoni Moda',serif"],
  ['cinzel', 'Cinzel · capitales romanas', "'Cinzel',serif"],
  ['dmserif', 'DM Serif Display · display serif', "'DM Serif Display',serif"],
  ['abril', 'Abril Fatface · display negrita', "'Abril Fatface',serif"],
  ['montserrat', 'Montserrat · sans moderna', "'Montserrat',sans-serif"],
  ['inter', 'Inter · sans neutra', "'Inter',sans-serif"],
  ['poppins', 'Poppins · sans geométrica', "'Poppins',sans-serif"],
  ['raleway', 'Raleway · sans elegante', "'Raleway',sans-serif"],
  ['jost', 'Jost · sans estilo Futura', "'Jost',sans-serif"],
  ['worksans', 'Work Sans · sans versátil', "'Work Sans',sans-serif"],
  ['dmsans', 'DM Sans · sans limpia', "'DM Sans',sans-serif"],
  ['outfit', 'Outfit · sans redondeada', "'Outfit',sans-serif"],
  ['grotesk', 'Space Grotesk · sans técnica', "'Space Grotesk',sans-serif"],
  ['syne', 'Syne · sans artística', "'Syne',sans-serif"],
  ['oswald', 'Oswald · condensada', "'Oswald',sans-serif"],
  ['bebas', 'Bebas Neue · condensada mayúsculas', "'Bebas Neue',sans-serif"],
  ['anton', 'Anton · impacto', "'Anton',sans-serif"],
  ['spacemono', 'Space Mono · monoespaciada', "'Space Mono',monospace"],
  ['caveat', 'Caveat · manuscrita', "'Caveat',cursive"],
  ['dancing', 'Dancing Script · caligrafía', "'Dancing Script',cursive"],
  ['greatvibes', 'Great Vibes · caligrafía fina', "'Great Vibes',cursive"],
  ['pacifico', 'Pacifico · rotulada', "'Pacifico',cursive"]
];
const FUENTES = {}; FUENTES_LISTA.forEach(f => { FUENTES[f[0]] = f[2]; });
const FUENTE_OPC = FUENTES_LISTA.map(f => [f[0], f[1]]);
const PALETAS = {
  calido: { n: 'Cálido (original, contraste corregido)', cream: '#f5f2ed', ink: '#1a1814', warm: '#7a6240', lw: '#c9b99a', arena: '#f0ebe3', blanco: '#ffffff', acento: '#8b7355' },
  piedra: { n: 'Piedra y grafito', cream: '#eceae6', ink: '#15161a', warm: '#4a505b', lw: '#b9bec7', arena: '#e0ded9', blanco: '#f8f7f5', acento: '#2f3a45' },
  cobalto: { n: 'Cal y cobalto', cream: '#f3f4f1', ink: '#0c1222', warm: '#2446c4', lw: '#a3b5ff', arena: '#e5e8e2', blanco: '#ffffff', acento: '#2446c4' },
  salvia: { n: 'Salvia y tinta verde', cream: '#eef0ea', ink: '#17211c', warm: '#41584a', lw: '#b0c8b5', arena: '#dfe4d8', blanco: '#f8faf6', acento: '#41584a' },
  ciruela: { n: 'Ciruela y rosa pálido', cream: '#f5eff2', ink: '#1c1218', warm: '#7a2e55', lw: '#e6b4cd', arena: '#eadfe5', blanco: '#fdf9fb', acento: '#7a2e55' },
  carbon: { n: 'Blanco y negro duro', cream: '#f6f6f4', ink: '#0a0a0a', warm: '#3d3d3d', lw: '#bdbdbd', arena: '#e8e8e5', blanco: '#ffffff', acento: '#0a0a0a' },
  senal: { n: 'Tinta y amarillo señal', cream: '#f5f4ee', ink: '#121212', warm: '#5e5200', lw: '#ffd93a', arena: '#ebe9dd', blanco: '#ffffff', acento: '#ffcf00' },
  /* paletas de los skins (también se pueden elegir sueltas); contraste texto/fondo comprobado ≥ 4,5 */
  medianoche: { n: 'Medianoche y azul eléctrico', cream: '#eef0f6', ink: '#0b1020', warm: '#3b4a8c', lw: '#a9b6e0', arena: '#e0e4ef', blanco: '#fafbfe', acento: '#3452d9' },
  papel: { n: 'Papel de periódico y rojo tinta', cream: '#f4efe4', ink: '#1b1a17', warm: '#8c2f1b', lw: '#e0b8ac', arena: '#ebe4d2', blanco: '#fbf8f0', acento: '#a3321c' },
  terracota: { n: 'Terracota y arena', cream: '#f7efe6', ink: '#2a1810', warm: '#9a4326', lw: '#efc2a8', arena: '#f0e2d2', blanco: '#fffaf4', acento: '#a8472a' },
  hormigon: { n: 'Hormigón y naranja obra', cream: '#e8e8e4', ink: '#0a0a0a', warm: '#3a3a3a', lw: '#a9a9a3', arena: '#d8d8d3', blanco: '#f5f5f2', acento: '#b03a09' },
  dorado: { n: 'Carbón y dorado antiguo', cream: '#f4f0e6', ink: '#14110a', warm: '#6f5209', lw: '#d9c48a', arena: '#ebe3cf', blanco: '#fbf8f0', acento: '#7d5a06' }
};
/* — modo oscuro del visitante — */
const _hx = h => { h = String(h).replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
const _mez = (a, b, t) => { const A = _hx(a), B = _hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const _lum = h => { const [r, g, b] = _hx(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; };
const _cr = (a, b) => { const x = _lum(a), y = _lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const _hexOk = h => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h || '');
function varsOscuro(PAL, acento) {
  const ac = _hexOk(acento) ? acento : PAL.acento, bg = _mez(PAL.ink, '#ffffff', .035);
  let a = ac, t = 0; while (_cr(a, bg) < 4.6 && t < .92) { t += .06; a = _mez(ac, '#ffffff', t); }
  return `--d-cream:${bg};--d-ink:${PAL.cream};--d-warm:${PAL.lw};--d-lw:${PAL.lw};--d-arena:${_mez(PAL.ink, '#ffffff', .09)};--d-blanco:${_mez(PAL.ink, '#ffffff', .14)};--d-acento:${a};--cream-o:${PAL.cream};--ink-o:${PAL.ink};--warm-o:${PAL.warm};--acento-o:${ac};`;
}
/* clave de localStorage del sitio: siempre el nombre en el idioma base (una vista traducida lleva el original en _clave),
   para que tema e idioma elegidos no se «pierdan» al cambiar de idioma */
function claveSitio(S) { return String((S && (S._clave || S.nombre)) || ''); }
function temaInicial(S, ed, est) {
  const modo = S.modoOscuro || 'no'; if (modo === 'no') return false;
  if (est) return modo === 'oscuro';
  if (!ed) { try { const v = localStorage.getItem('sitio_tema:' + claveSitio(S)); if (v === 'oscuro') return true; if (v === 'claro') return false; } catch (e) { } }
  if (modo === 'oscuro') return true;
  if (modo === 'auto' && !ed && window.matchMedia) return matchMedia('(prefers-color-scheme: dark)').matches;
  return false;
}
const PAREJAS = {
  editorial: { n: 'Editorial · Bodoni + Lora', fuente: 'bodoni', fuenteTxt: 'lora' },
  clasica: { n: 'Clásica · Playfair + Lora', fuente: 'playfair', fuenteTxt: 'lora' },
  suiza: { n: 'Suiza · Inter en todo', fuente: 'inter', fuenteTxt: 'inter' },
  moderna: { n: 'Moderna · Syne + DM Sans', fuente: 'syne', fuenteTxt: 'dmsans' },
  tecnica: { n: 'Técnica · Space Grotesk + Inter', fuente: 'grotesk', fuenteTxt: 'inter' },
  monumento: { n: 'Monumento · Anton + Work Sans', fuente: 'anton', fuenteTxt: 'worksans' },
  humanista: { n: 'Humanista · Fraunces + Jost', fuente: 'fraunces', fuenteTxt: 'jost' },
  original: { n: 'Original · Cormorant + Montserrat', fuente: 'cormorant', fuenteTxt: '' }
};
/* ═══ SKINS ═══
   Un skin es un aspecto completo que se aplica con un clic: paleta + pareja tipográfica + ajustes de estilo.
   NO toca el contenido ni los ajustes de identidad/SEO/idiomas (nombre, pie, nav, idiomas…).
   Cada skin define TODAS las claves de `ajustes`, así que pasar de uno a otro no deja restos del anterior.
   Para crear uno nuevo: (1) paleta en PALETAS si hace falta, (2) entrada aquí con fuentes de FUENTES_LISTA
   (así no hay que tocar FONTS_URL), (3) nada más: aparece solo en el selector de Ajustes del sitio. */
const SKIN_CLAVES = ['grano', 'titulosApretados', 'sinEtiquetas', 'sinNumeros', 'escalaTit', 'escalaTxt', 'cortina', 'progreso', 'fxGlobal', 'modoOscuro', 'btnFx', 'esquinas', 'densidad'];
const O_ESQUINAS = [['recta', 'Rectas (esquinas vivas)'], ['suave', 'Suaves'], ['redonda', 'Muy redondeadas']];
const O_DENSIDAD = [['normal', 'Normal'], ['compacta', 'Compacta (menos aire entre secciones)'], ['amplia', 'Amplia (más aire)']];
const SKINS = {
  medianoche: {
    n: 'Medianoche · tecnología nocturna', d: 'Empieza en oscuro, azul eléctrico, tipografía técnica y títulos compactos.',
    paleta: 'medianoche', fuente: 'grotesk', fuenteTxt: 'inter',
    ajustes: { grano: false, titulosApretados: true, sinEtiquetas: false, sinNumeros: false, escalaTit: 100, escalaTxt: 100, cortina: false, progreso: true, fxGlobal: 'ninguno', modoOscuro: 'oscuro', btnFx: 'brillo', esquinas: 'suave', densidad: 'compacta' }
  },
  revista: {
    n: 'Revista · papel y tinta', d: 'Serif de alto contraste sobre papel, rojo tinta, títulos grandes y grano de impresión.',
    paleta: 'papel', fuente: 'bodoni', fuenteTxt: 'lora',
    ajustes: { grano: true, titulosApretados: true, sinEtiquetas: false, sinNumeros: false, escalaTit: 112, escalaTxt: 100, cortina: false, progreso: false, fxGlobal: 'ninguno', modoOscuro: 'no', btnFx: 'relleno', esquinas: 'recta', densidad: 'amplia' }
  },
  terracota: {
    n: 'Terracota · cálido y humano', d: 'Tonos de barro y arena, serif amable con sans redondeada, sin numeración y entrada en cortina.',
    paleta: 'terracota', fuente: 'fraunces', fuenteTxt: 'jost',
    ajustes: { grano: true, titulosApretados: false, sinEtiquetas: false, sinNumeros: true, escalaTit: 100, escalaTxt: 105, cortina: true, progreso: false, fxGlobal: 'ninguno', modoOscuro: 'no', btnFx: 'flecha', esquinas: 'redonda', densidad: 'normal' }
  },
  brutalista: {
    n: 'Brutalista · hormigón', d: 'Gris cemento y naranja de obra, titulares enormes en Anton, sin adornos ni grano.',
    paleta: 'hormigon', fuente: 'anton', fuenteTxt: 'worksans',
    ajustes: { grano: false, titulosApretados: true, sinEtiquetas: false, sinNumeros: false, escalaTit: 118, escalaTxt: 100, cortina: false, progreso: true, fxGlobal: 'ninguno', modoOscuro: 'no', btnFx: 'relleno', esquinas: 'recta', densidad: 'compacta' }
  },
  lujo: {
    n: 'Lujo oscuro · carbón y dorado', d: 'Empieza en oscuro, dorado antiguo, capitales romanas Cinzel con Raleway y entrada en cortina.',
    paleta: 'dorado', fuente: 'cinzel', fuenteTxt: 'raleway',
    ajustes: { grano: true, titulosApretados: false, sinEtiquetas: false, sinNumeros: false, escalaTit: 96, escalaTxt: 100, cortina: true, progreso: true, fxGlobal: 'ninguno', modoOscuro: 'oscuro', btnFx: 'espaciado', esquinas: 'recta', densidad: 'amplia' }
  }
};
/* Aplica un skin a los ajustes del sitio (modifica `sitio`). Devuelve true si el skin existe. */
function skinDe(sitio, clave) {
  if (SKINS[clave]) return SKINS[clave];
  const m = sitio && _esObj(sitio.misSkins) && Object.prototype.hasOwnProperty.call(sitio.misSkins, clave) ? sitio.misSkins[clave] : null;
  return m || null;
}
function aplicarSkin(sitio, clave) {
  const k = skinDe(sitio, clave); if (!k || !sitio) return false;
  sitio.skin = clave; sitio.paleta = k.paleta; sitio.acento = k.acento || PALETAS[k.paleta].acento;
  sitio.fuente = k.fuente; sitio.fuenteTxt = k.fuenteTxt; sitio.pareja = '';
  SKIN_CLAVES.forEach(c => { sitio[c] = k.ajustes[c]; });
  return true;
}
/* «Mis skins»: guarda el aspecto actual del sitio con un nombre. Viaja dentro de los datos del proyecto (sitio.misSkins). Devuelve la clave. */
function guardarMiSkin(sitio, nombre) {
  if (!sitio) return '';
  if (!_esObj(sitio.misSkins)) sitio.misSkins = {};
  nombre = String(nombre || '').trim().slice(0, 40) || 'Mi skin';
  const usados = Object.keys(sitio.misSkins); let n = 1, id;
  do { id = 'mi-' + (slug(nombre).slice(0, 24) || 'skin') + (n > 1 ? '-' + n : ''); n++; } while (usados.includes(id) || SKINS[id]);
  if (usados.length >= 12) return '';
  const a = {}; SKIN_CLAVES.forEach(c => { a[c] = sitio[c]; });
  sitio.misSkins[id] = { n: nombre, d: 'Skin propio', paleta: sitio.paleta, acento: sitio.acento, fuente: sitio.fuente, fuenteTxt: sitio.fuenteTxt || '', ajustes: a };
  sitio.skin = id;
  return id;
}
function borrarMiSkin(sitio, clave) {
  if (!sitio || !_esObj(sitio.misSkins) || !sitio.misSkins[clave]) return false;
  delete sitio.misSkins[clave]; if (sitio.skin === clave) sitio.skin = '';
  return true;
}
/* sanea los skins propios de un archivo (pueden venir de otra versión o estar manipulados) */
function sanearMisSkins(ms) {
  const out = {}; if (!_esObj(ms)) return out;
  const val = { grano: 'b', titulosApretados: 'b', sinEtiquetas: 'b', sinNumeros: 'b', cortina: 'b', progreso: 'b' };
  Object.keys(ms).slice(0, 12).forEach(id => {
    const k = ms[id]; if (!/^mi-[a-z0-9-]{1,30}$/.test(id) || SKINS[id] || !_esObj(k) || !PALETAS[k.paleta] || !FUENTES[k.fuente]) return;
    const a = _esObj(k.ajustes) ? k.ajustes : {}, o = {};
    SKIN_CLAVES.forEach(c => { o[c] = a[c]; });
    Object.keys(val).forEach(c => { o[c] = !!o[c]; });
    o.escalaTit = Math.min(220, Math.max(50, Number(o.escalaTit) || 100)); o.escalaTxt = Math.min(220, Math.max(70, Number(o.escalaTxt) || 100));
    if (!O_FX.some(x => x[0] === o.fxGlobal)) o.fxGlobal = 'ninguno';
    if (!['no', 'boton', 'auto', 'oscuro'].includes(o.modoOscuro)) o.modoOscuro = 'no';
    if (!['espaciado', 'relleno', 'flecha', 'brillo', 'elevar', 'pulso'].includes(o.btnFx)) o.btnFx = 'espaciado';
    if (!O_ESQUINAS.some(x => x[0] === o.esquinas)) o.esquinas = 'recta';
    if (!O_DENSIDAD.some(x => x[0] === o.densidad)) o.densidad = 'normal';
    out[id] = { n: String(k.n == null ? 'Mi skin' : k.n).slice(0, 40), d: 'Skin propio', paleta: k.paleta, acento: /^#[0-9a-fA-F]{6}$/.test(k.acento) ? k.acento : PALETAS[k.paleta].acento, fuente: k.fuente, fuenteTxt: FUENTES[k.fuenteTxt] ? k.fuenteTxt : '', ajustes: o };
  });
  return out;
}
let SITIO_ACT = null;
const GRAD = ['linear-gradient(135deg,#2c2820,#6b5a47)','linear-gradient(160deg,#1e2428,#3d5060)','linear-gradient(120deg,#2a2118,#554330)','linear-gradient(145deg,#1a1f1c,#3d5045)','linear-gradient(135deg,#38281e,#553d2d)','linear-gradient(135deg,#28283a,#3d3d5c)','linear-gradient(135deg,#203028,#2e4538)'];
const GRAD0 = GRAD.slice();
/* Los degradados de relleno (hero, slides, proyectos, carrusel, antes/después) y el trazo del arte siguen la paleta activa.
   Con «calido» (la original) se restauran los marrones/azules de siempre. El extremo claro se oscurece hasta luminancia ≤ .14
   para que el texto blanco encima conserve contraste ≥ 4,5. */
const _ARTE_COL = { a: '%231a1814', b: '%23b8a98a', ad: '%23ffffff', bd: '%23c9b99a', f1: '#e4dccd', f2: '#cfc4af', g1: '#e6dfd1', g2: '#d2c7b2' };
let PAL_GRAD = 'calido';
function ajustarGrad(PAL, clave) {
  if (clave === PAL_GRAD) return; PAL_GRAD = clave;
  const h = c => c.replace('#', '%23');
  if (clave === 'calido' || !PAL) {
    GRAD0.forEach((g, i) => { GRAD[i] = g; });
    Object.assign(_ARTE_COL, { a: '%231a1814', b: '%23b8a98a', ad: '%23ffffff', bd: '%23c9b99a', f1: '#e4dccd', f2: '#cfc4af', g1: '#e6dfd1', g2: '#d2c7b2' });
    return;
  }
  const fam = [PAL.warm, PAL.acento, PAL.lw];
  const ang = [135, 160, 120, 145, 135, 135, 135];
  for (let i = 0; i < GRAD.length; i++) {
    const base = _mez(PAL.ink, fam[i % 3], i % 2 ? .22 : .12);
    let t = .5 + (i % 4) * .08, end = _mez(base, fam[i % 3], t);
    while (_lum(end) > .14 && t > .05) { t -= .05; end = _mez(base, fam[i % 3], t); }
    GRAD[i] = `linear-gradient(${ang[i]}deg,${base},${end})`;
  }
  Object.assign(_ARTE_COL, { a: h(PAL.ink), b: h(_mez(PAL.lw, PAL.warm, .35)), ad: '%23ffffff', bd: h(PAL.lw),
    f1: _mez(PAL.arena, PAL.lw, .12), f2: _mez(PAL.arena, PAL.lw, .45), g1: _mez(PAL.arena, PAL.lw, .2), g2: _mez(PAL.arena, PAL.lw, .55) });
}
const MOSAICO = [7,5,4,4,4,6,6];

/* ── utilidades ── */
let MEDIA = {};
function setMedia(m) { MEDIA = m || {}; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function uid() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function U(v) { if (!v) return ''; v = String(v); if (/^~\d$/.test(v)) return ''; return v[0] === '@' ? (MEDIA[v.slice(1)] || '') : v; }
/* Arte de relleno: cuando una imagen aún no existe se dibuja un plano arquitectónico abstracto
   (volúmenes, luz, líneas de cota) para que el sitio nunca parezca vacío ni a medio hacer. */
let ARTE_N = 0, ARTE_B = 0;
function arteSeed(id) { let h = 0; String(id || '').split('').forEach(ch => { h = (h * 31 + ch.charCodeAt(0)) >>> 0; }); ARTE_B = h % 6; ARTE_N = 0; }
const ARTE_SVG = [
  /* 0 volúmenes escalonados con sol */
  (a, b) => `<circle cx='620' cy='150' r='70' fill='${a}' opacity='.16'/><path d='M0 470H800V600H0Z' fill='${b}' opacity='.35'/><path d='M90 470V270H330V470ZM330 470V190H520V470ZM520 470V330H700V470Z' fill='${a}' opacity='.10'/><path d='M90 270H330M330 190H520M520 330H700M90 470H700' stroke='${a}' stroke-opacity='.55' stroke-width='1.5' fill='none'/><path d='M330 190V470M520 190V470' stroke='${a}' stroke-opacity='.35' fill='none'/><path d='M140 330h50M140 370h50M140 410h50M380 250h60M380 300h60M380 350h60M380 400h60' stroke='${a}' stroke-opacity='.4' stroke-width='6' fill='none'/>`,
  /* 1 fachada en retícula */
  (a, b) => `<rect x='150' y='70' width='500' height='460' fill='${a}' opacity='.07'/>${Array.from({length: 6}, (_, i) => `<path d='M${150 + i * 100} 70V530' stroke='${a}' stroke-opacity='.4'/>`).join('')}${Array.from({length: 6}, (_, i) => `<path d='M150 ${70 + i * 92}H650' stroke='${a}' stroke-opacity='.4'/>`).join('')}<path d='M250 162H450V346H250ZM450 346H650V530H450Z' fill='${a}' opacity='.18'/><path d='M150 70L650 530' stroke='${b}' stroke-opacity='.5' stroke-width='1.5'/><path d='M120 560H680' stroke='${a}' stroke-opacity='.6' stroke-width='2'/>`,
  /* 2 arcos y luz */
  (a, b) => `<path d='M120 540V300A100 100 0 0 1 320 300V540ZM360 540V240A100 100 0 0 1 560 240V540Z' fill='${a}' opacity='.10'/><path d='M120 540V300A100 100 0 0 1 320 300V540M360 540V240A100 100 0 0 1 560 240V540' stroke='${a}' stroke-opacity='.6' stroke-width='1.5' fill='none'/><path d='M600 540L700 120H800V540Z' fill='${b}' opacity='.28'/><path d='M0 540H800' stroke='${a}' stroke-opacity='.5' stroke-width='2'/><circle cx='700' cy='110' r='36' fill='${a}' opacity='.2'/>`,
  /* 3 cubierta inclinada */
  (a, b) => `<path d='M100 500V300L400 160L700 300V500Z' fill='${a}' opacity='.09'/><path d='M100 300L400 160L700 300M100 500V300M700 500V300M100 500H700M400 160V500' stroke='${a}' stroke-opacity='.55' stroke-width='1.5' fill='none'/><path d='M400 160L700 300V500H400Z' fill='${b}' opacity='.25'/><path d='M200 380h80v120h-80ZM500 380h120v60H500Z' stroke='${a}' stroke-opacity='.5' fill='none'/><path d='M0 500H800' stroke='${a}' stroke-opacity='.4'/>`,
  /* 4 escalera / sección */
  (a, b) => `${Array.from({length: 9}, (_, i) => `<path d='M${100 + i * 70} ${520 - i * 48}H${170 + i * 70}V${568 - i * 48}H${100 + i * 70}Z' fill='${a}' opacity='${(.08 + i * .02).toFixed(2)}'/>`).join('')}<path d='M100 520H170V472H240V424H310V376H380V328H450V280H520V232H590V184H660V136H730' stroke='${a}' stroke-opacity='.6' stroke-width='1.5' fill='none'/><circle cx='150' cy='150' r='90' stroke='${b}' stroke-opacity='.4' fill='none'/><circle cx='150' cy='150' r='60' stroke='${a}' stroke-opacity='.25' fill='none'/>`,
  /* 5 planta de cotas */
  (a, b) => `<path d='M130 120H670V480H130Z M130 300H400 M400 120V480 M520 300V480' stroke='${a}' stroke-opacity='.55' stroke-width='3' fill='none'/><path d='M130 120H400V300H130Z' fill='${a}' opacity='.09'/><path d='M400 300H670V480H400Z' fill='${b}' opacity='.22'/><path d='M130 90H670M130 82V98M670 82V98M100 120V480M92 120H108M92 480H108' stroke='${a}' stroke-opacity='.4' fill='none'/><path d='M400 300a40 40 0 0 1 40 -40' stroke='${a}' stroke-opacity='.5' fill='none'/>`
];
function arte(grad, claro, fijo) {
  const k = fijo != null ? fijo % ARTE_SVG.length : (ARTE_B + (ARTE_N++)) % ARTE_SVG.length;
  const a = claro ? _ARTE_COL.a : _ARTE_COL.ad, b = claro ? _ARTE_COL.b : _ARTE_COL.bd;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600' preserveAspectRatio='xMidYMid slice'>${ARTE_SVG[k](a, b)}</svg>`;
  const url = 'data:image/svg+xml,' + svg.replace(/#/g, '%23').replace(/"/g, "'").replace(/</g, '%3C').replace(/>/g, '%3E').replace(/\s{2,}/g, ' ');
  return `background:url("${url.replace(/%2523/g, '%23')}") center/cover no-repeat,${grad}`;
}
const ARTE_NOMBRES = ['Volúmenes y sol', 'Fachada en retícula', 'Arcos y luz', 'Cubierta inclinada', 'Escalera en sección', 'Planta con cotas'];
function bgImg(v, fb) {
  const u = U(v), m = /^~(\d)$/.exec(String(v == null ? '' : v)), f = m ? Number(m[1]) : null;
  if (u) return `background-image:url('${u.replace(/'/g, '%27')}')`;
  if (fb && /^background:linear-gradient/.test(fb)) return arte(fb.slice(11), false, f);
  if (!fb) return arte(`linear-gradient(135deg,${_ARTE_COL.f1},${_ARTE_COL.f2})`, true, f);
  if (/#d8d0c2/.test(fb)) return arte(`linear-gradient(135deg,${_ARTE_COL.g1},${_ARTE_COL.g2})`, true, f);
  return fb;
}
/* Ruta de un archivo o carpeta del equipo («C:\Users\yo\doc.pdf», «/Users/yo/doc.pdf», «\\servidor\carpeta») → enlace file:// */
function aEnlace(u) {
  u = String(u == null ? '' : u).trim(); if (!u) return '';
  if (/^[a-zA-Z]:[\\/]/.test(u)) return 'file:///' + encodeURI(u.replace(/\\/g, '/')).replace(/#/g, '%23');
  if (/^\\\\[^\\]/.test(u)) return 'file:' + encodeURI(u.replace(/\\/g, '/')).replace(/#/g, '%23');
  if (/^\/(Users|home|Volumes|mnt|opt|var|srv|tmp|etc|media|Applications)\//.test(u)) return 'file://' + encodeURI(u).replace(/#/g, '%23');
  return u;
}
/* Los navegadores ignoran tabuladores, saltos de línea y espacios dentro del esquema («java\tscript:»),
   así que se comprueba sobre la dirección sin caracteres de control ni espacios. */
function safe(u) { u = aEnlace(u); return /^(javascript|data|vbscript):/i.test(u.replace(/[\u0000- \u007f-\u009f​-‍﻿]/g, '')) ? '#' : u; }
/* qué es un enlace: otra parte del sitio, una web, algo del equipo, un correo… */
function tipoEnlace(u) {
  u = safe(u);
  if (!u || u === '#') return { k: 'vacio', et: '', ic: '↗' };
  if (u[0] === '#') return { k: 'interno', et: 'En este sitio', ic: '↳' };
  if (/^file:/i.test(u)) {
    let n = u.replace(/\/+$/, '').split('/').pop(); try { n = decodeURIComponent(n); } catch (e) {}
    return { k: 'local', et: 'En tu equipo', ic: /\.[a-z0-9]{1,5}$/i.test(n) && !/\/$/.test(u) ? '📄' : '📁', nombre: n };
  }
  if (/^mailto:/i.test(u)) return { k: 'mail', et: u.slice(7), ic: '✉' };
  if (/^tel:/i.test(u)) return { k: 'tel', et: u.slice(4), ic: '☎' };
  try { return { k: 'web', et: new URL(u).host.replace(/^www\./, ''), ic: '🌐' }; } catch (e) { return { k: 'web', et: u.slice(0, 30), ic: '🌐' }; }
}
/* reproductores de música/vídeo: solo se aceptan plataformas conocidas y la dirección la construimos nosotros */
function musicaEmbed(u) {
  u = String(u || '').trim(); let m;
  if ((m = u.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(album|track|playlist|artist|episode|show)\/([A-Za-z0-9]+)/))) return { n: 'Spotify', src: 'https://open.spotify.com/embed/' + m[1] + '/' + m[2] + '?theme=0', h: m[1] === 'track' || m[1] === 'episode' ? 152 : 352 };
  if ((m = u.match(/soundcloud\.com\/[\w-]+(?:\/[\w-]+)?/)) && /^https?:\/\//.test(u)) return { n: 'SoundCloud', src: 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(u.split('?')[0]) + '&color=%23999999&auto_play=false&show_teaser=false&visual=true', h: 300 };
  if ((m = u.match(/music\.apple\.com\/([a-z]{2})\/(album|playlist)\/([^?#]+)/)) && !/(^|\/)\.\.?(\/|$)/.test(m[3])) return { n: 'Apple Music', src: 'https://embed.music.apple.com/' + m[1] + '/' + m[2] + '/' + m[3], h: 380 };
  const v = videoEmbed(u); if (v && v.t === 'iframe') return { n: /vimeo/.test(v.src) ? 'Vimeo' : 'YouTube', src: v.src, h: 0 };
  return null;
}
function slug(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function alc(v) { return v === 'c' ? ' al-c' : v === 'd' ? ' al-r' : ''; }
// Título con formato: salto de línea = Enter, *cursiva* = entre asteriscos
function tt(s) { return esc(s).replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replace(/\n/g, '<br>'); }
function parr(t) {
  return String(t || '').split(/\n{2,}/).map(x => x.trim()).filter(Boolean)
    .map(x => '<p>' + esc(x).replace(/\n/g, '<br>') + '</p>').join('');
}
function cab(p) {
  return '<div class="cab' + alc(p.alin) + '">' +
    (p.etiqueta ? `<div class="lbl">${esc(p.etiqueta)}</div>` : '') +
    (p.titulo ? `<h2 class="ttl">${tt(p.titulo)}</h2>` : '') +
    (p.subtitulo ? `<p class="sub">${esc(p.subtitulo)}</p>` : '') + '</div>';
}
function oscuro(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return false;
  const n = parseInt(m[1], 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) < 140;
}
function videoEmbed(u) {
  u = String(u || '').trim(); let m;
  if ((m = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/))) return { t: 'iframe', src: 'https://www.youtube.com/embed/' + m[1] };
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return { t: 'iframe', src: 'https://player.vimeo.com/video/' + m[1] };
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(u)) return { t: 'video', src: safe(u) };
  return null;
}
function nImg(it) { return [it.imagen].concat(it.imagenes || []).filter(x => U(x)); }
/* ajuste de imagen: «rellenar» (cover, recorta) o «ajustar» (contain, se ve completa) + zona que se mantiene visible */
const POS = { centro: 'center', arriba: 'center top', abajo: 'center bottom', izquierda: 'left center', derecha: 'right center', 'arriba-izq': 'left top', 'arriba-der': 'right top', 'abajo-izq': 'left bottom', 'abajo-der': 'right bottom' };
const O_ENF = [['centro', 'Centro'], ['arriba', 'Arriba'], ['abajo', 'Abajo'], ['izquierda', 'Izquierda'], ['derecha', 'Derecha'], ['arriba-izq', 'Arriba izquierda'], ['arriba-der', 'Arriba derecha'], ['abajo-izq', 'Abajo izquierda'], ['abajo-der', 'Abajo derecha']];
// ajuste propio de una imagen (anula el de la sección)
function fs(it, dark) {
  if (!it) return '';
  let s = '';
  if (it.ajuste) s += '--fit:' + (it.ajuste === 'contain' ? 'contain;background-color:' + (dark ? '#1a1814' : '#d8d0c2') : 'cover') + ';';
  if (it.enfoque && POS[it.enfoque]) s += '--fpos:' + POS[it.enfoque] + ';';
  return s;
}

/* ── ayudantes para declarar campos ── */
const F = {
  txt: (k, l, o) => Object.assign({ k, t: 'text', l }, o),
  area: (k, l, o) => Object.assign({ k, t: 'area', l, rows: 4 }, o),
  img: (k, l) => ({ k, t: 'image', l }),
  imgs: (k, l) => ({ k, t: 'images', l }),
  sel: (k, l, o) => ({ k, t: 'select', l, o }),
  rng: (k, l, min, max, step, u) => ({ k, t: 'range', l, min, max, step: step || 1, u: u || '' }),
  col: (k, l) => ({ k, t: 'color', l }),
  bool: (k, l) => ({ k, t: 'bool', l }),
  sep: l => ({ t: 'sep', l }),
  list: (k, l, item, nuevo, tit, campos) => ({ k, t: 'list', l, item, nuevo, tit, campos })
};
const OP = {
  alin: [['i', 'Izquierda'], ['c', 'Centro'], ['d', 'Derecha']],
  alin2: [['i', 'Izquierda'], ['c', 'Centro']],
  ratio: [['r169', 'Horizontal 16:9'], ['r43', 'Clásica 4:3'], ['r11', 'Cuadrada'], ['r34', 'Vertical 3:4']],
  altura: [['', 'Pantalla completa'], ['alta', 'Alta'], ['media', 'Media']],
  cols25: [['2', '2'], ['3', '3'], ['4', '4'], ['5', '5']],
  cols24: [['2', '2'], ['3', '3'], ['4', '4']],
  cols13: [['1', '1'], ['2', '2'], ['3', '3']],
  lado: [['d', 'Imagen a la derecha'], ['i', 'Imagen a la izquierda']]
};
const cabF = () => [F.txt('etiqueta', 'Etiqueta pequeña', { ph: 'Ej: — Portafolio' }), F.txt('titulo', 'Título', { ph: 'Escribe un título (Enter = salto de línea, *cursiva*)', multi: true }), F.sel('alin', 'Alineación del título', OP.alin)];

/* ── estilo común a todos los componentes ── */
const ESTILO_DEF = { tam: 100, ctam: 100, tf: '', cf: '', tp: '', tcur: '', tmay: '', tesp: '', tlh: '', clh: '', talin: '', tcol: '', tcolor: '#8b7355', ccol: '', ccolor: '#8b7355', fondo: 'crema', color: '#f0ebe3', py: '2', ancho: '2', menu: '', ancla: '', visible: true,
  anim: 'subir', animDur: 0.9, animDelay: 0, animEsc: true, animRep: false, hover: 'ninguno', fx: 'ninguno', txt: 'ninguno', bgfx: 'ninguno', par: '' };
const O_ANIM = [['ninguna', 'Ninguna'], ['aparecer', 'Aparecer (fundido)'], ['subir', 'Subir'], ['bajar', 'Bajar'], ['izquierda', 'Entrar desde la izquierda'], ['derecha', 'Entrar desde la derecha'], ['zoom', 'Acercar (zoom)'], ['zoomout', 'Alejar'], ['girar', 'Girar suavemente'], ['desenfoque', 'De borroso a nítido'], ['mascara', 'Revelar con cortina'], ['voltear', 'Voltear en 3D'], ['rebote', 'Rebote']];
const O_HOVER = [['ninguno', 'Ninguno'], ['elevar', 'Elevar con sombra'], ['zoom', 'Zoom en la imagen'], ['reflejo', 'Reflejo de luz'], ['color', 'De gris a color'], ['brillo', 'Más brillo'], ['inclinar', 'Inclinar en 3D'], ['foco', 'Resaltar y atenuar el resto']];
const O_FX = [['ninguno', 'Ninguno'], ['flotar', 'Flotar'], ['pulso', 'Pulso'], ['latido', 'Latido'], ['respirar', 'Respirar'], ['balanceo', 'Balanceo'], ['vaiven', 'Vaivén lateral'], ['rebote', 'Rebote'], ['temblor', 'Sacudida periódica'], ['neon', 'Resplandor de color'], ['brillotexto', 'Brillo que recorre los títulos'], ['rotar', 'Imágenes que giran lento'], ['colores', 'Imágenes que cambian de tono'], ['zoomlento', 'Zoom lento en las imágenes'], ['destello', 'Destello de luz periódico']];
const O_TXT = [['ninguno', 'Ninguno'], ['palabras', 'Palabra por palabra'], ['letras', 'Letra por letra'], ['escribir', 'Máquina de escribir'], ['cortina', 'Cortina por palabras'], ['enfocar', 'Enfocar'], ['subrayado', 'Subrayado animado'], ['degradado', 'Degradado brillante']];
const O_BGFX = [['ninguno', 'Ninguno'], ['degradado', 'Degradado que flota'], ['aurora', 'Aurora'], ['puntos', 'Puntos'], ['cuadricula', 'Cuadrícula'], ['lineas', 'Líneas diagonales'], ['grano', 'Grano de película'], ['foco', 'Foco de luz que sigue al ratón']];
const O_PAR = [['', 'Sin parallax'], ['suave', 'Suave'], ['media', 'Media'], ['fuerte', 'Fuerte']];
const DIR = new Set(['deslizar','deslizar-v','empujar','voltear','cubo','girar']);
const TR_ALEA = ['fundido','zoom','cortina','deslizar','desenfoque','cortina-v','cortina-izq','abrir','abrir-v','circulo','esquina','diagonal','persianas','persianas-v','deslizar-v','empujar','voltear','cubo','girar','reducir','elastico','brillo','sepia','glitch'];
const O_TRANS = [['fundido', 'Fundido'], ['aleatorio', '🎲 Aleatorio (cambia cada vez)'], ['zoom', 'Zoom'], ['cortina', 'Cortina lateral'], ['deslizar', 'Deslizar'], ['desenfoque', 'Desenfoque'], ['cortina-v', 'Cortina vertical'], ['cortina-izq', 'Cortina desde la izquierda'], ['abrir', 'Abrir desde el centro'], ['abrir-v', 'Abrir en horizontal'], ['circulo', 'Círculo expansivo'], ['esquina', 'Círculo desde esquina'], ['diagonal', 'Barrido diagonal'], ['persianas', 'Persianas verticales'], ['persianas-v', 'Persianas horizontales'], ['deslizar-v', 'Deslizar hacia arriba'], ['empujar', 'Empujar'], ['voltear', 'Voltear 3D'], ['cubo', 'Giro en perspectiva'], ['girar', 'Girar y acercar'], ['reducir', 'Aparecer desde pequeño'], ['elastico', 'Rebote elástico'], ['brillo', 'Destello de luz'], ['sepia', 'De blanco y negro a color'], ['glitch', 'Glitch']];
// Campos de la pestaña «Estilo» según el tipo de componente
function estiloCampos(D) {
  const full = !!D.full, c = [];
  if (!full) c.push(F.sep('Fondo y espacio'),
    F.sel('fondo', 'Color de fondo', [['crema', 'Crema (claro)'], ['blanco', 'Blanco'], ['arena', 'Arena'], ['tinta', 'Oscuro'], ['acento', 'Color de acento'], ['transparente', 'Transparente'], ['color', 'Color personalizado…']]),
    Object.assign(F.col('color', 'Tu color de fondo'), { si: e => e.fondo === 'color' }),
    F.sel('py', 'Espacio arriba y abajo', [['0', 'Ninguno'], ['1', 'Compacto'], ['2', 'Normal'], ['3', 'Amplio']]),
    F.sel('ancho', 'Ancho del contenido', [['1', 'Estrecho'], ['2', 'Normal'], ['3', 'Ancho'], ['4', 'Pantalla completa']]));
  c.push(F.sep('Tipografía y tamaño de los textos'),
    F.rng('tam', 'Tamaño de los títulos', 50, 260, 5, ' %'), F.rng('ctam', 'Tamaño del texto', 60, 240, 5, ' %'),
    F.sel('tf', 'Fuente de los títulos', [['', 'La del sitio']].concat(FUENTE_OPC)), F.sel('cf', 'Fuente del texto', [['', 'La del sitio']].concat(FUENTE_OPC)),
    F.sel('tp', 'Grosor de los títulos', [['', 'Automático'], ['300', 'Fino'], ['400', 'Normal'], ['600', 'Seminegrita'], ['800', 'Negrita']]),
    F.sel('tcur', 'Cursiva en los títulos', [['', 'Automático'], ['italic', 'Cursiva'], ['normal', 'Sin cursiva']]),
    F.sel('tmay', 'Mayúsculas en los títulos', [['', 'Automático'], ['uppercase', 'TODO MAYÚSCULAS'], ['none', 'Sin mayúsculas forzadas']]),
    F.sel('tesp', 'Espaciado entre letras (títulos)', [['', 'Automático'], ['junto', 'Junto'], ['normal', 'Normal'], ['amplio', 'Amplio'], ['muy', 'Muy amplio']]),
    F.sel('tlh', 'Interlineado de los títulos', [['', 'Automático'], ['0.95', 'Compacto'], ['1.15', 'Normal'], ['1.4', 'Amplio']]),
    F.sel('clh', 'Interlineado del texto', [['', 'Automático'], ['1.35', 'Compacto'], ['1.7', 'Normal'], ['2.1', 'Amplio']]),
    F.sel('talin', 'Alineación de los textos', [['', 'Automática'], ['left', 'Izquierda'], ['center', 'Centro'], ['right', 'Derecha']]),
    F.sel('tcol', 'Color de los títulos', [['', 'Automático'], ['#ffffff', 'Blanco'], ['#1a1814', 'Negro'], ['acento', 'Color de acento'], ['custom', 'Personalizado…']]),
    Object.assign(F.col('tcolor', 'Tu color de títulos'), { si: e => e.tcol === 'custom' }),
    F.sel('ccol', 'Color del texto', [['', 'Automático'], ['#ffffff', 'Blanco'], ['#1a1814', 'Negro'], ['acento', 'Color de acento'], ['custom', 'Personalizado…']]),
    Object.assign(F.col('ccolor', 'Tu color de texto'), { si: e => e.ccol === 'custom' }));
  if (!full) c.push(F.sep('Animación al aparecer'), F.sel('anim', 'Cómo aparece al hacer scroll', O_ANIM),
    Object.assign(F.rng('animDur', 'Duración', 0.3, 2.5, 0.1, ' s'), { si: e => e.anim !== 'ninguna' }),
    Object.assign(F.rng('animDelay', 'Retraso', 0, 2, 0.1, ' s'), { si: e => e.anim !== 'ninguna' }),
    Object.assign(F.bool('animEsc', 'Aparecen uno tras otro (escalonado)'), { si: e => e.anim !== 'ninguna' }),
    Object.assign(F.bool('animRep', 'Repetir cada vez que vuelve a verse'), { si: e => e.anim !== 'ninguna' }),
    { t: 'btn', l: '▶ Probar la animación', a: 'play' });
  if (!full) c.push(F.sep('Al pasar el ratón'), F.sel('hover', 'Efecto en los elementos', O_HOVER));
  c.push(F.sep('Efecto continuo'), F.sel('fx', 'Movimiento permanente', O_FX));
  c.push(F.sep('Títulos animados'), F.sel('txt', 'Efecto en los títulos', O_TXT), { t: 'btn', l: '▶ Probar el título', a: 'play' });
  if (!full) c.push(F.sep('Fondo animado'), F.sel('bgfx', 'Efecto de fondo', O_BGFX));
  if (D.par) c.push(F.sep('Parallax'), F.sel('par', 'La imagen se mueve más lento que la página', O_PAR));
  c.push(F.sep('Menú y visibilidad'), F.txt('menu', 'Mostrar en el menú como…', { ph: 'Vacío = no aparece en el menú' }), F.txt('ancla', 'Punto de enlace de esta sección (opcional)', { ph: 'Ej.: precios → los enlaces a esta parte llevan directo aquí' }), F.bool('visible', 'Visible en el sitio'));
  return c;
}
const ESTILO_CAMPOS = estiloCampos({});

/* ═══ REGISTRO DE COMPONENTES ═══ */
const DEFS = {};
function def(tipo, d) { DEFS[tipo] = Object.assign({ tipo }, d); }

/* — PORTADAS — */
def('hero_slides', {
  n: 'Portada con slides', i: '🖼', c: 'Portadas', d: 'Imágenes grandes a pantalla completa que van pasando solas', full: true, cls: 'c-hero',
  p: () => ({ items: [
    { titulo: 'Casa Umbra', subtitulo: 'Vivienda unifamiliar · 2024', imagen: '' },
    { titulo: 'Torre Argenta', subtitulo: 'Edificio corporativo · 2023', imagen: '' },
    { titulo: 'Pabellón Cristal', subtitulo: 'Arquitectura efímera · 2023', imagen: '' }
  ], altura: '', intervalo: 5, flechas: true, transicion: 'fundido', kenburns: true }),
  campos: [
    F.list('items', 'Slides', 'Slide', () => ({ titulo: 'Nuevo slide', subtitulo: '', imagen: '' }), it => it.titulo,
      [F.txt('titulo', 'Título'), F.txt('subtitulo', 'Subtítulo'), F.img('imagen', 'Imagen')]),
    F.sel('altura', 'Altura', OP.altura), F.rng('intervalo', 'Segundos entre slides', 2, 12, 1, ' s'), F.sel('transicion', 'Transición entre slides', O_TRANS), F.bool('kenburns', 'Zoom lento en la imagen'), F.bool('flechas', 'Mostrar flechas y puntos')
  ],
  render(p, x) {
    const it = p.items || [];
    if (!it.length) return `<div class="hs-slides"><div class="hs-slide on"><div class="hs-bg" style="background:${GRAD[0]}"></div><div class="hs-cap"><div class="hs-t">Añade tu primer slide</div></div></div></div>`;
    const sl = it.map((s, k) => `<div class="hs-slide${k === 0 ? ' on' : ''}"><div class="hs-bg" style="${esc(bgImg(s.imagen, 'background:' + GRAD[k % GRAD.length]) + ';' + fs(s, true))}"></div><div class="hs-cap"><${k === 0 ? 'h1' : 'h2'} class="hs-t">${tt(s.titulo)}</${k === 0 ? 'h1' : 'h2'}><div class="hs-s">${esc(s.subtitulo)}</div></div></div>`).join('');
    const ctl = it.length > 1 && p.flechas !== false ? `<div class="hs-ctl"><button class="hs-btn" data-a="prev" aria-label="Anterior">&#8592;</button><span class="hs-n" aria-hidden="true"><b>01</b> / ${String(it.length).padStart(2, '0')}</span><div class="dots">${it.map((_, k) => `<button type="button" class="dot${k === 0 ? ' on' : ''}" aria-label="Ir a la imagen ${k + 1}"></button>`).join('')}</div><button class="hs-btn" data-a="next" aria-label="Siguiente">&#8594;</button></div>` : '';
    return `<div class="hs-slides">${sl}</div>${ctl}<span class="s-cue" aria-hidden="true"><i></i></span>`;
  },
  extra: p => ` hh-${p.altura || 'full'} tr-${p.transicion || 'fundido'}${p.kenburns === false ? ' nokb' : ''}`,
  par: true
});
def('hero_imagen', {
  n: 'Portada de una imagen', i: '🌄', c: 'Portadas', d: 'Imagen de fondo con título, texto y botón', full: true, cls: 'c-heroimg',
  p: () => ({ imagen: '', titulo: 'Arquitectura que\n*escucha el lugar*', subtitulo: 'Estudio de arquitectura y diseño de interiores.', botonTexto: 'Ver proyectos', botonEnlace: '#', alin: 'i', altura: '', oscurecer: 40 }),
  campos: [
    F.img('imagen', 'Imagen de fondo'), F.txt('titulo', 'Título', { multi: true }), F.area('subtitulo', 'Texto', { rows: 3 }),
    F.txt('botonTexto', 'Texto del botón'), F.txt('botonEnlace', 'Enlace del botón', { ph: '#seccion o https://…' }),
    F.sel('alin', 'Alineación', OP.alin2), F.sel('altura', 'Altura', OP.altura), F.rng('oscurecer', 'Oscurecer la imagen', 0, 85, 5, '%')
  ],
  render(p) {
    return `<div class="hi-bg" style="${esc(bgImg(p.imagen, 'background:' + GRAD[0]))}"></div><div class="hi-ov" style="--ov:${(Number(p.oscurecer) || 0) / 100}"></div>
    <div class="hi-in${alc(p.alin)}"><h1 class="hi-t">${tt(p.titulo)}</h1>${p.subtitulo ? `<p class="hi-s">${esc(p.subtitulo)}</p>` : ''}${p.botonTexto ? `<a class="btn" href="${esc(safe(p.botonEnlace))}">${esc(p.botonTexto)}</a>` : ''}</div><span class="s-cue" aria-hidden="true"><i></i></span>`;
  },
  extra: p => ` hh-${p.altura || 'full'}`,
  par: true
});

/* — TEXTO — */
def('titulo', {
  n: 'Título de sección', i: '🔤', c: 'Texto', d: 'Etiqueta, título grande y subtítulo', e: { py: '1' },
  p: () => ({ etiqueta: '— Portafolio', titulo: 'Proyectos\n*seleccionados*', subtitulo: '', alin: 'i' }),
  campos: [...cabF(), F.area('subtitulo', 'Subtítulo (opcional)', { rows: 3 })],
  render: p => cab(p)
});
def('texto', {
  n: 'Texto', i: '📝', c: 'Texto', d: 'Párrafos con título opcional', e: { ancho: '1' },
  p: () => ({ etiqueta: '', titulo: 'Un título', texto: 'Escribe aquí tu texto. Deja una línea en blanco para separar párrafos.\n\nPuedes añadir todos los que necesites.', alin: 'i', tam: 'n', cols: false }),
  campos: [...cabF(), F.area('texto', 'Texto', { rows: 8 }), F.sel('tam', 'Tamaño', [['n', 'Normal'], ['g', 'Grande (destacado)']]), F.bool('cols', 'En dos columnas')],
  render: p => cab(p) + `<div class="tx-body${p.tam === 'g' ? ' grande' : ''}${p.cols ? ' cols' : ''}${alc(p.alin)}">${parr(p.texto)}</div>`
});
def('cita', {
  n: 'Cita destacada', i: '❝', c: 'Texto', d: 'Frase grande centrada con autor', e: { fondo: 'arena' },
  p: () => ({ texto: 'La arquitectura es el juego sabio, correcto y magnífico de los volúmenes bajo la luz.', autor: 'Le Corbusier' }),
  campos: [F.area('texto', 'Cita', { rows: 4 }), F.txt('autor', 'Autor')],
  render: p => `<div class="ci"><blockquote class="ci-q">${esc(p.texto)}</blockquote>${p.autor ? `<div class="ci-a">${esc(p.autor)}</div>` : ''}</div>`
});
def('boton', {
  n: 'Botón', i: '🔘', c: 'Texto', d: 'Botón con enlace', e: { py: '1' },
  p: () => ({ texto: 'Contáctame', enlace: '#contacto', estilo: 'solid', tam: '', alin: 'c' }),
  campos: [F.txt('texto', 'Texto del botón'), F.txt('enlace', 'Enlace', { ph: '#seccion, mailto:… o https://…' }), F.sel('estilo', 'Estilo', [['solid', 'Relleno'], ['', 'Contorno']]), F.sel('tam', 'Tamaño', [['sm', 'Pequeño'], ['', 'Normal'], ['lg', 'Grande']]), F.sel('alin', 'Alineación', OP.alin)],
  render: p => `<div class="fila-btn${alc(p.alin)}"><a class="btn ${p.estilo || ''} ${p.tam || ''}" href="${esc(safe(p.enlace))}">${esc(p.texto || 'Botón')}</a></div>`
});

/* — IMÁGENES Y VÍDEO — */
def('imagen', {
  n: 'Imagen', i: '🏞', c: 'Imágenes y vídeo', d: 'Una imagen con pie de foto',
  par: true,
  p: () => ({ imagen: '', pie: '', formato: 'r169', enlace: '', alin: 'i' }),
  campos: [F.img('imagen', 'Imagen'), F.txt('pie', 'Pie de foto'), F.sel('formato', 'Formato', [['nat', 'Original (sin recortar)'], ['r169', 'Horizontal 16:9'], ['r219', 'Panorámica 21:9'], ['r43', 'Clásica 4:3'], ['r11', 'Cuadrada'], ['r34', 'Vertical 3:4']]), F.txt('enlace', 'Enlace al hacer clic (opcional)'), F.sel('alin', 'Alineación del pie', OP.alin)],
  render(p) {
    const u = U(p.imagen);
    const el = p.formato === 'nat' && u ? `<img class="im-nat" src="${esc(u)}" alt="${esc(p.pie)}">` : `<div class="im-el ${p.formato === 'nat' ? 'r169' : p.formato}" style="${esc(bgImg(p.imagen))}"></div>`;
    const fig = `<figure class="im-fig${alc(p.alin)}"><div class="im-wrap">${el}</div>${p.pie ? `<figcaption class="im-cap">${esc(p.pie)}</figcaption>` : ''}</figure>`;
    return p.enlace ? `<a href="${esc(safe(p.enlace))}" style="display:block">${fig}</a>` : fig;
  }
});
def('galeria', {
  n: 'Galería', i: '🔳', c: 'Imágenes y vídeo', d: 'Cuadrícula de imágenes',
  p: () => ({ etiqueta: '', titulo: '', items: [{ imagen: '', pie: '' }, { imagen: '', pie: '' }, { imagen: '', pie: '' }], columnas: '3', formato: 'r43', espacio: '2', zoom: true, alin: 'i', agrupar: 'no' }),
  campos: [
    ...cabF(),
    F.list('items', 'Imágenes', 'Imagen', () => ({ imagen: '', pie: '', grupo: '' }), (it, i) => (it.grupo ? it.grupo + ' · ' : '') + (it.pie || 'Imagen ' + (i + 1)), [F.img('imagen', 'Imagen'), F.txt('pie', 'Pie de foto'), F.txt('grupo', 'Álbum o gira (para agrupar)', { ph: 'Ej: Gira 2026' })]),
    F.sel('agrupar', 'Cómo agrupar las fotos por álbum', [['no', 'No agrupar'], ['filtros', 'Botones para filtrar (Todos · Álbum 1 · …)'], ['secciones', 'Una sección con título por álbum']]),
    F.sel('columnas', 'Columnas', OP.cols25), F.sel('formato', 'Formato de cada imagen', OP.ratio), F.sel('espacio', 'Espacio entre imágenes', [['0', 'Sin espacio'], ['1', 'Pequeño'], ['2', 'Normal'], ['3', 'Grande']]), F.bool('zoom', 'Ampliar al hacer clic')
  ],
  render(p, x) {
    const it = p.items || [], ag = p.agrupar || 'no';
    const grupos = [...new Set(it.map(s => (s.grupo || '').trim()).filter(Boolean))];
    const modo = ag !== 'no' && grupos.length ? ag : 'no';
    const fig = (s, k) => `<figure class="ga-item"${modo !== 'no' && (s.grupo || '').trim() ? ` data-g="${esc((s.grupo || '').trim())}"` : ''}${p.zoom && U(s.imagen) && !x.ed ? ` data-lb="${k}" role="button" tabindex="0" aria-label="Ampliar imagen ${k + 1}"` : ''}><div class="ga-wrap"><div class="ga-img ${p.formato || 'r43'}" style="${esc(bgImg(s.imagen, 'background-color:#d8d0c2') + ';' + fs(s))}"></div></div>${s.pie ? `<figcaption class="ga-cap">${esc(s.pie)}</figcaption>` : ''}</figure>`;
    const grid = list => `<div class="ga-grid g${p.espacio || 2}" style="--cols:${Number(p.columnas) || 3}">${list.map(([s, k]) => fig(s, k)).join('')}</div>`;
    const todas = it.map((s, k) => [s, k]);
    if (!it.length) return cab(p) + '<div class="vacio-hint">Galería sin imágenes todavía</div>';
    if (modo === 'filtros') {
      const tabs = `<div class="ga-tabs" role="group" aria-label="Filtrar por álbum"><button type="button" data-g="" aria-pressed="true">Todos <small>${it.length}</small></button>${grupos.map(g => `<button type="button" data-g="${esc(g)}" aria-pressed="false">${esc(g)} <small>${it.filter(s => (s.grupo || '').trim() === g).length}</small></button>`).join('')}</div>`;
      return cab(p) + tabs + grid(todas);
    }
    if (modo === 'secciones') {
      const sin = todas.filter(([s]) => !(s.grupo || '').trim());
      return cab(p) + (sin.length ? `<div class="ga-grp">${grid(sin)}</div>` : '') + grupos.map(g => { const l = todas.filter(([s]) => (s.grupo || '').trim() === g); return `<div class="ga-grp"><h3 class="ga-gt">${esc(g)} <small>${l.length} ${l.length === 1 ? 'foto' : 'fotos'}</small></h3>${grid(l)}</div>`; }).join('');
    }
    return cab(p) + grid(todas);
  }
});
/* — BLOG / NOTICIAS: las entradas se ordenan solas por fecha (la más reciente primero) — */
/* medianoche local: una entrada con la fecha de hoy se publica a las 00:00, no a mediodía */
const _fechaTs = s => { const t = Date.parse(String(s || '').slice(0, 10) + 'T00:00:00'); return isNaN(t) ? null : t; };
const _fechaTxt = s => { const t = _fechaTs(s); return t == null ? '' : new Date(t).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }); };
def('blog', {
  n: 'Blog / noticias', i: '📰', c: 'Portafolio', d: 'Entradas con fecha: se ordenan solas, la más reciente primero',
  p: () => ({ etiqueta: '— Noticias', titulo: 'Últimas\n*novedades*', alin: 'i', columnas: '3', cuantas: '0', ocultarFuturas: false, formato: 'r169',
    items: [{ titulo: 'Primera entrada', fecha: new Date().toISOString().slice(0, 10), categoria: 'Novedades', imagen: '', resumen: 'Un resumen corto que se ve en la tarjeta.', texto: 'Aquí va el texto completo de la entrada. Se abre al hacer clic en la tarjeta.\n\nDeja una línea en blanco para separar párrafos.', enlace: '' }] }),
  campos: [
    ...cabF(),
    F.list('items', 'Entradas (se ordenan solas por fecha)', 'Entrada', () => ({ titulo: 'Nueva entrada', fecha: new Date().toISOString().slice(0, 10), categoria: '', imagen: '', resumen: '', texto: '', enlace: '' }), (it) => (it.fecha ? it.fecha + ' · ' : '') + (it.titulo || 'Entrada'),
      [F.txt('titulo', 'Título'), F.txt('fecha', 'Fecha', { date: true }), F.txt('categoria', 'Categoría (opcional)'), F.img('imagen', 'Imagen'), F.area('resumen', 'Resumen (se ve en la tarjeta)', { rows: 2 }), F.area('texto', 'Texto completo (se abre al hacer clic)', { rows: 8 }), F.txt('enlace', 'Enlace externo (opcional)')]),
    F.sel('columnas', 'Disposición', [['1', 'Lista (1 columna)'], ['2', '2 columnas'], ['3', '3 columnas']]),
    F.sel('cuantas', 'Cuántas mostrar', [['0', 'Todas'], ['3', 'Solo las 3 más recientes'], ['6', 'Solo las 6 más recientes'], ['9', 'Solo las 9 más recientes']]),
    F.sel('formato', 'Formato de la imagen', OP.ratio),
    F.bool('ocultarFuturas', 'Ocultar las entradas con fecha futura (se publican solas ese día)')
  ],
  render(p, x) {
    const hoy = Date.now();
    let l = (p.items || []).map((s, k) => ({ s, k, t: _fechaTs(s.fecha) }));
    if (p.ocultarFuturas && !x.ed) l = l.filter(o => o.t == null || o.t <= hoy);
    l.sort((a, b) => (b.t == null ? -Infinity : b.t) - (a.t == null ? -Infinity : a.t) || a.k - b.k);
    const n = Number(p.cuantas) || 0; if (n) l = l.slice(0, n);
    if (!l.length) return cab(p) + '<div class="vacio-hint">Aún no hay entradas publicadas</div>';
    const cols = Number(p.columnas) || 3;
    const cards = l.map(({ s, t }) => {
      const hayTexto = !!(s.texto || '').trim(), abre = hayTexto || !!(s.enlace || '').trim(), href = (s.enlace || '').trim() ? safe(s.enlace) : '';
      const fut = t != null && t > hoy;
      const et = abre ? 'div' : 'article';   // role="button" no está permitido en <article>
      return `<${et} class="bl-card${abre ? ' bl-abre' : ''}"${abre ? ` data-bl="1" role="button" tabindex="0" aria-label="Leer: ${esc(s.titulo || '')}"` : ''}${href ? ` data-href="${esc(href)}"` : ''}${abre && !hayTexto && href && href !== '#' ? ' data-solo="1"' : ''}>`
        + (U(s.imagen) ? `<div class="bl-img ${p.formato || 'r169'}" style="${esc(bgImg(s.imagen, 'background-color:#d8d0c2'))}"></div>` : '')
        + `<div class="bl-meta">${s.categoria ? `<span class="bl-cat">${esc(s.categoria)}</span>` : ''}${t != null ? `<time datetime="${esc(String(s.fecha).slice(0, 10))}">${esc(_fechaTxt(s.fecha))}</time>` : ''}${fut && x.ed ? '<span class="bl-prog">Programada</span>' : ''}</div>`
        + `<h3 class="bl-t">${esc(s.titulo || '')}</h3>${s.resumen ? `<p class="bl-r">${esc(s.resumen)}</p>` : ''}${abre ? '<span class="bl-go">Leer →</span>' : ''}`
        + `<template class="bl-full">${(s.texto || '').trim() ? parr(s.texto) : ''}</template></${et}>`;
    }).join('');
    return cab(p) + `<div class="bl-grid bl-c${cols}">${cards}</div>`;
  }
});
def('carrusel', {
  n: 'Carrusel automático', i: '🎞', c: 'Imágenes y vídeo', d: 'Imágenes que pasan solas (con tiempo variable)',
  p: () => ({ items: [{ imagen: '', pie: '' }, { imagen: '', pie: '' }, { imagen: '', pie: '' }], formato: 'r169', intervalo: 3, azar: 1, flechas: true, puntos: true, leyendas: true, transicion: 'fundido' }),
  campos: [
    F.list('items', 'Imágenes', 'Imagen', () => ({ imagen: '', pie: '' }), (it, i) => it.pie || 'Imagen ' + (i + 1), [F.img('imagen', 'Imagen'), F.txt('pie', 'Leyenda (opcional)')]),
    F.sel('formato', 'Formato', [['r169', 'Horizontal 16:9'], ['r219', 'Panorámica 21:9'], ['r43', 'Clásica 4:3'], ['r11', 'Cuadrada']]),
    F.rng('intervalo', 'Segundos entre imágenes', 1, 12, 0.5, ' s'), F.rng('azar', 'Variación al azar (hasta…)', 0, 4, 0.5, ' s'), F.sel('transicion', 'Transición', O_TRANS),
    F.bool('flechas', 'Mostrar flechas'), F.bool('puntos', 'Mostrar puntos'), F.bool('leyendas', 'Mostrar leyendas')
  ],
  render(p) {
    const it = p.items || [];
    if (!it.length) return '<div class="vacio-hint">Añade imágenes al carrusel</div>';
    const ly = it.map((s, k) => `<div class="ly${k === 0 ? ' on' : ''}" style="${esc(bgImg(s.imagen, 'background:' + GRAD[k % GRAD.length]) + ';' + fs(s))}"></div>`).join('');
    const caps = p.leyendas !== false ? it.map((s, k) => s.pie ? `<div class="cr-cap${k === 0 ? ' on' : ''}" data-k="${k}">${esc(s.pie)}</div>` : `<div class="cr-cap" data-k="${k}"></div>`).join('') : '';
    const multi = it.length > 1;
    return `<div class="cr-box ${p.formato || 'r169'} tr-${p.transicion || 'fundido'}">${ly}${caps}${multi && p.flechas !== false ? '<button class="cr-arrow cr-prev" data-a="prev" aria-label="Anterior">&#8592;</button><button class="cr-arrow cr-next" data-a="next" aria-label="Siguiente">&#8594;</button>' : ''}${multi && p.puntos !== false ? `<div class="cr-ctl"><div class="dots">${it.map((_, k) => `<button type="button" class="dot${k === 0 ? ' on' : ''}" aria-label="Ir a la imagen ${k + 1}"></button>`).join('')}</div></div>` : ''}</div>`;
  }
});
def('video', {
  n: 'Vídeo', i: '▶️', c: 'Imágenes y vídeo', d: 'YouTube, Vimeo o archivo .mp4',
  p: () => ({ titulo: '', url: '', formato: 'r169' }),
  campos: [F.txt('titulo', 'Título (opcional)'), F.txt('url', 'Enlace del vídeo', { ph: 'https://www.youtube.com/watch?v=…' }), F.sel('formato', 'Formato', [['r169', '16:9'], ['r219', '21:9'], ['r43', '4:3']])],
  render(p) {
    const v = videoEmbed(p.url);
    const box = !v ? `<div class="vd-vacio">Pega el enlace de un vídeo de YouTube, Vimeo o un archivo .mp4</div>`
      : `<div class="vd-box ${p.formato || 'r169'}">${v.t === 'iframe' ? `<iframe src="${esc(v.src)}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>` : `<video src="${esc(v.src)}" controls playsinline></video>`}</div>`;
    return (p.titulo ? cab({ titulo: p.titulo }) : '') + box;
  }
});

/* — PORTAFOLIO — */
def('proyectos', {
  n: 'Proyectos', i: '🏛', c: 'Portafolio', d: 'Cuadrícula de proyectos; cada uno puede tener varias imágenes que pasan solas',
  p: () => ({ etiqueta: '— Portafolio', titulo: 'Proyectos\n*seleccionados*', alin: 'i', items: [
    { titulo: 'Casa Umbra', categoria: 'Residencial', anio: '2024', imagen: '', imagenes: [], enlace: '' },
    { titulo: 'Torre Argenta', categoria: 'Corporativo', anio: '2023', imagen: '', imagenes: [], enlace: '' },
    { titulo: 'Pabellón Cristal', categoria: 'Cultural', anio: '2023', imagen: '', imagenes: [], enlace: '' }
  ], disposicion: 'mos', intervalo: 3, azar: 1, textoOverlay: 'Ver proyecto' }),
  campos: [
    ...cabF(),
    F.list('items', 'Proyectos', 'Proyecto', () => ({ titulo: 'Nuevo proyecto', categoria: '', anio: '', imagen: '', imagenes: [], enlace: '' }), it => it.titulo,
      [F.txt('titulo', 'Título'), F.txt('categoria', 'Categoría'), F.txt('anio', 'Año'), F.img('imagen', 'Imagen principal'), F.imgs('imagenes', 'Más imágenes (pasan solas en la tarjeta)'), F.txt('enlace', 'Enlace (opcional)')]),
    F.sel('disposicion', 'Disposición', [['mos', 'Mosaico (tamaños variados)'], ['m2', '2 columnas'], ['m3', '3 columnas'], ['m4', '4 columnas']]),
    F.rng('intervalo', 'Segundos entre imágenes', 1, 12, 0.5, ' s'), F.rng('azar', 'Variación al azar (hasta…)', 0, 4, 0.5, ' s'),
    F.txt('textoOverlay', 'Texto al pasar el ratón', { ph: 'Vacío = sin texto' })
  ],
  render(p) {
    const it = p.items || [], mos = (p.disposicion || 'mos') === 'mos';
    // Mosaico: reparte 12 columnas por fila; la última fila se estira para no dejar huecos
    const spans = it.map((_, i) => MOSAICO[i % MOSAICO.length]);
    if (mos) { let f = 0; spans.forEach((s, i) => { f += s; if (f >= 12 || i === spans.length - 1) { if (f < 12) spans[i] += 12 - f; f = 0; } }); }
    const cards = it.map((s, i) => {
      const imgs = nImg(s), sp = mos ? spans[i] : 0;
      const ly = imgs.map((im, k) => `<div class="ly${k === 0 ? ' on' : ''}" style="${esc(bgImg(im) + ';' + fs(s))}"></div>`).join('');
      const tag = s.enlace ? 'a' : 'div', href = s.enlace ? ` href="${esc(safe(s.enlace))}"` : '';
      return `<${tag} class="pj-card${mos && sp >= 6 ? ' wide' : ''}${mos && sp >= 10 ? ' full' : ''}"${mos ? ` style="--sp:${sp}"` : ''}${imgs.length > 1 ? ' data-multi="1"' : ''}${href}><div class="pj-img"><div class="pj-bg" style="${imgs.length ? '' : esc(arte(GRAD[i % GRAD.length], false))}">${ly}</div></div>${p.textoOverlay ? `<div class="pj-ov"><span>${esc(p.textoOverlay)}</span></div>` : ''}<div class="pj-info"><div class="pj-t">${esc(s.titulo)}</div><div class="pj-m">${esc([s.categoria, s.anio].filter(Boolean).join(' · '))}</div></div></${tag}>`;
    }).join('');
    return cab(p) + `<div class="pj-grid ${p.disposicion || 'mos'}">${cards || '<div class="vacio-hint pj-sin">Todavía no hay proyectos. Añádelos desde el panel.</div>'}</div>`;
  }
});
def('sobre_mi', {
  n: 'Sobre mí', i: '👤', c: 'Portafolio', d: 'Foto, texto y estadísticas', e: { fondo: 'tinta' },
  p: () => ({ etiqueta: '— Sobre mí', titulo: 'Diseño con propósito,\n*construido para durar*', texto: 'Estudio la arquitectura como un ejercicio de equilibrio entre el paisaje, la luz y la vida de quienes habitan cada espacio.\n\nEn más de una década de trabajo, cada proyecto partió de escuchar primero: el terreno, el clima y las costumbres de quien lo va a vivir.', foto: '', lado: 'd', formato: 'r34', stats: [{ numero: '47', etiqueta: 'Proyectos completados' }, { numero: '15', etiqueta: 'Años de experiencia' }] }),
  campos: [
    F.txt('etiqueta', 'Etiqueta pequeña'), F.txt('titulo', 'Título', { multi: true }), F.area('texto', 'Texto', { rows: 7 }),
    F.img('foto', 'Foto'), F.sel('lado', 'Posición de la foto', OP.lado), F.sel('formato', 'Formato de la foto', [['r34', 'Vertical 3:4'], ['r43', 'Clásica 4:3'], ['r11', 'Cuadrada']]),
    F.list('stats', 'Estadísticas', 'Estadística', () => ({ numero: '0', etiqueta: 'Etiqueta' }), it => it.numero + ' ' + it.etiqueta, [F.txt('numero', 'Número'), F.txt('etiqueta', 'Etiqueta')])
  ],
  render(p, x) {
    const st = (p.stats || []).length ? `<div class="st-grid" style="--cols:2;margin-top:44px">${p.stats.map(s => `<div class="st-item"><div class="st-num" data-n="${esc(s.numero)}">${esc(s.numero)}</div><div class="st-lab">${esc(s.etiqueta)}</div></div>`).join('')}</div>` : '';
    return `<div class="ti-grid top${p.lado === 'i' ? ' inv' : ''}"><div class="ti-txt">${cab({ etiqueta: p.etiqueta, titulo: p.titulo })}<div class="tx-body">${parr(p.texto)}</div>${st}</div><div class="ti-img"><div class="ti-img-el ${p.formato || 'r34'}" style="${esc(bgImg(p.foto))}"></div></div></div>`;
  }
});
def('texto_imagen', {
  n: 'Texto + imagen', i: '◧', c: 'Portafolio', d: 'Dos columnas: imagen y texto con botón',
  p: () => ({ imagen: '', lado: 'd', formato: 'r43', etiqueta: '— Estudio', titulo: 'Un estudio pequeño,\n*proyectos bien pensados*', texto: 'Cuéntanos tu idea y la convertimos en un espacio que se pueda habitar.', botonTexto: 'Conocer más', botonEnlace: '#' }),
  campos: [F.img('imagen', 'Imagen'), F.sel('lado', 'Posición de la imagen', OP.lado), F.sel('formato', 'Formato de la imagen', [['r43', 'Clásica 4:3'], ['r34', 'Vertical 3:4'], ['r11', 'Cuadrada']]), F.txt('etiqueta', 'Etiqueta pequeña'), F.txt('titulo', 'Título', { multi: true }), F.area('texto', 'Texto', { rows: 6 }), F.txt('botonTexto', 'Texto del botón'), F.txt('botonEnlace', 'Enlace del botón')],
  render: p => `<div class="ti-grid${p.lado === 'i' ? ' inv' : ''}"><div class="ti-txt">${cab({ etiqueta: p.etiqueta, titulo: p.titulo })}<div class="tx-body">${parr(p.texto)}</div>${p.botonTexto ? `<a class="btn" href="${esc(safe(p.botonEnlace))}">${esc(p.botonTexto)}</a>` : ''}</div><div class="ti-img"><div class="ti-img-el ${p.formato || 'r43'}" style="${esc(bgImg(p.imagen))}"></div></div></div>`
});
def('servicios', {
  n: 'Servicios', i: '⚙️', c: 'Portafolio', d: 'Rejilla de servicios con título y descripción', e: { fondo: 'arena' },
  p: () => ({ etiqueta: '— Lo que hago', titulo: 'Servicios', alin: 'i', items: [
    { titulo: 'Diseño arquitectónico', descripcion: 'Desarrollo integral desde el anteproyecto hasta la documentación ejecutiva.' },
    { titulo: 'Dirección de obra', descripcion: 'Seguimiento y control técnico durante la construcción, garantizando calidad y plazos.' },
    { titulo: 'Interiorismo', descripcion: 'Diseño de interiores con selección de materiales y mobiliario integrado.' }
  ], columnas: '3', numerar: true }),
  campos: [...cabF(), F.list('items', 'Servicios', 'Servicio', () => ({ titulo: 'Nuevo servicio', descripcion: '' }), it => it.titulo, [F.txt('titulo', 'Título'), F.area('descripcion', 'Descripción', { rows: 3 })]), F.sel('columnas', 'Columnas', OP.cols24), F.bool('numerar', 'Numerar (01, 02…)')],
  render: p => cab(p) + `<div class="sv-grid" style="--cols:${Number(p.columnas) || 3}">${(p.items || []).map((s, i) => `<div class="sv-item">${p.numerar !== false ? `<div class="sv-n">${String(i + 1).padStart(2, '0')}</div>` : ''}<h3 class="sv-t">${esc(s.titulo)}</h3><p class="sv-d">${esc(s.descripcion)}</p></div>`).join('')}</div>`
});
def('estadisticas', {
  n: 'Cifras', i: '🔢', c: 'Portafolio', d: 'Números grandes que cuentan al aparecer', e: { py: '1', fondo: 'arena' },
  p: () => ({ items: [{ numero: '47', etiqueta: 'Proyectos completados' }, { numero: '15', etiqueta: 'Años de experiencia' }, { numero: '8', etiqueta: 'Premios de diseño' }, { numero: '3', etiqueta: 'Países' }], columnas: '4', alin: 'i' }),
  campos: [F.list('items', 'Cifras', 'Cifra', () => ({ numero: '0', etiqueta: 'Etiqueta' }), it => it.numero + ' ' + it.etiqueta, [F.txt('numero', 'Número (ej: 47, 15+, 98%)'), F.txt('etiqueta', 'Etiqueta')]), F.sel('columnas', 'Columnas', OP.cols25), F.sel('alin', 'Alineación', OP.alin2)],
  render: p => `<div class="st-grid${alc(p.alin)}" style="--cols:${Number(p.columnas) || 4}">${(p.items || []).map(s => `<div class="st-item"><div class="st-num" data-n="${esc(s.numero)}">${esc(s.numero)}</div><div class="st-lab">${esc(s.etiqueta)}</div></div>`).join('')}</div>`
});
def('equipo', {
  n: 'Equipo', i: '👥', c: 'Portafolio', d: 'Personas con foto, cargo y breve bio',
  p: () => ({ etiqueta: '— Equipo', titulo: 'Quiénes\n*somos*', alin: 'i', items: [{ foto: '', nombre: 'Nombre Apellido', cargo: 'Arquitecta principal', bio: '' }, { foto: '', nombre: 'Nombre Apellido', cargo: 'Arquitecto', bio: '' }, { foto: '', nombre: 'Nombre Apellido', cargo: 'Interiorismo', bio: '' }], columnas: '3' }),
  campos: [...cabF(), F.list('items', 'Personas', 'Persona', () => ({ foto: '', nombre: 'Nombre Apellido', cargo: '', bio: '' }), it => it.nombre, [F.img('foto', 'Foto'), F.txt('nombre', 'Nombre'), F.txt('cargo', 'Cargo'), F.area('bio', 'Bio (opcional)', { rows: 3 })]), F.sel('columnas', 'Columnas', OP.cols24)],
  render: p => cab(p) + `<div class="eq-grid" style="--cols:${Number(p.columnas) || 3}">${(p.items || []).map(s => `<div class="eq-item"><div class="eq-fw"><div class="eq-foto" style="${esc(bgImg(s.foto) + ';' + fs(s))}"></div></div><div class="eq-n">${esc(s.nombre)}</div><div class="eq-c">${esc(s.cargo)}</div>${s.bio ? `<p class="eq-b">${esc(s.bio)}</p>` : ''}</div>`).join('')}</div>`
});
def('proceso', {
  n: 'Proceso por pasos', i: '🪜', c: 'Portafolio', d: 'Pasos numerados (cómo trabajas)',
  p: () => ({ etiqueta: '— Método', titulo: 'Cómo\n*trabajamos*', alin: 'i', items: [{ titulo: 'Escuchar', descripcion: 'Entendemos el lugar, tus necesidades y tu presupuesto.' }, { titulo: 'Proyectar', descripcion: 'Anteproyecto, ajustes y documentación completa.' }, { titulo: 'Construir', descripcion: 'Dirección de obra y control de calidad.' }, { titulo: 'Entregar', descripcion: 'Cierre, ajustes finales y acompañamiento.' }], columnas: '4' }),
  campos: [...cabF(), F.list('items', 'Pasos', 'Paso', () => ({ titulo: 'Nuevo paso', descripcion: '' }), it => it.titulo, [F.txt('titulo', 'Título'), F.area('descripcion', 'Descripción', { rows: 3 })]), F.sel('columnas', 'Columnas', OP.cols24)],
  render: p => cab(p) + `<div class="pr-grid" style="--cols:${Number(p.columnas) || 4}">${(p.items || []).map(s => `<div class="pr-item"><h3 class="pr-t">${esc(s.titulo)}</h3><p class="pr-d">${esc(s.descripcion)}</p></div>`).join('')}</div>`
});
def('linea_tiempo', {
  n: 'Línea de tiempo', i: '🕰', c: 'Portafolio', d: 'Etapas en orden con fecha, texto, foto y una cifra de avance (ideal para evolución, historia o procesos largos)',
  p: () => ({ etiqueta: '— Evolución', titulo: 'Paso a paso,\n*mes a mes*', alin: 'c', estilo: 'alterna', items: [
    { etapa: 'Semana 0', titulo: 'Punto de partida', descripcion: 'Cómo estaba al empezar: estado, largo y objetivos.', imagen: '', medida: '', estado: 'hecho' },
    { etapa: 'Mes 1', titulo: 'Primer ajuste', descripcion: 'Qué hice y qué cambió.', imagen: '', medida: '+1 cm', estado: 'hecho' },
    { etapa: 'Mes 3', titulo: 'Etapa en marcha', descripcion: 'Lo que estoy haciendo ahora.', imagen: '', medida: '', estado: 'curso' },
    { etapa: 'Mes 6', titulo: 'Próximo objetivo', descripcion: 'Lo que quiero conseguir después.', imagen: '', medida: '', estado: 'proximo' }] }),
  campos: [...cabF(),
    F.list('items', 'Etapas (en el orden en que las escribes)', 'Etapa', () => ({ etapa: 'Mes', titulo: 'Nueva etapa', descripcion: '', imagen: '', medida: '', estado: 'hecho' }), it => (it.etapa ? it.etapa + ' · ' : '') + (it.titulo || 'Etapa'),
      [F.txt('etapa', 'Fecha o etapa', { ph: 'Ej: Mes 3, Marzo 2026' }), F.txt('titulo', 'Título'), F.area('descripcion', 'Qué pasó', { rows: 3 }), F.img('imagen', 'Foto (opcional)'), F.txt('medida', 'Cifra destacada (opcional)', { ph: 'Ej: +2,5 cm' }), F.sel('estado', 'Estado', [['hecho', 'Hecho'], ['curso', 'En curso'], ['proximo', 'Próximo']])]),
    F.sel('estilo', 'Disposición', [['alterna', 'Alternada a los lados de una línea central'], ['lista', 'Lista a un lado']])],
  render: p => cab(p) + `<ol class="lt ${p.estilo === 'lista' ? 'lt-lista' : 'lt-alt'}">${(p.items || []).map((s, i) => {
    const e = ['curso', 'proximo'].includes(s.estado) ? s.estado : 'hecho', tag = { curso: 'En curso', proximo: 'Próximo' }[e];
    return `<li class="lt-it lt-${e}"><span class="lt-dot" aria-hidden="true"></span><div class="lt-card">`
      + `<div class="lt-et">${s.etapa ? `<span>${esc(s.etapa)}</span>` : ''}${tag ? `<em class="lt-tag">${tag}</em>` : ''}</div>`
      + (U(s.imagen) ? `<div class="lt-img" style="${esc(bgImg(s.imagen, 'background:' + GRAD[i % GRAD.length]))}"></div>` : '')
      + `<h3 class="lt-t">${esc(s.titulo || '')}</h3>${s.descripcion ? `<p class="lt-d">${esc(s.descripcion)}</p>` : ''}${s.medida ? `<span class="lt-m">${esc(s.medida)}</span>` : ''}</div></li>`;
  }).join('')}</ol>`
});
def('testimonios', {
  n: 'Testimonios', i: '💬', c: 'Portafolio', d: 'Opiniones de clientes', e: { fondo: 'blanco' },
  p: () => ({ etiqueta: '— Clientes', titulo: 'Lo que\n*dicen*', alin: 'i', items: [{ texto: 'Escuchó cada detalle y el resultado superó lo que imaginábamos.', autor: 'Nombre Apellido', cargo: 'Propietaria, Casa Umbra' }, { texto: 'Un proceso claro, cercano y sin sorpresas.', autor: 'Nombre Apellido', cargo: 'Director, Torre Argenta' }], columnas: '2' }),
  campos: [...cabF(), F.list('items', 'Testimonios', 'Testimonio', () => ({ texto: '', autor: 'Nombre Apellido', cargo: '' }), it => it.autor, [F.area('texto', 'Testimonio', { rows: 3 }), F.txt('autor', 'Nombre'), F.txt('cargo', 'Cargo o proyecto')]), F.sel('columnas', 'Columnas', OP.cols13)],
  render: p => cab(p) + `<div class="ts-grid" style="--cols:${Number(p.columnas) || 2}">${(p.items || []).map(s => `<div class="ts-item"><p class="ts-q">“${esc(s.texto)}”</p><div class="ts-a">${esc(s.autor)}</div><div class="ts-c">${esc(s.cargo)}</div></div>`).join('')}</div>`
});
def('logos', {
  n: 'Logos de clientes', i: '🏷', c: 'Portafolio', d: 'Fila de logos o marcas', e: { py: '1', fondo: 'blanco' },
  p: () => ({ titulo: '', items: [{ imagen: '', nombre: 'Cliente 1', enlace: '' }, { imagen: '', nombre: 'Cliente 2', enlace: '' }, { imagen: '', nombre: 'Cliente 3', enlace: '' }], alto: 56, gris: true }),
  campos: [F.txt('titulo', 'Título (opcional)'), F.list('items', 'Logos', 'Logo', () => ({ imagen: '', nombre: 'Cliente', enlace: '' }), it => it.nombre, [F.img('imagen', 'Logo'), F.txt('nombre', 'Nombre'), F.txt('enlace', 'Enlace (opcional)')]), F.rng('alto', 'Alto de los logos', 24, 140, 2, ' px'), F.bool('gris', 'En escala de grises')],
  render: p => (p.titulo ? cab({ etiqueta: p.titulo, alin: 'c' }) : '') + `<div class="lg-row${p.gris !== false ? ' gris' : ''}" style="--lh:${Number(p.alto) || 56}px">${(p.items || []).map(s => { const inner = U(s.imagen) ? `<img src="${esc(U(s.imagen))}" alt="${esc(s.nombre)}">` : `<span class="lg-txt">${esc(s.nombre)}</span>`; return `<div class="lg-item">${s.enlace ? `<a href="${esc(safe(s.enlace))}" style="height:100%;display:flex;align-items:center">${inner}</a>` : inner}</div>`; }).join('')}</div>`
});
def('faq', {
  n: 'Preguntas frecuentes', i: '❓', c: 'Portafolio', d: 'Lista desplegable de preguntas',
  p: () => ({ etiqueta: '— Dudas', titulo: 'Preguntas\n*frecuentes*', alin: 'c', items: [{ pregunta: '¿Cuánto dura un proyecto?', respuesta: 'Depende del tamaño: una vivienda suele llevar entre 2 y 4 meses de diseño.' }, { pregunta: '¿Trabajáis fuera de la ciudad?', respuesta: 'Sí, con reuniones por videollamada y visitas puntuales a obra.' }] }),
  campos: [...cabF(), F.list('items', 'Preguntas', 'Pregunta', () => ({ pregunta: 'Nueva pregunta', respuesta: '' }), it => it.pregunta, [F.txt('pregunta', 'Pregunta'), F.area('respuesta', 'Respuesta', { rows: 4 })])],
  render: p => cab(p) + `<div class="fq">${(p.items || []).map(s => `<details><summary>${esc(s.pregunta)}</summary><div class="fq-r">${parr(s.respuesta)}</div></details>`).join('')}</div>`
});

/* — ENLACES CON MINIATURA — */
def('enlaces', {
  n: 'Enlaces con miniatura', i: '🔗', c: 'Enlaces y archivos', d: 'Tarjetas con imagen que llevan a una web, a otra página del sitio o a un archivo o carpeta de tu equipo',
  p: () => ({ etiqueta: '— Recursos', titulo: 'Enlaces\n*de interés*', alin: 'i', estilo: 'tarjeta', columnas: '3', ratio: 'r169', nueva: true, items: [
    { imagen: '', titulo: 'Repositorio del proyecto', descripcion: 'Código fuente y documentación.', enlace: 'https://github.com/' },
    { imagen: '', titulo: 'Memoria del proyecto (PDF)', descripcion: 'Archivo guardado en este equipo.', enlace: '' },
    { imagen: '', titulo: 'Ver la obra completa', descripcion: 'Otra página de este mismo sitio.', enlace: '#' }
  ] }),
  campos: [...cabF(),
    F.list('items', 'Enlaces', 'Enlace', () => ({ imagen: '', titulo: 'Nuevo enlace', descripcion: '', enlace: '' }), it => it.titulo,
      [F.img('imagen', 'Miniatura'), F.txt('titulo', 'Título'), F.area('descripcion', 'Descripción corta', { rows: 2 }), F.txt('enlace', 'Enlace')]),
    F.sel('estilo', 'Presentación', [['tarjeta', 'Tarjetas'], ['lista', 'Lista con miniatura pequeña'], ['mosaico', 'Mosaico (texto sobre la imagen)']]),
    F.sel('columnas', 'Columnas', OP.cols24), F.sel('ratio', 'Forma de la miniatura', OP.ratio), F.bool('nueva', 'Abrir las webs en una pestaña nueva')],
  render(p) {
    const items = (p.items || []).map(s => {
      const href = safe(s.enlace), t = tipoEnlace(href), ext = t.k === 'web' || t.k === 'local';
      const att = href && href !== '#' ? ` href="${esc(href)}"${ext && p.nueva !== false ? ' target="_blank" rel="noopener noreferrer"' : ''}` : ' role="link" aria-disabled="true"';
      const tip = t.k === 'local' ? ' title="Archivo de tu equipo: solo se abre desde este ordenador"' : '';
      const badge = t.k === 'vacio' ? '' : `<span class="en-k en-${t.k}">${t.ic} ${esc(t.k === 'local' ? t.et + ' · ' + (t.nombre || '') : t.et)}</span>`;
      return `<a class="en-card"${att}${tip}><div class="en-img ${p.ratio || 'r169'}" style="${esc(bgImg(s.imagen))}">${badge}</div><div class="en-tx"><h3 class="en-t">${esc(s.titulo)}</h3>${s.descripcion ? `<p class="en-d">${esc(s.descripcion)}</p>` : ''}${t.k === 'vacio' ? '' : `<span class="en-go" aria-hidden="true">${t.k === 'local' ? 'Abrir' : t.k === 'interno' ? 'Ir' : 'Visitar'} →</span>`}</div></a>`;
    }).join('');
    return cab(p) + `<div class="en-grid en-${p.estilo || 'tarjeta'}" style="--cols:${Number(p.columnas) || 3}">${items}</div>`;
  }
});

/* — MÚSICA — */
def('musica', {
  n: 'Música (Spotify, YouTube…)', i: '🎵', c: 'Música y eventos', d: 'Reproductores de Spotify, SoundCloud, Apple Music, YouTube o Vimeo pegando solo el enlace',
  p: () => ({ etiqueta: '— Escucha', titulo: 'Última\n*música*', alin: 'i', columnas: '2', items: [
    { titulo: 'Nuevo álbum', url: '' }, { titulo: 'Videoclip', url: '' }] }),
  campos: [...cabF(),
    F.list('items', 'Reproductores', 'Reproductor', () => ({ titulo: 'Nueva pieza', url: '' }), it => it.titulo,
      [F.txt('titulo', 'Título (opcional)'), F.txt('url', 'Enlace de la canción, álbum o vídeo', { ph: 'https://open.spotify.com/album/… · youtube.com/watch?v=… · soundcloud.com/…' })]),
    F.sel('columnas', 'Columnas', OP.cols13)],
  render(p) {
    const it = (p.items || []).map(s => {
      const m = musicaEmbed(s.url), u = safe(s.url);
      let box;
      if (m) box = m.h ? `<iframe class="mu-fr" src="${esc(m.src)}" style="height:${m.h}px" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="${esc(s.titulo || m.n)}"></iframe>` : `<div class="vd-box r169"><iframe src="${esc(m.src)}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" title="${esc(s.titulo || m.n)}"></iframe></div>`;
      else if (u && u !== '#') { const t = tipoEnlace(u); box = `<a class="mu-link" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t.ic} Escuchar en ${esc(t.et || 'la web')} →</a>`; }
      else box = `<div class="mu-vacio"><span>♪</span><b>Aquí irá tu reproductor</b><small>Pega el enlace de Spotify, SoundCloud, Apple Music o YouTube</small></div>`;
      return `<div class="mu-it">${s.titulo ? `<h3 class="mu-t">${esc(s.titulo)}</h3>` : ''}${box}</div>`;
    }).join('');
    return cab(p) + `<div class="mu-grid" style="--cols:${Number(p.columnas) || 2}">${it}</div>`;
  }
});

/* — AGENDA DE CONCIERTOS / EVENTOS — */
const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const fechaRel = dias => { const d = new Date(Date.now() + dias * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
def('agenda', {
  n: 'Agenda de conciertos', i: '📅', c: 'Música y eventos', d: 'Fechas, ciudad, sala y botón de entradas; los eventos pasados se ocultan solos',
  p: () => ({ etiqueta: '— Gira', titulo: 'Próximas\n*fechas*', alin: 'i', pasados: 'ocultar', vacio: 'Pronto anunciaremos nuevas fechas.', items: [
    { fecha: fechaRel(21), ciudad: 'Madrid', lugar: 'Sala Principal', estado: 'entradas', enlace: '' },
    { fecha: fechaRel(45), ciudad: 'Barcelona', lugar: 'Auditorio', estado: 'entradas', enlace: '' },
    { fecha: fechaRel(80), ciudad: 'Sevilla', lugar: 'Teatro Central', estado: 'agotado', enlace: '' }] }),
  campos: [...cabF(),
    F.list('items', 'Fechas', 'Fecha', () => ({ fecha: fechaRel(30), ciudad: 'Ciudad', lugar: 'Sala', estado: 'entradas', enlace: '' }), it => (it.fecha || '') + ' · ' + (it.ciudad || ''),
      [F.txt('fecha', 'Fecha (AAAA-MM-DD)', { ph: '2027-03-15' }), F.txt('ciudad', 'Ciudad'), F.txt('lugar', 'Sala o recinto'), F.sel('estado', 'Estado', [['entradas', 'Entradas a la venta'], ['agotado', 'Agotado'], ['gratis', 'Entrada libre'], ['pronto', 'Próximamente']]), F.txt('enlace', 'Enlace a las entradas')]),
    F.sel('pasados', 'Eventos ya pasados', [['ocultar', 'Ocultarlos en la web'], ['mostrar', 'Mostrarlos atenuados']]), F.txt('vacio', 'Texto si no hay fechas próximas')],
  render(p, x) {
    const hoy = fechaRel(0), ed = x && x.ed;
    let it = (p.items || []).filter(s => s.ciudad || s.fecha).slice().sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
    const pas = s => /^\d{4}-\d{2}-\d{2}$/.test(s.fecha || '') && s.fecha < hoy;
    const ocultos = p.pasados !== 'mostrar' ? it.filter(pas) : [];
    if (!ed) it = it.filter(s => !ocultos.includes(s));
    const fila = s => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.fecha || ''), old = pas(s), hide = ocultos.includes(s);
      const fe = m ? `<div class="ag-f"><b>${Number(m[3])}</b><span>${MESES[Number(m[2]) - 1] || ''}</span><small>${m[1]}</small></div>` : `<div class="ag-f"><span>${esc(s.fecha || '—')}</span></div>`;
      const est = { entradas: ['Entradas', ''], agotado: ['Agotado', ' ag-ago'], gratis: ['Entrada libre', ''], pronto: ['Próximamente', ' ag-pro'] }[s.estado] || ['Entradas', ''];
      const u = safe(s.enlace), btn = s.estado === 'agotado' ? `<span class="ag-b ag-ago">Agotado</span>` : s.estado === 'pronto' ? `<span class="ag-b ag-pro">Próximamente</span>` : u && u !== '#' ? `<a class="ag-b" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${s.estado === 'gratis' ? 'Entrada libre' : 'Entradas'} →</a>` : `<span class="ag-b ag-pro">${esc(est[0])}</span>`;
      return `<div class="ag-row${old ? ' ag-old' : ''}${hide ? ' ag-oculto' : ''}">${fe}<div class="ag-c"><h3>${esc(s.ciudad)}</h3><p>${esc(s.lugar)}${hide ? ' · <em>(oculto en la web: ya pasó)</em>' : ''}</p></div>${btn}</div>`;
    };
    return cab(p) + `<div class="ag">${it.length ? it.map(fila).join('') : `<p class="ag-vacio">${esc(p.vacio || '')}</p>`}</div>`;
  }
});

/* — CONTACTO — */
def('contacto', {
  n: 'Contacto', i: '📬', c: 'Contacto', d: 'Email, teléfono, ubicación y botón', e: { py: '3' },
  p: () => ({ etiqueta: '— Trabajemos juntos', titulo: '¿Tienes un\n*proyecto en mente?*', email: 'hola@tunombre.com', telefono: '+34 600 000 000', ubicacion: 'Madrid, España', botonTexto: 'Iniciar conversación', redes: [{ nombre: 'Instagram', url: '' }, { nombre: 'LinkedIn', url: '' }] }),
  campos: [F.txt('etiqueta', 'Etiqueta pequeña'), F.txt('titulo', 'Título', { multi: true }), F.txt('email', 'Email'), F.txt('telefono', 'Teléfono'), F.txt('ubicacion', 'Ubicación'), F.txt('botonTexto', 'Texto del botón (abre tu email)'),
    F.list('redes', 'Redes sociales', 'Red', () => ({ nombre: 'Instagram', url: '' }), it => it.nombre, [F.txt('nombre', 'Nombre'), F.txt('url', 'Enlace')])],
  render(p) {
    const l = [];
    if (p.email) l.push(`<a class="ct-link" href="mailto:${esc(p.email)}"><span class="ct-lab">Email</span><span class="ct-val">${esc(p.email)}</span></a>`);
    if (p.telefono) l.push(`<a class="ct-link" href="tel:${esc(String(p.telefono).replace(/[^\d+]/g, ''))}"><span class="ct-lab">Teléfono</span><span class="ct-val">${esc(p.telefono)}</span></a>`);
    if (p.ubicacion) l.push(`<div class="ct-link"><span class="ct-lab">Ubicación</span><span class="ct-val">${esc(p.ubicacion)}</span></div>`);
    const redes = (p.redes || []).filter(r => r.nombre && r.url);
    return `<div class="ct">${cab({ etiqueta: p.etiqueta, titulo: p.titulo, alin: 'c' })}<div class="ct-links">${l.join('')}</div>${p.botonTexto && p.email ? `<a class="btn" href="mailto:${esc(p.email)}">${esc(p.botonTexto)}</a>` : ''}${redes.length ? `<div class="ct-redes">${redes.map(r => `<a href="${esc(safe(r.url))}" target="_blank" rel="noopener">${esc(r.nombre)}</a>`).join('')}</div>` : ''}</div>`;
  }
});
/* — FORMULARIO DE CONTACTO — envía el mensaje al correo mediante un servicio externo (la web es estática) — */
const FM_OK = { email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim()), web3: v => /^[A-Za-z0-9-]{16,64}$/.test(String(v || '').trim()), fspree: v => /^(https:\/\/formspree\.io\/f\/)?[A-Za-z0-9]{6,20}$/.test(String(v || '').trim()) };
function fmConfig(p) {
  const srv = p.servicio || 'formsubmit';
  if (srv === 'formsubmit' || srv === 'mailto') return FM_OK.email(p.destino) ? { srv, dest: String(p.destino).trim() } : null;
  if (srv === 'web3forms') return FM_OK.web3(p.clave) ? { srv, key: String(p.clave).trim(), dest: FM_OK.email(p.destino) ? String(p.destino).trim() : '' } : null;
  if (srv === 'formspree') return FM_OK.fspree(p.clave) ? { srv, key: String(p.clave).trim().replace(/^https:\/\/formspree\.io\/f\//, ''), dest: FM_OK.email(p.destino) ? String(p.destino).trim() : '' } : null;
  return null;
}
def('formulario', {
  n: 'Formulario de contacto', i: '✉️', c: 'Contacto', d: 'Los mensajes llegan a tu correo', e: { py: '3' },
  p: () => ({ etiqueta: '— Escríbenos', titulo: 'Envíanos un\n*mensaje*', texto: 'Te respondemos en uno o dos días.', servicio: 'formsubmit', destino: 'hola@tunombre.com', clave: '', asunto: 'Nuevo mensaje desde la web',
    lblNombre: 'Nombre', lblEmail: 'Email', lblTelefono: 'Teléfono', lblMotivo: 'Motivo', lblMensaje: 'Mensaje', conTelefono: false, motivos: [{ texto: 'Información' }, { texto: 'Colaboración' }, { texto: 'Otro' }],
    botonTexto: 'Enviar mensaje', enviando: 'Enviando…', okTitulo: '¡Mensaje enviado!', okTexto: 'Gracias por escribirnos. Te responderemos lo antes posible.', errTexto: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escribe directamente a', conPrivacidad: false, privacidadTexto: 'He leído y acepto la política de privacidad', privacidadEnlace: '' }),
  campos: [
    F.txt('etiqueta', 'Etiqueta pequeña'), F.txt('titulo', 'Título', { multi: true }), F.area('texto', 'Texto de introducción', { rows: 2 }),
    F.sel('servicio', '¿Cómo se envía el mensaje a tu correo?', [['formsubmit', 'FormSubmit: solo necesitas tu email, sin registro (recomendado)'], ['web3forms', 'Web3Forms: clave gratuita (web3forms.com)'], ['formspree', 'Formspree: dirección de tu formulario (formspree.io)'], ['mailto', 'Abrir el correo del visitante (sin servicio externo)']]),
    F.txt('destino', 'Email que recibe los mensajes', { ph: 'tu@correo.com' }), F.txt('clave', 'Clave de Web3Forms o código de Formspree', { ph: 'Solo para Web3Forms / Formspree' }), F.txt('asunto', 'Asunto con el que te llegan'),
    F.bool('conTelefono', 'Pedir también el teléfono'),
    F.list('motivos', 'Motivos para elegir (vacío = sin desplegable)', 'Motivo', () => ({ texto: 'Nuevo motivo' }), it => it.texto, [F.txt('texto', 'Motivo')]),
    F.bool('conPrivacidad', 'Casilla de aceptación de la política de privacidad'), F.txt('privacidadTexto', 'Texto de la casilla'), F.txt('privacidadEnlace', 'Enlace a la política (opcional)'),
    F.txt('lblNombre', 'Rótulo: nombre'), F.txt('lblEmail', 'Rótulo: email'), F.txt('lblTelefono', 'Rótulo: teléfono'), F.txt('lblMotivo', 'Rótulo: motivo'), F.txt('lblMensaje', 'Rótulo: mensaje'),
    F.txt('botonTexto', 'Texto del botón'), F.txt('enviando', 'Texto mientras se envía'), F.txt('okTitulo', 'Título al enviar'), F.txt('okTexto', 'Texto al enviar', { multi: true }), F.txt('errTexto', 'Texto si falla (termina con tu email)')
  ],
  render(p, x) {
    const cfg = fmConfig(p);
    const motivos = (p.motivos || []).map(m => (m.texto || '').trim()).filter(Boolean);
    const priv = p.conPrivacidad ? `<label class="fm-chk"><input type="checkbox" name="privacidad" required><span>${p.privacidadEnlace ? `<a href="${esc(safe(p.privacidadEnlace))}" target="_blank" rel="noopener noreferrer">${esc(p.privacidadTexto)}</a>` : esc(p.privacidadTexto)}</span></label>` : '';
    const aviso = x.ed && !cfg ? '<div class="fm-aviso">⚠ Falta configurar el envío: escribe el email que recibirá los mensajes (o la clave del servicio elegido).</div>' : (x.ed ? '<div class="fm-aviso ok">Los mensajes se enviarán a ' + esc(cfg.dest || 'tu servicio') + ' (en la vista previa del editor el botón no envía).</div>' : '');
    return `<div class="fm">${cab({ etiqueta: p.etiqueta, titulo: p.titulo, alin: 'c' })}${p.texto ? `<p class="fm-intro">${esc(p.texto)}</p>` : ''}${aviso}
<form class="fm-form"${x.ed ? ' onsubmit="return false"' : ''} data-fm="${cfg ? cfg.srv : ''}" data-dest="${esc(cfg ? cfg.dest || '' : '')}" data-key="${esc(cfg ? cfg.key || '' : '')}" data-asunto="${esc(p.asunto || '')}" data-err="${esc(p.errTexto || '')}" data-sending="${esc(p.enviando || '')}" method="post" action="#" aria-label="${esc(p.titulo || 'Contacto').replace(/\n|\*/g, ' ')}">
<div class="fm-grid"><label class="fm-f"><span>${esc(p.lblNombre)} *</span><input name="nombre" type="text" required maxlength="120" autocomplete="name"></label>
<label class="fm-f"><span>${esc(p.lblEmail)} *</span><input name="email" type="email" required maxlength="160" autocomplete="email"></label>
${p.conTelefono ? `<label class="fm-f"><span>${esc(p.lblTelefono)}</span><input name="telefono" type="tel" maxlength="40" autocomplete="tel"></label>` : ''}
${motivos.length ? `<label class="fm-f"><span>${esc(p.lblMotivo)}</span><select name="motivo">${motivos.map(m => `<option>${esc(m)}</option>`).join('')}</select></label>` : ''}</div>
<label class="fm-f fm-w"><span>${esc(p.lblMensaje)} *</span><textarea name="mensaje" rows="6" required minlength="5" maxlength="5000"></textarea></label>
<div class="fm-hp" aria-hidden="true"><label>No rellenar<input name="_gotcha" type="text" tabindex="-1" autocomplete="off"></label></div>
${priv}<div class="fm-act"><button type="submit" class="btn fm-send">${esc(p.botonTexto)}</button></div><p class="fm-st" role="status" aria-live="polite"></p></form>
<div class="fm-ok" hidden role="status" tabindex="-1"><h3>${esc(p.okTitulo)}</h3><p>${esc(p.okTexto)}</p></div></div>`;
  }
});
def('mapa', {
  n: 'Mapa', i: '📍', c: 'Contacto', d: 'Mapa de Google con una dirección', e: { py: '1' },
  p: () => ({ titulo: '', direccion: 'Puerta del Sol, Madrid', alto: 420 }),
  campos: [F.txt('titulo', 'Título (opcional)'), F.txt('direccion', 'Dirección o lugar'), F.rng('alto', 'Alto del mapa', 240, 720, 20, ' px')],
  render: p => (p.titulo ? cab({ titulo: p.titulo }) : '') + (p.direccion ? `<div class="mp-box" style="height:${Number(p.alto) || 420}px"><iframe loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(p.direccion)}&z=15&output=embed" title="Mapa"></iframe></div>` : '<div class="mp-vacio">Escribe una dirección para ver el mapa</div>')
});

/* — ANIMACIÓN — */
def('marquesina', {
  n: 'Texto en movimiento', i: '🔁', c: 'Animación', d: 'Marquesina de palabras que se desplaza sin parar', e: { fondo: 'tinta', py: '1', ancho: '4', anim: 'ninguna' },
  p: () => ({ items: [{ texto: 'Arquitectura' }, { texto: 'Interiorismo' }, { texto: 'Urbanismo' }, { texto: 'Paisaje' }], sep: '✦', tam: '2', velocidad: 30, dir: 'i', pausa: true, contorno: false }),
  campos: [
    F.list('items', 'Palabras o frases', 'Texto', () => ({ texto: 'Nuevo texto' }), it => it.texto, [F.txt('texto', 'Texto')]),
    F.txt('sep', 'Símbolo separador', { ph: '✦' }), F.sel('tam', 'Tamaño', [['1', 'Pequeño (mayúsculas)'], ['2', 'Grande'], ['3', 'Gigante']]),
    F.rng('velocidad', 'Segundos por vuelta (más = más lento)', 8, 90, 1, ' s'), F.sel('dir', 'Dirección', [['i', 'Hacia la izquierda'], ['d', 'Hacia la derecha']]),
    F.bool('pausa', 'Pausar al pasar el ratón'), F.bool('contorno', 'Texto solo con contorno')
  ],
  render(p) {
    const it = (p.items || []).filter(x => x.texto);
    if (!it.length) return '<div class="vacio-hint">Añade textos a la marquesina</div>';
    const g = it.map(x => `<span class="mq-i">${esc(x.texto)}</span><span class="mq-s">${esc(p.sep || '')}</span>`).join('');
    const half = g.repeat(Math.max(2, Math.ceil(10 / it.length)));
    const st = 'display:inline-flex;align-items:center';
    return `<div class="mq t${p.tam || 2}${p.contorno ? ' out' : ''}${p.pausa !== false ? ' pz' : ''}" style="--v:${Number(p.velocidad) || 30}s;--dir:${p.dir === 'd' ? 'reverse' : 'normal'}"><div class="mq-track"><span style="${st}">${half}</span><span style="${st}" aria-hidden="true">${half}</span></div></div>`;
  }
});
def('cinta_imagenes', {
  n: 'Cinta de imágenes', i: '🎠', c: 'Animación', d: 'Fila de imágenes que se desplaza sin parar', e: { fondo: 'transparente', py: '1', ancho: '4', anim: 'ninguna' },
  p: () => ({ items: [{ imagen: '' }, { imagen: '' }, { imagen: '' }, { imagen: '' }, { imagen: '' }, { imagen: '' }], alto: 200, velocidad: 45, espacio: 16, dir: 'i', pausa: true, gris: false }),
  campos: [
    F.list('items', 'Imágenes', 'Imagen', () => ({ imagen: '' }), (it, i) => 'Imagen ' + (i + 1), [F.img('imagen', 'Imagen')]),
    F.rng('alto', 'Alto de la cinta', 80, 420, 10, ' px'), F.rng('espacio', 'Espacio entre imágenes', 0, 48, 2, ' px'), F.rng('velocidad', 'Segundos por vuelta (más = más lento)', 10, 120, 1, ' s'),
    F.sel('dir', 'Dirección', [['i', 'Hacia la izquierda'], ['d', 'Hacia la derecha']]), F.bool('pausa', 'Pausar al pasar el ratón'), F.bool('gris', 'En blanco y negro (color al pasar el ratón)')
  ],
  render(p) {
    const it = p.items || [];
    if (!it.length) return '<div class="vacio-hint">Añade imágenes a la cinta</div>';
    const g = it.map((s, k) => `<div class="cn-img" style="${esc(bgImg(s.imagen, 'background:' + GRAD[k % GRAD.length]) + ';' + fs(s))}"></div>`).join('');
    const half = g.repeat(Math.max(1, Math.ceil(8 / it.length)));
    return `<div class="cn${p.gris ? ' gris' : ''}${p.pausa !== false ? ' pz' : ''}" style="--ch:${Number(p.alto) || 200}px;--gp:${Number(p.espacio) || 0}px;--v:${Number(p.velocidad) || 45}s;--dir:${p.dir === 'd' ? 'reverse' : 'normal'}"><div class="cn-track">${half}${half}</div></div>`;
  }
});
def('palabras_rotativas', {
  n: 'Palabras que cambian', i: '🔀', c: 'Animación', d: 'Una frase donde una palabra va rotando', e: { py: '3' },
  p: () => ({ antes: 'Diseñamos', palabras: [{ texto: 'casas' }, { texto: 'oficinas' }, { texto: 'museos' }, { texto: 'ciudades' }], despues: 'pensadas para durar.', tam: '2', alin: 'c', intervalo: 2.4, efecto: 'subir' }),
  campos: [
    F.txt('antes', 'Texto antes'), F.list('palabras', 'Palabras que rotan', 'Palabra', () => ({ texto: 'palabra' }), it => it.texto, [F.txt('texto', 'Palabra')]), F.txt('despues', 'Texto después'),
    F.sel('tam', 'Tamaño', [['1', 'Mediano'], ['2', 'Grande'], ['3', 'Gigante']]), F.sel('alin', 'Alineación', OP.alin), F.rng('intervalo', 'Segundos por palabra', 1, 6, 0.2, ' s'),
    F.sel('efecto', 'Efecto de cambio', [['subir', 'Subir'], ['fundido', 'Fundido'], ['desenfoque', 'Desenfoque'], ['voltear', 'Voltear en 3D']])
  ],
  render(p) {
    const w = (p.palabras || []).filter(x => x.texto);
    return `<div class="pl t${p.tam || 2} pl-${p.efecto || 'subir'}${alc(p.alin)}">${esc(p.antes)} <span class="pl-box">${w.map((x, k) => `<span class="pl-w${k === 0 ? ' on' : ''}">${esc(x.texto)}</span>`).join('') || '…'}</span> ${esc(p.despues)}</div>`;
  }
});
def('antes_despues', {
  n: 'Antes / después', i: '↔️', c: 'Animación', d: 'Comparador de dos imágenes con deslizador',
  p: () => ({ antes: '', despues: '', etAntes: 'Antes', etDespues: 'Después', posicion: 50, formato: 'r169', demo: true }),
  campos: [
    F.img('antes', 'Imagen «antes»'), F.img('despues', 'Imagen «después»'), F.txt('etAntes', 'Etiqueta izquierda'), F.txt('etDespues', 'Etiqueta derecha'),
    F.rng('posicion', 'Posición inicial', 5, 95, 1, ' %'), F.sel('formato', 'Formato', [['r169', 'Horizontal 16:9'], ['r219', 'Panorámica 21:9'], ['r43', 'Clásica 4:3'], ['r11', 'Cuadrada']]),
    F.bool('demo', 'Demostración automática al aparecer')
  ],
  render: p => `<div class="ba ${p.formato || 'r169'}${p.demo !== false ? ' demo' : ''}" style="--pos:${Number(p.posicion) || 50}%"><div class="ba-img" style="${esc(bgImg(p.despues, 'background:' + GRAD[1]))}"></div><div class="ba-img ba-top" style="${esc(bgImg(p.antes, 'background:' + GRAD[0]))}"></div>${p.etAntes ? `<span class="ba-l ba-l1">${esc(p.etAntes)}</span>` : ''}${p.etDespues ? `<span class="ba-l ba-l2">${esc(p.etDespues)}</span>` : ''}<div class="ba-h"><span>⇆</span></div><input class="ba-r" type="range" min="0" max="100" value="${Number(p.posicion) || 50}" aria-label="Comparar antes y después"></div>`
});

/* — DISEÑO — */
def('linea', {
  n: 'Línea divisoria', i: '➖', c: 'Diseño', d: 'Separador fino entre secciones', e: { fondo: 'transparente', py: '1' }, noPad: true,
  p: () => ({ grosor: 1, ancho: 'media', color: '' }),
  campos: [F.rng('grosor', 'Grosor', 1, 30, 1, ' px'), F.sel('ancho', 'Largo', [['corta', 'Corta'], ['media', 'Mediana'], ['completa', 'Completa']]), F.col('color', 'Color (opcional)')],
  render: p => `<div class="ln-el" style="height:${Math.max(1, Number(p.grosor) || 1)}px;width:${{ corta: '120px', media: '320px', completa: '100%' }[p.ancho] || '320px'};${p.color ? 'background:' + esc(p.color) : ''}"></div>`
});
def('espaciador', {
  n: 'Espacio en blanco', i: '↕️', c: 'Diseño', d: 'Aire vertical entre elementos', e: { fondo: 'transparente', py: '0' },
  p: () => ({ alto: 80 }),
  campos: [F.rng('alto', 'Alto', 10, 400, 10, ' px')],
  render: (p, x) => `<div class="es-el" style="height:${Number(p.alto) || 80}px">${x.ed ? '<div style="height:100%;border:1px dashed rgba(139,115,85,.35);display:flex;align-items:center;justify-content:center;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#8b7355">Espacio</div>' : ''}</div>`
});
def('html', {
  n: 'Código HTML', i: '🧩', c: 'Diseño', d: 'Pega tu propio código (avanzado)', e: { fondo: 'transparente', py: '1' },
  p: () => ({ codigo: '<p style="text-align:center">Tu código HTML aquí</p>' }),
  campos: [F.area('codigo', 'Código HTML', { rows: 8, mono: true })],
  /* En el editor el código se muestra en un iframe SIN scripts (sandbox): un proyecto importado de otra persona no puede ejecutar
     código dentro del editor. En la web publicada se inserta tal cual, como siempre. */
  render: (p, x) => x && x.ed
    ? `<iframe class="html-prev" sandbox="allow-same-origin" referrerpolicy="no-referrer" style="width:100%;height:60px;border:0;display:block;pointer-events:none" srcdoc="${esc(p.codigo || '')}" onload="try{this.style.height=Math.max(40,this.contentDocument.documentElement.scrollHeight)+'px'}catch(e){}"></iframe>`
    : String(p.codigo || '')
});

/* campos de ajuste de imagen, añadidos a todos los componentes que llevan fotos */
(function () {
  const compF = () => [F.sep('Ajuste de las imágenes'),
    F.sel('ajuste', 'Cómo se adaptan al marco', [['cover', 'Rellenar (recorta lo que sobra)'], ['contain', 'Ajustar (se ve completa, sin recortar)']]),
    F.sel('enfoque', 'Zona que se mantiene visible', O_ENF)];
  const itemF = () => [F.sel('ajuste', 'Ajuste de esta imagen', [['', 'Como el resto'], ['cover', 'Rellenar (recorta)'], ['contain', 'Ajustar (se ve completa)']]),
    F.sel('enfoque', 'Zona visible de esta imagen', [['', 'Como el resto']].concat(O_ENF))];
  ['hero_slides', 'hero_imagen', 'imagen', 'galeria', 'carrusel', 'proyectos', 'sobre_mi', 'texto_imagen', 'equipo', 'cinta_imagenes', 'antes_despues']
    .forEach(t => { DEFS[t].campos.push(...compF()); DEFS[t].campos.filter(f => f.t === 'list' && ['items'].includes(f.k) && t !== 'sobre_mi').forEach(l => l.campos.push(...itemF())); });
})();

const CATS = ['Portadas', 'Texto', 'Imágenes y vídeo', 'Música y eventos', 'Animación', 'Portafolio', 'Enlaces y archivos', 'Contacto', 'Diseño'];

/* ═══ DATOS ═══ */
const SITIO_DEF = { nombre: 'Mi portafolio', nombreInicio: 'Inicio', navSecciones: false, titulo: '', pie: '', verPie: true, nav: 'auto', acento: '#8b7355', fuente: 'cormorant', fuenteTxt: '', paleta: 'calido', pareja: '', skin: '', sinEtiquetas: false, sinNumeros: false, grano: true, titulosApretados: false, escalaTit: 100, escalaTxt: 100, cortina: false, progreso: false, btnFx: 'espaciado', esquinas: 'recta', densidad: 'normal', misSkins: {}, modoOscuro: 'no', idiomaBase: 'es', idiomas: [], traducciones: {} };

function nuevoComp(tipo, pp, ee) {
  const D = DEFS[tipo];
  return { id: uid(), tipo, p: Object.assign(D.p(), pp || {}), e: Object.assign({}, ESTILO_DEF, D.e || {}, ee || {}) };
}
/* Saneado: un archivo corrupto, de otra versión o manipulado nunca debe romper el editor ni la web.
   — ids solo con letras, cifras, «_» y «-» (se usan en atributos HTML y selectores) y sin repetir
   — p y e siempre son objetos; las listas siempre son listas
   — códigos de idioma con formato válido
   — se cuenta cuántos componentes de tipo desconocido se descartan (ultimosDescartados) para avisar a la persona */
let DESCARTADOS = 0;
const _esObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const _idOk = v => typeof v === 'string' && /^[\w-]{1,64}$/.test(v);
const _langOk = v => typeof v === 'string' && /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})?$/.test(v);
function _sanear(campos, obj) {
  (campos || []).forEach(f => {
    if (f.t === 'list') {
      if (obj[f.k] === undefined) return;
      if (!Array.isArray(obj[f.k])) { obj[f.k] = []; return; }
      obj[f.k] = obj[f.k].filter(_esObj);
      obj[f.k].forEach(it => _sanear(f.campos, it));
    } else if (f.t === 'images' && obj[f.k] !== undefined && !Array.isArray(obj[f.k])) obj[f.k] = [];
  });
}
function normalizar(d) {
  if (!_esObj(d)) d = {};
  DESCARTADOS = 0;
  d.sitio = Object.assign({}, SITIO_DEF, _esObj(d.sitio) ? d.sitio : {});
  ['nombre', 'titulo', 'pie', 'nombreInicio', 'descripcion', 'url', 'googleVerif', 'bingVerif', 'redirecciones', 'tituloSEO'].forEach(k => { const v = d.sitio[k]; if (v != null && typeof v !== 'string') d.sitio[k] = typeof v === 'number' ? String(v) : ''; });
  d.sitio.tituloSEO = String(d.sitio.tituloSEO || '').slice(0, 120);
  if (!_langOk(d.sitio.idiomaBase)) d.sitio.idiomaBase = 'es';
  d.sitio.misSkins = sanearMisSkins(d.sitio.misSkins);
  if (!O_ESQUINAS.some(x => x[0] === d.sitio.esquinas)) d.sitio.esquinas = 'recta';
  if (!O_DENSIDAD.some(x => x[0] === d.sitio.densidad)) d.sitio.densidad = 'normal';
  if (!SKINS[d.sitio.skin] && !d.sitio.misSkins[d.sitio.skin]) d.sitio.skin = '';          // skin desconocido (archivo de otra versión) = personalizado
  d.sitio.idiomas = Array.isArray(d.sitio.idiomas) ? d.sitio.idiomas.filter(_langOk) : [];
  if (!_esObj(d.sitio.traducciones)) d.sitio.traducciones = {};
  Object.keys(d.sitio.traducciones).forEach(k => { if (!_langOk(k) || !_esObj(d.sitio.traducciones[k])) delete d.sitio.traducciones[k]; });
  const ids = new Set();
  d.componentes = normComps(d.componentes, ids);
  const usados = new Set(['inicio']), idsPag = new Set();
  d.paginas = (Array.isArray(d.paginas) ? d.paginas : []).filter(_esObj).map(p => {
    if (!_idOk(p.id) || idsPag.has(p.id)) p.id = uid(); idsPag.add(p.id); p.nombre = String(p.nombre || 'Página').slice(0, 60);
    let base = slug(p.slug || p.nombre) || 'pagina', sl = base, n = 2; while (usados.has(sl)) sl = base + '-' + n++;
    usados.add(sl); p.slug = sl; p.descripcion = String(p.descripcion || '').slice(0, 320); p.tituloSEO = String(p.tituloSEO || '').slice(0, 120); p.componentes = normComps(p.componentes, ids); return p;
  });
  d.media = _esObj(d.media) ? d.media : {};
  return d;
}
function normComps(arr, ids) {
  ids = ids || new Set();
  return (Array.isArray(arr) ? arr : []).filter(c => { const ok = _esObj(c) && DEFS[c.tipo]; if (!ok) DESCARTADOS++; return ok; }).map(c => {
    const D = DEFS[c.tipo];
    if (!_idOk(c.id) || ids.has(c.id)) c.id = uid(); ids.add(c.id);
    c.p = Object.assign(D.p(), _esObj(c.p) ? c.p : {});
    c.e = Object.assign({}, ESTILO_DEF, D.e || {}, _esObj(c.e) ? c.e : {});
    _sanear(D.campos, c.p);
    if (c.e.anim === true) c.e.anim = 'subir'; else if (c.e.anim === false) c.e.anim = 'ninguna';
    return c;
  });
}
/* Varias páginas: la principal es d.componentes (ruta «inicio»); el resto está en d.paginas */
function listaPaginas(d) {
  return [{ id: '', nombre: (d.sitio && d.sitio.nombreInicio) || 'Inicio', slug: 'inicio', componentes: d.componentes }].concat(d.paginas || []);
}
function rutaDe(p) { return '#/' + (p.slug || 'inicio'); }

/* Convierte imágenes incrustadas (data:…) en referencias @id, para que deshacer/guardar sean ligeros */
function externalizarMedia(d) {
  d.media = d.media || {};
  const vistos = new Map(Object.entries(d.media).map(([k, v]) => [v, k]));
  let n = 0;
  (function walk(o) {
    for (const k in o) {
      const v = o[k];
      if (typeof v === 'string' && v.startsWith('data:image')) {
        let id = vistos.get(v);
        if (!id) { id = 'm' + Date.now().toString(36) + (n++).toString(36) + Math.random().toString(36).slice(2, 5); d.media[id] = v; vistos.set(v, id); }
        o[k] = '@' + id;
      } else if (v && typeof v === 'object') walk(v);
    }
  })({ componentes: d.componentes, paginas: d.paginas || [], sitio: d.sitio || {} });   // también las páginas extra y los ajustes del sitio
  return d;
}
function gcMedia(d, extras) {
  const usados = new Set();
  const re = /"@(m[a-z0-9]+)"/g;
  [JSON.stringify(d.componentes), JSON.stringify(d.paginas || []), JSON.stringify(d.sitio)].concat(extras || []).forEach(s => { let m; while ((m = re.exec(s))) usados.add(m[1]); });
  for (const k of Object.keys(d.media)) if (!usados.has(k)) delete d.media[k];
}

/* ═══ MIGRACIÓN del formato anterior (perfil / slides / proyectos / servicios / contacto / bloques) ═══ */
function migrarV1(o) {
  o = o || {};
  const per = o.perfil || {}, sec = o.secciones || {}, bl = o.bloques || [], ct = o.contacto || {};
  const d = { sitio: Object.assign({}, SITIO_DEF, { nombre: per.nombre || 'Mi portafolio', titulo: per.titulo || '' }), componentes: [], media: {} };
  const add = (tipo, pp, ee) => { const c = nuevoComp(tipo, pp, ee); d.componentes.push(c); return c; };
  const bloquesEn = pos => bl.filter(b => (b.posicion || 'inicio') === pos).forEach(b => {
    if (b.tipo === 'texto' && (b.titulo || b.texto)) add('texto', { titulo: b.titulo || '', texto: b.texto || '' });
    else if (b.tipo === 'imagen' && b.imagen) add('imagen', { imagen: b.imagen, pie: b.pie || '' });
    else if (b.tipo === 'galeria' && (b.items || []).some(i => i.imagen)) add('galeria', { titulo: b.titulo || '', items: b.items.map(i => ({ imagen: i.imagen || '', pie: i.pie || '' })) });
    else if (b.tipo === 'linea') add('linea', { grosor: Number(b.espesor) || 1, ancho: b.ancho || 'media' });
  });
  const vis = k => sec[k] !== false;
  if ((o.slides || []).length) add('hero_slides', { items: o.slides.map(s => ({ titulo: s.nombre || '', subtitulo: s.tipo || '', imagen: s.imagen || '' })) }, { visible: vis('hero') });
  bloquesEn('inicio');
  if ((o.proyectos || []).length) add('proyectos', { items: o.proyectos.map(s => ({ titulo: s.titulo || '', categoria: s.categoria || '', anio: s.anio || '', imagen: s.imagen || '', imagenes: s.imagenes || [], enlace: '' })) }, { visible: vis('proyectos'), menu: 'Proyectos' });
  bloquesEn('proyectos_sobre');
  if (per.descripcion1 || per.foto) add('sobre_mi', { texto: [per.descripcion1, per.descripcion2, per.descripcion3].filter(Boolean).join('\n\n'), foto: per.foto || '', stats: (per.stats || []).map(s => ({ numero: s.numero || '', etiqueta: s.label || '' })) }, { visible: vis('sobre'), menu: 'Sobre mí' });
  bloquesEn('sobre_servicios');
  if ((o.servicios || []).length) add('servicios', { items: o.servicios.map(s => ({ titulo: s.titulo || '', descripcion: s.descripcion || '' })) }, { visible: vis('servicios'), menu: 'Servicios' });
  bloquesEn('servicios_contacto');
  if (ct.email || ct.telefono || ct.ubicacion) add('contacto', { email: ct.email || '', telefono: ct.telefono || '', ubicacion: ct.ubicacion || '' }, { visible: vis('contacto'), menu: 'Contacto' });
  bloquesEn('final');
  return externalizarMedia(normalizar(d));
}

/* ═══ PLANTILLAS ═══ */
const NOTICIAS = () => [
  { titulo: 'Abrimos fechas de la gira 2027', fecha: '2026-11-20', categoria: 'Gira', imagen: '', resumen: 'Veinte ciudades, nuevas salas y una banda ampliada. Las entradas ya están a la venta.', texto: 'Después de un verano de festivales, anunciamos las primeras fechas de la gira 2027: veinte ciudades de España y Portugal con la banda al completo.\n\nLas entradas están a la venta desde hoy en la web oficial de cada sala. Habrá una preventa para quienes se suscriban a la lista de novedades.', enlace: '#/gira' },
  { titulo: '«Raíces de agua» ya está en todas las plataformas', fecha: '2026-10-30', categoria: 'Lanzamiento', imagen: '', resumen: 'Diez canciones grabadas en directo en cuatro días y con las ventanas abiertas.', texto: 'Hoy sale «Raíces de agua», mi tercer álbum. Lo grabamos en directo, sin metrónomo, en una casa con las ventanas abiertas.\n\nGracias a todas las personas que lo habéis hecho posible: músicos, técnicos y a quienes habéis escuchado las maquetas durante meses.', enlace: '#/musica' },
  { titulo: 'Desde Lisboa: primeras sesiones del próximo disco', fecha: '2026-10-05', categoria: 'Estudio', imagen: '', resumen: 'Nos instalamos unas semanas en un estudio junto al río para empezar a grabar.', texto: 'Estas semanas trabajo en un estudio de Lisboa. Las mañanas son para escribir y las tardes para grabar guitarras y voces.\n\nIré enseñando por aquí cómo avanza el disco, que verá la luz en 2027.', enlace: '' },
  { titulo: '«Raíces de agua», canción del año en Radio nacional', fecha: '2026-09-12', categoria: 'Premios', imagen: '', resumen: 'Un reconocimiento que dedico a toda la banda.', texto: 'Recibimos con mucha ilusión el premio a la canción del año. Es de toda la banda y de quienes la cantáis en los conciertos.', enlace: '' },
  { titulo: 'Vídeo completo del concierto en el festival de verano', fecha: '2026-08-01', categoria: 'Directo', imagen: '', resumen: 'Una hora de directo sin cortes, grabada al atardecer.', texto: 'Ya podéis ver el concierto completo del festival de verano, grabado al atardecer y sin cortes. Subiremos más directos en los próximos meses.', enlace: '' },
  { titulo: 'Entrevista en Radio nacional', fecha: '2026-06-15', categoria: 'Prensa', imagen: '', resumen: 'Hablamos de escribir en trenes, de volver a casa y del repertorio nuevo.', texto: 'Estuvimos una hora hablando de cómo nacen las canciones, de la vida en gira y de los discos que más nos han influido.', enlace: '' },
  { titulo: 'Preventa de entradas para la gira de primavera', fecha: '2027-02-01', categoria: 'Gira', imagen: '', resumen: 'Esta entrada está programada: aparece sola en su fecha.', texto: 'Se abre la preventa de entradas para la gira de primavera. Esta entrada tiene fecha futura, así que se publicará sola ese día.', enlace: '' }
];
const PLANTILLAS = {
  blanco: { n: 'En blanco', d: 'Empieza desde cero', make: () => normalizar({ sitio: { nombre: 'Mi portafolio' }, componentes: [] }) },
  arquitectura: {
    n: 'Portafolio de arquitectura', d: 'Portada, proyectos, sobre mí, servicios y contacto',
    make() {
      const c = [nuevoComp('hero_slides'), nuevoComp('proyectos', {}, { menu: 'Proyectos' }), nuevoComp('sobre_mi', {}, { menu: 'Sobre mí' }), nuevoComp('servicios', {}, { menu: 'Servicios' }), nuevoComp('contacto', {}, { menu: 'Contacto' })];
      return normalizar({ sitio: { nombre: 'Adriana Ferro', titulo: 'Arquitectura' }, componentes: c });
    }
  },
  monumento: {
    n: 'Monumento (tipografía grande, sin adornos)', d: 'Paleta dura, títulos enormes, una sola animación de firma',
    make() {
      const c = [
        nuevoComp('hero_imagen', { titulo: 'Casa Umbra', subtitulo: 'Vivienda unifamiliar en la sierra, 2024.', botonTexto: 'Ver el proyecto', botonEnlace: '#sec-obra', oscurecer: 45 }, { tam: 190, txt: 'cortina', anim: 'ninguna', py: '3' }),
        nuevoComp('estadisticas', { items: [{ numero: '47', etiqueta: 'obras entregadas' }, { numero: '15', etiqueta: 'años en activo' }, { numero: '8', etiqueta: 'premios' }, { numero: '3', etiqueta: 'países' }] }, { fondo: 'tinta', anim: 'ninguna', py: '2', ctam: 110 }),
        nuevoComp('proyectos', { etiqueta: '', titulo: 'Obra reciente', disposicion: 'mos' }, { menu: 'Obra', tam: 160, anim: 'subir', animDur: 0.8, fondo: 'crema' }),
        nuevoComp('texto_imagen', { etiqueta: '', titulo: 'Construimos lo que se queda', texto: 'Un estudio pequeño que dibuja cada casa una sola vez. Cuéntanos el terreno, el presupuesto y el plazo; te respondemos con un plano, no con un folleto.', botonTexto: 'Escribir al estudio', botonEnlace: '#sec-contacto' }, { menu: 'Estudio', tam: 140, anim: 'ninguna', fondo: 'arena' }),
        nuevoComp('contacto', { etiqueta: '', titulo: 'Escríbenos', botonTexto: 'Pedir una cita' }, { menu: 'Contacto', tam: 170, anim: 'ninguna', fondo: 'tinta' })
      ];
      return normalizar({ sitio: { nombre: 'Estudio Umbra', titulo: 'Arquitectura', paleta: 'carbon', acento: '#0a0a0a', fuente: 'anton', fuenteTxt: 'worksans', titulosApretados: true, sinEtiquetas: true, sinNumeros: true, btnFx: 'relleno' }, componentes: c });
    }
  },
  programador: {
    n: 'Programador / desarrollador', d: 'Portada, stack, proyectos con enlace al código, recursos, método y contacto', 
    make() {
      const cab = (t, sub, bt, be) => nuevoComp('hero_imagen', { titulo: t, subtitulo: sub, botonTexto: bt || '', botonEnlace: be || '#', altura: 'alta', oscurecer: 55 });
      const c = [
        cab('Hola, soy *Alex*.\nDesarrollo software.', 'Full-stack · webs, APIs e infraestructura. Código claro y productos que se pueden mantener.', 'Ver mis proyectos', '#sec-proyectos'),
        nuevoComp('palabras_rotativas', { antes: 'Construyo', palabras: [{ texto: 'aplicaciones web' }, { texto: 'APIs fiables' }, { texto: 'herramientas para equipos' }, { texto: 'productos desde cero' }], despues: 'que aguantan el paso del tiempo.' }),
        nuevoComp('logos', { titulo: 'Tecnologías con las que trabajo', items: ['TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS'].map(n => ({ imagen: '', nombre: n, enlace: '' })) }, { menu: 'Stack' }),
        nuevoComp('proyectos', { etiqueta: '— Proyectos', titulo: 'Proyectos\n*destacados*', textoOverlay: 'Ver proyecto', items: [
          { titulo: 'Plataforma de reservas', categoria: 'React · Node · PostgreSQL', anio: '2025', imagen: '', imagenes: [], enlace: 'https://github.com/' },
          { titulo: 'API de pagos', categoria: 'Go · gRPC', anio: '2024', imagen: '', imagenes: [], enlace: 'https://github.com/' },
          { titulo: 'App de hábitos', categoria: 'React Native', anio: '2024', imagen: '', imagenes: [], enlace: '' },
          { titulo: 'Panel de analítica', categoria: 'Python · FastAPI', anio: '2023', imagen: '', imagenes: [], enlace: '' }] }, { menu: 'Proyectos' }),
        nuevoComp('sobre_mi', { titulo: 'Código limpio,\n*productos útiles*', texto: 'Llevo más de ocho años construyendo software para startups y equipos de producto. Me gusta entender el problema antes de escribir una línea, dejar tests que expliquen la intención y documentar lo justo.\n\nTrabajo en remoto y a gusto en equipos pequeños.', stats: [{ numero: '8+', etiqueta: 'Años programando' }, { numero: '40', etiqueta: 'Proyectos entregados' }] }, { menu: 'Sobre mí' }),
        nuevoComp('enlaces', { etiqueta: '— Recursos', titulo: 'Código y\n*documentos*', items: [
          { imagen: '', titulo: 'Mi GitHub', descripcion: 'Repositorios abiertos y contribuciones.', enlace: 'https://github.com/' },
          { imagen: '', titulo: 'CV en PDF', descripcion: 'Elige el archivo en tu equipo o sube uno a internet.', enlace: '' },
          { imagen: '', titulo: 'Blog técnico', descripcion: 'Notas sobre arquitectura y herramientas.', enlace: '' }] }, { menu: 'Recursos' }),
        nuevoComp('proceso', { etiqueta: '— Método', titulo: 'Cómo\n*trabajo*', items: [{ titulo: 'Entender', descripcion: 'Hablamos del problema, los usuarios y los plazos.' }, { titulo: 'Diseñar', descripcion: 'Propuesta técnica sencilla y una primera versión rápida.' }, { titulo: 'Construir', descripcion: 'Iteraciones cortas, revisión de código y tests.' }, { titulo: 'Mantener', descripcion: 'Despliegue, métricas y mejora continua.' }] }),
        nuevoComp('contacto', { etiqueta: '— Contacto', titulo: '¿Tienes un\n*proyecto en mente?*', email: 'hola@tudominio.dev', redes: [{ nombre: 'GitHub', url: 'https://github.com/' }, { nombre: 'LinkedIn', url: 'https://www.linkedin.com/' }] }, { menu: 'Contacto' }),
        nuevoComp('formulario', { etiqueta: '', titulo: 'O escríbeme\n*desde aquí*', destino: 'hola@tudominio.dev', asunto: 'Contacto desde mi portafolio', motivos: [{ texto: 'Proyecto freelance' }, { texto: 'Oferta de trabajo' }, { texto: 'Colaboración' }, { texto: 'Otro' }] }, { fondo: 'arena' })
      ];
      return normalizar({ sitio: { nombre: 'Alex Rivera', titulo: 'Desarrollo de software', paleta: 'carbon', fuente: 'grotesk', fuenteTxt: 'inter', modoOscuro: 'auto', schema: 'Person' }, componentes: c });
    }
  },
  artista: {
    n: 'Artista / cantante (varias páginas)', d: 'Inicio, Música y álbumes, Gira con agenda, Galería, Biografía con premios, Prensa y Contacto con ubicación',
    make() {
      const cab = (t, sub) => nuevoComp('hero_imagen', { titulo: t, subtitulo: sub, botonTexto: '', altura: 'media', oscurecer: 55 });
      const home = [
        nuevoComp('hero_slides', { items: [{ titulo: 'Raíces de agua', subtitulo: 'El nuevo álbum · ya disponible', imagen: '' }, { titulo: 'Gira 2027', subtitulo: 'Veinte ciudades · entradas a la venta', imagen: '' }, { titulo: 'Luna Vega', subtitulo: 'Cantautora', imagen: '' }] }),
        nuevoComp('marquesina', { items: [{ texto: 'Nuevo álbum' }, { texto: 'Gira 2027' }, { texto: 'Escúchalo ya' }, { texto: 'Entradas' }] }),
        nuevoComp('texto_imagen', { lado: 'i', formato: 'r34', etiqueta: '— Último lanzamiento', titulo: 'Raíces\n*de agua*', texto: 'Diez canciones escritas entre giras, trenes y casas prestadas. Un disco sobre volver, con guitarras al frente, cuerdas de cámara y una voz que casi susurra.\n\nGrabado en directo en cuatro días, sin metrónomo y con las ventanas abiertas.', botonTexto: 'Escuchar ahora', botonEnlace: '#sec-musica' }, { menu: 'Nuevo álbum', anim: 'izquierda' }),
        nuevoComp('palabras_rotativas', { antes: 'Canciones para', palabras: [{ texto: 'bailar en la cocina' }, { texto: 'volver a casa' }, { texto: 'no olvidar' }, { texto: 'quedarse' }], despues: '' }),
        nuevoComp('musica', { etiqueta: '— Escucha', titulo: 'Última\n*música*' }, { menu: 'Música' }),
        nuevoComp('estadisticas', { items: [{ numero: '350K', etiqueta: 'Oyentes al mes' }, { numero: '120', etiqueta: 'Conciertos' }, { numero: '3', etiqueta: 'Álbumes' }, { numero: '14', etiqueta: 'Festivales' }] }),
        nuevoComp('agenda', { etiqueta: '— Gira', titulo: 'Próximas\n*fechas*' }, { menu: 'Gira', fondo: 'tinta', bgfx: 'aurora', py: '3' }),
        nuevoComp('proceso', { etiqueta: '— Premios', titulo: 'Premios y\n*nominaciones*', columnas: '4', items: [{ titulo: 'Mejor artista revelación', descripcion: 'Premios de la Música · 2023' }, { titulo: 'Mejor álbum de cantautor', descripcion: 'Nominada · 2025' }, { titulo: 'Premio del público', descripcion: 'Festival de verano · 2024' }, { titulo: 'Canción del año', descripcion: 'Radio nacional · 2026' }] }, { menu: 'Premios', fondo: 'arena' }),
        nuevoComp('texto_imagen', { lado: 'd', formato: 'r43', etiqueta: '— Ahora mismo', titulo: 'Trabajando\n*en Lisboa*', texto: 'Estos meses Luna está en un estudio de Lisboa grabando su cuarto álbum, que verá la luz en 2027.\n\nSigue la grabación y las novedades: contesta a los mensajes y se deja ver por la ciudad entre sesión y sesión.', botonTexto: 'Contactar', botonEnlace: '#/contacto' }, { menu: 'Ahora', anim: 'derecha' }),
        nuevoComp('carrusel', { formato: 'r169', leyendas: true, items: [{ imagen: '', pie: 'Sala Apolo · Barcelona' }, { imagen: '', pie: 'Festival de verano' }, { imagen: '', pie: 'Teatro Lara · Madrid' }, { imagen: '', pie: 'Grabando en el estudio' }] }, { fondo: 'transparente', py: '1' }),
        nuevoComp('blog', { etiqueta: '— Noticias', titulo: 'Últimas\n*novedades*', columnas: '3', cuantas: '3', ocultarFuturas: true, items: NOTICIAS() }, { menu: 'Noticias' }),
        nuevoComp('boton', { texto: 'Ver todas las noticias', enlace: '#/noticias' }),
        nuevoComp('testimonios', { etiqueta: '— Prensa', titulo: 'Lo que\n*dicen*', columnas: '2', items: [{ texto: 'Una voz que se queda contigo cuando acaba la canción.', autor: 'Revista de música', cargo: 'Crítica del álbum' }, { texto: 'El directo más honesto del año: sin artificio y con una banda impecable.', autor: 'Diario cultural', cargo: 'Gira 2026' }] }, { fondo: 'arena', menu: 'Prensa' }),
        nuevoComp('enlaces', { etiqueta: '— Explora', titulo: 'Todo sobre\n*Luna*', estilo: 'mosaico', columnas: '4', ratio: 'r43', items: [
          { imagen: '', titulo: 'Música', descripcion: '', enlace: '#/musica' }, { imagen: '', titulo: 'Gira', descripcion: '', enlace: '#/gira' }, { imagen: '', titulo: 'Galería', descripcion: '', enlace: '#/galeria' }, { imagen: '', titulo: 'Biografía', descripcion: '', enlace: '#/biografia' }] }),
        nuevoComp('enlaces', { etiqueta: '— Disponible en', titulo: 'Dónde\n*escucharme*', estilo: 'tarjeta', columnas: '3', ratio: 'r169', items: [
          { imagen: '', titulo: 'Spotify', descripcion: 'Álbumes, sencillos y listas.', enlace: 'https://open.spotify.com/' }, { imagen: '', titulo: 'Apple Music', descripcion: 'Con sonido espacial.', enlace: 'https://music.apple.com/' }, { imagen: '', titulo: 'YouTube', descripcion: 'Videoclips y directos.', enlace: 'https://www.youtube.com/' }] }, { menu: 'Escucha' }),
        nuevoComp('boton', { texto: 'Contratación y prensa', enlace: '#/contacto' })
      ];
      const mus = [cab('Música', 'Álbumes, sencillos y videoclips.'),
        nuevoComp('musica', { etiqueta: '', titulo: 'Para escuchar ahora', columnas: '2', items: [{ titulo: 'Raíces de agua (álbum)', url: '' }, { titulo: 'Sencillo', url: '' }, { titulo: 'Videoclip oficial', url: '' }, { titulo: 'Sesión en directo', url: '' }] }),
        nuevoComp('enlaces', { etiqueta: '— Álbumes', titulo: 'Discografía\n*completa*', columnas: '4', ratio: 'r11', items: [
          { imagen: '', titulo: 'Raíces de agua', descripcion: 'Álbum · 2026', enlace: '' }, { imagen: '', titulo: 'Luz de noviembre', descripcion: 'Álbum · 2024', enlace: '' }, { imagen: '', titulo: 'Primeras canciones', descripcion: 'Álbum · 2022', enlace: '' }, { imagen: '', titulo: 'Sencillos', descripcion: '2020 – 2026', enlace: '' }] }, { fondo: 'arena' }),
        nuevoComp('carrusel', { formato: 'r169', items: [{ imagen: '', pie: 'Grabación del álbum' }, { imagen: '', pie: 'Ensayo' }, { imagen: '', pie: 'Sesión de fotos' }] }, { fondo: 'transparente' })];
      const gira = [cab('Gira', 'Todas las fechas y entradas.'),
        nuevoComp('agenda', { etiqueta: '', titulo: 'Calendario', pasados: 'mostrar' }, { fondo: 'tinta', bgfx: 'aurora', py: '3' }),
        nuevoComp('faq', { etiqueta: '— Entradas', titulo: 'Preguntas\n*frecuentes*', items: [{ pregunta: '¿Dónde compro las entradas?', respuesta: 'En el botón «Entradas» de cada fecha: te lleva a la venta oficial.' }, { pregunta: '¿Hay descuentos para grupos?', respuesta: 'Escríbenos desde la página de contacto y te contestamos enseguida.' }, { pregunta: '¿Los conciertos son accesibles?', respuesta: 'Todas las salas de la gira tienen acceso para sillas de ruedas. Si necesitas asistencia, avísanos con antelación.' }] }),
        nuevoComp('boton', { texto: 'Avísame de nuevas fechas', enlace: 'mailto:management@tudominio.com' })];
      const bio = [cab('Biografía', 'Quién es y cómo suena.'),
        nuevoComp('sobre_mi', { etiqueta: '— Biografía', titulo: 'Canciones para\n*quedarse*', texto: 'Escribe sobre lo cotidiano con una voz cálida y una guitarra. Su primer disco llegó tras años de salas pequeñas y festivales.\n\nHoy comparte escenario con una banda de cuatro músicos y prepara su tercer álbum.', stats: [{ numero: '3', etiqueta: 'Álbumes' }, { numero: '120', etiqueta: 'Conciertos' }] }),
        nuevoComp('proceso', { etiqueta: '— Trayectoria', titulo: 'Un camino\n*en cuatro actos*', columnas: '4', items: [{ titulo: '2018', descripcion: 'Primeras canciones y noches de micro abierto.' }, { titulo: '2022', descripcion: 'Llega el primer disco y la primera gira por salas.' }, { titulo: '2024', descripcion: 'Segundo álbum y festivales de verano.' }, { titulo: '2026', descripcion: '«Raíces de agua» y una gira de veinte ciudades.' }] }),
        nuevoComp('proceso', { etiqueta: '— Reconocimientos', titulo: 'Premios', columnas: '4', items: [{ titulo: '2023', descripcion: 'Mejor artista revelación' }, { titulo: '2024', descripcion: 'Premio del público, Festival de verano' }, { titulo: '2025', descripcion: 'Nominada a mejor álbum de cantautor' }, { titulo: '2026', descripcion: 'Canción del año, Radio nacional' }] }, { fondo: 'arena' }),
        nuevoComp('texto_imagen', { lado: 'i', formato: 'r43', etiqueta: '— Dónde está', titulo: 'Ahora trabaja\n*en Lisboa*', texto: 'Graba su cuarto álbum en un estudio de Lisboa. Después retomará la gira por España.' }),
        nuevoComp('mapa', { titulo: 'Estudio de grabación', direccion: 'Lisboa, Portugal', alto: 380 })];
      const fotos = (g, n) => Array.from({ length: n }, () => ({ imagen: '', pie: '', grupo: g }));
      const gal = [cab('Galería', 'Conciertos, estudio y backstage, por álbum y por gira.'),
        nuevoComp('galeria', { etiqueta: '— Fotos', titulo: 'Elige un\n*álbum*', columnas: '4', agrupar: 'filtros', items: [...fotos('Gira 2026', 4), ...fotos('Raíces de agua · estudio', 4), ...fotos('Backstage', 4), ...fotos('Festivales', 4)] }),
        nuevoComp('video', { titulo: 'Videoclip oficial', url: '', formato: 'r169' })];
      const noti = [cab('Noticias', 'Novedades, lanzamientos y fechas.'),
        nuevoComp('blog', { etiqueta: '', titulo: 'Todas las entradas', columnas: '3', cuantas: '0', ocultarFuturas: true, items: NOTICIAS() })];
      const pre = [cab('Prensa', 'Dossier, fotos y material para medios y programadores.'),
        nuevoComp('enlaces', { etiqueta: '— Press kit', titulo: 'Material\n*descargable*', columnas: '3', ratio: 'r43', items: [
          { imagen: '', titulo: 'Dossier de prensa (PDF)', descripcion: 'Elige el archivo en tu equipo o enlaza el que subas a internet.', enlace: '' }, { imagen: '', titulo: 'Fotos en alta resolución', descripcion: 'Carpeta con las fotos oficiales.', enlace: '' }, { imagen: '', titulo: 'Rider técnico', descripcion: 'Necesidades de sonido y escenario.', enlace: '' }] }),
        nuevoComp('logos', { titulo: 'Han hablado de ella', items: ['Revista de música', 'Diario cultural', 'Radio nacional', 'Festival de verano'].map(n => ({ imagen: '', nombre: n, enlace: '' })) }),
        nuevoComp('testimonios', { etiqueta: '', titulo: 'Reseñas', columnas: '2', items: [{ texto: 'Una voz que se queda contigo cuando acaba la canción.', autor: 'Revista de música', cargo: '' }, { texto: 'El directo más honesto del año.', autor: 'Diario cultural', cargo: '' }] }, { fondo: 'arena' })];
      const ct = [cab('Contacto', 'Contratación, prensa y colaboraciones.'), nuevoComp('formulario', { etiqueta: '— Escríbenos', titulo: 'Cuéntanos\n*tu propuesta*', destino: 'management@tudominio.com', asunto: 'Contacto desde la web de Luna Vega', motivos: [{ texto: 'Contratación de conciertos' }, { texto: 'Prensa y entrevistas' }, { texto: 'Colaboraciones' }, { texto: 'Otro' }] }, { fondo: 'arena' }), nuevoComp('contacto', { etiqueta: '— Hablemos', titulo: 'Contratación\n*y prensa*', email: 'management@tudominio.com', redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/' }, { nombre: 'YouTube', url: 'https://www.youtube.com/' }, { nombre: 'Spotify', url: 'https://open.spotify.com/' }] }),
        nuevoComp('mapa', { titulo: 'Dónde está trabajando ahora', direccion: 'Lisboa, Portugal', alto: 360 }),
        nuevoComp('enlaces', { etiqueta: '', titulo: 'Más información', estilo: 'lista', items: [{ imagen: '', titulo: 'Ver las próximas fechas', descripcion: 'Calendario de la gira.', enlace: '#/gira' }, { imagen: '', titulo: 'Descargar el material de prensa', descripcion: 'Dossier, fotos y rider técnico.', enlace: '#/prensa' }] })];
      return normalizar({ sitio: { nombre: 'Luna Vega', titulo: 'Cantautora', pie: 'Gestión: management@tudominio.com', nombreInicio: 'Inicio', paleta: 'ciruela', fuente: 'fraunces', fuenteTxt: 'jost', cortina: true, progreso: true, modoOscuro: 'boton', schema: 'MusicGroup', descripcion: 'Luna Vega, cantautora: escucha «Raíces de agua», su nuevo álbum, y consulta las fechas de la gira 2027, su biografía y cómo contratarla.' }, componentes: home,
        paginas: [{ id: uid(), nombre: 'Música', slug: 'musica', descripcion: 'Escucha los álbumes, sencillos y videoclips de Luna Vega y consulta su discografía completa.', componentes: mus }, { id: uid(), nombre: 'Gira', slug: 'gira', descripcion: 'Calendario completo de la gira 2027 de Luna Vega: fechas, ciudades y entradas.', componentes: gira }, { id: uid(), nombre: 'Galería', slug: 'galeria', descripcion: 'Fotos de los conciertos, el estudio y el backstage de Luna Vega, organizadas por álbum y por gira.', componentes: gal }, { id: uid(), nombre: 'Biografía', slug: 'biografia', descripcion: 'Biografía de la cantautora Luna Vega: trayectoria, premios y dónde está trabajando ahora.', componentes: bio }, { id: uid(), nombre: 'Prensa', slug: 'prensa', descripcion: 'Dossier de prensa, fotos en alta resolución, rider técnico y reseñas de Luna Vega.', componentes: pre }, { id: uid(), nombre: 'Noticias', slug: 'noticias', descripcion: 'Últimas noticias de Luna Vega: lanzamientos, fechas de la gira y novedades del estudio.', componentes: noti }, { id: uid(), nombre: 'Contacto', slug: 'contacto', descripcion: 'Contacta con el equipo de Luna Vega para contratación de conciertos, prensa y colaboraciones.', componentes: ct }] });
    }
  },
  estudio: {
    n: 'Estudio de varias páginas', d: 'Inicio, Proyectos, Estudio y Contacto con menú entre páginas',
    make() {
      const cab = (t, sub) => nuevoComp('hero_imagen', { titulo: t, subtitulo: sub, botonTexto: '', altura: 'media', oscurecer: 50 });
      const home = [nuevoComp('hero_slides'), nuevoComp('texto_imagen', { etiqueta: '— Estudio', botonTexto: 'Ver todos los proyectos', botonEnlace: '#/proyectos' }), nuevoComp('estadisticas'), nuevoComp('cita'), nuevoComp('boton', { texto: 'Hablemos de tu proyecto', enlace: '#/contacto' })];
      const pr = [cab('Obra\n*seleccionada*', 'Una muestra de lo que hemos construido.'), nuevoComp('proyectos', { etiqueta: '', titulo: 'Todos los *proyectos*' })];
      const es = [cab('El *estudio*', 'Personas, método y una manera de mirar el lugar.'), nuevoComp('sobre_mi', {}, { menu: 'Equipo' }), nuevoComp('servicios', {}, { menu: 'Servicios' })];
      const ct = [cab('Escríbenos', 'Te respondemos en menos de dos días.'), nuevoComp('contacto'), nuevoComp('formulario', { destino: 'hola@tuestudio.com', motivos: [{ texto: 'Proyecto nuevo' }, { texto: 'Reforma' }, { texto: 'Otro' }] }, { fondo: 'arena' }), nuevoComp('mapa')];
      return normalizar({ sitio: { nombre: 'Adriana Ferro', titulo: 'Arquitectura' }, componentes: home,
        paginas: [{ id: uid(), nombre: 'Proyectos', slug: 'proyectos', componentes: pr }, { id: uid(), nombre: 'Estudio', slug: 'estudio', componentes: es }, { id: uid(), nombre: 'Contacto', slug: 'contacto', componentes: ct }] });
    }
  },
  fotografo: {
    n: 'Fotógrafo / fotógrafa (skin Revista)', d: 'Portada de slides, series con filtros, sobre mí, packs, reseñas, preguntas y reserva',
    make() {
      const fotos = (g, n) => Array.from({ length: n }, () => ({ imagen: '', pie: '', grupo: g }));
      const c = [
        nuevoComp('hero_slides', { items: [{ titulo: 'Luz de tarde', subtitulo: 'Serie · Lisboa, 2026', imagen: '' }, { titulo: 'Retratos sin pose', subtitulo: 'Personas · 2025', imagen: '' }, { titulo: 'Sal y viento', subtitulo: 'Paisaje · Costa da Morte', imagen: '' }] }),
        nuevoComp('marquesina', { items: [{ texto: 'Retrato' }, { texto: 'Bodas' }, { texto: 'Editorial' }, { texto: 'Paisaje' }] }),
        nuevoComp('galeria', { etiqueta: '— Portafolio', titulo: 'Series\n*recientes*', columnas: '3', agrupar: 'filtros', items: [...fotos('Retrato', 3), ...fotos('Bodas', 3), ...fotos('Paisaje', 3), ...fotos('Editorial', 3)] }, { menu: 'Portafolio' }),
        nuevoComp('texto_imagen', { lado: 'i', formato: 'r34', etiqueta: '— Sobre mí', titulo: 'Mirar despacio,\n*disparar poco*', texto: 'Fotografío personas y lugares con luz natural y sin guion. Prefiero una sola imagen buena a cien correctas.\n\nTrabajo entre Madrid y Lisboa, para editoriales, marcas pequeñas y parejas que quieren recordar el día tal como fue.', botonTexto: 'Reservar fecha', botonEnlace: '#sec-contacto' }, { menu: 'Sobre mí' }),
        nuevoComp('servicios', { etiqueta: '— Servicios', titulo: 'Packs de\n*trabajo*', columnas: '3', items: [{ titulo: 'Retrato', descripcion: 'Sesión de 90 minutos en exterior o en tu casa. 20 imágenes editadas.' }, { titulo: 'Bodas y eventos', descripcion: 'Cobertura de día completo, galería privada y álbum opcional.' }, { titulo: 'Editorial y marca', descripcion: 'Imágenes para web, catálogo y redes con licencia de uso incluida.' }] }, { menu: 'Servicios', fondo: 'arena' }),
        nuevoComp('cita', { texto: 'Una fotografía es un secreto sobre un secreto: cuanto más te cuenta, menos sabes.', autor: 'Diane Arbus' }),
        nuevoComp('testimonios', { etiqueta: '— Clientes', titulo: 'Lo que\n*cuentan*', columnas: '2', items: [{ texto: 'Ni nos dimos cuenta de que estaba allí. Las fotos son nuestro día, sin posados.', autor: 'Marta y Pablo', cargo: 'Boda en Segovia' }, { texto: 'Entregó antes de plazo y con una dirección de arte impecable.', autor: 'Nombre Apellido', cargo: 'Directora, revista cultural' }] }),
        nuevoComp('faq', { etiqueta: '— Dudas', titulo: 'Preguntas\n*frecuentes*', items: [{ pregunta: '¿Cuándo recibo las fotos?', respuesta: 'Una selección en una semana y la galería completa en tres, en alta resolución.' }, { pregunta: '¿Viajas fuera de tu ciudad?', respuesta: 'Sí. Los desplazamientos se presupuestan aparte según la distancia.' }, { pregunta: '¿Puedo imprimir las fotos?', respuesta: 'Claro: incluyen licencia de uso personal y puedes pedir copias de museo.' }] }),
        nuevoComp('formulario', { etiqueta: '— Reservas', titulo: 'Cuéntame\n*qué tienes en mente*', destino: 'hola@tudominio.com', asunto: 'Contacto desde mi portafolio de fotografía', motivos: [{ texto: 'Retrato' }, { texto: 'Boda o evento' }, { texto: 'Editorial / marca' }, { texto: 'Otro' }] }, { menu: 'Contacto', fondo: 'arena' })
      ];
      const sitio = { nombre: 'Clara Montes', titulo: 'Fotografía' }; aplicarSkin(sitio, 'revista');
      return normalizar({ sitio, componentes: c });
    }
  },
  disenador: {
    n: 'Diseñador / diseñadora gráfica (skin Terracota)', d: 'Portada con palabras rotativas, proyectos en mosaico, antes y después, método, marcas y contacto',
    make() {
      const c = [
        nuevoComp('hero_imagen', { titulo: 'Diseño que\n*se entiende*', subtitulo: 'Identidad, editorial y packaging para marcas con algo que decir.', botonTexto: 'Ver proyectos', botonEnlace: '#sec-trabajos', altura: 'alta', oscurecer: 45 }),
        nuevoComp('palabras_rotativas', { antes: 'Diseño', palabras: [{ texto: 'marcas' }, { texto: 'libros y revistas' }, { texto: 'envases' }, { texto: 'sistemas visuales' }], despues: 'con criterio y buen humor.' }),
        nuevoComp('proyectos', { etiqueta: '— Trabajos', titulo: 'Proyectos\n*seleccionados*', disposicion: 'mos', textoOverlay: 'Ver caso', items: [
          { titulo: 'Panadería Ceres', categoria: 'Identidad y packaging', anio: '2026', imagen: '', imagenes: [], enlace: '' },
          { titulo: 'Revista Faro', categoria: 'Diseño editorial', anio: '2025', imagen: '', imagenes: [], enlace: '' },
          { titulo: 'Festival Ámbar', categoria: 'Cartelería', anio: '2025', imagen: '', imagenes: [], enlace: '' },
          { titulo: 'Aceites Valle', categoria: 'Packaging', anio: '2024', imagen: '', imagenes: [], enlace: '' },
          { titulo: 'Casa Norte', categoria: 'Web y marca', anio: '2024', imagen: '', imagenes: [], enlace: '' }] }, { menu: 'Trabajos' }),
        nuevoComp('antes_despues', { etAntes: 'Antes', etDespues: 'Después' }, { fondo: 'arena' }),
        nuevoComp('proceso', { etiqueta: '— Método', titulo: 'Cómo\n*trabajo*', columnas: '4', items: [{ titulo: 'Escuchar', descripcion: 'Entrevista, referencias y qué debe conseguir la marca.' }, { titulo: 'Explorar', descripcion: 'Tres caminos distintos sobre la mesa, sin pulir de más.' }, { titulo: 'Afinar', descripcion: 'Un solo camino, trabajado hasta el último detalle.' }, { titulo: 'Entregar', descripcion: 'Archivos listos, manual de uso y plantillas editables.' }] }, { menu: 'Método' }),
        nuevoComp('logos', { titulo: 'Han confiado en mí', items: ['Panadería Ceres', 'Revista Faro', 'Festival Ámbar', 'Aceites Valle', 'Casa Norte'].map(n => ({ imagen: '', nombre: n, enlace: '' })) }),
        nuevoComp('testimonios', { etiqueta: '— Clientes', titulo: 'Lo que\n*dicen*', columnas: '2', items: [{ texto: 'Entendió la marca mejor que nosotros mismos.', autor: 'Nombre Apellido', cargo: 'Fundadora, Panadería Ceres' }, { texto: 'Rápida, clara y con un ojo editorial buenísimo.', autor: 'Nombre Apellido', cargo: 'Directora, Revista Faro' }] }),
        nuevoComp('contacto', { etiqueta: '— Contacto', titulo: '¿Hacemos algo\n*bonito juntos?*', email: 'hola@tudominio.com', redes: [{ nombre: 'Instagram', url: 'https://www.instagram.com/' }, { nombre: 'Behance', url: 'https://www.behance.net/' }] }, { menu: 'Contacto', fondo: 'tinta' })
      ];
      const sitio = { nombre: 'Lola Bernal', titulo: 'Diseño gráfico' }; aplicarSkin(sitio, 'terracota');
      return normalizar({ sitio, componentes: c });
    }
  },
  consultor: {
    n: 'Consultoría / despacho profesional (skin Lujo oscuro)', d: 'Portada, cifras, servicios, método, reseñas, preguntas y formulario de consulta, en oscuro',
    make() {
      const c = [
        nuevoComp('hero_imagen', { titulo: 'Decisiones\n*con criterio*', subtitulo: 'Asesoría estratégica y legal para empresas familiares y proyectos en crecimiento.', botonTexto: 'Solicitar una consulta', botonEnlace: '#sec-consulta', altura: 'alta', oscurecer: 55 }),
        nuevoComp('estadisticas', { items: [{ numero: '20+', etiqueta: 'años de experiencia' }, { numero: '350', etiqueta: 'clientes asesorados' }, { numero: '12', etiqueta: 'sectores' }, { numero: '98%', etiqueta: 'clientes que repiten' }] }),
        nuevoComp('servicios', { etiqueta: '— Áreas', titulo: 'En qué\n*podemos ayudarte*', columnas: '3', numerar: true, items: [{ titulo: 'Estrategia', descripcion: 'Plan de negocio, financiación y entrada en nuevos mercados.' }, { titulo: 'Asesoría legal', descripcion: 'Sociedades, contratos, protocolo familiar y sucesión.' }, { titulo: 'Fiscalidad', descripcion: 'Planificación y acompañamiento ante la Administración.' }] }, { menu: 'Áreas' }),
        nuevoComp('sobre_mi', { etiqueta: '— El despacho', titulo: 'Un equipo pequeño,\n*atención directa*', texto: 'Trabajamos con pocos clientes a la vez para poder responder siempre el mismo día. Cada encargo lo lleva un socio, de principio a fin.\n\nCreemos en el consejo claro, por escrito y sin tecnicismos innecesarios.', stats: [{ numero: '20+', etiqueta: 'Años' }, { numero: '350', etiqueta: 'Clientes' }] }, { menu: 'Despacho' }),
        nuevoComp('proceso', { etiqueta: '— Método', titulo: 'Cómo\n*trabajamos*', columnas: '4', items: [{ titulo: 'Escuchar', descripcion: 'Primera reunión sin coste para entender el caso.' }, { titulo: 'Diagnosticar', descripcion: 'Informe breve con riesgos y alternativas.' }, { titulo: 'Actuar', descripcion: 'Plan de acción con plazos y honorarios cerrados.' }, { titulo: 'Acompañar', descripcion: 'Seguimiento posterior y revisión periódica.' }] }, { menu: 'Método' }),
        nuevoComp('testimonios', { etiqueta: '— Clientes', titulo: 'Confianza\n*demostrada*', columnas: '2', items: [{ texto: 'Nos ordenaron la sucesión de la empresa familiar sin una sola discusión.', autor: 'Nombre Apellido', cargo: 'Gerente, empresa familiar' }, { texto: 'Claridad, rapidez y honorarios sin sorpresas.', autor: 'Nombre Apellido', cargo: 'Fundador, startup' }] }),
        nuevoComp('faq', { etiqueta: '— Dudas', titulo: 'Preguntas\n*frecuentes*', items: [{ pregunta: '¿La primera reunión tiene coste?', respuesta: 'No. Dedicamos 30 minutos a escuchar tu caso y decirte con franqueza si podemos ayudarte.' }, { pregunta: '¿Cómo son los honorarios?', respuesta: 'Cerrados y por escrito antes de empezar, salvo que pactemos una igualada mensual.' }, { pregunta: '¿Atendéis en remoto?', respuesta: 'Sí, por videollamada, y presencialmente en nuestras oficinas.' }] }),
        nuevoComp('formulario', { etiqueta: '— Consulta', titulo: 'Solicita una\n*primera reunión*', destino: 'contacto@tudominio.com', asunto: 'Solicitud de consulta desde la web', motivos: [{ texto: 'Estrategia' }, { texto: 'Asesoría legal' }, { texto: 'Fiscalidad' }, { texto: 'Otro' }] }, { menu: 'Consulta', ancla: 'consulta' }),
        nuevoComp('mapa', { titulo: 'Nuestras oficinas', direccion: 'Madrid, España', alto: 340 })
      ];
      const sitio = { nombre: 'Salvatierra & Asociados', titulo: 'Consultoría' }; aplicarSkin(sitio, 'lujo');
      return normalizar({ sitio, componentes: c });
    }
  },
  capilar: {
    n: 'Diario y perfil capilar', d: 'Perfil del cabello, línea de tiempo de avances, antes/después, diario, peinados y rutina de cuidados (5 páginas)',
    make() {
      const cab = (t, sub) => nuevoComp('hero_imagen', { titulo: t, subtitulo: sub, botonTexto: '', altura: 'media', oscurecer: 50 });
      const fotos = (g, pies) => pies.map(pie => ({ imagen: '', pie, grupo: g }));
      /* ── INICIO ── */
      const home = [
        nuevoComp('hero_imagen', { titulo: 'Mi cabello,\n*paso a paso*', subtitulo: 'Diario de tratamiento, peinados y evolución. Todo lo que hago, lo que funciona y cómo cambia mes a mes.', botonTexto: 'Ver mi evolución', botonEnlace: '#/evolucion', altura: 'alta', oscurecer: 45 }),
        nuevoComp('marquesina', { items: [{ texto: 'Hidratación' }, { texto: 'Nutrición' }, { texto: 'Reparación' }, { texto: 'Protección' }, { texto: 'Crecimiento' }, { texto: 'Peinados' }] }),
        nuevoComp('estadisticas', { items: [{ numero: '9', etiqueta: 'Meses de seguimiento' }, { numero: '11', etiqueta: 'Centímetros de largo ganados' }, { numero: '70%', etiqueta: 'Menos puntas abiertas' }, { numero: '3', etiqueta: 'Lavados por semana' }], columnas: '4' }),
        nuevoComp('servicios', { etiqueta: '— Ficha', titulo: 'Mi perfil\n*capilar*', columnas: '3', numerar: false, items: [
          { titulo: 'Tipo de cabello', descripcion: 'Ondulado 2B, grosor medio y densidad alta. Cambia estos datos por los tuyos.' },
          { titulo: 'Porosidad', descripcion: 'Media-alta: absorbe rápido y se reseca rápido. Prueba del vaso hecha en marzo.' },
          { titulo: 'Cuero cabelludo', descripcion: 'Mixto: la raíz se engrasa en 48 horas y los largos están secos.' },
          { titulo: 'Historial químico', descripcion: 'Mechas hace dos años. Sin alisados. Última decoloración: anótala aquí.' },
          { titulo: 'Sensibilidades', descripcion: 'Evito perfumes fuertes y sulfatos agresivos. Anota alergias y reacciones.' },
          { titulo: 'Objetivo', descripcion: 'Recuperar brillo y elasticidad y llegar a media espalda cortando lo mínimo.' }] }, { fondo: 'arena' }),
        nuevoComp('texto_imagen', { lado: 'd', formato: 'r34', etiqueta: '— Punto de partida', titulo: 'Por qué empecé\neste *diario*', texto: 'Cuéntalo con tus palabras: cómo estaba tu cabello, qué te molestaba (sequedad, caída, frizz, puntas abiertas, falta de crecimiento) y qué esperas conseguir.\n\nAnotarlo todo, con fotos y fechas, es lo que permite saber de verdad qué productos y hábitos funcionan y cuáles no.', botonTexto: 'Ver la línea de tiempo', botonEnlace: '#/evolucion' }),
        nuevoComp('antes_despues', { etAntes: 'Mes 0', etDespues: 'Mes 9', formato: 'r43' }),
        nuevoComp('blog', { etiqueta: '— Diario', titulo: 'Últimas\n*notas*', columnas: '3', cuantas: '3', items: [
          { titulo: 'Primera mascarilla de proteínas', fecha: '2026-11-18', categoria: 'Reparación', imagen: '', resumen: 'Notas sobre cómo respondió el cabello a la primera sesión de proteínas.', texto: 'Producto usado, tiempo de pose y resultado al secar.\n\nSensación: más cuerpo y menos elasticidad excesiva. Repetir en cuatro semanas, no antes.' },
          { titulo: 'Corte de puntas: 1 cm', fecha: '2026-10-05', categoria: 'Corte', imagen: '', resumen: 'Solo lo imprescindible, para conservar el largo ganado.', texto: 'Cuánto se cortó, quién lo hizo y cómo estaban las puntas antes del corte.' },
          { titulo: 'Semana sin calor', fecha: '2026-09-12', categoria: 'Peinados', imagen: '', resumen: 'Siete días sin plancha ni secador.', texto: 'Qué peinados usé, cuánto tiempo me llevó cada uno y qué diferencia noté en el frizz.' }] }),
        nuevoComp('boton', { texto: 'Ver todo el diario', enlace: '#/evolucion' })
      ];
      /* ── EVOLUCIÓN ── */
      const evo = [
        cab('Evolución\n*mes a mes*', 'Fotos, medidas y notas de cada etapa del tratamiento.'),
        nuevoComp('linea_tiempo', { etiqueta: '— Línea de tiempo', titulo: 'Del punto de partida\n*al objetivo*', alin: 'c', estilo: 'alterna', items: [
          { etapa: 'Semana 0', titulo: 'Punto de partida', descripcion: 'Cabello seco y quebradizo, puntas abiertas y un largo estancado. Primeras fotos y medidas.', imagen: '', medida: '0 cm', estado: 'hecho' },
          { etapa: 'Mes 1', titulo: 'Limpieza y reinicio', descripcion: 'Champú suave, adiós a la plancha diaria y primera hidratación semanal. Se acabaron los nudos al peinar.', imagen: '', medida: '+1 cm', estado: 'hecho' },
          { etapa: 'Mes 2', titulo: 'Corte de puntas', descripcion: 'Se eliminan 2 cm de puntas dañadas para frenar la rotura y dejar una base sana.', imagen: '', medida: '-2 cm', estado: 'hecho' },
          { etapa: 'Mes 3', titulo: 'Fase de nutrición', descripcion: 'Aceites en los largos antes del lavado y mascarilla nutritiva cada dos semanas. Más suavidad y menos frizz.', imagen: '', medida: '+3 cm', estado: 'hecho' },
          { etapa: 'Mes 5', titulo: 'Equilibrio proteínas e hidratación', descripcion: 'Se alternan reparación y humectación. El cabello gana cuerpo y deja de estirarse de más.', imagen: '', medida: '+5 cm', estado: 'hecho' },
          { etapa: 'Mes 9', titulo: 'Rutina estable', descripcion: 'Brillo visible, menos caída al peinar y peinados protectores para dormir y para el día a día.', imagen: '', medida: '+11 cm', estado: 'curso' },
          { etapa: 'Mes 12', titulo: 'Objetivo: media espalda', descripcion: 'Meta del año: largo marcado, puntas sanas y la rutina simplificada al mínimo que funcione.', imagen: '', medida: '', estado: 'proximo' }] }),
        nuevoComp('antes_despues', { etAntes: 'Antes', etDespues: 'Después', formato: 'r43' }, { fondo: 'arena' }),
        nuevoComp('galeria', { etiqueta: '— Fotos de seguimiento', titulo: 'Siempre desde\n*el mismo ángulo*', columnas: '4', formato: 'r34', agrupar: 'filtros', items: [...fotos('Frente', ['Mes 0', 'Mes 3', 'Mes 6', 'Mes 9']), ...fotos('Espalda', ['Mes 0', 'Mes 3', 'Mes 6', 'Mes 9']), ...fotos('Puntas', ['Mes 0', 'Mes 3', 'Mes 6', 'Mes 9'])] }),
        nuevoComp('blog', { etiqueta: '— Diario', titulo: 'Todas las\n*notas*', columnas: '3', cuantas: '0', items: [
          { titulo: 'Primera mascarilla de proteínas', fecha: '2026-11-18', categoria: 'Reparación', imagen: '', resumen: 'Notas sobre cómo respondió el cabello a la primera sesión de proteínas.', texto: 'Producto usado, tiempo de pose y resultado al secar.\n\nSensación: más cuerpo y menos elasticidad excesiva. Repetir en cuatro semanas, no antes.' },
          { titulo: 'Corte de puntas: 1 cm', fecha: '2026-10-05', categoria: 'Corte', imagen: '', resumen: 'Solo lo imprescindible, para conservar el largo ganado.', texto: 'Cuánto se cortó, quién lo hizo y cómo estaban las puntas antes del corte.' },
          { titulo: 'Semana sin calor', fecha: '2026-09-12', categoria: 'Peinados', imagen: '', resumen: 'Siete días sin plancha ni secador.', texto: 'Qué peinados usé, cuánto tiempo me llevó cada uno y qué diferencia noté en el frizz.' },
          { titulo: 'Cambio de champú', fecha: '2026-07-20', categoria: 'Productos', imagen: '', resumen: 'Paso a un champú más suave para el cuero cabelludo mixto.', texto: 'Por qué lo cambié, cómo reaccionó el cuero cabelludo las dos primeras semanas y si lo repetiría.' },
          { titulo: 'Aceite de pre-lavado', fecha: '2026-05-08', categoria: 'Hidratación', imagen: '', resumen: 'Treinta minutos antes de lavar, solo en los largos.', texto: 'Cantidad, tiempo de pose y cómo se nota después del lavado.' },
          { titulo: 'Fotos y medidas del mes 1', fecha: '2026-04-14', categoria: 'Seguimiento', imagen: '', resumen: 'Primera comparación con el punto de partida.', texto: 'Largo medido desde la nuca hasta la punta, estado de las puntas y primeras sensaciones.' }] })
      ];
      /* ── PEINADOS ── */
      const pei = [
        cab('Peinados\n*que cuidan*', 'Mi archivo de looks: tiempo, dificultad y cuánto estrés dan al cabello.'),
        nuevoComp('galeria', { etiqueta: '— Archivo', titulo: 'Mis *peinados*', columnas: '3', formato: 'r34', agrupar: 'filtros', items: [
          ...fotos('Diario', ['Coleta baja con coletero de tela', 'Media coleta con ondas', 'Trenza lateral suelta']),
          ...fotos('Protectores', ['Trenza boxeadora doble', 'Moño bajo flojo', 'Trenzas para dormir']),
          ...fotos('Eventos', ['Recogido con trenza', 'Ondas de gala', 'Semirrecogido con horquillas']),
          ...fotos('Sin calor', ['Ondas con rizadores de tela', 'Ondas con trenzas húmedas', 'Moño con rulos de espuma'])] }),
        nuevoComp('servicios', { etiqueta: '— Favoritos', titulo: 'Los que más\n*repito*', columnas: '3', numerar: false, items: [
          { titulo: 'Trenza boxeadora', descripcion: '20 minutos · dificultad media · estrés bajo. Ideal para dormir y para mantener los largos protegidos.' },
          { titulo: 'Moño bajo con coletero de tela', descripcion: '5 minutos · dificultad baja · estrés bajo. Sin gomas metálicas y sin tirar de la raíz.' },
          { titulo: 'Ondas sin calor', descripcion: '10 minutos y una noche de espera · dificultad baja · estrés nulo. Cabello húmedo al 80 %.' }] }, { fondo: 'arena' }),
        nuevoComp('proceso', { etiqueta: '— Paso a paso', titulo: 'Peinado\n*del mes*', columnas: '4', items: [
          { titulo: 'Preparar', descripcion: 'Cabello limpio, desenredado de puntas a raíz y con un poco de leave-in.' },
          { titulo: 'Dividir', descripcion: 'Secciones limpias con peine de púas anchas; sin tirones en la zona de las sienes.' },
          { titulo: 'Peinar', descripcion: 'Trenza o recogido con tensión media. Si duele, está demasiado apretado.' },
          { titulo: 'Fijar', descripcion: 'Coletero de tela o horquillas sin bordes. Evita los productos pegajosos.' }] }),
        nuevoComp('cita', { texto: 'Un buen peinado es el que dura todo el día sin tirar de la raíz.', autor: 'Regla de oro' })
      ];
      /* ── CUIDADOS ── */
      const cui = [
        cab('Cuidados y\n*tratamientos*', 'Rutina, calendario y productos que uso. Anota aquí lo que te funciona.'),
        nuevoComp('proceso', { etiqueta: '— Rutina de lavado', titulo: 'Mi lavado\n*en cuatro pasos*', columnas: '4', items: [
          { titulo: 'Pre-champú', descripcion: 'Aceite en los largos 30 minutos antes de mojar el cabello.' },
          { titulo: 'Limpieza', descripcion: 'Champú suave solo en el cuero cabelludo, con yemas y agua tibia.' },
          { titulo: 'Acondicionar', descripcion: 'Acondicionador o mascarilla en medios y puntas; desenredar con los dedos.' },
          { titulo: 'Sellar y proteger', descripcion: 'Leave-in con el cabello húmedo y secado con toalla de microfibra.' }] }),
        nuevoComp('servicios', { etiqueta: '— Calendario', titulo: 'Tratamientos y\n*frecuencia*', columnas: '3', numerar: false, items: [
          { titulo: 'Hidratación', descripcion: 'Cada semana. Mascarilla humectante 10-15 minutos.' },
          { titulo: 'Nutrición', descripcion: 'Cada dos semanas. Aceites o mascarilla con lípidos en largos y puntas.' },
          { titulo: 'Reparación con proteínas', descripcion: 'Cada 4-6 semanas, según cómo esté de elástico. Sin abusar.' },
          { titulo: 'Exfoliación del cuero cabelludo', descripcion: 'Cada dos semanas, con suavidad y sin uñas.' },
          { titulo: 'Corte de puntas', descripcion: 'Cada 10-12 semanas, solo lo necesario.' },
          { titulo: 'Revisión con profesional', descripcion: 'Una vez al año, o antes si notas caída intensa, picor o escamas persistentes.' }] }, { fondo: 'arena' }),
        nuevoComp('enlaces', { etiqueta: '— Mi cajón', titulo: 'Productos que\n*uso y repetiría*', estilo: 'lista', items: [
          { imagen: '', titulo: 'Champú suave sin sulfatos', descripcion: 'Dos veces por semana. Cuero cabelludo mixto. Lo repetiría.', enlace: '' },
          { imagen: '', titulo: 'Mascarilla humectante', descripcion: 'Una vez por semana. Deja el cabello suave sin apelmazar.', enlace: '' },
          { imagen: '', titulo: 'Leave-in ligero', descripcion: 'Cada lavado, solo en medios y puntas.', enlace: '' },
          { imagen: '', titulo: 'Protector térmico', descripcion: 'Solo cuando uso calor, que ahora es poco.', enlace: '' }] }),
        nuevoComp('faq', { etiqueta: '— Dudas', titulo: 'Preguntas\n*frecuentes*', items: [
          { pregunta: '¿Cada cuánto debo lavar el cabello?', respuesta: 'Depende del cuero cabelludo: con raíz grasa, cada dos o tres días; con cuero cabelludo seco, una o dos veces por semana. Lo importante es que no te pique ni te tire.' },
          { pregunta: '¿Cuánto crece el cabello al mes?', respuesta: 'Entre 1 y 1,5 cm de media. Si tu largo no avanza, suele ser porque las puntas se rompen, no porque no crezca.' },
          { pregunta: '¿Cómo sé si necesita hidratación o proteínas?', respuesta: 'Si se estira mucho y se siente blando, le faltan proteínas. Si está rígido, áspero o se rompe con facilidad, le falta hidratación.' },
          { pregunta: '¿Cuándo cortar las puntas?', respuesta: 'Cuando haya puntas abiertas o nudos constantes: cada 10-12 semanas suele bastar para mantener el largo.' },
          { pregunta: '¿Tengo que dejar el calor del todo?', respuesta: 'No, pero con protector térmico, temperatura media y no más de una vez por semana el daño es mucho menor.' },
          { pregunta: '¿Cuándo debo consultar a un profesional?', respuesta: 'Si hay caída intensa o repentina, picor o escamas persistentes, zonas sin cabello o dolor. Este diario es personal y no sustituye el consejo de un dermatólogo o tricólogo.' }] })
      ];
      /* ── CONTACTO ── */
      const ct = [
        cab('Pide\n*cita*', 'Valoración, tratamientos y peinados. Respondo en uno o dos días.'),
        nuevoComp('formulario', { etiqueta: '— Reservas', titulo: 'Cuéntame\n*tu caso*', texto: 'Dime cómo está tu cabello y qué quieres conseguir.', destino: 'hola@tudominio.com', asunto: 'Consulta desde mi diario capilar', motivos: [{ texto: 'Primera valoración' }, { texto: 'Tratamiento' }, { texto: 'Corte' }, { texto: 'Peinado para evento' }, { texto: 'Seguimiento' }] }, { fondo: 'arena' }),
        nuevoComp('contacto', { etiqueta: '— Contacto', titulo: 'Escríbeme\n*o pasa a verme*', botonTexto: 'Escribir un email' }),
        nuevoComp('mapa')
      ];
      const sitio = { nombre: 'Diario capilar', titulo: 'Cabello · tratamiento y peinados', pie: 'Diario personal: no sustituye el consejo de un profesional de la salud capilar.', nombreInicio: 'Inicio', descripcion: 'Perfil del cabello, evolución mes a mes, peinados que cuidan y rutina de tratamientos.' };
      aplicarSkin(sitio, 'terracota');
      return normalizar({ sitio, componentes: home,
        paginas: [{ id: uid(), nombre: 'Evolución', slug: 'evolucion', descripcion: 'Línea de tiempo, fotos de seguimiento y diario de la evolución del cabello.', componentes: evo }, { id: uid(), nombre: 'Peinados', slug: 'peinados', descripcion: 'Archivo de peinados diarios, protectores, de evento y sin calor.', componentes: pei }, { id: uid(), nombre: 'Cuidados', slug: 'cuidados', descripcion: 'Rutina de lavado, calendario de tratamientos, productos y preguntas frecuentes.', componentes: cui }, { id: uid(), nombre: 'Contacto', slug: 'contacto', componentes: ct }] });
    }
  },
  peluqueria: {
    n: 'Peluquería y estilismo (negocio de peinados)', d: 'Para promocionarte: servicios y tarifas, trabajos, transformaciones por etapas, consejos, reseñas y reserva de cita (6 páginas)',
    make() {
      const cab = (t, sub) => nuevoComp('hero_imagen', { titulo: t, subtitulo: sub, botonTexto: '', altura: 'media', oscurecer: 50 });
      const fotos = (g, pies) => pies.map(pie => ({ imagen: '', pie, grupo: g }));
      const reservar = (txt) => nuevoComp('boton', { texto: txt || 'Reservar mi cita', enlace: '#/contacto' });
      const consejos = [
        { titulo: 'Cada cuánto cortar las puntas', fecha: '2026-11-18', categoria: 'Cortes', imagen: '', resumen: 'Cada 8-12 semanas suele bastar para mantener el largo y la salud del cabello.', texto: 'Explica aquí tu criterio profesional: cuándo notar puntas abiertas, cuánto cortar y cómo conservar el largo.\n\nAñade una llamada a la acción: «Si quieres que te lo revise, reserva tu cita».' },
        { titulo: 'Peinados de novia: cuándo hacer la prueba', fecha: '2026-10-05', categoria: 'Novias', imagen: '', resumen: 'La prueba ideal es de 4 a 8 semanas antes de la boda.', texto: 'Qué traer a la prueba (foto del vestido, velo, tocado), cuánto dura y cómo se organiza el día de la boda.' },
        { titulo: 'Cómo mantener el color más tiempo', fecha: '2026-09-12', categoria: 'Color', imagen: '', resumen: 'Cinco hábitos que alargan el brillo de un color recién hecho.', texto: 'Champú adecuado, agua tibia, protección solar y mascarillas de mantenimiento. Menciona los productos que vendes o recomiendas.' },
        { titulo: 'Protege tu cabello del calor', fecha: '2026-07-20', categoria: 'Cuidado', imagen: '', resumen: 'Plancha, secador y tenacillas: cómo usarlos sin castigar la fibra.', texto: 'Temperatura recomendada, protector térmico y cuántas veces por semana es razonable.' },
        { titulo: 'Hidratación o proteínas: qué necesita tu cabello', fecha: '2026-05-08', categoria: 'Tratamientos', imagen: '', resumen: 'Una prueba sencilla para saber qué le falta a tu melena.', texto: 'Describe las señales de un cabello que pide hidratación y de uno que pide reparación con proteínas.' },
        { titulo: 'Qué traer a tu primera cita', fecha: '2026-04-14', categoria: 'Reservas', imagen: '', resumen: 'Fotos de referencia, historial de color y ganas de cambiar.', texto: 'Cómo preparas el diagnóstico, cuánto dura la primera visita y qué incluye.' }
      ];
      /* ── INICIO ── */
      const home = [
        nuevoComp('hero_imagen', { titulo: 'Peinados que\n*te hacen brillar*', subtitulo: 'Corte, color, tratamientos y peinados de evento en tu ciudad. Reserva tu cita y sal con el pelo que imaginabas.', botonTexto: 'Reservar mi cita', botonEnlace: '#/contacto', altura: 'alta', oscurecer: 45 }),
        nuevoComp('marquesina', { items: [{ texto: 'Corte' }, { texto: 'Color' }, { texto: 'Balayage' }, { texto: 'Tratamientos' }, { texto: 'Novias' }, { texto: 'Recogidos' }, { texto: 'Alisados' }] }),
        nuevoComp('estadisticas', { items: [{ numero: '12', etiqueta: 'Años de experiencia' }, { numero: '3000', etiqueta: 'Clientes atendidas' }, { numero: '4,9', etiqueta: 'Valoración media' }, { numero: '100%', etiqueta: 'Productos profesionales' }], columnas: '4' }),
        nuevoComp('servicios', { etiqueta: '— Servicios', titulo: 'Lo que\n*hago por tu pelo*', columnas: '3', numerar: false, items: [
          { titulo: 'Corte y estilo', descripcion: 'Un corte pensado para tu rostro, tu textura y tu día a día, fácil de peinar en casa.' },
          { titulo: 'Color y mechas', descripcion: 'Color de raíz, tonos fríos o cálidos, balayage y mechas con productos que cuidan la fibra.' },
          { titulo: 'Tratamientos', descripcion: 'Hidratación, nutrición, keratina y reparación para recuperar brillo y suavidad.' },
          { titulo: 'Peinados de evento', descripcion: 'Recogidos, ondas y semirrecogidos para bodas, graduaciones y celebraciones.' },
          { titulo: 'Novias', descripcion: 'Prueba previa y peinado del gran día, a domicilio o en el salón.' },
          { titulo: 'Alisados y rizos', descripcion: 'Alisados progresivos, permanentes y definición de rizos con acabado natural.' }] }, { fondo: 'arena' }),
        nuevoComp('texto_imagen', { lado: 'i', formato: 'r34', etiqueta: '— Sobre mí', titulo: 'Hola, soy\n*Lucía*', texto: 'Llevo más de una década peinando, cortando y cuidando el cabello de personas como tú. Creo en los cambios que se notan sin que se note el esfuerzo: un pelo sano, fácil de llevar y que te haga sentir tú.\n\nCuéntale aquí a tus clientes cómo trabajas, qué te diferencia, tu formación y por qué confiar en ti.', botonTexto: 'Reservar cita', botonEnlace: '#/contacto' }),
        nuevoComp('titulo', { etiqueta: '— Transformaciones', titulo: 'El antes y el\n*después*', subtitulo: 'Desliza para ver el cambio. Sustituye las imágenes por tus mejores trabajos.', alin: 'c' }),
        nuevoComp('antes_despues', { etAntes: 'Antes', etDespues: 'Después', formato: 'r43' }),
        nuevoComp('galeria', { etiqueta: '— Últimos trabajos', titulo: 'Mi\n*portafolio*', columnas: '3', formato: 'r34', agrupar: 'no', items: fotos('', ['Balayage miel', 'Corte bob con flequillo', 'Recogido de novia', 'Ondas de gala', 'Rubio frío', 'Trenza con volumen']) }, { fondo: 'arena' }),
        nuevoComp('testimonios', { etiqueta: '— Clientas', titulo: 'Lo que\n*dicen de mí*', columnas: '3', items: [
          { texto: 'Llegué con el pelo destrozado y salí con una melena que no reconozco: sana, brillante y fácil de peinar.', autor: 'Nombre Apellido', cargo: 'Tratamiento y corte' },
          { texto: 'Me peinó el día de mi boda y todo el mundo me preguntó quién había sido. Impecable y muy tranquila.', autor: 'Nombre Apellido', cargo: 'Novia' },
          { texto: 'El mejor balayage que me han hecho: natural, sin amarillos y con cita de retoque incluida.', autor: 'Nombre Apellido', cargo: 'Color y mechas' }] }),
        reservar('Reservar mi cita')
      ];
      /* ── SERVICIOS ── */
      const ser = [
        cab('Servicios\n*y tarifas*', 'Precios orientativos: el importe final se confirma en el diagnóstico.'),
        nuevoComp('servicios', { etiqueta: '— Tarifas', titulo: 'Qué puedo\n*hacer por ti*', columnas: '3', numerar: false, items: [
          { titulo: 'Corte y peinado', descripcion: 'Desde 30 € · 60 min. Lavado, corte personalizado y secado.' },
          { titulo: 'Color de raíz', descripcion: 'Desde 45 € · 90 min. Cobertura de canas o retoque de crecimiento.' },
          { titulo: 'Mechas y balayage', descripcion: 'Desde 90 € · 3 h. Iluminación a medida, tono y mantenimiento incluido.' },
          { titulo: 'Tratamiento de reparación', descripcion: 'Desde 35 € · 45 min. Hidratación, nutrición o keratina según tu diagnóstico.' },
          { titulo: 'Peinado de evento', descripcion: 'Desde 40 € · 60 min. Recogidos, ondas y semirrecogidos para cualquier celebración.' },
          { titulo: 'Novias', descripcion: 'Desde 180 €. Prueba previa y peinado del día de la boda.' },
          { titulo: 'Alisados y permanentes', descripcion: 'Desde 120 € · 3 h. Resultado natural y cuidado de la fibra.' },
          { titulo: 'Corte infantil', descripcion: 'Desde 15 € · 30 min. Con paciencia y sin prisas.' },
          { titulo: 'Diagnóstico capilar', descripcion: 'Desde 20 €. Análisis de tu cuero cabelludo y plan de cuidados, descontable del servicio.' }] }),
        nuevoComp('proceso', { etiqueta: '— Tu visita', titulo: 'Cómo es\n*tu cita*', columnas: '4', items: [
          { titulo: 'Diagnóstico', descripcion: 'Hablamos de lo que quieres y miro el estado de tu cabello y tu cuero cabelludo.' },
          { titulo: 'Propuesta', descripcion: 'Te explico el plan, el tiempo y el precio antes de empezar. Sin sorpresas.' },
          { titulo: 'Servicio', descripcion: 'Trabajo con productos profesionales y te enseño qué estoy haciendo.' },
          { titulo: 'Cuidados en casa', descripcion: 'Te llevas una rutina sencilla para mantener el resultado.' }] }, { fondo: 'arena' }),
        nuevoComp('faq', { etiqueta: '— Dudas', titulo: 'Preguntas\n*frecuentes*', items: [
          { pregunta: '¿Cómo reservo una cita?', respuesta: 'Desde el formulario de contacto, por correo o por teléfono. Te confirmo fecha y hora en menos de 24 horas.' },
          { pregunta: '¿Cuánto cuesta un servicio?', respuesta: 'Los precios de esta página son orientativos. Dependen del largo, la densidad y el estado del cabello; el importe final se confirma antes de empezar.' },
          { pregunta: '¿Hacéis prueba de alergia antes de teñir?', respuesta: 'Sí. Para color nuevo recomiendo hacer una prueba 48 horas antes. Avísame de cualquier alergia o sensibilidad.' },
          { pregunta: '¿Puedo cancelar o cambiar mi cita?', respuesta: 'Claro, con 24 horas de antelación y sin coste. Así puedo ofrecer ese hueco a otra persona.' },
          { pregunta: '¿Atiendes bodas fuera del salón?', respuesta: 'Sí, me desplazo para novias y grupos. El desplazamiento se presupuesta aparte según la distancia.' },
          { pregunta: '¿Qué productos utilizas?', respuesta: 'Marcas profesionales y, cuando es posible, fórmulas sin sulfatos agresivos. Indica aquí tus marcas de confianza.' }] }),
        reservar('Reservar mi cita')
      ];
      /* ── TRABAJOS ── */
      const tra = [
        cab('Mis\n*trabajos*', 'Una selección de cortes, color, recogidos y tratamientos.'),
        nuevoComp('galeria', { etiqueta: '— Portafolio', titulo: 'Todos mis\n*trabajos*', columnas: '3', formato: 'r34', agrupar: 'filtros', items: [
          ...fotos('Cortes', ['Bob con flequillo', 'Capas largas', 'Corte pixie']),
          ...fotos('Color', ['Balayage miel', 'Rubio frío', 'Cobrizo natural']),
          ...fotos('Novias y eventos', ['Recogido de novia', 'Ondas de gala', 'Semirrecogido con trenza']),
          ...fotos('Recogidos', ['Moño bajo', 'Trenza francesa', 'Recogido con volumen']),
          ...fotos('Tratamientos', ['Keratina', 'Reparación intensa', 'Brillo y nutrición'])] }),
        nuevoComp('enlaces', { etiqueta: '— Más trabajos', titulo: 'Sígueme\n*en redes*', estilo: 'lista', items: [
          { imagen: '', titulo: 'Instagram', descripcion: 'Mis trabajos del día a día y las novedades del salón.', enlace: '' },
          { imagen: '', titulo: 'TikTok', descripcion: 'Peinados paso a paso y consejos rápidos.', enlace: '' },
          { imagen: '', titulo: 'Reseñas en Google', descripcion: 'Lo que dicen las clientas que ya han venido.', enlace: '' }] }, { fondo: 'arena' }),
        reservar('Quiero un cambio así')
      ];
      /* ── TRANSFORMACIONES ── */
      const trf = [
        cab('Transformaciones\n*paso a paso*', 'Así recuperamos un cabello dañado: etapas, medidas y resultados reales.'),
        nuevoComp('linea_tiempo', { etiqueta: '— Plan de tratamiento', titulo: 'De un cabello dañado\n*a uno sano*', alin: 'c', estilo: 'alterna', items: [
          { etapa: 'Sesión 0', titulo: 'Diagnóstico', descripcion: 'Análisis del cuero cabelludo, porosidad y estado de las puntas. Fotos de partida y objetivo común.', imagen: '', medida: 'Salud 3/10', estado: 'hecho' },
          { etapa: 'Semana 1', titulo: 'Limpieza y reparación', descripcion: 'Primer tratamiento intensivo y plan de cuidados en casa con productos adaptados.', imagen: '', medida: 'Salud 5/10', estado: 'hecho' },
          { etapa: 'Semana 3', titulo: 'Corte de puntas', descripcion: 'Se eliminan las puntas más dañadas conservando el largo y la forma.', imagen: '', medida: 'Salud 6/10', estado: 'hecho' },
          { etapa: 'Mes 2', titulo: 'Nutrición y brillo', descripcion: 'Segundo tratamiento y, si procede, retoque de color con productos suaves.', imagen: '', medida: 'Salud 8/10', estado: 'hecho' },
          { etapa: 'Mes 3', titulo: 'Resultado y mantenimiento', descripcion: 'Comparación con las fotos iniciales y rutina de mantenimiento a largo plazo.', imagen: '', medida: 'Salud 9/10', estado: 'curso' },
          { etapa: 'Mes 6', titulo: 'Revisión', descripcion: 'Cita de seguimiento para ajustar cuidados y planificar el siguiente cambio.', imagen: '', medida: '', estado: 'proximo' }] }),
        nuevoComp('titulo', { etiqueta: '— Caso 1', titulo: 'De seco y apagado\n*a luminoso*', subtitulo: 'Tratamiento de reparación + corte de puntas. Tres sesiones en dos meses.', alin: 'c' }),
        nuevoComp('antes_despues', { etAntes: 'Antes', etDespues: 'Después', formato: 'r43' }),
        nuevoComp('titulo', { etiqueta: '— Caso 2', titulo: 'De castaño plano\n*a balayage natural*', subtitulo: 'Iluminación en dos tiempos y tratamiento de brillo.', alin: 'c' }),
        nuevoComp('antes_despues', { etAntes: 'Antes', etDespues: 'Después', formato: 'r43', posicion: 40 }, { fondo: 'arena' }),
        nuevoComp('cita', { texto: 'No cambió solo mi pelo: cambió cómo me siento cuando salgo de casa.', autor: 'Nombre Apellido, clienta' }),
        reservar('Empezar mi transformación')
      ];
      /* ── CONSEJOS ── */
      const con = [
        cab('Consejos de\n*peluquera*', 'Cuidados, tendencias y respuestas a las dudas más habituales.'),
        nuevoComp('blog', { etiqueta: '— Blog', titulo: 'Para cuidar tu\n*pelo en casa*', columnas: '3', cuantas: '0', items: consejos }),
        nuevoComp('proceso', { etiqueta: '— Rutina en casa', titulo: 'Mantén el resultado\n*entre cita y cita*', columnas: '4', items: [
          { titulo: 'Lava con cabeza', descripcion: 'Agua tibia, champú solo en el cuero cabelludo y acondicionador en medios y puntas.' },
          { titulo: 'Hidrata cada semana', descripcion: 'Una mascarilla semanal mantiene la suavidad y el brillo.' },
          { titulo: 'Protege del calor', descripcion: 'Protector térmico siempre y temperatura media en plancha y secador.' },
          { titulo: 'Corta a tiempo', descripcion: 'Un repaso cada 8-12 semanas evita que las puntas abiertas suban.' }] }, { fondo: 'arena' }),
        nuevoComp('enlaces', { etiqueta: '— Recomendados', titulo: 'Productos que\n*recomiendo*', estilo: 'lista', items: [
          { imagen: '', titulo: 'Champú suave', descripcion: 'Para uso frecuente, sin sulfatos agresivos.', enlace: '' },
          { imagen: '', titulo: 'Mascarilla humectante', descripcion: 'Una vez por semana en medios y puntas.', enlace: '' },
          { imagen: '', titulo: 'Protector térmico', descripcion: 'Imprescindible si usas calor.', enlace: '' }] }),
        reservar('Reservar mi cita')
      ];
      /* ── CONTACTO ── */
      const ct = [
        cab('Reserva\n*tu cita*', 'Cuéntame qué quieres y te respondo en menos de 24 horas.'),
        nuevoComp('formulario', { etiqueta: '— Reservas', titulo: 'Pide tu\n*cita*', texto: 'Dime qué servicio te interesa y qué días te vienen mejor.', destino: 'hola@tudominio.com', asunto: 'Nueva solicitud de cita desde la web', conTelefono: true, motivos: [{ texto: 'Corte y peinado' }, { texto: 'Color o mechas' }, { texto: 'Tratamiento' }, { texto: 'Novia o evento' }, { texto: 'Otra consulta' }] }, { fondo: 'arena' }),
        nuevoComp('servicios', { etiqueta: '— Horario', titulo: 'Cuándo\n*encontrarme*', columnas: '3', numerar: false, items: [{ titulo: 'Lunes a viernes', descripcion: '10:00 – 20:00' }, { titulo: 'Sábados', descripcion: '09:00 – 15:00' }, { titulo: 'Domingos', descripcion: 'Cerrado' }] }),
        nuevoComp('contacto', { etiqueta: '— Contacto', titulo: 'Escríbeme\n*o pasa a verme*', botonTexto: 'Escribir un email', ubicacion: 'Calle Mayor 1, Madrid' }),
        nuevoComp('mapa', { direccion: 'Calle Mayor 1, Madrid' })
      ];
      const sitio = { nombre: 'Lucía Vidal', titulo: 'Peluquería y estilismo', pie: 'Calle Mayor 1, Madrid · Reservas: hola@tudominio.com', nombreInicio: 'Inicio', schema: 'LocalBusiness', descripcion: 'Peluquería y estilismo: corte, color, tratamientos, peinados de evento y novias. Consulta servicios y tarifas y reserva tu cita.' };
      aplicarSkin(sitio, 'terracota');
      return normalizar({ sitio, componentes: home,
        paginas: [{ id: uid(), nombre: 'Servicios', slug: 'servicios', descripcion: 'Servicios y tarifas de peluquería: corte, color, mechas, tratamientos, novias y peinados de evento.', componentes: ser }, { id: uid(), nombre: 'Trabajos', slug: 'trabajos', descripcion: 'Portafolio de cortes, color, recogidos, novias y tratamientos capilares.', componentes: tra }, { id: uid(), nombre: 'Transformaciones', slug: 'transformaciones', descripcion: 'Plan de tratamiento por etapas y casos reales de antes y después.', componentes: trf }, { id: uid(), nombre: 'Consejos', slug: 'consejos', descripcion: 'Consejos de peluquera para cuidar el cabello en casa y mantener el resultado.', componentes: con }, { id: uid(), nombre: 'Contacto', slug: 'contacto', descripcion: 'Reserva tu cita: formulario, horario, teléfono y ubicación.', componentes: ct }] });
    }
  },
  landing: {
    n: 'Página de estudio (corta)', d: 'Portada de imagen, texto + imagen, galería, cita y contacto',
    make() {
      const c = [nuevoComp('hero_imagen', { botonEnlace: '#sec-obra' }), nuevoComp('texto_imagen', { botonEnlace: '#sec-contacto' }, { menu: 'Estudio' }), nuevoComp('galeria', { etiqueta: '— Obra', titulo: 'Galería' }, { menu: 'Obra' }), nuevoComp('cita'), nuevoComp('contacto', {}, { menu: 'Contacto' })];
      return normalizar({ sitio: { nombre: 'Estudio', titulo: 'Arquitectura' }, componentes: c });
    }
  }
};

/* ═══ DIBUJAR ═══ */
function visible(c) { return !c.e || c.e.visible !== false; }
/* un id por sección, único aunque dos secciones se llamen igual en el menú */
let ANCL = {};
function anclar(comps) {
  const usados = new Set(), m = {};
  (comps || []).forEach(c => {
    const s = c.e && (c.e.ancla || c.e.menu) ? slug(c.e.ancla || c.e.menu) : '';
    let base = s ? 'sec-' + s : 's-' + c.id, id = base, n = 2;
    while (usados.has(id)) id = base + '-' + n++;
    usados.add(id); m[c.id] = id;
  });
  ANCL = m;
}
function ancla(c) { return ANCL[c.id] || (c.e && c.e.menu && slug(c.e.menu) ? 'sec-' + slug(c.e.menu) : 's-' + c.id); }

function renderComp(c, ed) {
  const D = DEFS[c.tipo]; if (!D) return ''; arteSeed(c.id);
  const e = Object.assign({}, ESTILO_DEF, D.e || {}, c.e || {});
  if (e.anim === true) e.anim = 'subir'; else if (e.anim === false) e.anim = 'ninguna';
  if (e.visible === false && !ed) return '';
  const f = e.fondo === 'transparente' ? 'f-transp' : 'f-' + e.fondo;
  const dk = e.fondo === 'tinta' || (e.fondo === 'acento' && oscuro((SITIO_ACT && SITIO_ACT.acento) || '#8b7355')) || (e.fondo === 'color' && oscuro(e.color));
  const ty = [], tys = [], ACC = 'var(--acento)';
  if (Number(e.tam) && Number(e.tam) !== 100) tys.push('--tkl:' + (Number(e.tam) / 100));
  if (Number(e.ctam) && Number(e.ctam) !== 100) tys.push('--ckl:' + (Number(e.ctam) / 100));
  if (e.tf && FUENTES[e.tf]) tys.push('--f-titulo:' + FUENTES[e.tf]);
  if (e.cf && FUENTES[e.cf]) tys.push('--f-texto:' + FUENTES[e.cf]);
  if (e.tp) { ty.push('ty-w'); tys.push('--tw:' + Number(e.tp)); }
  if (e.tcur) { ty.push('ty-i'); tys.push('--ti:' + (e.tcur === 'italic' ? 'italic' : 'normal')); }
  if (e.tmay) { ty.push('ty-up'); tys.push('--tt:' + (e.tmay === 'uppercase' ? 'uppercase' : 'none')); }
  if (e.tesp) { ty.push('ty-sp'); tys.push('--tsp:' + ({ junto: '-.02em', normal: '.04em', amplio: '.12em', muy: '.26em' }[e.tesp] || 'normal')); }
  if (Number(e.tlh)) { ty.push('ty-lh'); tys.push('--tlh:' + Number(e.tlh)); }
  if (Number(e.clh)) { ty.push('ty-cl'); tys.push('--clh:' + Number(e.clh)); }
  if (e.talin) { ty.push('ty-al'); tys.push('--ta:' + (['left', 'center', 'right'].includes(e.talin) ? e.talin : 'left')); }
  if (e.tcol) { ty.push('ty-tc'); tys.push('--tc:' + (e.tcol === 'acento' ? ACC : e.tcol === 'custom' ? esc(e.tcolor) : esc(e.tcol))); }
  if (e.ccol) { ty.push('ty-cc'); tys.push('--cc:' + (e.ccol === 'acento' ? ACC : e.ccol === 'custom' ? esc(e.ccolor) : esc(e.ccol))); }
  const cls = ['cmp', D.cls || 'c-' + c.tipo, D.full ? '' : f + ' py' + e.py + ' w' + e.ancho, dk && !D.full ? 'dk' : '', e.visible === false ? 'oculto' : '',
    e.hover && e.hover !== 'ninguno' && !D.full ? 'hv-' + e.hover : '', e.fx && e.fx !== 'ninguno' ? 'fx-' + e.fx : '',
    e.bgfx && e.bgfx !== 'ninguno' && !D.full ? 'bg-' + e.bgfx : '', e.par && D.par ? 'par' : '', ty.join(' '), (D.extra ? D.extra(c.p) : '')].join(' ').replace(/\s+/g, ' ').trim();
  const x = { ed, id: c.id };
  let inner = D.render(c.p, x);
  if (!D.full) inner = `<div class="in">${inner}</div>`;
  const attrs = ` data-cid="${esc(c.id)}" data-tipo="${esc(c.tipo)}" id="${esc(ancla(c))}"` +
    (c.tipo === 'hero_slides' ? ` data-int="${Number(c.p.intervalo) || 5}" data-tr="${esc(c.p.transicion || 'fundido')}"` : '') +
    (c.tipo === 'carrusel' || c.tipo === 'proyectos' ? ` data-int="${Number(c.p.intervalo) || 3}" data-azar="${Number(c.p.azar) || 0}"` : '') +
    (c.tipo === 'carrusel' ? ` data-tr="${esc(c.p.transicion || 'fundido')}"` : '') +
    (c.tipo === 'palabras_rotativas' ? ` data-int="${Number(c.p.intervalo) || 2.4}"` : '') +
    (!D.full && e.anim !== 'ninguna' ? ` data-anim="${esc(e.anim)}" data-dur="${Number(e.animDur) || 0.9}" data-delay="${Number(e.animDelay) || 0}"${e.animEsc !== false ? ' data-esc="1"' : ''}${e.animRep ? ' data-rep="1"' : ''}` : '') +
    (e.txt && e.txt !== 'ninguno' ? ` data-txt="${esc(e.txt)}"` : '') +
    (e.par && D.par ? ` data-par="${esc(e.par)}"` : '') +
    (e.hover === 'inclinar' && !D.full ? ' data-tilt="1"' : '') +
    (e.bgfx === 'foco' && !D.full ? ' data-spot="1"' : '') +
    '';
  const sty = [];
  if (e.fondo === 'color') sty.push('--bgc:' + e.color);
  if (c.p.enfoque && POS[c.p.enfoque] && c.p.enfoque !== 'centro') sty.push('--fpos:' + POS[c.p.enfoque]);
  if (c.p.ajuste === 'contain') sty.push('--fit:contain');
  tys.forEach(x => sty.push(x));
  const cls2 = cls + (c.p.ajuste === 'contain' ? ' fit-contain' : '');
  return `<section class="${cls2}"${attrs}${sty.length ? ` style="${esc(sty.join(';'))}"` : ''}>${inner}</section>`;
}
function renderNav(d, ed) {
  const S = d.sitio; if (S.nav === 'oculto' && !ed) return '';
  const comps = d.componentes.filter(visible);
  const pgs = d.paginas && d.paginas.length ? listaPaginas(d) : null, act = d._pag || '';
  const secs = comps.filter(c => c.e && c.e.menu);
  let links = '';
  if (pgs) {
    links = pgs.map(p => `<a href="${esc(rutaDe(p))}" class="s-pg${p.id === act ? ' on' : ''}"${p.id === act ? ' aria-current="page"' : ''}>${esc(p.nombre)}</a>`).join('')
      + (S.navSecciones ? secs.map(c => `<a href="#${esc(ancla(c))}" class="s-sc">${esc(c.e.menu)}</a>`).join('') : '');
  } else links = secs.map(c => `<a href="#${esc(ancla(c))}">${esc(c.e.menu)}</a>`).join('');
  const first = comps[0];
  const over = S.nav !== 'solido' && first && (first.tipo === 'hero_slides' || first.tipo === 'hero_imagen');
  return `<header class="s-nav${over ? '' : ' solid'}${links ? '' : ' sin-links'}${S.nav === 'oculto' ? ' oculto' : ''}"><a class="s-logo" href="${pgs ? esc(rutaDe(pgs[0])) : '#'}">${esc(S.nombre || 'Portafolio')}</a><nav class="s-links" aria-label="Principal">${links}</nav>${idiomasDe(S).length > 1 && d._estatico ? `<div class="s-idio" role="navigation" aria-label="Idioma">${d._estatico.langs.map(l => `<a href="${esc(l.href)}" hreflang="${esc(l.code)}" lang="${esc(l.code)}" aria-current="${l.code === d._estatico.cur ? 'true' : 'false'}" title="${esc(IDIOMAS[l.code] || l.code)}">${esc(l.code.toUpperCase())}</a>`).join('')}</div>` : idiomasDe(S).length > 1 ? `<div class="s-idio" role="group" aria-label="Idioma">${idiomasDe(S).map(c => `<button type="button" data-lang="${esc(c)}" lang="${esc(c)}" aria-pressed="${c === (ed ? (S.idiomaBase || 'es') : (LANG || S.idiomaBase || 'es')) ? 'true' : 'false'}" title="${esc(IDIOMAS[c] || c)}">${esc(c.toUpperCase())}</button>`).join('')}</div>` : ''}${(S.modoOscuro || 'no') !== 'no' ? '<button type="button" class="s-tema" aria-label="Cambiar a modo oscuro" aria-pressed="false">&#9790;</button>' : ''}<button class="s-burger" aria-label="Menú"><span></span><span></span><span></span></button></header>`;
}
function renderPie(d) {
  const S = d.sitio; if (S.verPie === false) return '';
  return `<footer class="s-foot"><span class="fl">${esc(S.nombre || '')}${S.titulo ? ' — ' + esc(S.titulo) : ''}</span><p>${S.pie ? esc(S.pie) : '© ' + new Date().getFullYear() + ' Todos los derechos reservados'}</p></footer>`;
}
/* ═══ IDIOMAS ═══
   Los textos se guardan en el idioma base. Cada traducción es un diccionario «texto original → traducción»
   (en sitio.traducciones[código]); al pintar la web se sustituye todo texto que tenga traducción. */
const IDIOMAS = { es: 'Español', en: 'English', ca: 'Català', eu: 'Euskara', gl: 'Galego', fr: 'Français', pt: 'Português', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands', sv: 'Svenska', pl: 'Polski', ro: 'Română', ru: 'Русский', ja: '日本語', zh: '中文', ko: '한국어', ar: 'العربية' };
let LANG = null;
const _SIN_TRAD = /^(enlace|botonEnlace|url|ancla|email|telefono|fecha|direccion|ubicacion|codigo|numero|anio|sep|destino|clave|asunto)$/;
const _noTxt = v => !/\p{L}/u.test(v) || /^(https?:|mailto:|tel:|file:|data:|#|\/|@)/i.test(v) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^#[0-9a-f]{3,8}$/i.test(v);
/* recorre todos los textos traducibles; cb(valor, asignar, dónde) */
function recorrerTextos(d, cb) {
  const S = d.sitio; ['nombre', 'titulo', 'pie', 'nombreInicio', 'descripcion', 'tituloSEO'].forEach(k => { if (typeof S[k] === 'string' && S[k].trim()) cb(S[k], v => { S[k] = v; }, 'Sitio'); });
  const campos = (lista, obj, ctx) => { for (const f of lista) {
    if (f.t === 'text' || f.t === 'area') { if (f.date || _SIN_TRAD.test(f.k) || /enlace/i.test(f.l || '')) continue; const v = obj[f.k]; if (typeof v === 'string' && v.trim() && !_noTxt(v)) cb(v, nv => { obj[f.k] = nv; }, ctx); }
    else if (f.t === 'list' && Array.isArray(obj[f.k])) obj[f.k].forEach(it => { if (it && typeof it === 'object') campos(f.campos || [], it, ctx); });
  } };
  const comps = (arr, ctx) => (arr || []).forEach(c => { const D = DEFS[c.tipo]; if (!D) return; campos(D.campos || [], c.p || {}, ctx); if (c.e && typeof c.e.menu === 'string' && c.e.menu.trim()) cb(c.e.menu, nv => { c.e.menu = nv; }, ctx); });
  comps(d.componentes, S.nombreInicio || 'Inicio');
  (d.paginas || []).forEach(p => { if (p.nombre && p.nombre.trim()) cb(p.nombre, nv => { p.nombre = nv; }, 'Menú'); if (p.tituloSEO && p.tituloSEO.trim()) cb(p.tituloSEO, nv => { p.tituloSEO = nv; }, 'SEO · ' + p.nombre); if (p.descripcion && p.descripcion.trim()) cb(p.descripcion, nv => { p.descripcion = nv; }, 'SEO · ' + p.nombre); comps(p.componentes, p.nombre); });
}
const _trozos = v => /\n\s*\n/.test(v) ? v.split(/\n\s*\n/).filter(x => x.trim()) : [v];
/* lista de textos únicos que hay que traducir (los párrafos largos se dividen) */
function unidadesTexto(d) {
  const vistos = new Map();
  recorrerTextos(d, (v, set, ctx) => { _trozos(v).forEach(t => { if (!vistos.has(t)) vistos.set(t, ctx); }); });
  return [...vistos].map(([src, donde]) => ({ src, donde }));
}
function traducir(v, T) {
  if (T[v]) return T[v];
  if (/\n\s*\n/.test(v)) return v.split(/(\n\s*\n)/).map(x => /^\n\s*\n$/.test(x) ? x : (T[x] || x)).join('');
  return v;
}
function vistaIdioma(d, lang) {
  const T = d.sitio.traducciones && d.sitio.traducciones[lang];
  if (!T || !lang || lang === (d.sitio.idiomaBase || 'es')) return d;
  const v = Object.assign({}, d, { sitio: Object.assign({}, d.sitio, { _clave: d.sitio.nombre || '' }), componentes: JSON.parse(JSON.stringify(d.componentes)), paginas: JSON.parse(JSON.stringify(d.paginas || [])) });
  const fijar = arr => (arr || []).forEach(c => { if (c.e && c.e.menu && !c.e.ancla) c.e.ancla = c.e.menu; });   // el enlace a la sección no cambia con el idioma
  fijar(v.componentes); v.paginas.forEach(p => fijar(p.componentes));
  recorrerTextos(v, (val, set) => { const t = traducir(val, T); if (t !== val) set(t); });
  return v;
}
const idiomasDe = S => [S.idiomaBase || 'es'].concat((S.idiomas || []).filter(c => c !== (S.idiomaBase || 'es')));
function idiomaInicial(S) {
  const ok = idiomasDe(S); if (ok.length < 2) return S.idiomaBase || 'es';
  try { const q = new URLSearchParams(location.search).get('lang'); if (q && ok.includes(q)) return q; } catch (e) { }
  try { const v = localStorage.getItem('sitio_idioma:' + claveSitio(S)); if (v && ok.includes(v)) return v; } catch (e) { }
  const nav = ((navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase();
  return ok.includes(nav) ? nav : (S.idiomaBase || 'es');
}
function cambiarIdioma(code) {
  if (!RT) return; const S = RT.d.sitio; if (!idiomasDe(S).includes(code) || code === LANG) return;
  LANG = code; try { localStorage.setItem('sitio_idioma:' + claveSitio(S), code); } catch (e) { }
  const y = window.scrollY; pintar(RT.host, RT.d, RT.act, null, { scroll: false }); window.scrollTo(0, y);
}
function renderSitio(d, ed) {
  setMedia(d.media); anclar(d.componentes);
  const S = d.sitio;
  const PAL = PALETAS[S.paleta] || PALETAS.calido; SITIO_ACT = S; ajustarGrad(PAL, PALETAS[S.paleta] ? S.paleta : 'calido');
  const st = `--cream:${PAL.cream};--ink:${PAL.ink};--warm:${PAL.warm};--light-warm:${PAL.lw};--p-arena:${PAL.arena};--p-blanco:${PAL.blanco};--acento:${esc(S.acento || PAL.acento)};--f-titulo:${FUENTES[S.fuente] || FUENTES.cormorant};` + (FUENTES[S.fuenteTxt] ? `--f-texto:${FUENTES[S.fuenteTxt]};` : (S.fuente === 'inter' || S.fuente === 'montserrat' ? `--f-texto:${FUENTES[S.fuente]};` : '')) + `--tkg:${(Number(S.escalaTit) || 100) / 100};--ckg:${(Number(S.escalaTxt) || 100) / 100};` + ((S.modoOscuro || 'no') !== 'no' ? varsOscuro(PAL, S.acento) : '');
  const osc = temaInicial(S, ed, !!d._estatico);
  return `<div class="site-wrap${osc ? ' oscuro' : ''} bfx-${esc(S.btnFx || 'espaciado')}${S.sinEtiquetas ? ' no-lbl' : ''}${S.sinNumeros ? ' no-num' : ''}${S.grano !== false ? ' con-grano' + (ed ? ' ed-g' : '') : ''}${S.titulosApretados ? ' tight' : ''}${S.esquinas === 'suave' || S.esquinas === 'redonda' ? ' esq-' + S.esquinas : ''}${S.densidad === 'compacta' || S.densidad === 'amplia' ? ' den-' + S.densidad : ''}${S.fxGlobal && S.fxGlobal !== 'ninguno' ? ' fx-' + esc(S.fxGlobal) : ''}${ed ? ' editing' : ''}" style="${st}${ed ? '--p:.35;' : ''}">${ed ? '' : '<a class="s-skip" href="#contenido" data-skip>Saltar al contenido</a>'}<div class="s-sentinel"></div>${S.progreso ? '<div class="s-prog"><i></i></div>' : ''}${renderNav(d, ed)}<main id="contenido" class="s-main" tabindex="-1">${d.componentes.map(c => renderComp(c, ed)).join('')}</main>${renderPie(d)}</div>`;
}

/* ═══ COMPORTAMIENTOS ═══ */
const TM = new Map();
function limpiar(cid) { (TM.get(cid) || []).forEach(h => { h.dead = true; clearTimeout(h.id); }); TM.delete(cid); }
function limpiarTodo() { for (const k of [...TM.keys()]) limpiar(k); }
// Pasa de una capa a otra cada cierto tiempo. opt.salida: marca la capa que se va con .out (para transiciones direccionales)
function ciclo(cid, layers, dots, caps, delay, opt) {
  opt = opt || {};
  let cur = 0; const h = { id: 0, dead: false };
  if (!TM.has(cid)) TM.set(cid, []); TM.get(cid).push(h);
  const toggle = (n, on) => [layers[n], dots && dots[n], caps && caps[n]].forEach(el => el && el.classList[on ? 'add' : 'remove']('on'));
  const contador = on0 => { const cm = dots && dots[0] && dots[0].closest('.cmp'), b = cm && cm.querySelector('.hs-n b'); if (b) b.textContent = String(on0 + 1).padStart(2, '0'); };
  const set = n => {
    const prev = layers[cur]; toggle(cur, false);
    if (opt.alea) {
      const ca = opt.alea, ant = ca.dataset.trA;
      let t; do { t = TR_ALEA[Math.floor(Math.random() * TR_ALEA.length)]; } while (t === ant && TR_ALEA.length > 1);
      ca.dataset.trA = t;
      ca.classList.add('tr-snap'); [...ca.classList].filter(k => /^tr-/.test(k) && k !== 'tr-snap').forEach(k => ca.classList.remove(k)); ca.classList.add('tr-' + t);
      void ca.offsetWidth; ca.classList.remove('tr-snap'); void ca.offsetWidth;
    }
    cur = (n + layers.length) % layers.length; contador(cur);
    if ((opt.salida || opt.alea) && prev !== layers[cur]) { prev.classList.add('out'); setTimeout(() => prev.classList.remove('out'), 1300); layers[cur].classList.remove('out'); }
    toggle(cur, true);
  };
  const arm = () => {
    clearTimeout(h.id); if (h.dead) return;
    h.id = setTimeout(() => {
      if (h.dead) return;
      if (!layers[0].isConnected) { h.dead = true; return; }
      if (!document.hidden && !h.paused) set(cur + 1);
      arm();
    }, delay());
  };
  if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) arm();
  return { go: n => { set(n); arm(); }, next: () => { set(cur + 1); arm(); }, prev: () => { set(cur - 1); arm(); }, pause: () => { h.paused = true; }, resume: () => { h.paused = false; } };
}
// Tiempo base + un extra al azar, recalculado en cada cambio: así nunca van coordinados
const conAzar = (base, azar) => () => base * 1000 + Math.random() * azar * 1000;

let revIO = null, navIO = null, PROG = null, rafT = 0;
const PAR = new Set();
const ITEM_SEL = '.bl-card,.pj-card,.sv-item,.st-item,.ga-item,.eq-item,.ts-item,.pr-item,.lg-item,.ct-link,.ct>.btn,.ct-redes,.fq details,.ti-txt,.ti-img';

function contar(el) {
  const m = /^(\D*)(\d+(?:[.,]\d+)?)(.*)$/.exec(el.dataset.n || ''); if (!m) return;
  const coma = m[2].includes(','), dec = (m[2].split(/[.,]/)[1] || '').length, meta = parseFloat(m[2].replace(',', '.'));
  const t0 = performance.now();
  (function f(now) {
    const k = Math.min(1, (now - t0) / 1600), v = meta * (1 - Math.pow(1 - k, 3));
    let s = v.toFixed(dec); if (coma) s = s.replace('.', ',');
    el.textContent = m[1] + s + m[3];
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}

/* títulos animados: trocea el texto en palabras o letras conservando <em> y <br> */
function dividir(el, modo) {
  if (el.dataset.tx) return; el.dataset.tx = modo;
  if (modo === 'degradado') { el.classList.add('tx', 'tx-degradado'); return; }
  if (modo === 'enfocar' || modo === 'subrayado') { el.classList.add('tx', 'tx-' + modo); el.dataset.io = '1'; return; }
  let k = 0; const letras = modo === 'letras' || modo === 'escribir';
  const mk = txt => { const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.className = 'wi'; i.style.setProperty('--k', k++); i.textContent = txt; w.appendChild(i); return w; };
  (function walk(node) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          if (letras) { const ww = document.createElement('span'); ww.className = 'ww'; [...p].forEach(ch => ww.appendChild(mk(ch))); frag.appendChild(ww); }
          else frag.appendChild(mk(p));
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  })(el);
  el.classList.add('tx', 'tx-' + modo); el.dataset.io = '1';
}
/* qué partes de un componente aparecen con la animación de entrada */
function objetivos(sec, d) {
  const inn = sec.querySelector(':scope > .in'); if (!inn) return [];
  if (!d.esc) return [inn];
  const items = [...inn.querySelectorAll(ITEM_SEL)];
  const cab = [...inn.querySelectorAll('.cab > *')].filter(x => !x.closest(ITEM_SEL) && !(d.txt && x.classList.contains('ttl')));
  if (items.length) return cab.concat(items);
  return cab.concat([...inn.children].filter(x => !x.classList.contains('cab')));
}
function preparar(sec, ed) {
  const d = sec.dataset;
  if (d.anim) objetivos(sec, d).forEach((t, k) => {
    t.classList.add('rv', 'rv-' + d.anim); t.dataset.io = '1';
    t.style.setProperty('--d', (Number(d.dur) || 0.9) + 's');
    t.style.setProperty('--rd', ((Number(d.delay) || 0) + Math.min(k, 12) * 0.09) + 's');
  });
  if (d.txt) sec.querySelectorAll('.ttl,.hi-t').forEach(el => dividir(el, d.txt));
  sec.querySelectorAll(ITEM_SEL).forEach((el, k) => el.style.setProperty('--i', k));
  if (d.tilt) sec.querySelectorAll(ITEM_SEL).forEach(it => {
    it.addEventListener('mousemove', ev => { const r = it.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5; it.style.transition = 'transform .12s'; it.style.transform = `perspective(800px) rotateY(${(x * 14).toFixed(1)}deg) rotateX(${(-y * 14).toFixed(1)}deg) scale(1.02)`; });
    it.addEventListener('mouseleave', () => { it.style.transition = 'transform .6s cubic-bezier(.16,.84,.44,1)'; it.style.transform = ''; });
  });
  if (d.spot) sec.addEventListener('mousemove', ev => { const r = sec.getBoundingClientRect(); sec.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); sec.style.setProperty('--my', (ev.clientY - r.top) + 'px'); });
  if (d.par) { PAR.add(sec); pedirTick(); }
  if (d.tipo === 'antes_despues' || sec.dataset.tipo === 'antes_despues') { const ba = sec.querySelector('.ba'); if (ba) ba.dataset.io = '1'; }
}
/* repite la animación de un componente (botón «Probar» del editor) */
function reproducir(sec) {
  const ts = [...sec.querySelectorAll('[data-io]')]; if (!ts.length) return false;
  sec.classList.add('replaying', 'rp-snap'); ts.forEach(t => t.classList.remove('in')); void sec.offsetWidth;
  sec.classList.remove('rp-snap'); void sec.offsetWidth;
  setTimeout(() => ts.forEach(t => t.classList.add('in')), 60);
  clearTimeout(sec._rp); sec._rp = setTimeout(() => sec.classList.remove('replaying'), 6500);
  return true;
}
/* parallax y barra de progreso */
function tickScroll() {
  rafT = 0;
  PAR.forEach(sec => {
    if (!sec.isConnected) { PAR.delete(sec); return; }
    const f = { suave: .12, media: .22, fuerte: .36 }[sec.dataset.par] || 0; if (!f) return;
    const tgt = sec.querySelector('.im-wrap') || sec, r = tgt.getBoundingClientRect();
    const lim = r.height * (sec.classList.contains('c-hero') || sec.classList.contains('c-heroimg') ? .17 : .085);
    sec.style.setProperty('--pv', Math.max(-lim, Math.min(lim, -(r.top + r.height / 2 - innerHeight / 2) * f)).toFixed(1) + 'px');
  });
  if (PROG && PROG.isConnected) { const el = document.scrollingElement || document.documentElement, h = el.scrollHeight - innerHeight; PROG.style.setProperty('--p', h > 0 ? Math.min(1, Math.max(0, el.scrollTop / h)) : 0); }
}
function pedirTick() { if (!rafT) rafT = requestAnimationFrame(tickScroll); }
document.addEventListener('scroll', pedirTick, true); window.addEventListener('resize', pedirTick);

/* las imágenes puestas como fondo son invisibles para lectores de pantalla: se les da nombre o se marcan como decorativas */
function accesibilidad(sec) {
  sec.querySelectorAll('.hs-bg,.hi-bg,.im-el,.ga-img,.ly,.ti-img-el,.eq-foto,.cn-img,.ba-img,.pj-bg').forEach(el => {
    if (el.hasAttribute('role') || !el.style.backgroundImage) return;
    const it = el.closest('.hs-slide,.ga-item,.pj-card,.eq-item,.im-fig,.ti-img,.cr-box,.ba'); let t = '';
    if (it) { const q = it.querySelector('.hs-t,.ga-cap,.pj-t,.eq-n,.im-cap,.cr-cap'); t = q ? (q.textContent || '').trim() : ''; }
    if (el.matches('.ly') && it) { const i = [...it.querySelectorAll('.ly')].indexOf(el), caps = it.querySelectorAll('.cr-cap'); if (caps[i]) t = (caps[i].textContent || '').trim(); }
    if (t) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', t); } else el.setAttribute('aria-hidden', 'true');
  });
}
function activarComp(sec, ed) {
  const cid = sec.dataset.cid, tipo = sec.dataset.tipo;
  limpiar(cid);
  preparar(sec, ed);
  accesibilidad(sec);
  if (tipo === 'hero_slides') {
    const sl = [...sec.querySelectorAll('.hs-slide')];
    if (sl.length > 1) {
      const dots = [...sec.querySelectorAll('.dot')];
      const c = ciclo(cid, sl, dots, null, () => (Number(sec.dataset.int) || 5) * 1000, { salida: DIR.has(sec.dataset.tr), alea: sec.dataset.tr === 'aleatorio' ? sec : null });
      sec.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', ev => { ev.preventDefault(); c[b.dataset.a](); }));
      ['mouseenter','focusin'].forEach(t => sec.addEventListener(t, c.pause)); ['mouseleave','focusout'].forEach(t => sec.addEventListener(t, c.resume));
      dots.forEach((d, k) => d.addEventListener('click', () => c.go(k)));
    }
  } else if (tipo === 'carrusel') {
    const ly = [...sec.querySelectorAll('.ly')];
    if (ly.length > 1) {
      const dots = [...sec.querySelectorAll('.dot')], caps = [...sec.querySelectorAll('.cr-cap')];
      const c = ciclo(cid, ly, dots, caps, conAzar(Number(sec.dataset.int) || 3, Number(sec.dataset.azar) || 0), { salida: DIR.has(sec.dataset.tr), alea: sec.dataset.tr === 'aleatorio' ? sec.querySelector('.cr-box') : null });
      sec.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', ev => { ev.preventDefault(); c[b.dataset.a](); }));
      ['mouseenter','focusin'].forEach(t => sec.addEventListener(t, c.pause)); ['mouseleave','focusout'].forEach(t => sec.addEventListener(t, c.resume));
      dots.forEach((d, k) => d.addEventListener('click', () => c.go(k)));
    }
  } else if (tipo === 'proyectos') {
    sec.querySelectorAll('.pj-card[data-multi]').forEach(card => {
      const ly = [...card.querySelectorAll('.ly')];
      if (ly.length > 1) ciclo(cid, ly, null, null, conAzar(Number(sec.dataset.int) || 3, Number(sec.dataset.azar) || 0));
    });
  } else if (tipo === 'palabras_rotativas') {
    const w = [...sec.querySelectorAll('.pl-w')];
    if (w.length > 1) ciclo(cid, w, null, null, () => (Number(sec.dataset.int) || 2.4) * 1000, { salida: true });
  } else if (tipo === 'antes_despues') {
    const ba = sec.querySelector('.ba'), rg = sec.querySelector('.ba-r');
    if (ba && rg) rg.addEventListener('input', () => { ba.classList.add('tocado'); ba.style.setProperty('--pos', rg.value + '%'); });
  }
  if (!ed) {
    sec.querySelectorAll('.st-num[data-n]').forEach(el => { if (/\d/.test(el.dataset.n)) { el.dataset.wait = '1'; el.textContent = el.dataset.n.replace(/\d+(?:[.,]\d+)?/, '0'); } });
    if (revIO) sec.querySelectorAll('[data-io],.st-num[data-wait]').forEach(el => revIO.observe(el));
    const vis = () => [...sec.querySelectorAll('.ga-item[data-lb]')].filter(e => !e.hidden);
    sec.querySelectorAll('.ga-item[data-lb]').forEach(it => {
      const abrir = () => { const l = vis(); abrirLightbox(l, Math.max(0, l.indexOf(it)), it); };
      it.addEventListener('click', abrir);
      it.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); abrir(); } });
    });
    const bls = [...sec.querySelectorAll('.bl-card[data-bl]')];
    sec.querySelectorAll('form.fm-form').forEach(f => {
      f.addEventListener('submit', async ev => {
        ev.preventDefault(); if (ed || f._on) return;
        const st = f.querySelector('.fm-st'), bt = f.querySelector('.fm-send'), srv = f.dataset.fm, v = n => ((f.elements[n] && f.elements[n].value) || '').trim();
        const ok = () => { f.hidden = true; const o = f.parentElement.querySelector('.fm-ok'); o.hidden = false; o.focus({ preventScroll: false }); };
        if (v('_gotcha')) { ok(); return; }                                    // robot: se finge éxito y no se envía nada
        if (!srv) { st.textContent = f.dataset.err; return; }
        const datos = { nombre: v('nombre'), email: v('email'), telefono: v('telefono'), motivo: v('motivo'), mensaje: v('mensaje') };
        const asunto = (f.dataset.asunto || 'Mensaje desde la web') + (datos.motivo ? ' · ' + datos.motivo : '') + ' · ' + datos.nombre;
        const txt = bt.textContent; f._on = true; bt.disabled = true; bt.textContent = f.dataset.sending || '…'; st.textContent = '';
        try {
          if (srv === 'mailto') { location.href = 'mailto:' + f.dataset.dest + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(datos.mensaje + '\n\n— ' + datos.nombre + ' (' + datos.email + (datos.telefono ? ', ' + datos.telefono : '') + ')'); ok(); return; }
          let url, cuerpo;
          if (srv === 'formsubmit') { url = 'https://formsubmit.co/ajax/' + encodeURIComponent(f.dataset.dest); cuerpo = { name: datos.nombre, email: datos.email, phone: datos.telefono, motivo: datos.motivo, message: datos.mensaje, _subject: asunto, _replyto: datos.email, _template: 'table', _captcha: 'false' }; }
          else if (srv === 'web3forms') { url = 'https://api.web3forms.com/submit'; cuerpo = { access_key: f.dataset.key, subject: asunto, from_name: datos.nombre, name: datos.nombre, email: datos.email, phone: datos.telefono, motivo: datos.motivo, message: datos.mensaje }; }
          else { url = 'https://formspree.io/f/' + f.dataset.key; cuerpo = { name: datos.nombre, email: datos.email, phone: datos.telefono, motivo: datos.motivo, message: datos.mensaje, _subject: asunto }; }
          const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(cuerpo) });
          let j = {}; try { j = await r.json(); } catch (e) { }
          if (!r.ok || j.success === false || j.success === 'false' || j.ok === false) throw new Error('envío');
          f.reset(); ok();
        } catch (e) {
          st.textContent = ''; st.append((f.dataset.err || '') + ' ');
          if (f.dataset.dest) { const a = document.createElement('a'); a.href = 'mailto:' + f.dataset.dest; a.textContent = f.dataset.dest; st.append(a); }
          st.classList.add('err');
        } finally { f._on = false; bt.disabled = false; bt.textContent = txt; }
      });
    });
    bls.forEach(card => {
      /* tarjeta que solo tiene enlace (sin texto): se navega directamente en vez de abrir un lector vacío */
      const abrir = () => {
        if (card.dataset.solo && card.dataset.href) { const h = card.dataset.href; if (/^(https?:|file:)/i.test(h)) window.open(h, '_blank', 'noopener,noreferrer'); else location.href = h; return; }
        abrirEntrada(bls, bls.indexOf(card), card);
      };
      card.addEventListener('click', ev => { if (!ev.target.closest('a')) abrir(); });
      card.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); abrir(); } });
    });
  }
  sec.querySelectorAll('.ga-tabs').forEach(tabs => {
    const fotos = [...sec.querySelectorAll('.ga-item')];
    tabs.addEventListener('click', ev => {
      const b = ev.target.closest('button[data-g]'); if (!b) return;
      tabs.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      const g = b.dataset.g; fotos.forEach(f => { f.hidden = g !== '' && f.dataset.g !== g; });
    });
  });
}

/* visor de imágenes: flechas, teclado (← → Esc), deslizar con el dedo, contador y pie */
function abrirLightbox(items, i, origen) {
  document.querySelectorAll('.lightbox').forEach(x => x.remove());
  const data = items.map(it => ({ src: (it.querySelector('.ga-img').style.backgroundImage || '').replace(/^url\(["']?|["']?\)$/g, ''), cap: [it.dataset.g, (it.querySelector('.ga-cap') || {}).textContent].filter(Boolean).join(' — ') }));
  const lb = document.createElement('div'); lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Imagen ampliada');
  const multi = data.length > 1;
  lb.innerHTML = `<button type="button" class="lb-x" aria-label="Cerrar">&#10005;</button>${multi ? '<button type="button" class="lb-n lb-prev" aria-label="Anterior">&#8592;</button><button type="button" class="lb-n lb-next" aria-label="Siguiente">&#8594;</button>' : ''}<figure><img alt=""><figcaption></figcaption></figure><div class="lb-c"></div>`;
  const img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), cnt = lb.querySelector('.lb-c');
  const ver = n => { i = (n + data.length) % data.length; img.src = data[i].src; img.alt = data[i].cap; cap.textContent = data[i].cap; cap.style.display = data[i].cap ? '' : 'none'; cnt.textContent = multi ? (i + 1) + ' / ' + data.length : ''; };
  const cerrar = () => { lb.remove(); document.removeEventListener('keydown', tecla, true); document.documentElement.style.overflow = prevOv; if (origen && origen.focus) origen.focus({ preventScroll: true }); };
  const tecla = ev => { if (ev.key === 'Escape') { ev.preventDefault(); cerrar(); } else if (multi && ev.key === 'ArrowRight') { ev.preventDefault(); ver(i + 1); } else if (multi && ev.key === 'ArrowLeft') { ev.preventDefault(); ver(i - 1); } else if (ev.key === 'Tab') { ev.preventDefault(); } };
  const prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
  lb.addEventListener('click', ev => { if (ev.target.closest('.lb-x') || ev.target === lb || ev.target.tagName === 'FIGURE') cerrar(); else if (ev.target.closest('.lb-prev')) ver(i - 1); else if (ev.target.closest('.lb-next')) ver(i + 1); });
  let x0 = null; lb.addEventListener('touchstart', ev => { x0 = ev.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', ev => { if (x0 == null || !multi) return; const dx = ev.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) ver(i + (dx < 0 ? 1 : -1)); }, { passive: true });
  document.addEventListener('keydown', tecla, true); ver(i); document.body.appendChild(lb); lb.querySelector('.lb-x').focus({ preventScroll: true });
}
/* lector de entradas del blog */
function abrirEntrada(cards, i, origen) {
  document.querySelectorAll('.lightbox,.bl-modal').forEach(x => x.remove());
  const multi = cards.length > 1;
  const md = document.createElement('div'); md.className = 'bl-modal'; md.setAttribute('role', 'dialog'); md.setAttribute('aria-modal', 'true'); md.setAttribute('aria-label', 'Entrada');
  md.innerHTML = `<button type="button" class="lb-x" aria-label="Cerrar">&#10005;</button>${multi ? '<button type="button" class="lb-n lb-prev" aria-label="Entrada anterior">&#8592;</button><button type="button" class="lb-n lb-next" aria-label="Entrada siguiente">&#8594;</button>' : ''}<article class="bl-art"><div class="bl-art-in"></div></article>`;
  const box = md.querySelector('.bl-art-in'), art = md.querySelector('.bl-art');
  const ver = n => {
    i = (n + cards.length) % cards.length; const c = cards[i];
    const img = c.querySelector('.bl-img'), tpl = c.querySelector('template.bl-full'), href = c.dataset.href || '';
    const meta = c.querySelector('.bl-meta') ? c.querySelector('.bl-meta').cloneNode(true) : null; if (meta) meta.querySelectorAll('.bl-prog').forEach(x => x.remove());
    box.innerHTML = ''; if (img) { const im = document.createElement('div'); im.className = 'bl-art-img'; im.style.backgroundImage = img.style.backgroundImage; box.appendChild(im); }
    if (meta) box.appendChild(meta);
    const h = document.createElement('h2'); h.textContent = c.querySelector('.bl-t').textContent; box.appendChild(h);
    const body = document.createElement('div'); body.className = 'bl-art-body'; body.innerHTML = tpl ? tpl.innerHTML : ''; box.appendChild(body);
    if (href) { const a = document.createElement('a'); a.className = 'btn bl-art-btn'; a.href = href; if (/^https?:|^file:/i.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } else a.addEventListener('click', () => cerrar()); a.textContent = 'Más información →'; box.appendChild(a); }   // enlace interno: se cierra el lector (si no, quedaba abierto encima de la página nueva)
    art.scrollTop = 0;
  };
  const cerrar = () => { md.remove(); document.removeEventListener('keydown', tecla, true); document.documentElement.style.overflow = prevOv; if (origen && origen.focus) origen.focus({ preventScroll: true }); };
  const tecla = ev => { if (ev.key === 'Escape') { ev.preventDefault(); cerrar(); } else if (multi && ev.key === 'ArrowRight') { ev.preventDefault(); ver(i + 1); } else if (multi && ev.key === 'ArrowLeft') { ev.preventDefault(); ver(i - 1); } };
  const prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
  md.addEventListener('click', ev => { if (ev.target.closest('.lb-x') || ev.target === md) cerrar(); else if (ev.target.closest('.lb-prev')) ver(i - 1); else if (ev.target.closest('.lb-next')) ver(i + 1); });
  document.addEventListener('keydown', tecla, true);
  // el modal hereda la paleta del sitio
  const wrap = (origen && origen.closest('.site-wrap')) || document.querySelector('.site-wrap');
  if (wrap) { md.dataset.oscuro = wrap.classList.contains('oscuro') ? '1' : ''; md.style.cssText += ';' + (wrap.getAttribute('style') || '').replace(/--p:[^;]*;?/, ''); }
  ver(i); document.body.appendChild(md); md.querySelector('.lb-x').focus({ preventScroll: true });
}
function activar(root, ed) {
  const wrap = root.querySelector('.site-wrap'); if (!wrap) return;
  if (revIO) revIO.disconnect();
  revIO = ed ? null : new IntersectionObserver(es => es.forEach(e => {
    const el = e.target, sec = el.closest('.cmp'), rep = sec && sec.dataset.rep;
    if (e.isIntersecting) {
      el.classList.add('in');
      if (el.dataset.wait) { delete el.dataset.wait; contar(el); }
      if (!rep) revIO.unobserve(el);
    } else if (rep) el.classList.remove('in');
  }), { threshold: 0.12 });
  limpiarTodo();
  PROG = ed ? null : wrap.querySelector('.s-prog i');
  wrap.querySelectorAll('.cmp').forEach(s => activarComp(s, ed));
  activarNav(wrap);
  pedirTick();
}
/* Si el menú no cabe en una línea, la cabecera pasa sola al formato de menú desplegable (evita que los enlaces se salgan o se pisen con el logo). */
let navRO = null;
function ajustarNav(nav) {
  if (!nav) return; nav.classList.remove('compacto');
  const links = nav.querySelector('.s-links'); if (!links || nav.classList.contains('sin-links') || getComputedStyle(links).display === 'none') return;
  const cs = getComputedStyle(nav), util = nav.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const hijos = [...nav.children].filter(e => e.offsetWidth > 0 && getComputedStyle(e).position !== 'absolute');
  const total = hijos.reduce((a, e) => a + e.getBoundingClientRect().width, 0) + 32 * Math.max(0, hijos.length - 1);
  if (total > util || nav.scrollWidth > nav.clientWidth + 1) nav.classList.add('compacto');
}
function activarNav(wrap) {
  const nav = wrap.querySelector('.s-nav'), sen = wrap.querySelector('.s-sentinel');
  const sk = wrap.querySelector('[data-skip]');
  if (sk) sk.addEventListener('click', ev => { ev.preventDefault(); const m = wrap.querySelector('#contenido'); if (m) { m.focus({preventScroll: true}); m.scrollIntoView({block: 'start'}); } });   // no cambia el hash: el enrutado usa #/pagina
  if (navIO) navIO.disconnect();
  if (navRO) { navRO.disconnect(); navRO = null; }
  if (nav) { ajustarNav(nav); if (typeof ResizeObserver !== 'undefined') { navRO = new ResizeObserver(() => ajustarNav(nav)); navRO.observe(nav); } if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ajustarNav(nav)); }
  if (nav && sen) { navIO = new IntersectionObserver(es => nav.classList.toggle('scrolled', !es[0].isIntersecting)); navIO.observe(sen); }
  wrap.querySelectorAll('.s-idio button').forEach(bt => bt.addEventListener('click', () => { if (wrap.classList.contains('editing')) return; cambiarIdioma(bt.dataset.lang); }));
  const tb = wrap.querySelector('.s-tema');
  if (tb) {
    const ap = on => { wrap.classList.toggle('oscuro', on); tb.setAttribute('aria-pressed', on ? 'true' : 'false'); tb.setAttribute('aria-label', on ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'); tb.innerHTML = on ? '&#9728;' : '&#9790;'; };
    ap(wrap.classList.contains('oscuro'));
    tb.addEventListener('click', () => { const on = !wrap.classList.contains('oscuro'); ap(on); if (!wrap.classList.contains('editing')) { try { localStorage.setItem('sitio_tema:' + claveSitio(SITIO_ACT), on ? 'oscuro' : 'claro'); } catch (e) { } } });
  }
  const b = wrap.querySelector('.s-burger');
  if (b && nav) {
    b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 's-links');
    const links = wrap.querySelector('.s-links'); if (links) links.id = 's-links';
    const set = on => { nav.classList.toggle('open', on); b.setAttribute('aria-expanded', on ? 'true' : 'false'); };
    b.addEventListener('click', () => set(!nav.classList.contains('open')));
    wrap.querySelectorAll('.s-links a').forEach(a => a.addEventListener('click', () => set(false)));
    NAV_ACT = { nav, b, set };
    /* los oyentes del documento se registran UNA sola vez (antes se acumulaban 2 por cada cambio de página o de idioma) */
    if (!NAV_DOC) {
      NAV_DOC = true;
      document.addEventListener('keydown', ev => { const a = NAV_ACT; if (a && ev.key === 'Escape' && a.nav.classList.contains('open')) { a.set(false); a.b.focus(); } });
      document.addEventListener('click', ev => { const a = NAV_ACT; if (a && a.nav.classList.contains('open') && !ev.target.closest('.s-nav')) a.set(false); });
    }
  }
}
let NAV_ACT = null, NAV_DOC = false, IDI_DOC = false;

function aplicarFuentesYTitulo(d) {
  const pg = d._pag && (d.paginas || []).find(p => p.id === d._pag);
  document.title = (pg ? pg.nombre + ' · ' : '') + (d.sitio.nombre || 'Portafolio') + (!pg && d.sitio.titulo ? ' — ' + d.sitio.titulo : '');
}

/* Página independiente (la que se publica): dibuja en document.body.
   Rutas: #/slug (una página) y #/slug/sec-x (una sección de esa página). */
let RT = null;
function leerRuta(d) {
  let h = location.hash || ''; try { h = decodeURIComponent(h); } catch (e) { /* hash mal formado («#/%E0%A4%A»): se usa tal cual en vez de romper la página */ }
  const m = /^#\/([^\/]*)(?:\/(.+))?$/.exec(h);
  if (!m) return { id: '', sec: '', explicita: false };
  const p = (d.paginas || []).find(x => x.slug === m[1]);
  return { id: p ? p.id : '', sec: m[2] || '', explicita: true };
}
function irASeccion(sec, suave) {
  const el = sec && document.getElementById(sec);
  if (el) el.scrollIntoView({ behavior: suave ? 'smooth' : 'instant', block: 'start' });
  else window.scrollTo({ top: 0, behavior: suave ? 'smooth' : 'instant' });
}
function pintar(host, d, id, sec, opt) {
  limpiarTodo();
  const base = d.sitio.idiomaBase || 'es'; if (!LANG || !idiomasDe(d.sitio).includes(LANG)) LANG = idiomaInicial(d.sitio);
  d = vistaIdioma(d, LANG); document.documentElement.lang = LANG || base;
  const pg = id ? (d.paginas || []).find(p => p.id === id) : null;
  const v = Object.assign({}, d, { componentes: pg ? pg.componentes : d.componentes, _pag: pg ? pg.id : '' });
  setMedia(d.media);
  host.innerHTML = renderSitio(v, false);
  activar(host, false);
  aplicarFuentesYTitulo(v);
  if (RT) RT.act = v._pag;
  if (opt && opt.scroll !== false) {
    requestAnimationFrame(() => irASeccion(sec, false));
    if (sec) {                                   // el diseño se asienta (fuentes, imágenes): reajusta hasta que la persona mueva la página
      let quieto = true; const parar = () => { quieto = false; };
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => window.addEventListener(ev, parar, { once: true, passive: true }));
      [250, 700, 1400, 2400].forEach(t => setTimeout(() => { if (quieto) irASeccion(sec, false); }, t));
    }
  }
}
function cambiarPagina(id, sec) {
  if (!RT) return;
  const { host, d } = RT;
  if (id === RT.act) { irASeccion(sec, true); return; }
  if (RT.busy) return; RT.busy = true;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  host.classList.add('pg-out');
  setTimeout(() => {
    try { pintar(host, d, id, sec); }
    finally {                                          // si el dibujo falla, la navegación no se queda bloqueada
      host.classList.remove('pg-out'); if (!reduce) { host.classList.add('pg-in'); setTimeout(() => host.classList.remove('pg-in'), 650); }
      RT.busy = false;
    }
  }, reduce ? 0 : 260);
}
function hrefPagina(d, id, sec) {
  const p = id ? d.paginas.find(x => x.id === id) : null;
  return '#/' + (p ? p.slug : 'inicio') + (sec ? '/' + sec : '');
}
function montarPagina(host, d, opt) {
  opt = opt || {};
  d = normalizar(d);
  const r = leerRuta(d), prev = RT && RT.host === host ? RT : null;
  RT = { host, d, act: r.id, busy: false };
  pintar(host, d, r.id, r.sec, { scroll: !opt.silencioso && (!!r.sec || r.explicita) });
  if (!prev && !host._rutas) {
    host._rutas = true;
    window.addEventListener('hashchange', () => {
      if (!RT || RT.host !== host) return;
      if (location.hash && !/^#\//.test(location.hash)) return;
      const q = leerRuta(RT.d); cambiarPagina(q.id, q.sec);
    });
    host.addEventListener('click', ev => {
      if (!RT || RT.host !== host) return;
      const a = ev.target.closest && ev.target.closest('a[href^="#"]'); if (!a || ev.defaultPrevented) return;
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return;
      const h = a.getAttribute('href');
      if (/^#\//.test(h)) {                              // enlace a una página: gestionamos nosotros el cambio
        ev.preventDefault();
        if (location.hash !== h) { try { history.pushState(null, '', h); } catch (e) { location.hash = h; } }
        const q = leerRuta(RT.d); cambiarPagina(q.id, q.sec);
      } else if (h.length > 1 && RT.act) {               // sección dentro de una página que no es la principal
        const el = document.getElementById(h.slice(1));
        if (el) { ev.preventDefault(); try { history.replaceState(null, '', hrefPagina(RT.d, RT.act, h.slice(1))); } catch (e) {} el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }
    });
    window.addEventListener('popstate', () => { if (RT && RT.host === host && (!location.hash || /^#\//.test(location.hash))) { const q = leerRuta(RT.d); cambiarPagina(q.id, q.sec); } });
  }
  if (d.sitio.cortina && !opt.silencioso && !document.querySelector('.s-pre')) {
    const pre = document.createElement('div'); pre.className = 's-pre';
    pre.innerHTML = `<b>${esc(d.sitio.nombre || '')}</b><i></i>`; { const P = PALETAS[d.sitio.paleta] || PALETAS.calido; pre.style.setProperty('--ink', P.ink); pre.style.setProperty('--cream', P.cream); pre.style.setProperty('--warm', P.warm); }
    document.body.appendChild(pre);
    setTimeout(() => pre.classList.add('done'), 1300); setTimeout(() => pre.remove(), 2600);
  }
  return d;
}

/* ═══ SITIO ESTÁTICO PARA BUSCADORES ═══ */
function descripcionAuto(comps) {
  for (const c of comps || []) { const p = c.p || {};
    for (const k of ['texto', 'subtitulo', 'descripcion', 'resumen']) { const v = typeof p[k] === 'string' ? p[k].replace(/\*/g, '').replace(/\s+/g, ' ').trim() : ''; if (v.length >= 40 && !_noTxt(v)) return v.length > 155 ? v.slice(0, 155).replace(/\s+\S*$/, '') + '…' : v; } }
  const trozos = [];
  for (const c of comps || []) { const p = c.p || {}; for (const k of ['titulo', 'subtitulo', 'texto', 'descripcion']) { const v = typeof p[k] === 'string' ? p[k].replace(/\*/g, '').replace(/\s+/g, ' ').trim() : ''; if (v.length >= 12 && !_noTxt(v) && !trozos.includes(v)) trozos.push(v); } if (trozos.length >= 3) break; }
  const j = trozos.slice(0, 3).join(' · ');
  return j.length > 155 ? j.slice(0, 155).replace(/\s+\S*$/, '') + '…' : j;
}
/* ctx: { media, href(slug, lang), langs:[{code,href}], cur } */
function paginaEstatica(d, id, lang, ctx) {
  const dv = vistaIdioma(d, lang);
  const pg = id ? (dv.paginas || []).find(p => p.id === id) : null;
  const v = Object.assign({}, dv, { componentes: pg ? pg.componentes : dv.componentes, _pag: pg ? pg.id : '', _estatico: Object.assign({ cur: lang }, ctx) });
  setMedia(ctx.media); LANG = lang;
  let html = renderSitio(v, false);
  html = html.replace(/\b(href|data-href)="#\/([a-z0-9-]*)(?:\/([^"]*))?"/g, (m, a, slug, sec) => `${a}="${esc(ctx.href(slug === 'inicio' ? '' : slug, lang))}${sec ? '#' + sec : ''}"`);
  return { html, nombre: pg ? pg.nombre : (dv.sitio.nombreInicio || 'Inicio'), esInicio: !pg, sitio: dv.sitio, desc: (pg ? pg.descripcion : dv.sitio.descripcion) || '', tituloSEO: ((pg ? pg.tituloSEO : dv.sitio.tituloSEO) || '').trim(), descAuto: descripcionAuto(v.componentes) };
}
function activarEstatico(host, S) {
  SITIO_ACT = S; const wrap = host.querySelector('.site-wrap'); if (!wrap) return;
  if ((S.modoOscuro || 'no') !== 'no') wrap.classList.toggle('oscuro', temaInicial(S, false, false));
  activar(host, false);
  if (!IDI_DOC) { IDI_DOC = true; document.addEventListener('click', ev => { const a = ev.target.closest && ev.target.closest('.s-idio a'); if (a) { try { localStorage.setItem('sitio_idioma:' + claveSitio(SITIO_ACT), a.getAttribute('hreflang')); } catch (e) { } } }); }
}
G.SITIO = { FUENTES_LISTA, paginaEstatica, activarEstatico, descripcionAuto, IDIOMAS, recorrerTextos, unidadesTexto, vistaIdioma, aEnlace, tipoEnlace, safe, ARTE_NOMBRES, anclar, PALETAS, PAREJAS, O_FX, FUENTE_OPC, DEFS, CATS, ESTILO_DEF, ESTILO_CAMPOS: ESTILO_CAMPOS, SITIO_DEF, FUENTES, FONTS_URL, PLANTILLAS, GRAD,
  esc, uid, U, slug, listaPaginas, rutaDe, setMedia, estiloCampos, reproducir, nuevoComp, normalizar, externalizarMedia, gcMedia, migrarV1,
  renderSitio, renderComp, renderNav, renderPie, activar, activarComp, activarNav, limpiar, limpiarTodo, montarPagina, ancla, visible, aplicarFuentesYTitulo,
  claveSitio, ultimosDescartados: () => DESCARTADOS, SKINS, aplicarSkin, skinDe, guardarMiSkin, borrarMiSkin, O_ESQUINAS, O_DENSIDAD };
})(window);

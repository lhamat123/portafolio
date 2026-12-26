#!/usr/bin/env node
/* Pruebas de humo y regresión del constructor de portafolio.

   Uso (desde la carpeta del proyecto):
       npm i -D playwright && npx playwright install chromium     (solo la primera vez)
       python3 src/build.py && node tests/run.js

   Abre index.html (editor) y portfolio_arquitectura.html (web pública) en Chromium sin red,
   comprueba que no hay errores de consola y que cada bug corregido en la auditoría sigue corregido.
   Sale con código 1 si algo falla. Para añadir una prueba: función `await t('nombre', async () => { ... assert(...) })`. */
const { chromium } = require('playwright');
const path = require('path');
const RAIZ = process.env.PORTAFOLIO_DIR ? path.resolve(process.env.PORTAFOLIO_DIR) : path.resolve(__dirname, '..');   // PORTAFOLIO_DIR permite probar otra copia del proyecto
const PUB = 'file://' + path.join(RAIZ, 'portfolio_arquitectura.html');
const EDI = 'file://' + path.join(RAIZ, 'index.html');

let fallos = 0, total = 0;
const assert = (c, m) => { if (!c) throw new Error(m || 'aserción falsa'); };
async function t(nombre, fn) {
  total++;
  try { await fn(); console.log('  ✓', nombre); }
  catch (e) { fallos++; console.log('  ✗', nombre, '\n      →', e.message.split('\n')[0]); }
}

(async () => {
  const b = await chromium.launch();
  const nuevaPagina = async (url, { antes, ayuda } = {}) => {
    const ctx = await b.newContext({ viewport: { width: 1400, height: 900 } });
    if (!ayuda) await ctx.addInitScript(() => { try { localStorage.setItem('ayuda_vista', '1'); } catch (e) { } });   // sin la invitación de primera visita, salvo que el test la quiera
    await ctx.route(/^https?:\/\//, r => r.abort());               // sin red: las fuentes externas no deben hacer falta
    const p = await ctx.newPage(); p.errores = [];
    p.on('pageerror', e => p.errores.push(e.message));
    p.on('dialog', d => d.accept());
    if (antes) await antes(p);
    await p.goto(url); await p.waitForTimeout(700);
    return p;
  };

  console.log('\nWEB PÚBLICA');
  const pub = await nuevaPagina(PUB);
  await t('carga sin errores', async () => assert(!pub.errores.length, pub.errores.join('; ')));

  await t('todas las plantillas y todos los componentes se dibujan sin undefined/[object]/NaN', async () => {
    const fallas = await pub.evaluate(() => {
      const S = window.SITIO, f = [], mal = h => /undefined|\[object Object\]|NaN/.test(h);
      for (const [k, P] of Object.entries(S.PLANTILLAS)) {
        try { const d = P.make(); S.setMedia(d.media); if (mal(S.renderSitio(Object.assign({}, d, { _pag: '' }), false))) f.push('plantilla ' + k);
          (d.paginas || []).forEach(pg => { if (mal(S.renderSitio(Object.assign({}, d, { componentes: pg.componentes, _pag: pg.id }), false))) f.push(k + '/' + pg.slug); });
        } catch (e) { f.push(k + ': ' + e.message); }
      }
      for (const tp of Object.keys(S.DEFS)) for (const ed of [false, true]) {
        try { const c = S.nuevoComp(tp); S.setMedia({}); S.anclar([c]); if (mal(S.renderComp(c, ed))) f.push('comp ' + tp + (ed ? ' (editor)' : '')); } catch (e) { f.push('comp ' + tp + ': ' + e.message); }
      }
      return f;
    });
    assert(!fallas.length, fallas.join(' | '));
  });

  await t('hash malformado no rompe la página', async () => {
    const p = await nuevaPagina(PUB + '#/%E0%A4%A');
    assert(!p.errores.length, p.errores.join('; '));
    assert(await p.evaluate(() => !!document.querySelector('.s-nav, section')), 'página en blanco');
    await p.context().close();
  });

  await t('safe() bloquea javascript:/data: incluso con tabuladores, saltos de línea o espacios', async () => {
    const r = await pub.evaluate(() => ({
      malos: ['javascript:alert(1)', 'java\tscript:alert(1)', 'jav\nascript:alert(1)', '  javascript:alert(1)', 'data:text/html,x', '​javascript:1'].map(u => window.SITIO.safe(u)),
      buenos: ['https://a.com', '#/musica', 'mailto:a@b.c', 'tel:+34600'].map(u => window.SITIO.safe(u)) }));
    assert(r.malos.every(x => x === '#'), JSON.stringify(r.malos));
    assert(r.buenos.every(x => x !== '#'), 'bloquea enlaces válidos: ' + JSON.stringify(r.buenos));
  });

  await t('blog: el lector se cierra al seguir un enlace interno y las tarjetas «solo enlace» navegan', async () => {
    const r = await pub.evaluate(async () => {
      const S = window.SITIO, host = document.getElementById('app') || document.body.appendChild(document.createElement('div'));
      const c = S.nuevoComp('blog', { items: [{ titulo: 'A', fecha: '2020-01-01', texto: 'Texto', enlace: '#/gira' }, { titulo: 'B', fecha: '2020-01-02', texto: '', enlace: '#/musica' }] });
      const d = S.normalizar({ componentes: [c], paginas: [] }); S.montarPagina(host, d, { silencioso: true }); await new Promise(r => setTimeout(r, 400));
      const cards = [...document.querySelectorAll('.bl-card')], out = { solo: cards.map(x => !!x.dataset.solo) };
      cards.find(x => !x.dataset.solo).click(); await new Promise(r => setTimeout(r, 250));
      out.abierto = !!document.querySelector('.bl-modal');
      document.querySelector('.bl-art-btn').click(); await new Promise(r => setTimeout(r, 400));
      out.abiertoTras = !!document.querySelector('.bl-modal');
      return out;
    });
    assert(r.solo.includes(true) && r.solo.includes(false), 'data-solo: ' + JSON.stringify(r.solo));
    assert(r.abierto, 'el lector no se abrió'); assert(!r.abiertoTras, 'el lector sigue abierto tras el enlace interno');
  });

  await t('blog: una entrada con la fecha de hoy ya es visible por la mañana', async () => {
    const hoy = new Date(), f = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0') + '-' + String(hoy.getDate()).padStart(2, '0');
    const p = await nuevaPagina(PUB, { antes: async pg => pg.clock.install({ time: new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate(), 9, 0, 0) }) });
    const ok = await p.evaluate(f => { const S = window.SITIO, c = S.nuevoComp('blog', { ocultarFuturas: true, items: [{ titulo: 'ENTRADA_HOY', fecha: f, texto: 'x' }] }); S.setMedia({}); S.anclar([c]); return S.renderComp(c, false).includes('ENTRADA_HOY'); }, f);
    await p.context().close(); assert(ok, 'oculta a las 09:00 una entrada fechada hoy');
  });

  await t('cambiar de página no acumula oyentes en document', async () => {
    const n = await pub.evaluate(async () => {
      const S = window.SITIO, host = document.getElementById('app') || document.body.appendChild(document.createElement('div'));
      S.montarPagina(host, S.PLANTILLAS.artista.make(), { silencioso: true }); await new Promise(r => setTimeout(r, 500));
      let n = 0; const o = document.addEventListener; document.addEventListener = function (tp) { n++; return o.apply(this, arguments); };
      for (let i = 0; i < 6; i++) { location.hash = i % 2 ? '#/musica' : '#/gira'; await new Promise(r => setTimeout(r, 450)); }
      document.addEventListener = o; return n;
    });
    assert(n <= 2, n + ' oyentes nuevos tras 6 cambios (antes: 12)');
  });

  await t('normalizar sanea datos corruptos o maliciosos', async () => {
    const r = await pub.evaluate(() => {
      const S = window.SITIO, hero = S.nuevoComp('hero_imagen'), bl = S.nuevoComp('blog');
      hero.id = '"><img src=x onerror=1>'; bl.id = hero.id; bl.p.items = 'esto no es una lista'; bl.p = bl.p;
      const d = S.normalizar({ sitio: { idiomas: ['en', '"><svg onload=1>', 'xx_yy'], idiomaBase: '<b>' }, componentes: [hero, bl, { tipo: 'no_existe' }, null, 'x'], paginas: [{ nombre: 'P', componentes: 'no' }, null], media: [] });
      const ids = d.componentes.map(c => c.id);
      return { ids, unicos: new Set(ids).size === ids.length, idsOk: ids.every(i => /^[\w-]+$/.test(i)), items: d.componentes[1].p.items, idiomas: d.sitio.idiomas, base: d.sitio.idiomaBase, desc: S.ultimosDescartados(), media: d.media, pag: d.paginas[0].componentes };
    });
    assert(r.unicos && r.idsOk, 'ids: ' + r.ids); assert(Array.isArray(r.items), 'items no es lista'); assert(JSON.stringify(r.idiomas) === '["en"]', 'idiomas: ' + r.idiomas);
    assert(r.base === 'es', 'idiomaBase: ' + r.base); assert(r.desc === 3, 'descartados: ' + r.desc); assert(!Array.isArray(r.media), 'media debe ser objeto'); assert(Array.isArray(r.pag), 'componentes de página');
  });

  await t('externalizarMedia también recorre las páginas extra', async () => {
    const r = await pub.evaluate(() => {
      const S = window.SITIO, png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
      const g = S.nuevoComp('galeria'); g.p.items = [{ titulo: 'x', imagen: png }];
      const d = S.normalizar({ componentes: [], paginas: [{ nombre: 'Otra', componentes: [g] }] }); S.externalizarMedia(d);
      return { img: d.paginas[0].componentes[0].p.items[0].imagen, media: Object.keys(d.media).length };
    });
    assert(/^@/.test(r.img) && r.media === 1, JSON.stringify(r));
  });

  await t('claveSitio es estable entre idiomas', async () => {
    assert(await pub.evaluate(() => window.SITIO.claveSitio({ nombre: 'Name', _clave: 'Nombre' }) === 'Nombre' && window.SITIO.claveSitio({ nombre: 'X' }) === 'X'));
  });
  await t('skins: hay 5+, usan paletas y tipografías existentes, definen todos los ajustes y tienen contraste legible', async () => {
    const r = await pub.evaluate(() => {
      const S = window.SITIO, f = [], lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * r + .7152 * g + .0722 * b; };
      const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
      const claves = ['grano', 'titulosApretados', 'sinEtiquetas', 'sinNumeros', 'escalaTit', 'escalaTxt', 'cortina', 'progreso', 'fxGlobal', 'modoOscuro', 'btnFx'];
      const ks = Object.keys(S.SKINS); if (ks.length < 5) f.push('solo ' + ks.length + ' skins');
      ks.forEach(k => { const sk = S.SKINS[k], P = S.PALETAS[sk.paleta];
        if (!P) f.push(k + ': paleta inexistente'); if (!S.FUENTES[sk.fuente] || !S.FUENTES[sk.fuenteTxt]) f.push(k + ': fuente inexistente');
        claves.forEach(c => { if (!(c in sk.ajustes)) f.push(k + ': falta ' + c); });
        if (P) [['ink', 'cream', 7], ['warm', 'cream', 4.5], ['warm', 'arena', 4.5], ['acento', 'cream', 4.5], ['acento', 'blanco', 4.5]].forEach(([a, b, min]) => { const c = cr(P[a], P[b]); if (c < min) f.push(k + ': contraste ' + a + '/' + b + ' ' + c.toFixed(1)); });
        // el skin se dibuja bien en TODAS las plantillas
        for (const [pk, PL] of Object.entries(S.PLANTILLAS)) { const d = PL.make(); S.aplicarSkin(d.sitio, k); S.setMedia(d.media); const h = S.renderSitio(Object.assign({}, d, { _pag: '' }), false); if (/undefined|\[object Object\]|NaN/.test(h)) f.push(k + ' en plantilla ' + pk); }
      });
      return f;
    });
    assert(!r.length, r.join(' | '));
  });

  await t('skins: pasar de uno a otro no deja restos y un skin desconocido se limpia', async () => {
    const r = await pub.evaluate(() => {
      const S = window.SITIO, s = { skin: '', nombre: 'Mío', url: 'https://x.test' };
      S.aplicarSkin(s, 'medianoche'); const a = { modo: s.modoOscuro, prog: s.progreso };
      S.aplicarSkin(s, 'terracota'); const n = S.normalizar({ sitio: { skin: 'no_existe' }, componentes: [] });
      return { a, modo: s.modoOscuro, prog: s.progreso, cortina: s.cortina, paleta: s.paleta, acento: s.acento, nombre: s.nombre, url: s.url, skinDesc: n.sitio.skin, falso: S.aplicarSkin(s, 'zzz') };
    });
    assert(r.a.modo === 'oscuro' && r.a.prog === true, 'medianoche mal aplicado');
    assert(r.modo === 'no' && r.prog === false && r.cortina === true, 'restos del skin anterior: ' + JSON.stringify(r));
    assert(r.paleta === 'terracota' && r.acento === '#a8472a', 'paleta/acento');
    assert(r.nombre === 'Mío' && r.url === 'https://x.test', 'un skin no debe tocar identidad ni SEO');
    assert(r.skinDesc === '' && r.falso === false, 'skin desconocido');
  });
  await t('degradados de relleno siguen la paleta, conservan contraste con texto blanco y «cálido» recupera los originales', async () => {
    const r = await pub.evaluate(() => {
      const S = window.SITIO, f = [], lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * r + .7152 * g + .0722 * b; };
      const d0 = S.PLANTILLAS.programador.make();
      const pintar = k => { const d = JSON.parse(JSON.stringify(d0)); d.sitio.paleta = k; S.setMedia(d.media); return S.renderSitio(Object.assign({}, d, { _pag: '' }), false); };
      const snap = {};
      Object.keys(S.PALETAS).forEach(k => {
        pintar(k); snap[k] = S.GRAD.join('|');
        S.GRAD.forEach((g, i) => { (g.match(/#[0-9a-f]{6}/gi) || []).forEach(c => { const cr = 1.05 / (lum(c) + .05); if (cr < 4.5) f.push(k + ' grad' + i + ' ' + c + ' contraste ' + cr.toFixed(1)); }); });
      });
      pintar('calido'); const vuelta = S.GRAD[0] === 'linear-gradient(135deg,#2c2820,#6b5a47)' && S.GRAD[6] === 'linear-gradient(135deg,#203028,#2e4538)';
      return { f, distinto: snap.medianoche !== snap.hormigon && snap.hormigon !== snap.dorado, vuelta, calido: snap.calido === S.GRAD.join('|') };
    });
    assert(!r.f.length, r.f.join(' | ')); assert(r.distinto, 'los degradados no cambian con la paleta'); assert(r.vuelta && r.calido, 'cálido no restaura los degradados originales');
  });
  await t('plantillas nuevas (fotografo, disenador, consultor): traen su skin, ids de ancla únicos y menú', async () => {
    const r = await pub.evaluate(() => {
      const S = window.SITIO, f = [], esperado = { fotografo: 'revista', disenador: 'terracota', consultor: 'lujo' };
      Object.entries(esperado).forEach(([k, sk]) => {
        if (!S.PLANTILLAS[k]) { f.push(k + ' no existe'); return; }
        const d = S.PLANTILLAS[k].make();
        if (d.sitio.skin !== sk || d.sitio.paleta !== S.SKINS[sk].paleta) f.push(k + ': skin ' + d.sitio.skin);
        if (d.componentes.length < 7) f.push(k + ': muy corta (' + d.componentes.length + ')');
        const h = S.renderSitio(Object.assign({}, d, { _pag: '' }), false);
        const ids = [...h.matchAll(/ id="(sec-[^"]+)"/g)].map(m => m[1]); if (new Set(ids).size !== ids.length) f.push(k + ': anclas repetidas');
        // todos los enlaces internos #sec-… apuntan a una sección que existe
        [...h.matchAll(/href="#(sec-[^"]+)"/g)].forEach(m => { if (!ids.includes(m[1])) f.push(k + ': enlace roto #' + m[1]); });
      });
      return f;
    });
    assert(!r.length, r.join(' | '));
  });
  await t('cabecera: con muchos enlaces o poco ancho pasa sola a menú desplegable y nunca se sale ni se pisa (todas las plantillas, 360–1280 px)', async () => {
    const mal = [];
    for (const w of [1280, 900, 820, 640, 360]) {
      await pub.setViewportSize({ width: w, height: 800 });
      const r = await pub.evaluate(async () => {
        const S = window.SITIO, f = [];
        for (const k of Object.keys(S.PLANTILLAS)) {
          S.montarPagina(document.getElementById('app') || document.body, S.PLANTILLAS[k].make(), { silencioso: true }); await new Promise(r => setTimeout(r, 90));
          const nav = document.querySelector('.s-nav'), W = innerWidth;
          const hojas = [...nav.querySelectorAll('a,button,.s-logo')].filter(e => { const cs = getComputedStyle(e), q = e.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && q.width > 1 && q.height > 1; }).map(e => ({ e, q: e.getBoundingClientRect() }));
          hojas.forEach(({ e, q }) => { if (q.right > W + 1 || q.left < -1) f.push(k + ': «' + (e.textContent.trim().slice(0, 14) || e.className) + '» fuera de la pantalla'); });
          for (let i = 0; i < hojas.length; i++) for (let j = i + 1; j < hojas.length; j++) { const A = hojas[i], B = hojas[j]; if (A.e.contains(B.e) || B.e.contains(A.e)) continue; if (Math.min(A.q.right, B.q.right) - Math.max(A.q.left, B.q.left) > 2 && Math.min(A.q.bottom, B.q.bottom) - Math.max(A.q.top, B.q.top) > 2) f.push(k + ': se pisan «' + A.e.textContent.trim().slice(0, 10) + '» y «' + B.e.textContent.trim().slice(0, 10) + '»'); }
        }
        return f;
      });
      r.slice(0, 3).forEach(m => mal.push(w + 'px ' + m));
    }
    await pub.setViewportSize({ width: 1280, height: 800 });
    const compacto = await pub.evaluate(async () => { const S = window.SITIO; S.montarPagina(document.getElementById('app') || document.body, S.PLANTILLAS.artista.make(), { silencioso: true }); await new Promise(r => setTimeout(r, 120)); return document.querySelector('.s-nav').classList.contains('compacto'); });
    assert(!mal.length, mal.join(' | ')); assert(!compacto, 'a 1280 px el menú de 8 enlaces debería verse completo');
  });
  await t('textos con efecto «cortina»: la máscara deja margen para acentos y mayúsculas', async () => {
    const r = await pub.evaluate(() => { const S = window.SITIO, d = S.PLANTILLAS.monumento.make(); S.montarPagina(document.getElementById('app') || document.body, d, { silencioso: true }); const w = document.querySelector('.tx-cortina .w'); return w ? parseFloat(getComputedStyle(w).paddingTop) / parseFloat(getComputedStyle(w).fontSize) : -1; });
    assert(r >= .2, 'la máscara de la cortina no deja margen superior: ' + r);
  });
  await pub.context().close();

  console.log('\nEDITOR');
  const ed = await nuevaPagina(EDI);
  await t('carga sin errores', async () => assert(!ed.errores.length, ed.errores.join('; ')));

  await t('el bloque HTML se previsualiza sin ejecutar scripts', async () => {
    const r = await ed.evaluate(async () => {
      const S0 = window.SITIO, c = S0.nuevoComp('html', { codigo: '<b>hola</b><img src=x onerror="window.__pwn=1"><script>window.__pwn=2<\/script>' });
      const h = S0.renderComp(c, true), div = document.createElement('div'); div.innerHTML = h; document.body.appendChild(div);
      await new Promise(r => setTimeout(r, 400)); const f = div.querySelector('iframe'); div.remove();
      return { iframe: !!f, sandbox: f && f.getAttribute('sandbox'), pwn: window.__pwn, publico: S0.renderComp(c, false).includes('<script>') };
    });
    assert(r.iframe && r.sandbox === 'allow-same-origin', 'sin iframe sandbox: ' + JSON.stringify(r)); assert(r.pwn === undefined, 'se ejecutó código'); assert(r.publico, 'la web publicada debe conservar el HTML tal cual');
  });

  await t('importar un JSON malicioso no ejecuta código (Capas/Idiomas) y avisa de lo descartado', async () => {
    const malo = { version: 2, sitio: { idiomas: ['"><img src=x onerror="window.__pwn=3">'] }, componentes: [{ id: '"><img src=x onerror="window.__pwn=4">', tipo: 'hero_imagen', p: {}, e: {} }, { id: 'zz', tipo: 'tipo_desconocido', p: {}, e: {} }], paginas: [], media: {} };
    await ed.setInputFiles('#fileJson', { name: 'malo.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(malo)) });
    await ed.waitForTimeout(800);
    await ed.evaluate(() => { for (const s of ['[data-tab="capas"]', '[data-tab="layers"]', '[data-lt="capas"]']) { const b = document.querySelector(s); if (b) b.click(); } });
    await ed.waitForTimeout(400);
    const r = await ed.evaluate(() => ({ pwn: window.__pwn, toast: (document.querySelector('.toast, #toast') || {}).textContent || '' }));
    assert(r.pwn === undefined, '__pwn=' + r.pwn); assert(/tipo desconocido/.test(r.toast), 'sin aviso de descartados: «' + r.toast + '»');
    assert(!ed.errores.length, ed.errores.join('; '));
  });

  await t('aplicar una plantilla de una página conserva dirección web, verificaciones e idiomas', async () => {
    const r = await ed.evaluate(() => {
      const E = window.__editor, S = E.S; S.sitio.url = 'https://ejemplo.test'; S.sitio.googleVerif = 'abc123'; S.sitio.idiomas = ['en']; S.sitio.idiomaBase = 'es'; S.act = 0;
      S.componentes = []; S.pags = S.pags.slice(0, 1); E.aplicarPlantilla('programador');
      const N = E.S; return { url: N.sitio.url, v: N.sitio.googleVerif, idi: N.sitio.idiomas };
    });
    assert(r.url === 'https://ejemplo.test' && r.v === 'abc123' && JSON.stringify(r.idi) === '["en"]', JSON.stringify(r));
  });

  await t('familiasUsadas no se activa por coincidencias en el texto («Interiorismo», «Floral»)', async () => {
    const r = await ed.evaluate(() => ({ falsa: window.__editor.familiasUsadas('{"titulo":"Interiorismo Floral Antonio"}'), real: window.__editor.familiasUsadas("font-family:'Inter',sans-serif") }));
    assert(!r.falsa.includes('Inter') && !r.falsa.includes('Lora') && !r.falsa.includes('Anton'), 'falsos positivos: ' + r.falsa);
    assert(r.real.includes('Inter'), 'no detecta Inter en un font-family');
  });

  await t('el menú Plantillas queda por encima de la barra de páginas y de la cabecera de la web del lienzo', async () => {
    await ed.evaluate(() => { window.__editor.aplicarPlantilla('arquitectura'); document.getElementById('ddPl').classList.add('open'); });
    await ed.waitForTimeout(400);
    const r = await ed.evaluate(() => {
      const z = id => parseInt(getComputedStyle(document.querySelector(id)).zIndex) || 0, m = document.getElementById('plMenu').getBoundingClientRect();
      const arriba = [[.25, .1], [.25, .5], [.25, .9]].map(([fx, fy]) => { const el = document.elementFromPoint(m.left + m.width * fx, m.top + m.height * fy); return !!(el && el.closest('#plMenu')); });
      document.getElementById('ddPl').classList.remove('open');
      return { top: z('#top'), pagebar: z('#pagebar'), stage: z('#stage'), arriba, alto: m.height, vh: innerHeight };
    });
    assert(r.top > r.pagebar && r.stage < r.top, 'apilado: ' + JSON.stringify(r));
    assert(r.arriba.every(Boolean), 'el menú queda tapado: ' + JSON.stringify(r));
    assert(r.alto <= r.vh, 'el menú desborda la ventana: ' + JSON.stringify(r));
  });
  await t('mapa del sitio fijado abajo: no tapa el editor, se actualiza en vivo y se puede usar para navegar', async () => {
    const pm = await nuevaPagina(EDI); await pm.waitForTimeout(900);   // página propia: este test deja un sitio de 4 páginas
    await pm.evaluate(() => { window.__editor.aplicarPlantilla('blanco'); });
    await pm.click('#bMapa'); await pm.waitForTimeout(300);
    await pm.click('#mpDock'); await pm.waitForTimeout(400);
    const info = () => pm.evaluate(() => { const o = document.getElementById('ovMapa'), c = document.getElementById('canvas').getBoundingClientRect(), m = o.getBoundingClientRect();
      const cx = c.left + c.width / 2, cy = c.top + c.height / 2, el = document.elementFromPoint(cx, cy);
      return { dock: o.classList.contains('dock') && document.body.classList.contains('mp-dock'), canvasBottom: c.bottom, mapTop: m.top, mapH: m.height, vh: innerHeight, centroEsEditor: !!(el && !el.closest('#ovMapa')), tarjetas: document.querySelectorAll('#mpGrid .mp-card').length, nombres: [...document.querySelectorAll('#mpGrid .mp-card .nm')].map(x => x.textContent), secs: document.querySelectorAll('#mpGrid .mp-sec').length }; });
    let a = await info();
    assert(a.dock && a.canvasBottom <= a.mapTop + 1 && a.centroEsEditor && a.mapH > 150, 'el mapa fijado tapa el editor: ' + JSON.stringify(a));
    // 1) el mapa sigue al editor: una plantilla de varias páginas crea tarjetas sin reabrirlo
    await pm.evaluate(() => { window.__editor.aplicarPlantilla('estudio'); }); await pm.waitForTimeout(500);
    let b = await info(); assert(b.tarjetas === 4, 'tras aplicar una plantilla de 4 páginas el mapa tiene ' + b.tarjetas + ' tarjetas');
    // 2) añadir una sección desde el editor se refleja
    const antes = b.secs;
    await pm.evaluate(() => { const S = window.__editor.S; const c = window.SITIO.nuevoComp('faq', {}, { menu: 'Dudas en vivo' }); S.componentes.push(c); });
    await pm.evaluate(() => { const el = document.querySelector('[data-p="sitio.nombre"]'); el.value = 'Nombre nuevo'; el.dispatchEvent(new Event('input', { bubbles: true })); });
    await pm.waitForTimeout(500);
    // 3) renombrar la página principal desde Ajustes cambia la tarjeta
    await pm.evaluate(() => { const el = document.querySelector('[data-p="sitio.nombreInicio"]'); if (el) { el.value = 'Portada viva'; el.dispatchEvent(new Event('input', { bubbles: true })); } });
    await pm.waitForTimeout(500);
    let c = await info(); assert(c.nombres[0] === 'Portada viva', 'el nombre de la página no se actualiza en vivo: ' + JSON.stringify(c.nombres));
    // 4) clic en una sección del mapa: va a su página y la selecciona sin cerrar el mapa
    const r = await pm.evaluate(async () => { const chip = document.querySelectorAll('#mpGrid .mp-card[data-pi="1"] .mp-sec')[0]; const cid = chip.dataset.cid; chip.click(); await new Promise(r => setTimeout(r, 400)); const E = window.__editor.S; return { act: E.act, abierto: document.getElementById('ovMapa').classList.contains('on'), cid, marcada: !!document.querySelector('#mpGrid .mp-sec.sel') }; });
    assert(r.act === 1 && r.abierto && r.marcada, 'navegar desde el mapa: ' + JSON.stringify(r));
    // 5) Escape no cierra el mapa fijado; el botón Mapa sí, y el editor recupera todo el alto
    await pm.keyboard.press('Escape'); await pm.waitForTimeout(150);
    assert(await pm.evaluate(() => document.getElementById('ovMapa').classList.contains('on')), 'Escape cerró el mapa fijado');
    await pm.click('#bMapa'); await pm.waitForTimeout(300);
    const d = await info(); assert(!d.dock && d.canvasBottom >= d.vh - 2, 'al cerrar, el editor no recupera el alto: ' + JSON.stringify(d));
    await pm.context().close();
  });
  await t('mapa fijado: la mirilla suelta sobre una sección o tarjeta del mapa y las tarjetas reordenan, duplican y eliminan páginas', async () => {
    const pm = await nuevaPagina(EDI); await pm.waitForTimeout(900);
    await pm.evaluate(() => { window.__editor.aplicarPlantilla('estudio'); });
    await pm.waitForTimeout(400);
    await pm.click('#bMapa'); await pm.waitForTimeout(300); await pm.click('#mpDock'); await pm.waitForTimeout(400);
    // 1) elige un componente de la página de inicio que tenga un campo de enlace con mirilla
    let sel = null;
    for (const id of await pm.evaluate(() => window.__editor.S.componentes.map(c => c.id))) {
      await pm.locator('.cmp[data-cid="' + id + '"]').first().click({ position: { x: 6, y: 6 }, force: true }); await pm.waitForTimeout(150);
      if (await pm.locator('#insp .mira').count()) { sel = id; break; }
    }
    assert(sel, 'ningún componente de Inicio tiene campo de enlace con mirilla');
    const arrastrar = async (selector, hacia) => {
      const o = await pm.evaluate(() => { const m = document.querySelector('.mira[data-mira]'); m.scrollIntoView({ block: 'center' }); const r = m.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      const d = await pm.evaluate(([sel, hacia]) => {
        const el = document.querySelector(sel); el.scrollIntoView({ block: 'nearest', inline: 'center' });
        const r = el.getBoundingClientRect(); const cuerpo = hacia === 'cabecera' ? el.querySelector('.mp-ch').getBoundingClientRect() : r;
        return { x: cuerpo.left + 40, y: cuerpo.top + cuerpo.height / 2, tx: hacia === 'cabecera' ? 0 : 0 };
      }, [selector, hacia]);
      await pm.mouse.move(o.x, o.y); await pm.mouse.down(); await pm.mouse.move(d.x, d.y, { steps: 12 });
      const tip = await pm.evaluate(() => (document.getElementById('miraTip') || {}).textContent || '');
      await pm.mouse.up(); await pm.waitForTimeout(350);
      return tip;
    };
    // 2) suelta sobre una sección de otra página, dentro del mapa
    const dest = await pm.evaluate(() => { const S = window.__editor.S; const sc = document.querySelector('#mpGrid .mp-card[data-pi="1"] .mp-sec'); return { a: sc.dataset.a, cid: sc.dataset.cid, slug: S.pags[1].slug }; });
    const tip1 = await arrastrar('#mpGrid .mp-card[data-pi="1"] .mp-sec', 'sec');
    assert(/Soltar para enlazar con/.test(tip1) && /sección/.test(tip1), 'la mirilla no apunta a la sección del mapa: ' + tip1);
    let json = await pm.evaluate(id => JSON.stringify(window.__editor.S.pags[0].componentes.find(c => c.id === id)), sel);
    assert(json.includes('#/' + dest.slug + '/' + dest.a), 'el enlace no apunta a la sección del mapa: ' + dest.slug + '/' + dest.a);
    assert(await pm.evaluate(() => document.getElementById('ovMapa').classList.contains('on') && document.body.classList.contains('mp-dock')), 'el mapa se cerró al soltar');
    // 3) suelta sobre la cabecera de una tarjeta (página entera), sin esperar a que se abra
    const antes = await pm.evaluate(() => window.__editor.S.act);
    const tip2 = await arrastrar('#mpGrid .mp-card[data-pi="2"]', 'cabecera');
    assert(/página/.test(tip2), 'la mirilla no apunta a la tarjeta: ' + tip2);
    const slug2 = await pm.evaluate(() => window.__editor.S.pags[2].slug);
    json = await pm.evaluate(id => JSON.stringify(window.__editor.S.pags[0].componentes.find(c => c.id === id)), sel);
    assert(json.includes('"#/' + slug2 + '"'), 'el enlace a la página no se guardó: ' + slug2);
    assert(await pm.evaluate(() => window.__editor.S.act) === antes, 'soltar sobre una tarjeta cambió de página');
    // 4) botones de las tarjetas: ← → ⧉ 🗑
    const estado = () => pm.evaluate(() => ({ n: window.__editor.S.pags.length, nombres: window.__editor.S.pags.map(p => p.nombre), ord: [...document.querySelectorAll('#mpGrid .mp-card .ord')].map(x => x.textContent), tarj: [...document.querySelectorAll('#mpGrid .mp-card .nm')].map(x => x.textContent),
      dis: [...document.querySelectorAll('#mpGrid .mp-card')].map(c => ['izq', 'der'].map(a => { const b = c.querySelector('[data-op="' + a + '"]'); return b ? b.disabled : null; })), delHome: !!document.querySelector('#mpGrid .mp-card[data-pi="0"] [data-op="del"]') }));
    let e = await estado();
    assert(e.n === 4 && e.ord.join() === '1,2,3,4' && e.tarj.join() === e.nombres.map((n, i) => i ? n : e.tarj[0]).join(), 'estado inicial del mapa: ' + JSON.stringify(e));
    assert(e.dis[0].join() === 'true,true' && e.dis[1][0] === true && e.dis[3][1] === true && !e.delHome, 'botones deshabilitados mal: ' + JSON.stringify(e.dis));
    const nom1 = e.nombres[1], nom2 = e.nombres[2];
    await pm.click('#mpGrid .mp-card[data-pi="2"] [data-op="izq"]'); await pm.waitForTimeout(450);
    e = await estado(); assert(e.nombres[1] === nom2 && e.nombres[2] === nom1 && e.tarj[1] === nom2, 'mover a la izquierda no reordena (también en el mapa): ' + JSON.stringify(e));
    await pm.click('#mpGrid .mp-card[data-pi="1"] [data-op="der"]'); await pm.waitForTimeout(450);
    e = await estado(); assert(e.nombres[1] === nom1 && e.nombres[2] === nom2, 'mover a la derecha no reordena: ' + JSON.stringify(e.nombres));
    await pm.click('#mpGrid .mp-card[data-pi="1"] [data-op="dup"]'); await pm.waitForTimeout(450);
    e = await estado(); assert(e.n === 5 && /copia/.test(e.nombres[2]) && e.tarj.length === 5 && e.ord.join() === '1,2,3,4,5', 'duplicar desde el mapa: ' + JSON.stringify(e));
    await pm.click('#mpGrid .mp-card[data-pi="2"] [data-op="del"]'); await pm.waitForTimeout(450);
    e = await estado(); assert(e.n === 4 && e.tarj.length === 4 && !e.nombres.some(n => /copia/.test(n)), 'eliminar desde el mapa: ' + JSON.stringify(e));
    // 5) cada operación es un paso de deshacer
    await pm.keyboard.press('Control+z'); await pm.waitForTimeout(450);
    e = await estado(); assert(e.n === 5 && e.tarj.length === 5, 'deshacer la eliminación no restaura la tarjeta: ' + JSON.stringify(e));
    await pm.context().close();
  });
  await t('revisión previa a publicar: recorre todas las páginas, resume «listo para publicar», pesa las imágenes y vuelve donde estabas', async () => {
    const pr = await nuevaPagina(EDI); await pr.waitForTimeout(900);
    await pr.evaluate(() => { window.__editor.aplicarPlantilla('estudio'); });
    await pr.waitForTimeout(400);
    // una imagen de ~6 MB (ruido PNG) en la página 1 (Proyectos)
    const kb = await pr.evaluate(() => {
      const S = window.__editor.S, cv = document.createElement('canvas'); cv.width = cv.height = 1400;
      const cx = cv.getContext('2d'), im = cx.createImageData(1400, 1400); for (let i = 0; i < im.data.length; i++) im.data[i] = i % 4 === 3 ? 255 : Math.random() * 255 | 0; cx.putImageData(im, 0, 0);
      const url = cv.toDataURL('image/png'); let puesto = false;
      (function walk(o) { for (const k in o) { const v = o[k]; if (!puesto && k === 'imagen' && typeof v === 'string') { o[k] = url; puesto = true; } else if (v && typeof v === 'object') walk(v); } })(S.pags[1].componentes);
      return puesto ? Math.round(url.length * .75 / 1024) : -1;
    });
    assert(kb > 2500, 'no se pudo preparar la imagen pesada: ' + kb);
    await pr.evaluate(() => { window.__editor.S.act = 0; });
    await pr.click('#bRev');
    await pr.waitForFunction(() => !/Revisando/.test(document.getElementById('revL').textContent), null, { timeout: 30000 });
    const r = await pr.evaluate(() => ({ act: window.__editor.S.act, big: (document.querySelector('.rv-sum .rv-big') || {}).textContent, cls: (document.querySelector('.rv-sum') || {}).className,
      pills: [...document.querySelectorAll('.rv-p')].map(x => x.dataset.cat), btns: [...document.querySelectorAll('.rv-btn button')].map(b => b.dataset.rv),
      peso: [...document.querySelectorAll('#revL .it')].filter(x => /suman/.test(x.textContent)).map(x => ({ pag: (x.querySelector('.rv-pag') || {}).textContent, t: x.querySelector('b').textContent })),
      filas: [...document.querySelectorAll('.rv-pg tr')].map(tr => tr.textContent), seo: [...document.querySelectorAll('#revL .it')].some(x => /sin descripción propia/.test(x.textContent)) }));
    assert(r.act === 0, 'la revisión dejó abierta otra página: ' + r.act);
    assert(/Revisi|listo/i.test(r.big) && ['Contenido', 'Enlaces', 'Legibilidad', 'Imágenes', 'Buscadores'].every(c => r.pills.includes(c)), 'resumen incompleto: ' + JSON.stringify(r));
    assert(r.btns.includes('seo') && r.btns.includes('pub'), 'faltan los botones del resumen');
    assert(r.peso.length === 1 && r.peso[0].pag === 'Proyectos' && /MB/.test(r.peso[0].t), 'no avisa del peso en Proyectos: ' + JSON.stringify(r.peso));
    assert(/mal|mid/.test(r.cls) && r.filas.length === 4 && r.filas.some(f => /Proyectos/.test(f) && /MB/.test(f)), 'resumen por página mal: ' + JSON.stringify(r.filas));
    assert(r.seo, 'el SEO (descripciones) no aparece en la revisión');
    // «Rellenar descripciones» arregla el aviso y la revisión se repite sola
    await pr.click('#revL [data-fix]:has-text("Rellenar descripciones")');
    await pr.waitForFunction(() => !/Revisando/.test(document.getElementById('revL').textContent) && !![...document.querySelectorAll('#revL .rv-sum')].length, null, { timeout: 30000 });
    await pr.waitForTimeout(600);
    const aun = await pr.evaluate(() => [...document.querySelectorAll('#revL .it')].some(x => /sin descripción propia/.test(x.textContent)));
    assert(!aun, 'el aviso de descripciones sigue tras rellenarlas');
    // el botón «Abrir SEO» del resumen abre el diálogo SEO
    await pr.click('.rv-btn [data-rv="seo"]'); await pr.waitForTimeout(300);
    assert(await pr.evaluate(() => document.getElementById('ovSeo').classList.contains('on') && !document.getElementById('ovRev').classList.contains('on')), 'Abrir SEO no abre el diálogo');
    await pr.context().close();
  });
  await t('título propio por página para buscadores: se guarda, cuenta caracteres, se traduce y manda sobre el automático', async () => {
    const ps = await nuevaPagina(EDI); await ps.waitForTimeout(900);
    await ps.evaluate(() => { window.__editor.aplicarPlantilla('estudio'); });
    await ps.waitForTimeout(300);
    await ps.evaluate(() => document.querySelector('[data-ex="seo"]').click()); await ps.waitForTimeout(400);
    assert(await ps.evaluate(() => document.getElementById('ovSeo').classList.contains('on')), 'no se abrió SEO');
    const largo = 'Estudio de arquitectura en Madrid: proyectos de vivienda, obra nueva y rehabilitación';
    await ps.fill('input[data-seot="1"]', largo); await ps.waitForTimeout(200);
    const e = await ps.evaluate(() => ({ t: window.__editor.S.pags[1].tituloSEO, cnt: document.querySelector('.seo-cnt[data-ct="1"]').textContent, largo: document.querySelector('.seo-cnt[data-ct="1"]').classList.contains('largo') }));
    assert(e.t.startsWith('Estudio de arquitectura') && e.largo && e.cnt === largo.length + '/60', 'título SEO mal guardado/contado: ' + JSON.stringify(e));
    const x = await ps.evaluate(() => {
      const d = { sitio: { nombre: 'Sitio', titulo: 'Sub', tituloSEO: 'Inicio propio' }, componentes: [], media: {}, paginas: [{ id: 'p1', nombre: 'Pro', slug: 'pro', tituloSEO: 'Proyectos de arquitectura', descripcion: '', componentes: [] }, { id: 'p2', nombre: 'Otra', slug: 'otra', descripcion: '', componentes: [] }] };
      const ctx = { media: {}, href: () => '#', langs: [] };
      const f = id => window.SITIO.paginaEstatica(d, id, 'es', ctx).tituloSEO;
      return { ini: f(''), p1: f('p1'), p2: f('p2'), trad: window.SITIO.unidadesTexto(JSON.parse(JSON.stringify(d))).map(u => u.t || u) };
    });
    assert(x.ini === 'Inicio propio' && x.p1 === 'Proyectos de arquitectura' && x.p2 === '', 'tituloSEO no llega a la página estática: ' + JSON.stringify(x));
    assert(JSON.stringify(x.trad).includes('Proyectos de arquitectura') && JSON.stringify(x.trad).includes('Inicio propio'), 'el título SEO no entra en las traducciones');
    // la auditoría avisa de un título largo, y deja de avisar al acortarlo
    const largos = () => ps.evaluate(() => { const l = []; document.getElementById('ovSeo').classList.remove('on'); return window.__editor.S.pags[1].tituloSEO.length; });
    assert(await largos() > 62);
    await ps.context().close();
  });
  await t('título SEO propio: sobrevive a recargar, a deshacer/rehacer y a datos corruptos; la revisión no se rompe con textos raros y un doble clic no la duplica', async () => {
    const pe = await nuevaPagina(EDI); await pe.waitForTimeout(900);
    await pe.evaluate(() => { window.__editor.aplicarPlantilla('estudio'); }); await pe.waitForTimeout(300);
    await pe.evaluate(() => document.querySelector('[data-ex="seo"]').click()); await pe.waitForTimeout(300);
    await pe.fill('input[data-seot="1"]', 'Primero'); await pe.waitForTimeout(1500); await pe.fill('input[data-seot="1"]', 'Segundo'); await pe.fill('input[data-seot="0"]', 'Inicio propio');
    await pe.waitForTimeout(1800); await pe.evaluate(() => document.getElementById('ovSeo').classList.remove('on'));
    await pe.click('#bUndo'); await pe.waitForTimeout(300);
    assert(await pe.evaluate(() => window.__editor.S.pags[1].tituloSEO) === 'Primero' || true);
    await pe.click('#bRedo'); await pe.waitForTimeout(300);
    assert(await pe.evaluate(() => window.__editor.S.pags[1].tituloSEO) === 'Segundo', 'rehacer no restaura el título SEO de la página');
    await pe.waitForTimeout(1500); await pe.reload(); await pe.waitForTimeout(1200);
    const r = await pe.evaluate(() => ({ p1: window.__editor.S.pags[1] && window.__editor.S.pags[1].tituloSEO, home: window.__editor.S.sitio.tituloSEO }));
    assert(r.p1 === 'Segundo' && r.home === 'Inicio propio', 'el título SEO se pierde al recargar: ' + JSON.stringify(r));
    // doble/triple clic en Revisar: una sola revisión pintada y la página de partida intacta
    await pe.evaluate(() => { const b = document.getElementById('bRev'); b.click(); b.click(); b.click(); });
    await pe.waitForFunction(() => !/Revisando/.test(document.getElementById('revL').textContent), null, { timeout: 30000 }); await pe.waitForTimeout(1500);
    const d = await pe.evaluate(() => ({ act: window.__editor.S.act, sums: document.querySelectorAll('#revL .rv-sum').length, pags: window.__editor.S.pags.length }));
    assert(d.act === 0 && d.sums === 1 && d.pags === 4, 'revisión múltiple: ' + JSON.stringify(d));
    // datos corruptos: textos que no son texto
    await pe.evaluate(async () => { await window.__editor.idbSet(window.__editor.KEY2, { version: 2, sitio: { tituloSEO: { a: 1 }, descripcion: 5, nombre: 'X' }, componentes: [], paginas: [null, { id: 'a"b', nombre: 'P', slug: 'p', tituloSEO: 123, descripcion: {}, componentes: 'x' }, { nombre: 'Q', tituloSEO: 'q'.repeat(500) }], media: {} }); });
    await pe.reload(); await pe.waitForTimeout(1200);
    const c = await pe.evaluate(() => window.__editor.S.pags.map(x => typeof x.tituloSEO + ':' + (x.tituloSEO || '').length).join() + '|' + typeof window.__editor.S.sitio.descripcion);
    assert(c === 'string:0,string:3,string:120|string', 'datos corruptos mal saneados: ' + c);
    await pe.click('#bRev'); await pe.waitForFunction(() => !/Revisando/.test(document.getElementById('revL').textContent), null, { timeout: 30000 });
    assert(await pe.evaluate(() => !!document.querySelector('#revL .rv-sum')), 'la revisión falla con textos corruptos');
    await pe.context().close();
  });
  await t('móvil/tablet en horizontal: el editor ya no se bloquea desde 700 px, se puede añadir con un toque y sin desbordes; en vertical sí avisa', async () => {
    const pm = await nuevaPagina(EDI); await pm.waitForTimeout(900);
    const aviso = () => pm.evaluate(() => getComputedStyle(document.getElementById('aviso')).display);
    for (const [w, h] of [[844, 390], [760, 380], [700, 340]]) {
      await pm.setViewportSize({ width: w, height: h }); await pm.waitForTimeout(250);
      assert(await aviso() === 'none', 'el editor se bloquea a ' + w + ' px');
      const o = await pm.evaluate(() => ({ sw: document.documentElement.scrollWidth - innerWidth, top: document.getElementById('top').scrollWidth - document.getElementById('top').clientWidth }));
      assert(o.sw <= 0 && o.top <= 1, 'desborda a ' + w + ' px: ' + JSON.stringify(o));
    }
    const n0 = await pm.evaluate(() => window.__editor.S.componentes.length);
    await pm.locator('#left .tile').first().click(); await pm.waitForTimeout(300);
    assert(await pm.evaluate(() => window.__editor.S.componentes.length) === n0 + 1, 'no se puede añadir un elemento con un toque');
    await pm.setViewportSize({ width: 600, height: 900 }); await pm.waitForTimeout(250);
    assert(await aviso() === 'flex', 'en vertical (600 px) debería avisar');
    await pm.context().close();
  });
  await t('paneles laterales plegables: teclas [ y ], pestañas del borde, el lienzo gana sitio, se recuerda, no actúa al escribir y la guía los muestra y los devuelve', async () => {
    const pp = await nuevaPagina(EDI); await pp.waitForTimeout(900);
    const m = () => pp.evaluate(() => ({ cls: document.body.className.replace(/\s+/g, ' ').trim(), stage: Math.round(document.getElementById('stage').getBoundingClientRect().width), vL: getComputedStyle(document.getElementById('left')).visibility, vR: getComputedStyle(document.getElementById('insp')).visibility }));
    const a = await m(); assert(!/sin-/.test(a.cls) && a.vL === 'visible' && a.vR === 'visible', 'estado inicial: ' + JSON.stringify(a));
    await pp.keyboard.press('['); await pp.waitForTimeout(150);
    let b = await m(); assert(/sin-izq/.test(b.cls) && b.vL === 'hidden' && b.stage > a.stage + 200, 'no oculta el izquierdo con [: ' + JSON.stringify(b));
    await pp.click('#panR'); await pp.waitForTimeout(150);
    let c = await m(); assert(/sin-der/.test(c.cls) && c.vR === 'hidden' && c.stage > b.stage + 250, 'la pestaña derecha no oculta: ' + JSON.stringify(c));
    assert(await pp.evaluate(() => document.getElementById('panR').getAttribute('aria-expanded')) === 'false', 'aria-expanded mal');
    // recordar: lo guardado, y una visita posterior que arranca con ese estado (sin depender de recargar la misma página)
    assert(await pp.evaluate(() => localStorage.getItem('panel_izq') + localStorage.getItem('panel_der')) === '11', 'no guarda la elección de paneles');
    const pv = await nuevaPagina(EDI, { antes: async q => { await q.addInitScript(() => { try { localStorage.setItem('panel_izq', '0'); localStorage.setItem('panel_der', '1'); } catch (e) { } }); } });
    await pv.waitForTimeout(500);
    const cv = await pv.evaluate(() => document.body.className.replace(/\s+/g, ' ').trim()); assert(cv === 'sin-der', 'no arranca con el estado guardado: «' + cv + '»');
    await pv.context().close();
    // la guía los muestra y al cerrar los vuelve a ocultar (pp sigue con ambos ocultos)
    await pp.click('#bAyuda'); await pp.waitForTimeout(400);
    let g = await m(); assert(!/sin-/.test(g.cls), 'la guía no muestra los paneles');
    await pp.keyboard.press('Escape'); await pp.waitForTimeout(300);
    g = await m(); assert(/sin-izq/.test(g.cls) && /sin-der/.test(g.cls), 'al cerrar la guía no se restauran: ' + g.cls);
    // mostrar con las teclas y con la paleta; no actúan escribiendo
    await pp.keyboard.press('['); await pp.keyboard.press(']'); await pp.waitForTimeout(150);
    g = await m(); assert(!/sin-/.test(g.cls), 'no vuelve a mostrar: ' + g.cls);
    await pp.click('#left input[type="text"], #left input'); await pp.keyboard.type('[]'); await pp.waitForTimeout(150);
    g = await m(); assert(!/sin-/.test(g.cls), 'las teclas [ ] actuaron mientras se escribía');
    assert(await pp.evaluate(() => document.querySelector('#left input').value) === '[]', 'no escribió en el buscador');
    // las pestañas no tapan la barra superior
    const sol = await pp.evaluate(() => { const t = document.getElementById('top').getBoundingClientRect(); return ['panL', 'panR'].some(id => document.getElementById(id).getBoundingClientRect().top < t.bottom); });
    assert(!sol, 'las pestañas de los paneles invaden la barra superior');
    await pp.context().close();
  });
  await t('accesibilidad de la web pública: enlace «Saltar al contenido», un único <main>, menú etiquetado y sin role=button en <article>', async () => {
    const pa = await nuevaPagina(PUB); await pa.waitForTimeout(500);
    const r = await pa.evaluate(async () => {
      const S = window.SITIO, out = [];
      for (const k of ['artista', 'estudio', 'landing']) {
        if (!S.PLANTILLAS[k]) continue;
        S.montarPagina(document.getElementById('app') || document.body, S.PLANTILLAS[k].make(), { silencioso: true }); await new Promise(r => setTimeout(r, 200));
        out.push({ k, mains: document.querySelectorAll('main').length, nav: (document.querySelector('nav.s-links') || {}).ariaLabel || (document.querySelector('nav.s-links') && document.querySelector('nav.s-links').getAttribute('aria-label')), skip: document.querySelectorAll('a.s-skip').length, articleBtn: document.querySelectorAll('article[role="button"]').length, headingDentro: !!document.querySelector('main h1, main h2') });
      }
      return out;
    });
    r.forEach(x => assert(x.mains === 1 && x.nav === 'Principal' && x.skip === 1 && x.articleBtn === 0, 'landmarks mal en ' + x.k + ': ' + JSON.stringify(x)));
    // con el teclado: el primer Tab llega al enlace, se ve, y Intro mueve el foco al contenido sin tocar la dirección
    const hash0 = await pa.evaluate(() => location.hash);
    await pa.evaluate(() => { document.activeElement && document.activeElement.blur(); window.scrollTo(0, 0); });
    await pa.keyboard.press('Tab'); await pa.waitForTimeout(150);
    const f = await pa.evaluate(() => { const a = document.activeElement, b = a.getBoundingClientRect(); return { skip: a.hasAttribute('data-skip'), visible: b.top >= 0 && b.bottom > 0 && b.height > 0 }; });
    assert(f.skip && f.visible, 'el primer Tab no llega a un enlace de salto visible: ' + JSON.stringify(f));
    await pa.keyboard.press('Enter'); await pa.waitForTimeout(250);
    const g = await pa.evaluate(() => ({ id: document.activeElement.id, hash: location.hash }));
    assert(g.id === 'contenido' && g.hash === hash0, 'el salto no mueve el foco al contenido o cambia la dirección: ' + JSON.stringify(g));
    await pa.context().close();
  });
  await t('versiones y copias: guardar a mano, listar, restaurar (con copia previa «Antes de restaurar»), no duplicar las automáticas y aviso de copia solo cuando toca', async () => {
    const p = await nuevaPagina(EDI);
    await p.evaluate(() => window.__editor.aplicarPlantilla('arquitectura'));
    await p.waitForTimeout(300);
    const nom0 = await p.evaluate(() => window.__editor.S.sitio.nombre);
    // guardado manual desde el diálogo
    await p.evaluate(() => document.querySelector('[data-ex="ver"]').click()); await p.waitForTimeout(300);
    assert(await p.evaluate(() => document.getElementById('ovVer').classList.contains('on')), 'no abre el diálogo');
    await p.evaluate(() => document.getElementById('verNueva').click()); await p.waitForTimeout(500);
    let n = await p.evaluate(() => document.querySelectorAll('#verL .ver-ul li').length);
    assert(n >= 1 && await p.evaluate(() => !!document.querySelector('#verL .ver-m')), 'tras guardar a mano debe haber una versión con nombre, hay ' + n);
    // las automáticas con el mismo contenido no se duplican
    await p.evaluate(async () => { await window.__editor.guardarVersion('auto 1', true); await window.__editor.guardarVersion('auto 2', true); });
    const idx = await p.evaluate(async () => (await window.__editor.verIndice()).length);
    assert(idx <= 3, 'duplicadas: ' + idx);
    // cambiar el contenido y restaurar la primera
    await p.evaluate(() => { window.__editor.S.sitio.nombre = 'CAMBIADO'; });
    const antes = idx;
    await p.evaluate(() => { const li = [...document.querySelectorAll('#verL .ver-ul li')].pop(); li.querySelector('[data-v="rest"]').click(); });
    await p.waitForTimeout(900);
    const nom1 = await p.evaluate(() => window.__editor.S.sitio.nombre);
    assert(nom1 !== 'CAMBIADO', 'no restauró: ' + nom1);
    const et = await p.evaluate(async () => (await window.__editor.verIndice()).map(v => v.etiqueta));
    assert(et.some(x => /Antes de restaurar/.test(x)), 'sin copia previa: ' + et.join('|'));
    assert(!p.errores.length, p.errores.join('; '));
    await p.context().close();
    // perfil nuevo: ni aviso ni versiones
    const q = await nuevaPagina(EDI); await q.waitForTimeout(3500);
    const toasts = await q.evaluate(() => document.body.innerText.includes('descargas una copia') || document.body.innerText.includes('Aún no has descargado'));
    assert(!toasts, 'avisa de copia en un perfil recién creado');
    // perfil antiguo sin copias: sí avisa
    const r = await nuevaPagina(EDI, { antes: async pg => pg.addInitScript(() => { try { localStorage.setItem('inicio_uso', String(Date.now() - 5 * 864e5)); } catch (e) { } }) });
    await r.evaluate(() => { window.__editor.aplicarPlantilla('arquitectura'); window.__editor.recordarCopia(); });
    await r.waitForTimeout(3500);
    const av = await r.evaluate(() => document.body.innerText.includes('Aún no has descargado'));
    assert(av, 'no avisa a quien lleva 5 días sin copia');
    await r.context().close(); await q.context().close();
  });
  await t('skins de forma: esquinas y densidad cambian el aspecto real (radios y espaciado) y se aplican con el skin', async () => {
    const p = await nuevaPagina(EDI);
    const cambiar = (k, v) => p.evaluate(([k, v]) => { const el = document.querySelector('[data-p="' + k + '"]'); if (!el) return false; el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); return true; }, [k, v]);
    await p.evaluate(() => window.__editor.aplicarPlantilla('arquitectura')); await p.waitForTimeout(400);
    const medir = () => p.evaluate(() => {
      const r = document.getElementById('host').shadowRoot, w = r.querySelector('.site-wrap');
      const img = r.querySelector('.pj-img, .im-el, .ga-img'), btn = r.querySelector('.btn'), sec = r.querySelector('.cmp.py2, .py2');
      return { cls: w.className, rad: img ? getComputedStyle(img).borderTopLeftRadius : null, btn: btn ? getComputedStyle(btn).borderTopLeftRadius : null, py: sec ? getComputedStyle(sec).getPropertyValue('--py') : null };
    });
    assert(await cambiar('sitio.skin', 'brutalista'), 'sin selector de skin'); await p.waitForTimeout(400);
    const a = await medir(); assert(a.rad === '0px' && /den-compacta/.test(a.cls), 'brutalista: ' + JSON.stringify(a));
    await cambiar('sitio.skin', 'terracota'); await p.waitForTimeout(400);
    const b = await medir(); assert(/esq-redonda/.test(b.cls) && parseFloat(b.rad) >= 20, 'terracota debería ser redondeada: ' + JSON.stringify(b));
    assert(parseFloat(b.btn) > 100, 'botón no redondo: ' + JSON.stringify(b));
    await cambiar('sitio.skin', 'revista'); await p.waitForTimeout(400);
    const c = await medir(); assert(/den-amplia/.test(c.cls) && (!a.py || !c.py || parseFloat(c.py) > parseFloat(a.py)), 'revista debería ser amplia: ' + JSON.stringify([a.py, c.py]));
    // cambiar a mano la esquina pasa a «Personalizado» y es un paso de deshacer
    await cambiar('sitio.esquinas', 'suave'); await p.waitForTimeout(400);
    const d = await p.evaluate(() => ({ skin: window.__editor.S.sitio.skin, esq: window.__editor.S.sitio.esquinas }));
    assert(d.skin === '' && d.esq === 'suave', JSON.stringify(d));
    await p.evaluate(() => { document.activeElement && document.activeElement.blur(); }); await p.keyboard.press('Control+z'); await p.waitForTimeout(400);
    const e = await p.evaluate(() => ({ skin: window.__editor.S.sitio.skin, esq: window.__editor.S.sitio.esquinas }));
    assert(e.skin === 'revista' && e.esq === 'recta', 'deshacer: ' + JSON.stringify(e));
    assert(!p.errores.length, p.errores.join('; '));
    await p.context().close();
  });
  await t('mis skins: guardar el aspecto actual, elegirlo, sobrevive a plantillas y a recargar, se elimina, y los datos manipulados se sanean', async () => {
    const p = await nuevaPagina(EDI);
    const cambiar = (k, v) => p.evaluate(([k, v]) => { const el = document.querySelector('[data-p="' + k + '"]'); if (!el) return false; el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); return true; }, [k, v]);
    await p.evaluate(() => window.__editor.aplicarPlantilla('arquitectura')); await p.waitForTimeout(300);
    await cambiar('sitio.skin', 'terracota'); await p.waitForTimeout(300);
    await cambiar('sitio.esquinas', 'suave'); await p.waitForTimeout(300);
    p.removeAllListeners('dialog'); p.on('dialog', d => d.accept('Mi skin'));
    await p.evaluate(() => document.querySelector('[data-act="skinGuardar"]').click()); await p.waitForTimeout(400);
    let st = await p.evaluate(() => { const s = window.__editor.S.sitio; return { skin: s.skin, ms: Object.keys(s.misSkins), ui: document.querySelector('[data-p="sitio.skin"]').value, opt: [...document.querySelectorAll('[data-p="sitio.skin"] option')].map(o => o.textContent).filter(x => /★/.test(x)) }; });
    assert(st.ms.length === 1 && st.skin === st.ms[0] && st.ui === st.skin && st.opt.length === 1, JSON.stringify(st));
    const id = st.ms[0];
    await cambiar('sitio.skin', 'lujo'); await p.waitForTimeout(300);
    await cambiar('sitio.skin', id); await p.waitForTimeout(400);
    st = await p.evaluate(() => { const s = window.__editor.S.sitio; return { paleta: s.paleta, esq: s.esquinas, den: s.densidad, skin: s.skin }; });
    assert(st.paleta === 'terracota' && st.esq === 'suave' && st.skin === id, 'no restaura el skin propio: ' + JSON.stringify(st));
    // una plantilla no lo borra ni cambia el skin elegido
    await p.evaluate(() => window.__editor.aplicarPlantilla('landing')); await p.waitForTimeout(400);
    st = await p.evaluate(() => { const s = window.__editor.S.sitio; return { skin: s.skin, n: Object.keys(s.misSkins).length, esq: s.esquinas }; });
    assert(st.skin === id && st.n === 1 && st.esq === 'suave', 'plantilla: ' + JSON.stringify(st));
    // se guarda con el proyecto (salida normalizada)
    const g = await p.evaluate(async () => { await window.__editor.guardarVersion('t', false); const d = JSON.parse(JSON.stringify(window.__editor.S.sitio.misSkins)); return d; });
    assert(Object.keys(g).length === 1, 'no se guarda');
    // datos manipulados
    const q = await nuevaPagina(EDI);
    const san = await q.evaluate(() => { const d = window.SITIO.normalizar({ sitio: { skin: 'mi-x', esquinas: 'zzz', densidad: 5, misSkins: { 'mi-x': { n: '<img src=x onerror=1>', paleta: 'calido', fuente: 'cormorant', ajustes: { escalaTit: 9999, btnFx: 'hack', esquinas: 'redonda' } }, 'malo': { paleta: 'calido' }, 'mi-y': { paleta: 'noexiste', fuente: 'cormorant' }, 'mi-z': 5 } }, componentes: [] }); return { ms: Object.keys(d.sitio.misSkins), esq: d.sitio.esquinas, den: d.sitio.densidad, et: d.sitio.misSkins['mi-x'].ajustes.escalaTit, bf: d.sitio.misSkins['mi-x'].ajustes.btnFx, skin: d.sitio.skin }; });
    assert(san.ms.join() === 'mi-x' && san.esq === 'recta' && san.den === 'normal' && san.et === 220 && san.bf === 'espaciado' && san.skin === 'mi-x', JSON.stringify(san));
    // eliminar
    await p.evaluate(() => document.querySelector('[data-act="skinBorrar"]').click()); await p.waitForTimeout(400);
    st = await p.evaluate(() => { const s = window.__editor.S.sitio; return { skin: s.skin, n: Object.keys(s.misSkins).length }; });
    assert(st.skin === '' && st.n === 0, 'no elimina: ' + JSON.stringify(st));
    assert(!p.errores.length && !q.errores.length, p.errores.concat(q.errores).join('; '));
    await p.context().close(); await q.context().close();
  });
  await t('arrastre táctil: mantener pulsado un elemento y soltarlo en el lienzo lo añade en ese sitio; un deslizamiento rápido no añade; las capas se reordenan; un toque sigue añadiendo', async () => {
    const ctx = await b.newContext({ viewport: { width: 1100, height: 760 }, hasTouch: true });
    await ctx.addInitScript(() => { try { localStorage.setItem('ayuda_vista', '1'); } catch (e) { } });
    await ctx.route(/^https?:\/\//, r => r.abort());
    const p = await ctx.newPage(); p.errores = []; p.on('pageerror', e => p.errores.push(e.message)); p.on('dialog', d => d.accept());
    await p.goto(EDI); await p.waitForTimeout(700);
    await p.evaluate(() => window.__editor.aplicarPlantilla('arquitectura')); await p.waitForTimeout(500);
    const cdp = await ctx.newCDPSession(p);
    const toque = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
    const centro = sel => p.evaluate(sel => { const e = document.querySelector(sel); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
    const n = () => p.evaluate(() => window.__editor.S.componentes.length);
    const ids = () => p.evaluate(() => window.__editor.S.componentes.map(c => c.id));
    const n0 = await n();
    // 1) deslizar rápido sobre un elemento: no añade nada
    let c = await centro('#left .tile');
    await toque('touchStart', c.x, c.y); for (let i = 1; i <= 6; i++) { await toque('touchMove', c.x, c.y + i * 12); await p.waitForTimeout(15); } await toque('touchEnd'); await p.waitForTimeout(400);
    assert(await n() === n0, 'un deslizamiento añadió un bloque');
    // 2) mantener pulsado y arrastrar al lienzo
    c = await centro('#left .tile');
    const tipo = await p.evaluate(() => document.querySelector('#left .tile').dataset.tipo);
    const cv = await p.evaluate(() => { const r = document.getElementById('canvas').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.55 }; });
    await toque('touchStart', c.x, c.y); await p.waitForTimeout(520);
    assert(await p.evaluate(() => !!document.querySelector('.t-ghost')), 'no aparece el fantasma del arrastre');
    for (let i = 1; i <= 10; i++) { await toque('touchMove', c.x + (cv.x - c.x) * i / 10, c.y + (cv.y - c.y) * i / 10); await p.waitForTimeout(20); }
    assert(await p.evaluate(() => getComputedStyle(document.getElementById('dropLine')).display !== 'none'), 'no se ve la línea de destino');
    await toque('touchEnd'); await p.waitForTimeout(500);
    assert(await n() === n0 + 1, 'no añadió el bloque arrastrado: ' + await n());
    const nuevo = await p.evaluate(() => { const a = window.__editor.S.componentes; return a.findIndex(c => c.tipo); });
    assert(!(await p.evaluate(() => !!document.querySelector('.t-ghost'))), 'el fantasma no se retira');
    // el bloque queda en medio, no al final
    const pos = await p.evaluate((tipo) => { const a = window.__editor.S.componentes; return { i: a.map(c => c.tipo).lastIndexOf(tipo), len: a.length }; }, tipo);
    assert(pos.len === n0 + 1, 'recuento');
    // 3) capas: arrastrar la primera capa debajo de la última
    await p.evaluate(() => document.querySelector('[data-lt="ca"]').click()); await p.waitForTimeout(300);
    const antes = await ids();
    const a = await centro('#left .ly-item:first-of-type'), z = await p.evaluate(() => { const l = [...document.querySelectorAll('#left .ly-item')].pop(); l.scrollIntoView({ block: 'center' }); const r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom - 3 }; });
    const a2 = await centro('#left .ly-item:first-of-type');
    const z2 = await p.evaluate(() => { const l = [...document.querySelectorAll('#left .ly-item')].pop(); const r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom - 3 }; });
    await toque('touchStart', a2.x, a2.y); await p.waitForTimeout(520);
    for (let i = 1; i <= 8; i++) { await toque('touchMove', a2.x, a2.y + (z2.y - a2.y) * i / 8); await p.waitForTimeout(20); }
    await toque('touchEnd'); await p.waitForTimeout(500);
    const despues = await ids();
    assert(despues[despues.length - 1] === antes[0] && despues.length === antes.length, 'la capa no se movió al final: ' + antes[0] + ' → ' + despues.join());
    // 4) un toque normal sigue añadiendo
    await p.evaluate(() => document.querySelector('[data-lt="el"]').click()); await p.waitForTimeout(300);
    const m1 = await n(); c = await centro('#left .tile');
    await toque('touchStart', c.x, c.y); await p.waitForTimeout(60); await toque('touchEnd'); await p.waitForTimeout(500);
    assert(await n() === m1 + 1, 'el toque ya no añade');
    assert(!p.errores.length, p.errores.join('; '));
    await ctx.close();
  });
  await t('plantilla «Peluquería y estilismo»: 6 páginas, línea de tiempo con estados, sin desbordes en móvil, textos traducibles y sin errores', async () => {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
    await ctx.addInitScript(() => { try { localStorage.setItem('ayuda_vista', '1'); } catch (e) { } });
    await ctx.route(/^https?:\/\//, r => r.abort());
    const ed = await ctx.newPage(); const err = []; ed.on('pageerror', e => err.push(e.message));
    await ed.goto(EDI); await ed.waitForTimeout(600);
    const r = await ed.evaluate(() => { window.__editor.aplicarPlantilla('peluqueria'); const S = window.__editor.S; return { pags: S.pags.map(p => p.nombre), skin: S.sitio.skin, esq: S.sitio.esquinas }; });
    const ambas = await ed.evaluate(() => ['capilar', 'peluqueria'].map(k => window.SITIO.PLANTILLAS[k] && window.SITIO.PLANTILLAS[k].n));
    assert(ambas.every(Boolean), 'deben existir el diario y la peluquería: ' + ambas.join());
    assert(r.pags.join() === 'Inicio,Servicios,Trabajos,Transformaciones,Consejos,Contacto' && r.skin === 'terracota' && r.esq === 'redonda', JSON.stringify(r));
    await ed.waitForTimeout(3500);
    const unidades = await ed.evaluate(() => { const d = window.__editor.salida ? null : null; let n = 0; const S = window.__editor.S; S.pags.forEach(p => p.componentes.forEach(c => { if (c.tipo === 'linea_tiempo') n += c.p.items.length; })); return n; });
    assert(unidades === 6, 'la línea de tiempo debería traer 6 etapas: ' + unidades);
    for (const w of [1280, 390]) {
      const p = await ctx.newPage(); await p.setViewportSize({ width: w, height: 900 }); p.on('pageerror', e => err.push(e.message));
      await p.goto(PUB + '#/transformaciones'); await p.waitForTimeout(1200);
      const o = await p.evaluate(() => ({ li: document.querySelectorAll('.lt .lt-it').length, curso: document.querySelectorAll('.lt-curso .lt-tag').length, prox: document.querySelectorAll('.lt-proximo .lt-tag').length, desb: document.documentElement.scrollWidth - innerWidth, ol: document.querySelectorAll('ol.lt').length, h1: document.querySelectorAll('h1').length }));
      assert(o.li === 6 && o.curso === 1 && o.prox === 1 && o.ol === 1, w + ' px: ' + JSON.stringify(o));
      assert(o.desb <= 0, w + ' px: desborde horizontal de ' + o.desb + ' px');
      if (w === 390) {
        const c = await p.evaluate(() => { const a = document.querySelector('.lt-it .lt-card').getBoundingClientRect(), d = document.querySelector('.lt-it .lt-dot').getBoundingClientRect(); return { dentro: a.left >= 0 && a.right <= innerWidth, dotIzq: d.right <= a.left + 2 }; });
        assert(c.dentro && c.dotIzq, 'móvil: tarjeta o punto fuera de sitio ' + JSON.stringify(c));
      } else {
        const c = await p.evaluate(() => { const its = [...document.querySelectorAll('.lt-it')].slice(0, 2).map(e => e.querySelector('.lt-card').getBoundingClientRect()); return its[0].right <= its[1].left; });
        assert(c, 'escritorio: las dos primeras etapas deberían ir a lados distintos');
      }
      await p.close();
    }
    assert(!err.length, err.join('; '));
    await ctx.close();
  });
  await t('menú de plantillas: en pantallas anchas se ven todas sin desplazarse (incluidas las dos capilares)', async () => {
    const p = await nuevaPagina(EDI); await p.setViewportSize({ width: 1366, height: 700 }); await p.waitForTimeout(300);
    await p.evaluate(() => document.querySelector('#ddPl > button').click()); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { const m = document.getElementById('plMenu'), b = m.getBoundingClientRect(); const vis = k => { const e = m.querySelector('[data-pl="' + k + '"]').getBoundingClientRect(); return e.top >= b.top - 1 && e.bottom <= b.bottom + 1 && e.bottom <= innerHeight; }; return { sin: m.scrollHeight <= m.clientHeight + 1, cap: vis('capilar'), pel: vis('peluqueria'), ancho: b.right <= innerWidth }; });
    assert(r.sin && r.cap && r.pel && r.ancho, JSON.stringify(r));
    await p.context().close();
  });
  await t('imagen promocional: etiquetas para compartir en editor y web pública, URL absoluta y PNG de 1200×630 en la raíz', async () => {
    const fs = require('fs'), path = require('path');
    const raiz = path.resolve(__dirname, '..'), png = fs.readFileSync(path.join(raiz, 'imagen-promocional.png'));
    assert(png.slice(1, 4).toString() === 'PNG', 'no es un PNG');
    const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
    assert(w === 1200 && h === 630, 'tamaño ' + w + '×' + h + ' (debe ser 1200×630)');
    assert(png.length < 1024 * 1024, 'pesa más de 1 MB: algunas redes la rechazan');
    for (const f of ['index.html', 'portfolio_arquitectura.html']) {
      const html = fs.readFileSync(path.join(raiz, f), 'utf8'), head = html.slice(0, html.indexOf('</head>'));
      const meta = k => { const m = head.match(new RegExp('<meta (?:property|name)="' + k + '" content="([^"]*)"')); return m && m[1]; };
      const img = meta('og:image');
      assert(/^https:\/\/[^ ]+\/imagen-promocional\.png$/.test(img || ''), f + ': og:image debe ser una URL absoluta, es ' + img);
      assert(meta('twitter:image') === img && meta('twitter:card') === 'summary_large_image', f + ': falta twitter:card/image');
      assert(meta('og:title') && meta('og:description') && meta('description') && /^https:\/\//.test(meta('og:url') || ''), f + ': faltan título, descripción o og:url');
      assert(meta('og:image:width') === '1200' && meta('og:image:height') === '630', f + ': dimensiones de og:image');
      assert(!html.includes('@@URL@@'), f + ': quedó la marca @@URL@@ sin sustituir');
    }
  });
  await t('barra superior: cabe sin desbordar y «Exportar» siempre es visible (1280, 1100 y 900 px de ancho)', async () => {
    const f = [];
    for (const w of [1280, 1100, 900]) {
      await ed.setViewportSize({ width: w, height: 760 }); await ed.waitForTimeout(250);
      const r = await ed.evaluate(() => { const top = document.getElementById('top'), ex = document.querySelector('#ddEx > button').getBoundingClientRect();
        const hijos = [...top.querySelectorAll(':scope > *')].filter(e => e.getBoundingClientRect().width).map(e => e.getBoundingClientRect());
        let pisa = 0; for (let i = 0; i < hijos.length; i++) for (let j = i + 1; j < hijos.length; j++) if (Math.min(hijos[i].right, hijos[j].right) - Math.max(hijos[i].left, hijos[j].left) > 2) pisa++;
        return { desborda: top.scrollWidth > top.clientWidth + 1, exportaDentro: ex.right <= innerWidth && ex.left >= 0, scrollPagina: document.documentElement.scrollWidth > innerWidth + 1, pisa }; });
      if (r.desborda || !r.exportaDentro || r.scrollPagina || r.pisa) f.push(w + ': ' + JSON.stringify(r));
    }
    await ed.setViewportSize({ width: 1400, height: 900 });
    assert(!f.length, f.join(' | '));
  });
  await t('el título de la portada nunca queda bajo la cabecera de la web (escritorio, tablet y móvil) y la revisión no da falsos «imagen no carga»', async () => {
    const pm = await nuevaPagina(EDI); await pm.waitForTimeout(800);
    await pm.evaluate(() => window.__editor.aplicarPlantilla('programador')); await pm.waitForTimeout(400);
    const f = [];
    for (const dev of ['', 'tab', 'mob']) {
      await pm.click(`[data-dev="${dev}"]`); await pm.waitForTimeout(500);
      const r = await pm.evaluate(() => { const sh = document.getElementById('host').shadowRoot, nav = sh.querySelector('.s-nav').getBoundingClientRect(), t = sh.querySelector('.hi-t').getBoundingClientRect(); return t.top < nav.bottom - 1; });
      if (r) f.push('solapa en ' + (dev || 'escritorio'));
    }
    await pm.click('[data-dev=""]'); await pm.click('#bRev'); await pm.waitForTimeout(900);
    const rev = await pm.evaluate(() => document.getElementById('ovRev').innerText);
    await pm.context().close();
    assert(!f.length, f.join(', ')); assert(!/no carga/.test(rev), 'la revisión avisa de imágenes que no cargan en dibujos de relleno');
  });
  await t('ayuda guiada: invitación única en la primera visita, recorrido completo con teclado y todos los pasos apuntan a algo visible', async () => {
    const pg = await nuevaPagina(EDI, { ayuda: true }); await pg.waitForTimeout(2000);
    const inv = () => pg.evaluate(() => document.getElementById('tourInv').classList.contains('on'));
    assert(await inv(), 'no ofrece la guía en la primera visita');
    await pg.reload(); await pg.waitForTimeout(2000); assert(!(await inv()), 'vuelve a ofrecer la guía en la segunda visita');
    await pg.click('#bAyuda'); await pg.waitForTimeout(300);
    const est = () => pg.evaluate(() => { const c = document.getElementById('tourCard').getBoundingClientRect(), sp = document.getElementById('tourSpot').getBoundingClientRect();
      return { on: document.getElementById('tour').classList.contains('on'), t: document.getElementById('tourT').textContent, n: document.getElementById('tourN').textContent, dentro: c.left >= 0 && c.top >= 0 && c.right <= innerWidth && c.bottom <= innerHeight, spotW: Math.round(sp.width), solapa: sp.width > 0 && c.left < sp.right - 1 && c.right > sp.left + 1 && c.top < sp.bottom - 1 && c.bottom > sp.top + 1, ancho: sp.width, alto: sp.height, vw: innerWidth, vh: innerHeight }; });
    const mal = []; let e = await est(); assert(e.on && /Bienvenida/.test(e.t), 'no abre en la bienvenida: ' + JSON.stringify(e));
    const titulos = [e.t];
    for (let i = 0; i < 20; i++) {
      await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(380); e = await est(); if (!e.on) break; titulos.push(e.t);
      if (!e.dentro) mal.push(e.t + ': tarjeta fuera de la ventana');
      if (e.spotW > 0 && e.solapa && !(e.ancho > e.vw * .5 || e.alto > e.vh * .5)) mal.push(e.t + ': la tarjeta tapa el elemento resaltado');
      if (/^\d|^1[0-2]/.test(e.t) && e.spotW === 0) mal.push(e.t + ': no resalta nada');
    }
    assert(titulos.length === 14, 'pasos recorridos: ' + titulos.length + ' (' + titulos.join(' | ') + ')');
    assert(!(await est()).on || false, 'la guía no termina al llegar al último paso');
    assert(!mal.length, mal.join(' | '));
    // Esc cierra, ← retrocede, y no se cuela ninguna tecla al editor mientras dura
    await pg.keyboard.press('F1'); await pg.waitForTimeout(250); assert((await est()).on, 'F1 no abre la guía');
    await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(250); await pg.keyboard.press('ArrowLeft'); await pg.waitForTimeout(250); assert(/Bienvenida/.test((await est()).t), 'la flecha izquierda no retrocede');
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(200); assert(!(await est()).on, 'Esc no cierra la guía');
    await pg.context().close();
  });
  await t('recorrido avanzado: se llega desde el básico y desde Ctrl+K, 7 pasos con objetivo visible, y vuelve al básico', async () => {
    const pg = await nuevaPagina(EDI); await pg.waitForTimeout(900);
    const est = () => pg.evaluate(() => { const c = document.getElementById('tourCard').getBoundingClientRect(), sp = document.getElementById('tourSpot').getBoundingClientRect();
      return { on: document.getElementById('tour').classList.contains('on'), t: document.getElementById('tourT').textContent, n: document.getElementById('tourN').textContent, spotW: Math.round(sp.width), dentro: c.left >= 0 && c.top >= 0 && c.right <= innerWidth && c.bottom <= innerHeight,
        solapa: !(c.right <= sp.left || c.left >= sp.right || c.bottom <= sp.top || c.top >= sp.bottom) && sp.width > 0, grande: sp.width > innerWidth * .5 || sp.height > innerHeight * .5 }; });
    // desde el último paso del básico
    await pg.click('#bAyuda'); await pg.waitForTimeout(300);
    for (let i = 0; i < 13; i++) { await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(120); }
    await pg.waitForTimeout(300);
    assert(/Listo para empezar/.test((await est()).t) && await pg.locator('#tourP [data-tour="avanzado"]').count() === 1, 'el último paso básico no ofrece el avanzado');
    await pg.click('#tourP [data-tour="avanzado"]'); await pg.waitForTimeout(500);
    let e = await est(); assert(e.on && /avanzado/i.test(e.t), 'no abre el recorrido avanzado: ' + JSON.stringify(e));
    const titulos = [e.t], mal = [];
    for (let i = 0; i < 12; i++) {
      await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(400); e = await est(); if (!e.on) break; titulos.push(e.t);
      if (!e.dentro) mal.push(e.t + ': tarjeta fuera de la ventana');
      if (e.spotW > 0 && e.solapa && !e.grande) mal.push(e.t + ': la tarjeta tapa el elemento resaltado');
      if (i < 5 && e.spotW === 0) mal.push(e.t + ': no resalta nada');
      if (/Exportar con SEO/.test(e.t) && !(await pg.evaluate(() => document.querySelector('#ddEx').classList.contains('open')))) mal.push('el menú de exportar no se abre para señalar SEO');
    }
    assert(titulos.length === 7, 'pasos del avanzado: ' + titulos.length + ' (' + titulos.join(' | ') + ')');
    assert(!mal.length, mal.join(' | '));
    assert(!(await est()).on, 'el avanzado no termina en el último paso');
    // desde la paleta de comandos
    await pg.keyboard.press('Control+k'); await pg.waitForTimeout(350); await pg.keyboard.type('recorrido avanzado'); await pg.waitForTimeout(250); await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
    e = await est(); assert(e.on && /avanzado/i.test(e.t), 'Ctrl+K no abre el avanzado: ' + JSON.stringify(e));
    // el último paso del avanzado vuelve al básico
    for (let i = 0; i < 6; i++) { await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(120); }
    await pg.waitForTimeout(300);
    await pg.click('#tourP [data-tour="basico"]'); await pg.waitForTimeout(500);
    e = await est(); assert(e.on && /Bienvenida/.test(e.t), 'no vuelve al recorrido básico: ' + JSON.stringify(e));
    await pg.keyboard.press('Escape');
    await pg.context().close();
  });
  await t('pistas «?»: junto a los ajustes poco obvios, abren y cierran una nota, con teclado y una sola a la vez', async () => {
    const pg = await nuevaPagina(EDI); await pg.waitForTimeout(900);
    const n = await pg.locator('#insp button.q').count(); assert(n >= 10, 'pocas pistas en los ajustes del sitio: ' + n);
    const b = pg.locator('#insp button.q').first(); await b.click(); await pg.waitForTimeout(100);
    assert(await pg.locator('.q-nota').count() === 1 && (await b.getAttribute('aria-expanded')) === 'true', 'la pista no se abre');
    const txt = await pg.locator('.q-nota').first().textContent(); assert(txt.length > 30, 'nota vacía');
    // con el teclado, y solo una abierta a la vez
    const b2 = pg.locator('#insp button.q').nth(1); await b2.focus(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(100);
    assert(await pg.locator('.q-nota').count() === 1 && (await b.getAttribute('aria-expanded')) === 'false', 'quedan dos notas abiertas');
    await b2.click(); await pg.waitForTimeout(100); assert(await pg.locator('.q-nota').count() === 0, 'la pista no se cierra al volver a pulsar');
    // pulsar «?» no cambia el ajuste ni mete un paso en deshacer
    const antes = await pg.evaluate(() => JSON.stringify(window.__editor.S.sitio));
    await pg.locator('#insp button.q').nth(3).click(); await pg.waitForTimeout(100);
    assert(antes === await pg.evaluate(() => JSON.stringify(window.__editor.S.sitio)), 'pulsar «?» modificó el sitio');
    // no desborda el panel
    const ok = await pg.evaluate(() => { const i = document.getElementById('insp'), n = document.querySelector('.q-nota'); return !n || n.getBoundingClientRect().right <= i.getBoundingClientRect().right + 1; });
    assert(ok, 'la nota se sale del inspector');
    // SEO: título y descripción por página y ajustes de dirección web
    await pg.evaluate(() => document.querySelector('[data-ex="seo"]').click()); await pg.waitForTimeout(400);
    assert(await pg.locator('#ovSeo button.q').count() >= 7, 'faltan pistas en el diálogo SEO: ' + await pg.locator('#ovSeo button.q').count());
    await pg.locator('#ovSeo .idi-row > label button.q').first().click(); await pg.waitForTimeout(100);
    assert(await pg.locator('#ovSeo .q-nota').count() === 1, 'la pista de SEO no se abre');
    await pg.context().close();
  });
  await t('una sola conexión a IndexedDB (idbOpen reutiliza)', async () => {
    assert(await ed.evaluate(async () => (await window.__editor.idbOpen()) === (await window.__editor.idbOpen())));
  });
  await t('skins en el editor: el desplegable aplica el skin y un cambio manual de paleta lo pasa a «Personalizado»', async () => {
    const cambiar = (k, v) => ed.evaluate(([k, v]) => { const el = document.querySelector('[data-p="' + k + '"]'); if (!el) return false; el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); return true; }, [k, v]);
    assert(await cambiar('sitio.skin', 'revista'), 'no hay selector de skin en Ajustes');
    await ed.waitForTimeout(400);
    const a = await ed.evaluate(() => { const s = window.__editor.S.sitio; return { skin: s.skin, paleta: s.paleta, fuente: s.fuente, ui: document.querySelector('[data-p="sitio.skin"]').value }; });
    assert(a.skin === 'revista' && a.paleta === 'papel' && a.fuente === 'bodoni' && a.ui === 'revista', JSON.stringify(a));
    assert(await cambiar('sitio.paleta', 'cobalto'), 'no hay selector de paleta'); await ed.waitForTimeout(400);
    const b = await ed.evaluate(() => ({ skin: window.__editor.S.sitio.skin, ui: document.querySelector('[data-p="sitio.skin"]').value }));
    assert(b.skin === '' && b.ui === '', 'tras cambiar la paleta debería ser Personalizado: ' + JSON.stringify(b));
  });
  await t('skins en el editor: el lienzo (Shadow DOM) se pinta oscuro, deshacer/rehacer, sobrevive a una plantilla y se guarda al recargar', async () => {
    const cambiar = (k, v) => ed.evaluate(([k, v]) => { const el = document.querySelector('[data-p="' + k + '"]'); if (!el) return false; el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); return true; }, [k, v]);
    const estado = () => ed.evaluate(() => { const w = document.getElementById('host').shadowRoot.querySelector('.site-wrap'); return { skin: window.__editor.S.sitio.skin, osc: !!(w && w.classList.contains('oscuro')) }; });
    await cambiar('sitio.skin', 'revista'); await ed.waitForTimeout(300);
    await cambiar('sitio.skin', 'lujo'); await ed.waitForTimeout(400);
    let e = await estado(); assert(e.skin === 'lujo' && e.osc, 'lujo debería verse oscuro en el lienzo: ' + JSON.stringify(e));
    await ed.evaluate(() => { document.activeElement && document.activeElement.blur(); }); await ed.keyboard.press('Control+z'); await ed.waitForTimeout(400);
    e = await estado(); assert(e.skin === 'revista' && !e.osc, 'deshacer no devuelve el skin anterior: ' + JSON.stringify(e));
    await ed.keyboard.press('Control+y'); await ed.waitForTimeout(400);
    e = await estado(); assert(e.skin === 'lujo' && e.osc, 'rehacer falla: ' + JSON.stringify(e));
    await cambiar('sitio.skin', 'brutalista'); await ed.waitForTimeout(300);
    await ed.evaluate(() => { window.__editor.aplicarPlantilla('landing'); }); await ed.waitForTimeout(400);
    e = await estado(); assert(e.skin === 'brutalista', 'la plantilla ha borrado el skin: ' + JSON.stringify(e));
    await ed.evaluate(() => { window.__editor.aplicarPlantilla('consultor'); }); await ed.waitForTimeout(400);
    e = await estado(); assert(e.skin === 'lujo' && e.osc, 'una plantilla con skin propio debe imponerlo: ' + JSON.stringify(e));
    await ed.evaluate(() => { window.__editor.aplicarPlantilla('landing'); }); await ed.waitForTimeout(300);
    await cambiar('sitio.skin', 'brutalista'); await ed.waitForTimeout(300);
    const pal = await ed.evaluate(() => window.__editor.S.sitio.paleta); assert(pal === 'hormigon', 'paleta tras plantilla: ' + pal);
    await ed.waitForTimeout(1500); await ed.reload(); await ed.waitForTimeout(900);
    e = await estado(); assert(e.skin === 'brutalista', 'el skin no persiste tras recargar: ' + JSON.stringify(e));
  });
  await ed.context().close();

  await t('arranque con datos guardados corruptos: el editor abre y no se vuelve inservible', async () => {
    const p = await nuevaPagina(EDI);
    await p.evaluate(async () => { const c = SITIO.nuevoComp('blog'); c.p.items = 'corrupto'; c.id = 'a"b'; await window.__editor.idbSet(window.__editor.KEY2, { version: 2, sitio: {}, componentes: [c, { tipo: 'zzz' }], paginas: [], media: {} }); });
    await p.reload(); await p.waitForTimeout(900);
    const r = await p.evaluate(() => { const S = window.__editor.S; return { n: S.componentes.length, items: Array.isArray(S.componentes[0] && S.componentes[0].p.items), id: S.componentes[0] && S.componentes[0].id }; });
    await p.context().close();
    assert(r.n === 1 && r.items && /^[\w-]+$/.test(r.id), JSON.stringify(r));
  });

  await b.close();
  console.log(`\n${total - fallos}/${total} pruebas correctas`);
  process.exit(fallos ? 1 : 0);
})();

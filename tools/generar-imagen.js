/* Genera imagen-promocional.png (1200×630) a partir de src/imagen-promocional.html.
   Uso:  npm run imagen        (necesita playwright: npm install && npx playwright install chromium) */
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const raiz = path.resolve(__dirname, '..');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(raiz, 'src', 'imagen-promocional.html'));
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(raiz, 'imagen-promocional.png') });
  await b.close();
  console.log('imagen-promocional.png generada (1200×630)');
})();

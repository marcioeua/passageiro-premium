// Uso (com o preview rodando em localhost:4321): node scripts/auditar-celular.cjs - slug1 slug2 ... — confere página, 2 fotos, rolagem lateral, título sem dois pontos e links internos no iPhone
const { chromium, devices } = require('playwright');
(async () => {
  const [out, ...slugs] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await (await b.newContext({ ...devices['iPhone 12'] })).newPage();
  const links = new Set(); let problems = 0;
  for (const s of slugs) {
    const r = await p.goto('http://localhost:4321/blog/' + s + '/');
    await p.evaluate(async () => { for (const i of document.querySelectorAll('figure.figure img')) { i.loading = 'eager'; } });
    await p.waitForTimeout(600);
    const info = await p.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      figs: [...document.querySelectorAll('figure.figure img')].filter(i => !i.closest('.post-cover')).map(i => i.complete && i.naturalWidth > 0).filter(Boolean).length,
      calc: document.querySelectorAll('.calc').length,
      h1: document.querySelector('h1')?.innerText.includes(':'),
    }));
    (await p.locator('.prose a[href^="/"]').evaluateAll(a => a.map(x => x.getAttribute('href')))).forEach(l => links.add(l));
    const ok = r.status() === 200 && info.sw === 390 && info.figs === 2 && !info.h1;
    if (!ok) problems++;
    console.log(ok ? 'OK ' : 'ERRO', s, JSON.stringify(info));
  }
  for (const l of links) { const r = await p.request.get('http://localhost:4321' + l.split('#')[0]); if (r.status() !== 200) { problems++; console.log('LINK QUEBRADO', l); } }
  console.log(`links internos: ${links.size} | problemas: ${problems}`);
  await b.close();
})();

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const puppeteer = require('C:/Users/Ja5on/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer/lib/puppeteer/puppeteer.js');

const browser = await puppeteer.launch({
  headless: true,
  executablePath: 'C:/Users/Ja5on/.cache/puppeteer/chrome/win64-147.0.7727.57/chrome-win64/chrome.exe',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
await page.goto('http://localhost:3001', { waitUntil: 'networkidle2', timeout: 30000 });
await new Promise(r => setTimeout(r, 2000));

const info = await page.evaluate(() => {
  const wms = Array.from(document.querySelectorAll('.wm'));
  return wms.map(wm => {
    const w = wm.querySelector('.w');
    const wmR = wm.getBoundingClientRect();
    const wR  = w  ? w.getBoundingClientRect()  : null;
    const cs  = getComputedStyle(wm);
    const csW = w ? getComputedStyle(w) : null;
    return {
      text: w ? w.textContent : '',
      wm: { h: wmR.height, paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, overflow: cs.overflow },
      w:  wR ? { h: wR.height, transform: csW.transform, lineHeight: csW.lineHeight, fontSize: csW.fontSize } : null,
    };
  });
});

console.log(JSON.stringify(info, null, 2));
await browser.close();

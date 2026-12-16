// Screenshot one of Flavus's OWN public pages (Etsy shop/listing, Amazon listing, flavusorganic.com)
// with personal data painted over before the picture is taken.
//
//   node tools/screenshot.mjs <url> <out.png> [--el "<css of the part to capture>"] [--redact "<css>,<css>"]
//
// --redact covers every matching element with a solid block (real pixel removal, not a blur),
// e.g. reviewer names, avatars, dates, cities, order numbers, prices.
// The host must be allowed for the workspace shell (claude.ai > Settings > Capabilities).
// Big marketplaces may block headless browsers; if the page shows a captcha or "robot" check,
// stop and use the library instead (or ask Hritik to capture it with the built-in browser).
import puppeteer from 'puppeteer-core';

const [url, out, ...rest] = process.argv.slice(2);
if (!url || !out) { console.log('usage: node screenshot.mjs <url> <out.png> [--el css] [--redact css,css]'); process.exit(1); }
const opt = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : ''; };
const el = opt('--el'), redact = opt('--redact');

const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const pg = await b.newPage();
await pg.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });
await pg.setUserAgent('Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Mobile Safari/537.36');
await pg.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
const body = (await pg.evaluate(() => document.body.innerText || '')).toLowerCase();
if (/captcha|are you a robot|unusual traffic|access denied|verify you are human/.test(body)) {
  console.log('BLOCKED: bot check on this page; use the library or a built-in-browser capture');
  await b.close(); process.exit(2);
}
if (redact) {
  const n = await pg.evaluate((sels) => {
    let n = 0;
    for (const s of sels.split(',').map(x => x.trim()).filter(Boolean)) {
      for (const e of document.querySelectorAll(s)) {
        const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
        const d = document.createElement('div');
        Object.assign(d.style, { position: 'absolute', left: (r.left + scrollX - 2) + 'px', top: (r.top + scrollY - 2) + 'px',
          width: (r.width + 4) + 'px', height: (r.height + 4) + 'px', background: '#EADFCB', zIndex: 2147483647, borderRadius: '4px' });
        document.body.appendChild(d); n++;
      }
    }
    return n;
  }, redact);
  console.log('redacted', n, 'elements');
}
if (el) {
  const h = await pg.$(el);
  if (!h) { console.log('element not found:', el); await b.close(); process.exit(3); }
  await h.screenshot({ path: out });
} else {
  await pg.screenshot({ path: out });
}
console.log('saved', out);
await b.close();

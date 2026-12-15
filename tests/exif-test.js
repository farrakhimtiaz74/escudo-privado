/* End-to-end test for the Photo Spy Report (EXIF reader) and metadata stripper.
   Usage:  BASE_URL=http://localhost:8080 node tests/exif-test.js
   Needs Playwright with Chromium (see README in the test runner environment). */
const path = require('path');
const { chromium } = require('playwright');

const BASE = process.env.BASE_URL || 'http://localhost:8080';
const FIX = path.join(__dirname, 'exif-fixtures');
const f = (name) => path.join(FIX, name);

const cases = [
  { file: 'gps_nw_40_79_LE.jpg', make: 'Samsung', model: 'SM-S918B', date: '2026-11-30 09:15:00', gps: '40.44617, -79.98233', note: 'little-endian EXIF' },
  { file: 'gps_nw_40_79.jpg', make: 'Samsung', model: 'SM-S918B', date: '2026-11-30 09:15:00', gps: '40.44617, -79.98233', note: 'big-endian EXIF' },
  { file: 'gps_sw_s33_w70.jpg', make: 'Apple', model: 'iPhone 15', date: null, gps: '-33.86880, -70.66930', note: 'southern/western hemisphere' },
  { file: 'gps_se_s33_e151.jpg', make: null, model: null, date: null, gps: '-33.86880, 151.20930', note: 'GPS only' },
  { file: 'model_no_gps.jpg', make: 'Google', model: 'Pixel 8', date: null, gps: null, note: 'no GPS' },
  { file: 'plain_no_exif.jpg', none: true, note: 'JPEG without EXIF' },
  { file: 'not_jpeg.png', notJpeg: true, note: 'not a JPEG' },
  { file: 'corrupt_ifd.jpg', none: true, note: 'IFD pointer outside the segment' },
  { file: 'truncated.jpg', error: true, note: 'file cut off inside EXIF' }
];

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const pageErrors = [];
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());

  let failures = 0;
  for (const c of cases) {
    await page.goto(BASE + '/index.html', { waitUntil: 'load' });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'load' });
    await page.click('.tab[data-tab="meta"]');
    await page.setInputFiles('#metaFile', f(c.file));
    await page.waitForFunction(() => !document.querySelector('#metaResult').hidden, null, { timeout: 10000 });
    await page.waitForTimeout(150);

    const text = await page.textContent('#metaResult');
    const rows = await page.$$eval('#metaResult dl.details > *', (nodes) => nodes.map((n) => n.textContent.trim()));
    const value = (label) => { const i = rows.indexOf(label); return i >= 0 ? rows[i + 1] : null; };
    const problems = [];

    if (c.notJpeg) {
      if (!text.includes('no es JPEG')) problems.push('expected not-JPEG message');
    } else if (c.none) {
      if (!text.includes('no contiene datos EXIF')) problems.push('expected no-EXIF message');
    } else if (c.error) {
      if (!text.includes('No se pudieron leer')) problems.push('expected read-error message');
    } else {
      if (value('Fabricante') !== c.make) problems.push(`make: expected ${c.make}, got ${value('Fabricante')}`);
      if (value('Modelo') !== c.model) problems.push(`model: expected ${c.model}, got ${value('Modelo')}`);
      if (value('Fecha de captura') !== c.date) problems.push(`date: expected ${c.date}, got ${value('Fecha de captura')}`);
      if (c.gps === null) {
        if (!text.includes('Sin ubicación GPS')) problems.push('expected no-GPS message');
      } else {
        const got = (value('Ubicación GPS') || '').split('\n')[0];
        if (!got.startsWith(c.gps)) problems.push(`gps: expected ${c.gps}, got ${got}`);
      }
    }
    if (problems.length) failures++;
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${c.file.padEnd(22)} ${c.note}${problems.length ? ' -> ' + problems.join('; ') : ''}`);
  }

  // End to end: strip the GPS photo, download the copy, and read it back.
  await page.goto(BASE + '/index.html', { waitUntil: 'load' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'load' });
  await page.click('.tab[data-tab="meta"]');
  await page.setInputFiles('#metaFile', f('gps_nw_40_79_LE.jpg'));
  await page.waitForFunction(() => !document.querySelector('#metaStripBox').hidden);
  await page.click('#metaStrip');
  await page.waitForFunction(() => !document.querySelector('#metaDownload').hidden, null, { timeout: 15000 });
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#metaDownload')]);
  const copyPath = path.join(require('os').tmpdir(), `stripped-${Date.now()}.jpg`);
  await download.saveAs(copyPath);

  await page.goto(BASE + '/index.html', { waitUntil: 'load' });
  await page.click('.tab[data-tab="meta"]');
  await page.setInputFiles('#metaFile', copyPath);
  await page.waitForFunction(() => !document.querySelector('#metaResult').hidden, null, { timeout: 10000 });
  await page.waitForTimeout(150);
  const strippedText = await page.textContent('#metaResult');
  const strippedOk = strippedText.includes('no contiene datos EXIF');
  if (!strippedOk) failures++;
  console.log(`${strippedOk ? 'ok  ' : 'FAIL'} stripped copy has no EXIF or GPS`);

  console.log(pageErrors.length ? 'page errors: ' + pageErrors.join(' | ') : 'no page errors');
  console.log(failures ? `${failures} failure(s)` : 'all checks passed');
  await browser.close();
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(1); });

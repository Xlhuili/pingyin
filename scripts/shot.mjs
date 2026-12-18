// Usage: node scripts/shot.mjs <url> <out.png> [width] [height] [jsToEvalAfterLoad] [waitMs]
import { writeFileSync } from 'node:fs';
import { launch } from './cdp.mjs';

const [url, out, w = '1280', h = '900', js = '', waitMs = '600'] = process.argv.slice(2);
const b = await launch(url, { width: +w, height: +h, port: 9400 + Math.floor(Math.random() * 400) });
try {
  await b.waitFor('document.readyState === "complete"');
  await new Promise(r => setTimeout(r, 400));
  if (js) { await b.evaluate(js); }
  await new Promise(r => setTimeout(r, +waitMs));
  const png = await b.screenshot();
  writeFileSync(out, png);
  console.log('saved', out, png.length, 'bytes');
} finally {
  b.close();
}

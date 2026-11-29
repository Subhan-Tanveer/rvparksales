// Tell Bing, Yandex and the other IndexNow engines that pages changed
// (Bing feeds ChatGPT search and Copilot). Run after a production deploy:
//   node scripts/indexnow.mjs            -> every URL in the live sitemap
//   node scripts/indexnow.mjs /guides/   -> only URLs containing /guides/
import { readFileSync } from 'node:fs';
const key = readFileSync(new URL('../lib/indexnow-key.js', import.meta.url), 'utf8').match(/'([0-9a-f]{32})'/)[1];
const host = 'www.rvparksales.com';
const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
const only = process.argv[2];
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).filter((u) => !only || u.includes(only));
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log('IndexNow', res.status, urlList.length, 'urls');

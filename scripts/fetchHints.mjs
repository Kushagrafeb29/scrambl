// One-off: downloads a short definition for every final answer so hints work offline.
// Writes src/data/hints.js. Run: node scripts/fetchHints.mjs
import fs from 'node:fs';
const src = fs.readFileSync('src/campaignData.js', 'utf8');
const words = [...new Set([...src.matchAll(/meta: \{ quote: ".*?", answer: "([A-Z]+)" \}/g)].map((m) => m[1]))];
const cacheFile = 'scripts/.hints-cache.json';
const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let n = 0;
for (const w of words) {
  if (w in cache) continue;
  for (let tries = 0; tries < 4; tries++) {
    try {
      const r = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${w.toLowerCase()}`);
      if (r.status === 429) { await sleep(5000); continue; }
      cache[w] = r.ok ? await r.json() : null;
      break;
    } catch { await sleep(2000); }
  }
  if (++n % 25 === 0) { fs.writeFileSync(cacheFile, JSON.stringify(cache)); console.log(n, '/', words.length); }
  await sleep(250);
}
fs.writeFileSync(cacheFile, JSON.stringify(cache));
console.log('done', words.length, 'words,', Object.values(cache).filter(Boolean).length, 'found');

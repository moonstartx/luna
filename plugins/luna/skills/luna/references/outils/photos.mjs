// Luna · photos libres Pexels (gratuites, usage commercial permis, sans compte ni clé).
// À lancer depuis le dossier site/ (où playwright est installé : npm i -D playwright).
//   node <luna>/references/outils/photos.mjs cherche "home organizing" "declutter"
//       → pour chaque recherche, les numéros des photos et leur description
//   node <luna>/references/outils/photos.mjs proches 8580802
//       → les photos que Pexels montre à côté de celle-ci ; « même séance ? » = numéro voisin
//   node <luna>/references/outils/photos.mjs planche ../captures/planche.png 8580802,8581019
//       → une planche de vignettes numérotées, pour repérer une même séance photo
//   node <luna>/references/outils/photos.mjs telecharge public/photos 8580802,8581019
//       → les photos en grand (2400 px de large), nommées <numéro>.jpg
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const photo = (id, w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const numeros = (s) => (s || '').split(',').map((x) => x.trim()).filter((x) => /^\d+$/.test(x));

async function navigateur() {
  let chromium;
  try {
    ({ chromium } = createRequire(path.join(process.cwd(), 'x.js'))('playwright'));
  } catch {
    console.error('Playwright manque ici : lance « npm i -D playwright » dans ce dossier.');
    process.exit(1);
  }
  try { return await chromium.launch({ channel: 'chrome' }); } catch {}
  try { return await chromium.launch(); } catch {}
  console.error('Aucun navigateur : installe Google Chrome, ou lance « npx playwright install chromium ».');
  process.exit(1);
}

const [, , action, ...args] = process.argv;

if (action === 'cherche') {
  if (!args.length) { console.error('Usage : photos.mjs cherche "<mots en anglais>" ["<autres mots>"]'); process.exit(1); }
  const b = await navigateur();
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, userAgent: UA });
  for (const q of args) {
    await p.goto(`https://www.pexels.com/search/${encodeURIComponent(q)}/`, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await p.waitForTimeout(3500);
    for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 2500); await p.waitForTimeout(1000); }
    const res = await p.evaluate(() => {
      const vus = new Map();
      document.querySelectorAll('img').forEach((img) => {
        const m = (img.currentSrc || img.src || '').match(/images\.pexels\.com\/photos\/(\d+)\//);
        if (m && !vus.has(m[1])) vus.set(m[1], (img.alt || '').trim());
      });
      return [...vus];
    });
    console.log(`\n# ${q} : ${res.length} photos`);
    for (const [id, alt] of res) console.log(`${id}  ${alt.slice(0, 90)}`);
  }
  await b.close();
} else if (action === 'proches') {
  const n = numeros(args[0])[0];
  if (!n) { console.error('Usage : photos.mjs proches <numéro>'); process.exit(1); }
  const b = await navigateur();
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, userAgent: UA });
  await p.goto(`https://www.pexels.com/photo/${n}/`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await p.waitForTimeout(3500);
  for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 2500); await p.waitForTimeout(1000); }
  const r = await p.evaluate(() => {
    const ids = new Set();
    document.querySelectorAll('img').forEach((img) => {
      const m = (img.currentSrc || img.src || '').match(/images\.pexels\.com\/photos\/(\d+)\//);
      if (m) ids.add(m[1]);
    });
    const auteur = [...document.querySelectorAll('a[href*="pexels.com/@"]')].map((a) => a.href).find((h) => !/@pexels\/?$/.test(h)) || '';
    return { titre: document.title.split('·')[0].trim(), auteur, ids: [...ids] };
  });
  await b.close();
  console.log(`# ${n} : ${r.titre}${r.auteur ? ` · photographe ${r.auteur}` : ''}`);
  for (const id of r.ids.filter((x) => x !== n)) console.log(`${id}${Math.abs(+id - +n) < 2000 ? '  ← même séance ?' : ''}`);
} else if (action === 'planche') {
  const [sortie, liste] = args;
  const l = numeros(liste);
  if (!sortie || !l.length) { console.error('Usage : photos.mjs planche <sortie.png> <numéro,numéro,…>'); process.exit(1); }
  const html = '<body style="margin:0;background:#1d1d1d;font:600 15px system-ui;color:#fff;display:grid;grid-template-columns:repeat(6,1fr);gap:8px;padding:8px">'
    + l.map((id) => `<figure style="margin:0"><img src="${photo(id, 360)}" style="width:100%;height:230px;object-fit:cover;display:block"><figcaption style="padding:4px 2px">${id}</figcaption></figure>`).join('')
    + '</body>';
  const b = await navigateur();
  const p = await b.newPage({ viewport: { width: 1500, height: 260 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  fs.mkdirSync(path.dirname(path.resolve(sortie)), { recursive: true });
  await p.screenshot({ path: sortie, fullPage: true });
  await b.close();
  console.log(`Planche de ${l.length} photos : ${path.resolve(sortie)}`);
} else if (action === 'telecharge') {
  const [dossier, liste] = args;
  const l = numeros(liste);
  if (!dossier || !l.length) { console.error('Usage : photos.mjs telecharge <dossier> <numéro,numéro,…>'); process.exit(1); }
  fs.mkdirSync(dossier, { recursive: true });
  for (const id of l) {
    const r = await fetch(photo(id, 2400), { headers: { 'User-Agent': UA } });
    if (!r.ok) { console.error(`${id} : échec (${r.status})`); continue; }
    const f = path.join(dossier, `${id}.jpg`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    console.log(`${f}  ${Math.round(fs.statSync(f).size / 1024)} Ko`);
  }
} else {
  console.error('Actions : cherche · proches · planche · telecharge (mode d\'emploi en haut du fichier).');
  process.exit(1);
}

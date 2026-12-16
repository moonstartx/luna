// Luna · regarder un site comme une vraie personne : écran par écran, sur ordi (1440×900) puis sur téléphone (390×844).
// Les animations se déclenchent en défilant : une capture « pleine page » les raterait, d'où le défilement.
// À lancer depuis le dossier site/ (où playwright est installé : npm i -D playwright).
//   node <luna>/references/outils/captures.mjs http://localhost:3000 ../captures/site
//   node <luna>/references/outils/captures.mjs https://zenora-template.webflow.io ../captures/zenora
// Sortie : ordi-1.png, ordi-2.png… · tel-1.png… · tel-planche-1.png… (4 écrans de téléphone côte à côte)
// et la liste des erreurs de la console (il en faut zéro).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const [, , adresse, dossier = 'captures'] = process.argv;
if (!adresse) { console.error('Usage : captures.mjs <adresse> [dossier]'); process.exit(1); }

let chromium;
try {
  ({ chromium } = createRequire(path.join(process.cwd(), 'x.js'))('playwright'));
} catch {
  console.error('Playwright manque ici : lance « npm i -D playwright » dans ce dossier.');
  process.exit(1);
}
async function navigateur() {
  try { return await chromium.launch({ channel: 'chrome' }); } catch {}
  try { return await chromium.launch(); } catch {}
  console.error('Aucun navigateur : installe Google Chrome, ou lance « npx playwright install chromium ».');
  process.exit(1);
}

fs.mkdirSync(dossier, { recursive: true });
for (const f of fs.readdirSync(dossier)) if (/^(ordi|tel|tel-planche)-\d+\.png$/.test(f)) fs.unlinkSync(path.join(dossier, f));

const b = await navigateur();
const erreurs = new Set();

async function parcourir(nom, largeur, hauteur) {
  const p = await b.newPage({ viewport: { width: largeur, height: hauteur } });
  p.on('console', (m) => { if (m.type() === 'error') erreurs.add(m.text().slice(0, 200)); });
  p.on('pageerror', (e) => erreurs.add(String(e).slice(0, 200)));
  await p.goto(adresse, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(3000);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  const pas = Math.round(hauteur * 0.85);
  const n = Math.ceil(Math.max(0, H - hauteur) / pas) + 1;
  const fichiers = [];
  for (let i = 0; i < n; i++) {
    await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), Math.min(i * pas, Math.max(0, H - hauteur)));
    await p.waitForTimeout(1500);
    const f = path.join(dossier, `${nom}-${i + 1}.png`);
    await p.screenshot({ path: f });
    fichiers.push(f);
  }
  await p.close();
  return fichiers;
}

const ordi = await parcourir('ordi', 1440, 900);
const tel = await parcourir('tel', 390, 844);

let planches = 0;
for (let i = 0; i < tel.length; i += 4) {
  const lot = tel.slice(i, i + 4);
  const p = await b.newPage({ viewport: { width: 20 + lot.length * 400, height: 864 } });
  await p.setContent('<body style="margin:0;background:#ddd;display:flex;gap:10px;padding:10px">'
    + lot.map((f) => `<img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}" style="width:390px;height:844px">`).join('')
    + '</body>');
  await p.waitForTimeout(300);
  planches += 1;
  await p.screenshot({ path: path.join(dossier, `tel-planche-${planches}.png`) });
  await p.close();
}
await b.close();

console.log(`Ordi : ${ordi.length} écrans · Téléphone : ${tel.length} écrans (${planches} planches)`);
console.log(`Dossier : ${path.resolve(dossier)}`);
console.log(erreurs.size ? `Erreurs console (${erreurs.size}) :\n- ${[...erreurs].join('\n- ')}` : 'Erreurs console : 0');

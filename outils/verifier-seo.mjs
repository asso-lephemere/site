// Contrôle de référencement sur le site construit (_site) : titre, description, canonique, un seul h1,
// image de partage, données structurées lisibles, images avec alt, liens internes valides, aucune ressource externe.
// Usage : node outils/verifier-seo.mjs [dossier]   (par défaut _site)
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const racine = process.argv[2] || "_site";
const SITE = "https://l-ephemere.eu";
const erreurs = [];
const pages = [];
(function parcourir(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { if (f !== "assets") parcourir(p); }
    else if (f.endsWith(".html")) pages.push(p);
  }
})(racine);

const urlDe = (p) => "/" + relative(racine, p).replace(/index\.html$/, "");
const existe = (chemin) => {
  const c = decodeURIComponent(chemin.split("#")[0].split("?")[0]);
  const p = join(racine, c);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, "index.html")));
};

for (const p of pages) {
  const h = readFileSync(p, "utf8");
  const url = urlDe(p);
  const err = (m) => erreurs.push(`${url} : ${m}`);
  const is404 = url === "/404.html";
  const titre = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  if (titre.length < 15 || titre.length > 70) err(`titre de ${titre.length} caractères (15 à 70) : « ${titre} »`);
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  if (!is404 && (desc.length < 70 || desc.length > 170)) err(`description de ${desc.length} caractères (70 à 170)`);
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${h1} titre(s) h1 (il en faut 1)`);
  if (!is404) {
    const can = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
    if (can !== SITE + url) err(`adresse canonique ${can} au lieu de ${SITE + url}`);
    if (!/property="og:image" content="https:\/\//.test(h)) err("image de partage absente");
  }
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { err(`données structurées illisibles (${e.message})`); }
  }
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]+"/.test(m[0])) err(`image sans texte alternatif : ${m[0].slice(0, 80)}`);
  for (const m of h.matchAll(/\b(?:src|href)="(\/[^"]*)"/g)) if (!existe(m[1])) err(`lien interne cassé : ${m[1]}`);
  for (const m of h.matchAll(/<(?:script|link|img)\b[^>]*\b(?:src|href)="(https?:\/\/[^"]*)"/g)) {
    if (!m[0].startsWith("<link rel=\"canonical\"")) err(`ressource externe chargée : ${m[1]}`);
  }
  if (/\sstyle="/.test(h)) err("style écrit dans la page (bloqué par la CSP)");
  if (/\[[A-ZÉÈ][A-ZÉÈ' ]{3,}\]/.test(h.replace(/<!--[\s\S]*?-->/g, ""))) err("texte provisoire [EN CROCHETS] visible");
}
const plan = readFileSync(join(racine, "sitemap.xml"), "utf8");
for (const p of pages) { const u = urlDe(p); if (u !== "/404.html" && !plan.includes(`<loc>${SITE}${u}</loc>`)) erreurs.push(`${u} : absente du plan du site`); }

if (erreurs.length) { console.error(erreurs.map((e) => "✗ " + e).join("\n")); console.error(`\n${erreurs.length} problème(s) sur ${pages.length} pages.`); process.exit(1); }
console.log(`✓ ${pages.length} pages conformes.`);

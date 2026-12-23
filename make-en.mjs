/* Writes en/, es/, fr/, it/ and pt/index.html from index.html: same app, head and text in that language. Run it after every change of index.html:
 *   node make-en.mjs        The texts are in lang-source/pages.mjs. */
import fs from 'node:fs'; import vm from 'node:vm';
import pages from './lang-source/pages.mjs';
/* French: no line break before ? ! : ; » and after « */
const nb = v => (Array.isArray(v) ? v.map(nb) : typeof v === 'string' ? v.replace(/<[^>]*>| (?=[?!:;»])|(?<=«) /g, x => (x === ' ' ? '\u00a0' : x)) : v); for (const k in pages.fr) pages.fr[k] = nb(pages.fr[k]);
const url = 'https://clever11-quiz.web.app/', LANGS = ['de', 'en', 'es', 'fr', 'it', 'pt'], NAME = { de: 'Deutsch', en: 'English', es: 'Español', fr: 'Français', it: 'Italiano', pt: 'Português' };
const src = fs.readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n'), esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/* how many questions and categories there are in the language */
const w = {}; w.window = w; const ctx = vm.createContext(w);
for (const m of src.matchAll(/src="((?:cards|cats|words)[\w-]*\.js)/g)) vm.runInContext(fs.readFileSync(m[1], 'utf8'), ctx);
const count = l => { const home = new Set(l === 'de' || l === 'en' ? [] : w.C11Words.home), ids = w.CARDS.map(c => c.id).filter(id => !home.has(id)); return [ids.length, Object.values(w.C11Cats).filter(c => c[3].split(/\s+/).some(id => ids.includes(id))).length]; };
const alternates = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${url}${l === 'de' ? '' : l + '/'}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${url}en/">`;
const links = (own, up) => LANGS.filter(l => l !== own).map(l => `<a href="${l === 'de' ? up || './' : `${up}${l}/`}" hreflang="${l}" lang="${l}">${NAME[l]}</a>`).join(' · ');
const between = (h, from, to, text) => { const a = h.indexOf(from), b = h.indexOf(to); if (a < 0 || b < 0) throw new Error(from); return h.slice(0, a) + text + h.slice(b + to.length); };
const [dq, dk] = count('de'); if (!src.includes(`${dq} Fragen in ${dk} Kategorien`)) throw new Error(`index.html should say: ${dq} Fragen in ${dk} Kategorien`);
if (!src.includes(alternates) || !src.includes(links('de', ''))) throw new Error('index.html needs these language links:\n' + alternates + '\n' + links('de', ''));
for (const [l, p] of Object.entries(pages)) {
  const own = `${url}${l}/`, [q, k] = count(l), image = url + 'img/site/vorschau-en.png';
  const ld = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(src)[1]);
  ld['@graph'][0].inLanguage = LANGS; Object.assign(ld['@graph'][1], { url: own, description: p.desc, inLanguage: l, image });
  ld['@graph'][2].mainEntity = p.faq.map(([a, b]) => ({ '@type': 'Question', name: a, acceptedAnswer: { '@type': 'Answer', text: b } }));
  let h = between(src, '<!-- SEO -->', '<!-- /SEO -->', `<!-- SEO -->
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${own}">
${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Clever11">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${own}">
<meta property="og:locale" content="${p.locale}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.alt)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<!-- /SEO -->`);
  h = between(h, '<!-- ABOUT -->', '<!-- /ABOUT -->', `<!-- ABOUT -->
<section id="about" class="about">
  <h2>${esc(p.h)}</h2>
  <p>${esc(p.p)}</p>
  <div class="cols">
${p.boxes.map(([a, b]) => `    <div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('\n')}
  </div>
  <h3>${esc(p.ch.replace('{q}', q).replace('{k}', k))}</h3>
  <p>${esc(p.cp)}</p>
  <h2>${esc(p.fh)}</h2>
${p.faq.map(([a, b]) => `  <details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('\n')}
  <p class="alt">${links(l, '../')} · <a href="../datenschutz.html#en">${esc(p.priv)}</a></p>
</section>
<!-- /ABOUT -->`);
  h = h.replace('<html lang="de">', `<html lang="${l}">`).replace('Clever11 lädt …', p.load).replace(/(src|href)="(?!https?:|\.\.\/|#)([^"]+)"/g, '$1="../$2"');
  fs.mkdirSync(l, { recursive: true }); fs.writeFileSync(`${l}/index.html`, h);
  console.log(`${l}/index.html ${h.length} (${q} questions, ${k} categories)`);
}
const day = new Date().toISOString().slice(0, 10), alt = alternates.replace(/<link /g, '<xhtml:link ').replace(/>/g, '/>').replace(/\n/g, '');
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LANGS.map(l => `<url><loc>${url}${l === 'de' ? '' : l + '/'}</loc><lastmod>${day}</lastmod>${alt}</url>`).join('\n')}\n</urlset>\n`);

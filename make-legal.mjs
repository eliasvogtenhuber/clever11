/* Writes datenschutz.html from datenschutz.vorlage.html and the owner's details in .legal.json:
 *   { "name": "…", "ort": "Wien", "place": "Vienna", "mail": "…" }
 * Both the details and the finished page stay out of the public code. Runs by itself before every upload (firebase.json). */
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('.legal.json', 'utf8'));
const code = s => [...s].map(c => '&#' + c.codePointAt(0) + ';').join(''); // readable for people, less so for address collectors
const put = { NAME: d.name, ORT: d.ort, PLACE: d.place, 'E-MAIL': d.mail && `<a href="${code('mailto:' + d.mail)}">${code(d.mail)}</a>` };
const page = fs.readFileSync('datenschutz.vorlage.html', 'utf8').replace(/\[(NAME|ORT|PLACE|E-MAIL)\]/g, (m, k) => { if (!put[k]) throw new Error('.legal.json has no ' + k); return put[k]; });
fs.writeFileSync('datenschutz.html', page);
console.log('datenschutz.html', page.length);

/* Runs before every upload of the site (firebase.json, "predeploy"): the legal notice must be filled in. */
import fs from 'node:fs';
const gaps = fs.readFileSync('datenschutz.html', 'utf8').match(/\[(NAME|ANSCHRIFT|E-MAIL)\]/g);
if (gaps) { console.error('datenschutz.html still has gaps: ' + [...new Set(gaps)].join(', ')); process.exit(1); }

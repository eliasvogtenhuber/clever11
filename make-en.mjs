/* Writes en/index.html from index.html: same app, English head and text. Run it after every change of index.html:
 *   node make-en.mjs */
import fs from 'node:fs';
const url = 'https://clever11-quiz.web.app/';
const faq = [
  [
    "What does Clever11 cost?",
    "Nothing. Clever11 is free and has no ads. You need neither an account nor an app to play. There is a free account only for the ranking."
  ],
  [
    "When is there a new daily wheel?",
    "Every day at midnight German time. Everyone gets the same card and one attempt."
  ],
  [
    "Do typos count as wrong?",
    "Small typos are forgiven and capital letters don’t matter. Common other names and German answers count too."
  ],
  [
    "How many people can play?",
    "The daily wheel is for one player. With friends it’s two to eight, on one device or online with a code or link."
  ],
  [
    "Which devices does the quiz run on?",
    "In the browser on phones, tablets and computers. There is nothing to install."
  ],
  [
    "What is stored about me?",
    "Without an account, your name and your stats stay on your own device. With an account we store your email address, your name and your results. Your name and the day’s result appear in the ranking. You can delete your account yourself at any time."
  ]
];
const title = 'Clever11 – free daily quiz with eleven answers, solo or with friends';
const desc = 'A free quiz game with eleven answers on one wheel: a new card every day, plus a party quiz on one phone or online with friends. No sign-up, no app.';
let h = fs.readFileSync('index.html', 'utf8');
const swap = (from, to, text) => { const a = h.indexOf(from), b = h.indexOf(to); if (a < 0 || b < 0) throw new Error(from); h = h.slice(0, a) + text + h.slice(b + to.length); };
const ld = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(h)[1]);
Object.assign(ld['@graph'][1], { url: url + 'en/', description: desc, inLanguage: 'en', image: url + 'img/site/vorschau-en.png' });
ld['@graph'][2].mainEntity = faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }));
swap('<!-- SEO -->', '<!-- /SEO -->', "<!-- SEO -->\n<title>@@T</title>\n<meta name=\"description\" content=\"@@D\">\n<link rel=\"canonical\" href=\"https://clever11-quiz.web.app/en/\">\n<link rel=\"alternate\" hreflang=\"de\" href=\"https://clever11-quiz.web.app/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://clever11-quiz.web.app/en/\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://clever11-quiz.web.app/en/\">\n<meta name=\"robots\" content=\"index,follow,max-image-preview:large\">\n<meta property=\"og:type\" content=\"website\">\n<meta property=\"og:site_name\" content=\"Clever11\">\n<meta property=\"og:title\" content=\"@@T\">\n<meta property=\"og:description\" content=\"@@D\">\n<meta property=\"og:url\" content=\"https://clever11-quiz.web.app/en/\">\n<meta property=\"og:locale\" content=\"en_GB\">\n<meta property=\"og:locale:alternate\" content=\"de_DE\">\n<meta property=\"og:image\" content=\"https://clever11-quiz.web.app/img/site/vorschau-en.png\">\n<meta property=\"og:image:width\" content=\"1200\">\n<meta property=\"og:image:height\" content=\"630\">\n<meta property=\"og:image:alt\" content=\"The Clever11 wheel with eleven colourful slices\">\n<meta name=\"twitter:card\" content=\"summary_large_image\">\n<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"WebSite\",\"@id\":\"https://clever11-quiz.web.app/#site\",\"name\":\"Clever11\",\"alternateName\":[\"Clever 11\",\"clever11-quiz.web.app\"],\"url\":\"https://clever11-quiz.web.app/\",\"inLanguage\":[\"de\",\"en\"]},{\"@type\":[\"WebApplication\",\"Game\"],\"name\":\"Clever11\",\"url\":\"https://clever11-quiz.web.app/en/\",\"description\":\"@@D\",\"image\":\"https://clever11-quiz.web.app/img/site/vorschau.png\",\"applicationCategory\":\"GameApplication\",\"operatingSystem\":\"Any\",\"browserRequirements\":\"JavaScript\",\"inLanguage\":\"en\",\"isAccessibleForFree\":true,\"numberOfPlayers\":{\"@type\":\"QuantitativeValue\",\"minValue\":1,\"maxValue\":8},\"offers\":{\"@type\":\"Offer\",\"price\":0,\"priceCurrency\":\"EUR\"},\"isPartOf\":{\"@id\":\"https://clever11-quiz.web.app/#site\"}},{\"@type\":\"FAQPage\",\"mainEntity\":[]}]}</script>\n<!-- /SEO -->"
  .replaceAll('@@T', title).replaceAll('@@D', desc).replace(/(<script type="application\/ld\+json">).*?(<\/script>)/, (m, a, b) => a + JSON.stringify(ld) + b));
swap('<!-- ABOUT -->', '<!-- /ABOUT -->', `<!-- ABOUT -->
<section id="about" class="about">
  <h2>Clever11: one quiz, eleven answers</h2>
  <p>Clever11 is a free quiz game in your browser. Every card asks one question, and eleven slices around the wheel wait for eleven answers. Sometimes you type the solution, sometimes you choose between true and false, sometimes you put everything in the right order.</p>
  <div class="cols">
    <div><h3>Daily wheel</h3><p>There is a new card every day, the same for everyone. You get one attempt and five and a half minutes. Afterwards you see all the solutions and your place in the ranking.</p></div>
    <div><h3>Party game on one device</h3><p>For two to eight players: put a phone or tablet in the middle and take turns. If you pass, you keep your points. If you are wrong, you lose the points of that round.</p></div>
    <div><h3>Online with friends</h3><p>Create a room and send the code or link. Everyone plays on their own device, even if you are not in the same place.</p></div>
  </div>
  <h3>400 general knowledge cards</h3>
  <p>Geography, history, film and TV, music, sport, nature, technology, food and language: the cards mix easy and tricky questions in English and German.</p>
  <h2>Questions and answers</h2>
${faq.map(([q, a]) => `  <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
  <p class="alt"><a href="../" hreflang="de" lang="de">Clever11 auf Deutsch spielen</a> · <a href="../datenschutz.html#en">Privacy and legal notice</a></p>
</section>
<!-- /ABOUT -->`);
h = h.replace('<html lang="de">', '<html lang="en">').replace('Clever11 lädt …', 'Clever11 is loading …')
  .replace(/(src|href)="(?!https?:|\.\.\/|#)([^"]+)"/g, '$1="../$2"');
fs.mkdirSync('en', { recursive: true });
fs.writeFileSync('en/index.html', h);
console.log('en/index.html', h.length);

/* Categories: which card belongs where (every card is in exactly one). [German name, English name, emoji, card ids] */
window.C11Cats = {
  land: ['Länder & Flaggen', 'Countries & Flags', '🚩', `mediterranean eu-members germany-neighbours oceans bigger-than-germany southern-hemisphere africa flag-colours continent-countries currencies official-language
    rank-population rank-area flags-1 flags-2 capital-to-country country-nicknames n-island-states n-landlocked n-france-neighbours n-china-neighbours n-left-traffic n-star-flags n-cross-flags n-more-people-than-de
    n-central-america n-one-neighbour n-rank-europe-pop n-rank-europe-area n-flags-3 n-flags-4 n-flags-5 n-country-superlatives n-national-symbols n-island-owners n-country-clues n-cyrillic n-nato n-num-geography`],
  stadt: ['Städte & Bauwerke', 'Cities & Landmarks', '🏙️', `eu-capitals continent-cities rank-structures landmark-city landmark-country capitals-1 capitals-2 sight-cities n-sa-capitals n-asia-capitals n-in-paris n-in-rome n-in-london
    n-california n-canada-cities n-australia-cities n-rank-buildings n-rank-world-cities-lat n-rank-west-east n-rank-capitals-lat n-rank-capital-altitude n-capitals-europe n-capitals-asia n-capitals-world n-capitals-small
    n-city-nicknames n-sights-countries n-institution-seats n-former-capitals n-us-state-capitals n-airport-codes n-bridges n-churches n-au-ca-capitals n-city-states n-us-state-places n-us-states`],
  erde: ['Berge, Meere & Inseln', 'Mountains, Seas & Islands', '🏔️', `italian-islands island-oceans rank-mountains rank-rivers city-rivers n-volcanoes n-on-rhine n-on-danube n-deserts n-european-ranges n-alps n-caribbean n-arctic-circle
    n-rank-lakes n-rank-islands n-city-rivers-2 n-highest-mountains n-island-cities n-seas n-straits n-natural-wonders n-longest-rivers n-border-rivers n-weather`],
  dach: ['Deutschland, Österreich, Schweiz', 'Germany, Austria, Switzerland', '🥨', `state-capitals-de german-rivers chancellors dach-cities rank-german-cities n-german-lakes n-bavaria n-coastal-states n-berlin-districts n-de-national-parks n-de-holidays
    n-austrian-states n-swiss-cantons n-born-austria n-vienna-districts n-federal-presidents n-rank-state-area n-rank-state-pop n-rank-german-cities-lat n-rank-german-history n-num-germany n-de-sights-states n-license-plates
    n-de-state-capitals n-at-ch-capitals n-german-islands n-german-tv n-german-sport-legends`],
  tier: ['Tiere & Pflanzen', 'Animals & Plants', '🦊', `mammals flightless dog-breeds flower-colours legs animal-class rank-animal-weight fur-patterns animal-records n-carnivora n-primates n-poisonous-plants n-conifers n-migratory-birds n-marsupials n-antarctica
    n-hibernation n-fish n-insects n-reptiles n-can-fly n-baby-animals n-animal-riddles n-plants n-animal-products n-animal-behaviour n-famous-animals n-animal-names n-bird-riddles n-num-animals n-animal-logos`],
  wiss: ['Wissenschaft & Erfindungen', 'Science & Inventions', '🔬', `noble-gases elements gem-colours states-of-matter si-units rank-inventions element-symbols inventors chemical-formulas n-metals n-minerals-vs-organic n-halogens n-rank-atomic-number
    n-rank-temperatures n-rank-transport n-num-chemistry n-inventors-2 n-scientists n-element-symbols-2 n-color-mixing n-element-clues n-measuring-devices n-sciences n-biology-terms n-rank-music-media`],
  all: ['Weltall', 'Space', '🚀', `moons rank-diameter planets-clues constellations n-bigger-than-moon n-rank-sun-distance n-rank-distances n-rank-space n-rank-planet-mass n-num-space n-astronomy x-space-missions x-space-facts x-star-constellation x-astronauts x-rank-rotation x-space-terms`],
  mensch: ['Körper & Gesundheit', 'Body & Health', '🫀', `bones organs n-hormones n-viral n-minerals-diet n-num-body n-phobias x-body-facts x-body-where x-disease x-rank-organs x-med-words x-made-in-body x-bones-latin x-vitamin-c x-rank-medicine`],
  zahl: ['Zahlen & Maße', 'Numbers & Measures', '🔢', `primes polyhedra how-many n-div-by-3 n-squares n-length-units n-rank-number-words n-rank-length-units n-rank-durations n-rank-sizes rank-speed n-num-vertices n-num-calendar n-num-measures n-num-polygons n-num-roman
    n-math-terms`],
  gesch: ['Geschichte & Politik', 'History & Politics', '🏛️', `nobel seven-wonders rank-history which-year n-us-presidents n-uk-pms n-monarchies n-pharaohs n-roman-emperors n-rank-us-presidents n-rank-explorers n-rank-rulers n-num-political n-num-years-2 n-num-century
    n-historical-figures n-builders n-old-currencies n-parliaments firsts n-geneva`],
  leute: ['Berühmte Leute', 'Famous People', '🌟', `rank-births people-nicknames n-quotes n-founders n-singer-countries n-footballer-countries instruments x-real-names x-born-where x-rank-height x-who-was-it x-under-40 x-siblings x-nobel-field x-num-people`],
  film: ['Filme & Serien', 'Films & Series', '🎬', `harry-potter tom-hanks cartoon-colours rank-films film-characters n-star-wars n-disney n-spielberg n-hitchcock n-pixar n-nyc-series n-rank-star-wars n-rank-bond-films n-rank-pixar n-rank-disney n-num-years-culture
    n-directors n-actors n-tv-characters n-sidekicks n-villains n-harry-potter-terms n-lotr-terms n-star-wars-terms n-film-settings n-muppets n-vehicles`],
  musik: ['Musik', 'Music', '🎵', `brass band-members songs n-operas n-musicals n-mozart n-beatles-songs n-queen-songs n-abba-songs n-strings n-dances n-rank-composers n-num-strings n-num-music n-composers n-songs-intl n-songs-german n-instruments-clues n-dance-origins
    n-band-countries n-music-genres`],
  wort: ['Bücher & Sprache', 'Books & Language', '📚', `shakespeare authors thank-you fairy-tales n-romance-languages n-slavic-languages n-poem-forms n-grammar n-goethe n-grimm n-rank-books n-num-story-groups n-authors-german n-authors-world n-authors-children n-loanwords n-hello`],
  kunst: ['Kunst, Sagen & Feste', 'Art, Myths & Holidays', '🎨', `van-gogh mythology zodiac painters n-greek-gods n-rank-painters n-painters-2 n-greek-gods-text n-roman-gods n-other-gods n-holidays n-months n-religions n-bible n-mythical-creatures n-zodiac-signs`],
  sport: ['Sport', 'Sport', '⚽', `paris-2024 team-size sports-stars rank-olympics football-clubs sports-terms n-winter-olympics n-racket-sports n-grand-slams n-euro-winners n-summer-hosts n-football-terms n-tennis-terms n-rank-wc-hosts n-rank-f1-champions n-rank-winter-games
    n-num-points n-num-sport n-num-distances n-sports-equipment n-stadiums n-olympic-cities n-trophies`],
  essen: ['Essen & Trinken', 'Food & Drink', '🍕', `italian-dishes dish-origin n-legumes n-citrus n-french-cheese n-red-grapes n-rum-cocktails n-pasta n-dairy n-caffeine n-underground n-potato-dishes n-rank-alcohol n-main-ingredients n-drinks-origin n-desserts n-dish-origin-2
    n-fruit-riddles n-spices`],
  spiel: ['Spiele & Comics', 'Games & Comics', '🎮', `marvel rank-consoles n-chess-terms n-nintendo n-board-games n-pokemon n-rank-video-games n-num-games n-game-characters n-comics n-superhero-identities n-creators x-video-games x-tabletop x-comic-countries x-rank-comics`],
  marke: ['Marken & Verkehr', 'Brands & Transport', '🚗', `german-companies rank-companies n-german-cars n-japanese-brands n-swiss-companies n-airlines n-num-logos n-car-countries n-brand-countries n-company-hq n-trains x-logos x-owners x-old-brand-names x-transport-facts x-rank-cars`],
  netz: ['Internet & Technik', 'Internet & Tech', '💻', `programming n-alphabet n-operating-systems n-rank-data-units n-rank-apple n-rank-apps n-tlds x-tech-abbr x-chat-abbr x-tech-founders x-file-types x-tech-facts x-rank-tech x-tech-terms x-num-tech x-tech-countries`],
  kurios: ['Kurios, aber wahr?', 'Weird but True?', '🤯', `x-odd-food x-odd-countries x-odd-festivals x-odd-animals x-record-countries x-odd-history x-odd-numbers x-by-accident x-rank-lifespan x-more-than-people x-before-1889 x-rank-heavy`]
};
/* Difficulty: cards that are very easy (e) or very hard (h); all others are medium */
window.C11Level = {
  e: `n-potato-dishes mammals legs states-of-matter cartoon-colours n-dairy n-pasta italian-dishes n-caffeine n-underground n-disney n-star-wars n-pokemon n-board-games n-german-cars german-companies
    n-zodiac-signs n-dances n-strings n-fish n-insects n-reptiles n-can-fly africa n-color-mixing n-num-calendar n-num-polygons n-num-story-groups n-months n-holidays n-baby-animals landmark-city
    dish-origin n-dish-origin-2 continent-countries continent-cities n-div-by-3 n-length-units n-rank-number-words n-rank-length-units n-rank-durations rank-animal-weight n-math-terms n-fruit-riddles
    n-bavaria state-capitals-de n-de-state-capitals n-german-tv capitals-1 flags-1 n-austrian-states n-vienna-districts n-football-terms n-tennis-terms n-racket-sports n-sports-equipment
    n-instruments-clues n-airlines n-num-roman x-tabletop n-tlds n-hello n-animal-products n-measuring-devices n-bird-riddles marvel harry-potter dog-breeds fur-patterns animal-class flower-colours
    n-in-paris n-comics n-sidekicks`,
  h: `n-rank-capital-altitude n-rank-state-area polyhedra n-rank-atomic-number rank-companies n-rank-bond-films n-rank-f1-champions n-rank-rulers x-rank-rotation n-capitals-small n-us-state-capitals
    n-au-ca-capitals n-at-ch-capitals n-parliaments n-loanwords x-star-constellation n-rank-painters n-rank-composers n-pharaohs n-red-grapes n-poem-forms n-num-century n-rank-lakes n-rank-islands
    x-rank-cars n-num-vertices x-made-in-body n-de-national-parks n-geneva x-comic-countries n-rank-capitals-lat x-owners n-hormones`
};

/* Clever11 – card deck.
 * Every text is [Deutsch, English] or a single string used for both.
 * Option formats by card type:
 *   tf     : [label, 1|0, info?]
 *   choice : [label, key | [keys], info?]        (typed answer; counts if it matches a key's name
 *            in ch: [key, Deutsch, English, colour|null, [extra accepted words]])
 *   rank   : [label, info]                        (listed in the correct order, 1 first)
 *   text   : [label, answers, info?]              (answers[0] may be [de,en] = shown solution)
 *   num    : [label, number, info?]
 * A label may be {img:'img/x.jpg', name:[de,en], credit:'id'} for picture options.
 */
(function () {
  /* choice cards are answered by typing; the 5th field lists extra accepted words */
  const COLORS = {
    red: ['Rot', 'Red', '#e03131', ['Dunkelrot', 'Hellrot']], orange: ['Orange', 'Orange', '#f76707', ['Orangerot', 'Gelborange']],
    yellow: ['Gelb', 'Yellow', '#fcc419', ['Goldgelb', 'Gold']],
    green: ['Grün', 'Green', '#2f9e44', ['Dunkelgrün', 'Hellgrün', 'Smaragdgrün']], blue: ['Blau', 'Blue', '#1c7ed6', ['Hellblau', 'Dunkelblau', 'Light blue', 'Dark blue']],
    purple: ['Lila', 'Purple', '#7048e8', ['Violett', 'Violet', 'Flieder', 'Lilac', 'Mauve']],
    pink: ['Rosa', 'Pink', '#f783ac', ['Rosé', 'Hellrosa', 'Rosarot']], brown: ['Braun', 'Brown', '#8d5524', []], black: ['Schwarz', 'Black', '#1b1b1f', []],
    white: ['Weiß', 'White', '#ffffff', ['Weiss']], grey: ['Grau', 'Grey', '#868e96', ['Gray']]
  };
  const COL = (...k) => k.map(x => [x, COLORS[x][0], COLORS[x][1], COLORS[x][2], COLORS[x][3]]);
  const CONT = [['eu', 'Europa', 'Europe'], ['as', 'Asien', 'Asia'], ['af', 'Afrika', 'Africa'],
    ['na', 'Nordamerika', 'North America', null, ['Nord-Amerika']], ['sa', 'Südamerika', 'South America', null, ['Süd-Amerika', 'Lateinamerika', 'Latin America']],
    ['oc', 'Ozeanien', 'Oceania', null, ['Australien', 'Australia', 'Australien und Ozeanien', 'Australien/Ozeanien', 'Australia and Oceania', 'Ozeanien und Australien']]];
  const ORDER_EARLY = ['1 = am frühesten', '1 = earliest'];

  window.CARDS = [
    /* ------------------------------------------------------------ TRUE / FALSE */
    { id: 'eu-capitals', type: 'tf', q: ["Ist die Hauptstadt eines europäischen Landes?","Is the capital of a European country?"], o: [
      ["Ljubljana",1,["Slowenien","Slovenia"]],
      ["Valletta",1,["Malta","Malta"]],
      [["Zürich","Zurich"],0,["Hauptstadt: Bern","Capital: Bern"]],
      ["Istanbul",0,["Hauptstadt: Ankara","Capital: Ankara"]],
      ["Podgorica",1,["Montenegro","Montenegro"]],
      [["Antwerpen","Antwerp"],0,["Hauptstadt: Brüssel","Capital: Brussels"]],
      ["Vaduz",1,["Liechtenstein","Liechtenstein"]],
      [["Genf","Geneva"],0,["Hauptstadt: Bern","Capital: Bern"]],
      ["Skopje",1,["Nordmazedonien","North Macedonia"]],
      ["Split",0,["Hauptstadt: Zagreb","Capital: Zagreb"]],
      ["Tirana",1,["Albanien","Albania"]]
    ] },
    { id: 'mammals', type: 'tf', q: ["Ist ein Säugetier?","Is a mammal?"], o: [
      [["Schnabeltier","Platypus"],1,["Legt Eier, ist aber ein Säugetier","Lays eggs but is a mammal"]],
      [["Ameisenigel","Echidna"],1,["Legt Eier, ist aber ein Säugetier","Lays eggs but is a mammal"]],
      [["Walhai","Whale shark"],0,["Der größte Fisch der Welt","The largest fish in the world"]],
      [["Narwal","Narwhal"],1],
      ["Axolotl",0,["Amphibie","Amphibian"]],
      [["Gürteltier","Armadillo"],1],
      [["Seepferdchen","Seahorse"],0,["Fisch","Fish"]],
      [["Seekuh","Manatee"],1],
      [["Flughahn","Flying gurnard"],0,["Fisch","Fish"]],
      [["Flughund","Flying fox"],1,["Eine Fledermausart","A kind of bat"]],
      [["Seegurke","Sea cucumber"],0,["Mit Seesternen verwandt","Related to starfish"]]
    ] },
    { id: 'primes', type: 'tf', q: ['Ist eine Primzahl?', 'Is a prime number?'], o: [
      ['2', 1, ['Die einzige gerade Primzahl', 'The only even prime']], ['9', 0, '3 × 3'], ['13', 1], ['21', 0, '3 × 7'],
      ['29', 1], ['51', 0, '3 × 17'], ['57', 0, '3 × 19'], ['61', 1], ['87', 0, '3 × 29'], ['97', 1],
      ['1', 0, ['Per Definition keine Primzahl', 'Not prime by definition']]
    ] },
    { id: 'mediterranean', type: 'tf', q: ['Grenzt ans Mittelmeer?', 'Borders the Mediterranean Sea?'], o: [
      [['Spanien', 'Spain'], 1], ['Portugal', 0, ['Nur Atlantikküste', 'Atlantic coast only']], [['Ägypten', 'Egypt'], 1],
      [['Kroatien', 'Croatia'], 1, ['Adria = Teil des Mittelmeers', 'The Adriatic is part of the Mediterranean']],
      [['Schweiz', 'Switzerland'], 0, ['Binnenland', 'Landlocked']], [['Libanon', 'Lebanon'], 1],
      [['Bulgarien', 'Bulgaria'], 0, ['Liegt am Schwarzen Meer', 'Black Sea coast']], ['Malta', 1],
      [['Slowenien', 'Slovenia'], 1, ['Kurze Adriaküste', 'Short Adriatic coast']],
      [['Jordanien', 'Jordan'], 0, ['Nur Zugang zum Roten Meer', 'Only on the Red Sea']], [['Marokko', 'Morocco'], 1]
    ] },
    { id: 'shakespeare', type: 'tf', q: ['Ist ein Theaterstück von William Shakespeare?', 'Is a play by William Shakespeare?'], o: [
      ['Hamlet', 1], ['Macbeth', 1], ['Othello', 1], [['Der Sturm', 'The Tempest'], 1], [['König Lear', 'King Lear'], 1],
      [['Ein Sommernachtstraum', 'A Midsummer Night’s Dream'], 1],
      [['Doktor Faustus', 'Doctor Faustus'], 0, ['Christopher Marlowe', 'Christopher Marlowe']],
      [['Die Räuber', 'The Robbers'], 0, ['Friedrich Schiller', 'Friedrich Schiller']],
      [['Warten auf Godot', 'Waiting for Godot'], 0, ['Samuel Beckett', 'Samuel Beckett']],
      ['Tartuffe', 0, ['Molière', 'Molière']], [['Wilhelm Tell', 'William Tell'], 0, ['Friedrich Schiller', 'Friedrich Schiller']]
    ] },
    { id: 'eu-members', type: 'tf', q: ['Ist Mitglied der Europäischen Union?', 'Is a member of the European Union?'], o: [
      [['Österreich', 'Austria'], 1], [['Schweiz', 'Switzerland'], 0], [['Norwegen', 'Norway'], 0, ['EWR, aber nicht EU', 'EEA but not EU']],
      [['Polen', 'Poland'], 1], [['Irland', 'Ireland'], 1],
      [['Vereinigtes Königreich', 'United Kingdom'], 0, ['Ausgetreten 2020', 'Left in 2020']], ['Malta', 1],
      [['Island', 'Iceland'], 0], [['Zypern', 'Cyprus'], 1], [['Serbien', 'Serbia'], 0, ['Beitrittskandidat', 'Candidate country']],
      [['Estland', 'Estonia'], 1]
    ] },
    { id: 'flightless', type: 'tf', q: ['Ist ein Vogel, der nicht fliegen kann (bzw. konnte)?', 'Is a bird that cannot (or could not) fly?'], o: [
      [['Strauß', 'Ostrich'], 1], ['Emu', 1], ['Kiwi', 1], [['Pinguin', 'Penguin'], 1], [['Kasuar', 'Cassowary'], 1],
      ['Dodo', 1, ['Ausgestorben', 'Extinct']], [['Pfau', 'Peacock'], 0], [['Albatros', 'Albatross'], 0],
      [['Kolibri', 'Hummingbird'], 0], [['Eule', 'Owl'], 0], ['Flamingo', 0]
    ] },
    { id: 'chancellors', type: 'tf', q: ['War Bundeskanzler(in) der Bundesrepublik Deutschland?', 'Was Chancellor of the Federal Republic of Germany?'], o: [
      ['Konrad Adenauer', 1, '1949–1963'], ['Helmut Kohl', 1, '1982–1998'],
      ['Richard von Weizsäcker', 0, ['Bundespräsident', 'Federal President']], ['Angela Merkel', 1, '2005–2021'],
      ['Helmut Schmidt', 1, '1974–1982'], ['Joschka Fischer', 0, ['Außenminister', 'Foreign Minister']],
      ['Kurt Georg Kiesinger', 1, '1966–1969'], ['Frank-Walter Steinmeier', 0, ['Bundespräsident', 'Federal President']],
      ['Friedrich Merz', 1, ['seit 2025', 'since 2025']], ['Theodor Heuss', 0, ['Erster Bundespräsident', 'First Federal President']],
      ['Gregor Gysi', 0]
    ] },
    { id: 'noble-gases', type: 'tf', q: ['Ist ein Edelgas?', 'Is a noble gas?'], o: [
      ['Helium', 1], ['Neon', 1], ['Argon', 1], [['Wasserstoff', 'Hydrogen'], 0], [['Stickstoff', 'Nitrogen'], 0],
      ['Krypton', 1], ['Xenon', 1], ['Radon', 1], [['Sauerstoff', 'Oxygen'], 0], [['Chlor', 'Chlorine'], 0], [['Fluor', 'Fluorine'], 0]
    ] },
    { id: 'paris-2024', type: 'tf', q: ['War olympische Sportart bei den Sommerspielen 2024 in Paris?', 'Was an Olympic sport at the Paris 2024 Summer Games?'], o: [
      ['Breaking', 1, ['Olympia-Debüt 2024', 'Olympic debut in 2024']], ['Cricket', 0, ['Erst wieder 2028', 'Returns in 2028']], ['Golf', 1],
      ['Squash', 0, ['Debüt 2028', 'Debut in 2028']], [['Rugby (7er)', 'Rugby sevens'], 1],
      ['Karate', 0, ['Nur 2021 in Tokio', 'Only in Tokyo 2021']], ['Baseball', 0, ['Nicht 2024, wieder 2028', 'Not in 2024, back in 2028']],
      [['Surfen', 'Surfing'], 1, ['Auf Tahiti', 'Held in Tahiti']], ['Skateboarding', 1], [['Tischtennis', 'Table tennis'], 1], ['Darts', 0]
    ] },
    { id: 'germany-neighbours', type: 'tf', q: ["Grenzt an Frankreich (auch Überseegebiete)?","Borders France (including overseas)?"], o: [
      ["Andorra",1],
      ["Monaco",1],
      ["Portugal",0],
      [["Luxemburg","Luxembourg"],1],
      [["Brasilien","Brazil"],1,["An Französisch-Guayana","At French Guiana"]],
      ["Liechtenstein",0],
      ["Suriname",1,["An Französisch-Guayana","At French Guiana"]],
      [["Österreich","Austria"],0],
      [["Spanien","Spain"],1],
      ["Guyana",0,["Nicht zu verwechseln mit Französisch-Guayana","Not to be confused with French Guiana"]],
      [["Slowenien","Slovenia"],0]
    ] },
    { id: 'van-gogh', type: 'tf', q: ['Ist ein Gemälde von Vincent van Gogh?', 'Is a painting by Vincent van Gogh?'], o: [
      [['Sternennacht', 'The Starry Night'], 1], [['Sonnenblumen', 'Sunflowers'], 1], [['Die Kartoffelesser', 'The Potato Eaters'], 1],
      [['Caféterrasse am Abend', 'Café Terrace at Night'], 1], [['Weizenfeld mit Raben', 'Wheatfield with Crows'], 1],
      [['Das Schlafzimmer in Arles', 'Bedroom in Arles'], 1],
      [['Das Abendmahl', 'The Last Supper'], 0, ['Leonardo da Vinci', 'Leonardo da Vinci']],
      [['Die Freiheit führt das Volk', 'Liberty Leading the People'], 0, ['Eugène Delacroix', 'Eugène Delacroix']],
      [['Der Wanderer über dem Nebelmeer', 'Wanderer above the Sea of Fog'], 0, ['Caspar David Friedrich', 'Caspar David Friedrich']],
      [['American Gothic', 'American Gothic'], 0, ['Grant Wood', 'Grant Wood']],
      [['Die große Welle vor Kanagawa', 'The Great Wave off Kanagawa'], 0, ['Katsushika Hokusai', 'Katsushika Hokusai']]
    ] },
    { id: 'elements', type: 'tf', q: ['Ist ein chemisches Element?', 'Is a chemical element?'], o: [
      ['Gold', 1], ['Bronze', 0, ['Legierung aus Kupfer und Zinn', 'Alloy of copper and tin']],
      [['Messing', 'Brass'], 0, ['Legierung aus Kupfer und Zink', 'Alloy of copper and zinc']], [['Titan', 'Titanium'], 1],
      [['Stahl', 'Steel'], 0, ['Legierung aus Eisen und Kohlenstoff', 'Alloy of iron and carbon']], [['Quecksilber', 'Mercury'], 1],
      [['Wolfram', 'Tungsten'], 1], [['Platin', 'Platinum'], 1], ['Granit', 0, ['Gestein', 'Rock']], [['Silizium', 'Silicon'], 1],
      [['Quarz', 'Quartz'], 0, ['Mineral (Siliziumdioxid)', 'Mineral (silicon dioxide)']]
    ] },
    { id: 'bigger-than-germany', type: 'tf', q: ['Hat eine größere Fläche als Deutschland (ca. 357.600 km²)?', 'Has a larger area than Germany (approx. 357,600 km²)?'], o: [
      [['Frankreich', 'France'], 1], [['Italien', 'Italy'], 0, '≈ 302.000 km²'], [['Vereinigtes Königreich', 'United Kingdom'], 0, '≈ 244.000 km²'],
      ['Japan', 1, '≈ 378.000 km²'], [['Polen', 'Poland'], 0, '≈ 313.000 km²'], [['Spanien', 'Spain'], 1, '≈ 506.000 km²'],
      [['Schweden', 'Sweden'], 1, '≈ 450.000 km²'], [['Finnland', 'Finland'], 0, '≈ 338.000 km²'], [['Ägypten', 'Egypt'], 1, '≈ 1.000.000 km²'],
      [['Neuseeland', 'New Zealand'], 0, '≈ 268.000 km²'], [['Irak', 'Iraq'], 1, '≈ 438.000 km²']
    ] },
    { id: 'nobel', type: 'tf', q: ['Hat einen Nobelpreis erhalten?', 'Received a Nobel Prize?'], o: [
      ['Albert Einstein', 1, ['Physik 1921', 'Physics 1921']], ['Marie Curie', 1, ['Zweimal: 1903 & 1911', 'Twice: 1903 & 1911']],
      ['Barack Obama', 1, ['Frieden 2009', 'Peace 2009']], ['Mahatma Gandhi', 0, ['Mehrfach nominiert, nie ausgezeichnet', 'Nominated several times, never awarded']],
      ['Bob Dylan', 1, ['Literatur 2016', 'Literature 2016']], ['Stephen Hawking', 0], ['Nelson Mandela', 1, ['Frieden 1993', 'Peace 1993']],
      ['Thomas Mann', 1, ['Literatur 1929', 'Literature 1929']], [['Leo Tolstoi', 'Leo Tolstoy'], 0],
      ['Malala Yousafzai', 1, ['Frieden 2014', 'Peace 2014']], ['Nikola Tesla', 0]
    ] },
    { id: 'brass', type: 'tf', q: ['Ist ein Blechblasinstrument?', 'Is a brass instrument?'], o: [
      [['Trompete', 'Trumpet'], 1], [['Posaune', 'Trombone'], 1], ['Tuba', 1],
      [['Saxophon', 'Saxophone'], 0, ['Holzblasinstrument (Rohrblatt)', 'Woodwind (reed)']],
      [['Querflöte', 'Flute'], 0, ['Holzblasinstrument', 'Woodwind']], [['Horn', 'French horn'], 1],
      [['Klarinette', 'Clarinet'], 0, ['Holzblasinstrument', 'Woodwind']], ['Euphonium', 1],
      ['Oboe', 0, ['Holzblasinstrument', 'Woodwind']], [['Flügelhorn', 'Flugelhorn'], 1],
      [['Fagott', 'Bassoon'], 0, ['Holzblasinstrument', 'Woodwind']]
    ] },
    { id: 'harry-potter', type: 'tf', q: ["Ist eine Figur aus „Harry Potter“?","Is a character from “Harry Potter”?"], o: [
      ["Cornelius Fudge",1,["Zaubereiminister","Minister for Magic"]],
      ["Radagast",0,["Der Herr der Ringe / Der Hobbit","The Lord of the Rings / The Hobbit"]],
      ["Cho Chang",1],
      ["Faramir",0,["Der Herr der Ringe","The Lord of the Rings"]],
      ["Gellert Grindelwald",1],
      ["Théoden",0,["Der Herr der Ringe","The Lord of the Rings"]],
      ["Kingsley Shacklebolt",1],
      ["Haldir",0,["Der Herr der Ringe","The Lord of the Rings"]],
      ["Regulus Black",1],
      ["Éowyn",0,["Der Herr der Ringe","The Lord of the Rings"]],
      ["Horace Slughorn",1]
    ] },
    { id: 'southern-hemisphere', type: 'tf', q: ['Liegt auf der Südhalbkugel?', 'Is in the Southern Hemisphere?'], o: [
      ['Sydney', 1], [['Kapstadt', 'Cape Town'], 1], ['Buenos Aires', 1], [['Singapur', 'Singapore'], 0, ['ca. 1° nördlich', 'about 1° north']],
      ['Nairobi', 1, ['ca. 1° südlich', 'about 1° south']], ['Lima', 1], ['Bangkok', 0], ['Jakarta', 1, ['ca. 6° südlich', 'about 6° south']],
      [['Mexiko-Stadt', 'Mexico City'], 0], ['Bogotá', 0, ['ca. 5° nördlich', 'about 5° north']], [['Kairo', 'Cairo'], 0]
    ] },
    { id: 'dog-breeds', type: 'tf', q: ["Ist eine Hunderasse?","Is a dog breed?"], o: [
      ["Basenji",1,["Bellt kaum","Hardly ever barks"]],
      ["Savannah",0,["Katze","Cat"]],
      ["Komondor",1,["Sein Fell sieht aus wie ein Wischmopp","Its coat looks like a mop"]],
      ["Haflinger",0,["Pferd","Horse"]],
      ["Affenpinscher",1],
      ["Ragdoll",0,["Katze","Cat"]],
      ["Azawakh",1],
      ["Korat",0,["Katze","Cat"]],
      ["Xoloitzcuintle",1,["Mexikanischer Nackthund","Mexican hairless dog"]],
      [["Lipizzaner","Lipizzan"],0,["Pferd","Horse"]],
      ["Manx",0,["Katze ohne Schwanz","Cat without a tail"]]
    ] },
    { id: 'programming', type: 'tf', q: ['Ist eine Programmiersprache?', 'Is a programming language?'], o: [
      ['Python', 1], ['Java', 1], ['HTML', 0, ['Auszeichnungssprache', 'Markup language']], ['Excel', 0, ['Tabellenkalkulation', 'Spreadsheet program']],
      ['Rust', 1], ['Linux', 0, ['Betriebssystem', 'Operating system']], ['Kotlin', 1], ['Swift', 1],
      ['Photoshop', 0, ['Bildbearbeitung', 'Image editor']], ['Ruby', 1], ['Android', 0, ['Betriebssystem', 'Operating system']]
    ] },
    { id: 'tom-hanks', type: 'tf', q: ['Spielt Tom Hanks die Hauptrolle?', 'Does Tom Hanks play the lead role?'], o: [
      ['Forrest Gump', 1], [['Cast Away – Verschollen', 'Cast Away'], 1], ['Titanic', 0, ['Leonardo DiCaprio', 'Leonardo DiCaprio']],
      [['Der Soldat James Ryan', 'Saving Private Ryan'], 1], ['Philadelphia', 1], ['Gladiator', 0, ['Russell Crowe', 'Russell Crowe']],
      [['Terminal', 'The Terminal'], 1], ['Pulp Fiction', 0, ['John Travolta, Samuel L. Jackson', 'John Travolta, Samuel L. Jackson']],
      ['Big', 1], ['Inception', 0, ['Leonardo DiCaprio', 'Leonardo DiCaprio']], ['Fight Club', 0, ['Brad Pitt, Edward Norton', 'Brad Pitt, Edward Norton']]
    ] },
    { id: 'italian-islands', type: 'tf', q: ['Gehört zu Italien?', 'Belongs to Italy?'], o: [
      [['Sizilien', 'Sicily'], 1], [['Korsika', 'Corsica'], 0, ['Frankreich', 'France']], [['Sardinien', 'Sardinia'], 1],
      ['Mallorca', 0, ['Spanien', 'Spain']], ['Capri', 1], ['Elba', 1], [['Kreta', 'Crete'], 0, ['Griechenland', 'Greece']],
      ['Malta', 0, ['Eigener Staat', 'Independent country']], ['Ischia', 1], ['Lampedusa', 1], ['Ibiza', 0, ['Spanien', 'Spain']]
    ] },
    { id: 'state-capitals-de', type: 'tf', q: ['Ist die Hauptstadt eines deutschen Bundeslandes?', 'Is the capital of a German state?'], o: [
      [['München', 'Munich'], 1, ['Bayern', 'Bavaria']], [['Köln', 'Cologne'], 0, ['NRW: Düsseldorf', 'NRW: Düsseldorf']],
      [['Hannover', 'Hanover'], 1, ['Niedersachsen', 'Lower Saxony']], ['Frankfurt am Main', 0, ['Hessen: Wiesbaden', 'Hesse: Wiesbaden']],
      ['Wiesbaden', 1, ['Hessen', 'Hesse']], ['Mainz', 1, ['Rheinland-Pfalz', 'Rhineland-Palatinate']], ['Bonn', 0],
      ['Erfurt', 1, ['Thüringen', 'Thuringia']], [['Nürnberg', 'Nuremberg'], 0, ['Bayern: München', 'Bavaria: Munich']],
      ['Kiel', 1, ['Schleswig-Holstein', 'Schleswig-Holstein']], ['Dortmund', 0, ['NRW: Düsseldorf', 'NRW: Düsseldorf']]
    ] },
    { id: 'german-companies', type: 'tf', q: ["Ist ein deutsches Unternehmen?","Is a German company?"], o: [
      ["SAP",1],
      ["Birkenstock",1],
      ["Swarovski",0,["Österreich","Austria"]],
      ["Steiff",1],
      ["Philips",0,["Niederlande","Netherlands"]],
      ["Miele",1],
      ["Red Bull",0,["Österreich","Austria"]],
      ["Electrolux",0,["Schweden","Sweden"]],
      ["Henkel",1],
      ["Victorinox",0,["Schweiz","Switzerland"]],
      ["Faber-Castell",1]
    ] },
    { id: 'marvel', type: 'tf', q: ["Ist ein Superheld von Marvel?","Is a Marvel superhero?"], o: [
      ["Doctor Strange",1],
      ["Green Lantern",0,["DC","DC"]],
      ["Daredevil",1],
      ["Cyborg",0,["DC","DC"]],
      ["Ant-Man",1],
      ["Shazam",0,["DC","DC"]],
      ["Shang-Chi",1],
      ["Green Arrow",0,["DC","DC"]],
      ["Moon Knight",1],
      ["Nightwing",0,["DC","DC"]],
      ["Vision",1]
    ] },
    { id: 'africa', type: 'tf', q: ['Liegt in Afrika?', 'Is in Africa?'], o: [
      [['Ägypten', 'Egypt'], 1], [['Madagaskar', 'Madagascar'], 1], [['Jemen', 'Yemen'], 0, ['Asien', 'Asia']],
      [['Äthiopien', 'Ethiopia'], 1], ['Oman', 0, ['Asien', 'Asia']], ['Ghana', 1], ['Guyana', 0, ['Südamerika', 'South America']],
      ['Namibia', 1], [['Jordanien', 'Jordan'], 0, ['Asien', 'Asia']], ['Mali', 1],
      [['Papua-Neuguinea', 'Papua New Guinea'], 0, ['Ozeanien', 'Oceania']]
    ] },
    { id: 'bones', type: 'tf', q: ['Ist ein Knochen des Menschen?', 'Is a bone in the human body?'], o: [
      [['Oberschenkelknochen', 'Femur'], 1], [['Steigbügel', 'Stirrup (stapes)'], 1, ['Kleinster Knochen', 'Smallest bone']],
      [['Bizeps', 'Biceps'], 0, ['Muskel', 'Muscle']], [['Schlüsselbein', 'Collarbone'], 1],
      [['Achillessehne', 'Achilles tendon'], 0, ['Sehne', 'Tendon']], [['Elle', 'Ulna'], 1], [['Kniescheibe', 'Kneecap'], 1],
      ['Aorta', 0, ['Hauptschlagader', 'Main artery']], [['Zwerchfell', 'Diaphragm'], 0, ['Muskel', 'Muscle']],
      [['Schienbein', 'Shinbone (tibia)'], 1], [['Mandeln', 'Tonsils'], 0, ['Lymphatisches Gewebe', 'Lymphatic tissue']]
    ] },
    { id: 'german-rivers', type: 'tf', q: ['Fließt durch Deutschland?', 'Flows through Germany?'], o: [
      [['Rhein', 'Rhine'], 1], [['Donau', 'Danube'], 1], ['Elbe', 1], ['Seine', 0, ['Frankreich', 'France']], [['Mosel', 'Moselle'], 1],
      [['Themse', 'Thames'], 0, ['England', 'England']], [['Weichsel', 'Vistula'], 0, ['Polen', 'Poland']], ['Main', 1],
      [['Moldau', 'Vltava'], 0, ['Tschechien (mündet in die Elbe)', 'Czechia (flows into the Elbe)']], ['Weser', 1], ['Po', 0, ['Italien', 'Italy']]
    ] },
    { id: 'italian-dishes', type: 'tf', q: ["Ist ein italienisches Gericht?","Is an Italian dish?"], o: [
      ["Vitello tonnato",1,["Kalb mit Thunfischsoße","Veal with tuna sauce"]],
      ["Ribollita",1,["Brotsuppe aus der Toskana","Bread soup from Tuscany"]],
      ["Moussaka",0,["Griechenland","Greece"]],
      ["Arancini",1,["Gefüllte Reisbällchen","Stuffed rice balls"]],
      ["Gazpacho",0,["Spanien","Spain"]],
      ["Saltimbocca",1],
      ["Spanakopita",0,["Griechenland","Greece"]],
      ["Caponata",1,["Sizilien","Sicily"]],
      ["Bouillabaisse",0,["Frankreich","France"]],
      ["Ćevapčići",0,["Balkan","Balkans"]],
      ["Panzanella",1,["Brotsalat aus der Toskana","Bread salad from Tuscany"]]
    ] },
    { id: 'constellations', type: 'tf', q: ['Ist ein Sternbild?', 'Is a constellation?'], o: [
      ['Orion', 1], [['Großer Bär', 'Great Bear (Ursa Major)'], 1], [['Kassiopeia', 'Cassiopeia'], 1],
      ['Sirius', 0, ['Stern', 'Star']], ['Andromeda', 1, ['Sternbild (und Galaxie)', 'Constellation (and galaxy)']],
      [['Plejaden', 'Pleiades'], 0, ['Sternhaufen', 'Star cluster']], [['Skorpion', 'Scorpius'], 1],
      [['Milchstraße', 'Milky Way'], 0, ['Galaxie', 'Galaxy']], [['Polarstern', 'Polaris'], 0, ['Stern', 'Star']],
      [['Schwan', 'Cygnus'], 1], [['Beteigeuze', 'Betelgeuse'], 0, ['Stern', 'Star']]
    ] },
    { id: 'seven-wonders', type: 'tf', q: ['Gehört zu den sieben Weltwundern der Antike?', 'Is one of the Seven Wonders of the Ancient World?'], o: [
      [['Pyramiden von Gizeh', 'Pyramids of Giza'], 1], [['Hängende Gärten von Babylon', 'Hanging Gardens of Babylon'], 1],
      [['Koloss von Rhodos', 'Colossus of Rhodes'], 1], [['Leuchtturm von Alexandria', 'Lighthouse of Alexandria'], 1],
      [['Mausoleum von Halikarnassos', 'Mausoleum at Halicarnassus'], 1], [['Tempel der Artemis in Ephesos', 'Temple of Artemis at Ephesus'], 1],
      [['Zeus-Statue von Olympia', 'Statue of Zeus at Olympia'], 1], [['Kolosseum', 'Colosseum'], 0], ['Stonehenge', 0],
      [['Akropolis', 'Acropolis'], 0], [['Chinesische Mauer', 'Great Wall of China'], 0]
    ] },
    { id: 'oceans', type: 'tf', q: ["Hat keinen Zugang zum Meer?","Has no access to the sea?"], o: [
      [["Bolivien","Bolivia"],1,["Hat trotzdem eine Marine","Has a navy anyway"]],
      ["Laos",1],
      [["Kambodscha","Cambodia"],0],
      [["Serbien","Serbia"],1],
      [["Bosnien und Herzegowina","Bosnia and Herzegovina"],0,["Rund 20 km Küste","About 20 km of coast"]],
      [["Ruanda","Rwanda"],1],
      ["Eritrea",0],
      [["Moldau","Moldova"],1,["Wenige hundert Meter vom Donauufer, aber kein Meer","A few hundred metres of the Danube, but no sea"]],
      ["Uruguay",0],
      [["Armenien","Armenia"],1],
      [["Slowenien","Slovenia"],0,["Rund 47 km Küste","About 47 km of coast"]]
    ] },

    /* ------------------------------------------------------------ CHOICE */
    { id: 'flag-colours', type: 'choice', q: ['Welche Farbe nimmt den größten Teil der Flagge ein?', 'Which colour covers most of the flag?'],
      ch: COL('red', 'yellow', 'green', 'blue', 'white', 'black'), o: [
      ['China', 'red'], [['Brasilien', 'Brazil'], 'green'], ['Japan', 'white'], [['Schweden', 'Sweden'], 'blue'],
      [['Schweiz', 'Switzerland'], 'red'], [['Saudi-Arabien', 'Saudi Arabia'], 'green'], [['Finnland', 'Finland'], 'white'],
      [['Türkei', 'Turkey'], 'red'], ['Somalia', 'blue'], ['Israel', 'white'], ['Pakistan', 'green']
    ] },
    { id: 'cartoon-colours', type: 'choice', q: ['Welche Hauptfarbe hat die Figur?', 'What is the character’s main colour?'],
      ch: COL('red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink'), o: [
      [['Schlumpf', 'Smurf'], 'blue'], ['Pikachu', 'yellow'], ['Grinch', 'green'], ['Garfield', 'orange'],
      [['Der rosarote Panther', 'The Pink Panther'], 'pink'], [['Kermit der Frosch', 'Kermit the Frog'], 'green'],
      [['Sonic der Igel', 'Sonic the Hedgehog'], 'blue'], [['Barney (Dinosaurier)', 'Barney (the dinosaur)'], 'purple'],
      ['Tweety', 'yellow'], [['Krümelmonster', 'Cookie Monster'], 'blue'], ['Elmo', 'red']
    ] },
    { id: 'gem-colours', type: 'choice', q: ['Welche Farbe hat der Edelstein bzw. Schmuckstein typischerweise?', 'What colour is this gemstone typically?'],
      ch: COL('red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'white', 'black'), o: [
      [['Rubin', 'Ruby'], 'red'], [['Saphir', 'Sapphire'], 'blue'], [['Smaragd', 'Emerald'], 'green'], ['Amethyst', 'purple'],
      [['Citrin', 'Citrine'], 'yellow'], ['Jade', 'green'], [['Lapislazuli', 'Lapis lazuli'], 'blue'],
      [['Bernstein', 'Amber'], ['orange', 'yellow']], ['Onyx', 'black'], [['Perle', 'Pearl'], 'white'], [['Rosenquarz', 'Rose quartz'], 'pink']
    ] },
    { id: 'flower-colours', type: 'choice', q: ['Welche Farbe hat die Blüte typischerweise?', 'What colour is the flower typically?'],
      ch: COL('red', 'orange', 'yellow', 'blue', 'purple', 'pink', 'white'), o: [
      [['Sonnenblume', 'Sunflower'], 'yellow'], [['Lavendel', 'Lavender'], 'purple'], [['Klatschmohn', 'Corn poppy'], 'red'],
      [['Edelweiß', 'Edelweiss'], 'white'], [['Kornblume', 'Cornflower'], 'blue'], [['Löwenzahn', 'Dandelion'], 'yellow'],
      [['Vergissmeinnicht', 'Forget-me-not'], 'blue'], [['Ringelblume', 'Marigold'], 'orange'], [['Schneeglöckchen', 'Snowdrop'], 'white'],
      [['Kirschblüte', 'Cherry blossom'], ['pink', 'white']], [['Flieder', 'Lilac'], ['purple', 'white']]
    ] },
    { id: 'continent-countries', type: 'choice', q: ["Auf welchem Kontinent liegt das Land?","On which continent is the country?"], ch: CONT, o: [
      ["Eritrea","af"],
      ["Brunei","as"],
      ["Vanuatu","oc"],
      ["Belize","na",["Zentralamerika gehört zu Nordamerika","Central America is part of North America"]],
      ["Guyana","sa"],
      ["Kiribati","oc"],
      ["Lesotho","af"],
      [["Moldau","Moldova"],"eu"],
      ["Bahrain","as"],
      ["Dominica","na",["Insel in der Karibik","Island in the Caribbean"]],
      [["Komoren","Comoros"],"af"]
    ] },
    { id: 'continent-cities', type: 'choice', q: ["Auf welchem Kontinent liegt die Stadt?","On which continent is the city?"], ch: CONT, o: [
      ["Windhoek","af",["Namibia","Namibia"]],
      ["Asunción","sa",["Paraguay","Paraguay"]],
      ["Halifax","na",["Kanada","Canada"]],
      [["Taschkent","Tashkent"],"as",["Usbekistan","Uzbekistan"]],
      ["Suva","oc",["Fidschi","Fiji"]],
      ["Lomé","af",["Togo","Togo"]],
      ["Guayaquil","sa",["Ecuador","Ecuador"]],
      ["Tirana","eu",["Albanien","Albania"]],
      ["Christchurch","oc",["Neuseeland","New Zealand"]],
      [["Karatschi","Karachi"],"as",["Pakistan","Pakistan"]],
      ["Managua","na",["Nicaragua, Zentralamerika gehört zu Nordamerika","Nicaragua, Central America is part of North America"]]
    ] },
    { id: 'legs', type: 'num', q: ["Wie viele Beine hat das Tier?","How many legs does the animal have?"], o: [
      [["Hummer","Lobster"],10,["inkl. Scherenbeine","incl. claw legs"]],
      [["Kellerassel","Woodlouse"],14,["7 Paare","7 pairs"]],
      [["Zecke (erwachsen)","Tick (adult)"],8],
      [["Zecke (Larve)","Tick (larva)"],6,["Das vierte Paar kommt erst später","The fourth pair only comes later"]],
      [["Weberknecht","Harvestman"],8],
      [["Blindschleiche","Slow worm"],0,["Eine Echse ohne Beine","A lizard without legs"]],
      [["Skorpion","Scorpion"],8,["Die Scheren zählen nicht als Beine","The pincers are not legs"]],
      [["Floh","Flea"],6],
      [["Strauß","Ostrich"],2],
      [["Krabbe","Crab"],10,["inkl. Scherenbeine","incl. claw legs"]],
      [["Libelle","Dragonfly"],6]
    ] },
    { id: 'team-size', type: 'num', q: ['Wie viele Spieler einer Mannschaft stehen gleichzeitig auf dem Feld?', 'How many players per team are on the field at once?'],
      o: [
      [['Fußball', 'Football (soccer)'], 11], ['Basketball', 5], ['Volleyball', 6], ['Handball', 7, ['inkl. Torwart', 'incl. goalkeeper']],
      [['Eishockey', 'Ice hockey'], 6, ['inkl. Torwart', 'incl. goalie']], ['Baseball', 9], ['Rugby Union', 15],
      [['Feldhockey', 'Field hockey'], 11], [['Wasserball', 'Water polo'], 7, ['inkl. Torwart', 'incl. goalkeeper']],
      ['American Football', 11], ['Cricket', 11]
    ] },
    { id: 'dach-cities', type: 'text', q: ['In welchem Land liegt die Stadt?', 'Which country is the city in?'], o: [
      ['Salzburg', [['Österreich', 'Austria']]],
      ['Basel', [['Schweiz', 'Switzerland'], 'Suisse', 'Svizzera']],
      [['Krakau', 'Kraków'], [['Polen', 'Poland'], 'Polska']],
      ['Porto', ['Portugal']],
      [['Sevilla', 'Seville'], [['Spanien', 'Spain'], 'España']],
      [['Göteborg', 'Gothenburg'], [['Schweden', 'Sweden'], 'Sverige']],
      [['Antwerpen', 'Antwerp'], [['Belgien', 'Belgium'], 'Belgique', 'België']],
      ['Thessaloniki', [['Griechenland', 'Greece']]],
      ['Aarhus', [['Dänemark', 'Denmark'], 'Danmark']],
      [['Brünn (Brno)', 'Brno'], [['Tschechien', 'Czechia'], 'Tschechische Republik', 'Czech Republic']],
      ['Split', [['Kroatien', 'Croatia'], 'Hrvatska']]
    ] },
    { id: 'dish-origin', type: 'text', q: ["Aus welchem Land stammt das Gericht?","Which country does the dish come from?"], o: [
      ["Bibimbap",["Korea",["Südkorea","South Korea"],["Nordkorea","North Korea"]],["Reis mit Gemüse, Fleisch und Ei","Rice with vegetables, meat and egg"]],
      ["Moussaka",[["Griechenland","Greece"]]],
      ["Poutine",[["Kanada","Canada"],["Québec","Quebec"]],["Pommes mit Käse und Bratensoße","Chips with cheese curds and gravy"]],
      ["Ceviche",["Peru","Perú","Ecuador"],["Roher Fisch in Limettensaft","Raw fish in lime juice"]],
      ["Pastéis de Nata",["Portugal"],["Blätterteigtörtchen mit Pudding","Custard tarts"]],
      ["Rendang",[["Indonesien","Indonesia"],"Malaysia"],["Lange geschmortes Rindfleisch mit Kokosmilch","Slow-cooked beef with coconut milk"]],
      ["Injera",[["Äthiopien","Ethiopia"],"Eritrea"],["Fladen aus Teffmehl","Flatbread made from teff"]],
      ["Khachapuri",[["Georgien","Georgia"]],["Käsebrot, oft mit Ei","Cheese bread, often with an egg"]],
      ["Tajine",[["Marokko","Morocco"],["Algerien","Algeria"],["Tunesien","Tunisia"]],["Schmorgericht aus dem Tontopf","Stew from a clay pot"]],
      ["Arepas",["Venezuela",["Kolumbien","Colombia"]],["Gefüllte Maisfladen","Stuffed corn cakes"]],
      ["Raclette",[["Schweiz","Switzerland"],"Suisse","Svizzera",["Frankreich","France"]]]
    ] },
    { id: 'animal-class', type: 'choice', q: ['Zu welcher Tierklasse gehört das Tier?', 'Which class does the animal belong to?'],
      ch: [['mam', 'Säugetier', 'Mammal', null, ['Säuger', 'Säugetiere', 'Mammals']], ['bird', 'Vogel', 'Bird', null, ['Vögel', 'Birds']],
        ['rep', 'Reptil', 'Reptile', null, ['Reptilien', 'Kriechtier', 'Echse', 'Reptiles', 'Lizard']], ['amp', 'Amphibie', 'Amphibian', null, ['Amphibien', 'Lurch', 'Lurche', 'Amphibians']],
        ['fish', 'Fisch', 'Fish', null, ['Fische', 'Knochenfisch']], ['ins', 'Insekt', 'Insect', null, ['Insekten', 'Insects']]], o: [
      [['Hering', 'Herring'], 'fish'], [['Blindschleiche', 'Slow worm'], 'rep', ['Eine beinlose Echse', 'A legless lizard']], ['Kiwi', 'bird'],
      [['Aal', 'Eel'], 'fish'], [['Molch', 'Newt'], 'amp'], [['Libelle', 'Dragonfly'], 'ins'], ['Gecko', 'rep'],
      [['Erdferkel', 'Aardvark'], 'mam'], [['Kröte', 'Toad'], 'amp'], [['Flughund', 'Flying fox (fruit bat)'], 'mam'],
      [['Marienkäfer', 'Ladybird'], 'ins']
    ] },
    { id: 'sports-stars', type: 'text', q: ['In welcher Sportart wurde die Person berühmt?', 'Which sport made this person famous?'], o: [
      ['Roger Federer', ['Tennis']],
      ['Michael Jordan', ['Basketball', 'NBA']],
      ['Tiger Woods', ['Golf']],
      ['Michael Schumacher', [['Formel 1', 'Formula 1'], 'Formel Eins', 'F1', 'Motorsport', 'Autorennen', 'Rennsport', 'Motor racing']],
      ['Usain Bolt', [['Leichtathletik (Sprint)', 'Athletics (sprinting)'], 'Leichtathletik', 'Sprint', 'Sprinten', 'Laufen', '100-Meter-Lauf', 'Athletics', 'Track and field', 'Sprinting', 'Running']],
      ['Pelé', [['Fußball', 'Football (soccer)'], 'Fussball', 'Football', 'Soccer']],
      ['Michael Phelps', [['Schwimmen', 'Swimming']]],
      ['Magnus Carlsen', [['Schach', 'Chess']]],
      ['Simone Biles', [['Turnen (Kunstturnen)', 'Gymnastics'], 'Turnen', 'Kunstturnen', 'Geräteturnen', 'Gymnastik', 'Artistic gymnastics']],
      ['Wayne Gretzky', [['Eishockey', 'Ice hockey'], 'Hockey', 'NHL']],
      ['Katarina Witt', [['Eiskunstlauf', 'Figure skating'], 'Eiskunstlaufen', 'Eislaufen', 'Ice skating', 'Skating']]
    ] },
    { id: 'band-members', type: 'text', q: ['In welcher Band spielte oder sang die Person?', 'Which band was this person in?'], o: [
      ['Freddie Mercury', ['Queen']],
      ['Mick Jagger', ['The Rolling Stones', 'Rolling Stones', 'Stones']],
      ['Ringo Starr', ['The Beatles', 'Beatles']],
      ['Kurt Cobain', ['Nirvana']],
      ['Agnetha Fältskog', ['ABBA']],
      ['Bono', ['U2']],
      ['Chris Martin', ['Coldplay']],
      ['Axl Rose', ['Guns N’ Roses', "Guns N' Roses", 'Guns N Roses', 'Guns and Roses', 'Guns n Roses']],
      ['Campino', ['Die Toten Hosen', 'Toten Hosen', 'Tote Hosen']],
      ['Till Lindemann', ['Rammstein']],
      ['Robbie Williams', ['Take That'], ['Bevor er solo erfolgreich wurde', 'Before his solo career']]
    ] },
    { id: 'currencies', type: 'text', q: ['Wie heißt die offizielle Währung?', 'What is the official currency called?'], o: [
      [['Schweiz', 'Switzerland'], [['Schweizer Franken', 'Swiss franc'], 'Franken', 'Franc', 'Franc suisse', 'CHF']],
      ['Japan', ['Yen', 'Japanischer Yen', 'Japanese yen', 'JPY']],
      [['Vereinigtes Königreich', 'United Kingdom'], [['Pfund Sterling', 'Pound sterling'], 'Pfund', 'Pound', 'Britisches Pfund', 'British pound', 'Sterling', 'GBP']],
      [['Kroatien', 'Croatia'], ['Euro', 'EUR'], ['Seit 2023 (vorher Kuna)', 'Since 2023 (formerly kuna)']],
      [['Polen', 'Poland'], ['Złoty', 'Zloty', 'Polnischer Złoty', 'Polish zloty', 'PLN']],
      [['Ungarn', 'Hungary'], ['Forint', 'HUF']],
      ['China', [['Renminbi (Yuan)', 'Renminbi (yuan)'], 'Renminbi', 'Yuan', 'RMB', 'CNY']],
      [['Indien', 'India'], [['Indische Rupie', 'Indian rupee'], 'Rupie', 'Rupee', 'Rupien', 'Rupees', 'INR']],
      [['Südafrika', 'South Africa'], ['Rand', 'Südafrikanischer Rand', 'South African rand', 'ZAR']],
      [['Brasilien', 'Brazil'], [['Brasilianischer Real', 'Brazilian real'], 'Real', 'Reais', 'BRL']],
      [['Türkei', 'Turkey'], [['Türkische Lira', 'Turkish lira'], 'Lira', 'TRY']]
    ] },
    { id: 'polyhedra', type: 'num', q: ['Wie viele Flächen hat der Körper?', 'How many faces does the solid have?'], o: [
      [['Würfel', 'Cube'], 6], [['Tetraeder', 'Tetrahedron'], 4], [['Oktaeder', 'Octahedron'], 8], [['Dodekaeder', 'Dodecahedron'], 12],
      [['Ikosaeder', 'Icosahedron'], 20], [['Quader', 'Cuboid'], 6], [['Quadratische Pyramide', 'Square pyramid'], 5],
      [['Dreiecksprisma', 'Triangular prism'], 5], [['Klassischer Fußball (Leder-Flächen)', 'Classic football (leather panels)'], 32, ['12 Fünfecke + 20 Sechsecke', '12 pentagons + 20 hexagons']],
      [['Sechseckiges Prisma', 'Hexagonal prism'], 8], [['Fünfeckige Pyramide', 'Pentagonal pyramid'], 6]
    ] },
    { id: 'states-of-matter', type: 'choice', q: ['In welchem Zustand ist der Stoff bei 20 °C und Normaldruck?', 'What state is the substance in at 20 °C and normal pressure?'],
      ch: [['s', 'Fest', 'Solid', null, ['Feststoff', 'Festkörper', 'fester Zustand']], ['l', 'Flüssig', 'Liquid', null, ['Flüssigkeit']], ['g', 'Gasförmig', 'Gas', null, ['Gas', 'Gaseous']]], o: [
      [['Quecksilber', 'Mercury'], 'l'], [['Brom', 'Bromine'], 'l'], ['Gallium', 's', ['Schmilzt bei 29,8 °C', 'Melts at 29.8 °C']],
      [['Sauerstoff', 'Oxygen'], 'g'], [['Eisen', 'Iron'], 's'], [['Chlor', 'Chlorine'], 'g'], [['Jod', 'Iodine'], 's'], ['Helium', 'g'],
      ['Ethanol', 'l'], [['Kohlendioxid', 'Carbon dioxide'], 'g'], [['Natrium', 'Sodium'], 's']
    ] },
    { id: 'island-oceans', type: 'choice', q: ['In welchem Ozean liegt die Insel bzw. Inselgruppe?', 'Which ocean is the island (group) in?'],
      ch: [['atl', 'Atlantik', 'Atlantic', null, ['Atlantischer Ozean', 'Atlantic Ocean', 'Nordatlantik', 'Südatlantik']], ['pac', 'Pazifik', 'Pacific', null, ['Pazifischer Ozean', 'Stiller Ozean', 'Pacific Ocean', 'Südpazifik', 'Nordpazifik']],
        ['ind', 'Indischer Ozean', 'Indian Ocean', null, ['Indik', 'Indischer']]], o: [
      ['Hawaii', 'pac'], [['Madagaskar', 'Madagascar'], 'ind'], [['Island', 'Iceland'], 'atl'], [['Kanarische Inseln', 'Canary Islands'], 'atl'],
      [['Malediven', 'Maldives'], 'ind'], [['Fidschi', 'Fiji'], 'pac'], ['Bermuda', 'atl'], ['Mauritius', 'ind'], ['Tahiti', 'pac'],
      [['Azoren', 'Azores'], 'atl'], [['Galápagos-Inseln', 'Galápagos Islands'], 'pac']
    ] },
    { id: 'moons', type: 'choice', q: ['Um welchen Planeten kreist der Mond?', 'Which planet does the moon orbit?'],
      ch: [['earth', 'Erde', 'Earth'], ['mars', 'Mars', 'Mars'], ['jup', 'Jupiter', 'Jupiter'], ['sat', 'Saturn', 'Saturn'],
        ['ura', 'Uranus', 'Uranus'], ['nep', 'Neptun', 'Neptune']], o: [
      [['Der Mond', 'The Moon'], 'earth'], ['Titan', 'sat'], ['Phobos', 'mars'], [['Ganymed', 'Ganymede'], 'jup'], ['Triton', 'nep'],
      ['Io', 'jup'], ['Deimos', 'mars'], ['Enceladus', 'sat'], ['Titania', 'ura'], ['Europa', 'jup'], ['Oberon', 'ura']
    ] },
    { id: 'zodiac', type: 'choice', q: ['Welches Sternzeichen hat, wer an diesem Tag geboren ist?', 'Which zodiac sign does someone born on this day have?'],
      ch: [['ari', 'Widder', 'Aries'], ['tau', 'Stier', 'Taurus'], ['gem', 'Zwillinge', 'Gemini'], ['can', 'Krebs', 'Cancer'],
        ['leo', 'Löwe', 'Leo'], ['vir', 'Jungfrau', 'Virgo'], ['lib', 'Waage', 'Libra'], ['sco', 'Skorpion', 'Scorpio', null, ['Scorpius']],
        ['sag', 'Schütze', 'Sagittarius'], ['cap', 'Steinbock', 'Capricorn'], ['aqu', 'Wassermann', 'Aquarius'], ['pis', 'Fische', 'Pisces']], o: [
      [['14. Februar', '14 February'], 'aqu'], [['10. März', '10 March'], 'pis'], [['1. April', '1 April'], 'ari'], [['10. Mai', '10 May'], 'tau'],
      [['10. Juni', '10 June'], 'gem'], [['4. Juli', '4 July'], 'can'], [['1. August', '1 August'], 'leo'], [['1. September', '1 September'], 'vir'],
      [['10. Oktober', '10 October'], 'lib'], [['5. November', '5 November'], 'sco'], [['24. Dezember', '24 December'], 'cap']
    ] },
    { id: 'mythology', type: 'choice', q: ["Aus welcher Mythologie stammt die Gottheit?","Which mythology is the deity from?"],
      ch: [['gr', 'Griechisch', 'Greek', null, ['Griechische', 'Griechenland', 'Greece', 'Ancient Greek']], ['ro', 'Römisch', 'Roman', null, ['Römische', 'Rom', 'Rome', 'Ancient Roman']],
        ['no', 'Nordisch', 'Norse', null, ['Nordische', 'Germanisch', 'Germanische', 'Wikinger', 'Skandinavisch', 'Nordic', 'Viking', 'Germanic', 'Scandinavian']],
        ['eg', 'Ägyptisch', 'Egyptian', null, ['Ägyptische', 'Ägypten', 'Egypt', 'Altägyptisch', 'Ancient Egyptian']]], o: [
      [["Hephaistos","Hephaestus"],"gr",["Gott der Schmiede","God of the forge"]],
      [["Vulcanus","Vulcan"],"ro",["Gott des Feuers","God of fire"]],
      ["Freya","no",["Göttin der Liebe","Goddess of love"]],
      ["Bastet","eg",["Göttin mit Katzenkopf","Goddess with a cat’s head"]],
      [["Baldur","Baldr"],"no",["Gott des Lichts","God of light"]],
      ["Minerva","ro",["Göttin der Weisheit","Goddess of wisdom"]],
      [["Thot","Thoth"],"eg",["Gott der Schrift","God of writing"]],
      ["Heimdall","no",["Wächter der Götter","Watchman of the gods"]],
      ["Demeter","gr",["Göttin der Ernte","Goddess of the harvest"]],
      ["Janus","ro",["Gott mit zwei Gesichtern","God with two faces"]],
      ["Hestia","gr",["Göttin des Herdfeuers","Goddess of the hearth"]]
    ] },
    { id: 'official-language', type: 'text', q: ['Welche Sprache ist dort Amtssprache?', 'What is the official language there?'], o: [
      [['Brasilien', 'Brazil'], [['Portugiesisch', 'Portuguese']]],
      [['Kolumbien', 'Colombia'], [['Spanisch', 'Spanish'], 'Español', 'Kastilisch', 'Castilian']],
      ['Monaco', [['Französisch', 'French']]],
      [['Jamaika', 'Jamaica'], [['Englisch', 'English']]],
      [['Ägypten', 'Egypt'], [['Arabisch', 'Arabic']]],
      ['Liechtenstein', [['Deutsch', 'German']]],
      ['Iran', [['Persisch (Farsi)', 'Persian (Farsi)'], 'Persisch', 'Farsi', 'Persian']],
      ['Suriname', [['Niederländisch', 'Dutch'], 'Holländisch']],
      [['Indonesien', 'Indonesia'], [['Indonesisch', 'Indonesian'], 'Bahasa Indonesia', 'Bahasa']],
      ['Andorra', [['Katalanisch', 'Catalan'], 'Català']],
      [['Tansania', 'Tanzania'], [['Swahili', 'Swahili'], 'Suaheli', 'Kiswahili', 'Englisch', 'English'], ['Swahili und Englisch', 'Swahili and English']]
    ] },
    { id: 'si-units', type: 'choice', q: ['In welcher Einheit misst man das?', 'Which unit is this measured in?'],
      ch: [['V', 'Volt', 'Volt', null, ['V']], ['A', 'Ampere', 'Ampere', null, ['A', 'Amp', 'Amps', 'Ampère']], ['W', 'Watt', 'Watt', null, ['W']],
        ['O', 'Ohm', 'Ohm'], ['Hz', 'Hertz', 'Hertz', null, ['Hz']], ['N', 'Newton', 'Newton', null, ['N']], ['J', 'Joule', 'Joule', null, ['J']],
        ['K', 'Kelvin', 'Kelvin', null, ['K']], ['Pa', 'Pascal', 'Pascal', null, ['Pa']], ['kg', 'Kilogramm', 'Kilogram', null, ['kg', 'Kilo', 'Kilogramme']],
        ['cd', 'Candela', 'Candela', null, ['cd']]], o: [
      [['Elektrische Spannung', 'Voltage'], 'V'], [['Stromstärke', 'Electric current'], 'A'], [['Leistung', 'Power'], 'W'],
      [['Elektrischer Widerstand', 'Electrical resistance'], 'O'], [['Frequenz', 'Frequency'], 'Hz'], [['Kraft', 'Force'], 'N'],
      [['Energie', 'Energy'], 'J'], [['Temperatur (SI-Basiseinheit)', 'Temperature (SI base unit)'], 'K'], [['Druck', 'Pressure'], 'Pa'],
      [['Masse', 'Mass'], 'kg'], [['Lichtstärke', 'Luminous intensity'], 'cd']
    ] },

    /* ------------------------------------------------------------ RANK (listed in correct order) */
    { id: 'rank-inventions', type: 'rank', q: ['Ordne die Erfindungen chronologisch.', 'Put the inventions in chronological order.'], hint: ORDER_EARLY, o: [
      [['Das Rad', 'The wheel'], ['ca. 3500 v. Chr.', 'c. 3500 BC']], [['Buchdruck mit beweglichen Lettern', 'Movable-type printing press'], ['ca. 1450', 'c. 1450']],
      [['Fernrohr', 'Telescope'], '1608'], [['Dampflokomotive', 'Steam locomotive'], '1804'], [['Telefon', 'Telephone'], '1876'],
      [['Automobil', 'Automobile'], '1886'], [['Motorflugzeug', 'Powered aeroplane'], '1903'], [['Penicillin', 'Penicillin'], '1928'],
      [['Computer (Zuse Z3)', 'Computer (Zuse Z3)'], '1941'], ['World Wide Web', '1989'], ['iPhone', '2007']
    ] },
    { id: 'rank-diameter', type: 'rank', q: ['Ordne nach Durchmesser.', 'Order by diameter.'], hint: ['1 = größter', '1 = largest'], o: [
      [['Sonne', 'Sun'], '1.392.700 km'], ['Jupiter', '139.820 km'], ['Saturn', '116.460 km'], ['Uranus', '50.724 km'],
      [['Neptun', 'Neptune'], '49.244 km'], [['Erde', 'Earth'], '12.742 km'], ['Venus', '12.104 km'], ['Mars', '6.779 km'],
      [['Ganymed (Jupitermond)', 'Ganymede (moon of Jupiter)'], '5.268 km'], [['Merkur', 'Mercury'], '4.879 km'], [['Mond (Erdmond)', 'The Moon'], '3.474 km']
    ] },
    { id: 'rank-mountains', type: 'rank', q: ['Ordne die Berge nach Höhe.', 'Order the mountains by height.'], hint: ['1 = höchster', '1 = highest'], o: [
      ['Mount Everest', '8.849 m'], ['K2', '8.611 m'], ['Aconcagua', '6.961 m'], ['Denali', '6.190 m'], [['Kilimandscharo', 'Kilimanjaro'], '5.895 m'],
      ['Elbrus', '5.642 m'], ['Mont Blanc', '4.806 m'], ['Matterhorn', '4.478 m'], ['Großglockner', '3.798 m'], ['Zugspitze', '2.962 m'],
      ['Ben Nevis', '1.345 m']
    ] },
    { id: 'rank-population', type: 'rank', q: ['Ordne die Länder nach Einwohnerzahl.', 'Order the countries by population.'], hint: ['1 = meiste Einwohner', '1 = most people'], o: [
      [['Indien', 'India'], ['ca. 1,46 Mrd.', 'c. 1.46 bn']], ['USA', ['ca. 340 Mio.', 'c. 340 m']], [['Brasilien', 'Brazil'], ['ca. 212 Mio.', 'c. 212 m']],
      [['Russland', 'Russia'], ['ca. 144 Mio.', 'c. 144 m']], ['Japan', ['ca. 123 Mio.', 'c. 123 m']], [['Deutschland', 'Germany'], ['ca. 83 Mio.', 'c. 83 m']],
      [['Frankreich', 'France'], ['ca. 68 Mio.', 'c. 68 m']], [['Spanien', 'Spain'], ['ca. 49 Mio.', 'c. 49 m']],
      [['Australien', 'Australia'], ['ca. 27 Mio.', 'c. 27 m']], [['Schweiz', 'Switzerland'], ['ca. 9 Mio.', 'c. 9 m']],
      [['Island', 'Iceland'], ['ca. 0,4 Mio.', 'c. 0.4 m']]
    ] },
    { id: 'rank-history', type: 'rank', q: ['Ordne die Ereignisse chronologisch.', 'Put the events in chronological order.'], hint: ORDER_EARLY, o: [
      [['Bau der Cheops-Pyramide', 'Great Pyramid of Giza built'], ['ca. 2560 v. Chr.', 'c. 2560 BC']],
      [['Gründung Roms (Sage)', 'Founding of Rome (legend)'], ['753 v. Chr.', '753 BC']],
      [['Ermordung Julius Caesars', 'Assassination of Julius Caesar'], ['44 v. Chr.', '44 BC']],
      [['Kaiserkrönung Karls des Großen', 'Charlemagne crowned emperor'], '800'], ['Magna Carta', '1215'],
      [['Kolumbus erreicht Amerika', 'Columbus reaches the Americas'], '1492'], [['Luthers 95 Thesen', 'Luther’s 95 Theses'], '1517'],
      [['Französische Revolution', 'French Revolution'], '1789'], [['Beginn des Ersten Weltkriegs', 'Start of World War I'], '1914'],
      [['Erste Mondlandung', 'First Moon landing'], '1969'], [['Fall der Berliner Mauer', 'Fall of the Berlin Wall'], '1989']
    ] },
    { id: 'rank-animal-weight', type: 'rank', q: ['Ordne die Tiere nach Gewicht (ausgewachsen).', 'Order the animals by weight (adult).'], hint: ['1 = schwerstes', '1 = heaviest'], o: [
      [['Blauwal', 'Blue whale'], ['bis 150 t', 'up to 150 t']], [['Afrikanischer Elefant', 'African elephant'], ['ca. 6 t', 'c. 6 t']],
      [['Flusspferd', 'Hippopotamus'], ['ca. 1,5 t', 'c. 1.5 t']], ['Giraffe', ['ca. 1 t', 'c. 1 t']], [['Eisbär', 'Polar bear'], ['ca. 450 kg', 'c. 450 kg']],
      ['Tiger', ['ca. 200 kg', 'c. 200 kg']], [['Strauß', 'Ostrich'], ['ca. 110 kg', 'c. 110 kg']], ['Wolf', ['ca. 40 kg', 'c. 40 kg']],
      [['Biber', 'Beaver'], ['ca. 20 kg', 'c. 20 kg']], [['Hauskatze', 'House cat'], ['ca. 4 kg', 'c. 4 kg']], [['Kolibri', 'Hummingbird'], ['ca. 4 g', 'c. 4 g']]
    ] },
    { id: 'rank-films', type: 'rank', q: ['Ordne die Filme nach Erscheinungsjahr.', 'Order the films by release year.'], hint: ORDER_EARLY, o: [
      ['Casablanca', '1942'], ['Psycho', '1960'], [['Der Pate', 'The Godfather'], '1972'], [['Krieg der Sterne (Star Wars)', 'Star Wars'], '1977'],
      [['E.T. – Der Außerirdische', 'E.T. the Extra-Terrestrial'], '1982'], ['Jurassic Park', '1993'], ['Titanic', '1997'], ['Matrix', '1999'],
      [['Der Herr der Ringe: Die Gefährten', 'The Lord of the Rings: The Fellowship of the Ring'], '2001'], ['Avatar', '2009'], ['Barbie', '2023']
    ] },
    { id: 'rank-area', type: 'rank', q: ['Ordne die Länder nach Fläche.', 'Order the countries by area.'], hint: ['1 = größtes', '1 = largest'], o: [
      [['Russland', 'Russia'], ['17,1 Mio. km²', '17.1 m km²']], [['Kanada', 'Canada'], ['9,98 Mio. km²', '9.98 m km²']], ['USA', ['9,83 Mio. km²', '9.83 m km²']],
      [['Brasilien', 'Brazil'], ['8,5 Mio. km²', '8.5 m km²']], [['Australien', 'Australia'], ['7,7 Mio. km²', '7.7 m km²']],
      [['Indien', 'India'], ['3,3 Mio. km²', '3.3 m km²']], [['Argentinien', 'Argentina'], ['2,8 Mio. km²', '2.8 m km²']],
      [['Ägypten', 'Egypt'], ['1,0 Mio. km²', '1.0 m km²']], [['Deutschland', 'Germany'], '357.600 km²'], [['Österreich', 'Austria'], '83.900 km²'],
      ['Monaco', ['2 km²', '2 km²']]
    ] },
    { id: 'rank-births', type: 'rank', q: ['Ordne nach Geburtsjahr.', 'Order by year of birth.'], hint: ORDER_EARLY, o: [
      [['Kleopatra', 'Cleopatra'], ['69 v. Chr.', '69 BC']], ['Leonardo da Vinci', '1452'], ['William Shakespeare', '1564'], ['Isaac Newton', '1643'],
      ['Johann Wolfgang von Goethe', '1749'], ['Wolfgang Amadeus Mozart', '1756'], [['Napoleon Bonaparte', 'Napoleon Bonaparte'], '1769'],
      ['Charles Darwin', '1809'], ['Albert Einstein', '1879'], ['Marilyn Monroe', '1926'], ['Michael Jackson', '1958']
    ] },
    { id: 'rank-rivers', type: 'rank', q: ['Ordne die Flüsse nach Länge.', 'Order the rivers by length.'], hint: ['1 = längster', '1 = longest'], o: [
      [['Nil', 'Nile'], ['ca. 6.650 km', 'c. 6,650 km']], [['Jangtse', 'Yangtze'], ['ca. 6.300 km', 'c. 6,300 km']], [['Wolga', 'Volga'], ['ca. 3.530 km', 'c. 3,530 km']],
      [['Donau', 'Danube'], ['ca. 2.850 km', 'c. 2,850 km']], [['Rhein', 'Rhine'], ['ca. 1.230 km', 'c. 1,230 km']], ['Elbe', ['ca. 1.090 km', 'c. 1,090 km']],
      ['Loire', ['ca. 1.010 km', 'c. 1,010 km']], ['Seine', ['ca. 780 km', 'c. 780 km']], ['Po', ['ca. 650 km', 'c. 650 km']],
      ['Main', ['ca. 525 km', 'c. 525 km']], [['Themse', 'Thames'], ['ca. 350 km', 'c. 350 km']]
    ] },
    { id: 'rank-german-cities', type: 'rank', q: ['Ordne die deutschen Städte nach Einwohnerzahl.', 'Order the German cities by population.'], hint: ['1 = meiste Einwohner', '1 = most people'], o: [
      ['Berlin', ['ca. 3,7 Mio.', 'c. 3.7 m']], ['Hamburg', ['ca. 1,9 Mio.', 'c. 1.9 m']], [['München', 'Munich'], ['ca. 1,5 Mio.', 'c. 1.5 m']],
      [['Köln', 'Cologne'], ['ca. 1,0 Mio.', 'c. 1.0 m']], ['Frankfurt am Main', ['ca. 770.000', 'c. 770,000']], ['Stuttgart', ['ca. 630.000', 'c. 630,000']],
      [['Hannover', 'Hanover'], ['ca. 550.000', 'c. 550,000']], ['Bonn', ['ca. 330.000', 'c. 330,000']], ['Freiburg im Breisgau', ['ca. 235.000', 'c. 235,000']],
      ['Heidelberg', ['ca. 160.000', 'c. 160,000']], ['Weimar', ['ca. 65.000', 'c. 65,000']]
    ] },
    { id: 'rank-olympics', type: 'rank', q: ['Ordne die Olympischen Sommerspiele chronologisch.', 'Put the Summer Olympics in chronological order.'], hint: ORDER_EARLY, o: [
      ['Berlin', '1936'], [['Mexiko-Stadt', 'Mexico City'], '1968'], [['München', 'Munich'], '1972'], [['Montreal', 'Montreal'], '1976'],
      [['Moskau', 'Moscow'], '1980'], ['Seoul', '1988'], ['Barcelona', '1992'], ['Atlanta', '1996'], ['Sydney', '2000'],
      [['Peking', 'Beijing'], '2008'], ['Rio de Janeiro', '2016']
    ] },
    { id: 'rank-speed', type: 'rank', q: ['Ordne nach Geschwindigkeit.', 'Order by speed.'], hint: ['1 = schnellstes', '1 = fastest'], o: [
      [['Licht', 'Light'], ['ca. 1,08 Mrd. km/h', 'c. 1.08 bn km/h']], [['Internationale Raumstation ISS', 'International Space Station (ISS)'], ['ca. 27.600 km/h', 'c. 27,600 km/h']],
      [['Concorde (Reiseflug)', 'Concorde (cruising)'], ['ca. 2.180 km/h', 'c. 2,180 km/h']], [['Schall in Luft', 'Sound in air'], ['ca. 1.235 km/h', 'c. 1,235 km/h']],
      [['Passagierjet (Reiseflug)', 'Passenger jet (cruising)'], ['ca. 900 km/h', 'c. 900 km/h']], [['Formel-1-Auto (Höchstgeschwindigkeit)', 'Formula 1 car (top speed)'], ['ca. 350 km/h', 'c. 350 km/h']],
      [['Gepard (Sprint)', 'Cheetah (sprint)'], ['ca. 100 km/h', 'c. 100 km/h']], [['Usain Bolt (Spitze)', 'Usain Bolt (top speed)'], ['ca. 44 km/h', 'c. 44 km/h']],
      [['Radfahrer im Alltag', 'Everyday cyclist'], ['ca. 15–20 km/h', 'c. 15–20 km/h']], [['Mensch beim Gehen', 'Person walking'], ['ca. 5 km/h', 'c. 5 km/h']],
      [['Weinbergschnecke', 'Garden snail'], ['ca. 0,005 km/h', 'c. 0.005 km/h']]
    ] },
    { id: 'rank-companies', type: 'rank', q: ['Ordne die Unternehmen nach Gründungsjahr.', 'Order the companies by founding year.'], hint: ORDER_EARLY, o: [
      ['Nokia', '1865'], ['Nintendo', '1889'], ['LEGO', '1932'], ['IKEA', '1943'], ['Adidas', '1949'], ['Microsoft', '1975'],
      ['Amazon', '1994'], ['Google', '1998'], ['Facebook', '2004'], ['Spotify', '2006'], ['Instagram', '2010']
    ] },
    { id: 'rank-structures', type: 'rank', q: ['Ordne die Bauwerke nach Höhe.', 'Order the structures by height.'], hint: ['1 = höchstes', '1 = tallest'], o: [
      ['Burj Khalifa', '828 m'], ['Shanghai Tower', '632 m'], ['CN Tower', '553 m'], [['Berliner Fernsehturm', 'Berlin TV Tower'], '368 m'],
      [['Eiffelturm', 'Eiffel Tower'], '330 m'], [['Golden Gate Bridge (Pylone)', 'Golden Gate Bridge (towers)'], '227 m'],
      [['Kölner Dom', 'Cologne Cathedral'], '157 m'], [['Cheops-Pyramide (heute)', 'Great Pyramid of Giza (today)'], '139 m'],
      [['Freiheitsstatue (mit Sockel)', 'Statue of Liberty (with pedestal)'], '93 m'], [['Schiefer Turm von Pisa', 'Leaning Tower of Pisa'], '56 m'],
      [['Brandenburger Tor', 'Brandenburg Gate'], '26 m']
    ] },
    { id: 'rank-consoles', type: 'rank', q: ['Ordne nach Erscheinungsjahr (Erstveröffentlichung).', 'Order by year of first release.'], hint: ORDER_EARLY, o: [
      [['Pong (Spielautomat)', 'Pong (arcade)'], '1972'], ['Atari 2600', '1977'], ['Game Boy', '1989'], ['PlayStation', '1994'], ['Nintendo 64', '1996'],
      ['PlayStation 2', '2000'], ['Wii', '2006'], ['PlayStation 4', '2013'], ['Nintendo Switch', '2017'], ['PlayStation 5', '2020'], ['Nintendo Switch 2', '2025']
    ] },

    /* ------------------------------------------------------------ NUMBER */
    { id: 'how-many', type: 'num', q: ['Wie viele?', 'How many?'], o: [
      [['Tasten auf einem Klavier', 'Keys on a piano'], 88], [['Felder auf einem Schachbrett', 'Squares on a chessboard'], 64],
      [['Karten in einem Poker-Blatt (ohne Joker)', 'Cards in a standard deck (no jokers)'], 52],
      [['Knochen im Körper eines Erwachsenen', 'Bones in an adult human body'], 206], [['Sterne auf der US-Flagge', 'Stars on the US flag'], 50],
      [['Herzen eines Oktopus', 'Hearts of an octopus'], 3], [['Mitgliedstaaten der EU', 'EU member states'], 27],
      [['Kästchen in einem Sudoku', 'Cells in a sudoku'], 81], [['Minuten eines Fußballspiels (reguläre Spielzeit)', 'Minutes in a football match (regular time)'], 90],
      [['Zähne eines Erwachsenen (mit Weisheitszähnen)', 'Adult teeth (incl. wisdom teeth)'], 32], [['Bundesländer in Deutschland', 'States of Germany'], 16]
    ] },
    { id: 'which-year', type: 'num', q: ['In welchem Jahr geschah das?', 'In which year did this happen?'], o: [
      [['Untergang der Titanic', 'The Titanic sinks'], 1912], [['Ende des Zweiten Weltkriegs', 'End of World War II'], 1945],
      [['Deutsche Wiedervereinigung', 'German reunification'], 1990], [['Einführung des Euro-Bargelds', 'Euro banknotes and coins introduced'], 2002],
      [['Anschläge vom 11. September', 'The 9/11 attacks'], 2001], [['Reaktorunglück von Tschernobyl', 'Chernobyl disaster'], 1986],
      [['Juri Gagarin fliegt als erster Mensch ins All', 'Yuri Gagarin becomes the first human in space'], 1961],
      [['Schlacht bei Waterloo', 'Battle of Waterloo'], 1815], [['Tod von Prinzessin Diana', 'Death of Princess Diana'], 1997],
      [['Ermordung von John F. Kennedy', 'Assassination of John F. Kennedy'], 1963], [['Fall von Konstantinopel', 'Fall of Constantinople'], 1453]
    ] },

    /* ------------------------------------------------------------ PICTURE CARDS */
    { id: 'flags-1', type: 'text', q: ["Zu welchem Land gehört die Flagge?","Which country does this flag belong to?"], o: [
      [{"img":"img/flag-lv.svg"},[["Lettland","Latvia"]]],
      [{"img":"img/flag-lt.svg"},[["Litauen","Lithuania"]]],
      [{"img":"img/flag-bg.svg"},[["Bulgarien","Bulgaria"]]],
      [{"img":"img/flag-am.svg"},[["Armenien","Armenia"]]],
      [{"img":"img/flag-ci.svg"},[["Elfenbeinküste","Ivory Coast"],["","Côte d’Ivoire"],["","Cote d Ivoire"]]],
      [{"img":"img/flag-tz.svg"},[["Tansania","Tanzania"],["Tanzanien",""]]],
      [{"img":"img/flag-bd.svg"},[["Bangladesch","Bangladesh"]]],
      [{"img":"img/flag-la.svg"},["Laos"]],
      [{"img":"img/flag-ge.svg"},[["Georgien","Georgia"]]],
      [{"img":"img/flag-qa.svg"},[["Katar","Qatar"]]],
      [{"img":"img/flag-mg.svg"},[["Madagaskar","Madagascar"]]]
    ] },
    { id: 'flags-2', type: 'text', q: ["Zu welchem Land gehört die Flagge?","Which country does this flag belong to?"], o: [
      [{"img":"img/flag-kr.png"},[["Südkorea","South Korea"],"Korea",["Republik Korea","Republic of Korea"]]],
      [{"img":"img/flag-ar.png"},[["Argentinien","Argentina"]]],
      [{"img":"img/flag-gr.png"},[["Griechenland","Greece"]]],
      [{"img":"img/flag-za.png"},[["Südafrika","South Africa"]]],
      [{"img":"img/flag-ie.png"},[["Irland","Ireland"],"Eire","Éire"]],
      [{"img":"img/flag-no.png"},[["Norwegen","Norway"],"Norge"]],
      [{"img":"img/flag-pt.png"},["Portugal"]],
      [{"img":"img/flag-au.png"},[["Australien","Australia"]]],
      [{"img":"img/flag-be.png"},[["Belgien","Belgium"],"Belgique","België"]],
      [{"img":"img/flag-mx.png"},[["Mexiko","Mexico"],"México"]],
      [{"img":"img/flag-in.png"},[["Indien","India"]]]
    ] },
    { id: 'landmark-city', type: 'text', q: ['In welcher Stadt steht dieses Wahrzeichen?', 'In which city is this landmark?'], o: [
      [{ img: 'img/lm-eiffel.jpg', name: ['Eiffelturm', 'Eiffel Tower'], credit: 'eiffel' }, ['Paris']],
      [{ img: 'img/lm-colosseum.jpg', name: ['Kolosseum', 'Colosseum'], credit: 'colosseum' }, [['Rom', 'Rome'], 'Roma']],
      [{ img: 'img/lm-brandenburg.jpg', name: ['Brandenburger Tor', 'Brandenburg Gate'], credit: 'brandenburg' }, ['Berlin']],
      [{ img: 'img/lm-liberty.jpg', name: ['Freiheitsstatue', 'Statue of Liberty'], credit: 'liberty' }, ['New York', 'New York City', 'NYC', 'NY']],
      [{ img: 'img/lm-opera.jpg', name: ['Opernhaus Sydney', 'Sydney Opera House'], credit: 'opera' }, ['Sydney']],
      [{ img: 'img/lm-sagrada.jpg', name: ['Sagrada Família', 'Sagrada Família'], credit: 'sagrada' }, ['Barcelona']],
      [{ img: 'img/lm-bigben.jpg', name: ['Big Ben', 'Big Ben'], credit: 'bigben' }, ['London', 'Londres']],
      [{ img: 'img/lm-atomium.jpg', name: ['Atomium', 'Atomium'], credit: 'atomium' }, [['Brüssel', 'Brussels'], 'Bruxelles', 'Brussel']],
      [{ img: 'img/lm-goldengate.jpg', name: ['Golden Gate Bridge', 'Golden Gate Bridge'], credit: 'goldengate' }, ['San Francisco', 'SF']],
      [{ img: 'img/lm-spaceneedle.jpg', name: ['Space Needle', 'Space Needle'], credit: 'spaceneedle' }, ['Seattle']],
      [{ img: 'img/lm-burj.jpg', name: ['Burj Khalifa', 'Burj Khalifa'], credit: 'burj' }, ['Dubai', 'Dubay']]
    ] },
    { id: 'landmark-country', type: 'text', q: ['In welchem Land steht dieses Bauwerk?', 'In which country is this site?'], o: [
      [{ img: 'img/lm-taj.jpg', name: ['Taj Mahal', 'Taj Mahal'], credit: 'taj' }, [['Indien', 'India']]],
      [{ img: 'img/lm-machu.jpg', name: ['Machu Picchu', 'Machu Picchu'], credit: 'machu' }, ['Peru', 'Perú']],
      [{ img: 'img/lm-chichen.jpg', name: ['Chichén Itzá', 'Chichén Itzá'], credit: 'chichen' }, [['Mexiko', 'Mexico'], 'México']],
      [{ img: 'img/lm-petra.jpg', name: ['Petra', 'Petra'], credit: 'petra' }, [['Jordanien', 'Jordan']]],
      [{ img: 'img/lm-angkor.jpg', name: ['Angkor Wat', 'Angkor Wat'], credit: 'angkor' }, [['Kambodscha', 'Cambodia']]],
      [{ img: 'img/lm-neuschwanstein.jpg', name: ['Schloss Neuschwanstein', 'Neuschwanstein Castle'], credit: 'neuschwanstein' }, [['Deutschland', 'Germany']]],
      [{ img: 'img/lm-alhambra.jpg', name: ['Alhambra (Granada)', 'Alhambra (Granada)'], credit: 'alhambra' }, [['Spanien', 'Spain'], 'España']],
      [{ img: 'img/lm-parthenon.jpg', name: ['Parthenon (Akropolis)', 'Parthenon (Acropolis)'], credit: 'parthenon' }, [['Griechenland', 'Greece']]],
      [{ img: 'img/lm-cristo.jpg', name: ['Cristo Redentor (Rio de Janeiro)', 'Christ the Redeemer (Rio de Janeiro)'], credit: 'cristo' }, [['Brasilien', 'Brazil'], 'Brasil']],
      [{ img: 'img/lm-moai.jpg', name: ['Moai (Osterinsel)', 'Moai (Easter Island)'], credit: 'moai' }, ['Chile']],
      [{ img: 'img/lm-sphinx.jpg', name: ['Sphinx von Gizeh', 'Great Sphinx of Giza'], credit: 'sphinx' }, [['Ägypten', 'Egypt']]]
    ] },
    { id: 'fur-patterns', type: 'text', q: ['Welchem Tier gehört dieses Fell, diese Haut oder dieses Gefieder?', 'Which animal does this fur, skin or plumage belong to?'], o: [
      [{ img: 'img/fur-zebra.jpg', name: ['Zebra', 'Zebra'], credit: 'zebra' }, ['Zebra', 'Steppenzebra', 'Plains zebra']],
      [{ img: 'img/fur-tiger.jpg', name: ['Tiger', 'Tiger'], credit: 'tiger' }, ['Tiger', 'Bengal-Tiger', 'Bengal tiger', 'Königstiger']],
      [{ img: 'img/fur-giraffe.jpg', name: ['Giraffe', 'Giraffe'], credit: 'giraffe' }, ['Giraffe']],
      [{ img: 'img/fur-leopard.jpg', name: ['Leopard', 'Leopard'], credit: 'leopard' }, ['Leopard']],
      [{ img: 'img/fur-cheetah.jpg', name: ['Gepard', 'Cheetah'], credit: 'cheetah' }, [['Gepard', 'Cheetah']]],
      [{ img: 'img/fur-jaguar.jpg', name: ['Jaguar', 'Jaguar'], credit: 'jaguar' }, ['Jaguar']],
      [{ img: 'img/fur-dalmatian.jpg', name: ['Dalmatiner', 'Dalmatian'], credit: 'dalmatian' }, [['Dalmatiner', 'Dalmatian'], 'Hund', 'Dog']],
      [{ img: 'img/fur-holstein.jpg', name: ['Kuh (Holstein-Rind)', 'Cow (Holstein)'], credit: 'holstein' }, [['Kuh', 'Cow'], 'Rind', 'Holstein', 'Holstein-Rind', 'Schwarzbunte', 'Cattle', 'Holstein Friesian']],
      [{ img: 'img/fur-okapi.jpg', name: ['Okapi', 'Okapi'], credit: 'okapi' }, ['Okapi', 'Waldgiraffe']],
      [{ img: 'img/fur-peacock.jpg', name: ['Pfau', 'Peacock'], credit: 'peacock' }, [['Pfau', 'Peacock'], 'Blauer Pfau', 'Peafowl', 'Indian peafowl']],
      [{ img: 'img/fur-salamander.jpg', name: ['Feuersalamander', 'Fire salamander'], credit: 'salamander' }, [['Feuersalamander', 'Fire salamander'], 'Salamander']]
    ] },

    /* ------------------------------------------------------------ TEXT */
    { id: 'capitals-1', type: 'text', q: ['Wie heißt die Hauptstadt?', 'What is the capital?'], o: [
      [['Australien', 'Australia'], ['Canberra']], [['Kanada', 'Canada'], ['Ottawa']], [['Türkei', 'Turkey'], ['Ankara']],
      [['Brasilien', 'Brazil'], ['Brasília', 'Brasilia']], [['Schweiz', 'Switzerland'], ['Bern', 'Berne']], [['Neuseeland', 'New Zealand'], ['Wellington']],
      [['Ägypten', 'Egypt'], [['Kairo', 'Cairo']]], [['Norwegen', 'Norway'], ['Oslo']], [['Polen', 'Poland'], [['Warschau', 'Warsaw'], 'Warszawa']],
      [['Kenia', 'Kenya'], ['Nairobi']], [['Argentinien', 'Argentina'], ['Buenos Aires']]
    ] },
    { id: 'capitals-2', type: 'text', q: ["Wie heißt die Hauptstadt?","What is the capital?"], o: [
      [["Slowenien","Slovenia"],["Ljubljana",["Laibach",""]]],
      [["Moldau","Moldova"],["Chișinău","Chisinau",["Kischinau",""],["Kischinew",""],["Kischinjow",""]]],
      ["Uruguay",["Montevideo"]],
      ["Senegal",["Dakar"]],
      ["Nepal",["Kathmandu","Katmandu"]],
      ["Paraguay",["Asunción","Asuncion"]],
      [["Georgien","Georgia"],[["Tiflis","Tbilisi"],["Tbilissi",""]]],
      ["Laos",["Vientiane","Viangchan","Viang Chan"]],
      ["Montenegro",["Podgorica"]],
      ["Uganda",["Kampala"]],
      [["Libanon","Lebanon"],["Beirut"]]
    ] },
    { id: 'capital-to-country', type: 'text', q: ["Von welchem Land ist das die Hauptstadt?","Which country is this the capital of?"], o: [
      ["Baku",[["Aserbaidschan","Azerbaijan"]]],
      ["Minsk",["Belarus",["Weißrussland",""],["Weissrussland",""],["","Byelorussia"]]],
      [["Bukarest","Bucharest"],[["Rumänien","Romania"]]],
      ["Harare",[["Simbabwe","Zimbabwe"]]],
      ["Quito",["Ecuador"]],
      ["Bogotá",[["Kolumbien","Colombia"]]],
      [["Addis Abeba","Addis Ababa"],[["Äthiopien","Ethiopia"]]],
      [["Eriwan","Yerevan"],[["Armenien","Armenia"]]],
      ["Maputo",[["Mosambik","Mozambique"],"Moçambique"]],
      ["Phnom Penh",[["Kambodscha","Cambodia"]]],
      ["Lusaka",[["Sambia","Zambia"]]]
    ] },
    { id: 'element-symbols', type: 'text', q: ["Welches chemische Element hat dieses Symbol?","Which chemical element has this symbol?"], o: [
      ["Sb",[["Antimon","Antimony"]],["Von lateinisch „stibium“","From Latin “stibium”"]],
      ["W",[["Wolfram","Tungsten"],"Wolfram"]],
      ["Pb",[["Blei","Lead"]],["Von lateinisch „plumbum“","From Latin “plumbum”"]],
      ["Hg",[["Quecksilber","Mercury"]],["Von griechisch „hydrargyros“, flüssiges Silber","From Greek “hydrargyros”, liquid silver"]],
      ["K",[["Kalium","Potassium"]]],
      ["Na",[["Natrium","Sodium"]]],
      ["P",[["Phosphor","Phosphorus"]]],
      ["Mn",[["Mangan","Manganese"]]],
      ["Si",[["Silizium","Silicon"],"Silicium"]],
      ["B",[["Bor","Boron"]]],
      ["As",[["Arsen","Arsenic"]]]
    ] },
    { id: 'authors', type: 'text', q: ['Wer hat das Buch geschrieben?', 'Who wrote the book?'], o: [
      ['Faust', ['Johann Wolfgang von Goethe', 'Goethe', 'J. W. von Goethe', 'Johann Wolfgang Goethe']],
      [['Die Verwandlung', 'The Metamorphosis'], ['Franz Kafka', 'Kafka']],
      ['Harry Potter', ['J. K. Rowling', 'Rowling', 'Joanne K. Rowling', 'Joanne Rowling', 'JK Rowling']],
      ['1984', ['George Orwell', 'Orwell', 'Eric Arthur Blair', 'Eric Blair']],
      [['Der kleine Prinz', 'The Little Prince'], ['Antoine de Saint-Exupéry', 'Saint-Exupéry', 'Exupéry', 'Saint Exupery']],
      [['Krieg und Frieden', 'War and Peace'], [['Leo Tolstoi', 'Leo Tolstoy'], 'Tolstoi', 'Tolstoy', 'Lew Tolstoi']],
      [['Don Quijote', 'Don Quixote'], ['Miguel de Cervantes', 'Cervantes']],
      ['Buddenbrooks', ['Thomas Mann', 'Mann']],
      ['Moby-Dick', ['Herman Melville', 'Melville']],
      [['Stolz und Vorurteil', 'Pride and Prejudice'], ['Jane Austen', 'Austen']],
      [['Der Herr der Ringe', 'The Lord of the Rings'], ['J. R. R. Tolkien', 'Tolkien', 'JRR Tolkien', 'John Ronald Reuel Tolkien']]
    ] },
    { id: 'painters', type: 'text', q: ['Wer hat das Kunstwerk gemalt?', 'Who painted this artwork?'], o: [
      ['Mona Lisa', ['Leonardo da Vinci', 'Leonardo', 'da Vinci']],
      [['Der Schrei', 'The Scream'], ['Edvard Munch', 'Munch']],
      ['Guernica', ['Pablo Picasso', 'Picasso']],
      [['Das Mädchen mit dem Perlenohrring', 'Girl with a Pearl Earring'], ['Jan Vermeer', 'Johannes Vermeer', 'Vermeer']],
      [['Die Geburt der Venus', 'The Birth of Venus'], ['Sandro Botticelli', 'Botticelli']],
      [['Die Nachtwache', 'The Night Watch'], ['Rembrandt', 'Rembrandt van Rijn']],
      [['Die Erschaffung Adams (Sixtinische Kapelle)', 'The Creation of Adam (Sistine Chapel)'], ['Michelangelo', 'Michelangelo Buonarroti']],
      [['Seerosen', 'Water Lilies'], ['Claude Monet', 'Monet']],
      [['Der Kuss', 'The Kiss'], ['Gustav Klimt', 'Klimt']],
      [['Die Beständigkeit der Erinnerung (zerfließende Uhren)', 'The Persistence of Memory (melting clocks)'], ['Salvador Dalí', 'Dalí', 'Dali']],
      [['Die Schule von Athen', 'The School of Athens'], [['Raffael', 'Raphael'], 'Raffaello', 'Raffaello Sanzio', 'Raffael Santi']]
    ] },
    { id: 'songs', type: 'text', q: ['Wer singt den Song (Originalinterpret)?', 'Who sings this song (original artist)?'], o: [
      ['Thriller', ['Michael Jackson', 'Jackson']], ['Bohemian Rhapsody', ['Queen', 'Freddie Mercury']], ['Like a Prayer', ['Madonna']],
      ['Imagine', ['John Lennon', 'Lennon']], ['Purple Rain', ['Prince']], ['Rolling in the Deep', ['Adele']],
      ['Shape of You', ['Ed Sheeran', 'Sheeran']], ['Bad Romance', ['Lady Gaga', 'Gaga']],
      [['Respect (Hit von 1967)', 'Respect (1967 hit)'], ['Aretha Franklin', 'Franklin', 'Otis Redding', 'Redding'], ['Original: Otis Redding (1965)', 'Original: Otis Redding (1965)']],
      ['Blinding Lights', ['The Weeknd', 'Weeknd', 'Abel Tesfaye']], ['Halo', ['Beyoncé', 'Beyonce']]
    ] },
    { id: 'sight-cities', type: 'text', q: ['In welcher Stadt befindet sich das?', 'In which city is this?'], o: [
      ['Louvre', ['Paris']], [['Prado-Museum', 'Prado Museum'], ['Madrid']], [['Uffizien', 'Uffizi Gallery'], [['Florenz', 'Florence'], 'Firenze']],
      ['Rijksmuseum', ['Amsterdam']], [['Der Kreml mit dem Roten Platz', 'The Kremlin and Red Square'], [['Moskau', 'Moscow'], 'Moskva']],
      ['Hagia Sophia', ['Istanbul', 'Konstantinopel', 'Constantinople']], [['Karlsbrücke', 'Charles Bridge'], [['Prag', 'Prague'], 'Praha']],
      [['Hofburg mit Sisi-Museum', 'Hofburg with the Sisi Museum'], [['Wien', 'Vienna']]], ['Westminster Abbey', ['London']],
      [['Petersdom', 'St. Peter’s Basilica'], [['Vatikanstadt', 'Vatican City'], 'Vatikan', 'Vatican', 'Rom', 'Rome']],
      ['Times Square', ['New York', 'New York City', 'NYC']]
    ] },
    { id: 'inventors', type: 'text', q: ['Wer hat es erfunden oder entdeckt?', 'Who invented or discovered it?'], o: [
      [['Praxistaugliche Glühbirne (1879)', 'Practical light bulb (1879)'], ['Thomas Edison', 'Edison', 'Thomas Alva Edison', 'Joseph Swan', 'Swan']],
      [['Telefon', 'Telephone'], ['Alexander Graham Bell', 'Graham Bell', 'Bell', 'Philipp Reis', 'Reis', 'Antonio Meucci', 'Meucci']],
      [['Relativitätstheorie', 'Theory of relativity'], ['Albert Einstein', 'Einstein']],
      [['Penicillin (1928)', 'Penicillin (1928)'], ['Alexander Fleming', 'Fleming']],
      [['Buchdruck mit beweglichen Lettern (Europa)', 'Movable-type printing press (Europe)'], ['Johannes Gutenberg', 'Gutenberg']],
      [['Gravitationsgesetz', 'Law of universal gravitation'], ['Isaac Newton', 'Newton']],
      [['Evolutionstheorie (natürliche Selektion)', 'Theory of evolution (natural selection)'], ['Charles Darwin', 'Darwin', 'Alfred Russel Wallace', 'Wallace']],
      [['X-Strahlen (1895)', 'X-rays (1895)'], ['Wilhelm Conrad Röntgen', 'Röntgen', 'Roentgen', 'Wilhelm Röntgen']],
      [['Erstes Automobil mit Verbrennungsmotor (Patent 1886)', 'First petrol-engine automobile (patent 1886)'], ['Carl Benz', 'Karl Benz', 'Benz']],
      [['Dynamit', 'Dynamite'], ['Alfred Nobel', 'Nobel']],
      [['Periodensystem der Elemente', 'Periodic table of the elements'], [['Dmitri Mendelejew', 'Dmitri Mendeleev'], 'Mendelejew', 'Mendeleev', 'Mendeleyev', 'Lothar Meyer', 'Meyer']]
    ] },
    { id: 'football-clubs', type: 'text', q: ['In welcher Stadt ist der Fußballverein zu Hause?', 'Which city is the football club based in?'], o: [
      ['Juventus', [['Turin', 'Turin'], 'Torino']], ['Ajax', ['Amsterdam']], ['Galatasaray', ['Istanbul']],
      ['Benfica', [['Lissabon', 'Lisbon'], 'Lisboa']], ['Celtic', ['Glasgow']], ['Arsenal', ['London']], ['Boca Juniors', ['Buenos Aires']],
      ['Schalke 04', ['Gelsenkirchen']], ['Lazio', [['Rom', 'Rome'], 'Roma']], ['PSV', ['Eindhoven']], ['Hertha BSC', ['Berlin']]
    ] },
    { id: 'film-characters', type: 'text', q: ['Aus welchem Film bzw. welcher Filmreihe stammt die Figur?', 'Which film (or film series) is the character from?'], o: [
      ['Simba', [['Der König der Löwen', 'The Lion King'], 'König der Löwen', 'Lion King']],
      ['Woody', ['Toy Story']],
      ['Jack Sparrow', [['Fluch der Karibik', 'Pirates of the Caribbean']]],
      ['Darth Vader', [['Star Wars', 'Star Wars'], 'Krieg der Sterne']],
      ['Elsa', [['Die Eiskönigin', 'Frozen'], 'Eiskönigin', 'Die Eiskönigin – Völlig unverfroren']],
      [['Dorie (blauer Fisch)', 'Dory (blue fish)'], [['Findet Nemo', 'Finding Nemo'], 'Findet Dorie', 'Finding Dory']],
      ['Hannibal Lecter', [['Das Schweigen der Lämmer', 'The Silence of the Lambs'], 'Schweigen der Lämmer', 'Silence of the Lambs', 'Roter Drache', 'Red Dragon']],
      ['Marty McFly', [['Zurück in die Zukunft', 'Back to the Future']]],
      ['Neo', [['Matrix', 'The Matrix']]],
      ['Gollum', [['Der Herr der Ringe', 'The Lord of the Rings'], 'Herr der Ringe', 'Lord of the Rings', 'Der Hobbit', 'The Hobbit', 'Hobbit']],
      ['Vito Corleone', [['Der Pate', 'The Godfather'], 'Pate', 'Godfather']]
    ] },
    { id: 'planets-clues', type: 'text', q: ["Welcher Planet ist gemeint?","Which planet is meant?"], o: [
      [["In seinen Wolken steckt Schwefelsäure","Its clouds contain sulphuric acid"],["Venus"],["Mit rund 465 °C auch der heißeste Planet","At about 465 °C also the hottest planet"]],
      [["Schwankt zwischen +430 und −180 °C","Swings between +430 and −180 °C"],[["Merkur","Mercury"]]],
      [["Würde auf Wasser schwimmen","Would float on water"],["Saturn"],["Er hat die geringste Dichte","It has the lowest density"]],
      [["1846 dank Berechnungen entdeckt","Discovered in 1846 thanks to calculations"],[["Neptun","Neptune"]]],
      [["1781 von Wilhelm Herschel entdeckt","Discovered by William Herschel in 1781"],["Uranus"]],
      [["Seine Monde: Phobos und Deimos","Its moons: Phobos and Deimos"],["Mars"]],
      [["Hat den größten Mond des Sonnensystems","Has the largest moon in the solar system"],["Jupiter"],["Ganymed","Ganymede"]],
      [["Hat die höchste Dichte","Has the highest density"],[["Erde","Earth"],"Terra"],["Merkur folgt knapp dahinter","Mercury comes a close second"]],
      [["Dreht sich „liegend“ um die Sonne","Orbits the Sun “lying on its side”"],["Uranus"],["Die Achse ist um rund 98° geneigt","Its axis is tilted by about 98°"]],
      [["Hier wehen die schnellsten Winde","Has the fastest winds"],[["Neptun","Neptune"]],["Bis zu etwa 2.000 km/h","Up to about 2,000 km/h"]],
      [["Hier steht der Vulkan Olympus Mons","Home of the volcano Olympus Mons"],["Mars"],["Rund 22 km hoch","About 22 km high"]]
    ] },
    { id: 'animal-records', type: 'text', q: ["Welches Tier ist gemeint?","Which animal is meant?"], o: [
      [["Der größte Fisch","The largest fish"],[["Walhai","Whale shark"]]],
      [["Das größte Nagetier","The largest rodent"],[["Wasserschwein","Capybara"],"Capybara",["Wasserschweine","Capybaras"]]],
      [["Der kleinste Vogel","The smallest bird"],[["Kolibri","Hummingbird"],["Bienenelfe","Bee hummingbird"],["Bienenkolibri",""],["Elfenkolibri",""],["Hummelelfe",""],["Hummelkolibri",""]]],
      [["Säugetier mit der längsten Tragzeit","Mammal with the longest pregnancy"],[["Elefant","Elephant"],["Afrikanischer Elefant","African elephant"],["Asiatischer Elefant","Asian elephant"],["Elefanten","Elephants"]],["Rund 22 Monate","About 22 months"]],
      [["Die größte Robbe","The largest seal"],[["See-Elefant","Elephant seal"],["Seeelefant","Southern elephant seal"],["Südlicher See-Elefant",""],["Südlicher Seeelefant",""]]],
      [["Der größte Hirsch","The largest deer"],[["Elch","Moose"],["Elche","Elk"]],["Bis über 700 kg schwer","Can weigh more than 700 kg"]],
      [["Die größte Flügelspannweite","The largest wingspan"],[["Albatros","Albatross"],["Wanderalbatros","Wandering albatross"]],["Bis zu etwa 3,5 m","Up to about 3.5 m"]],
      [["Die schwerste Schlange","The heaviest snake"],[["Anakonda","Anaconda"],["Große Anakonda","Green anaconda"],["Grüne Anakonda",""]]],
      [["Der größte Menschenaffe","The largest ape"],["Gorilla",["Östlicher Gorilla","Eastern gorilla"],["Berggorilla","Mountain gorilla"],["Flachlandgorilla","Lowland gorilla"]]],
      [["Die größte Raubkatze","The largest big cat"],["Tiger",["Sibirischer Tiger","Siberian tiger"],["Amurtiger","Amur tiger"]]],
      [["Das größte Reptil","The largest reptile"],[["Leistenkrokodil","Saltwater crocodile"],["Salzwasserkrokodil","Estuarine crocodile"],["Krokodil","Crocodile"]]]
    ] },
    { id: 'organs', type: 'text', q: ['Welches Organ bzw. Körperteil ist gemeint?', 'Which organ or body part is meant?'], o: [
      [['Pumpt das Blut durch den Körper', 'Pumps blood through the body'], [['Herz', 'Heart']]],
      [['Das größte Organ des Menschen', 'The largest organ of the human body'], [['Haut', 'Skin']]],
      [['Filtert das Blut und bildet Urin', 'Filters the blood and produces urine'], [['Niere', 'Kidney'], 'Nieren', 'Kidneys']],
      [['Sitz des Gleichgewichtssinns', 'Seat of the sense of balance'], [['Innenohr', 'Inner ear'], 'Ohr', 'Ear', 'Gleichgewichtsorgan', 'Vestibular system']],
      [['Produziert Insulin', 'Produces insulin'], [['Bauchspeicheldrüse', 'Pancreas'], 'Pankreas']],
      [['Speichert die Gallenflüssigkeit', 'Stores bile'], [['Gallenblase', 'Gallbladder'], 'Gall bladder']],
      [['Hier findet der Gasaustausch statt', 'Where gas exchange takes place'], [['Lunge', 'Lungs'], 'Lungen', 'Lung']],
      [['Größte innere Drüse, entgiftet den Körper', 'Largest internal gland, detoxifies the body'], [['Leber', 'Liver']]],
      [['Hat Netzhaut, Linse und Hornhaut', 'Has a retina, lens and cornea'], [['Auge', 'Eye'], 'Augen', 'Eyes']],
      [['Bildet Salzsäure zur Verdauung', 'Produces hydrochloric acid for digestion'], [['Magen', 'Stomach']]],
      [['Enthält rund 86 Milliarden Nervenzellen', 'Contains about 86 billion nerve cells'], [['Gehirn', 'Brain'], 'Hirn']]
    ] },
    { id: 'thank-you', type: 'text', q: ["In welcher Sprache heißt das „Danke“?","In which language does this mean “thank you”?"], o: [
      ["Köszönöm",[["Ungarisch","Hungarian"],"Magyar"]],
      ["Kiitos",[["Finnisch","Finnish"],"Suomi"]],
      ["Toda (תודה)",[["Hebräisch","Hebrew"],"Ivrit",["Iwrit",""]]],
      ["Shukran (شكرا)",[["Arabisch","Arabic"]]],
      ["Kamsahamnida (감사합니다)",[["Koreanisch","Korean"]]],
      ["Cảm ơn",[["Vietnamesisch","Vietnamese"]]],
      ["Děkuji",[["Tschechisch","Czech"]]],
      ["Tak",[["Dänisch","Danish"]]],
      ["Hvala",[["Kroatisch","Croatian"],["Serbisch","Serbian"],["Slowenisch","Slovene"],["Bosnisch","Bosnian"],["Montenegrinisch","Montenegrin"],["","Slovenian"],["Serbokroatisch","Serbo-Croatian"]],["Auch auf Serbisch, Bosnisch und Slowenisch","Also in Serbian, Bosnian and Slovene"]],
      ["Mulțumesc",[["Rumänisch","Romanian"],["Moldauisch","Moldovan"]]],
      ["Aitäh",[["Estnisch","Estonian"]]]
    ] },
    { id: 'country-nicknames', type: 'text', q: ['Welches Land trägt diesen Beinamen?', 'Which country has this nickname?'], o: [
      [['Land der aufgehenden Sonne', 'Land of the Rising Sun'], ['Japan']],
      [['Land der tausend Seen', 'Land of a thousand lakes'], [['Finnland', 'Finland'], 'Suomi']],
      [['Die grüne Insel', 'The Emerald Isle'], [['Irland', 'Ireland'], 'Eire', 'Éire']],
      [['Land des Lächelns', 'Land of Smiles'], ['Thailand']],
      [['Reich der Mitte', 'Middle Kingdom'], ['China', 'Volksrepublik China']],
      [['Land der Morgenstille', 'Land of the Morning Calm'], ['Korea', 'Südkorea', 'South Korea', 'Nordkorea', 'North Korea']],
      [['Land der langen weißen Wolke', 'Land of the long white cloud'], [['Neuseeland', 'New Zealand'], 'Aotearoa']],
      [['Land der Pharaonen', 'Land of the Pharaohs'], [['Ägypten', 'Egypt']]],
      [['Der Stiefel', 'The Boot'], [['Italien', 'Italy']]],
      [['Land aus Feuer und Eis', 'Land of fire and ice'], [['Island', 'Iceland']]],
      [['Regenbogennation', 'Rainbow Nation'], [['Südafrika', 'South Africa']]]
    ] },
    { id: 'people-nicknames', type: 'text', q: ['Wer trägt diesen Spitznamen?', 'Who is known by this nickname?'], o: [
      [['„Der Kaiser“ (Fußball)', '“Der Kaiser” (football)'], ['Franz Beckenbauer', 'Beckenbauer']],
      ['King of Pop', ['Michael Jackson', 'Jackson']],
      [['Die Eiserne Lady', 'The Iron Lady'], ['Margaret Thatcher', 'Thatcher']],
      [['„The Greatest“ (Boxen)', '“The Greatest” (boxing)'], ['Muhammad Ali', 'Ali', 'Cassius Clay']],
      [['„The Boss“ (Rockmusik)', '“The Boss” (rock music)'], ['Bruce Springsteen', 'Springsteen']],
      ['Queen of Pop', ['Madonna']],
      [['Der Sonnenkönig', 'The Sun King'], [['Ludwig XIV.', 'Louis XIV'], 'Ludwig XIV', 'Ludwig der Vierzehnte', 'Ludwig 14', 'Louis 14', 'Louis the Fourteenth']],
      [['Der Eiserne Kanzler', 'The Iron Chancellor'], ['Otto von Bismarck', 'Bismarck']],
      [['King of Rock ’n’ Roll', 'King of Rock ’n’ Roll'], ['Elvis Presley', 'Elvis', 'Presley']],
      [['Der Alte Fritz', 'Old Fritz'], [['Friedrich der Große', 'Frederick the Great'], 'Friedrich II', 'Friedrich II.', 'Friedrich 2', 'Frederick II']],
      [['Der Bomber der Nation', '“Bomber der Nation” (football)'], ['Gerd Müller', 'Müller']]
    ] },
    { id: 'fairy-tales', type: 'text', q: ["Aus welchem Märchen stammt das?","Which fairy tale is this from?"], o: [
      [["Beim Bettenschütteln fällt Schnee","Shaking the beds makes it snow"],[["Frau Holle","Mother Holle"],["","Mother Hulda"],["","Old Mother Frost"],["Goldmarie und Pechmarie",""],["Goldmarie",""],["Pechmarie",""]]],
      [["Ein Fisch erfüllt immer größere Wünsche","A fish grants bigger and bigger wishes"],[["Der Fischer und seine Frau","The Fisherman and His Wife"],["Vom Fischer und seiner Frau",""],["Von dem Fischer un syner Fru",""],["Fischer und seine Frau","Fisherman and His Wife"],["","The Golden Fish"],["Der goldene Fisch",""],["Der Fischer und der Fisch","The Fisherman and the Fish"]]],
      [["„Sieben auf einen Streich!“","“Seven at one blow!”"],[["Das tapfere Schneiderlein","The Brave Little Tailor"],["Tapferes Schneiderlein","Brave Little Tailor"],["Das Schneiderlein","The Valiant Little Tailor"],["Schneiderlein","Valiant Little Tailor"],["","The Gallant Tailor"]]],
      [["Ein Wettlauf mit einem Doppelgänger","A race with a lookalike"],[["Der Hase und der Igel","The Hare and the Hedgehog"],["Hase und Igel","Hare and Hedgehog"],["Der Igel und der Hase",""]]],
      [["Er frisst Kreide, um sanft zu klingen","He eats chalk to sound gentle"],[["Der Wolf und die sieben Geißlein","The Wolf and the Seven Young Goats"],["Der Wolf und die sieben jungen Geißlein","The Wolf and the Seven Little Kids"],["Die sieben Geißlein","The Wolf and the Seven Young Kids"],["Wolf und die sieben Geißlein","The Wolf and the Seven Kids"],["","The Wolf and the Seven Little Goats"],["","The Wolf and the Seven Goats"]]],
      [["Er tauscht Gold, bis nichts übrig ist","He swaps gold until nothing is left"],[["Hans im Glück","Hans in Luck"],["","Lucky Hans"]]],
      [["Drei Söhne erhalten Tisch, Esel und Sack","Three sons get a table, a donkey and a sack"],[["Tischlein deck dich","The Wishing-Table"],["Tischchen deck dich","The Wishing Table"],["Tischlein, deck dich","The Magic Table"],["Knüppel aus dem Sack","Table-Be-Set"],["Goldesel","The Table, the Ass, and the Stick"],["Tischlein deck dich, Goldesel und Knüppel aus dem Sack","The Table, the Donkey and the Stick"]]],
      [["Sie gibt ihre Stimme für Beine","She gives her voice for legs"],[["Die kleine Meerjungfrau","The Little Mermaid"],["Kleine Meerjungfrau","Little Mermaid"],["Arielle","Ariel"],["Arielle, die Meerjungfrau",""],["Die kleine Seejungfrau",""],["Meerjungfrau","Mermaid"]]],
      [["Am Ende ist es ein Schwan","In the end it is a swan"],[["Das hässliche Entlein","The Ugly Duckling"],["Hässliches Entlein","Ugly Duckling"],["Das hässliche junge Entlein",""]]],
      [["Ein Glassplitter im Auge macht ihn böse","A splinter in his eye turns him cruel"],[["Die Schneekönigin","The Snow Queen"],["Schneekönigin","Snow Queen"]]],
      [["Niemand kennt seinen Namen","Nobody knows his name"],[["Rumpelstilzchen","Rumpelstiltskin"]]]
    ] },
    { id: 'city-rivers', type: 'text', q: ['Welcher Fluss fließt durch die Stadt?', 'Which river flows through the city?'], o: [
      ['Paris', ['Seine']], ['London', [['Themse', 'Thames']]], [['Rom', 'Rome'], ['Tiber', 'Tevere']], [['Wien', 'Vienna'], [['Donau', 'Danube']]],
      [['Prag', 'Prague'], [['Moldau', 'Vltava']]], [['Kairo', 'Cairo'], [['Nil', 'Nile']]], [['Köln', 'Cologne'], [['Rhein', 'Rhine']]],
      ['Hamburg', ['Elbe']], [['Florenz', 'Florence'], ['Arno']], [['Lissabon', 'Lisbon'], [['Tejo', 'Tagus'], 'Tajo']], [['Bagdad', 'Baghdad'], ['Tigris']]
    ] },
    { id: 'sports-terms', type: 'text', q: ['Zu welcher Sportart gehört der Begriff?', 'Which sport does the term belong to?'], o: [
      ['Birdie', ['Golf']], ['Touchdown', ['American Football', 'Football', 'NFL']], [['Matt', 'Checkmate'], [['Schach', 'Chess']]],
      ['Slam Dunk', ['Basketball']], ['Homerun', ['Baseball', 'Softball']], [['Try (Versuch)', 'Try'], ['Rugby']], ['Ippon', ['Judo', 'Karate']],
      [['Boxenstopp', 'Pit stop'], [['Formel 1', 'Formula 1'], 'F1', 'Motorsport', 'Autorennen', 'Motor racing', 'NASCAR', 'IndyCar']],
      ['Spare', ['Bowling', 'Kegeln']], [['„Love“ (= null Punkte)', '“Love” (= zero points)'], ['Tennis']],
      ['Bullseye', ['Darts', 'Dart', 'Bogenschießen', 'Archery']]
    ] },
    { id: 'chemical-formulas', type: 'text', q: ['Welcher Stoff hat diese Formel?', 'Which substance has this formula?'], o: [
      ['H₂O', [['Wasser', 'Water']]], ['CO₂', [['Kohlendioxid', 'Carbon dioxide'], 'Kohlenstoffdioxid']],
      ['NaCl', [['Natriumchlorid (Kochsalz)', 'Sodium chloride (table salt)'], 'Natriumchlorid', 'Kochsalz', 'Salz', 'Speisesalz', 'Sodium chloride', 'Salt', 'Table salt']],
      ['O₃', [['Ozon', 'Ozone']]], ['CH₄', [['Methan', 'Methane']]], ['NH₃', [['Ammoniak', 'Ammonia']]],
      ['H₂SO₄', [['Schwefelsäure', 'Sulfuric acid'], 'Sulphuric acid']],
      ['C₂H₅OH', [['Ethanol', 'Ethanol'], 'Alkohol', 'Äthanol', 'Alcohol', 'Ethyl alcohol']],
      ['HCl', [['Chlorwasserstoff / Salzsäure', 'Hydrogen chloride / hydrochloric acid'], 'Chlorwasserstoff', 'Salzsäure', 'Hydrogen chloride', 'Hydrochloric acid']],
      ['CO', [['Kohlenmonoxid', 'Carbon monoxide'], 'Kohlenstoffmonoxid']], ['H₂O₂', [['Wasserstoffperoxid', 'Hydrogen peroxide']]]
    ] },
    { id: 'firsts', type: 'text', q: ['Wer war die erste Person?', 'Who was the first?'], o: [
      [['Erster Mensch auf dem Mond', 'First person on the Moon'], ['Neil Armstrong', 'Armstrong']],
      [['Erster Mensch im Weltall', 'First person in space'], [['Juri Gagarin', 'Yuri Gagarin'], 'Gagarin', 'Jurij Gagarin']],
      [['Erste Frau im Weltall', 'First woman in space'], [['Valentina Tereschkowa', 'Valentina Tereshkova'], 'Tereschkowa', 'Tereshkova']],
      [['Erster Präsident der USA', 'First President of the USA'], ['George Washington', 'Washington']],
      [['Erster Bundeskanzler der Bundesrepublik', 'First Chancellor of West Germany'], ['Konrad Adenauer', 'Adenauer']],
      [['Erste Bundeskanzlerin Deutschlands', 'First female Chancellor of Germany'], ['Angela Merkel', 'Merkel']],
      [['Erste Frau mit einem Nobelpreis', 'First woman to win a Nobel Prize'], ['Marie Curie', 'Curie', 'Marie Skłodowska-Curie']],
      [['Erster afroamerikanischer US-Präsident', 'First African-American US President'], ['Barack Obama', 'Obama']],
      [['Erster Mensch am Südpol (1911)', 'First person at the South Pole (1911)'], ['Roald Amundsen', 'Amundsen']],
      [['Erstbesteigung des Mount Everest 1953 (einer von beiden)', 'First ascent of Mount Everest in 1953 (either one)'], ['Edmund Hillary', 'Hillary', 'Tenzing Norgay', 'Tenzing', 'Norgay']],
      [['Leitete die erste Weltumsegelung (Start 1519)', 'Led the first circumnavigation (set off in 1519)'], [['Ferdinand Magellan', 'Ferdinand Magellan'], 'Magellan', 'Fernão de Magalhães', 'Magalhães', 'Juan Sebastián Elcano', 'Elcano']]
    ] },
    { id: 'instruments', type: 'text', q: ['Welches Instrument spielt bzw. spielte die Person vor allem?', 'Which instrument is this person mainly known for playing?'], o: [
      ['Jimi Hendrix', [['E-Gitarre', 'Electric guitar'], 'Gitarre', 'Guitar']], ['Lang Lang', [['Klavier', 'Piano'], 'Flügel', 'Pianoforte']],
      ['Louis Armstrong', [['Trompete', 'Trumpet'], 'Kornett', 'Cornet']], ['Yo-Yo Ma', ['Cello', 'Violoncello']],
      ['David Garrett', [['Geige', 'Violin'], 'Violine', 'Fiddle']], [['Ringo Starr', 'Ringo Starr'], [['Schlagzeug', 'Drums'], 'Drumset', 'Drum kit', 'Trommel']],
      ['Kenny G', [['Saxophon', 'Saxophone'], 'Saxofon', 'Sax', 'Sopransaxophon', 'Soprano saxophone']],
      [['Flea (Red Hot Chili Peppers)', 'Flea (Red Hot Chili Peppers)'], [['E-Bass', 'Bass guitar'], 'Bass', 'Bassgitarre', 'Electric bass']],
      ['Elton John', [['Klavier', 'Piano'], 'Flügel']], ['Anne-Sophie Mutter', [['Geige', 'Violin'], 'Violine']],
      ['Eric Clapton', [['Gitarre', 'Guitar'], 'E-Gitarre', 'Electric guitar']]
    ] }
  ];

  /* Extra names the answer checker knows, so near-misses of a *different* real name are rejected
   * (Austria ≠ Australia, Monet ≠ Manet, Slovenia ≠ Slovakia, …). */
  window.CONFUSABLES = ('Österreich,Austria,Australien,Australia,Iran,Irak,Iraq,Niger,Nigeria,Guinea,Gambia,Sambia,Zambia,Mali,Malawi,Malta,' +
    'Slowenien,Slovenia,Slowakei,Slovakia,Schweden,Sweden,Schweiz,Switzerland,Swasiland,Eswatini,Lettland,Latvia,Litauen,Lithuania,' +
    'Island,Iceland,Irland,Ireland,Grönland,Greenland,Chile,China,Kuba,Cuba,Peru,Paraguay,Uruguay,Bolivien,Bolivia,Kolumbien,Colombia,' +
    'Mongolei,Mongolia,Monaco,Marokko,Morocco,Mexiko,Mexico,Indien,India,Indonesien,Indonesia,Korea,Nordkorea,North Korea,Südkorea,South Korea,' +
    'Ostdeutschland,Dänemark,Denmark,Norwegen,Norway,Finnland,Finland,Estland,Estonia,Polen,Poland,Portugal,Spanien,Spain,Frankreich,France,' +
    'Italien,Italy,Griechenland,Greece,Türkei,Turkey,Tunesien,Tunisia,Algerien,Algeria,Libyen,Libya,Libanon,Lebanon,Syrien,Syria,' +
    'Jordanien,Jordan,Ägypten,Egypt,Äthiopien,Ethiopia,Eritrea,Kenia,Kenya,Tansania,Tanzania,Uganda,Ruanda,Rwanda,Ghana,Gabun,Gabon,' +
    'Kamerun,Cameroon,Kongo,Congo,Angola,Namibia,Südafrika,South Africa,Botswana,Simbabwe,Zimbabwe,Mosambik,Mozambique,Madagaskar,Madagascar,' +
    'Kanada,Canada,Brasilien,Brazil,Argentinien,Argentina,Venezuela,Ecuador,Guyana,Suriname,Panama,Costa Rica,Honduras,Haiti,Jamaika,Jamaica,' +
    'Japan,Thailand,Taiwan,Vietnam,Kambodscha,Cambodia,Laos,Myanmar,Malaysia,Singapur,Singapore,Philippinen,Philippines,Nepal,Bhutan,' +
    'Pakistan,Afghanistan,Usbekistan,Uzbekistan,Kasachstan,Kazakhstan,Russland,Russia,Ukraine,Belarus,Weißrussland,Rumänien,Romania,' +
    'Bulgarien,Bulgaria,Ungarn,Hungary,Tschechien,Czechia,Serbien,Serbia,Kroatien,Croatia,Bosnien,Bosnia,Albanien,Albania,Montenegro,' +
    'Belgien,Belgium,Niederlande,Netherlands,Luxemburg,Luxembourg,Liechtenstein,Andorra,San Marino,Zypern,Cyprus,Georgien,Georgia,' +
    'Armenien,Armenia,Aserbaidschan,Azerbaijan,Neuseeland,New Zealand,Fidschi,Fiji,Samoa,Tonga,Katar,Qatar,Kuwait,Oman,Jemen,Yemen,' +
    'Saudi-Arabien,Saudi Arabia,Israel,Sudan,Südsudan,Senegal,Somalia,Tschad,Chad,Benin,Togo,' +
    'Manet,Edouard Manet,Monet,Rubens,Renoir,Degas,Dürer,Goya,Cezanne,Gauguin,Matisse,Raphael,' +
    'Wien,Vienna,Venedig,Venice,Verona,Bern,Berlin,Basel,Bonn,Rom,Rome,Roma,Prag,Paris,Perth,Lima,Lyon,Riga,Rabat,Rio,' +
    'Salzburg,Straßburg,Strasbourg,Hamburg,Hannover,Mailand,Milan,Madrid,Malaga,Neapel,Naples,Moskau,Moscow,Minsk,Mumbai,' +
    'Saturn,Uranus,Neptun,Neptune,Merkur,Mercury,Venus,Mars,Jupiter,Pluto,Erde,Earth,Mond,Moon,Sonne,Sun,' +
    'Rhein,Rhine,Rhone,Rhône,Main,Mosel,Donau,Danube,Elbe,Oder,Inn,Ems,Weser,Neckar,Isar,Nil,Nile,Niger,Seine,Saône,Themse,Thames,Tiber,Ebro,' +
    'Löwe,Lion,Leopard,Gepard,Jaguar,Puma,Luchs,Lynx,Ozelot,Ocelot,Panther,Hyäne,Hyena,Pferd,Horse,Esel,Donkey,Hund,Dog,Katze,Cat,' +
    'Kalium,Calcium,Kalzium,Natrium,Sodium,Silber,Silver,Silizium,Silicon,Zinn,Tin,Zink,Zinc,Blei,Lead,Eisen,Iron,Kupfer,Copper,Gold,' +
    'Stickstoff,Nitrogen,Kohlenmonoxid,Kohlendioxid,Methan,Ethan,Ethanol,Methanol,Propan,Butan,Salzsäure,Schwefelsäure,Salpetersäure,' +
    'Leber,Liver,Lunge,Lungs,Niere,Kidney,Milz,Spleen,Magen,Stomach,Darm,Intestine,Herz,Heart,Haut,Skin,Hirn,Haar,Hair,Nase,Nose,' +
    'Schottland,Scotland,England,Wales,Großbritannien,Great Britain,UK').split(',');
})();

/* Clever11 – extra deck: true/false cards (format as in cards.js) */
window.CARDS.push(
  { id: 'n-island-states', type: 'tf', q: ['Ist ein Inselstaat (liegt komplett auf Inseln)?', 'Is an island country (lies entirely on islands)?'], o: [
    ['Japan', 1], [['Island', 'Iceland'], 1], [['Madagaskar', 'Madagascar'], 1], [['Philippinen', 'Philippines'], 1], [['Neuseeland', 'New Zealand'], 1], ['Malta', 1],
    [['Dänemark', 'Denmark'], 0, ['Jütland ist eine Halbinsel', 'Jutland is a peninsula']], [['Griechenland', 'Greece'], 0], [['Italien', 'Italy'], 0], [['Norwegen', 'Norway'], 0], [['Kroatien', 'Croatia'], 0]
  ] },
  { id: 'n-landlocked', type: 'tf', q: ['Ist ein Binnenstaat (ohne Meerzugang)?', 'Is landlocked (no sea coast)?'], o: [
    [['Schweiz', 'Switzerland'], 1], [['Ungarn', 'Hungary'], 1], [['Bolivien', 'Bolivia'], 1], ['Paraguay', 1], [['Mongolei', 'Mongolia'], 1], [['Äthiopien', 'Ethiopia'], 1, ['Seit der Unabhängigkeit Eritreas 1993', 'Since Eritrea’s independence in 1993']],
    [['Belgien', 'Belgium'], 0], [['Slowenien', 'Slovenia'], 0, ['Kurze Adriaküste', 'Short Adriatic coast']], [['Kroatien', 'Croatia'], 0], ['Peru', 0], [['Bulgarien', 'Bulgaria'], 0]
  ] },
  { id: 'n-sa-capitals', type: 'tf', q: ['Ist die Hauptstadt eines südamerikanischen Landes?', 'Is the capital of a South American country?'], o: [
    ['Lima', 1], ['Quito', 1], ['Montevideo', 1], ['Asunción', 1], ['Caracas', 1],
    ['Rio de Janeiro', 0, ['Brasiliens Hauptstadt ist Brasília', 'Brazil’s capital is Brasília']], ['São Paulo', 0], ['Medellín', 0, ['Kolumbiens Hauptstadt ist Bogotá', 'Colombia’s capital is Bogotá']],
    ['Córdoba', 0], [['Havanna', 'Havana'], 0, ['Kuba liegt in der Karibik', 'Cuba is in the Caribbean']], [['Panama-Stadt', 'Panama City'], 0, ['Mittelamerika', 'Central America']]
  ] },
  { id: 'n-asia-capitals', type: 'tf', q: ['Ist die Hauptstadt eines asiatischen Landes?', 'Is the capital of an Asian country?'], o: [
    ['Hanoi', 1], ['Kathmandu', 1], ['Seoul', 1], ['Dhaka', 1], ['Kuala Lumpur', 1], ['Islamabad', 1],
    ['Shanghai', 0, ['Hauptstadt: Peking', 'Capital: Beijing']], ['Mumbai', 0, ['Hauptstadt: Neu-Delhi', 'Capital: New Delhi']], [['Ho-Chi-Minh-Stadt', 'Ho Chi Minh City'], 0],
    ['Osaka', 0], ['Almaty', 0, ['Hauptstadt Kasachstans: Astana', 'Kazakhstan’s capital: Astana']]
  ] },
  { id: 'n-volcanoes', type: 'tf', q: ['Ist ein Vulkan?', 'Is a volcano?'], o: [
    [['Vesuv', 'Vesuvius'], 1], [['Ätna', 'Etna'], 1], ['Fuji', 1], [['Kilimandscharo', 'Kilimanjaro'], 1], ['Stromboli', 1], ['Mount St. Helens', 1],
    ['Matterhorn', 0], ['Mount Everest', 0], ['Zugspitze', 0], ['Eiger', 0], ['Mont Blanc', 0]
  ] },
  { id: 'n-legumes', type: 'tf', q: ['Ist eine Hülsenfrucht?', 'Is a legume?'], o: [
    [['Linse', 'Lentil'], 1], [['Erbse', 'Pea'], 1], [['Kichererbse', 'Chickpea'], 1], [['Erdnuss', 'Peanut'], 1, ['Botanisch keine Nuss', 'Botanically not a nut']], [['Sojabohne', 'Soybean'], 1], [['Kidneybohne', 'Kidney bean'], 1],
    [['Mandel', 'Almond'], 0], [['Walnuss', 'Walnut'], 0], [['Kartoffel', 'Potato'], 0], [['Mais', 'Corn'], 0], ['Cashew', 0]
  ] },
  { id: 'n-citrus', type: 'tf', q: ['Ist eine Zitrusfrucht?', 'Is a citrus fruit?'], o: [
    [['Zitrone', 'Lemon'], 1], ['Orange', 1], ['Grapefruit', 1], [['Limette', 'Lime'], 1], [['Mandarine', 'Mandarin'], 1], ['Pomelo', 1],
    ['Kiwi', 0], [['Ananas', 'Pineapple'], 0], ['Mango', 0], ['Physalis', 0], [['Granatapfel', 'Pomegranate'], 0]
  ] },
  { id: 'n-french-cheese', type: 'tf', q: ['Ist ein Käse aus Frankreich?', 'Is a cheese from France?'], o: [
    ['Camembert', 1], ['Roquefort', 1], ['Brie', 1], ['Comté', 1], ['Reblochon', 1], [['Munster (Elsass)', 'Munster (Alsace)'], 1],
    ['Gouda', 0, ['Niederlande', 'Netherlands']], [['Parmesan', 'Parmesan'], 0, ['Italien', 'Italy']], ['Feta', 0, ['Griechenland', 'Greece']], [['Emmentaler', 'Emmental'], 0, ['Schweiz', 'Switzerland']], ['Manchego', 0, ['Spanien', 'Spain']]
  ] },
  { id: 'n-red-grapes', type: 'tf', q: ['Ist eine Rebsorte für Rotwein?', 'Is a red wine grape?'], o: [
    ['Merlot', 1], ['Cabernet Sauvignon', 1], [['Spätburgunder (Pinot Noir)', 'Pinot Noir'], 1], ['Syrah', 1], ['Tempranillo', 1], ['Zinfandel', 1],
    ['Riesling', 0], ['Chardonnay', 0], ['Sauvignon Blanc', 0], ['Grüner Veltliner', 0], ['Müller-Thurgau', 0]
  ] },
  { id: 'n-winter-olympics', type: 'tf', q: ['Ist (derzeit) eine olympische Wintersportart?', 'Is (currently) an Olympic winter sport?'], o: [
    ['Biathlon', 1], ['Curling', 1], ['Skeleton', 1], [['Rodeln', 'Luge'], 1], ['Snowboard', 1], [['Skispringen', 'Ski jumping'], 1],
    [['Eisstockschießen', 'Bavarian curling (Eisstock)'], 0, ['Nur Demonstrationssportart (1936, 1964)', 'Only a demonstration sport (1936, 1964)']], ['Bandy', 0], ['Squash', 0], ['Golf', 0], [['Rudern', 'Rowing'], 0, ['Sommersportart', 'Summer sport']]
  ] },
  { id: 'n-chess-terms', type: 'tf', q: ['Ist ein Begriff aus dem Schach?', 'Is a chess term?'], o: [
    [['Rochade', 'Castling'], 1], ['Gambit', 1], ['En passant', 1], [['Patt', 'Stalemate'], 1], ['Zugzwang', 1], ['Fianchetto', 1],
    [['Abseits', 'Offside'], 0], [['Doppelfehler', 'Double fault'], 0], ['Strike', 0], [['Elfmeter', 'Penalty kick'], 0], ['Hattrick', 0]
  ] },
  { id: 'n-star-wars', type: 'tf', q: ['Ist eine Figur aus „Star Wars“?', 'Is a character from “Star Wars”?'], o: [
    ['Luke Skywalker', 1], ['Yoda', 1], ['Chewbacca', 1], ['Han Solo', 1], ['R2-D2', 1], ['Boba Fett', 1],
    ['Spock', 0, ['Star Trek', 'Star Trek']], ['Captain Kirk', 0, ['Star Trek', 'Star Trek']], ['Data', 0, ['Star Trek', 'Star Trek']], ['Optimus Prime', 0, ['Transformers', 'Transformers']], ['E.T.', 0]
  ] },
  { id: 'n-disney', type: 'tf', q: ['Ist eine Figur aus einem Disney-Zeichentrickfilm?', 'Is a character from a Disney animated film?'], o: [
    [['Arielle', 'Ariel'], 1], ['Mulan', 1], ['Aladdin', 1], [['Balu', 'Baloo'], 1], ['Pocahontas', 1], [['Vaiana', 'Moana'], 1],
    ['Shrek', 0, ['DreamWorks', 'DreamWorks']], [['Po (Kung Fu Panda)', 'Po (Kung Fu Panda)'], 0, ['DreamWorks', 'DreamWorks']], [['Gru (Ich – Einfach unverbesserlich)', 'Gru (Despicable Me)'], 0, ['Illumination', 'Illumination']],
    ['Totoro', 0, ['Studio Ghibli', 'Studio Ghibli']], ['Asterix', 0]
  ] },
  { id: 'n-greek-gods', type: 'tf', q: ['Ist ein Gott der griechischen Mythologie?', 'Is a god of Greek mythology?'], o: [
    ['Apollon', 1], ['Hermes', 1], ['Ares', 1], ['Hades', 1], ['Dionysos', 1], [['Hephaistos', 'Hephaestus'], 1],
    ['Thor', 0, ['Nordisch', 'Norse']], ['Osiris', 0, ['Ägyptisch', 'Egyptian']], [['Merkur', 'Mercury'], 0, ['Römisch', 'Roman']], ['Quetzalcoatl', 0, ['Aztekisch', 'Aztec']], ['Shiva', 0, ['Hinduistisch', 'Hindu']]
  ] },
  { id: 'n-operas', type: 'tf', q: ['Ist eine Oper?', 'Is an opera?'], o: [
    [['Die Zauberflöte', 'The Magic Flute'], 1], ['Carmen', 1], ['La Traviata', 1], ['Aida', 1], ['Tosca', 1], [['Der fliegende Holländer', 'The Flying Dutchman'], 1],
    [['Der Nussknacker', 'The Nutcracker'], 0, ['Ballett', 'Ballet']], [['Schwanensee', 'Swan Lake'], 0, ['Ballett', 'Ballet']], [['Die vier Jahreszeiten', 'The Four Seasons'], 0, ['Violinkonzerte', 'Violin concertos']],
    ['Cats', 0, ['Musical', 'Musical']], [['Boléro', 'Boléro'], 0, ['Orchesterwerk', 'Orchestral piece']]
  ] },
  { id: 'n-musicals', type: 'tf', q: ['Ist ein Musical?', 'Is a musical?'], o: [
    ['Cats', 1], [['Das Phantom der Oper', 'The Phantom of the Opera'], 1], ['Les Misérables', 1], ['Hamilton', 1], ['Mamma Mia!', 1], ['Wicked', 1],
    ['Rigoletto', 0, ['Oper (Verdi)', 'Opera (Verdi)']], ['Fidelio', 0, ['Oper (Beethoven)', 'Opera (Beethoven)']], [['Der Rosenkavalier', 'Der Rosenkavalier'], 0, ['Oper (R. Strauss)', 'Opera (R. Strauss)']],
    [['Die Fledermaus', 'Die Fledermaus'], 0, ['Operette (J. Strauss)', 'Operetta (J. Strauss)']], ['Madama Butterfly', 0, ['Oper (Puccini)', 'Opera (Puccini)']]
  ] },
  { id: 'n-mozart', type: 'tf', q: ['Ist ein Werk von Wolfgang Amadeus Mozart?', 'Is a work by Wolfgang Amadeus Mozart?'], o: [
    [['Eine kleine Nachtmusik', 'Eine kleine Nachtmusik'], 1], ['Don Giovanni', 1], [['Die Hochzeit des Figaro', 'The Marriage of Figaro'], 1], ['Requiem (KV 626)', 1], ['Così fan tutte', 1],
    [['Die Entführung aus dem Serail', 'The Abduction from the Seraglio'], 1],
    [['Für Elise', 'Für Elise'], 0, ['Beethoven', 'Beethoven']], [['Die vier Jahreszeiten', 'The Four Seasons'], 0, ['Vivaldi', 'Vivaldi']], [['Der Ring des Nibelungen', 'The Ring of the Nibelung'], 0, ['Wagner', 'Wagner']],
    [['Wassermusik', 'Water Music'], 0, ['Händel', 'Handel']], [['Ode an die Freude', 'Ode to Joy'], 0, ['Beethoven (9. Sinfonie)', 'Beethoven (Symphony No. 9)']]
  ] },
  { id: 'n-bigger-than-moon', type: 'tf', q: ['Hat einen größeren Durchmesser als unser Mond (3.474 km)?', 'Has a larger diameter than our Moon (3,474 km)?'], o: [
    [['Merkur', 'Mercury'], 1, '4.879 km'], [['Ganymed', 'Ganymede'], 1, '5.268 km'], ['Titan', 1, '5.150 km'], [['Kallisto', 'Callisto'], 1, '4.821 km'], ['Io', 1, '3.643 km'], ['Mars', 1, '6.779 km'],
    ['Pluto', 0, '2.377 km'], ['Europa', 0, '3.122 km'], ['Triton', 0, '2.707 km'], ['Ceres', 0, '939 km'], ['Charon', 0, '1.212 km']
  ] },
  { id: 'n-carnivora', type: 'tf', q: ['Gehört zur Ordnung der Raubtiere (Carnivora)?', 'Belongs to the order Carnivora?'], o: [
    [['Großer Panda', 'Giant panda'], 1, ['Obwohl er fast nur Bambus frisst', 'Even though it eats almost only bamboo']], [['Seehund', 'Harbour seal'], 1], [['Hyäne', 'Hyena'], 1], [['Waschbär', 'Raccoon'], 1], ['Wolf', 1], [['Löwe', 'Lion'], 1],
    [['Hai', 'Shark'], 0, ['Kein Säugetier', 'Not a mammal']], [['Pferd', 'Horse'], 0], ['Gorilla', 0], [['Känguru', 'Kangaroo'], 0], [['Elefant', 'Elephant'], 0]
  ] },
  { id: 'n-primates', type: 'tf', q: ['Ist ein Primat?', 'Is a primate?'], o: [
    ['Lemur', 1], ['Gorilla', 1], [['Mensch', 'Human'], 1], ['Orang-Utan', 1], [['Kapuzineraffe', 'Capuchin monkey'], 1], [['Koboldmaki', 'Tarsier'], 1],
    [['Faultier', 'Sloth'], 0], [['Waschbär', 'Raccoon'], 0], [['Erdmännchen', 'Meerkat'], 0], ['Koala', 0], [['Ameisenbär', 'Anteater'], 0]
  ] },
  { id: 'n-poisonous-plants', type: 'tf', q: ['Ist eine für Menschen giftige Pflanze?', 'Is a plant that is poisonous to humans?'], o: [
    [['Fingerhut', 'Foxglove'], 1], [['Eisenhut', 'Monkshood'], 1], [['Tollkirsche', 'Deadly nightshade'], 1], [['Maiglöckchen', 'Lily of the valley'], 1], ['Oleander', 1], [['Gefleckter Schierling', 'Poison hemlock'], 1],
    [['Basilikum', 'Basil'], 0], [['Löwenzahn', 'Dandelion'], 0], [['Gänseblümchen', 'Daisy'], 0], [['Brennnessel', 'Stinging nettle'], 0, ['Brennt, ist aber essbar', 'Stings, but is edible']], [['Kamille', 'Chamomile'], 0]
  ] },
  { id: 'n-conifers', type: 'tf', q: ['Ist ein Nadelbaum?', 'Is a conifer?'], o: [
    [['Fichte', 'Spruce'], 1], [['Tanne', 'Fir'], 1], [['Kiefer', 'Pine'], 1], [['Lärche', 'Larch'], 1, ['Wirft im Herbst die Nadeln ab', 'Sheds its needles in autumn']], [['Eibe', 'Yew'], 1], [['Zeder', 'Cedar'], 1],
    [['Buche', 'Beech'], 0], [['Eiche', 'Oak'], 0], [['Birke', 'Birch'], 0], [['Ahorn', 'Maple'], 0], [['Linde', 'Linden'], 0]
  ] },
  { id: 'n-migratory-birds', type: 'tf', q: ['Ist in Mitteleuropa ein Zugvogel (zieht im Winter in den Süden)?', 'Is a migratory bird in Central Europe (flies south for winter)?'], o: [
    [['Weißstorch', 'White stork'], 1], [['Kuckuck', 'Cuckoo'], 1], [['Mauersegler', 'Common swift'], 1], [['Rauchschwalbe', 'Barn swallow'], 1], [['Kranich', 'Crane'], 1], [['Nachtigall', 'Nightingale'], 1],
    [['Haussperling', 'House sparrow'], 0], [['Kohlmeise', 'Great tit'], 0], [['Elster', 'Magpie'], 0], [['Buntspecht', 'Great spotted woodpecker'], 0], [['Rabenkrähe', 'Carrion crow'], 0]
  ] },
  { id: 'n-marsupials', type: 'tf', q: ['Ist ein Beuteltier?', 'Is a marsupial?'], o: [
    [['Känguru', 'Kangaroo'], 1], ['Koala', 1], ['Wombat', 1], ['Opossum', 1], [['Tasmanischer Teufel', 'Tasmanian devil'], 1], ['Wallaby', 1],
    [['Schnabeltier', 'Platypus'], 0, ['Kloakentier', 'Monotreme']], [['Faultier', 'Sloth'], 0], [['Gürteltier', 'Armadillo'], 0], [['Ameisenigel', 'Echidna'], 0, ['Kloakentier', 'Monotreme']], [['Erdferkel', 'Aardvark'], 0]
  ] },
  { id: 'n-antarctica', type: 'tf', q: ['Lebt in freier Natur in der Antarktis bzw. im Südpolarmeer?', 'Lives in the wild in Antarctica or the Southern Ocean?'], o: [
    [['Kaiserpinguin', 'Emperor penguin'], 1], [['Weddellrobbe', 'Weddell seal'], 1], [['Antarktischer Krill', 'Antarctic krill'], 1], [['Seeleopard', 'Leopard seal'], 1], [['Adeliepinguin', 'Adélie penguin'], 1],
    [['Eisbär', 'Polar bear'], 0, ['Nur in der Arktis', 'Arctic only']], [['Walross', 'Walrus'], 0, ['Arktis', 'Arctic']], [['Schneeeule', 'Snowy owl'], 0], [['Polarfuchs', 'Arctic fox'], 0], [['Moschusochse', 'Musk ox'], 0], [['Narwal', 'Narwhal'], 0]
  ] },
  { id: 'n-minerals-diet', type: 'tf', q: ['Ist ein Mineralstoff bzw. Spurenelement in der Ernährung?', 'Is a dietary mineral or trace element?'], o: [
    [['Eisen', 'Iron'], 1], [['Zink', 'Zinc'], 1], ['Magnesium', 1], [['Kalzium', 'Calcium'], 1], [['Jod', 'Iodine'], 1], [['Selen', 'Selenium'], 1],
    [['Koffein', 'Caffeine'], 0], [['Glukose', 'Glucose'], 0], [['Cholesterin', 'Cholesterol'], 0], ['Biotin', 0, ['Vitamin B7', 'Vitamin B7']], ['Retinol', 0, ['Vitamin A', 'Vitamin A']]
  ] },
  { id: 'n-racket-sports', type: 'tf', q: ['Spielt man mit einem Schläger?', 'Is it played with a racket, bat, club or stick?'], o: [
    ['Tennis', 1], ['Badminton', 1], ['Squash', 1], [['Tischtennis', 'Table tennis'], 1], ['Golf', 1], [['Eishockey', 'Ice hockey'], 1],
    ['Volleyball', 0], ['Handball', 0], ['Rugby', 0], [['Wasserball', 'Water polo'], 0], [['Fußball', 'Football (soccer)'], 0]
  ] },
  { id: 'n-grand-slams', type: 'tf', q: ['Ist eines der vier Grand-Slam-Turniere im Tennis?', 'Is one of the four tennis Grand Slam tournaments?'], o: [
    ['Wimbledon', 1], ['US Open', 1], [['French Open (Roland Garros)', 'French Open (Roland Garros)'], 1], ['Australian Open', 1],
    ['ATP Finals', 0], ['Davis Cup', 0], ['Indian Wells', 0], ['Laver Cup', 0], [['Olympisches Tennisturnier', 'Olympic tennis tournament'], 0], [['Queen’s Club (London)', 'Queen’s Club (London)'], 0], ['Miami Open', 0]
  ] },
  { id: 'n-euro-winners', type: 'tf', q: ['Hat schon die Fußball-Europameisterschaft der Männer gewonnen?', 'Has won the men’s European Football Championship?'], o: [
    [['Griechenland', 'Greece'], 1, '2004'], [['Dänemark', 'Denmark'], 1, '1992'], ['Portugal', 1, '2016'], [['Niederlande', 'Netherlands'], 1, '1988'], [['Spanien', 'Spain'], 1, ['u. a. 2024', 'incl. 2024']], [['Italien', 'Italy'], 1, ['u. a. 2021', 'incl. 2021']],
    ['England', 0, ['Finalist 2021 und 2024', 'Runner-up 2021 and 2024']], [['Belgien', 'Belgium'], 0], [['Kroatien', 'Croatia'], 0], [['Schweden', 'Sweden'], 0], [['Österreich', 'Austria'], 0]
  ] },
  { id: 'n-summer-hosts', type: 'tf', q: ['War schon Gastgeber Olympischer Sommerspiele?', 'Has hosted the Summer Olympics?'], o: [
    [['Athen', 'Athens'], 1], [['Tokio', 'Tokyo'], 1], ['Sydney', 1], ['Barcelona', 1], [['Rom', 'Rome'], 1, '1960'], ['Amsterdam', 1, '1928'],
    ['Madrid', 0], ['Istanbul', 0], [['Kairo', 'Cairo'], 0], [['Wien', 'Vienna'], 0], ['Chicago', 0]
  ] },
  { id: 'n-metals', type: 'tf', q: ['Ist ein Metall?', 'Is a metal?'], o: [
    ['Lithium', 1], [['Kalium', 'Potassium'], 1], [['Zinn', 'Tin'], 1], ['Magnesium', 1], [['Uran', 'Uranium'], 1], [['Chrom', 'Chromium'], 1],
    [['Silizium', 'Silicon'], 0, ['Halbmetall', 'Metalloid']], [['Schwefel', 'Sulfur'], 0], [['Kohlenstoff', 'Carbon'], 0], [['Phosphor', 'Phosphorus'], 0], [['Jod', 'Iodine'], 0]
  ] },
  { id: 'n-alphabet', type: 'tf', q: ['Gehört zu Google bzw. dem Mutterkonzern Alphabet?', 'Belongs to Google or its parent company Alphabet?'], o: [
    ['YouTube', 1], ['Android', 1], ['Gmail', 1], ['Waymo', 1], ['Google Maps', 1], ['Fitbit', 1],
    ['Instagram', 0, 'Meta'], ['WhatsApp', 0, 'Meta'], ['LinkedIn', 0, 'Microsoft'], ['GitHub', 0, 'Microsoft'], ['Twitch', 0, 'Amazon']
  ] },
  { id: 'n-german-cars', type: 'tf', q: ['Ist eine Automarke, die in Deutschland gegründet wurde?', 'Is a car brand founded in Germany?'], o: [
    ['Opel', 1], ['Porsche', 1], ['Audi', 1], ['BMW', 1], ['Mercedes-Benz', 1], ['Volkswagen', 1],
    ['Škoda', 0, ['Tschechien', 'Czechia']], ['Seat', 0, ['Spanien', 'Spain']], ['Volvo', 0, ['Schweden', 'Sweden']], ['Peugeot', 0, ['Frankreich', 'France']], ['Ferrari', 0, ['Italien', 'Italy']]
  ] },
  { id: 'n-japanese-brands', type: 'tf', q: ['Ist eine japanische Marke?', 'Is a Japanese brand?'], o: [
    ['Sony', 1], ['Nintendo', 1], ['Toyota', 1], ['Honda', 1], ['Canon', 1], ['Yamaha', 1],
    ['Samsung', 0, ['Südkorea', 'South Korea']], ['LG', 0, ['Südkorea', 'South Korea']], ['Huawei', 0, 'China'], ['Philips', 0, ['Niederlande', 'Netherlands']], ['Hyundai', 0, ['Südkorea', 'South Korea']]
  ] },
  { id: 'n-spielberg', type: 'tf', q: ['Hat Steven Spielberg Regie geführt?', 'Was it directed by Steven Spielberg?'], o: [
    [['Der weiße Hai', 'Jaws'], 1], [['E.T. – Der Außerirdische', 'E.T. the Extra-Terrestrial'], 1], ['Jurassic Park', 1], [['Schindlers Liste', 'Schindler’s List'], 1],
    [['Jäger des verlorenen Schatzes', 'Raiders of the Lost Ark'], 1], [['Catch Me If You Can', 'Catch Me If You Can'], 1],
    [['Krieg der Sterne (1977)', 'Star Wars (1977)'], 0, ['George Lucas', 'George Lucas']], ['Titanic', 0, ['James Cameron', 'James Cameron']], [['Der Pate', 'The Godfather'], 0, ['Francis Ford Coppola', 'Francis Ford Coppola']],
    ['Pulp Fiction', 0, ['Quentin Tarantino', 'Quentin Tarantino']], ['Avatar', 0, ['James Cameron', 'James Cameron']]
  ] },
  { id: 'n-hitchcock', type: 'tf', q: ['Ist ein Film von Alfred Hitchcock?', 'Is a film by Alfred Hitchcock?'], o: [
    ['Psycho', 1], [['Die Vögel', 'The Birds'], 1], ['Vertigo', 1], [['Das Fenster zum Hof', 'Rear Window'], 1], [['Der unsichtbare Dritte', 'North by Northwest'], 1], ['Rebecca', 1],
    [['Der Exorzist', 'The Exorcist'], 0, ['William Friedkin', 'William Friedkin']], [['Shining', 'The Shining'], 0, ['Stanley Kubrick', 'Stanley Kubrick']], [['Der weiße Hai', 'Jaws'], 0, ['Steven Spielberg', 'Steven Spielberg']],
    ['Casablanca', 0, ['Michael Curtiz', 'Michael Curtiz']], ['Halloween (1978)', 0, ['John Carpenter', 'John Carpenter']]
  ] },
  { id: 'n-pixar', type: 'tf', q: ['Ist ein Pixar-Film?', 'Is a Pixar film?'], o: [
    ['Toy Story', 1], [['Findet Nemo', 'Finding Nemo'], 1], [['Oben', 'Up'], 1], ['WALL·E', 1], ['Ratatouille', 1], [['Die Unglaublichen', 'The Incredibles'], 1],
    ['Shrek', 0, 'DreamWorks'], ['Ice Age', 0, 'Blue Sky Studios'], ['Madagascar', 0, 'DreamWorks'], [['Die Eiskönigin', 'Frozen'], 0, 'Walt Disney Animation'], [['Zoomania', 'Zootopia'], 0, 'Walt Disney Animation']
  ] },
  { id: 'n-nyc-series', type: 'tf', q: ['Spielt die Serie hauptsächlich in New York City?', 'Is the series mainly set in New York City?'], o: [
    ['Friends', 1], ['Seinfeld', 1], ['Sex and the City', 1], ['How I Met Your Mother', 1], ['Gossip Girl', 1], ['Suits', 1],
    ['Breaking Bad', 0, 'Albuquerque'], ['The Big Bang Theory', 0, 'Pasadena'], ['Stranger Things', 0, 'Indiana'], ['Game of Thrones', 0], [['Die Simpsons', 'The Simpsons'], 0, 'Springfield']
  ] },
  { id: 'n-beatles-songs', type: 'tf', q: ['Ist ein Song der Beatles?', 'Is a song by the Beatles?'], o: [
    ['Yesterday', 1], ['Let It Be', 1], ['Hey Jude', 1], ['Help!', 1], ['Yellow Submarine', 1], ['Penny Lane', 1],
    ['(I Can’t Get No) Satisfaction', 0, ['The Rolling Stones', 'The Rolling Stones']], ['Imagine', 0, ['John Lennon solo', 'John Lennon solo']], ['Bohemian Rhapsody', 0, 'Queen'], ['Wonderwall', 0, 'Oasis'], ['Paint It Black', 0, ['The Rolling Stones', 'The Rolling Stones']]
  ] },
  { id: 'n-queen-songs', type: 'tf', q: ['Ist ein Song von Queen?', 'Is a song by Queen?'], o: [
    ['We Will Rock You', 1], ['Don’t Stop Me Now', 1], ['Another One Bites the Dust', 1], ['Radio Ga Ga', 1], ['Under Pressure', 1, ['Mit David Bowie', 'With David Bowie']], ['Somebody to Love', 1],
    ['Highway to Hell', 0, 'AC/DC'], ['Smoke on the Water', 0, 'Deep Purple'], ['Stairway to Heaven', 0, 'Led Zeppelin'], ['Hotel California', 0, 'Eagles'], ['Born to Run', 0, 'Bruce Springsteen']
  ] },
  { id: 'n-abba-songs', type: 'tf', q: ['Ist ein Song von ABBA?', 'Is a song by ABBA?'], o: [
    ['Waterloo', 1], ['Mamma Mia', 1], ['Dancing Queen', 1], ['Fernando', 1], ['Super Trouper', 1], ['Take a Chance on Me', 1],
    ['The Lady in Red', 0, 'Chris de Burgh'], ['Like a Virgin', 0, 'Madonna'], ['Heroes', 0, 'David Bowie'], ['Girls Just Want to Have Fun', 0, 'Cyndi Lauper'], ['I Will Survive', 0, 'Gloria Gaynor']
  ] },
  { id: 'n-strings', type: 'tf', q: ['Hat das Instrument Saiten?', 'Does the instrument have strings?'], o: [
    [['Harfe', 'Harp'], 1], ['Cello', 1], ['Sitar', 1], ['Banjo', 1], [['Mandoline', 'Mandolin'], 1], [['Klavier', 'Piano'], 1, ['Hämmerchen schlagen Saiten an', 'Hammers strike strings']],
    [['Xylophon', 'Xylophone'], 0], [['Akkordeon', 'Accordion'], 0], ['Oboe', 0], [['Pauke', 'Timpani'], 0], [['Panflöte', 'Pan flute'], 0]
  ] },
  { id: 'n-born-austria', type: 'tf', q: ['Wurde im heutigen Österreich geboren?', 'Was born in what is now Austria?'], o: [
    ['Wolfgang Amadeus Mozart', 1, 'Salzburg'], ['Arnold Schwarzenegger', 1, ['Thal bei Graz', 'Thal near Graz']], ['Franz Schubert', 1, ['Wien', 'Vienna']], ['Niki Lauda', 1, ['Wien', 'Vienna']], ['Falco', 1, ['Wien', 'Vienna']], ['Gustav Klimt', 1, ['bei Wien', 'near Vienna']],
    ['Ludwig van Beethoven', 0, 'Bonn'], ['Albert Einstein', 0, 'Ulm'], [['Georg Friedrich Händel', 'George Frideric Handel'], 0, 'Halle'], ['Richard Wagner', 0, 'Leipzig'], ['Freddie Mercury', 0, ['Sansibar', 'Zanzibar']]
  ] },
  { id: 'n-us-presidents', type: 'tf', q: ['War Präsident der USA?', 'Was President of the United States?'], o: [
    ['Abraham Lincoln', 1], ['Thomas Jefferson', 1], ['Theodore Roosevelt', 1], ['Dwight D. Eisenhower', 1], ['Jimmy Carter', 1], ['Ronald Reagan', 1],
    ['Benjamin Franklin', 0], ['Alexander Hamilton', 0], ['Al Gore', 0, ['Vizepräsident', 'Vice President']], ['Hillary Clinton', 0], ['Martin Luther King', 0]
  ] },
  { id: 'n-uk-pms', type: 'tf', q: ['War britische(r) Premierminister(in)?', 'Was British Prime Minister?'], o: [
    ['Winston Churchill', 1], ['Margaret Thatcher', 1], ['Tony Blair', 1], ['Boris Johnson', 1], ['Theresa May', 1], ['Rishi Sunak', 1],
    [['König Charles III.', 'King Charles III'], 0], ['Nigel Farage', 0], ['Jeremy Corbyn', 0], [['Königin Elisabeth II.', 'Queen Elizabeth II'], 0], ['Oliver Cromwell', 0, ['Lordprotektor', 'Lord Protector']]
  ] },
  { id: 'n-swiss-cantons', type: 'tf', q: ['Ist ein Schweizer Kanton?', 'Is a Swiss canton?'], o: [
    [['Zürich', 'Zurich'], 1], ['Bern', 1], [['Genf', 'Geneva'], 1], [['Tessin', 'Ticino'], 1], [['Wallis', 'Valais'], 1], [['Graubünden', 'Grisons'], 1],
    ['Vorarlberg', 0, ['Österreich', 'Austria']], [['Tirol', 'Tyrol'], 0, ['Österreich', 'Austria']], [['Elsass', 'Alsace'], 0, ['Frankreich', 'France']], ['Lugano', 0, ['Stadt im Tessin', 'City in Ticino']], ['Davos', 0, ['Ort in Graubünden', 'Town in Grisons']]
  ] },
  { id: 'n-austrian-states', type: 'tf', q: ['Ist ein österreichisches Bundesland?', 'Is an Austrian state?'], o: [
    [['Tirol', 'Tyrol'], 1], [['Kärnten', 'Carinthia'], 1], [['Steiermark', 'Styria'], 1], ['Burgenland', 1], ['Vorarlberg', 1], ['Salzburg', 1],
    [['Südtirol', 'South Tyrol'], 0, ['Italien', 'Italy']], [['Bayern', 'Bavaria'], 0], [['Graubünden', 'Grisons'], 0], [['Böhmen', 'Bohemia'], 0], ['Innsbruck', 0, ['Stadt', 'City']]
  ] },
  { id: 'n-us-states', type: 'tf', q: ['Ist ein US-Bundesstaat?', 'Is a US state?'], o: [
    ['Alaska', 1], ['Hawaii', 1], ['Nevada', 1], ['Vermont', 1], ['Oregon', 1], ['Idaho', 1],
    ['Puerto Rico', 0, ['Außengebiet', 'Territory']], ['Washington, D.C.', 0, ['Bundesdistrikt', 'Federal district']], ['Ontario', 0, ['Kanada', 'Canada']], ['Yukon', 0, ['Kanada', 'Canada']], ['Guam', 0, ['Außengebiet', 'Territory']]
  ] },
  { id: 'n-arctic-circle', type: 'tf', q: ['Liegt nördlich des Polarkreises?', 'Lies north of the Arctic Circle?'], o: [
    ['Tromsø', 1], ['Murmansk', 1], ['Kiruna', 1], ['Longyearbyen', 1], [['Utqiaġvik (Barrow, Alaska)', 'Utqiaġvik (Barrow, Alaska)'], 1], ['Norilsk', 1],
    ['Nuuk', 0], ['Reykjavík', 0], ['Helsinki', 0], ['Anchorage', 0], ['Oslo', 0]
  ] },
  { id: 'n-on-rhine', type: 'tf', q: ['Liegt am Rhein?', 'Lies on the Rhine?'], o: [
    [['Köln', 'Cologne'], 1], ['Düsseldorf', 1], ['Basel', 1], [['Straßburg', 'Strasbourg'], 1], ['Mainz', 1], ['Bonn', 1],
    ['Frankfurt am Main', 0, ['Am Main', 'On the Main']], ['Stuttgart', 0, ['Am Neckar', 'On the Neckar']], [['München', 'Munich'], 0, ['An der Isar', 'On the Isar']], [['Nürnberg', 'Nuremberg'], 0], ['Hannover', 0]
  ] },
  { id: 'n-on-danube', type: 'tf', q: ['Liegt an der Donau?', 'Lies on the Danube?'], o: [
    [['Wien', 'Vienna'], 1], ['Budapest', 1], ['Bratislava', 1], [['Belgrad', 'Belgrade'], 1], ['Regensburg', 1], ['Linz', 1],
    [['Prag', 'Prague'], 0, ['An der Moldau', 'On the Vltava']], [['München', 'Munich'], 0], ['Salzburg', 0, ['An der Salzach', 'On the Salzach']], ['Zagreb', 0, ['An der Save', 'On the Sava']], ['Ljubljana', 0]
  ] },
  { id: 'n-france-neighbours', type: 'tf', q: ['Hat eine Landgrenze mit Frankreich?', 'Shares a land border with France?'], o: [
    [['Spanien', 'Spain'], 1], [['Belgien', 'Belgium'], 1], ['Andorra', 1], ['Monaco', 1], [['Brasilien', 'Brazil'], 1, ['Über Französisch-Guayana', 'Via French Guiana']], [['Italien', 'Italy'], 1],
    [['Österreich', 'Austria'], 0], ['Portugal', 0], [['Vereinigtes Königreich', 'United Kingdom'], 0, ['Nur durch den Ärmelkanal getrennt', 'Only separated by the Channel']], ['Liechtenstein', 0], [['Polen', 'Poland'], 0]
  ] },
  { id: 'n-china-neighbours', type: 'tf', q: ['Grenzt an China?', 'Borders China?'], o: [
    [['Mongolei', 'Mongolia'], 1], [['Nordkorea', 'North Korea'], 1], ['Vietnam', 1], ['Afghanistan', 1, ['Über den schmalen Wachan-Korridor', 'Via the narrow Wakhan Corridor']], ['Nepal', 1], [['Russland', 'Russia'], 1],
    ['Thailand', 0], [['Südkorea', 'South Korea'], 0], [['Bangladesch', 'Bangladesh'], 0], [['Kambodscha', 'Cambodia'], 0], ['Iran', 0]
  ] },
  { id: 'n-deserts', type: 'tf', q: ['Ist eine Wüste?', 'Is a desert?'], o: [
    ['Sahara', 1], ['Gobi', 1], ['Atacama', 1], ['Kalahari', 1], ['Namib', 1], ['Mojave', 1],
    ['Serengeti', 0, ['Savanne', 'Savanna']], ['Pampa', 0, ['Grasland', 'Grassland']], ['Taiga', 0, ['Nadelwald', 'Boreal forest']], ['Everglades', 0, ['Sumpfgebiet', 'Wetlands']], [['Lüneburger Heide', 'Lüneburg Heath'], 0]
  ] },
  { id: 'n-european-ranges', type: 'tf', q: ['Ist ein Gebirge in Europa?', 'Is a mountain range in Europe?'], o: [
    [['Pyrenäen', 'Pyrenees'], 1], [['Karpaten', 'Carpathians'], 1], [['Apenninen', 'Apennines'], 1], [['Dolomiten', 'Dolomites'], 1], [['Balkangebirge', 'Balkan Mountains'], 1], [['Riesengebirge', 'Giant Mountains (Krkonoše)'], 1],
    [['Anden', 'Andes'], 0], ['Himalaya', 0], [['Atlas', 'Atlas Mountains'], 0, ['Nordafrika', 'North Africa']], ['Rocky Mountains', 0], [['Appalachen', 'Appalachians'], 0]
  ] },
  { id: 'n-german-lakes', type: 'tf', q: ['Liegt (zumindest teilweise) in Deutschland?', 'Lies (at least partly) in Germany?'], o: [
    [['Bodensee', 'Lake Constance'], 1], ['Chiemsee', 1], [['Müritz', 'Müritz'], 1], [['Starnberger See', 'Lake Starnberg'], 1], ['Ammersee', 1], ['Steinhuder Meer', 1],
    [['Gardasee', 'Lake Garda'], 0], [['Genfersee', 'Lake Geneva'], 0], [['Plattensee', 'Lake Balaton'], 0], ['Wolfgangsee', 0, ['Österreich', 'Austria']], [['Comer See', 'Lake Como'], 0]
  ] },
  { id: 'n-bavaria', type: 'tf', q: ['Liegt in Bayern?', 'Is in Bavaria?'], o: [
    [['Nürnberg', 'Nuremberg'], 1], [['Würzburg', 'Würzburg'], 1], ['Augsburg', 1], ['Regensburg', 1], ['Passau', 1], ['Bamberg', 1],
    ['Stuttgart', 0], ['Heidelberg', 0], ['Salzburg', 0, ['Österreich', 'Austria']], ['Ulm', 0, ['Baden-Württemberg (Neu-Ulm liegt in Bayern)', 'Baden-Württemberg (Neu-Ulm is in Bavaria)']], ['Dresden', 0]
  ] },
  { id: 'n-coastal-states', type: 'tf', q: ['Hat das Bundesland eine Küste an Nord- oder Ostsee?', 'Does the German state have a North Sea or Baltic coast?'], o: [
    ['Schleswig-Holstein', 1], ['Mecklenburg-Vorpommern', 1], [['Niedersachsen', 'Lower Saxony'], 1], ['Bremen', 1, ['Bremerhaven', 'Bremerhaven']],
    ['Brandenburg', 0], [['Sachsen', 'Saxony'], 0], [['Hessen', 'Hesse'], 0], [['Bayern', 'Bavaria'], 0], [['Nordrhein-Westfalen', 'North Rhine-Westphalia'], 0], [['Thüringen', 'Thuringia'], 0], [['Sachsen-Anhalt', 'Saxony-Anhalt'], 0]
  ] },
  { id: 'n-romance-languages', type: 'tf', q: ['Ist eine romanische Sprache?', 'Is a Romance language?'], o: [
    [['Spanisch', 'Spanish'], 1], [['Italienisch', 'Italian'], 1], [['Rumänisch', 'Romanian'], 1], [['Portugiesisch', 'Portuguese'], 1], [['Katalanisch', 'Catalan'], 1], [['Rätoromanisch', 'Romansh'], 1],
    [['Englisch', 'English'], 0, ['Germanisch', 'Germanic']], [['Griechisch', 'Greek'], 0], [['Albanisch', 'Albanian'], 0], [['Ungarisch', 'Hungarian'], 0], [['Maltesisch', 'Maltese'], 0, ['Semitisch', 'Semitic']]
  ] },
  { id: 'n-slavic-languages', type: 'tf', q: ['Ist eine slawische Sprache?', 'Is a Slavic language?'], o: [
    [['Polnisch', 'Polish'], 1], [['Tschechisch', 'Czech'], 1], [['Kroatisch', 'Croatian'], 1], [['Bulgarisch', 'Bulgarian'], 1], [['Ukrainisch', 'Ukrainian'], 1], [['Slowenisch', 'Slovenian'], 1],
    [['Litauisch', 'Lithuanian'], 0, ['Baltisch', 'Baltic']], [['Ungarisch', 'Hungarian'], 0], [['Rumänisch', 'Romanian'], 0, ['Romanisch', 'Romance']], [['Estnisch', 'Estonian'], 0], [['Albanisch', 'Albanian'], 0]
  ] },
  { id: 'n-cyrillic', type: 'tf', q: ['Wird dort offiziell die kyrillische Schrift verwendet?', 'Is the Cyrillic script officially used there?'], o: [
    [['Russland', 'Russia'], 1], [['Bulgarien', 'Bulgaria'], 1], [['Serbien', 'Serbia'], 1], ['Ukraine', 1], [['Mongolei', 'Mongolia'], 1], ['Belarus', 1],
    [['Kroatien', 'Croatia'], 0], [['Griechenland', 'Greece'], 0, ['Griechisches Alphabet', 'Greek alphabet']], [['Georgien', 'Georgia'], 0], [['Armenien', 'Armenia'], 0], [['Polen', 'Poland'], 0]
  ] },
  { id: 'n-left-traffic', type: 'tf', q: ['Herrscht dort Linksverkehr?', 'Do they drive on the left there?'], o: [
    [['Vereinigtes Königreich', 'United Kingdom'], 1], ['Japan', 1], [['Australien', 'Australia'], 1], [['Indien', 'India'], 1], ['Thailand', 1], ['Malta', 1],
    [['Kanada', 'Canada'], 0], [['Schweden', 'Sweden'], 0, ['Seit 1967 Rechtsverkehr', 'Right-hand traffic since 1967']], ['USA', 0], [['Ägypten', 'Egypt'], 0], ['China', 0]
  ] },
  { id: 'n-star-flags', type: 'tf', q: ['Ist auf der Nationalflagge mindestens ein Stern?', 'Does the national flag show at least one star?'], o: [
    ['USA', 1], ['China', 1], ['Vietnam', 1], [['Türkei', 'Turkey'], 1], ['Chile', 1], ['Israel', 1],
    [['Kanada', 'Canada'], 0], ['Japan', 0], [['Deutschland', 'Germany'], 0], [['Frankreich', 'France'], 0], [['Schweiz', 'Switzerland'], 0]
  ] },
  { id: 'n-cross-flags', type: 'tf', q: ['Ist auf der Nationalflagge ein Kreuz?', 'Does the national flag show a cross?'], o: [
    [['Schweiz', 'Switzerland'], 1], [['Dänemark', 'Denmark'], 1], [['Finnland', 'Finland'], 1], [['Island', 'Iceland'], 1], [['Griechenland', 'Greece'], 1], [['Georgien', 'Georgia'], 1],
    [['Österreich', 'Austria'], 0], [['Polen', 'Poland'], 0], ['Japan', 0], [['Kanada', 'Canada'], 0], [['Italien', 'Italy'], 0]
  ] },
  { id: 'n-monarchies', type: 'tf', q: ['Ist eine Monarchie?', 'Is a monarchy?'], o: [
    [['Schweden', 'Sweden'], 1], [['Spanien', 'Spain'], 1], [['Niederlande', 'Netherlands'], 1], ['Japan', 1], ['Thailand', 1], [['Marokko', 'Morocco'], 1],
    [['Frankreich', 'France'], 0], [['Italien', 'Italy'], 0], [['Österreich', 'Austria'], 0], [['Irland', 'Ireland'], 0], [['Finnland', 'Finland'], 0]
  ] },
  { id: 'n-div-by-3', type: 'tf', q: ['Ist durch 3 teilbar?', 'Is divisible by 3?'], o: [
    ['111', 1, '3 × 37'], ['123', 1, '3 × 41'], ['2025', 1, '3 × 675'], ['333', 1, '3 × 111'], ['4002', 1, '3 × 1334'], ['9999', 1, '3 × 3333'],
    ['1001', 0, '7 × 11 × 13'], ['77', 0, '7 × 11'], ['91', 0, '7 × 13'], ['1234', 0, ['Quersumme 10', 'Digit sum 10']], ['1000', 0]
  ] },
  { id: 'n-squares', type: 'tf', q: ['Ist eine Quadratzahl?', 'Is a perfect square?'], o: [
    ['144', 1, '12²'], ['169', 1, '13²'], ['196', 1, '14²'], ['225', 1, '15²'], ['289', 1, '17²'], ['361', 1, '19²'],
    ['128', 0], ['200', 0], ['250', 0], ['300', 0], ['380', 0]
  ] },
  { id: 'n-minerals-vs-organic', type: 'tf', q: ['Ist ein Mineral (kein Schmuckstoff tierischen oder pflanzlichen Ursprungs)?', 'Is a mineral (not a gem material of animal or plant origin)?'], o: [
    [['Diamant', 'Diamond'], 1], [['Rubin', 'Ruby'], 1], [['Saphir', 'Sapphire'], 1], [['Smaragd', 'Emerald'], 1], [['Topas', 'Topaz'], 1], [['Aquamarin', 'Aquamarine'], 1],
    [['Perle', 'Pearl'], 0, ['Aus Muscheln', 'From molluscs']], [['Bernstein', 'Amber'], 0, ['Fossiles Harz', 'Fossil resin']], [['Koralle', 'Coral'], 0], [['Elfenbein', 'Ivory'], 0], [['Perlmutt', 'Mother of pearl'], 0]
  ] },
  { id: 'n-hormones', type: 'tf', q: ['Ist ein Hormon?', 'Is a hormone?'], o: [
    ['Insulin', 1], [['Adrenalin', 'Adrenaline'], 1], [['Testosteron', 'Testosterone'], 1], [['Östrogen', 'Oestrogen'], 1], ['Melatonin', 1], ['Cortisol', 1],
    [['Hämoglobin', 'Haemoglobin'], 0, ['Blutfarbstoff', 'Blood pigment']], [['Koffein', 'Caffeine'], 0], [['Kollagen', 'Collagen'], 0], [['Glukose', 'Glucose'], 0], ['Pepsin', 0, ['Enzym', 'Enzyme']]
  ] },
  { id: 'n-viral', type: 'tf', q: ['Wird die Krankheit durch Viren verursacht?', 'Is the disease caused by a virus?'], o: [
    [['Grippe', 'Flu'], 1], [['Masern', 'Measles'], 1], [['Windpocken', 'Chickenpox'], 1], ['COVID-19', 1], [['Tollwut', 'Rabies'], 1], ['Mumps', 1],
    [['Tuberkulose', 'Tuberculosis'], 0, ['Bakterien', 'Bacteria']], ['Malaria', 0, ['Parasiten', 'Parasites']], ['Cholera', 0, ['Bakterien', 'Bacteria']], [['Pest', 'Plague'], 0, ['Bakterien', 'Bacteria']], [['Borreliose', 'Lyme disease'], 0, ['Bakterien', 'Bacteria']]
  ] },
  { id: 'n-length-units', type: 'tf', q: ['Ist eine Längeneinheit?', 'Is a unit of length?'], o: [
    [['Meile', 'Mile'], 1], [['Zoll', 'Inch'], 1], [['Fuß', 'Foot'], 1], [['Seemeile', 'Nautical mile'], 1], [['Lichtjahr', 'Light year'], 1], [['Elle', 'Cubit'], 1],
    [['Knoten', 'Knot'], 0, ['Geschwindigkeit', 'Speed']], [['Unze', 'Ounce'], 0, ['Gewicht', 'Weight']], ['Hektar', 0, ['Fläche', 'Area']], ['Liter', 0, ['Volumen', 'Volume']], [['Pfund', 'Pound'], 0]
  ] },
  { id: 'n-football-terms', type: 'tf', q: ['Ist ein Begriff aus dem Fußball?', 'Is a football (soccer) term?'], o: [
    [['Abseits', 'Offside'], 1], [['Elfmeter', 'Penalty kick'], 1], [['Eckball', 'Corner kick'], 1], [['Einwurf', 'Throw-in'], 1], ['Hattrick', 1], [['Fallrückzieher', 'Bicycle kick'], 1],
    ['Bully', 0, ['Eishockey/Hockey', 'Ice hockey / hockey']], [['Ass', 'Ace'], 0], [['Satzball', 'Set point'], 0], ['Strike', 0], [['Rochade', 'Castling'], 0]
  ] },
  { id: 'n-dances', type: 'tf', q: ['Ist ein Tanz?', 'Is a dance?'], o: [
    [['Walzer', 'Waltz'], 1], ['Tango', 1], ['Samba', 1], [['Foxtrott', 'Foxtrot'], 1], ['Rumba', 1], ['Cha-Cha-Cha', 1],
    [['Sonett', 'Sonnet'], 0], [['Sonate', 'Sonata'], 0], [['Fuge', 'Fugue'], 0], [['Kanon', 'Canon'], 0], ['Haiku', 0]
  ] },
  { id: 'n-poem-forms', type: 'tf', q: ['Ist eine Gedicht- bzw. Versform?', 'Is a form of poetry?'], o: [
    [['Sonett', 'Sonnet'], 1], ['Haiku', 1], ['Limerick', 1], [['Ballade', 'Ballad'], 1], [['Ode', 'Ode'], 1], [['Elegie', 'Elegy'], 1],
    [['Novelle', 'Novella'], 0], [['Roman', 'Novel'], 0], ['Essay', 0], [['Kurzgeschichte', 'Short story'], 0], [['Sonate', 'Sonata'], 0]
  ] },
  { id: 'n-grammar', type: 'tf', q: ['Ist ein Begriff aus der Grammatik?', 'Is a grammar term?'], o: [
    [['Akkusativ', 'Accusative'], 1], [['Konjunktiv', 'Subjunctive'], 1], [['Präposition', 'Preposition'], 1], [['Adjektiv', 'Adjective'], 1], [['Plusquamperfekt', 'Past perfect'], 1], [['Genitiv', 'Genitive'], 1],
    ['Hypotenuse', 0], ['Integral', 0], [['Quotient', 'Quotient'], 0], [['Photosynthese', 'Photosynthesis'], 0], [['Mitose', 'Mitosis'], 0]
  ] },
  { id: 'n-hibernation', type: 'tf', q: ['Hält das Tier echten Winterschlaf?', 'Does the animal truly hibernate?'], o: [
    [['Igel', 'Hedgehog'], 1], [['Siebenschläfer', 'Edible dormouse'], 1], [['Murmeltier', 'Marmot'], 1], [['Fledermaus', 'Bat'], 1], [['Haselmaus', 'Hazel dormouse'], 1], [['Feldhamster', 'European hamster'], 1],
    [['Eichhörnchen', 'Red squirrel'], 0, ['Nur Winterruhe', 'Only winter rest']], [['Dachs', 'Badger'], 0, ['Nur Winterruhe', 'Only winter rest']], [['Fuchs', 'Fox'], 0], [['Reh', 'Roe deer'], 0], [['Wildschwein', 'Wild boar'], 0]
  ] },
  { id: 'n-fish', type: 'tf', q: ['Ist ein Fisch?', 'Is a fish?'], o: [
    [['Thunfisch', 'Tuna'], 1], [['Hai', 'Shark'], 1], [['Seepferdchen', 'Seahorse'], 1], [['Aal', 'Eel'], 1], [['Rochen', 'Ray'], 1], [['Lachs', 'Salmon'], 1],
    [['Wal', 'Whale'], 0, ['Säugetier', 'Mammal']], [['Delfin', 'Dolphin'], 0, ['Säugetier', 'Mammal']], [['Tintenfisch', 'Squid'], 0, ['Weichtier', 'Mollusc']], [['Seestern', 'Starfish'], 0], [['Qualle', 'Jellyfish'], 0]
  ] },
  { id: 'n-insects', type: 'tf', q: ['Ist ein Insekt?', 'Is an insect?'], o: [
    [['Ameise', 'Ant'], 1], [['Libelle', 'Dragonfly'], 1], [['Heuschrecke', 'Grasshopper'], 1], [['Marienkäfer', 'Ladybird'], 1], [['Schmetterling', 'Butterfly'], 1], [['Floh', 'Flea'], 1],
    [['Spinne', 'Spider'], 0, ['Spinnentier', 'Arachnid']], [['Zecke', 'Tick'], 0, ['Spinnentier', 'Arachnid']], [['Skorpion', 'Scorpion'], 0, ['Spinnentier', 'Arachnid']], [['Tausendfüßer', 'Millipede'], 0], [['Assel', 'Woodlouse'], 0, ['Krebstier', 'Crustacean']]
  ] },
  { id: 'n-reptiles', type: 'tf', q: ['Ist ein Reptil?', 'Is a reptile?'], o: [
    [['Schildkröte', 'Turtle'], 1], [['Krokodil', 'Crocodile'], 1], [['Leguan', 'Iguana'], 1], [['Chamäleon', 'Chameleon'], 1], [['Kobra', 'Cobra'], 1], [['Komodowaran', 'Komodo dragon'], 1],
    ['Salamander', 0, ['Amphibie', 'Amphibian']], [['Frosch', 'Frog'], 0], [['Molch', 'Newt'], 0], ['Axolotl', 0, ['Amphibie', 'Amphibian']], [['Regenwurm', 'Earthworm'], 0]
  ] },
  { id: 'n-can-fly', type: 'tf', q: ['Kann aktiv fliegen (nicht nur gleiten)?', 'Can truly fly (not just glide)?'], o: [
    [['Fledermaus', 'Bat'], 1], [['Flughund', 'Flying fox'], 1], [['Kolibri', 'Hummingbird'], 1], [['Libelle', 'Dragonfly'], 1], ['Flamingo', 1], [['Albatros', 'Albatross'], 1],
    [['Flughörnchen', 'Flying squirrel'], 0, ['Gleitet nur', 'Only glides']], [['Fliegender Fisch', 'Flying fish'], 0, ['Gleitet nur', 'Only glides']], [['Flugdrache (Echse)', 'Flying dragon (lizard)'], 0, ['Gleitet nur', 'Only glides']], ['Emu', 0], [['Kasuar', 'Cassowary'], 0]
  ] },
  { id: 'n-halogens', type: 'tf', q: ['Ist ein Halogen (7. Hauptgruppe)?', 'Is a halogen (group 17)?'], o: [
    [['Fluor', 'Fluorine'], 1], [['Chlor', 'Chlorine'], 1], [['Brom', 'Bromine'], 1], [['Jod', 'Iodine'], 1], [['Astat', 'Astatine'], 1], [['Tenness', 'Tennessine'], 1],
    ['Neon', 0, ['Edelgas', 'Noble gas']], [['Sauerstoff', 'Oxygen'], 0], [['Schwefel', 'Sulfur'], 0], [['Stickstoff', 'Nitrogen'], 0], [['Natrium', 'Sodium'], 0]
  ] },
  { id: 'n-pharaohs', type: 'tf', q: ['War ein ägyptischer Pharao?', 'Was an Egyptian pharaoh?'], o: [
    [['Tutanchamun', 'Tutankhamun'], 1], [['Ramses II.', 'Ramesses II'], 1], [['Cheops', 'Khufu (Cheops)'], 1], [['Echnaton', 'Akhenaten'], 1], [['Hatschepsut', 'Hatshepsut'], 1], [['Thutmosis III.', 'Thutmose III'], 1],
    ['Hannibal', 0, ['Karthagischer Feldherr', 'Carthaginian general']], [['Nebukadnezar II.', 'Nebuchadnezzar II'], 0, ['König von Babylon', 'King of Babylon']], [['Herodes', 'Herod'], 0], [['Gilgamesch', 'Gilgamesh'], 0], ['Moses', 0]
  ] },
  { id: 'n-roman-emperors', type: 'tf', q: ['War ein römischer Kaiser?', 'Was a Roman emperor?'], o: [
    ['Augustus', 1], ['Nero', 1], ['Caligula', 1], [['Mark Aurel', 'Marcus Aurelius'], 1], ['Hadrian', 1], [['Konstantin der Große', 'Constantine the Great'], 1],
    [['Julius Caesar', 'Julius Caesar'], 0, ['Diktator, kein Kaiser', 'Dictator, not emperor']], ['Cicero', 0], ['Spartacus', 0], ['Brutus', 0], ['Romulus', 0, ['Sagenhafter König', 'Legendary king']]
  ] },
  { id: 'n-federal-presidents', type: 'tf', q: ['War Bundespräsident(in) Deutschlands?', 'Was Federal President of Germany?'], o: [
    ['Theodor Heuss', 1], ['Richard von Weizsäcker', 1], ['Frank-Walter Steinmeier', 1], ['Joachim Gauck', 1], ['Christian Wulff', 1], ['Horst Köhler', 1],
    ['Olaf Scholz', 0, ['Bundeskanzler', 'Chancellor']], ['Helmut Schmidt', 0, ['Bundeskanzler', 'Chancellor']], ['Helmut Kohl', 0, ['Bundeskanzler', 'Chancellor']], ['Willy Brandt', 0, ['Bundeskanzler', 'Chancellor']], ['Angela Merkel', 0, ['Bundeskanzlerin', 'Chancellor']]
  ] },
  { id: 'n-goethe', type: 'tf', q: ['Ist ein Werk von Johann Wolfgang von Goethe?', 'Is a work by Johann Wolfgang von Goethe?'], o: [
    [['Die Leiden des jungen Werthers', 'The Sorrows of Young Werther'], 1], [['Der Erlkönig', 'The Erl-King'], 1], [['Der Zauberlehrling', 'The Sorcerer’s Apprentice'], 1], ['Iphigenie auf Tauris', 1],
    ['Götz von Berlichingen', 1], [['Wilhelm Meisters Lehrjahre', 'Wilhelm Meister’s Apprenticeship'], 1],
    [['Die Räuber', 'The Robbers'], 0, ['Schiller', 'Schiller']], [['Wilhelm Tell', 'William Tell'], 0, ['Schiller', 'Schiller']], [['Das Lied von der Glocke', 'The Song of the Bell'], 0, ['Schiller', 'Schiller']],
    [['Der Process', 'The Trial'], 0, ['Kafka', 'Kafka']], ['Buddenbrooks', 0, ['Thomas Mann', 'Thomas Mann']]
  ] },
  { id: 'n-grimm', type: 'tf', q: ['Ist ein Märchen der Brüder Grimm?', 'Is a fairy tale by the Brothers Grimm?'], o: [
    [['Frau Holle', 'Mother Hulda'], 1], [['Der Wolf und die sieben jungen Geißlein', 'The Wolf and the Seven Young Goats'], 1], [['Schneeweißchen und Rosenrot', 'Snow-White and Rose-Red'], 1],
    [['Tischlein deck dich', 'The Wishing-Table'], 1], [['Das tapfere Schneiderlein', 'The Brave Little Tailor'], 1], [['Rumpelstilzchen', 'Rumpelstiltskin'], 1],
    [['Die kleine Meerjungfrau', 'The Little Mermaid'], 0, ['Andersen', 'Andersen']], [['Das hässliche Entlein', 'The Ugly Duckling'], 0, ['Andersen', 'Andersen']], ['Pinocchio', 0, ['Collodi', 'Collodi']],
    ['Peter Pan', 0, ['J. M. Barrie', 'J. M. Barrie']], [['Die Schneekönigin', 'The Snow Queen'], 0, ['Andersen', 'Andersen']]
  ] },
  { id: 'n-nintendo', type: 'tf', q: ['Ist eine Spielereihe von Nintendo?', 'Is a Nintendo game franchise?'], o: [
    ['Super Mario', 1], ['The Legend of Zelda', 1], ['Pokémon', 1], ['Donkey Kong', 1], ['Kirby', 1], ['Metroid', 1],
    ['Sonic', 0, 'Sega'], ['Halo', 0, 'Microsoft'], ['Crash Bandicoot', 0], ['Minecraft', 0, 'Mojang/Microsoft'], ['Tetris', 0]
  ] },
  { id: 'n-board-games', type: 'tf', q: ['Ist ein Brettspiel?', 'Is a board game?'], o: [
    ['Monopoly', 1], [['Schach', 'Chess'], 1], [['Die Siedler von Catan', 'Catan'], 1], [['Mensch ärgere Dich nicht', 'Ludo (Mensch ärgere Dich nicht)'], 1], ['Scrabble', 1], ['Go', 1],
    ['Poker', 0, ['Kartenspiel', 'Card game']], ['Uno', 0, ['Kartenspiel', 'Card game']], ['Tetris', 0], ['Mikado', 0], ['Jenga', 0]
  ] },
  { id: 'n-rum-cocktails', type: 'tf', q: ['Enthält der Cocktail klassischerweise Rum?', 'Does the cocktail classically contain rum?'], o: [
    ['Mojito', 1], ['Piña Colada', 1], ['Daiquiri', 1], ['Cuba Libre', 1], ['Mai Tai', 1],
    ['Caipirinha', 0, ['Cachaça', 'Cachaça']], ['Margarita', 0, ['Tequila', 'Tequila']], ['Martini', 0, ['Gin', 'Gin']], ['Cosmopolitan', 0, ['Wodka', 'Vodka']], ['Negroni', 0, ['Gin', 'Gin']], ['Moscow Mule', 0, ['Wodka', 'Vodka']]
  ] },
  { id: 'n-pasta', type: 'tf', q: ['Ist eine Nudelsorte?', 'Is a type of pasta?'], o: [
    ['Farfalle', 1], ['Penne', 1], ['Rigatoni', 1], ['Tagliatelle', 1], ['Orecchiette', 1], ['Fusilli', 1],
    ['Ciabatta', 0, ['Brot', 'Bread']], ['Risotto', 0], ['Bruschetta', 0], ['Polenta', 0], ['Panna cotta', 0]
  ] },
  { id: 'n-dairy', type: 'tf', q: ['Wird aus Milch hergestellt?', 'Is it made from milk?'], o: [
    ['Butter', 1], ['Joghurt', 1], [['Quark', 'Quark'], 1], [['Sahne', 'Cream'], 1], [['Käse', 'Cheese'], 1], ['Kefir', 1],
    ['Margarine', 0], ['Mayonnaise', 0, ['Ei und Öl', 'Egg and oil']], ['Tofu', 0, ['Soja', 'Soy']], ['Hummus', 0], [['Hafermilch', 'Oat milk'], 0]
  ] },
  { id: 'n-caffeine', type: 'tf', q: ['Enthält Koffein?', 'Contains caffeine?'], o: [
    [['Kaffee', 'Coffee'], 1], [['Schwarzer Tee', 'Black tea'], 1], ['Cola', 1], ['Mate', 1], [['Grüner Tee', 'Green tea'], 1], [['Energydrink', 'Energy drink'], 1],
    [['Kamillentee', 'Chamomile tea'], 0], [['Rooibostee', 'Rooibos tea'], 0], [['Orangensaft', 'Orange juice'], 0], [['Pfefferminztee', 'Peppermint tea'], 0], [['Apfelschorle', 'Apple spritzer'], 0]
  ] },
  { id: 'n-underground', type: 'tf', q: ['Wächst der essbare Teil unter der Erde?', 'Does the edible part grow underground?'], o: [
    [['Kartoffel', 'Potato'], 1], [['Karotte', 'Carrot'], 1], [['Ingwer', 'Ginger'], 1], [['Erdnuss', 'Peanut'], 1], [['Radieschen', 'Radish'], 1], [['Rote Bete', 'Beetroot'], 1],
    [['Tomate', 'Tomato'], 0], [['Gurke', 'Cucumber'], 0], ['Zucchini', 0], [['Brokkoli', 'Broccoli'], 0], ['Paprika', 0]
  ] },
  { id: 'n-operating-systems', type: 'tf', q: ['Ist ein Betriebssystem?', 'Is an operating system?'], o: [
    ['Windows', 1], ['macOS', 1], ['Linux', 1], ['Android', 1], ['iOS', 1], ['Ubuntu', 1],
    ['Firefox', 0, ['Browser', 'Browser']], ['Excel', 0], ['Java', 0], ['Photoshop', 0], ['Spotify', 0]
  ] },
  { id: 'n-geneva', type: 'tf', q: ['Hat seinen Hauptsitz in Genf bzw. im Kanton Genf?', 'Is headquartered in Geneva (city or canton)?'], o: [
    [['Weltgesundheitsorganisation (WHO)', 'World Health Organization (WHO)'], 1], [['Internationales Komitee vom Roten Kreuz', 'International Committee of the Red Cross'], 1],
    [['Welthandelsorganisation (WTO)', 'World Trade Organization (WTO)'], 1], [['UN-Flüchtlingshilfswerk (UNHCR)', 'UN Refugee Agency (UNHCR)'], 1], ['CERN', 1], [['Weltorganisation für geistiges Eigentum (WIPO)', 'World Intellectual Property Organization (WIPO)'], 1],
    ['NATO', 0, ['Brüssel', 'Brussels']], ['UNESCO', 0, 'Paris'], [['Internationales Olympisches Komitee', 'International Olympic Committee'], 0, 'Lausanne'], ['FIFA', 0, ['Zürich', 'Zurich']], [['Europäische Zentralbank', 'European Central Bank'], 0, ['Frankfurt am Main', 'Frankfurt']]
  ] },
  { id: 'n-nato', type: 'tf', q: ['Ist Mitglied der NATO?', 'Is a member of NATO?'], o: [
    [['Türkei', 'Turkey'], 1], [['Norwegen', 'Norway'], 1], [['Kanada', 'Canada'], 1], [['Finnland', 'Finland'], 1, ['Seit 2023', 'Since 2023']], [['Schweden', 'Sweden'], 1, ['Seit 2024', 'Since 2024']], [['Polen', 'Poland'], 1],
    [['Österreich', 'Austria'], 0], [['Schweiz', 'Switzerland'], 0], [['Irland', 'Ireland'], 0], ['Ukraine', 0], [['Serbien', 'Serbia'], 0]
  ] },
  { id: 'n-more-people-than-de', type: 'tf', q: ['Hat mehr Einwohner als Deutschland (ca. 83 Mio.)?', 'Has more inhabitants than Germany (about 83 million)?'], o: [
    ['Nigeria', 1], ['Pakistan', 1], [['Mexiko', 'Mexico'], 1], ['Japan', 1], [['Bangladesch', 'Bangladesh'], 1], [['Ägypten', 'Egypt'], 1],
    [['Frankreich', 'France'], 0], [['Vereinigtes Königreich', 'United Kingdom'], 0], [['Kanada', 'Canada'], 0], [['Südkorea', 'South Korea'], 0], [['Argentinien', 'Argentina'], 0]
  ] },
  { id: 'n-california', type: 'tf', q: ['Liegt in Kalifornien?', 'Is in California?'], o: [
    ['Los Angeles', 1], ['San Diego', 1], ['San Francisco', 1], ['Sacramento', 1], ['San José', 1], ['Fresno', 1],
    ['Las Vegas', 0, 'Nevada'], ['Seattle', 0, 'Washington'], ['Phoenix', 0, 'Arizona'], ['Portland', 0, 'Oregon'], ['Denver', 0, 'Colorado']
  ] },
  { id: 'n-canada-cities', type: 'tf', q: ['Liegt in Kanada?', 'Is in Canada?'], o: [
    ['Toronto', 1], ['Montreal', 1], ['Vancouver', 1], ['Calgary', 1], ['Ottawa', 1], [['Québec (Stadt)', 'Quebec City'], 1],
    ['Seattle', 0], ['Detroit', 0], ['Anchorage', 0, ['Alaska (USA)', 'Alaska (USA)']], ['Minneapolis', 0], ['Boston', 0]
  ] },
  { id: 'n-australia-cities', type: 'tf', q: ['Liegt in Australien?', 'Is in Australia?'], o: [
    ['Melbourne', 1], ['Brisbane', 1], ['Perth', 1], ['Adelaide', 1], ['Darwin', 1], ['Hobart', 1],
    ['Auckland', 0, ['Neuseeland', 'New Zealand']], ['Wellington', 0, ['Neuseeland', 'New Zealand']], ['Christchurch', 0, ['Neuseeland', 'New Zealand']], ['Jakarta', 0], ['Suva', 0, ['Fidschi', 'Fiji']]
  ] },
  { id: 'n-berlin-districts', type: 'tf', q: ['Ist ein Stadtteil von Berlin?', 'Is a district of Berlin?'], o: [
    ['Kreuzberg', 1], ['Prenzlauer Berg', 1], ['Spandau', 1], ['Charlottenburg', 1], ['Neukölln', 1], ['Wedding', 1],
    ['Schwabing', 0, ['München', 'Munich']], ['St. Pauli', 0, 'Hamburg'], ['Ehrenfeld', 0, ['Köln', 'Cologne']], ['Altona', 0, 'Hamburg'], ['Bogenhausen', 0, ['München', 'Munich']]
  ] },
  { id: 'n-in-paris', type: 'tf', q: ['Steht in Paris?', 'Is it in Paris?'], o: [
    ['Sacré-Cœur', 1], ['Arc de Triomphe', 1], ['Notre-Dame', 1], ['Moulin Rouge', 1], ['Centre Pompidou', 1], ['Musée d’Orsay', 1],
    [['Trevi-Brunnen', 'Trevi Fountain'], 0, ['Rom', 'Rome']], ['Manneken Pis', 0, ['Brüssel', 'Brussels']], ['Tower Bridge', 0, ['London', 'London']], [['Rialtobrücke', 'Rialto Bridge'], 0, ['Venedig', 'Venice']], [['Prado-Museum', 'Prado Museum'], 0, 'Madrid']
  ] },
  { id: 'n-in-rome', type: 'tf', q: ['Steht in Rom?', 'Is it in Rome?'], o: [
    ['Pantheon', 1], [['Trevi-Brunnen', 'Trevi Fountain'], 1], [['Engelsburg', 'Castel Sant’Angelo'], 1], [['Spanische Treppe', 'Spanish Steps'], 1], [['Forum Romanum', 'Roman Forum'], 1], ['Circus Maximus', 1],
    [['Rialtobrücke', 'Rialto Bridge'], 0, ['Venedig', 'Venice']], ['Ponte Vecchio', 0, ['Florenz', 'Florence']], [['Schiefer Turm', 'Leaning Tower'], 0, 'Pisa'], [['Mailänder Dom', 'Milan Cathedral'], 0, ['Mailand', 'Milan']], [['Markusdom', 'St Mark’s Basilica'], 0, ['Venedig', 'Venice']]
  ] },
  { id: 'n-in-london', type: 'tf', q: ['Steht in London?', 'Is it in London?'], o: [
    ['Tower Bridge', 1], ['Buckingham Palace', 1], ['London Eye', 1], ['Trafalgar Square', 1], [['St Paul’s Cathedral', 'St Paul’s Cathedral'], 1], ['Piccadilly Circus', 1],
    ['Stonehenge', 0, ['Wiltshire', 'Wiltshire']], [['Edinburgh Castle', 'Edinburgh Castle'], 0, ['Schottland', 'Scotland']], [['Windsor Castle', 'Windsor Castle'], 0, ['Windsor', 'Windsor']],
    [['Kreidefelsen von Dover', 'White Cliffs of Dover'], 0], [['Anne-Frank-Haus', 'Anne Frank House'], 0, ['Amsterdam', 'Amsterdam']]
  ] },
  { id: 'n-de-national-parks', type: 'tf', q: ['Ist ein Nationalpark in Deutschland?', 'Is a national park in Germany?'], o: [
    [['Bayerischer Wald', 'Bavarian Forest'], 1], ['Berchtesgaden', 1], [['Sächsische Schweiz', 'Saxon Switzerland'], 1], [['Schleswig-Holsteinisches Wattenmeer', 'Schleswig-Holstein Wadden Sea'], 1], ['Harz', 1], ['Eifel', 1],
    ['Yellowstone', 0], [['Hohe Tauern', 'Hohe Tauern'], 0, ['Österreich', 'Austria']], [['Lüneburger Heide', 'Lüneburg Heath'], 0, ['Naturpark', 'Nature park']], ['Spreewald', 0, ['Biosphärenreservat', 'Biosphere reserve']], [['Plitvicer Seen', 'Plitvice Lakes'], 0, ['Kroatien', 'Croatia']]
  ] },
  { id: 'n-swiss-companies', type: 'tf', q: ['Ist ein Schweizer Unternehmen?', 'Is a Swiss company?'], o: [
    ['Nestlé', 1], ['Rolex', 1], ['Lindt & Sprüngli', 1], ['Swatch', 1], ['Novartis', 1], ['Roche', 1],
    ['Nokia', 0, ['Finnland', 'Finland']], ['Bosch', 0, ['Deutschland', 'Germany']], ['Philips', 0, ['Niederlande', 'Netherlands']], ['Ericsson', 0, ['Schweden', 'Sweden']], ['Danone', 0, ['Frankreich', 'France']]
  ] },
  { id: 'n-airlines', type: 'tf', q: ['Ist eine Fluggesellschaft?', 'Is an airline?'], o: [
    ['Lufthansa', 1], ['Ryanair', 1], ['Emirates', 1], ['KLM', 1], ['Qantas', 1], ['easyJet', 1],
    ['Airbus', 0, ['Flugzeughersteller', 'Aircraft maker']], ['Boeing', 0, ['Flugzeughersteller', 'Aircraft maker']], ['Embraer', 0, ['Flugzeughersteller', 'Aircraft maker']], ['Bombardier', 0], ['Cessna', 0, ['Flugzeughersteller', 'Aircraft maker']]
  ] },
  { id: 'n-alps', type: 'tf', q: ['Ist ein Berg in den Alpen?', 'Is a mountain in the Alps?'], o: [
    ['Matterhorn', 1], ['Eiger', 1], ['Zugspitze', 1], ['Großglockner', 1], ['Mont Blanc', 1], ['Watzmann', 1],
    ['Brocken', 0, ['Harz', 'Harz']], ['Feldberg', 0, ['Schwarzwald', 'Black Forest']], ['Ben Nevis', 0, ['Schottland', 'Scotland']], [['Ätna', 'Etna'], 0, ['Sizilien', 'Sicily']], [['Olymp', 'Mount Olympus'], 0, ['Griechenland', 'Greece']]
  ] },
  { id: 'n-de-holidays', type: 'tf', q: ['Ist ein gesetzlicher Feiertag in ganz Deutschland?', 'Is a public holiday throughout Germany?'], o: [
    [['Neujahr', 'New Year’s Day'], 1], [['Karfreitag', 'Good Friday'], 1], [['Tag der Arbeit (1. Mai)', 'Labour Day (1 May)'], 1], [['Christi Himmelfahrt', 'Ascension Day'], 1], [['Pfingstmontag', 'Whit Monday'], 1], [['Tag der Deutschen Einheit', 'German Unity Day'], 1],
    [['Heiligabend', 'Christmas Eve'], 0], [['Silvester', 'New Year’s Eve'], 0], [['Fronleichnam', 'Corpus Christi'], 0, ['Nur in einigen Bundesländern', 'Only in some states']], [['Allerheiligen', 'All Saints’ Day'], 0, ['Nur in einigen Bundesländern', 'Only in some states']], [['Rosenmontag', 'Rose Monday'], 0]
  ] },
  { id: 'n-city-states', type: 'tf', q: ['Ist ein Stadtstaat (Staat bzw. Bundesland, das im Kern aus einer Stadt besteht)?', 'Is a city-state (a state or German Land that is essentially one city)?'], o: [
    [['Singapur', 'Singapore'], 1], ['Monaco', 1], [['Vatikanstadt', 'Vatican City'], 1], ['Hamburg', 1], ['Bremen', 1], ['Berlin', 1],
    [['Luxemburg', 'Luxembourg'], 0], ['Liechtenstein', 0], ['Andorra', 0], ['San Marino', 0], ['Malta', 0]
  ] },
  { id: 'n-potato-dishes', type: 'tf', q: ['Wird aus Kartoffeln gemacht?', 'Is it made from potatoes?'], o: [
    ['Rösti', 1], [['Pommes frites', 'French fries'], 1], [['Reibekuchen', 'Potato pancakes'], 1], [['Kroketten', 'Croquettes'], 1], [['Bratkartoffeln', 'Fried potatoes'], 1], [['Kartoffelpüree', 'Mashed potatoes'], 1],
    [['Spätzle', 'Spätzle'], 0, ['Mehl und Ei', 'Flour and egg']], ['Couscous', 0], ['Polenta', 0, ['Mais', 'Corn']], ['Risotto', 0, ['Reis', 'Rice']], ['Bulgur', 0, ['Weizen', 'Wheat']]
  ] },
  { id: 'n-zodiac-signs', type: 'tf', q: ['Ist ein Sternzeichen des westlichen Tierkreises?', 'Is a sign of the Western zodiac?'], o: [
    [['Widder', 'Aries'], 1], [['Krebs', 'Cancer'], 1], [['Waage', 'Libra'], 1], [['Schütze', 'Sagittarius'], 1], [['Steinbock', 'Capricorn'], 1], [['Jungfrau', 'Virgo'], 1],
    [['Drache', 'Dragon'], 0, ['Chinesischer Tierkreis', 'Chinese zodiac']], [['Ratte', 'Rat'], 0, ['Chinesischer Tierkreis', 'Chinese zodiac']], [['Affe', 'Monkey'], 0, ['Chinesischer Tierkreis', 'Chinese zodiac']], ['Orion', 0, ['Sternbild', 'Constellation']], [['Kassiopeia', 'Cassiopeia'], 0, ['Sternbild', 'Constellation']]
  ] },
  { id: 'n-caribbean', type: 'tf', q: ['Liegt in der Karibik?', 'Is in the Caribbean?'], o: [
    [['Kuba', 'Cuba'], 1], [['Jamaika', 'Jamaica'], 1], ['Barbados', 1], ['Haiti', 1], [['Trinidad und Tobago', 'Trinidad and Tobago'], 1], [['Dominikanische Republik', 'Dominican Republic'], 1],
    ['Hawaii', 0], [['Malediven', 'Maldives'], 0], [['Seychellen', 'Seychelles'], 0], [['Fidschi', 'Fiji'], 0], ['Bermuda', 0, ['Im offenen Atlantik', 'In the open Atlantic']]
  ] },
  { id: 'n-central-america', type: 'tf', q: ['Ist ein Land in Mittelamerika?', 'Is a country in Central America?'], o: [
    ['Panama', 1], ['Costa Rica', 1], ['Honduras', 1], ['Guatemala', 1], ['Nicaragua', 1], ['El Salvador', 1],
    [['Kolumbien', 'Colombia'], 0], ['Ecuador', 0], ['Venezuela', 0], ['Paraguay', 0], [['Kuba', 'Cuba'], 0, ['Karibik', 'Caribbean']]
  ] },
  { id: 'n-one-neighbour', type: 'tf', q: ['Grenzt (an Land) an genau ein einziges anderes Land?', 'Shares a land border with exactly one other country?'], o: [
    ['Portugal', 1, ['Spanien', 'Spain']], [['Dänemark', 'Denmark'], 1, ['Deutschland', 'Germany']], [['Kanada', 'Canada'], 1, 'USA'], [['Irland', 'Ireland'], 1, ['Vereinigtes Königreich', 'United Kingdom']],
    ['Lesotho', 1, ['Südafrika', 'South Africa']], ['Haiti', 1, ['Dominikanische Republik', 'Dominican Republic']],
    [['Spanien', 'Spain'], 0], [['Schweden', 'Sweden'], 0, ['Norwegen und Finnland', 'Norway and Finland']], [['Norwegen', 'Norway'], 0], [['Mexiko', 'Mexico'], 0], [['Belgien', 'Belgium'], 0]
  ] },
  { id: 'n-tennis-terms', type: 'tf', q: ['Ist ein Begriff aus dem Tennis?', 'Is a tennis term?'], o: [
    [['Ass', 'Ace'], 1], ['Tiebreak', 1], [['Doppelfehler', 'Double fault'], 1], ['Break', 1], [['Einstand', 'Deuce'], 1], ['Lob', 1],
    [['Abseits', 'Offside'], 0], [['Elfmeter', 'Penalty kick'], 0], ['Bully', 0], ['Strike', 0], [['Eckball', 'Corner kick'], 0]
  ] },
  { id: 'n-pokemon', type: 'tf', q: ['Ist ein Pokémon?', 'Is a Pokémon?'], o: [
    ['Pikachu', 1], [['Glurak', 'Charizard'], 1], [['Bisasam', 'Bulbasaur'], 1], [['Mewtu', 'Mewtwo'], 1], [['Relaxo', 'Snorlax'], 1], [['Evoli', 'Eevee'], 1],
    ['Totoro', 0], [['Agumon', 'Agumon'], 0, ['Digimon', 'Digimon']], ['Yoshi', 0, ['Super Mario', 'Super Mario']], ['Kirby', 0], ['Sonic', 0]
  ] },
  { id: 'n-vienna-districts', type: 'tf', q: ['Ist ein Bezirk von Wien?', 'Is a district of Vienna?'], o: [
    ['Favoriten', 1], [['Döbling', 'Döbling'], 1], ['Leopoldstadt', 1], ['Ottakring', 1], ['Simmering', 1], ['Hietzing', 1],
    ['Schwabing', 0, ['München', 'Munich']], ['Kreuzberg', 0, 'Berlin'], ['Altona', 0, 'Hamburg'], ['Ehrenfeld', 0, ['Köln', 'Cologne']], ['Bogenhausen', 0, ['München', 'Munich']]
  ] }
);

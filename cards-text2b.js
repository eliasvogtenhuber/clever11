/* Clever11 – extra deck: free-answer cards, part 2 (format as in cards.js) */
window.CARDS.push(
  { id: 'n-german-sport-legends', type: 'text', q: ['Welche Sportlegende ist gemeint?', 'Which sporting legend is meant?'], o: [
    [['Gewann 1988 den „Golden Slam“ im Tennis', 'Won tennis’s “Golden Slam” in 1988'], ['Steffi Graf', 'Graf']], [['Jüngster Wimbledonsieger (1985, mit 17)', 'Youngest Wimbledon men’s champion (1985, aged 17)'], ['Boris Becker', 'Becker']],
    [['Rekordtorschütze bei Fußball-Weltmeisterschaften (16 Tore)', 'All-time top scorer at World Cups (16 goals)'], ['Miroslav Klose', 'Klose']], [['Kapitän der Weltmeister von 1990', 'Captain of the 1990 world champions'], ['Lothar Matthäus', 'Matthäus']],
    [['Bundestrainer beim WM-Titel 2014', 'Germany coach for the 2014 World Cup win'], ['Joachim Löw', 'Löw', 'Jogi Löw']], [['Schoss das Siegtor im WM-Finale 2014', 'Scored the winner in the 2014 World Cup final'], ['Mario Götze', 'Götze']],
    [['NBA-Champion 2011 mit den Dallas Mavericks', '2011 NBA champion with the Dallas Mavericks'], ['Dirk Nowitzki', 'Nowitzki']], [['Gewann 2002 alle vier Springen der Vierschanzentournee', 'Won all four Four Hills events in 2002'], ['Sven Hannawald', 'Hannawald']],
    [['Formel-1-Weltmeister 2010 bis 2013', 'Formula 1 champion 2010 to 2013'], ['Sebastian Vettel', 'Vettel']], [['Boxer, der 1936 Joe Louis besiegte', 'Boxer who beat Joe Louis in 1936'], ['Max Schmeling', 'Schmeling']],
    [['Schwimmer mit dem Spitznamen „Albatros“', 'Swimmer nicknamed “the Albatross”'], ['Michael Groß', 'Michael Gross', 'Groß', 'Gross']]
  ] },
  { id: 'n-historical-figures', type: 'text', q: ['Wer ist gemeint?', 'Who is meant?'], o: [
    [['Sklave und Gladiator, der einen Aufstand gegen Rom anführte', 'Slave and gladiator who led a revolt against Rome'], ['Spartacus', 'Spartakus']], [['Überquerte mit Elefanten die Alpen', 'Crossed the Alps with elephants'], ['Hannibal']],
    [['Die „Jungfrau von Orléans“', 'The “Maid of Orléans”'], [['Jeanne d’Arc', 'Joan of Arc'], 'Johanna von Orléans', 'Jeanne d Arc']], [['Gründer des Mongolischen Reichs', 'Founder of the Mongol Empire'], [['Dschingis Khan', 'Genghis Khan'], 'Temüdschin', 'Chinggis Khan']],
    [['Schlug 1517 seine 95 Thesen an', 'Posted the 95 Theses in 1517'], ['Martin Luther', 'Luther']], [['„Die Dame mit der Lampe“, Krankenschwester im Krimkrieg', '“The Lady with the Lamp”, nurse in the Crimean War'], ['Florence Nightingale', 'Nightingale']],
    [['Thronfolger, 1914 in Sarajevo ermordet', 'Heir to the throne, assassinated in Sarajevo in 1914'], ['Franz Ferdinand', 'Erzherzog Franz Ferdinand', 'Archduke Franz Ferdinand']],
    [['Führte Indien gewaltlos in die Unabhängigkeit', 'Led India to independence through non-violence'], ['Mahatma Gandhi', 'Gandhi', 'Mohandas Gandhi']], [['Kaiserin von Österreich, Ehefrau von Franz Joseph I.', 'Empress of Austria, wife of Franz Joseph I'], ['Elisabeth', 'Kaiserin Elisabeth', 'Empress Elisabeth', 'Sisi', 'Sissi', 'Elisabeth von Österreich']],
    [['Letzter Zar Russlands', 'Last Tsar of Russia'], [['Nikolaus II.', 'Nicholas II'], 'Nikolaus II', 'Nikolaus', 'Nicholas', 'Nikolai II']], [['Erreichte 1498 als Erster auf dem Seeweg Indien', 'First to reach India by sea, in 1498'], ['Vasco da Gama', 'da Gama']]
  ] },
  { id: 'n-sports-equipment', type: 'text', q: ['Zu welcher Sportart gehört das?', 'Which sport does this belong to?'], o: [
    ['Puck', [['Eishockey', 'Ice hockey'], 'Hockey']], [['Shuttle mit Federkranz', 'Shuttlecock'], ['Badminton', 'Federball']], [['Florett', 'Foil'], [['Fechten', 'Fencing']]], [['Langer, biegsamer Stab', 'Long flexible pole'], [['Stabhochsprung', 'Pole vault'], 'Leichtathletik', 'Athletics']],
    ['Queue', [['Billard', 'Billiards'], 'Snooker', 'Pool', 'Poolbillard']], [['Stein und Besen', 'Stone and broom'], ['Curling']], [['Schwebebalken', 'Balance beam'], [['Turnen', 'Gymnastics'], 'Kunstturnen', 'Geräteturnen']],
    [['Stechpaddel', 'Single-blade paddle'], [['Kanu', 'Canoeing'], 'Kanusport', 'Kajak', 'Kayaking', 'Paddeln', 'Stand-up-Paddling']], [['Pfeil und Bogen', 'Bow and arrow'], [['Bogenschießen', 'Archery']]],
    [['Diskus', 'Discus'], [['Diskuswurf', 'Discus throw'], 'Leichtathletik', 'Athletics']], [['Zehn Pins', 'Ten pins'], ['Bowling', 'Kegeln']]
  ] },
  { id: 'n-stadiums', type: 'text', q: ['Welcher Fußballverein spielt hier?', 'Which football club plays here?'], o: [
    ['Signal Iduna Park', ['Borussia Dortmund', 'Dortmund', 'BVB']], ['Allianz Arena', [['FC Bayern München', 'Bayern Munich'], 'Bayern', 'FC Bayern', 'Bayern München']], ['Camp Nou', ['FC Barcelona', 'Barcelona', 'Barça', 'Barca']],
    ['Santiago Bernabéu', ['Real Madrid', 'Real']], ['Anfield', [['FC Liverpool', 'Liverpool FC'], 'Liverpool']], ['Old Trafford', ['Manchester United', 'Man United', 'ManU', 'Man Utd']],
    ['San Siro', [['AC Mailand / Inter Mailand', 'AC Milan / Inter Milan'], 'AC Mailand', 'AC Milan', 'Inter Mailand', 'Inter Milan', 'Inter', 'Milan']], ['Veltins-Arena', ['FC Schalke 04', 'Schalke 04', 'Schalke']],
    ['Volksparkstadion', ['Hamburger SV', 'HSV', 'Hamburg']], ['Emirates Stadium', [['FC Arsenal', 'Arsenal'], 'Arsenal London']], ['Parc des Princes', ['Paris Saint-Germain', 'PSG', 'Paris SG']]
  ] },
  { id: 'n-olympic-cities', type: 'text', q: ['Wo fanden diese Olympischen Spiele statt?', 'Where were these Olympic Games held?'], o: [
    [['Sommerspiele 1956', '1956 Summer Games'], ['Melbourne']], [['Sommerspiele 1960', '1960 Summer Games'], [['Rom', 'Rome'], 'Roma']], [['Sommerspiele 1964', '1964 Summer Games'], [['Tokio', 'Tokyo']]],
    [['Sommerspiele 1984', '1984 Summer Games'], ['Los Angeles', 'LA']], [['Sommerspiele 2004', '2004 Summer Games'], [['Athen', 'Athens']]], [['Sommerspiele 2012', '2012 Summer Games'], ['London']],
    [['Sommerspiele 2024', '2024 Summer Games'], ['Paris']], [['Winterspiele 1994', '1994 Winter Games'], ['Lillehammer']], [['Winterspiele 2006', '2006 Winter Games'], [['Turin', 'Turin'], 'Torino']],
    [['Winterspiele 2010', '2010 Winter Games'], ['Vancouver']], [['Winterspiele 2014', '2014 Winter Games'], [['Sotschi', 'Sochi']]]
  ] },
  { id: 'n-car-countries', type: 'text', q: ['Aus welchem Land stammt die Automarke?', 'Which country does the car brand come from?'], o: [
    ['Volvo', [['Schweden', 'Sweden']]], ['Škoda', [['Tschechien', 'Czechia'], 'Tschechische Republik', 'Czech Republic']], ['Seat', [['Spanien', 'Spain']]], ['Fiat', [['Italien', 'Italy']]],
    ['Renault', [['Frankreich', 'France']]], ['Toyota', ['Japan']], ['Hyundai', [['Südkorea', 'South Korea'], 'Korea']], ['Tata', [['Indien', 'India']]], ['Dacia', [['Rumänien', 'Romania']]],
    ['Rolls-Royce', [['Vereinigtes Königreich', 'United Kingdom'], 'Großbritannien', 'Great Britain', 'England', 'UK']], ['Tesla', ['USA', 'Vereinigte Staaten', 'United States', 'Vereinigte Staaten von Amerika', 'United States of America', 'Amerika']]
  ] },
  { id: 'n-brand-countries', type: 'text', q: ['Aus welchem Land stammt die Marke?', 'Which country does the brand come from?'], o: [
    ['Samsung', [['Südkorea', 'South Korea'], 'Korea']], ['Zara', [['Spanien', 'Spain']]], ['H&M', [['Schweden', 'Sweden']]], ['Rolex', [['Schweiz', 'Switzerland']]], ['Heineken', [['Niederlande', 'Netherlands'], 'Holland']],
    ['Red Bull', [['Österreich', 'Austria']]], ['Lacoste', [['Frankreich', 'France']]], [['Ferrero (Nutella)', 'Ferrero (Nutella)'], [['Italien', 'Italy']]], ['Huawei', ['China']], ['Pandora', [['Dänemark', 'Denmark']]],
    ['Nivea', [['Deutschland', 'Germany']]]
  ] },
  { id: 'n-loanwords', type: 'text', q: ['Aus welcher Sprache stammt das Wort ursprünglich?', 'Which language does the word originally come from?'], o: [
    ['Algebra', [['Arabisch', 'Arabic']]], ['Tsunami', [['Japanisch', 'Japanese']]], [['Iglu', 'Igloo'], ['Inuktitut', 'Inuit', 'Inuitsprache', 'Eskimo']], [['Joghurt', 'Yogurt'], [['Türkisch', 'Turkish']]],
    [['Roboter', 'Robot'], [['Tschechisch', 'Czech']]], ['Sauna', [['Finnisch', 'Finnish']]], ['Ski', [['Norwegisch', 'Norwegian'], 'Altnordisch', 'Old Norse']], ['Safari', ['Swahili', 'Suaheli', 'Kiswahili']],
    ['Paprika', [['Ungarisch', 'Hungarian']]], ['Siesta', [['Spanisch', 'Spanish']]], ['Kindergarten', [['Deutsch', 'German']]]
  ] },
  { id: 'n-element-symbols-2', type: 'text', q: ['Welches chemische Element hat dieses Symbol?', 'Which chemical element has this symbol?'], o: [
    ['Zn', [['Zink', 'Zinc']]], ['Sn', [['Zinn', 'Tin']]], ['Ni', ['Nickel']], ['Pt', [['Platin', 'Platinum']]], ['U', [['Uran', 'Uranium']]], ['Mg', ['Magnesium']], ['Ca', [['Calcium', 'Calcium'], 'Kalzium']],
    ['Cl', [['Chlor', 'Chlorine']]], ['S', [['Schwefel', 'Sulfur'], 'Sulphur']], ['N', [['Stickstoff', 'Nitrogen']]], ['He', ['Helium']]
  ] },
  { id: 'n-animal-logos', type: 'text', q: ['Welches Tier ist im Logo bzw. Wappen?', 'Which animal is in the logo or coat of arms?'], o: [
    [['Wappen von Berlin', 'Coat of arms of Berlin'], [['Bär', 'Bear']]], [['Flagge von Wales', 'Flag of Wales'], [['Drache', 'Dragon']]], [['Nationaltier Schottlands', 'National animal of Scotland'], [['Einhorn', 'Unicorn']]],
    [['Linux-Maskottchen „Tux“', 'Linux mascot “Tux”'], [['Pinguin', 'Penguin']]], [['Twitter (bis 2023)', 'Twitter (until 2023)'], [['Vogel', 'Bird'], 'Blauer Vogel', 'Bluebird']], ['Lacoste', [['Krokodil', 'Crocodile'], 'Alligator']],
    ['Ferrari', [['Pferd', 'Horse'], 'Springendes Pferd', 'Prancing horse']], ['Lamborghini', [['Stier', 'Bull']]], ['Peugeot', [['Löwe', 'Lion']]], ['WWF', [['Panda', 'Panda'], 'Großer Panda', 'Giant panda']],
    ['Bacardi', [['Fledermaus', 'Bat']]]
  ] },
  { id: 'n-animal-riddles', type: 'text', q: ['Welches Tier ist gemeint?', 'Which animal is meant?'], o: [
    [['Größte Echse der Welt', 'The world’s largest lizard'], [['Komodowaran', 'Komodo dragon'], 'Waran']], [['Einziger Vogel, der rückwärts fliegen kann', 'The only bird that can fly backwards'], [['Kolibri', 'Hummingbird']]],
    [['Mexikanischer Schwanzlurch, der sein Leben lang Larve bleibt', 'Mexican salamander that stays a larva all its life'], ['Axolotl']], [['Schnellstes Tier im Sturzflug', 'Fastest animal in a dive'], [['Wanderfalke', 'Peregrine falcon'], 'Falke', 'Falcon']],
    [['Lebt in Seeanemonen („Nemo“)', 'Lives in sea anemones (“Nemo”)'], [['Clownfisch', 'Clownfish'], 'Anemonenfisch', 'Anemonefish']], [['Vogel mit dem längsten Zug (Arktis–Antarktis)', 'Bird with the longest migration (Arctic–Antarctic)'], [['Küstenseeschwalbe', 'Arctic tern']]],
    [['Wüstenschiff mit einem Höcker', 'Ship of the desert with one hump'], [['Dromedar', 'Dromedary'], 'Kamel', 'Camel']], [['Hat unter dem weißen Fell schwarze Haut', 'Has black skin under its white fur'], [['Eisbär', 'Polar bear']]],
    [['Kann den Kopf um rund 270° drehen', 'Can turn its head about 270°'], [['Eule', 'Owl']]], [['So langsam, dass Algen im Fell wachsen', 'So slow that algae grow in its fur'], [['Faultier', 'Sloth']]],
    [['Hier werden die Männchen schwanger', 'Here the males get pregnant'], [['Seepferdchen', 'Seahorse']]]
  ] },
  { id: 'n-plants', type: 'text', q: ['Welche Pflanze ist gemeint?', 'Which plant is meant?'], o: [
    [['Aus ihren Samen macht man Schokolade', 'Its seeds are made into chocolate'], [['Kakaobaum', 'Cacao tree'], 'Kakao', 'Cacao', 'Cocoa']], [['Aus ihren Fasern macht man Jeansstoff', 'Its fibres are made into denim'], [['Baumwolle', 'Cotton']]],
    [['Aus ihr gewinnt man in Europa Zucker', 'Europe gets sugar from it'], [['Zuckerrübe', 'Sugar beet']]], [['Aus ihren Früchten wird Wein', 'Its fruit becomes wine'], [['Weinrebe', 'Grapevine'], 'Rebe', 'Traube', 'Vine', 'Weinstock']],
    [['Aus ihrem Milchsaft macht man Naturkautschuk', 'Its sap becomes natural rubber'], [['Kautschukbaum', 'Rubber tree'], 'Gummibaum', 'Hevea']], [['Daraus wird Tequila gebrannt', 'Tequila is distilled from it'], ['Agave', 'Blaue Agave', 'Blue agave']],
    [['Aus ihren Blüten gewinnt man Safran', 'Saffron comes from its flowers'], [['Safran-Krokus', 'Saffron crocus'], 'Krokus', 'Crocus']], [['Größter Baum der Welt (Volumen)', 'Largest tree in the world (by volume)'], [['Riesenmammutbaum', 'Giant sequoia'], 'Mammutbaum', 'Sequoia', 'General Sherman']],
    [['Aus ihrer Rinde macht man Korken', 'Its bark is made into corks'], [['Korkeiche', 'Cork oak']]], [['Würzt das Bier', 'Flavours beer'], [['Hopfen', 'Hops'], 'Hop']], [['Vanille stammt von dieser Pflanzenfamilie', 'Vanilla comes from this plant family'], [['Orchidee', 'Orchid'], 'Orchideen', 'Vanille-Orchidee']]
  ] },
  { id: 'n-main-ingredients', type: 'text', q: ['Was ist die Hauptzutat?', 'What is the main ingredient?'], o: [
    ['Hummus', [['Kichererbsen', 'Chickpeas'], 'Kichererbse', 'Chickpea']], ['Guacamole', ['Avocado', 'Avocados']], ['Tofu', [['Sojabohnen', 'Soybeans'], 'Soja', 'Soy', 'Sojamilch']],
    [['Pesto alla genovese', 'Pesto alla genovese'], [['Basilikum', 'Basil']]], [['Sauerkraut', 'Sauerkraut'], [['Weißkohl', 'White cabbage'], 'Kohl', 'Cabbage', 'Weißkraut']], ['Polenta', [['Maisgrieß', 'Cornmeal'], 'Mais', 'Corn', 'Maize']],
    [['Marzipan', 'Marzipan'], [['Mandeln', 'Almonds'], 'Mandel', 'Almond']], ['Tahini', [['Sesam', 'Sesame']]], [['Pommes frites', 'French fries'], [['Kartoffeln', 'Potatoes'], 'Kartoffel', 'Potato']],
    ['Ketchup', [['Tomaten', 'Tomatoes'], 'Tomate', 'Tomato']], ['Couscous', [['Hartweizengrieß', 'Durum wheat semolina'], 'Grieß', 'Weizen', 'Hartweizen', 'Semolina', 'Wheat']]
  ] },
  { id: 'n-drinks-origin', type: 'text', q: ['Aus welchem Land stammt das Getränk?', 'Which country does the drink come from?'], o: [
    ['Tequila', [['Mexiko', 'Mexico']]], ['Sake', ['Japan']], ['Ouzo', [['Griechenland', 'Greece']]], ['Grappa', [['Italien', 'Italy']]], ['Cachaça', [['Brasilien', 'Brazil']]], ['Raki', [['Türkei', 'Turkey'], 'Türkiye']],
    ['Sangria', [['Spanien', 'Spain']]], [['Champagner', 'Champagne'], [['Frankreich', 'France']]], ['Guinness', [['Irland', 'Ireland']]], ['Becherovka', [['Tschechien', 'Czechia'], 'Czech Republic', 'Tschechische Republik']],
    ['Jägermeister', [['Deutschland', 'Germany']]]
  ] },
  { id: 'n-island-cities', type: 'text', q: ['Auf welcher Insel liegt die Stadt?', 'Which island is the city on?'], o: [
    ['Honolulu', [['Oʻahu', 'Oahu'], 'Oahu', 'Hawaii']], ['Palma', ['Mallorca', 'Majorca']], [['Havanna', 'Havana'], [['Kuba', 'Cuba']]], [['Kopenhagen', 'Copenhagen'], [['Seeland', 'Zealand'], 'Sjælland', 'Amager']],
    [['Tokio', 'Tokyo'], ['Honshu', 'Honshū']], ['Denpasar', ['Bali']], ['Ajaccio', [['Korsika', 'Corsica']]], ['Palermo', [['Sizilien', 'Sicily']]], ['Heraklion', [['Kreta', 'Crete']]], ['Funchal', ['Madeira']],
    ['Las Palmas', ['Gran Canaria']]
  ] },
  { id: 'n-sights-countries', type: 'text', q: ['In welchem Land liegt das?', 'Which country is this in?'], o: [
    ['Stonehenge', [['England', 'England'], 'Vereinigtes Königreich', 'United Kingdom', 'Großbritannien', 'UK']], ['Mount Rushmore', ['USA', 'Vereinigte Staaten', 'United States', 'Vereinigte Staaten von Amerika', 'United States of America']],
    [['Tafelberg', 'Table Mountain'], [['Südafrika', 'South Africa']]], ['Uluru (Ayers Rock)', [['Australien', 'Australia']]], [['Iguazú-Wasserfälle', 'Iguazu Falls'], [['Argentinien / Brasilien', 'Argentina / Brazil'], 'Argentinien', 'Argentina', 'Brasilien', 'Brazil']],
    [['Halong-Bucht', 'Ha Long Bay'], ['Vietnam']], [['Blaue Moschee', 'Blue Mosque'], [['Türkei', 'Turkey'], 'Türkiye']], ['Geirangerfjord', [['Norwegen', 'Norway']]], [['Prager Burg', 'Prague Castle'], [['Tschechien', 'Czechia'], 'Czech Republic']],
    [['Schiefer Turm von Pisa', 'Leaning Tower of Pisa'], [['Italien', 'Italy']]], [['Kilimandscharo', 'Kilimanjaro'], [['Tansania', 'Tanzania']]]
  ] },
  { id: 'n-seas', type: 'text', q: ['An welchem Meer liegt der Ort?', 'Which sea is this place on?'], o: [
    ['Kiel', [['Ostsee', 'Baltic Sea'], 'Baltic']], ['Sylt', [['Nordsee', 'North Sea']]], ['Odessa', [['Schwarzes Meer', 'Black Sea']]], ['Eilat', [['Rotes Meer', 'Red Sea'], 'Golf von Akaba', 'Gulf of Aqaba']],
    ['Dubrovnik', [['Adria', 'Adriatic Sea'], 'Adriatisches Meer', 'Mittelmeer', 'Mediterranean']], ['Barcelona', [['Mittelmeer', 'Mediterranean Sea'], 'Mediterranean', 'Balearisches Meer']], ['Baku', [['Kaspisches Meer', 'Caspian Sea']]],
    [['Cancún', 'Cancún'], [['Karibisches Meer', 'Caribbean Sea'], 'Karibik', 'Caribbean']], ['Mumbai', [['Arabisches Meer', 'Arabian Sea']]], ['Brighton', [['Ärmelkanal', 'English Channel'], 'Kanal', 'Channel']],
    ['Murmansk', [['Barentssee', 'Barents Sea']]]
  ] },
  { id: 'n-astronomy', type: 'text', q: ['Welcher Himmelskörper ist gemeint?', 'Which celestial body is meant?'], o: [
    [['Hellster Stern am Nachthimmel', 'Brightest star in the night sky'], ['Sirius']], [['Zeigt fast genau nach Norden', 'Points almost exactly north'], [['Polarstern', 'Polaris'], 'Nordstern', 'North Star']],
    [['Wurde 2006 vom Planeten zum Zwergplaneten', 'Was demoted from planet to dwarf planet in 2006'], ['Pluto']], [['Größter Mond im Sonnensystem', 'Largest moon in the solar system'], [['Ganymed', 'Ganymede']]],
    [['Saturnmond mit dichter Atmosphäre', 'Saturn’s moon with a thick atmosphere'], ['Titan']], [['Nächster Stern nach der Sonne', 'Nearest star after the Sun'], ['Proxima Centauri', 'Alpha Centauri', 'Proxima']],
    [['Unsere große Nachbargalaxie', 'Our large neighbouring galaxy'], [['Andromeda-Galaxie', 'Andromeda Galaxy'], 'Andromeda', 'Andromedanebel']], [['Komet, der alle rund 76 Jahre wiederkehrt', 'Comet that returns about every 76 years'], [['Halleyscher Komet', 'Halley’s Comet'], 'Halley']],
    [['Größtes Objekt im Asteroidengürtel', 'Largest object in the asteroid belt'], ['Ceres']], [['Saturnmond mit Wasserfontänen am Südpol', 'Saturn’s moon with water plumes at its south pole'], ['Enceladus']],
    [['Unsere Heimatgalaxie', 'Our home galaxy'], [['Milchstraße', 'Milky Way']]]
  ] },
  { id: 'n-math-terms', type: 'text', q: ['Wie heißt der Fachbegriff?', 'What is the term?'], o: [
    [['Ergebnis einer Addition', 'Result of an addition'], [['Summe', 'Sum']]], [['Ergebnis einer Subtraktion', 'Result of a subtraction'], [['Differenz', 'Difference']]], [['Ergebnis einer Multiplikation', 'Result of a multiplication'], [['Produkt', 'Product']]],
    [['Ergebnis einer Division', 'Result of a division'], ['Quotient']], [['Längste Seite im rechtwinkligen Dreieck', 'Longest side of a right triangle'], ['Hypotenuse']], [['Winkel von genau 90°', 'Angle of exactly 90°'], [['Rechter Winkel', 'Right angle']]],
    [['Zahl, die nur durch 1 und sich selbst teilbar ist', 'Number divisible only by 1 and itself'], [['Primzahl', 'Prime number'], 'Prime']], [['Kreiszahl, ungefähr 3,14', 'Circle constant, about 3.14'], ['Pi']],
    [['Körper aus sechs gleichen Quadraten', 'Solid made of six equal squares'], [['Würfel', 'Cube'], 'Hexaeder']], [['Gerade, die einen Kreis in zwei Punkten schneidet', 'Line that cuts a circle at two points'], [['Sekante', 'Secant']]],
    [['Viereck mit vier gleich langen Seiten und rechten Winkeln', 'Four-sided shape with equal sides and right angles'], [['Quadrat', 'Square']]]
  ] },
  { id: 'n-color-mixing', type: 'text', q: ['Welche Farbe entsteht?', 'Which colour results?'], o: [
    [['Blau + Gelb (Malkasten)', 'Blue + yellow (paint)'], [['Grün', 'Green']]], [['Rot + Gelb (Malkasten)', 'Red + yellow (paint)'], ['Orange']], [['Rot + Blau (Malkasten)', 'Red + blue (paint)'], [['Lila', 'Purple'], 'Violett', 'Violet']],
    [['Rot + Weiß (Malkasten)', 'Red + white (paint)'], [['Rosa', 'Pink']]], [['Schwarz + Weiß (Malkasten)', 'Black + white (paint)'], [['Grau', 'Grey'], 'Gray']], [['Blau + Weiß (Malkasten)', 'Blue + white (paint)'], [['Hellblau', 'Light blue']]],
    [['Rotes + grünes Licht', 'Red + green light'], [['Gelb', 'Yellow']]], [['Rotes + grünes + blaues Licht', 'Red + green + blue light'], [['Weiß', 'White']]], [['Blaues + grünes Licht', 'Blue + green light'], ['Cyan', 'Türkis', 'Turquoise']],
    [['Rotes + blaues Licht', 'Red + blue light'], ['Magenta', 'Pink']], [['Cyan + Magenta + Gelb (Druckfarben)', 'Cyan + magenta + yellow (printing inks)'], [['Schwarz', 'Black'], 'Dunkelbraun']]
  ] },
  { id: 'n-element-clues', type: 'text', q: ['Welches chemische Element ist gemeint?', 'Which chemical element is meant?'], o: [
    [['Glühfäden alter Glühbirnen', 'Filaments of old light bulbs'], [['Wolfram', 'Tungsten']]], [['Macht das Blut rot (Hämoglobin)', 'Makes blood red (haemoglobin)'], [['Eisen', 'Iron']]],
    [['Steckt als Graphit in Bleistiften', 'Found as graphite in pencils'], [['Kohlenstoff', 'Carbon']], ['Bleistifte enthalten kein Blei', 'Pencils contain no lead']], [['Leichtestes Element', 'Lightest element'], [['Wasserstoff', 'Hydrogen']]],
    [['Wichtig für Knochen und Zähne', 'Important for bones and teeth'], [['Calcium', 'Calcium'], 'Kalzium']], [['Bildet mit Natrium Kochsalz', 'Forms table salt with sodium'], [['Chlor', 'Chlorine']]],
    [['Flüssiges Metall in alten Thermometern', 'Liquid metal in old thermometers'], [['Quecksilber', 'Mercury']]], [['Leuchtet rot in Reklameröhren', 'Glows red in advertising tubes'], ['Neon']],
    [['Häufigstes Element der Erdkruste', 'Most abundant element in the Earth’s crust'], [['Sauerstoff', 'Oxygen']]], [['Brennstoff in Atomkraftwerken', 'Fuel in nuclear power plants'], [['Uran', 'Uranium']]],
    [['Lässt Partyballons schweben', 'Makes party balloons float'], ['Helium']]
  ] },
  { id: 'n-de-sights-states', type: 'text', q: ['In welchem Bundesland liegt das?', 'Which German state is this in?'], o: [
    [['Schloss Neuschwanstein', 'Neuschwanstein Castle'], [['Bayern', 'Bavaria']]], ['Sylt', ['Schleswig-Holstein', 'SH']], [['Rügen', 'Rügen'], ['Mecklenburg-Vorpommern', 'MV', 'Meck-Pomm']],
    [['Brocken (Harz)', 'Brocken (Harz)'], [['Sachsen-Anhalt', 'Saxony-Anhalt']]], ['Wartburg', [['Thüringen', 'Thuringia']]], ['Loreley', [['Rheinland-Pfalz', 'Rhineland-Palatinate'], 'RLP']],
    [['Kölner Dom', 'Cologne Cathedral'], [['Nordrhein-Westfalen', 'North Rhine-Westphalia'], 'NRW']], [['Frauenkirche Dresden', 'Dresden Frauenkirche'], [['Sachsen', 'Saxony']]],
    [['Heidelberger Schloss', 'Heidelberg Castle'], ['Baden-Württemberg', 'BW', 'BaWü']], [['Lüneburger Heide', 'Lüneburg Heath'], [['Niedersachsen', 'Lower Saxony']]], [['Schloss Sanssouci', 'Sanssouci Palace'], ['Brandenburg']]
  ] },
  { id: 'n-license-plates', type: 'text', q: ['Für welche Stadt steht das Autokennzeichen?', 'Which city does this German number-plate code stand for?'], o: [
    ['M', [['München', 'Munich']]], ['HH', ['Hamburg']], ['B', ['Berlin']], ['K', [['Köln', 'Cologne']]], ['F', ['Frankfurt am Main', 'Frankfurt']], ['S', ['Stuttgart']], ['D', ['Düsseldorf']], ['HB', ['Bremen']],
    ['L', ['Leipzig']], ['DD', ['Dresden']], ['N', [['Nürnberg', 'Nuremberg']]]
  ] },
  { id: 'n-tlds', type: 'text', q: ['Zu welchem Land gehört die Internet-Endung?', 'Which country does this internet domain belong to?'], o: [
    ['.de', [['Deutschland', 'Germany']]], ['.at', [['Österreich', 'Austria']]], ['.ch', [['Schweiz', 'Switzerland']]], ['.es', [['Spanien', 'Spain']]], ['.dk', [['Dänemark', 'Denmark']]], ['.cn', ['China']],
    ['.za', [['Südafrika', 'South Africa']]], ['.se', [['Schweden', 'Sweden']]], ['.tv', ['Tuvalu']], ['.nl', [['Niederlande', 'Netherlands'], 'Holland']], ['.be', [['Belgien', 'Belgium']]]
  ] },
  { id: 'n-hello', type: 'text', q: ['In welcher Sprache ist das eine Begrüßung?', 'In which language is this a greeting?'], o: [
    ['Hola', [['Spanisch', 'Spanish']]], ['Bonjour', [['Französisch', 'French']]], ['Olá', [['Portugiesisch', 'Portuguese']]], ['Konnichiwa', [['Japanisch', 'Japanese']]], ['Nǐ hǎo', [['Chinesisch', 'Chinese'], 'Mandarin']],
    ['Namaste', ['Hindi', 'Nepali', 'Nepalesisch', 'Sanskrit']], ['Merhaba', [['Türkisch', 'Turkish']]], ['Jambo', ['Swahili', 'Suaheli', 'Kiswahili']], ['Shalom', [['Hebräisch', 'Hebrew']]], ['Aloha', [['Hawaiisch', 'Hawaiian'], 'Hawaiianisch']],
    ['Kaliméra', [['Griechisch', 'Greek']]]
  ] },
  { id: 'n-holidays', type: 'text', q: ['Was feiert man an diesem Tag?', 'What is celebrated on this day?'], o: [
    [['14. Februar', '14 February'], [['Valentinstag', 'Valentine’s Day'], 'Valentin', 'Valentine']], [['17. März', '17 March'], ['St. Patrick’s Day', 'Saint Patrick’s Day', 'Patrickstag', 'St Patricks Day']],
    [['1. Mai', '1 May'], [['Tag der Arbeit', 'Labour Day'], 'Maifeiertag', 'May Day', 'Erster Mai']], [['4. Juli', '4 July'], [['Unabhängigkeitstag der USA', 'US Independence Day'], 'Independence Day', 'Unabhängigkeitstag', 'Fourth of July']],
    [['14. Juli', '14 July'], [['Französischer Nationalfeiertag', 'Bastille Day'], 'Nationalfeiertag Frankreich', 'Sturm auf die Bastille', 'Bastille', 'Fête nationale']], [['3. Oktober', '3 October'], [['Tag der Deutschen Einheit', 'German Unity Day'], 'Deutsche Einheit', 'Wiedervereinigung']],
    [['31. Oktober', '31 October'], ['Halloween', 'Reformationstag', 'Reformation Day']], [['11. November', '11 November'], [['Sankt Martin / Beginn des Karnevals', 'St Martin’s Day / start of carnival season'], 'Martinstag', 'Sankt Martin', 'St. Martin', 'Karneval', 'Fasching', 'Karnevalsbeginn', 'Elfter im Elften']],
    [['6. Dezember', '6 December'], [['Nikolaustag', 'St Nicholas’ Day'], 'Nikolaus', 'St. Nikolaus', 'Saint Nicholas']], [['24. Dezember', '24 December'], [['Heiligabend', 'Christmas Eve'], 'Heiliger Abend', 'Weihnachten', 'Christmas']],
    [['31. Dezember', '31 December'], [['Silvester', 'New Year’s Eve'], 'Neujahrsabend', 'Hogmanay']]
  ] },
  { id: 'n-months', type: 'text', q: ['Welcher Monat ist gemeint?', 'Which month is meant?'], o: [
    [['Hier beginnt das Münchner Oktoberfest', 'When Munich’s Oktoberfest begins'], ['September']], [['Monat des Weltfrauentags', 'Month of International Women’s Day'], [['März', 'March']]],
    [['Monat der Sommersonnenwende (Nordhalbkugel)', 'Month of the summer solstice (northern hemisphere)'], [['Juni', 'June']]], [['Monat von Thanksgiving in den USA', 'Month of US Thanksgiving'], ['November']],
    [['Monat des Muttertags', 'Month of Mother’s Day (Germany, USA)'], [['Mai', 'May']]], [['Benannt nach Julius Caesar', 'Named after Julius Caesar'], [['Juli', 'July']]], [['Benannt nach Kaiser Augustus', 'Named after Emperor Augustus'], ['August']],
    [['Benannt nach dem Gott Janus', 'Named after the god Janus'], [['Januar', 'January'], 'Jänner']], [['Hat in Schaltjahren 29 Tage', 'Has 29 days in leap years'], [['Februar', 'February'], 'Feber']],
    [['Umstellung auf die Winterzeit', 'Clocks go back (end of summer time)'], [['Oktober', 'October']]], [['Beginn des meteorologischen Winters', 'Start of meteorological winter'], [['Dezember', 'December']]]
  ] },
  { id: 'n-sidekicks', type: 'text', q: ['Wie heißt der Begleiter bzw. die Begleiterin?', 'What is the companion’s name?'], o: [
    [['Batmans Gehilfe', 'Batman’s sidekick'], ['Robin']], [['Sherlock Holmes’ Freund', 'Sherlock Holmes’ friend'], ['Dr. Watson', 'Watson', 'John Watson']], [['Don Quijotes Knappe', 'Don Quixote’s squire'], ['Sancho Panza', 'Sancho']],
    [['Asterix’ bester Freund', 'Asterix’s best friend'], ['Obelix']], [['Harry Potters Eule', 'Harry Potter’s owl'], ['Hedwig']], [['Mickys Hund', 'Mickey’s dog'], ['Pluto']], [['Tims weißer Foxterrier', 'Tintin’s white fox terrier'], [['Struppi', 'Snowy'], 'Milou']],
    [['Pippi Langstrumpfs Pferd', 'Pippi Longstocking’s horse'], [['Kleiner Onkel', 'Little Old Man'], 'Lilla Gubben', 'Old Man']], [['Shreks redseliger Freund', 'Shrek’s talkative friend'], [['Esel', 'Donkey']]],
    [['Frodos treuer Gefährte', 'Frodo’s loyal companion'], [['Sam (Samweis Gamdschie)', 'Sam (Samwise Gamgee)'], 'Sam', 'Samweis', 'Samwise', 'Samweis Gamdschie', 'Samwise Gamgee']], [['Winnetous Blutsbruder', 'Winnetou’s blood brother'], ['Old Shatterhand']]
  ] },
  { id: 'n-villains', type: 'text', q: ['Wie heißt der Gegenspieler?', 'Who is the arch-enemy?'], o: [
    ['Sherlock Holmes', [['Professor Moriarty', 'Professor Moriarty'], 'Moriarty']], ['Batman', ['Joker', 'The Joker']], ['Harry Potter', ['Voldemort', 'Lord Voldemort', 'Tom Riddle', 'Tom Vorlost']], ['Peter Pan', [['Käpt’n Hook', 'Captain Hook'], 'Hook', 'Kapitän Hook']],
    ['Superman', ['Lex Luthor', 'Luthor']], ['Luke Skywalker', ['Darth Vader', 'Vader', 'Imperator Palpatine', 'Palpatine']], [['Simba (König der Löwen)', 'Simba (The Lion King)'], ['Scar']], ['Mario', ['Bowser', 'König Koopa', 'Koopa']],
    [['Sonic', 'Sonic'], [['Dr. Eggman', 'Dr. Eggman'], 'Eggman', 'Robotnik', 'Dr. Robotnik']], [['Tom (der Kater)', 'Tom (the cat)'], ['Jerry']], ['SpongeBob', ['Plankton']]
  ] },
  { id: 'n-us-state-places', type: 'text', q: ['In welchem US-Bundesstaat liegt das?', 'Which US state is this in?'], o: [
    ['Las Vegas', ['Nevada']], ['Miami', ['Florida']], ['Chicago', ['Illinois']], ['Seattle', ['Washington']], ['Grand Canyon', ['Arizona']], ['Yellowstone', ['Wyoming', 'Montana', 'Idaho'], ['Größtenteils in Wyoming', 'Mostly in Wyoming']],
    ['New Orleans', ['Louisiana']], ['Detroit', ['Michigan']], ['Houston', ['Texas']], ['Boston', ['Massachusetts']], ['Nashville', ['Tennessee']]
  ] },
  { id: 'n-institution-seats', type: 'text', q: ['In welcher Stadt hat das seinen Sitz?', 'Which city is this based in?'], o: [
    [['Hauptquartier der Vereinten Nationen', 'United Nations headquarters'], ['New York', 'New York City', 'NYC']], [['Internationaler Strafgerichtshof', 'International Criminal Court'], [['Den Haag', 'The Hague'], 'Haag']],
    [['Europäische Zentralbank', 'European Central Bank'], ['Frankfurt am Main', 'Frankfurt']], [['Internationales Olympisches Komitee', 'International Olympic Committee'], ['Lausanne']], ['FIFA', [['Zürich', 'Zurich']]],
    ['NATO', [['Brüssel', 'Brussels'], 'Bruxelles']], ['OPEC', [['Wien', 'Vienna']]], ['UNESCO', ['Paris']], [['Bundesverfassungsgericht', 'German Federal Constitutional Court'], ['Karlsruhe']], [['Weltbank', 'World Bank'], ['Washington', 'Washington, D.C.']],
    [['Weltgesundheitsorganisation', 'World Health Organization'], [['Genf', 'Geneva'], 'Genève']]
  ] },
  { id: 'n-company-hq', type: 'text', q: ['Wo hat das Unternehmen seinen Hauptsitz?', 'Where is the company headquartered?'], o: [
    ['BMW', [['München', 'Munich']]], ['Volkswagen', ['Wolfsburg']], ['Mercedes-Benz', ['Stuttgart']], ['Audi', ['Ingolstadt']], ['adidas', ['Herzogenaurach']], ['SAP', ['Walldorf']], ['Apple', ['Cupertino']],
    ['Microsoft', ['Redmond']], ['Nestlé', ['Vevey']], ['Lufthansa', [['Köln', 'Cologne'], 'Frankfurt am Main', 'Frankfurt'], ['Rechtlicher Sitz Köln, Drehkreuz Frankfurt', 'Registered in Cologne, hub in Frankfurt']], ['Amazon', ['Seattle']]
  ] },
  { id: 'n-footballer-countries', type: 'text', q: ['Für welches Land spielte die Fußball-Legende?', 'Which country did this football legend play for?'], o: [
    ['Lionel Messi', [['Argentinien', 'Argentina']]], ['Cristiano Ronaldo', ['Portugal']], [['Zinédine Zidane', 'Zinedine Zidane'], [['Frankreich', 'France']]], ['David Beckham', ['England']],
    ['Johan Cruyff', [['Niederlande', 'Netherlands'], 'Holland']], [['Zlatan Ibrahimović', 'Zlatan Ibrahimović'], [['Schweden', 'Sweden']]], [['Luka Modrić', 'Luka Modrić'], [['Kroatien', 'Croatia']]], ['Mohamed Salah', [['Ägypten', 'Egypt']]],
    ['Robert Lewandowski', [['Polen', 'Poland']]], [['Ferenc Puskás', 'Ferenc Puskás'], [['Ungarn', 'Hungary'], 'Spanien', 'Spain'], ['Später auch einige Spiele für Spanien', 'Later also a few games for Spain']], ['Didier Drogba', [['Elfenbeinküste', 'Ivory Coast'], 'Côte d’Ivoire', 'Cote d Ivoire']]
  ] },
  { id: 'n-trophies', type: 'text', q: ['In welcher Sportart wird das ausgetragen?', 'Which sport is this contested in?'], o: [
    ['Stanley Cup', [['Eishockey', 'Ice hockey'], 'NHL', 'Hockey']], ['Super Bowl', ['American Football', 'Football', 'NFL']], ['Tour de France', [['Radsport', 'Cycling'], 'Radrennen', 'Radfahren', 'Rad']],
    ['Wimbledon', ['Tennis']], ['Ryder Cup', ['Golf']], ['America’s Cup', [['Segeln', 'Sailing'], 'Segelsport']], [['Vierschanzentournee', 'Four Hills Tournament'], [['Skispringen', 'Ski jumping']]],
    [['Six Nations', 'Six Nations'], ['Rugby']], [['24 Stunden von Le Mans', '24 Hours of Le Mans'], [['Motorsport', 'Motorsport'], 'Autorennen', 'Langstreckenrennen', 'Motor racing', 'Endurance racing', 'Rennsport']],
    [['The Ashes', 'The Ashes'], ['Cricket']], ['NBA Finals', ['Basketball']]
  ] },
  { id: 'n-animal-products', type: 'text', q: ['Von welchem Tier stammt das?', 'Which animal does this come from?'], o: [
    [['Echter Kaviar', 'Real caviar'], [['Stör', 'Sturgeon'], 'Beluga']], [['Ambra (Parfümrohstoff)', 'Ambergris (perfume ingredient)'], [['Pottwal', 'Sperm whale'], 'Wal', 'Whale']], [['Honig', 'Honey'], [['Biene', 'Bee'], 'Honigbiene', 'Honeybee']],
    [['Kaschmirwolle', 'Cashmere'], [['Ziege', 'Goat'], 'Kaschmirziege', 'Cashmere goat']], [['Seide', 'Silk'], [['Seidenraupe', 'Silkworm'], 'Seidenspinner', 'Silk moth', 'Raupe']], [['Angorawolle', 'Angora wool'], [['Kaninchen', 'Rabbit'], 'Angorakaninchen', 'Hase']],
    [['Foie gras', 'Foie gras'], [['Gans', 'Goose'], 'Ente', 'Duck']], [['Parmaschinken', 'Parma ham'], [['Schwein', 'Pig'], 'Pork']], [['Elfenbein', 'Ivory'], [['Elefant', 'Elephant'], 'Walross', 'Walrus', 'Narwal']],
    [['Naturperle', 'Natural pearl'], [['Muschel', 'Mollusc'], 'Auster', 'Oyster', 'Perlmuschel', 'Mussel']], [['Lanolin (Wollfett)', 'Lanolin (wool grease)'], [['Schaf', 'Sheep']]]
  ] },
  { id: 'n-desserts', type: 'text', q: ['Aus welchem Land stammt die Süßspeise?', 'Which country does this dessert come from?'], o: [
    ['Tiramisu', [['Italien', 'Italy']]], ['Baklava', [['Türkei', 'Turkey'], 'Türkiye', 'Griechenland', 'Greece']], ['Crème brûlée', [['Frankreich', 'France']]], [['Apfelstrudel', 'Apple strudel'], [['Österreich', 'Austria']]],
    [['Schwarzwälder Kirschtorte', 'Black Forest gateau'], [['Deutschland', 'Germany']]], ['Churros', [['Spanien', 'Spain']]], ['Brigadeiro', [['Brasilien', 'Brazil']]], ['Mochi', ['Japan']],
    ['Lamington', [['Australien', 'Australia']]], ['Gulab Jamun', [['Indien', 'India']]], ['Trifle', ['England', 'Vereinigtes Königreich', 'United Kingdom', 'Großbritannien', 'UK']]
  ] },
  { id: 'n-founders', type: 'text', q: ['Wer hat das Unternehmen gegründet (eine Person reicht)?', 'Who founded this company (one founder is enough)?'], o: [
    ['Microsoft', ['Bill Gates', 'Gates', 'Paul Allen', 'Allen']], ['Apple', ['Steve Jobs', 'Jobs', 'Steve Wozniak', 'Wozniak']], ['Facebook', ['Mark Zuckerberg', 'Zuckerberg']], ['Amazon', ['Jeff Bezos', 'Bezos']],
    ['SpaceX', ['Elon Musk', 'Musk']], ['Google', ['Larry Page', 'Page', 'Sergey Brin', 'Brin']], ['IKEA', ['Ingvar Kamprad', 'Kamprad']], ['adidas', ['Adolf Dassler', 'Adi Dassler', 'Dassler']],
    ['Puma', ['Rudolf Dassler', 'Rudolf', 'Dassler']], ['Alibaba', ['Jack Ma', 'Ma']], ['Virgin', ['Richard Branson', 'Branson']]
  ] },
  { id: 'n-vehicles', type: 'text', q: ['Wie heißt das Fahrzeug bzw. Schiff?', 'What is the vehicle or ship called?'], o: [
    [['Han Solos Raumschiff', 'Han Solo’s ship'], [['Millennium Falke', 'Millennium Falcon'], 'Millennium Falcon', 'Falke']], [['Captain Kirks Raumschiff', 'Captain Kirk’s starship'], ['Enterprise', 'USS Enterprise']],
    [['Batmans Auto', 'Batman’s car'], [['Batmobil', 'Batmobile']]], [['Zeitmaschine in „Zurück in die Zukunft“', 'Time machine in “Back to the Future”'], ['DeLorean']], [['U-Boot von Kapitän Nemo', 'Captain Nemo’s submarine'], ['Nautilus']],
    [['Jack Sparrows Schiff', 'Jack Sparrow’s ship'], ['Black Pearl', 'Die Black Pearl']], [['Flaggschiff von Kolumbus', 'Columbus’s flagship'], ['Santa María', 'Santa Maria']], [['Darwins Forschungsschiff', 'Darwin’s research ship'], ['Beagle', 'HMS Beagle']],
    [['Mondlandefähre von Apollo 11', 'Apollo 11 lunar module'], ['Eagle']], [['Schiff der Pilgerväter (1620)', 'Ship of the Pilgrim Fathers (1620)'], ['Mayflower']], [['Zeitmaschine von Doctor Who', 'Doctor Who’s time machine'], ['TARDIS']]
  ] },
  { id: 'n-de-state-capitals', type: 'text', q: ['Wie heißt die Landeshauptstadt?', 'What is the state capital?'], o: [
    ['Baden-Württemberg', ['Stuttgart']], [['Nordrhein-Westfalen', 'North Rhine-Westphalia'], ['Düsseldorf']], [['Sachsen', 'Saxony'], ['Dresden']], [['Sachsen-Anhalt', 'Saxony-Anhalt'], ['Magdeburg']], ['Brandenburg', ['Potsdam']],
    ['Mecklenburg-Vorpommern', ['Schwerin']], ['Saarland', ['Saarbrücken']], [['Rheinland-Pfalz', 'Rhineland-Palatinate'], ['Mainz']], [['Thüringen', 'Thuringia'], ['Erfurt']], [['Hessen', 'Hesse'], ['Wiesbaden']],
    ['Schleswig-Holstein', ['Kiel']]
  ] },
  { id: 'n-at-ch-capitals', type: 'text', q: ['Wie heißt die Hauptstadt des Bundeslandes bzw. Kantons?', 'What is the capital of this Austrian state or Swiss canton?'], o: [
    [['Tirol (A)', 'Tyrol (A)'], ['Innsbruck']], [['Kärnten (A)', 'Carinthia (A)'], ['Klagenfurt', 'Klagenfurt am Wörthersee']], [['Steiermark (A)', 'Styria (A)'], ['Graz']], [['Oberösterreich (A)', 'Upper Austria (A)'], ['Linz']],
    [['Niederösterreich (A)', 'Lower Austria (A)'], ['St. Pölten', 'Sankt Pölten', 'St Pölten']], ['Vorarlberg (A)', ['Bregenz']], ['Burgenland (A)', ['Eisenstadt']], [['Tessin (CH)', 'Ticino (CH)'], ['Bellinzona'], ['Nicht Lugano!', 'Not Lugano!']],
    [['Wallis (CH)', 'Valais (CH)'], [['Sitten', 'Sion'], 'Sion']], [['Graubünden (CH)', 'Grisons (CH)'], ['Chur']], [['Waadt (CH)', 'Vaud (CH)'], ['Lausanne']]
  ] },
  { id: 'n-island-owners', type: 'text', q: ['Zu welchem Land gehört die Insel bzw. Inselgruppe?', 'Which country does this island (group) belong to?'], o: [
    [['Grönland', 'Greenland'], [['Dänemark', 'Denmark']]], [['Spitzbergen', 'Svalbard'], [['Norwegen', 'Norway']]], [['Kanarische Inseln', 'Canary Islands'], [['Spanien', 'Spain']]], ['Madeira', ['Portugal']],
    ['Gotland', [['Schweden', 'Sweden']]], [['Sansibar', 'Zanzibar'], [['Tansania', 'Tanzania']]], [['Tasmanien', 'Tasmania'], [['Australien', 'Australia']]],
    [['Falklandinseln', 'Falkland Islands'], [['Vereinigtes Königreich', 'United Kingdom'], 'Großbritannien', 'Great Britain', 'UK', 'England'], ['Von Argentinien beansprucht', 'Claimed by Argentina']], ['Hokkaido', ['Japan']], ['Bali', [['Indonesien', 'Indonesia']]],
    [['Sachalin', 'Sakhalin'], [['Russland', 'Russia'], 'Russische Föderation', 'Russian Federation']]
  ] },
  { id: 'n-builders', type: 'text', q: ['Welches Volk bzw. welche Kultur hat das erbaut?', 'Which people or civilisation built this?'], o: [
    ['Machu Picchu', [['Inka', 'Inca'], 'Inkas', 'Incas']], [['Chichén Itzá', 'Chichén Itzá'], ['Maya', 'Mayas']], [['Kolosseum', 'Colosseum'], [['Römer', 'Romans'], 'Römisches Reich', 'Roman']],
    ['Parthenon', [['Griechen', 'Greeks'], 'Athener', 'Antike Griechen', 'Greek']], [['Pyramiden von Gizeh', 'Pyramids of Giza'], [['Ägypter', 'Egyptians'], 'Alte Ägypter', 'Egyptian']], ['Tenochtitlan', [['Azteken', 'Aztecs'], 'Aztec', 'Mexica']],
    ['Alhambra', [['Mauren', 'Moors'], 'Nasriden', 'Nasrids', 'Araber', 'Moorish']], ['Petra', [['Nabatäer', 'Nabataeans'], 'Nabateans']], ['Persepolis', [['Perser', 'Persians'], 'Achämeniden', 'Achaemenids']],
    ['Angkor Wat', ['Khmer']], ['Hagia Sophia', [['Byzantiner', 'Byzantines'], 'Oströmer', 'Byzantinisches Reich', 'Byzantine', 'Oströmisches Reich']]
  ] },
  { id: 'n-old-currencies', type: 'text', q: ['Wie hieß die Währung vor dem Euro?', 'What was the currency before the euro?'], o: [
    [['Deutschland', 'Germany'], [['D-Mark', 'Deutsche Mark'], 'DM', 'Mark', 'Deutsche Mark']], [['Frankreich', 'France'], [['Französischer Franc', 'French franc'], 'Franc', 'Franken']], [['Italien', 'Italy'], ['Lira', 'Lire']],
    [['Spanien', 'Spain'], ['Peseta', 'Peseten']], [['Österreich', 'Austria'], ['Schilling']], [['Griechenland', 'Greece'], [['Drachme', 'Drachma']]], [['Niederlande', 'Netherlands'], [['Gulden', 'Guilder'], 'Florin']],
    [['Finnland', 'Finland'], ['Markka', 'Finnmark', 'Finnische Mark', 'Finnish mark']], ['Portugal', ['Escudo']], [['Irland', 'Ireland'], [['Irisches Pfund', 'Irish pound'], 'Pfund', 'Pound', 'Punt']], [['Kroatien', 'Croatia'], ['Kuna']]
  ] },
  { id: 'n-parliaments', type: 'text', q: ['Wie heißt das Parlament (bzw. die große Kammer)?', 'What is the parliament (or its main chamber) called?'], o: [
    [['Deutschland', 'Germany'], ['Bundestag']], ['USA', [['Kongress', 'Congress'], 'Repräsentantenhaus', 'House of Representatives', 'Senat', 'Senate']], [['Russland', 'Russia'], ['Duma', 'Staatsduma', 'State Duma']],
    ['Israel', ['Knesset']], [['Spanien', 'Spain'], ['Cortes Generales', 'Cortes', 'Congreso']], [['Schweden', 'Sweden'], ['Riksdag', 'Reichstag']], [['Island', 'Iceland'], ['Althing', 'Alþingi', 'Althingi']],
    [['Österreich', 'Austria'], ['Nationalrat', 'National Council']], [['Polen', 'Poland'], ['Sejm']], [['Vereinigtes Königreich', 'United Kingdom'], [['Unterhaus (House of Commons)', 'House of Commons'], 'House of Commons', 'Unterhaus', 'Parliament', 'Commons']],
    [['Niederlande', 'Netherlands'], [['Generalstaaten', 'States General'], 'Staten-Generaal', 'Tweede Kamer']]
  ] }
);

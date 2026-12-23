/* Clever11 – extra deck: ranking and number cards (rank options are listed in the correct order) */
(function () {
  const EARLY = ['1 = am frühesten', '1 = earliest'];
  window.CARDS.push(
    /* ---------------- RANK ---------------- */
    { id: 'n-rank-us-presidents', type: 'rank', q: ['Ordne die US-Präsidenten nach Amtsantritt.', 'Order the US presidents by when they took office.'], hint: EARLY, o: [
      ['George Washington', '1789'], ['Thomas Jefferson', '1801'], ['Abraham Lincoln', '1861'], ['Theodore Roosevelt', '1901'], ['Franklin D. Roosevelt', '1933'], ['John F. Kennedy', '1961'],
      ['Richard Nixon', '1969'], ['Ronald Reagan', '1981'], ['Bill Clinton', '1993'], ['Barack Obama', '2009'], ['Joe Biden', '2021']
    ] },
    { id: 'n-rank-sun-distance', type: 'rank', q: ['Ordne nach mittlerem Abstand zur Sonne.', 'Order by average distance from the Sun.'], hint: ['1 = am nächsten', '1 = closest'], o: [
      [['Merkur', 'Mercury'], ['0,39 AE', '0.39 AU']], ['Venus', ['0,72 AE', '0.72 AU']], [['Erde', 'Earth'], ['1 AE', '1 AU']], ['Mars', ['1,52 AE', '1.52 AU']], [['Ceres (Zwergplanet)', 'Ceres (dwarf planet)'], ['2,77 AE', '2.77 AU']], ['Jupiter', ['5,2 AE', '5.2 AU']],
      ['Saturn', ['9,5 AE', '9.5 AU']], ['Uranus', ['19,2 AE', '19.2 AU']], [['Neptun', 'Neptune'], ['30,1 AE', '30.1 AU']], [['Pluto (Zwergplanet)', 'Pluto (dwarf planet)'], ['39,5 AE', '39.5 AU']], [['Eris (Zwergplanet)', 'Eris (dwarf planet)'], ['67,7 AE', '67.7 AU']]
    ] },
    { id: 'n-rank-atomic-number', type: 'rank', q: ['Ordne die Elemente nach Ordnungszahl.', 'Order the elements by atomic number.'], hint: ['1 = kleinste', '1 = lowest'], o: [
      [['Wasserstoff', 'Hydrogen'], '1'], ['Helium', '2'], [['Kohlenstoff', 'Carbon'], '6'], [['Stickstoff', 'Nitrogen'], '7'], [['Sauerstoff', 'Oxygen'], '8'], [['Natrium', 'Sodium'], '11'],
      [['Eisen', 'Iron'], '26'], [['Silber', 'Silver'], '47'], ['Gold', '79'], [['Blei', 'Lead'], '82'], [['Uran', 'Uranium'], '92']
    ] },
    { id: 'n-rank-europe-pop', type: 'rank', q: ['Ordne die Länder nach Einwohnerzahl.', 'Order the countries by population.'], hint: ['1 = meiste Einwohner', '1 = most people'], o: [
      [['Russland', 'Russia'], ['ca. 144 Mio.', 'c. 144 m']], [['Deutschland', 'Germany'], ['ca. 83 Mio.', 'c. 83 m']], [['Italien', 'Italy'], ['ca. 59 Mio.', 'c. 59 m']], [['Spanien', 'Spain'], ['ca. 48 Mio.', 'c. 48 m']],
      [['Polen', 'Poland'], ['ca. 37 Mio.', 'c. 37 m']], [['Niederlande', 'Netherlands'], ['ca. 18 Mio.', 'c. 18 m']], [['Belgien', 'Belgium'], ['ca. 11,8 Mio.', 'c. 11.8 m']], [['Österreich', 'Austria'], ['ca. 9,2 Mio.', 'c. 9.2 m']],
      [['Dänemark', 'Denmark'], ['ca. 6 Mio.', 'c. 6 m']], [['Kroatien', 'Croatia'], ['ca. 3,9 Mio.', 'c. 3.9 m']], [['Luxemburg', 'Luxembourg'], ['ca. 0,67 Mio.', 'c. 0.67 m']]
    ] },
    { id: 'n-rank-state-area', type: 'rank', q: ['Ordne die Bundesländer nach Fläche.', 'Order the German states by area.'], hint: ['1 = größtes', '1 = largest'], o: [
      [['Bayern', 'Bavaria'], '70.550 km²'], [['Niedersachsen', 'Lower Saxony'], '47.600 km²'], ['Baden-Württemberg', '35.750 km²'], ['Brandenburg', '29.650 km²'], ['Mecklenburg-Vorpommern', '23.300 km²'],
      [['Hessen', 'Hesse'], '21.100 km²'], [['Sachsen', 'Saxony'], '18.450 km²'], ['Schleswig-Holstein', '15.800 km²'], ['Saarland', '2.570 km²'], ['Berlin', '891 km²'], ['Bremen', '419 km²']
    ] },
    { id: 'n-rank-state-pop', type: 'rank', q: ['Ordne die Bundesländer nach Einwohnerzahl.', 'Order the German states by population.'], hint: ['1 = meiste Einwohner', '1 = most people'], o: [
      [['Nordrhein-Westfalen', 'North Rhine-Westphalia'], ['ca. 18 Mio.', 'c. 18 m']], [['Bayern', 'Bavaria'], ['ca. 13,4 Mio.', 'c. 13.4 m']], ['Baden-Württemberg', ['ca. 11,3 Mio.', 'c. 11.3 m']],
      [['Niedersachsen', 'Lower Saxony'], ['ca. 8,1 Mio.', 'c. 8.1 m']], [['Hessen', 'Hesse'], ['ca. 6,4 Mio.', 'c. 6.4 m']], ['Berlin', ['ca. 3,9 Mio.', 'c. 3.9 m']], ['Schleswig-Holstein', ['ca. 2,9 Mio.', 'c. 2.9 m']],
      [['Thüringen', 'Thuringia'], ['ca. 2,1 Mio.', 'c. 2.1 m']], ['Mecklenburg-Vorpommern', ['ca. 1,6 Mio.', 'c. 1.6 m']], ['Saarland', ['ca. 1 Mio.', 'c. 1 m']], ['Bremen', ['ca. 0,7 Mio.', 'c. 0.7 m']]
    ] },
    { id: 'n-rank-german-history', type: 'rank', q: ['Ordne die Ereignisse der deutschen Geschichte chronologisch.', 'Put these events in German history in order.'], hint: EARLY, o: [
      [['Ende des Ersten Weltkriegs', 'End of World War I'], '1918'], [['Börsencrash in New York („Schwarzer Donnerstag“)', 'Wall Street Crash (“Black Thursday”)'], '1929'],
      [['Hitler wird Reichskanzler', 'Hitler becomes Chancellor'], '1933'], [['Gründung der Bundesrepublik', 'Founding of the Federal Republic'], '1949'], [['„Wunder von Bern“: erster WM-Titel', '“Miracle of Bern”: first World Cup title'], '1954'],
      [['Bau der Berliner Mauer', 'Berlin Wall built'], '1961'], [['Kennedy: „Ich bin ein Berliner“', 'Kennedy: “Ich bin ein Berliner”'], '1963'], [['Olympische Spiele in München', 'Munich Olympics'], '1972'],
      [['Boris Becker gewinnt Wimbledon', 'Boris Becker wins Wimbledon'], '1985'], [['Deutsche Wiedervereinigung', 'German reunification'], '1990'], [['„Sommermärchen“: WM in Deutschland', '“Summer fairy tale”: World Cup in Germany'], '2006']
    ] },
    { id: 'n-rank-number-words', type: 'rank', q: ['Ordne nach Wert.', 'Order by value.'], hint: ['1 = größter', '1 = largest'], o: [
      [['Ein Googol (10¹⁰⁰)', 'A googol (10¹⁰⁰)'], '10¹⁰⁰'], [['Eine Milliarde', 'A billion (thousand million)'], '10⁹'], [['Eine Million', 'A million'], '10⁶'], [['Eine Myriade', 'A myriad'], '10.000'],
      [['Ein Gros', 'A gross'], '144'], [['Ein Schock', 'A “Schock” (old German count)'], '60'], [['Ein Dutzend', 'A dozen'], '12'], [['Die Kreiszahl π', 'Pi (π)'], '3,14…'], [['Die Eulersche Zahl e', 'Euler’s number e'], '2,72…'],
      [['Wurzel aus 2', 'Square root of 2'], '1,41…'], [['Ein Halb', 'One half'], '0,5']
    ] },
    { id: 'n-rank-books', type: 'rank', q: ['Ordne die Werke nach Entstehung.', 'Order the works by when they were written.'], hint: EARLY, o: [
      [['Homers Odyssee', 'Homer’s Odyssey'], ['ca. 8. Jh. v. Chr.', 'c. 8th century BC']], [['Nibelungenlied', 'Nibelungenlied'], ['ca. 1200', 'c. 1200']], [['Dantes Göttliche Komödie', 'Dante’s Divine Comedy'], ['ca. 1320', 'c. 1320']],
      [['Don Quijote', 'Don Quixote'], '1605'], ['Robinson Crusoe', '1719'], [['Goethes Faust I', 'Goethe’s Faust, Part One'], '1808'], ['Moby-Dick', '1851'], [['Krieg und Frieden', 'War and Peace'], '1869'],
      [['Kafkas Die Verwandlung', 'Kafka’s The Metamorphosis'], '1915'], [['Orwells 1984', 'Orwell’s Nineteen Eighty-Four'], '1949'], [['Harry Potter und der Stein der Weisen', 'Harry Potter and the Philosopher’s Stone'], '1997']
    ] },
    { id: 'n-rank-explorers', type: 'rank', q: ['Ordne die Entdeckungen und Expeditionen chronologisch.', 'Put the discoveries and expeditions in order.'], hint: EARLY, o: [
      [['Leif Eriksson erreicht Nordamerika', 'Leif Erikson reaches North America'], ['ca. 1000', 'c. 1000']], [['Marco Polo am Hof Kublai Khans', 'Marco Polo at Kublai Khan’s court'], ['ca. 1275', 'c. 1275']],
      [['Kolumbus erreicht Amerika', 'Columbus reaches the Americas'], '1492'], [['Vasco da Gama erreicht Indien', 'Vasco da Gama reaches India'], '1498'], [['Magellan bricht zur Weltumsegelung auf', 'Magellan sets off round the world'], '1519'],
      [['James Cook erreicht die Ostküste Australiens', 'James Cook reaches Australia’s east coast'], '1770'], [['Lewis-und-Clark-Expedition beginnt', 'Lewis and Clark expedition begins'], '1804'],
      [['Amundsen am Südpol', 'Amundsen at the South Pole'], '1911'], [['Erstbesteigung des Mount Everest', 'First ascent of Mount Everest'], '1953'], [['Gagarin im All', 'Gagarin in space'], '1961'], [['Armstrong auf dem Mond', 'Armstrong on the Moon'], '1969']
    ] },
    { id: 'n-rank-lakes', type: 'rank', q: ['Ordne die Seen nach Fläche.', 'Order the lakes by area.'], hint: ['1 = größter', '1 = largest'], o: [
      [['Kaspisches Meer', 'Caspian Sea'], '371.000 km²'], [['Oberer See', 'Lake Superior'], '82.100 km²'], [['Victoriasee', 'Lake Victoria'], '68.800 km²'], [['Baikalsee', 'Lake Baikal'], '31.500 km²'],
      [['Ladogasee', 'Lake Ladoga'], '17.700 km²'], [['Titicacasee', 'Lake Titicaca'], '8.400 km²'], [['Genfersee', 'Lake Geneva'], '580 km²'], [['Gardasee', 'Lake Garda'], '370 km²'],
      ['Müritz', '113 km²'], ['Chiemsee', '80 km²'], ['Königssee', '5 km²']
    ] },
    { id: 'n-rank-islands', type: 'rank', q: ['Ordne die Inseln nach Fläche.', 'Order the islands by area.'], hint: ['1 = größte', '1 = largest'], o: [
      [['Grönland', 'Greenland'], ['2,17 Mio. km²', '2.17 m km²']], [['Neuguinea', 'New Guinea'], '786.000 km²'], ['Borneo', '743.000 km²'], [['Madagaskar', 'Madagascar'], '587.000 km²'], [['Großbritannien', 'Great Britain'], '209.000 km²'],
      [['Island', 'Iceland'], '103.000 km²'], [['Irland', 'Ireland'], '84.000 km²'], [['Sizilien', 'Sicily'], '25.700 km²'], ['Mallorca', '3.600 km²'], [['Rügen', 'Rügen'], '926 km²'], ['Sylt', '99 km²']
    ] },
    { id: 'n-rank-europe-area', type: 'rank', q: ['Ordne die Länder nach Fläche.', 'Order the countries by area.'], hint: ['1 = größtes', '1 = largest'], o: [
      [['Russland', 'Russia'], ['17,1 Mio. km²', '17.1 m km²']], [['Frankreich', 'France'], ['552.000 km² (europ. Teil)', '552,000 km² (European part)']], [['Spanien', 'Spain'], '506.000 km²'], [['Schweden', 'Sweden'], '450.000 km²'], [['Deutschland', 'Germany'], '357.600 km²'],
      [['Polen', 'Poland'], '313.000 km²'], [['Rumänien', 'Romania'], '238.000 km²'], [['Griechenland', 'Greece'], '132.000 km²'], ['Portugal', '92.000 km²'], [['Schweiz', 'Switzerland'], '41.300 km²'], ['Malta', '316 km²']
    ] },
    { id: 'n-rank-wc-hosts', type: 'rank', q: ['Ordne die Gastgeber der Fußball-WM der Männer chronologisch.', 'Order the men’s World Cup hosts chronologically.'], hint: EARLY, o: [
      ['Uruguay', '1930'], [['Schweiz', 'Switzerland'], '1954'], [['Schweden', 'Sweden'], '1958'], ['Chile', '1962'], ['England', '1966'], [['Argentinien', 'Argentina'], '1978'],
      [['Spanien', 'Spain'], '1982'], [['Japan & Südkorea', 'Japan & South Korea'], '2002'], [['Südafrika', 'South Africa'], '2010'], [['Russland', 'Russia'], '2018'], [['Katar', 'Qatar'], '2022']
    ] },
    { id: 'n-rank-buildings', type: 'rank', q: ['Ordne die Bauwerke nach ihrer Fertigstellung.', 'Order the buildings by when they were completed.'], hint: EARLY, o: [
      [['Cheops-Pyramide', 'Great Pyramid of Giza'], ['ca. 2560 v. Chr.', 'c. 2560 BC']], ['Parthenon', ['438 v. Chr.', '438 BC']], [['Kolosseum', 'Colosseum'], '80'], ['Hagia Sophia', '537'], ['Taj Mahal', ['ca. 1653', 'c. 1653']],
      [['Brandenburger Tor', 'Brandenburg Gate'], '1791'], [['Freiheitsstatue', 'Statue of Liberty'], '1886'], [['Eiffelturm', 'Eiffel Tower'], '1889'], ['Empire State Building', '1931'],
      [['Opernhaus Sydney', 'Sydney Opera House'], '1973'], ['Burj Khalifa', '2010']
    ] },
    { id: 'n-rank-rulers', type: 'rank', q: ['Ordne die Herrscher nach Beginn ihrer Herrschaft.', 'Order the rulers by the start of their reign.'], hint: EARLY, o: [
      [['Alexander der Große', 'Alexander the Great'], ['336 v. Chr.', '336 BC']], ['Julius Caesar', ['49 v. Chr.', '49 BC']], ['Augustus', ['27 v. Chr.', '27 BC']], [['Karl der Große', 'Charlemagne'], '768'],
      [['Dschingis Khan', 'Genghis Khan'], '1206'], [['Ludwig XIV.', 'Louis XIV'], '1643'], [['Friedrich der Große', 'Frederick the Great'], '1740'], [['Napoleon (Kaiser)', 'Napoleon (Emperor)'], '1804'],
      [['Queen Victoria', 'Queen Victoria'], '1837'], [['Wilhelm II.', 'Wilhelm II'], '1888'], [['Elisabeth II.', 'Elizabeth II'], '1952']
    ] },
    { id: 'n-rank-composers', type: 'rank', q: ['Ordne die Komponisten nach Geburtsjahr.', 'Order the composers by year of birth.'], hint: EARLY, o: [
      ['Antonio Vivaldi', '1678'], ['Johann Sebastian Bach', '1685'], ['Joseph Haydn', '1732'], ['Wolfgang Amadeus Mozart', '1756'], ['Ludwig van Beethoven', '1770'], ['Franz Schubert', '1797'],
      [['Frédéric Chopin', 'Frédéric Chopin'], '1810'], ['Richard Wagner', '1813'], ['Johannes Brahms', '1833'], [['Pjotr Tschaikowsky', 'Pyotr Tchaikovsky'], '1840'], [['Igor Strawinsky', 'Igor Stravinsky'], '1882']
    ] },
    { id: 'n-rank-painters', type: 'rank', q: ['Ordne die Maler nach Geburtsjahr.', 'Order the painters by year of birth.'], hint: EARLY, o: [
      [['Albrecht Dürer', 'Albrecht Dürer'], '1471'], [['Raffael', 'Raphael'], '1483'], ['Rembrandt', '1606'], [['Jan Vermeer', 'Johannes Vermeer'], '1632'], ['Francisco de Goya', '1746'],
      ['Caspar David Friedrich', '1774'], ['Claude Monet', '1840'], ['Vincent van Gogh', '1853'], ['Gustav Klimt', '1862'], ['Pablo Picasso', '1881'], ['Andy Warhol', '1928']
    ] },
    { id: 'n-rank-temperatures', type: 'rank', q: ['Ordne nach Temperatur.', 'Order by temperature.'], hint: ['1 = am heißesten', '1 = hottest'], o: [
      [['Kern der Sonne', 'Core of the Sun'], ['ca. 15 Mio. °C', 'c. 15 million °C']], [['Oberfläche der Sonne', 'Surface of the Sun'], ['ca. 5.500 °C', 'c. 5,500 °C']], [['Lava', 'Lava'], ['ca. 1.100 °C', 'c. 1,100 °C']],
      [['Siedendes Wasser (Meereshöhe)', 'Boiling water (sea level)'], '100 °C'], [['Normale Körpertemperatur', 'Normal body temperature'], ['ca. 37 °C', 'c. 37 °C']], [['Zimmertemperatur', 'Room temperature'], ['ca. 20 °C', 'c. 20 °C']],
      [['Gefrierpunkt von Wasser', 'Freezing point of water'], '0 °C'], [['Gefrierfach', 'Freezer'], '−18 °C'], [['Trockeneis', 'Dry ice'], '−78 °C'], [['Flüssiger Stickstoff', 'Liquid nitrogen'], '−196 °C'],
      [['Absoluter Nullpunkt', 'Absolute zero'], '−273,15 °C']
    ] },
    { id: 'n-rank-data-units', type: 'rank', q: ['Ordne die Datenmengen nach Größe.', 'Order the units of data by size.'], hint: ['1 = kleinste', '1 = smallest'], o: [
      ['Bit', '1 Bit'], ['Byte', '8 Bit'], ['Kilobyte', '10³ Byte'], ['Megabyte', '10⁶ Byte'], ['Gigabyte', '10⁹ Byte'], ['Terabyte', '10¹² Byte'], ['Petabyte', '10¹⁵ Byte'],
      ['Exabyte', '10¹⁸ Byte'], ['Zettabyte', '10²¹ Byte'], ['Yottabyte', '10²⁴ Byte'], ['Ronnabyte', '10²⁷ Byte']
    ] },
    { id: 'n-rank-length-units', type: 'rank', q: ['Ordne die Längen.', 'Order the lengths.'], hint: ['1 = kürzeste', '1 = shortest'], o: [
      [['Mikrometer', 'Micrometre'], '0,001 mm'], [['Millimeter', 'Millimetre'], '1 mm'], [['Zentimeter', 'Centimetre'], '10 mm'], [['Zoll', 'Inch'], '2,54 cm'], [['Fuß', 'Foot'], '30,48 cm'],
      [['Meter', 'Metre'], '1 m'], [['Kilometer', 'Kilometre'], '1.000 m'], [['Meile', 'Mile'], '1.609 m'], [['Seemeile', 'Nautical mile'], '1.852 m'],
      [['Astronomische Einheit', 'Astronomical unit'], ['ca. 150 Mio. km', 'c. 150 million km']], [['Lichtjahr', 'Light year'], ['ca. 9,46 Billionen km', 'c. 9.46 trillion km']]
    ] },
    { id: 'n-rank-star-wars', type: 'rank', q: ['Ordne die Star-Wars-Kinofilme nach Erscheinen.', 'Order the Star Wars films by release.'], hint: EARLY, o: [
      [['Krieg der Sterne / Eine neue Hoffnung', 'A New Hope'], '1977'], [['Das Imperium schlägt zurück', 'The Empire Strikes Back'], '1980'], [['Die Rückkehr der Jedi-Ritter', 'Return of the Jedi'], '1983'],
      [['Die dunkle Bedrohung', 'The Phantom Menace'], '1999'], [['Angriff der Klonkrieger', 'Attack of the Clones'], '2002'], [['Die Rache der Sith', 'Revenge of the Sith'], '2005'],
      [['Das Erwachen der Macht', 'The Force Awakens'], '2015'], ['Rogue One', '2016'], [['Die letzten Jedi', 'The Last Jedi'], '2017'], [['Solo', 'Solo'], '2018'], [['Der Aufstieg Skywalkers', 'The Rise of Skywalker'], '2019']
    ] },
    { id: 'n-rank-apple', type: 'rank', q: ['Ordne die Apple-Produkte nach Erscheinen.', 'Order the Apple products by launch.'], hint: EARLY, o: [
      ['Macintosh', '1984'], ['iMac', '1998'], ['iPod', '2001'], ['iTunes Store', '2003'], ['MacBook', '2006'], ['iPhone', '2007'], ['App Store', '2008'], ['iPad', '2010'],
      ['Apple Watch', '2015'], ['AirPods', '2016'], ['Apple Vision Pro', '2024']
    ] },
    { id: 'n-rank-apps', type: 'rank', q: ['Ordne die Plattformen nach Start.', 'Order the platforms by launch.'], hint: EARLY, o: [
      ['LinkedIn', '2003'], ['Facebook', '2004'], ['YouTube', '2005'], ['Twitter', '2006'], ['WhatsApp', '2009'], ['Instagram', '2010'], ['Snapchat', '2011'], ['Tinder', '2012'],
      ['BeReal', '2020'], ['ChatGPT', '2022'], ['Threads', '2023']
    ] },
    { id: 'n-rank-distances', type: 'rank', q: ['Ordne nach Entfernung von der Erde.', 'Order by distance from Earth.'], hint: ['1 = am nächsten', '1 = closest'], o: [
      [['Mond', 'The Moon'], ['ca. 1,3 Lichtsekunden', 'c. 1.3 light seconds']], [['Sonne', 'The Sun'], ['ca. 8 Lichtminuten', 'c. 8 light minutes']], ['Jupiter', ['ca. 35–50 Lichtminuten', 'c. 35–50 light minutes']],
      [['Neptun', 'Neptune'], ['ca. 4 Lichtstunden', 'c. 4 light hours']], ['Proxima Centauri', ['4,2 Lichtjahre', '4.2 light years']], ['Sirius', ['8,6 Lichtjahre', '8.6 light years']],
      [['Wega', 'Vega'], ['25 Lichtjahre', '25 light years']], ['Aldebaran', ['65 Lichtjahre', '65 light years']], [['Polarstern', 'Polaris'], ['ca. 430 Lichtjahre', 'c. 430 light years']],
      [['Beteigeuze', 'Betelgeuse'], ['ca. 550 Lichtjahre', 'c. 550 light years']], [['Andromeda-Galaxie', 'Andromeda Galaxy'], ['2,5 Mio. Lichtjahre', '2.5 million light years']]
    ] },
    { id: 'n-rank-f1-champions', type: 'rank', q: ['Ordne die Formel-1-Weltmeister nach ihrem ersten Titel.', 'Order the Formula 1 champions by their first title.'], hint: EARLY, o: [
      ['Juan Manuel Fangio', '1951'], ['Niki Lauda', '1975'], ['Ayrton Senna', '1988'], ['Michael Schumacher', '1994'], [['Mika Häkkinen', 'Mika Häkkinen'], '1998'], ['Fernando Alonso', '2005'],
      [['Kimi Räikkönen', 'Kimi Räikkönen'], '2007'], ['Lewis Hamilton', '2008'], ['Sebastian Vettel', '2010'], ['Nico Rosberg', '2016'], ['Max Verstappen', '2021']
    ] },
    { id: 'n-rank-video-games', type: 'rank', q: ['Ordne die Videospiele nach Erscheinen.', 'Order the video games by release.'], hint: EARLY, o: [
      ['Space Invaders', '1978'], ['Pac-Man', '1980'], ['Tetris', '1984'], ['Super Mario Bros.', '1985'], ['The Legend of Zelda', '1986'], [['Pokémon Rot & Grün', 'Pokémon Red & Green'], '1996'],
      [['Die Sims', 'The Sims'], '2000'], ['World of Warcraft', '2004'], ['GTA V', '2013'], ['Fortnite', '2017'], ['Among Us', '2018']
    ] },
    { id: 'n-rank-world-cities-lat', type: 'rank', q: ['Ordne die Städte von Nord nach Süd.', 'Order the cities from north to south.'], hint: ['1 = nördlichste', '1 = northernmost'], o: [
      ['Reykjavík', '64° N'], [['Moskau', 'Moscow'], '56° N'], ['Berlin', '52° N'], [['Rom', 'Rome'], '42° N'], [['Kairo', 'Cairo'], '30° N'], ['Mumbai', '19° N'], [['Singapur', 'Singapore'], '1° N'],
      ['Nairobi', '1° S'], ['Rio de Janeiro', '23° S'], ['Sydney', '34° S'], ['Ushuaia', '55° S']
    ] },
    { id: 'n-rank-west-east', type: 'rank', q: ['Ordne die Städte von West nach Ost.', 'Order the cities from west to east.'], hint: ['1 = westlichste', '1 = westernmost'], o: [
      ['New York', '74° W'], [['Lissabon', 'Lisbon'], '9° W'], ['Madrid', '4° W'], ['Paris', ['2° O', '2° E']], ['Berlin', ['13° O', '13° E']], [['Warschau', 'Warsaw'], ['21° O', '21° E']], [['Moskau', 'Moscow'], ['38° O', '38° E']],
      ['Dubai', ['55° O', '55° E']], [['Neu-Delhi', 'New Delhi'], ['77° O', '77° E']], [['Peking', 'Beijing'], ['116° O', '116° E']], [['Tokio', 'Tokyo'], ['140° O', '140° E']]
    ] },
    { id: 'n-rank-german-cities-lat', type: 'rank', q: ['Ordne die deutschen Städte von Nord nach Süd.', 'Order the German cities from north to south.'], hint: ['1 = nördlichste', '1 = northernmost'], o: [
      ['Flensburg', '54,8° N'], ['Kiel', '54,3° N'], ['Hamburg', '53,6° N'], ['Berlin', '52,5° N'], ['Leipzig', '51,3° N'], [['Köln', 'Cologne'], '50,9° N'], ['Frankfurt am Main', '50,1° N'],
      [['Nürnberg', 'Nuremberg'], '49,5° N'], ['Stuttgart', '48,8° N'], [['München', 'Munich'], '48,1° N'], ['Garmisch-Partenkirchen', '47,5° N']
    ] },
    { id: 'n-rank-capitals-lat', type: 'rank', q: ['Ordne die Hauptstädte von Nord nach Süd.', 'Order the capitals from north to south.'], hint: ['1 = nördlichste', '1 = northernmost'], o: [
      ['Reykjavík', '64,1° N'], ['Helsinki', '60,2° N'], ['Stockholm', '59,3° N'], [['Kopenhagen', 'Copenhagen'], '55,7° N'], ['Berlin', '52,5° N'], [['Prag', 'Prague'], '50,1° N'], [['Wien', 'Vienna'], '48,2° N'],
      [['Rom', 'Rome'], '41,9° N'], ['Madrid', '40,4° N'], [['Athen', 'Athens'], '38,0° N'], ['Valletta', '35,9° N']
    ] },
    { id: 'n-rank-capital-altitude', type: 'rank', q: ['Ordne die Hauptstädte nach Höhe über dem Meer.', 'Order the capitals by altitude.'], hint: ['1 = höchstgelegene', '1 = highest'], o: [
      [['La Paz (Regierungssitz Boliviens)', 'La Paz (Bolivia’s seat of government)'], ['ca. 3.640 m', 'c. 3,640 m']], ['Quito', ['ca. 2.850 m', 'c. 2,850 m']], ['Bogotá', ['ca. 2.640 m', 'c. 2,640 m']],
      [['Addis Abeba', 'Addis Ababa'], ['ca. 2.350 m', 'c. 2,350 m']], [['Mexiko-Stadt', 'Mexico City'], ['ca. 2.240 m', 'c. 2,240 m']], ['Nairobi', ['ca. 1.800 m', 'c. 1,800 m']], ['Madrid', ['ca. 650 m', 'c. 650 m']],
      ['Bern', ['ca. 540 m', 'c. 540 m']], [['Wien', 'Vienna'], ['ca. 190 m', 'c. 190 m']], ['Berlin', ['ca. 34 m', 'c. 34 m']], ['Amsterdam', ['ca. 0 m', 'c. 0 m']]
    ] },
    { id: 'n-rank-music-media', type: 'rank', q: ['Ordne die Musikmedien und -geräte nach Erfindung bzw. Start.', 'Order the music media and devices by invention or launch.'], hint: EARLY, o: [
      [['Phonograph (Edison)', 'Phonograph (Edison)'], '1877'], [['Grammophon', 'Gramophone'], '1887'], [['Magnetophon (Tonband)', 'Magnetophon (tape recorder)'], '1935'], [['Langspielplatte (LP)', 'Long-playing record (LP)'], '1948'],
      [['Compact Cassette', 'Compact Cassette'], '1963'], [['Walkman', 'Walkman'], '1979'], ['CD', '1982'], ['MiniDisc', '1992'], [['Erster MP3-Player', 'First MP3 player'], '1998'], [['Spotify-Start', 'Spotify launch'], '2008'],
      [['Apple Music', 'Apple Music'], '2015']
    ] },
    { id: 'n-rank-space', type: 'rank', q: ['Ordne die Meilensteine der Raumfahrt chronologisch.', 'Put the spaceflight milestones in order.'], hint: EARLY, o: [
      [['Sputnik 1', 'Sputnik 1'], '1957'], [['Juri Gagarin im All', 'Yuri Gagarin in space'], '1961'], [['Apollo 11 landet auf dem Mond', 'Apollo 11 lands on the Moon'], '1969'], [['Raumstation Skylab', 'Skylab space station'], '1973'],
      [['Erster Space-Shuttle-Flug', 'First Space Shuttle flight'], '1981'], [['Hubble-Teleskop startet', 'Hubble telescope launched'], '1990'], [['Baubeginn der ISS', 'ISS construction begins'], '1998'],
      [['Rover Curiosity landet auf dem Mars', 'Curiosity rover lands on Mars'], '2012'], [['Philae landet auf einem Kometen', 'Philae lands on a comet'], '2014'], [['James-Webb-Teleskop startet', 'James Webb telescope launched'], '2021'],
      [['Artemis I umrundet den Mond', 'Artemis I orbits the Moon'], '2022']
    ] },
    { id: 'n-rank-transport', type: 'rank', q: ['Ordne die Meilensteine der Fortbewegung chronologisch.', 'Put the transport milestones in order.'], hint: EARLY, o: [
      [['Erster bemannter Heißluftballon', 'First crewed hot-air balloon'], '1783'], [['Laufmaschine von Karl Drais', 'Karl Drais’s running machine'], '1817'], [['Erste deutsche Eisenbahn (Nürnberg–Fürth)', 'First German railway (Nuremberg–Fürth)'], '1835'],
      [['Erster Zeppelin', 'First Zeppelin'], '1900'], [['Erster Motorflug der Wrights', 'Wright brothers’ first powered flight'], '1903'], [['Ford Model T', 'Ford Model T'], '1908'], [['Erster einsatzfähiger Hubschrauber (Fw 61)', 'First practical helicopter (Fw 61)'], '1936'],
      [['Erstes Düsenflugzeug (He 178)', 'First jet aircraft (He 178)'], '1939'], [['Erstflug der Concorde', 'Concorde’s first flight'], '1969'], [['ICE im Linienverkehr', 'ICE enters service'], '1991'], [['Tesla Roadster', 'Tesla Roadster'], '2008']
    ] },
    { id: 'n-rank-bond-films', type: 'rank', q: ['Ordne die James-Bond-Filme nach Erscheinen.', 'Order the James Bond films by release.'], hint: EARLY, o: [
      [['James Bond jagt Dr. No', 'Dr. No'], '1962'], ['Goldfinger', '1964'], [['Leben und sterben lassen', 'Live and Let Die'], '1973'], ['Moonraker', '1979'], ['GoldenEye', '1995'],
      [['Der Morgen stirbt nie', 'Tomorrow Never Dies'], '1997'], ['Casino Royale', '2006'], ['Skyfall', '2012'], ['Spectre', '2015'], [['Keine Zeit zu sterben', 'No Time to Die'], '2021'],
      [['Ein Quantum Trost', 'Quantum of Solace'], '2008']
    ].sort((a, b) => a[1] - b[1]) },
    { id: 'n-rank-pixar', type: 'rank', q: ['Ordne die Pixar-Filme nach Erscheinen.', 'Order the Pixar films by release.'], hint: EARLY, o: [
      ['Toy Story', '1995'], [['Das große Krabbeln', 'A Bug’s Life'], '1998'], [['Die Monster AG', 'Monsters, Inc.'], '2001'], [['Findet Nemo', 'Finding Nemo'], '2003'], [['Die Unglaublichen', 'The Incredibles'], '2004'],
      ['Cars', '2006'], ['Ratatouille', '2007'], ['WALL·E', '2008'], [['Oben', 'Up'], '2009'], [['Alles steht Kopf', 'Inside Out'], '2015'], ['Coco', '2017']
    ] },
    { id: 'n-rank-disney', type: 'rank', q: ['Ordne die Disney-Zeichentrickfilme nach Erscheinen.', 'Order the Disney animated films by release.'], hint: EARLY, o: [
      [['Schneewittchen und die sieben Zwerge', 'Snow White and the Seven Dwarfs'], '1937'], ['Pinocchio', '1940'], ['Bambi', '1942'], [['Cinderella', 'Cinderella'], '1950'], [['Dornröschen', 'Sleeping Beauty'], '1959'],
      [['Das Dschungelbuch', 'The Jungle Book'], '1967'], [['Arielle, die Meerjungfrau', 'The Little Mermaid'], '1989'], ['Aladdin', '1992'], [['Der König der Löwen', 'The Lion King'], '1994'], [['Die Eiskönigin', 'Frozen'], '2013'],
      [['Vaiana', 'Moana'], '2016']
    ] },
    { id: 'n-rank-durations', type: 'rank', q: ['Ordne nach Dauer.', 'Order by duration.'], hint: ['1 = am längsten', '1 = longest'], o: [
      [['Alter der Erde', 'Age of the Earth'], ['ca. 4,5 Mrd. Jahre', 'c. 4.5 billion years']], [['Reise des Lichts von der Andromeda-Galaxie', 'Light’s journey from the Andromeda Galaxy'], ['ca. 2,5 Mio. Jahre', 'c. 2.5 million years']],
      [['Halbwertszeit von C-14', 'Half-life of carbon-14'], ['ca. 5.730 Jahre', 'c. 5,730 years']], [['Umlaufzeit des Halleyschen Kometen', 'Orbit of Halley’s Comet'], ['ca. 76 Jahre', 'c. 76 years']],
      [['Wahlperiode des Bundestags', 'Term of the Bundestag'], ['4 Jahre', '4 years']], [['Umlauf der Erde um die Sonne', 'Earth’s orbit around the Sun'], ['365 Tage', '365 days']], [['Umlauf des Mondes um die Erde', 'Moon’s orbit around Earth'], ['ca. 27 Tage', 'c. 27 days']],
      [['Eine Erdumdrehung', 'One rotation of the Earth'], ['ca. 24 Stunden', 'c. 24 hours']], [['Fußballspiel (reguläre Spielzeit)', 'Football match (regular time)'], ['90 Minuten', '90 minutes']],
      [['Licht von der Sonne zur Erde', 'Light from the Sun to Earth'], ['ca. 8 Minuten', 'c. 8 minutes']], [['Ein Wimpernschlag', 'A blink of an eye'], ['ca. 0,1–0,4 Sekunden', 'c. 0.1–0.4 seconds']]
    ] },
    { id: 'n-rank-alcohol', type: 'rank', q: ['Ordne die Getränke nach Alkoholgehalt.', 'Order the drinks by alcohol content.'], hint: ['1 = am stärksten', '1 = strongest'], o: [
      [['Strohrum', 'Stroh rum'], ['80 %', '80 %']], [['Absinth', 'Absinthe'], ['ca. 60–70 %', 'c. 60–70 %']], [['Wodka', 'Vodka'], ['ca. 40 %', 'c. 40 %']], ['Jägermeister', '35 %'],
      [['Portwein', 'Port wine'], ['ca. 20 %', 'c. 20 %']], ['Baileys', '17 %'], [['Wein', 'Wine'], ['ca. 12 %', 'c. 12 %']], [['Bier', 'Beer'], ['ca. 5 %', 'c. 5 %']], [['Radler', 'Shandy (Radler)'], ['ca. 2,5 %', 'c. 2.5 %']],
      [['Alkoholfreies Bier', 'Alcohol-free beer'], ['unter 0,5 %', 'below 0.5 %']], [['Apfelschorle', 'Apple spritzer'], '0 %']
    ] },
    { id: 'n-rank-sizes', type: 'rank', q: ['Ordne nach Größe.', 'Order by size.'], hint: ['1 = kleinstes', '1 = smallest'], o: [
      [['Atom', 'Atom'], ['ca. 0,1 Nanometer', 'c. 0.1 nanometres']], [['Virus', 'Virus'], ['ca. 100 Nanometer', 'c. 100 nanometres']], [['Bakterium', 'Bacterium'], ['ca. 1–2 Mikrometer', 'c. 1–2 micrometres']],
      [['Rotes Blutkörperchen', 'Red blood cell'], ['ca. 7 Mikrometer', 'c. 7 micrometres']], [['Dicke eines Haars', 'Thickness of a hair'], ['ca. 0,07 mm', 'c. 0.07 mm']], [['Floh', 'Flea'], ['ca. 2 mm', 'c. 2 mm']],
      [['Maus', 'Mouse'], ['ca. 8 cm', 'c. 8 cm']], [['Mensch', 'Human'], ['ca. 1,7 m', 'c. 1.7 m']], ['Giraffe', ['ca. 5 m', 'c. 5 m']], [['Blauwal', 'Blue whale'], ['ca. 30 m', 'c. 30 m']], [['Eiffelturm', 'Eiffel Tower'], '330 m']
    ] },
    { id: 'n-rank-planet-mass', type: 'rank', q: ['Ordne die Himmelskörper nach Masse.', 'Order the bodies by mass.'], hint: ['1 = schwerster', '1 = most massive'], o: [
      ['Jupiter', ['318 Erdmassen', '318 Earth masses']], ['Saturn', ['95 Erdmassen', '95 Earth masses']], [['Neptun', 'Neptune'], ['17 Erdmassen', '17 Earth masses']], ['Uranus', ['14,5 Erdmassen', '14.5 Earth masses']],
      [['Erde', 'Earth'], ['1 Erdmasse', '1 Earth mass']], ['Venus', ['0,82 Erdmassen', '0.82 Earth masses']], ['Mars', ['0,11 Erdmassen', '0.11 Earth masses']], [['Merkur', 'Mercury'], ['0,055 Erdmassen', '0.055 Earth masses']],
      [['Ganymed', 'Ganymede'], ['0,025 Erdmassen', '0.025 Earth masses']], [['Mond', 'The Moon'], ['0,012 Erdmassen', '0.012 Earth masses']], ['Pluto', ['0,002 Erdmassen', '0.002 Earth masses']]
    ] },
    { id: 'n-rank-winter-games', type: 'rank', q: ['Ordne die Olympischen Winterspiele chronologisch.', 'Put the Winter Olympics in order.'], hint: EARLY, o: [
      ['Garmisch-Partenkirchen', '1936'], ['Squaw Valley', '1960'], ['Grenoble', '1968'], ['Sapporo', '1972'], ['Sarajevo', '1984'], ['Calgary', '1988'], ['Lillehammer', '1994'], ['Salt Lake City', '2002'],
      ['Vancouver', '2010'], ['Pyeongchang', '2018'], [['Mailand/Cortina', 'Milan/Cortina'], '2026']
    ] },

    /* ---------------- NUMBER ---------------- */
    { id: 'n-num-vertices', type: 'num', q: ['Wie viele Ecken hat der Körper?', 'How many vertices does the solid have?'], o: [
      [['Würfel', 'Cube'], 8], [['Tetraeder', 'Tetrahedron'], 4], [['Oktaeder', 'Octahedron'], 6], [['Dodekaeder', 'Dodecahedron'], 20], [['Ikosaeder', 'Icosahedron'], 12], [['Quadratische Pyramide', 'Square pyramid'], 5],
      [['Dreiecksprisma', 'Triangular prism'], 6], [['Sechseckiges Prisma', 'Hexagonal prism'], 12], [['Fünfeckiges Prisma', 'Pentagonal prism'], 10], [['Klassischer Fußball (Ikosaederstumpf)', 'Classic football (truncated icosahedron)'], 60],
      [['Quader', 'Cuboid'], 8]
    ] },
    { id: 'n-num-calendar', type: 'num', q: ['Wie viele? (Kalender und Zeit)', 'How many? (calendar and time)'], o: [
      [['Tage im Februar eines Schaltjahres', 'Days in February in a leap year'], 29], [['Kalenderwochen in einem Jahr (höchstens)', 'Calendar weeks in a year (at most)'], 53], [['Tage im Oktober', 'Days in October'], 31],
      [['Tage im September', 'Days in September'], 30], [['Adventssonntage', 'Sundays of Advent'], 4], [['Monate mit 31 Tagen', 'Months with 31 days'], 7], [['Stunden einer Woche', 'Hours in a week'], 168],
      [['Minuten eines Tages', 'Minutes in a day'], 1440], [['Sekunden einer Stunde', 'Seconds in an hour'], 3600], [['Tage eines normalen Jahres', 'Days in a common year'], 365], [['Jahre zwischen zwei Schaltjahren (meist)', 'Years between leap years (usually)'], 4]
    ] },
    { id: 'n-num-political', type: 'num', q: ['Wie viele gibt es?', 'How many are there?'], o: [
      [['Bundesländer in Österreich', 'Austrian states'], 9], [['Kantone der Schweiz', 'Swiss cantons'], 26], [['US-Bundesstaaten', 'US states'], 50], [['Provinzen Kanadas', 'Canadian provinces'], 10],
      [['Bundesstaaten Australiens', 'Australian states'], 6], [['Landesteile des Vereinigten Königreichs', 'Countries of the United Kingdom'], 4], [['UN-Mitgliedstaaten', 'UN member states'], 193],
      [['Euro-Länder (seit 2026)', 'Euro area countries (since 2026)'], 21], [['Amtssprachen der EU', 'Official languages of the EU'], 24], [['Ständige Mitglieder im UN-Sicherheitsrat', 'Permanent members of the UN Security Council'], 5],
      [['Bundesstaaten Indiens', 'States of India'], 28]
    ] },
    { id: 'n-num-points', type: 'num', q: ['Wie viele Punkte?', 'How many points?'], o: [
      [['Touchdown (American Football)', 'Touchdown (American football)'], 6], [['Field Goal (American Football)', 'Field goal (American football)'], 3], [['Versuch im Rugby Union', 'Try in rugby union'], 5],
      [['Freiwurf im Basketball', 'Free throw in basketball'], 1], [['Schwarze Kugel im Snooker', 'Black ball in snooker'], 7], [['Maximum Break im Snooker', 'Maximum break in snooker'], 147],
      [['Bullseye beim Darts', 'Bullseye in darts'], 50], [['Höchste Punktzahl mit drei Darts', 'Highest score with three darts'], 180], [['Perfektes Spiel beim Bowling', 'Perfect game in bowling'], 300],
      [['Mindestens nötige Punkte für einen Tiebreak im Tennis', 'Minimum points to win a tennis tiebreak'], 7], [['Wurf hinter der Dreierlinie (Basketball)', 'Shot from beyond the arc (basketball)'], 3]
    ] },
    { id: 'n-num-body', type: 'num', q: ['Wie viele hat der Mensch?', 'How many does a human have?'], o: [
      [['Milchzähne', 'Milk teeth'], 20], [['Halswirbel', 'Neck vertebrae'], 7], [['Rippenpaare', 'Pairs of ribs'], 12], [['Chromosomen', 'Chromosomes'], 46], [['Herzklappen', 'Heart valves'], 4],
      [['Fingerknochen einer Hand', 'Finger bones in one hand'], 14], [['Gehörknöchelchen pro Ohr', 'Ear ossicles per ear'], 3], [['Schneidezähne (Erwachsene)', 'Incisors (adults)'], 8], [['Klassische Sinne', 'Classic senses'], 5],
      [['Herzkammern', 'Heart ventricles'], 2], [['Lendenwirbel', 'Lumbar vertebrae'], 5]
    ] },
    { id: 'n-num-strings', type: 'num', q: ['Wie viele Saiten hat das Instrument (Standard)?', 'How many strings does the instrument have (standard)?'], o: [
      [['Gitarre', 'Guitar'], 6], [['Violine', 'Violin'], 4], ['Banjo', 5], ['Balalaika', 3], [['Konzertharfe', 'Concert harp'], 47], [['Mandoline', 'Mandolin'], 8], [['Kontrabass', 'Double bass'], 4],
      ['Ukulele', 4], [['Bratsche', 'Viola'], 4], [['E-Bass', 'Bass guitar'], 4], ['Cello', 4]
    ] },
    { id: 'n-num-logos', type: 'num', q: ['Wie viele? (Logos und Flaggen)', 'How many? (logos and flags)'], o: [
      [['Olympische Ringe', 'Olympic rings'], 5], [['Sterne auf der Europaflagge', 'Stars on the EU flag'], 12], [['Ringe im Audi-Logo', 'Rings in the Audi logo'], 4], [['Sterne auf der Flagge Chinas', 'Stars on China’s flag'], 5],
      [['Streifen auf der US-Flagge', 'Stripes on the US flag'], 13], [['Zacken des Mercedes-Sterns', 'Points of the Mercedes star'], 3], [['Sterne auf der Flagge Brasiliens', 'Stars on Brazil’s flag'], 27],
      [['Sterne auf der Flagge Australiens', 'Stars on Australia’s flag'], 6], [['Sterne auf der Flagge Neuseelands', 'Stars on New Zealand’s flag'], 4], [['Streifen auf der Flagge Griechenlands', 'Stripes on Greece’s flag'], 9],
      [['Sterne über dem DFB-Wappen (Männer)', 'Stars above the German FA crest (men)'], 4]
    ] },
    { id: 'n-num-years-2', type: 'num', q: ['In welchem Jahr geschah das?', 'In which year did this happen?'], o: [
      [['Schlacht bei Hastings', 'Battle of Hastings'], 1066], [['Beginn des Dreißigjährigen Kriegs', 'Start of the Thirty Years’ War'], 1618], [['Unabhängigkeitserklärung der USA', 'US Declaration of Independence'], 1776],
      [['Gründung des Deutschen Kaiserreichs', 'Founding of the German Empire'], 1871], [['Eröffnung des Eiffelturms', 'Opening of the Eiffel Tower'], 1889], [['Erste Fußball-WM', 'First FIFA World Cup'], 1930],
      [['Römische Verträge (Gründung der EWG)', 'Treaties of Rome (founding of the EEC)'], 1957], [['Erste freie Wahlen in Südafrika', 'First free elections in South Africa'], 1994], [['Pleite von Lehman Brothers', 'Collapse of Lehman Brothers'], 2008],
      [['Brexit-Referendum', 'Brexit referendum'], 2016], [['WHO erklärt Corona zur Pandemie', 'WHO declares COVID-19 a pandemic'], 2020]
    ] },
    { id: 'n-num-years-culture', type: 'num', q: ['In welchem Jahr war das? (Pop und Kultur)', 'In which year was this? (pop culture)'], o: [
      [['Erster Eurovision Song Contest', 'First Eurovision Song Contest'], 1956], [['Erster Bond-Film „James Bond jagt Dr. No“', 'First Bond film “Dr. No”'], 1962], [['Erstes Beatles-Album „Please Please Me“', 'First Beatles album “Please Please Me”'], 1963],
      [['Woodstock-Festival', 'Woodstock festival'], 1969], [['Erster „Tatort“', 'First episode of “Tatort”'], 1970], [['Nicole gewinnt den ESC mit „Ein bisschen Frieden“', 'Nicole wins Eurovision with “Ein bisschen Frieden”'], 1982],
      [['Live Aid', 'Live Aid'], 1985], [['Erste Simpsons-Folge', 'First Simpsons episode'], 1989], [['Erste Folge „Friends“', 'First episode of “Friends”'], 1994], [['Tod von Michael Jackson', 'Death of Michael Jackson'], 2009],
      [['Lena gewinnt den ESC mit „Satellite“', 'Lena wins Eurovision with “Satellite”'], 2010]
    ] },
    { id: 'n-num-story-groups', type: 'num', q: ['Wie viele sind es?', 'How many are there?'], o: [
      [['Zwerge bei Schneewittchen', 'Dwarfs in Snow White'], 7], [['Musketiere (im Titel)', 'Musketeers (in the title)'], 3], [['Gefährten im „Herrn der Ringe“', 'Members of the Fellowship of the Ring'], 9],
      [['Zwerge im „Hobbit“', 'Dwarves in “The Hobbit”'], 13], [['Apostel', 'Apostles'], 12], [['Häuser in Hogwarts', 'Houses at Hogwarts'], 4], [['Harry-Potter-Bände', 'Harry Potter books'], 7],
      [['Infinity-Steine (Marvel)', 'Infinity Stones (Marvel)'], 6], [['Bremer Stadtmusikanten', 'Town Musicians of Bremen'], 4], [['Kinder der Simpsons', 'Simpson children'], 3], [['Geißlein beim Wolf', 'Little goats in “The Wolf and the Seven Young Goats”'], 7]
    ] },
    { id: 'n-num-geography', type: 'num', q: ['Wie viele? (Geografie)', 'How many? (geography)'], o: [
      [['Länder, durch die die Donau fließt', 'Countries the Danube flows through'], 10], [['Ozeane', 'Oceans'], 5], [['Staaten in Afrika', 'Countries in Africa'], 54], [['Zeitzonen Russlands', 'Time zones in Russia'], 11],
      [['Staaten in Südamerika', 'Countries in South America'], 12], [['Nachbarländer Deutschlands', 'Countries bordering Germany'], 9], [['Nachbarländer Österreichs', 'Countries bordering Austria'], 8],
      [['Staaten in Mittelamerika', 'Countries in Central America'], 7], [['Große Seen Nordamerikas', 'Great Lakes of North America'], 5], [['Hauptinseln Hawaiis', 'Main Hawaiian islands'], 8], [['Nachbarländer der Schweiz', 'Countries bordering Switzerland'], 5]
    ] },
    { id: 'n-num-games', type: 'num', q: ['Wie viele? (Spiele)', 'How many? (games)'], o: [
      [['Figuren pro Spieler beim Schach', 'Chess pieces per player'], 16], [['Bauern pro Spieler beim Schach', 'Pawns per player in chess'], 8], [['Steine pro Spieler bei Dame', 'Pieces per player in draughts'], 12],
      [['Würfel bei Kniffel', 'Dice in Yahtzee'], 5], [['Augensumme eines Würfels', 'Sum of pips on a die'], 21], [['Steine eines Dominos (Doppel-Sechs)', 'Tiles in a double-six domino set'], 28],
      [['Felder auf dem Monopoly-Brett', 'Spaces on a Monopoly board'], 40], [['Karten beim Skat', 'Cards in a Skat deck'], 32], [['Schnittpunkte auf dem Go-Brett (19×19)', 'Points on a Go board (19×19)'], 361],
      [['Farbfelder auf einem Zauberwürfel', 'Coloured stickers on a Rubik’s Cube'], 54], [['Felder bei Tic-Tac-Toe', 'Squares in tic-tac-toe'], 9]
    ] },
    { id: 'n-num-animals', type: 'num', q: ['Wie viele? (Tiere)', 'How many? (animals)'], o: [
      [['Arme eines Kraken', 'Arms of an octopus'], 8], [['Arme und Fangarme eines Kalmars', 'Arms and tentacles of a squid'], 10], [['Arme eines Seesterns (meist)', 'Arms of a starfish (usually)'], 5],
      [['Zehen pro Fuß beim Strauß', 'Toes per foot of an ostrich'], 2], [['Höcker eines Dromedars', 'Humps of a dromedary'], 1], [['Höcker eines Trampeltiers', 'Humps of a Bactrian camel'], 2],
      [['Mägen bzw. Magenabschnitte einer Kuh', 'Stomachs (compartments) of a cow'], 4], [['Zehen pro Bein beim Pferd', 'Toes per leg of a horse'], 1], [['Flügel einer Libelle', 'Wings of a dragonfly'], 4],
      [['Flügel einer Stubenfliege', 'Wings of a housefly'], 2], [['Augen einer Honigbiene', 'Eyes of a honeybee'], 5]
    ] },
    { id: 'n-num-music', type: 'num', q: ['Wie viele? (Musik)', 'How many? (music)'], o: [
      [['Sinfonien von Beethoven', 'Beethoven symphonies'], 9], [['Nummerierte Sinfonien von Mozart', 'Numbered Mozart symphonies'], 41], [['Klavierkonzerte von Beethoven', 'Beethoven piano concertos'], 5],
      [['Halbtöne in einer Oktave', 'Semitones in an octave'], 12], [['Linien eines Notensystems', 'Lines of a musical staff'], 5], [['Musiker in einem Streichquartett', 'Players in a string quartet'], 4],
      [['Opern im „Ring des Nibelungen“', 'Operas in the “Ring Cycle”'], 4], [['Schläge pro Takt beim Walzer', 'Beats per bar in a waltz'], 3], [['Viertelnoten in einer ganzen Note', 'Quarter notes in a whole note'], 4],
      [['Stammtöne (C bis H)', 'Natural notes (C to B)'], 7], [['Saiten einer Gitarre', 'Strings on a guitar'], 6]
    ] },
    { id: 'n-num-sport', type: 'num', q: ['Wie viele? (Sport)', 'How many? (sport)'], o: [
      [['Vereine in der Bundesliga', 'Clubs in the Bundesliga'], 18], [['Vereine in der Premier League', 'Clubs in the Premier League'], 20], [['Teams bei der Fußball-WM 2026', 'Teams at the 2026 World Cup'], 48],
      [['Teams bei der EM 2024', 'Teams at Euro 2024'], 24], [['Löcher einer Golfrunde', 'Holes in a round of golf'], 18], [['Runden eines Profi-WM-Boxkampfs (max.)', 'Rounds in a pro title fight (max)'], 12],
      [['Grand-Slam-Turniere im Tennis', 'Tennis Grand Slam tournaments'], 4], [['Minuten Halbzeitpause im Fußball', 'Minutes of half-time in football'], 15], [['Minuten Verlängerung im Fußball', 'Minutes of extra time in football'], 30],
      [['Gewinnsätze im Volleyball', 'Sets needed to win in volleyball'], 3], [['Auswechslungen pro Team im Fußball', 'Substitutions per team in football'], 5]
    ] },
    { id: 'n-num-space', type: 'num', q: ['Wie viele? (Weltall)', 'How many? (space)'], o: [
      [['Planeten im Sonnensystem', 'Planets in the solar system'], 8], [['Anerkannte Zwergplaneten', 'Recognised dwarf planets'], 5], [['Monde des Mars', 'Moons of Mars'], 2], [['Bemannte Mondlandungen', 'Crewed Moon landings'], 6],
      [['Menschen, die auf dem Mond waren', 'People who have walked on the Moon'], 12], [['Nummer der ersten Apollo-Mission mit Mondlandung', 'Number of the first Apollo mission to land'], 11],
      [['Lichtminuten von der Sonne zur Erde (gerundet)', 'Light minutes from the Sun to Earth (rounded)'], 8], [['Tage eines Marsjahres (gerundet)', 'Days in a Mars year (rounded)'], 687],
      [['Offizielle Sternbilder (IAU)', 'Official constellations (IAU)'], 88], [['Tierkreiszeichen', 'Zodiac signs'], 12], [['Sterne des Großen Wagens', 'Stars of the Big Dipper'], 7]
    ] },
    { id: 'n-num-chemistry', type: 'num', q: ['Wie viele? (Chemie)', 'How many? (chemistry)'], o: [
      [['Protonen im Heliumkern', 'Protons in a helium nucleus'], 2], [['Bekannte Elemente im Periodensystem', 'Known elements in the periodic table'], 118], [['Atome in einem Wassermolekül', 'Atoms in a water molecule'], 3],
      [['pH-Wert einer neutralen Lösung', 'pH of a neutral solution'], 7], [['Siedepunkt von Wasser in °C', 'Boiling point of water in °C'], 100], [['Ordnungszahl von Wasserstoff', 'Atomic number of hydrogen'], 1],
      [['Hauptgruppen im Periodensystem', 'Main groups in the periodic table'], 8], [['Perioden im Periodensystem', 'Periods in the periodic table'], 7], [['Valenzelektronen von Kohlenstoff', 'Valence electrons of carbon'], 4],
      [['Ordnungszahl von Sauerstoff', 'Atomic number of oxygen'], 8], [['Atome in einem CO₂-Molekül', 'Atoms in a CO₂ molecule'], 3]
    ] },
    { id: 'n-num-measures', type: 'num', q: ['Wie viele? (Maße und Mengen)', 'How many? (measures)'], o: [
      [['Gramm in einem (deutschen) Pfund', 'Grams in a (German) pound'], 500], [['Zentimeter in einem Meter', 'Centimetres in a metre'], 100], [['Meter in einer Meile (gerundet)', 'Metres in a mile (rounded)'], 1609],
      [['Quadratmeter in einem Hektar', 'Square metres in a hectare'], 10000], [['Kilogramm in einer Tonne', 'Kilograms in a tonne'], 1000], [['Liter in einem Hektoliter', 'Litres in a hectolitre'], 100],
      [['Stück in einem Dutzend', 'Items in a dozen'], 12], [['Stück in einem Gros', 'Items in a gross'], 144], [['Grad im Vollkreis', 'Degrees in a full circle'], 360], [['Grad eines rechten Winkels', 'Degrees in a right angle'], 90],
      [['Sekunden in einer Minute', 'Seconds in a minute'], 60]
    ] },
    { id: 'n-num-polygons', type: 'num', q: ['Wie viele Ecken bzw. Spitzen?', 'How many corners or points?'], o: [
      [['Pentagon', 'Pentagon'], 5], [['Hexagon', 'Hexagon'], 6], [['Heptagon', 'Heptagon'], 7], [['Oktogon', 'Octagon'], 8], [['Nonagon', 'Nonagon'], 9], [['Dekagon', 'Decagon'], 10], [['Dodekagon', 'Dodecagon'], 12],
      [['Stoppschild', 'Stop sign'], 8], [['Zelle einer Bienenwabe', 'Honeycomb cell'], 6], [['Arme einer Schneeflocke', 'Arms of a snowflake'], 6], [['Spitzen eines Pentagramms', 'Points of a pentagram'], 5]
    ] },
    { id: 'n-num-germany', type: 'num', q: ['Wie viele bzw. welche Zahl? (Deutschland)', 'How many or which number? (Germany)'], o: [
      [['Bundeskanzler bisher (inkl. Friedrich Merz)', 'Chancellors so far (incl. Friedrich Merz)'], 10], [['Bundespräsidenten bisher (inkl. Steinmeier)', 'Federal Presidents so far (incl. Steinmeier)'], 12],
      [['Sitze im Bundestag (seit 2025)', 'Seats in the Bundestag (since 2025)'], 630], [['Jahre einer Wahlperiode des Bundestags', 'Years in a Bundestag term'], 4], [['Ziffern einer Postleitzahl', 'Digits in a postcode'], 5],
      [['Gesungene Strophe der Nationalhymne', 'Verse of the national anthem that is sung'], 3], [['Farben der Flagge', 'Colours of the flag'], 3], [['Wahlalter bei der Bundestagswahl', 'Voting age for the Bundestag'], 18],
      [['Notruf Feuerwehr/Rettungsdienst', 'Fire/ambulance emergency number'], 112], [['Notruf Polizei', 'Police emergency number'], 110], [['Artikel des Grundgesetzes über die Menschenwürde', 'Article of the Basic Law on human dignity'], 1]
    ] },
    { id: 'n-num-roman', type: 'num', q: ['Welche Zahl ist das?', 'Which number is this?'], o: [
      ['IX', 9], ['XIV', 14], ['XL', 40], ['L', 50], ['XC', 90], ['C', 100], ['CD', 400], ['D', 500], ['M', 1000], ['MCM', 1900], ['MMXXVI', 2026]
    ] },
    { id: 'n-num-century', type: 'num', q: ['In welchem Jahrhundert (n. Chr.) geschah das?', 'In which century (AD) did this happen?'], o: [
      [['Untergang des Weströmischen Reichs', 'Fall of the Western Roman Empire'], 5, '476'], [['Bau der Hagia Sophia', 'Hagia Sophia built'], 6, '537'], [['Hidschra Mohammeds', 'Muhammad’s Hijra'], 7, '622'],
      [['Normannische Eroberung Englands', 'Norman conquest of England'], 11, '1066'], ['Magna Carta', 13, '1215'], [['Große Pestwelle in Europa', 'Black Death in Europe'], 14, '1347–1351'], [['Kolumbus erreicht Amerika', 'Columbus reaches the Americas'], 15, '1492'],
      [['Luthers 95 Thesen', 'Luther’s 95 Theses'], 16, '1517'], [['Westfälischer Friede', 'Peace of Westphalia'], 17, '1648'], [['Französische Revolution', 'French Revolution'], 18, '1789'], [['Gründung des Deutschen Reichs', 'Founding of the German Empire'], 19, '1871']
    ] },
    { id: 'n-num-distances', type: 'num', q: ['Wie viele? (Sport und Distanzen)', 'How many? (sport and distances)'], o: [
      [['Kilometer eines Marathons (abgerundet)', 'Kilometres in a marathon (rounded down)'], 42], [['Kilometer eines Halbmarathons (abgerundet)', 'Kilometres in a half marathon (rounded down)'], 21],
      [['Meter einer Stadionrunde', 'Metres in one lap of the track'], 400], [['Meter eines olympischen Schwimmbeckens', 'Metres of an Olympic pool'], 50], [['Kilometer Radstrecke beim Ironman', 'Kilometres of the Ironman bike leg'], 180],
      [['Meter vom Elfmeterpunkt zum Tor', 'Metres from penalty spot to goal'], 11], [['Höhe des Basketballkorbs in Zentimetern', 'Height of a basketball hoop in cm'], 305], [['Etappen der Tour de France', 'Stages of the Tour de France'], 21],
      [['Gewinnsätze nötig bei Grand-Slam-Herren-Matches', 'Sets needed to win a men’s Grand Slam match'], 3], [['Pins beim Bowling', 'Pins in bowling'], 10], [['Meter beim Hürdensprint der Männer', 'Metres of the men’s sprint hurdles'], 110]
    ] }
  );
})();

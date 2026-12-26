/* made by deck-source/build.mjs – extra deck 4, German ~ English; one text = same in both languages.
 * T id | Frage | Question        label == solution; also accepted; German only ~; ~ English only ## note
 * F id | …                       label == + or - ## note
 * N id | …                       label == number ## note
 * R id | … | hint de | hint en   label # note         (in the correct order)
 * C id | …                       label == key         (keys: "ch: key | Deutsch | English | also accepted;…") */
(function (src) {
  const two = s => { const p = s.split(' ~ ').map(x => x.trim()); return p.length > 1 ? p : p[0]; };
  const also = s => { const k = s.indexOf('~'); return k < 0 ? [s] : [[s.slice(0, k).trim(), ''], ['', s.slice(k + 1).trim()]].filter(a => a[0] || a[1]); };
  const TYPE = { T: 'text', F: 'tf', N: 'num', R: 'rank', C: 'choice' };
  let c = null;
  for (const raw of src.split('\n')) {
    const line = raw.trim(); if (!line) continue;
    const h = /^([TFNRC]) ([\w-]+) \| (.+)$/.exec(line);
    if (h) {
      const p = h[3].split(' | ').map(s => s.trim());
      c = { id: h[2], type: TYPE[h[1]], q: [p[0], p[1]], o: [] };
      if (p[2]) c.hint = [p[2], p[3]];
      window.CARDS.push(c); continue;
    }
    if (line.startsWith('ch: ')) { const p = line.slice(4).split(' | '); (c.ch = c.ch || []).push([p[0], p[1], p[2], null, p[3] ? p[3].split(';').map(s => s.trim()) : []]); continue; }
    if (c.type === 'rank') { const [l, n] = line.split(' # '); c.o.push([two(l), two(n)]); continue; }
    const [body, note] = line.split(' ## '), k = body.indexOf(' == '), a = body.slice(k + 4).trim(), list = a.split(';').map(s => s.trim()).filter(Boolean);
    const o = [two(body.slice(0, k)), c.type === 'tf' ? +(a === '+') : c.type === 'num' ? +a : c.type === 'choice' ? a : [two(list[0]), ...list.slice(1).flatMap(also)]];
    if (note) o.push(two(note));
    c.o.push(o);
  }
})(`
T m-land-clue-1 | Welches Land ist gemeint? | Which country is meant?
Größter Staat ohne Zugang zum Ozean ~ Largest country with no access to the ocean == Kasachstan ~ Kazakhstan
Angkor Wat ist auf der Flagge ~ Angkor Wat is on its flag == Kambodscha ~ Cambodia; Kampuchea
Misst das „Bruttonationalglück“ ~ Measures “gross national happiness” == Bhutan
Hat seit 1948 keine Armee ~ Has had no army since 1948 == Costa Rica
Hier liegt Transsilvanien ~ Home of Transylvania == Rumänien ~ Romania; Roumania; Republik Moldau; Moldawien
Jüngster Staat der Welt (2011) ~ World’s newest country (2011) == Südsudan ~ South Sudan
Liegt ganz im Inneren von Südafrika ~ Lies entirely inside South Africa == Lesotho
Insel der Lemuren ~ Island of the lemurs == Madagaskar ~ Madagascar
Drehort von „Der Herr der Ringe“ ~ “The Lord of the Rings” was filmed here == Neuseeland ~ New Zealand; Aotearoa
Trug bis 1935 im Ausland den Namen Persien ~ Known abroad as Persia until 1935 == Iran; Islamische Republik Iran ~
Atatürk war hier der erste Präsident ~ Atatürk was its first president == Türkei ~ Turkey; Türkiye

T m-land-clue-2 | Welches Land ist gemeint? | Which country is meant?
Machu Picchu und Nazca-Linien ~ Machu Picchu and the Nazca Lines == Peru; Perú
Hier regierte Fidel Castro ~ Fidel Castro ruled here == Kuba ~ Cuba
Hier steht die blaue Stadt Chefchaouen ~ Home of the blue city of Chefchaouen == Marokko ~ Morocco
Völkermord an den Tutsi 1994 ~ Genocide of the Tutsi in 1994 == Ruanda ~ Rwanda
Sein Nationalheld heißt Skanderbeg ~ Its national hero is Skanderbeg == Albanien ~ Albania
Marco Polo diente hier Kublai Khan ~ Marco Polo served Kublai Khan here == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Tango, Pampa und Patagonien ~ Tango, pampas and Patagonia == Argentinien ~ Argentina
Das europäische Land der Fjorde ~ Europe’s land of fjords == Norwegen ~ Norway; Norge
Hier liegt Timbuktu ~ Timbuktu is here == Mali
Bollywood und Taj Mahal ~ Bollywood and the Taj Mahal == Indien ~ India; Republik Indien ~; Bharat
Der Vulkan Krakatau brach hier 1883 aus ~ The volcano Krakatoa erupted here in 1883 == Indonesien ~ Indonesia

T m-flag-clue | Zu welchem Land gehört die beschriebene Flagge? | Which country’s flag is described?
Zwei übereinanderliegende Dreiecke ~ Two stacked triangles == Nepal
Ein Sturmgewehr AK-47 ~ An AK-47 assault rifle == Mosambik ~ Mozambique; Moçambique
Eine grüne Zeder ~ A green cedar == Libanon ~ Lebanon
Roter Kreis auf grünem Grund ~ Red disc on green == Bangladesch ~ Bangladesh
Umriss der Insel und zwei Olivenzweige ~ Outline of the island and two olive branches == Zypern ~ Cyprus; Republik Zypern ~
Rad mit 24 Speichen ~ Wheel with 24 spokes == Indien ~ India; Republik Indien ~; Bharat
Schwarzer Doppeladler auf Rot ~ Black double-headed eagle on red == Albanien ~ Albania
Vorder- und Rückseite sind verschieden ~ Front and back are different == Paraguay
Goldene Sonne mit Gesicht zwischen zwei hellblauen Streifen ~ Golden sun with a face between two light blue stripes == Argentinien ~ Argentina
Dieselben Farben wie Rumänien ~ Same colours as Romania == Tschad ~ Chad
Yin und Yang mit vier Trigrammen ~ Yin and yang with four trigrams == Südkorea ~ South Korea; Korea; Republik Korea ~; ~ Republic of Korea; Süd-Korea; Nordkorea; North Korea

T m-endonyms | Welches Land nennt sich selbst so? | Which country calls itself this?
Suomi == Finnland ~ Finland
Magyarország == Ungarn ~ Hungary
Hrvatska == Kroatien ~ Croatia
Shqipëria == Albanien ~ Albania
Sakartvelo == Georgien ~ Georgia
Hajastan ~ Hayastan == Armenien ~ Armenia
Nippon == Japan
Misr == Ägypten ~ Egypt
Eesti == Estland ~ Estonia
Bharat == Indien ~ India; Republik Indien ~
Zhongguo == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC

T m-named-after | Wonach bzw. nach wem ist das Land benannt? | What or whom is the country named after?
Bolivien ~ Bolivia == Simón Bolívar; Bolívar
Kolumbien ~ Colombia == Christoph Kolumbus ~ Christopher Columbus; Kolumbus ~; ~ Columbus
Argentinien ~ Argentina == Silber ~ Silver
Venezuela == Venedig ~ Venice; Venezia; Mestre
Liberia == Freiheit ~ Freedom; ~ Liberty
Philippinen ~ Philippines == Philipp II. ~ Philip II; Philipp ~; ~ Philip; Philipp II. von Spanien ~; ~ Philip II of Spain
Marokko ~ Morocco == Marrakesch ~ Marrakesh; Marrakech
USA (das „Amerika“ darin) ~ USA (the “America” in it) == Amerigo Vespucci; Vespucci; Amerigo
Saudi-Arabien ~ Saudi Arabia == Familie Saud ~ House of Saud; Saud; Ibn Saud; Al Saud; Haus Saud ~; ~ Saud family; Königsfamilie ~; ~ Royal family
Montenegro == Schwarzer Berg ~ Black mountain; Berg ~; ~ Mountain; Schwarze Berge ~; ~ Black mountains
El Salvador == Jesus

T m-colonial | Welches europäische Land war die Kolonialmacht? | Which European country was the colonial power?
Angola == Portugal
Indonesien ~ Indonesia == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Demokratische Republik Kongo ~ DR Congo == Belgien ~ Belgium; Belgique; België
Namibia (bis 1915) ~ Namibia (until 1915) == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Philippinen (bis 1898) ~ Philippines (until 1898) == Spanien ~ Spain; Königreich Spanien ~; España
Vietnam == Frankreich ~ France; Französische Republik ~
Libyen ~ Libya == Italien ~ Italy; Italia
Pakistan == Vereinigtes Königreich ~ United Kingdom
Suriname == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Brasilien ~ Brazil == Portugal
Senegal == Frankreich ~ France; Französische Republik ~

T m-spoken-here | In welchem Land wird die Sprache vor allem gesprochen? | In which country is the language mainly spoken?
Tagalog == Philippinen ~ Philippines; Die Philippinen; The Philippines
Amharisch ~ Amharic == Äthiopien ~ Ethiopia; Eritrea
Guaraní == Paraguay
Urdu == Pakistan; Indien ~; ~ India
Singhalesisch ~ Sinhala == Sri Lanka
Māori == Neuseeland ~ New Zealand; Aotearoa
Afrikaans == Südafrika ~ South Africa; Republik Südafrika ~; RSA; Süd-Afrika; Eswatini; Swasiland; Swaziland; Namibia
Bengalisch ~ Bengali == Bangladesch ~ Bangladesh; Indien ~; ~ India
Khmer (Sprache) ~ Khmer (language) == Kambodscha ~ Cambodia; Kampuchea
Farsi == Iran; Islamische Republik Iran ~; Persien ~; ~ Persia
Katalanisch ~ Catalan == Spanien ~ Spain; Königreich Spanien ~; España; Andorra

T m-cities-3 | In welchem Land liegen diese Städte? | In which country are these cities?
Izmir, Bursa, Antalya == Türkei ~ Turkey; Türkiye
Medellín, Cali, Cartagena == Kolumbien ~ Colombia; Columbia
Lahore, Karatschi, Peschawar ~ Lahore, Karachi, Peshawar == Pakistan
Osaka, Nagoya, Sapporo == Japan; Nippon
Split, Rijeka, Zadar == Kroatien ~ Croatia; Hrvatska
Durban, Port Elizabeth, Bloemfontein == Südafrika ~ South Africa; Republik Südafrika ~; RSA; Süd-Afrika; Eswatini; Swasiland; Swaziland
Porto, Braga, Coimbra == Portugal
Haifa, Eilat, Beerscheba ~ Haifa, Eilat, Beersheba == Israel; Palästina; Palestine
Łódź, Posen, Stettin ~ Łódź, Poznań, Szczecin == Polen ~ Poland; Polska
Malmö, Göteborg, Uppsala ~ Malmö, Gothenburg, Uppsala == Schweden ~ Sweden; Sverige
Guadalajara, Puebla, Tijuana == Mexiko ~ Mexico; México

T m-territories | Zu welchem Staat gehört das Gebiet? | Which country does the territory belong to?
Puerto Rico == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Réunion == Frankreich ~ France; Französische Republik ~
Aruba == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Gibraltar == Vereinigtes Königreich ~ United Kingdom
Macau == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Osterinsel ~ Easter Island == Chile
Galápagos-Inseln ~ Galápagos Islands == Ecuador; Ekuador; Equador
Tahiti == Frankreich ~ France; Französische Republik ~
Ceuta == Spanien ~ Spain; Königreich Spanien ~; España
Färöer ~ Faroe Islands == Dänemark ~ Denmark; Danmark
Kaliningrad == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation

T m-producers | Welches Land produziert am meisten davon? | Which country produces the most of it?
Kaffee ~ Coffee == Brasilien ~ Brazil; Brasil
Kakao ~ Cocoa == Elfenbeinküste ~ Ivory Coast; ~ Côte d’Ivoire; ~ Cote d Ivoire
Vanille ~ Vanilla == Madagaskar ~ Madagascar
Olivenöl ~ Olive oil == Spanien ~ Spain; Königreich Spanien ~; España
Ahornsirup ~ Maple syrup == Kanada ~ Canada; Québec ~; ~ Quebec
Tee ~ Tea == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Kork ~ Cork == Portugal
Haselnüsse ~ Hazelnuts == Türkei ~ Turkey; Türkiye
Kupfer ~ Copper == Chile
Palmöl ~ Palm oil == Indonesien ~ Indonesia
Safran ~ Saffron == Iran; Islamische Republik Iran ~; Persien ~; ~ Persia

T m-microstates | Welcher Kleinstaat ist gemeint? | Which tiny country is meant?
Formel 1 mitten in der Stadt ~ Formula 1 right through the city == Monaco
Die Schweizergarde bewacht es ~ Guarded by the Swiss Guard == Vatikanstadt ~ Vatican City; Vatikan; Vatican
Zwischen Österreich und der Schweiz ~ Between Austria and Switzerland == Liechtenstein; Fürstentum Liechtenstein ~
Republik ganz im Inneren von Italien, nicht der Vatikan ~ Republic inside Italy, not the Vatican == San Marino
Regiert von einem Bischof und Frankreichs Präsident ~ Headed by a bishop and France’s president == Andorra
Letztes Großherzogtum der Welt ~ The world’s last grand duchy == Luxemburg ~ Luxembourg; Lëtzebuerg
Insel des Johanniterordens mit Hauptstadt Valletta ~ Island of the Knights, capital Valletta == Malta
Dort ist Kaugummi verkaufen verboten ~ Selling chewing gum is banned here == Singapur ~ Singapore
Flachstes Land der Welt, lauter Atolle ~ World’s flattest country, all atolls == Malediven ~ Maldives
Wurde durch Phosphat aus Vogelkot reich ~ Got rich from phosphate == Nauru
Verdient an der Internet-Endung .tv ~ Earns money from .tv web addresses == Tuvalu

F m-two-languages | Hat das Land mehr als eine Amtssprache? | Does the country have more than one official language?
Belgien ~ Belgium == + ## Niederländisch, Französisch, Deutsch ~ Dutch, French, German
Finnland ~ Finland == + ## Finnisch, Schwedisch ~ Finnish, Swedish
Irland ~ Ireland == + ## Irisch, Englisch ~ Irish, English
Kanada ~ Canada == + ## Englisch, Französisch ~ English, French
Singapur ~ Singapore == + ## vier Sprachen ~ four languages
Afghanistan == + ## Paschtu, Dari ~ Pashto, Dari
Japan == -
Ungarn ~ Hungary == -
Brasilien ~ Brazil == -
Dänemark ~ Denmark == -
Ägypten ~ Egypt == -

F m-commonwealth | Ist Mitglied im Commonwealth? | Is it a member of the Commonwealth?
Indien ~ India == +
Malta == +
Zypern ~ Cyprus == +
Mosambik ~ Mozambique == + ## war portugiesische Kolonie ~ a former Portuguese colony
Ruanda ~ Rwanda == + ## seit 2009 ~ since 2009
Jamaika ~ Jamaica == +
Irland ~ Ireland == - ## trat 1949 aus ~ left in 1949
Philippinen ~ Philippines == -
USA == -
Ägypten ~ Egypt == -
Nepal == -

F m-french-colony | War das Land früher Kolonie oder Protektorat Frankreichs? | Was the country once a French colony or protectorate?
Kambodscha ~ Cambodia == +
Haiti == +
Algerien ~ Algeria == +
Laos == +
Mali == +
Tunesien ~ Tunisia == +
Thailand == - ## nie eine Kolonie ~ never a colony
Kenia ~ Kenya == - ## britische Kolonie ~ British colony
Angola == - ## portugiesische Kolonie ~ Portuguese colony
Indonesien ~ Indonesia == - ## niederländische Kolonie ~ Dutch colony
Philippinen ~ Philippines == - ## spanisch, dann amerikanisch ~ Spanish, then American

F m-soviet | Gehörte zur Sowjetunion? | Was it part of the Soviet Union?
Estland ~ Estonia == +
Moldau ~ Moldova == +
Kasachstan ~ Kazakhstan == +
Aserbaidschan ~ Azerbaijan == +
Belarus == +
Tadschikistan ~ Tajikistan == +
Mongolei ~ Mongolia == -
Bulgarien ~ Bulgaria == -
Afghanistan == -
Finnland ~ Finland == -
Polen ~ Poland == -

F m-yugoslavia | Gehörte zu Jugoslawien? | Was it part of Yugoslavia?
Slowenien ~ Slovenia == +
Kroatien ~ Croatia == +
Bosnien und Herzegowina ~ Bosnia and Herzegovina == +
Nordmazedonien ~ North Macedonia == +
Montenegro == +
Albanien ~ Albania == -
Bulgarien ~ Bulgaria == -
Rumänien ~ Romania == -
Griechenland ~ Greece == -
Ungarn ~ Hungary == -
Slowakei ~ Slovakia == - ## Tschechoslowakei ~ Czechoslovakia

F m-dollar | Zahlt man dort mit Dollar (eigenem oder US-Dollar)? | Do people pay in dollars there (their own or US)?
Australien ~ Australia == +
Singapur ~ Singapore == +
Ecuador == + ## US-Dollar ~ US dollar
Jamaika ~ Jamaica == +
Namibia == +
El Salvador == + ## US-Dollar ~ US dollar
Mexiko ~ Mexico == - ## Peso
Philippinen ~ Philippines == - ## Peso
Malaysia == - ## Ringgit
Südafrika ~ South Africa == - ## Rand
Peru == - ## Sol

F m-schengen | Gehört zum Schengen-Raum? | Is it in the Schengen Area?
Schweiz ~ Switzerland == +
Norwegen ~ Norway == +
Island ~ Iceland == +
Kroatien ~ Croatia == + ## seit 2023 ~ since 2023
Rumänien ~ Romania == + ## ganz seit 2025 ~ fully since 2025
Estland ~ Estonia == +
Irland ~ Ireland == -
Vereinigtes Königreich ~ United Kingdom == -
Serbien ~ Serbia == -
Albanien ~ Albania == -
Türkei ~ Turkey == -

F m-border-russia | Grenzt an Russland? | Does it border Russia?
Norwegen ~ Norway == +
Polen ~ Poland == + ## Gebiet Kaliningrad ~ Kaliningrad region
Lettland ~ Latvia == +
Aserbaidschan ~ Azerbaijan == +
Nordkorea ~ North Korea == +
Mongolei ~ Mongolia == +
Schweden ~ Sweden == -
Rumänien ~ Romania == -
Moldau ~ Moldova == -
Usbekistan ~ Uzbekistan == -
Armenien ~ Armenia == -

F m-border-brazil | Grenzt an Brasilien? | Does it border Brazil?
Bolivien ~ Bolivia == +
Kolumbien ~ Colombia == +
Suriname == +
Peru == +
Uruguay == +
Venezuela == +
Chile == -
Ecuador == -
Panama == -
Nicaragua == -
Trinidad und Tobago ~ Trinidad and Tobago == -

F m-border-austria | Grenzt an Österreich? | Does it border Austria?
Slowenien ~ Slovenia == +
Slowakei ~ Slovakia == +
Ungarn ~ Hungary == +
Liechtenstein == +
Italien ~ Italy == +
Tschechien ~ Czechia == +
Kroatien ~ Croatia == -
Polen ~ Poland == -
Frankreich ~ France == -
Serbien ~ Serbia == -
Rumänien ~ Romania == -

F m-red-white-blue | Besteht die Flagge nur aus Rot, Weiß und Blau? | Is its flag only red, white and blue?
Norwegen ~ Norway == +
Tschechien ~ Czechia == +
Thailand == +
Kuba ~ Cuba == +
Island ~ Iceland == +
Niederlande ~ Netherlands == +
Finnland ~ Finland == - ## Weiß und Blau ~ white and blue
Estland ~ Estonia == - ## Blau, Schwarz, Weiß ~ blue, black, white
Ungarn ~ Hungary == - ## Rot, Weiß, Grün ~ red, white, green
Griechenland ~ Greece == - ## Blau und Weiß ~ blue and white
Lettland ~ Latvia == - ## Dunkelrot und Weiß ~ dark red and white

R m-density | Ordne die Länder nach Bevölkerungsdichte. | Order the countries by population density. | 1 = kleinste | 1 = lowest
Mongolei ~ Mongolia # 2/km²
Australien ~ Australia # 4/km²
Russland ~ Russia # 9/km²
Norwegen ~ Norway # 15/km²
USA # 37/km²
Spanien ~ Spain # 97/km²
Deutschland ~ Germany # 240/km²
Niederlande ~ Netherlands # 530/km²
Bangladesch ~ Bangladesh # 1300/km²
Singapur ~ Singapore # 8000/km²
Monaco # 19000/km²

R m-microstates-area | Ordne die Kleinstaaten nach Fläche. | Order the small countries by area. | 1 = kleinste | 1 = smallest
Vatikanstadt ~ Vatican City # 0,5 km² ~ 0.5 km²
Monaco # 2 km²
Nauru # 21 km²
San Marino # 61 km²
Liechtenstein # 160 km²
Malediven ~ Maldives # 300 km²
Andorra # 468 km²
Singapur ~ Singapore # 735 km²
Luxemburg ~ Luxembourg # 2.586 km² ~ 2,586 km²
Zypern ~ Cyprus # 9.250 km² ~ 9,250 km²
Montenegro # 13.800 km² ~ 13,800 km²

R m-independence | Ordne die Länder nach dem Jahr ihrer Unabhängigkeit. | Order the countries by year of independence. | 1 = am frühesten | 1 = earliest
USA # 1776
Haiti # 1804
Brasilien ~ Brazil # 1822
Finnland ~ Finland # 1917
Indien ~ India # 1947
Ghana # 1957
Algerien ~ Algeria # 1962
Angola # 1975
Namibia # 1990
Osttimor ~ East Timor # 2002
Südsudan ~ South Sudan # 2011

R m-africa-pop | Ordne die afrikanischen Länder nach Einwohnerzahl. | Order the African countries by population. | 1 = kleinste | 1 = smallest
Seychellen ~ Seychelles # 0,1 Mio. ~ 0.1 million
Botswana # 2,5 Mio. ~ 2.5 million
Tunesien ~ Tunisia # 12 Mio. ~ 12 million
Senegal # 18 Mio. ~ 18 million
Ghana # 34 Mio. ~ 34 million
Uganda # 50 Mio. ~ 50 million
Südafrika ~ South Africa # 64 Mio. ~ 64 million
Demokratische Republik Kongo ~ DR Congo # 109 Mio. ~ 109 million
Ägypten ~ Egypt # 117 Mio. ~ 117 million
Äthiopien ~ Ethiopia # 132 Mio. ~ 132 million
Nigeria # 233 Mio. ~ 233 million

N m-neighbours | Wie viele Nachbarländer hat das Land? | How many neighbouring countries does it have?
Deutschland ~ Germany == 9
Österreich ~ Austria == 8
Schweiz ~ Switzerland == 5
Italien ~ Italy == 6 ## mit San Marino und dem Vatikan ~ including San Marino and the Vatican
Polen ~ Poland == 7
China == 14
Brasilien ~ Brazil == 10
Portugal == 1
Tschechien ~ Czechia == 4
Mongolei ~ Mongolia == 2
Thailand == 4

N m-flag-stars | Wie viele Sterne sind auf der Flagge? | How many stars are on the flag?
Brasilien ~ Brazil == 27
Venezuela == 8
Kap Verde ~ Cape Verde == 10
Honduras == 5
Philippinen ~ Philippines == 3
Panama == 2
Tadschikistan ~ Tajikistan == 7
Australien ~ Australia == 6
Singapur ~ Singapore == 5
Neuseeland ~ New Zealand == 4
Slowenien ~ Slovenia == 3

C m-africa-part | Nord, Süd, West oder Ost: In welchem Teil Afrikas liegt das Land? | North, south, west or east: in which part of Africa is the country?
ch: n | Nordafrika | North Africa | Norden;North;Nord
ch: s | Südliches Afrika | Southern Africa | Süden;South;Süd
ch: w | Westafrika | West Africa | Westen;West
ch: e | Ostafrika | East Africa | Osten;East;Ost
Marokko ~ Morocco == n
Tunesien ~ Tunisia == n
Algerien ~ Algeria == n
Ghana == w
Senegal == w
Liberia == w
Kenia ~ Kenya == e
Tansania ~ Tanzania == e
Somalia == e
Botswana == s
Lesotho == s

T m-former-names | Welches Land hieß früher so? | Which country used to be called this?
Siam == Thailand
Ceylon == Sri Lanka
Persien ~ Persia == Iran; Islamische Republik Iran ~
Kampuchea == Kambodscha ~ Cambodia
Zaire == Demokratische Republik Kongo ~ DR Congo; Kongo ~; ~ Congo; DR Kongo ~; ~ Democratic Republic of the Congo; Kongo-Kinshasa
Rhodesien ~ Rhodesia == Simbabwe ~ Zimbabwe; Sambia ~; ~ Zambia
Abessinien ~ Abyssinia == Äthiopien ~ Ethiopia; Eritrea
Swasiland ~ Swaziland == Eswatini
Obervolta ~ Upper Volta == Burkina Faso
Dahomey == Benin
Französisch-Sudan ~ French Sudan == Mali

T m-euro-coins | Aus welchem Land kommt die Euromünze mit diesem Motiv? | Which country’s euro coin shows this?
Harfe ~ Harp == Irland ~ Ireland; Republik Irland ~; ~ Republic of Ireland; Éire
Bundesadler ~ Federal eagle == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Wolfgang Amadeus Mozart == Österreich ~ Austria; Republik Österreich ~
Leonardos Mann im Kreis ~ Leonardo’s Vitruvian Man == Italien ~ Italy; Italia
Eule der Athene ~ Athena’s owl == Griechenland ~ Greece; Hellenische Republik ~; Hellas
Miguel de Cervantes == Spanien ~ Spain; Königreich Spanien ~; España
Baum mit „Liberté, Égalité, Fraternité“ ~ Tree with “Liberté, Égalité, Fraternité” == Frankreich ~ France; Französische Republik ~
Zwei fliegende Schwäne ~ Two swans in flight == Finnland ~ Finland; Suomi
Landkarte und das Wort „Eesti“ ~ Map outline with the word “Eesti” == Estland ~ Estonia
Schachbrettmuster, darauf ein Marder ~ Chequerboard with a marten == Kroatien ~ Croatia; Hrvatska
Königliches Siegel von 1144 ~ Royal seal from 1144 == Portugal

T m-three-words-country | Drei Stichwörter, ein Land: Welches? | Three clues, one country: which?
Fjorde, Lachs, a-ha ~ Fjords, salmon, a-ha == Norwegen ~ Norway; Norge
Sushi, Manga, Kirschblüten ~ Sushi, manga, cherry blossom == Japan; Nippon
Ahornsirup, Eishockey, Québec ~ Maple syrup, ice hockey, Quebec == Kanada ~ Canada
Samba, Copacabana, Pelé == Brasilien ~ Brazil; Brasil
Uhren, Schokolade, Banken ~ Watches, chocolate, banks == Schweiz ~ Switzerland; Suisse; Svizzera
Flamenco, Paella, Real Madrid ~ Flamenco, paella, Real Madrid == Spanien ~ Spain; Königreich Spanien ~; España
Pyramiden, Nil, Kamele ~ Pyramids, Nile, camels == Ägypten ~ Egypt; Sudan ~
Kängurus, Outback, Great Barrier Reef ~ Kangaroos, outback, Great Barrier Reef == Australien ~ Australia
IKEA, ABBA, Pippi Langstrumpf ~ IKEA, ABBA, Pippi Longstocking == Schweden ~ Sweden; Sverige
Guinness, Kobolde, grüne Hügel ~ Guinness, leprechauns, green hills == Irland ~ Ireland; Republik Irland ~; ~ Republic of Ireland; Éire
Tacos, Mariachi, Maya-Ruinen ~ Tacos, mariachi, Mayan ruins == Mexiko ~ Mexico; México

T m-city-clue-1 | Welche Stadt ist gemeint? | Which city is meant?
Der Vesuv bedroht sie, die Pizza Margherita ist von hier ~ Vesuvius looms over it, pizza Margherita was born here == Neapel ~ Naples; Napoli
War von 1961 bis 1989 durch eine Mauer geteilt ~ A wall divided it from 1961 to 1989 == Berlin
Heilig für Juden, Christen und Muslime ~ Holy to Jews, Christians and Muslims == Jerusalem
Copacabana und Zuckerhut ~ Copacabana and Sugarloaf Mountain == Rio de Janeiro; Rio
Brannte 1666 fast völlig ab ~ Almost entirely burned down in 1666 == London; Londres
Ziel der Pilger auf der Haddsch ~ Destination of the hajj pilgrimage == Mekka ~ Mecca
Kleine Meerjungfrau, Tivoli und Nyhavn ~ Little Mermaid, Tivoli and Nyhavn == Kopenhagen ~ Copenhagen; København
Trams, Fado und der Torre de Belém ~ Trams, fado and Belém Tower == Lissabon ~ Lisbon; Lisboa
Gaudís Stadt am Meer ~ Gaudí’s city by the sea == Barcelona
Mozarts Geburtsort ~ Mozart’s birthplace == Salzburg
Hieß früher Edo ~ Formerly called Edo == Tokio ~ Tokyo

T m-city-clue-2 | Welche Stadt ist gemeint? | Which city is meant?
Heimat der Beatles ~ Home of the Beatles == Liverpool
Shakespeares „Romeo und Julia“ spielt hier ~ Setting of Shakespeare’s “Romeo and Juliet” == Verona
Auf diese Stadt fiel die erste Atombombe ~ The first atomic bomb was dropped on it == Hiroshima; Hiroschima
Der Schiefe Turm steht hier ~ Home of the Leaning Tower == Pisa
Die Akropolis thront über ihr ~ The Acropolis towers above it == Athen ~ Athens; Athina
Hier wurde John F. Kennedy erschossen ~ John F. Kennedy was shot here == Dallas
Italiens Hauptstadt der Mode ~ Italy’s capital of fashion == Mailand ~ Milan; Milano
Der Tafelberg überragt sie ~ Table Mountain rises above it == Kapstadt ~ Cape Town
Kreml und Basilius-Kathedrale ~ The Kremlin and Saint Basil’s Cathedral == Moskau ~ Moscow; Moskva
Karneval mit Masken und Gondeln ~ Masked carnival and gondolas == Venedig ~ Venice; Venezia; Mestre
Hier tagt der Internationale Gerichtshof ~ Seat of the International Court of Justice == Den Haag ~ The Hague; Haag; Hague

T m-city-clue-us | Welche Stadt in den USA ist gemeint? | Which US city is meant?
Ford, General Motors und Motown ~ Ford, General Motors and Motown == Detroit
Jazz, Mardi Gras und Hurrikan Katrina ~ Jazz, Mardi Gras and Hurricane Katrina == New Orleans
Hauptstadt der Country-Musik ~ Capital of country music == Nashville
„… , wir haben ein Problem“ ~ “… , we have a problem” == Houston
Tee landete 1773 im Hafen ~ Tea was dumped in its harbour in 1773 == Boston
Hier wurde 1776 die Unabhängigkeit erklärt ~ Independence was declared here in 1776 == Philadelphia; Philly
Sitz von Coca-Cola, Olympia 1996 ~ Home of Coca-Cola, 1996 Olympics == Atlanta
Space Needle und Grunge ~ Space Needle and grunge == Seattle
Hauptstadt der Mormonen ~ Headquarters of the Mormon Church == Salt Lake City
Alcatraz, Cable Cars und Nebel ~ Alcatraz, cable cars and fog == San Francisco; SF; Frisco
Kasinos in der Wüste ~ Casinos in the desert == Las Vegas

T m-museum-city | In welcher Stadt steht das Museum? | In which city is the museum?
Eremitage ~ Hermitage == Sankt Petersburg ~ Saint Petersburg; St. Petersburg; Petrograd; Leningrad
Guggenheim-Museum aus Titan ~ Guggenheim Museum clad in titanium == Bilbao
Vasa-Museum ~ Vasa Museum == Stockholm
Albertina == Wien ~ Vienna
Deutsches Museum == München ~ Munich
Tate Modern == London; Londres
MoMA == New York; New York City; NYC; NY
Smithsonian == Washington, D.C.; Washington
Topkapı-Palast ~ Topkapı Palace == Istanbul; Konstantinopel; Constantinople
Pergamonmuseum ~ Pergamon Museum == Berlin
Anne-Frank-Haus ~ Anne Frank House == Amsterdam

T m-concert-halls | In welcher Stadt steht das Opern- bzw. Konzerthaus? | In which city is the opera house or concert hall?
Scala ~ La Scala == Mailand ~ Milan; Milano
La Fenice == Venedig ~ Venice; Venezia; Mestre
Semperoper == Dresden
Carnegie Hall == New York; New York City; NYC; NY
Royal Albert Hall == London; Londres
Bolschoi-Theater ~ Bolshoi Theatre == Moskau ~ Moscow; Moskva
Elbphilharmonie == Hamburg
Gewandhaus == Leipzig
Musikverein == Wien ~ Vienna
Palais Garnier == Paris
Opernhaus mit den weißen Muscheln ~ Opera house with the white shells == Sydney

T m-squares | In welcher Stadt ist der Platz? | In which city is the square?
Trafalgar Square == London; Londres
Roter Platz ~ Red Square == Moskau ~ Moscow; Moskva
Tiananmen-Platz ~ Tiananmen Square == Peking ~ Beijing
Taksim-Platz ~ Taksim Square == Istanbul; Konstantinopel; Constantinople
Wenzelsplatz ~ Wenceslas Square == Prag ~ Prague; Praha
Puerta del Sol == Madrid
Syntagma-Platz ~ Syntagma Square == Athen ~ Athens; Athina
Alexanderplatz == Berlin
Djemaa el Fna ~ Jemaa el-Fnaa == Marrakesch ~ Marrakesh
Zócalo == Mexiko-Stadt ~ Mexico City; Ciudad de México; Mexiko City; CDMX
Stephansplatz == Wien ~ Vienna

T m-streets | In welcher Stadt ist die Straße? | In which city is the street?
Abbey Road == London; Londres
Reeperbahn == Hamburg
La Rambla == Barcelona
Bourbon Street == New Orleans
Lombard Street mit acht Haarnadelkurven ~ Lombard Street with eight hairpin bends == San Francisco; SF; Frisco
Fifth Avenue == New York; New York City; NYC; NY
Champs-Élysées == Paris
Newski-Prospekt ~ Nevsky Prospect == Sankt Petersburg ~ Saint Petersburg; St. Petersburg; Petrograd; Leningrad
Via Dolorosa == Jerusalem
Getreidegasse == Salzburg
Mariahilfer Straße == Wien ~ Vienna

T m-region-capitals | Wie heißt die Hauptstadt der Region? | What is the capital of the region?
Katalonien ~ Catalonia == Barcelona
Toskana ~ Tuscany == Florenz ~ Florence; Firenze
Sizilien ~ Sicily == Palermo
Schottland ~ Scotland == Edinburgh; Edinburg
Wales == Cardiff
Nordirland ~ Northern Ireland == Belfast
Andalusien ~ Andalusia == Sevilla ~ Seville
Grönland ~ Greenland == Nuuk; Godthåb
Sardinien ~ Sardinia == Cagliari
Lombardei ~ Lombardy == Mailand ~ Milan; Milano
Korsika ~ Corsica == Ajaccio

T m-building-clue-1 | Welches Bauwerk ist gemeint? | Which structure is meant?
Märchenschloss von Ludwig II. ~ Fairy-tale castle of Ludwig II of Bavaria == Neuschwanstein; Schloss Neuschwanstein ~; ~ Neuschwanstein Castle
Hier kämpften Gladiatoren ~ Gladiators fought here == Kolosseum ~ Colosseum; Amphitheater ~; ~ Amphitheatre
Steinkreis in Südengland ~ Stone circle in southern England == Stonehenge
Mausoleum für die Lieblingsfrau eines Großmoguls ~ Mausoleum for a Mughal emperor’s favourite wife == Taj Mahal; Tadsch Mahal
Höchstes Gebäude der Welt ~ Tallest building in the world == Burj Khalifa; Burdsch Chalifa
Erst Kirche, dann Moschee, dann Museum, wieder Moschee ~ Church, then mosque, museum and mosque again == Hagia Sophia
Neun Kugeln aus Stahl in Brüssel ~ Nine steel spheres in Brussels == Atomium
Geschenk Frankreichs an die USA ~ France’s gift to the USA == Freiheitsstatue ~ Statue of Liberty
Maurische Festung in Granada ~ Moorish fortress in Granada == Alhambra
Gaudís unvollendete Kirche ~ Gaudí’s unfinished church == Sagrada Família; Sagrada Familia
Über 20.000 km Stein gegen Reitervölker aus dem Norden ~ Over 20,000 km of stone against northern horsemen == Chinesische Mauer ~ Great Wall of China; Große Mauer ~; ~ Great Wall

T m-architects | Wer hat das Bauwerk entworfen? | Who designed the building?
Sagrada Família in Barcelona == Antoni Gaudí; Gaudí
Glaspyramide des Louvre ~ Glass pyramid of the Louvre == I. M. Pei; Pei; Ieoh Ming Pei
Guggenheim-Museum in Bilbao ~ Guggenheim Museum in Bilbao == Frank Gehry; Gehry
Haus über dem Wasserfall in Pennsylvania ~ House over a waterfall in Pennsylvania == Frank Lloyd Wright; Wright; Lloyd Wright
Glaskuppel des Reichstags in Berlin ~ Glass dome of the Reichstag in Berlin == Norman Foster; Foster
Regierungsbauten von Brasília ~ Government buildings of Brasília == Oscar Niemeyer; Niemeyer
Bauhaus-Gebäude in Dessau ~ Bauhaus building in Dessau == Walter Gropius; Gropius
St Paul’s Cathedral in London == Christopher Wren; Wren
Kuppel des Doms von Florenz ~ Dome of Florence Cathedral == Filippo Brunelleschi; Brunelleschi
Villa Savoye bei Paris ~ Villa Savoye near Paris == Le Corbusier; Corbusier
Müllverbrennung Spittelau in Wien ~ Spittelau incineration plant in Vienna == Friedensreich Hundertwasser; Hundertwasser

T m-german-city-names | Wie heißt die Stadt auf Deutsch? | What is the city’s German name?
Wrocław == Breslau
Brno == Brünn
Ljubljana == Laibach
Bratislava == Preßburg ~ Pressburg
Poznań == Posen
Sibiu == Hermannstadt
Sopron == Ödenburg
Cluj-Napoca == Klausenburg
Trento == Trient
Liberec == Reichenberg
Zagreb == Agram

F m-is-capital | Ist die Stadt die Hauptstadt ihres Landes? | Is the city the capital of its country?
Ottawa == +
Rabat == +
Abuja == +
Canberra == +
Hanoi == +
Auckland == - ## Wellington
Toronto == - ## Ottawa
Istanbul == - ## Ankara
Casablanca == - ## Rabat
Dubai == - ## Abu Dhabi
Lagos == - ## Abuja

F m-million-cities | Hat die Stadt mehr als eine Million Einwohner? (ohne Umland) | Does the city proper have over a million people?
Köln ~ Cologne == +
Prag ~ Prague == +
Mailand ~ Milan == +
Warschau ~ Warsaw == +
Birmingham (England) == +
München ~ Munich == +
Amsterdam == - ## rund 930.000 ~ about 930,000
Zürich ~ Zurich == - ## rund 440.000 ~ about 440,000
Lissabon ~ Lisbon == - ## rund 570.000 ~ about 570,000
Kopenhagen ~ Copenhagen == - ## rund 660.000 ~ about 660,000
Frankfurt am Main ~ Frankfurt == - ## rund 770.000 ~ about 770,000

F m-by-the-sea | Liegt die Stadt am Meer? | Is the city on the sea?
Casablanca == +
Helsinki == +
Lima == +
Mumbai == +
Dublin == +
Tel Aviv == +
Turin == -
Sevilla ~ Seville == -
Marrakesch ~ Marrakesh == -
Bogotá == -
Delhi == -

F m-culture-capital | War schon Kulturhauptstadt Europas? | Has it been a European Capital of Culture?
Graz == + ## 2003
Linz == + ## 2009
Essen (Ruhrgebiet) ~ Essen (Ruhr area) == + ## 2010
Weimar == + ## 1999
Liverpool == + ## 2008
Marseille == + ## 2013
Wien ~ Vienna == -
München ~ Munich == -
Hamburg == -
Zürich ~ Zurich == -
Köln ~ Cologne == -

F m-has-metro | Hat die Stadt eine U-Bahn? | Does the city have a metro?
Nürnberg ~ Nuremberg == +
Lausanne == +
Helsinki == +
Lissabon ~ Lisbon == +
Kopenhagen ~ Copenhagen == +
Turin == +
Zürich ~ Zurich == -
Dublin == -
Dresden == -
Salzburg == -
Reykjavík ~ Reykjavik == -

F m-in-barcelona | Steht in Barcelona? | Is it in Barcelona?
Park Güell == +
Casa Batlló == +
Camp Nou == +
Sagrada Família == +
Casa Milà == +
Alhambra == - ## Granada
Prado-Museum ~ Prado Museum == - ## Madrid
Königspalast (Palacio Real) ~ Royal Palace (Palacio Real) == - ## Madrid
Mezquita ~ Mosque–Cathedral == - ## Córdoba
Kathedrale mit dem Grab von Kolumbus ~ Cathedral with Columbus’s tomb == - ## Sevilla ~ Seville
Stadt der Künste und der Wissenschaften ~ City of Arts and Sciences == - ## Valencia

F m-in-new-york | Steht in New York? | Is it in New York?
Flatiron Building == +
Chrysler Building == +
Grand Central Terminal == +
Rockefeller Center == +
The High Line == +
Yankee Stadium == +
Willis Tower == - ## Chicago
Space Needle == - ## Seattle
Fenway Park == - ## Boston
Capitol == - ## Washington
Alcatraz == - ## San Francisco

F m-in-vienna | Steht in Wien? | Is it in Vienna?
Schloss Schönbrunn ~ Schönbrunn Palace == +
Hofburg == +
Karlskirche == +
Belvedere == +
Spanische Hofreitschule ~ Spanish Riding School == +
Riesenrad im Prater ~ Giant Ferris wheel in the Prater == +
Goldenes Dachl ~ Golden Roof == - ## Innsbruck
Festung Hohensalzburg ~ Hohensalzburg Fortress == - ## Salzburg
Schloss Mirabell ~ Mirabell Palace == - ## Salzburg
Schloss Sanssouci ~ Sanssouci Palace == - ## Potsdam
Karlsbrücke ~ Charles Bridge == - ## Prag ~ Prague

R m-city-pop | Ordne die Städte nach Einwohnerzahl (ohne Umland). | Order the cities by population (city proper). | 1 = kleinste | 1 = smallest
Zürich ~ Zurich # 0,4 Mio. ~ 0.4 million
Amsterdam # 0,9 Mio. ~ 0.9 million
München ~ Munich # 1,5 Mio. ~ 1.5 million
Barcelona # 1,7 Mio. ~ 1.7 million
Paris # 2,1 Mio. ~ 2.1 million
Rom ~ Rome # 2,7 Mio. ~ 2.7 million
Madrid # 3,4 Mio. ~ 3.4 million
Berlin # 3,7 Mio. ~ 3.7 million
Sankt Petersburg ~ Saint Petersburg # 5,6 Mio. ~ 5.6 million
London # 9 Mio. ~ 9 million
Moskau ~ Moscow # 13 Mio. ~ 13 million

R m-city-founded | Ordne die Städte nach ihrer Gründung. | Order the cities by when they were founded. | 1 = am frühesten | 1 = earliest
Rom ~ Rome # 753 v. Chr. (Sage) ~ 753 BC (legend)
Marseille # um 600 v. Chr. ~ c. 600 BC
London # um 47 n. Chr. ~ c. AD 47
München ~ Munich # 1158
Berlin # 1237
Helsinki # 1550
New York # 1624
Sankt Petersburg ~ Saint Petersburg # 1703
Washington # 1790
Canberra # 1913
Brasília # 1960

R m-from-berlin | Ordne die Städte nach Luftlinie von Berlin. | Order the cities by distance from Berlin. | 1 = am nächsten | 1 = nearest
Prag ~ Prague # 280 km
Kopenhagen ~ Copenhagen # 355 km
Wien ~ Vienna # 520 km
Zürich ~ Zurich # 670 km
Paris # 880 km
Rom ~ Rome # 1.180 km ~ 1,180 km
Madrid # 1.870 km ~ 1,870 km
Kairo ~ Cairo # 2.890 km ~ 2,890 km
New York # 6.390 km ~ 6,390 km
Tokio ~ Tokyo # 8.920 km ~ 8,920 km
Sydney # 16.100 km ~ 16,100 km

N m-city-numbers | Städte und Bauwerke: Wie viele? | Cities and landmarks: how many?
Bezirke von Wien ~ Districts of Vienna == 23
Arrondissements von Paris ~ Arrondissements of Paris == 20
Stadtbezirke (Boroughs) von New York ~ Boroughs of New York == 5
Bezirke von Berlin ~ Districts of Berlin == 12
Hügel, auf denen Rom erbaut wurde ~ Hills Rome was built on == 7
Pferde auf dem Brandenburger Tor ~ Horses on the Brandenburg Gate == 4
Stockwerke des Empire State Building ~ Floors of the Empire State Building == 102
Höhe des Eiffelturms in Metern ~ Height of the Eiffel Tower in metres == 330
Stockwerke des Turms von Pisa ~ Storeys of the Tower of Pisa == 8
Zifferblätter von Big Ben ~ Clock faces of Big Ben == 4
Säulen am Brandenburger Tor ~ Columns of the Brandenburg Gate == 12

T m-three-words-city | Drei Stichwörter, eine Stadt: Welche? | Three clues, one city: which?
Grachten, Fahrräder, Anne Frank ~ Canals, bicycles, Anne Frank == Amsterdam
Gondeln, Tauben, Karneval ~ Gondolas, pigeons, carnival == Venedig ~ Venice; Venezia; Mestre
Jazz, Mardi Gras, Hurrikan Katrina ~ Jazz, Mardi Gras, Hurricane Katrina == New Orleans
Rote Busse, Themse, Big Ben ~ Red buses, Thames, Big Ben == London; Londres
Casinos, Wüste, schnelle Hochzeiten ~ Casinos, desert, quick weddings == Las Vegas
Fado, gelbe Straßenbahn, Tejo ~ Fado, yellow trams, Tagus == Lissabon ~ Lisbon; Lisboa
Kreml, Lenin, Bolschoi ~ Kremlin, Lenin, Bolshoi == Moskau ~ Moscow; Moskva
Thermalbäder, Paprika, Kettenbrücke ~ Thermal baths, paprika, Chain Bridge == Budapest
Akropolis, Sokrates, Olympia 1896 ~ Acropolis, Socrates, 1896 Olympics == Athen ~ Athens; Athina
Basar, Bosporus, zwei Kontinente ~ Bazaar, Bosphorus, two continents == Istanbul; Konstantinopel; Constantinople
Hollywood, Palmen, Stau auf zwölf Spuren ~ Hollywood, palm trees, twelve-lane traffic jams == Los Angeles; Malibu; LA; Santa Monica

T m-geo-terms-1 | Geografie: Welcher Begriff ist gemeint? | Geography: which term is it?
Grüne Stelle mit Wasser in der Wüste ~ Green spot with water in the desert == Oase ~ Oasis
Heiße Quelle, die Wasser in die Luft schießt ~ Hot spring that shoots water into the air == Geysir ~ Geyser
Ringförmiges Korallenriff mit Lagune ~ Ring-shaped coral reef with a lagoon == Atoll
Langer, schmaler Meeresarm zwischen Bergen ~ Long narrow sea inlet between mountains == Fjord
Fächerförmige Flussmündung ~ Fan-shaped river mouth == Delta; Flussdelta ~; ~ River delta
Trennt Nord- und Südhalbkugel ~ Divides the northern and southern hemispheres == Äquator ~ Equator
Inselgruppe ~ Group of islands == Archipel ~ Archipelago
Boden in Sibirien, der nie ganz auftaut ~ Ground in Siberia that never fully thaws == Permafrost; Dauerfrostboden; Permafrostboden
Fließt ganz langsam durchs Gebirge und schmilzt weg ~ Flows very slowly down mountains and is melting away == Gletscher ~ Glacier; Ferner ~; Kees ~
Land, das an drei Seiten vom Meer umgeben ist ~ Land with the sea on three sides == Halbinsel ~ Peninsula
Täglicher Wechsel des Meeresspiegels ~ Daily rise and fall of the sea == Gezeiten ~ Tides; Tide; Ebbe und Flut ~; ~ High and low tide; Tiden ~

T m-geo-terms-2 | Naturphänomene: Was ist gemeint? | Natural phenomena: what is it?
Riesenwelle nach einem Seebeben ~ Giant wave after an undersea earthquake == Tsunami
Schneemassen stürzen den Hang hinunter ~ Masses of snow rush down a slope == Lawine ~ Avalanche; Schneelawine
Kreisender Sog im Wasser ~ Swirling pull of water == Strudel ~ Whirlpool; Mahlstrom ~; ~ Maelstrom; Wirbel ~; ~ Vortex
Zapfen, die von der Höhlendecke hängen ~ They hang from cave ceilings == Stalaktiten ~ Stalactites; Stalaktit ~; ~ Stalactite; Tropfsteine ~; ~ Dripstones
Geschmolzenes Gestein unter der Erde ~ Molten rock below the ground == Magma
Hoher Eisblock, der im Meer schwimmt ~ Tall block of ice floating in the sea == Eisberg ~ Iceberg
Sieben Farben am Himmel, wenn Sonne auf Tropfen trifft ~ Seven colours in the sky when sun meets drops == Regenbogen ~ Rainbow
Sandhügel, vom Wind geformt ~ Sand hill shaped by the wind == Düne ~ Dune; Sanddüne ~; ~ Sand dune
Wird mit der Richterskala gemessen ~ Measured on the Richter scale == Erdbeben ~ Earthquake; Beben ~; ~ Quake
Mittsommer am Nordkap: Es wird nie dunkel ~ Midsummer at the North Cape: it never gets dark == Mitternachtssonne ~ Midnight sun; Polartag ~; ~ Polar day; Weiße Nächte ~; ~ White nights
Bäume an tropischen Küsten, stehen auf Stelzwurzeln ~ Coastal trees standing on stilt roots == Mangroven ~ Mangroves; Mangrove

T m-mountain-clue | Welcher Berg ist gemeint? | Which mountain is it?
Auf der Toblerone zu sehen ~ Shown on Toblerone == Matterhorn
Begrub 79 n. Chr. Pompeji ~ Buried Pompeii in AD 79 == Vesuv ~ Vesuvius
Zweithöchster Berg der Welt ~ Second-highest mountain in the world == K2; Chogori
Hier strandete angeblich die Arche Noah ~ Noah’s Ark is said to have landed here == Ararat
Heiliger roter Fels in Australien ~ Sacred red rock in Australia == Uluru; Ayers Rock
Moses erhielt hier die Zehn Gebote ~ Moses received the Ten Commandments here == Sinai ~ Mount Sinai; Berg Sinai ~; Horeb
Seine Nordwand ist berüchtigt ~ Its north face is notorious == Eiger
Vier Präsidentenköpfe aus Stein ~ Four presidents’ heads in stone == Mount Rushmore; Rushmore
Größter Vulkan auf Sizilien ~ Largest volcano in Sicily == Ätna ~ Etna; Mount Etna
Legte 2010 Europas Flugverkehr lahm ~ Grounded Europe’s flights in 2010 == Eyjafjallajökull; Eyjafjalla; Eyjafjallajokull
Einzeln stehender Riese in Tansania ~ Free-standing giant in Tanzania == Kilimandscharo ~ Kilimanjaro; Kibo; Uhuru Peak

T m-island-clue | Welche Insel ist gemeint? | Which island is it?
Hier starb Napoleon ~ Napoleon died here == St. Helena ~ Saint Helena
Heimat des Minotaurus ~ Home of the Minotaur == Kreta ~ Crete
Partyinsel der Balearen ~ Party island in the Balearics == Ibiza
Hier war Nelson Mandela eingesperrt ~ Nelson Mandela was imprisoned here == Robben Island; Robbeninsel
Steinköpfe namens Moai ~ Stone heads called moai == Osterinsel ~ Easter Island; Rapa Nui
Weiße Häuser mit blauen Kuppeln über einem Vulkankrater ~ White houses and blue domes above a volcanic crater == Santorin ~ Santorini; Thira ~; ~ Thera
Seit 1974 geteilt, Hauptstadt Nikosia ~ Divided since 1974, capital Nicosia == Zypern ~ Cyprus; Republik Zypern ~
Charles Darwin untersuchte hier Finken ~ Charles Darwin studied finches here == Galápagos; Galapagos-Inseln ~; ~ Galapagos Islands
Wall Street und Broadway liegen darauf ~ Wall Street and Broadway are on it == Manhattan
Napoleons erstes Exil, vor der Toskana ~ Napoleon’s first exile, off Tuscany == Elba
Blaue Grotte vor Neapel ~ Blue Grotto off Naples == Capri

T m-river-clue | Welcher Fluss ist gemeint? | Which river is it?
Heiliger Fluss der Hindus ~ Sacred river of the Hindus == Ganges
Cäsar überschritt ihn: „Der Würfel ist gefallen“ ~ Caesar crossed it: “The die is cast” == Rubikon ~ Rubicon
Formte den Grand Canyon ~ Carved the Grand Canyon == Colorado
In ihm wurde Jesus getauft ~ Jesus was baptised in it == Jordan ~ Jordan River
Fließt durch zehn Länder ins Schwarze Meer ~ Flows through ten countries to the Black Sea == Donau ~ Danube; Duna
Stürzt die Victoriafälle hinunter ~ Plunges over Victoria Falls == Sambesi ~ Zambezi
Der Loreley-Felsen ragt über ihm auf ~ The Lorelei rock rises above it == Rhein ~ Rhine
Tom Sawyer und Huckleberry Finn leben an ihm ~ Tom Sawyer and Huckleberry Finn live by it == Mississippi
Längster Fluss Europas ~ Longest river in Europe == Wolga ~ Volga
Die Drei-Schluchten-Talsperre staut ihn ~ Dammed by the Three Gorges Dam == Jangtse ~ Yangtze; Jangtsekiang
Kriegsfilm von 1957 über seine Brücke ~ 1957 war film about its bridge == Kwai; River Kwai

T m-lake-clue | Welcher See ist gemeint? | Which lake is it?
Schottischer See mit berühmtem Ungeheuer ~ Scottish lake with a famous monster == Loch Ness
Tiefster See der Welt ~ Deepest lake in the world == Baikalsee ~ Lake Baikal; Baikal
Zwischen Deutschland, Österreich und der Schweiz ~ Between Germany, Austria and Switzerland == Bodensee ~ Lake Constance; ~ Constance
Hoch in den Anden zwischen Peru und Bolivien ~ High in the Andes between Peru and Bolivia == Titicacasee ~ Lake Titicaca; Titicaca
Größter See Afrikas ~ Largest lake in Africa == Victoriasee ~ Lake Victoria; Victoria; Viktoriasee
Größter See Italiens ~ Largest lake in Italy == Gardasee ~ Lake Garda; Garda
George Clooney hat hier eine Villa ~ George Clooney has a villa here == Comer See ~ Lake Como; ~ Como
Einst viertgrößter See der Erde, heute fast ausgetrocknet ~ Once the fourth-largest, now almost dried up == Aralsee ~ Aral Sea; Aral
Ungarns „Meer“ ~ Hungary’s “sea” == Plattensee ~ Lake Balaton; Balaton
Montreux und Lausanne liegen an ihm ~ Montreux and Lausanne are on its shore == Genfer See ~ Lake Geneva; Lac Léman; Genfersee
Salzigster „See“, in dem man nicht untergeht ~ So salty that you cannot sink == Totes Meer ~ Dead Sea

T m-sea-clue | Welches Meer bzw. welcher Meeresteil ist gemeint? | Which sea or part of the ocean is it?
Moses teilte es ~ Moses parted it == Rotes Meer ~ Red Sea; Golf von Akaba; Gulf of Aqaba
Zwischen Italien und Kroatien ~ Between Italy and Croatia == Adria ~ Adriatic Sea; Adriatisches Meer; Adriatic; Mediterranean; The Med
Zwischen Griechenland und der Türkei ~ Between Greece and Turkey == Ägäis ~ Aegean Sea; Ägäisches Meer ~; ~ Aegean
Meer der Piraten und Bacardi-Inseln ~ Sea of the famous pirates == Karibisches Meer ~ Caribbean Sea; Karibik; Caribbean
Größter Ozean der Erde ~ Largest ocean on Earth == Pazifik ~ Pacific Ocean; Pazifischer Ozean ~; ~ Pacific; Stiller Ozean
Finnland, Polen und Estland liegen an ihr ~ Finland, Poland and Estonia lie on it == Ostsee ~ Baltic Sea; Stettiner Haff ~; ~ Szczecin Lagoon; Baltic; Oderhaff; Oder Lagoon; Baltisches Meer; Pommersche Bucht
Meer ohne Küste, voller Braunalgen ~ Sea without a coast, full of brown algae == Sargassosee ~ Sargasso Sea; Sargasso
Kleines Meer bei Istanbul ~ Small sea near Istanbul == Marmarameer ~ Sea of Marmara; Marmara
Odessa und Sotschi liegen an ihm ~ Odesa and Sochi lie on it == Schwarzes Meer ~ Black Sea
Kleinster Ozean, oft zugefroren ~ Smallest ocean, often frozen == Arktischer Ozean ~ Arctic Ocean; Arktis ~; ~ Arctic; Nordpolarmeer
Zwischen Australien und Neuseeland ~ Between Australia and New Zealand == Tasmansee ~ Tasman Sea; Tasman; Tasmanische See

T m-coasts | In welchem Land liegt die Küste bzw. Bucht? | In which country is the coast or bay?
Costa Brava == Spanien ~ Spain; Königreich Spanien ~; España
Algarve == Portugal
Amalfiküste ~ Amalfi Coast == Italien ~ Italy; Italia
Côte d’Azur ~ French Riviera == Frankreich ~ France; Französische Republik ~
Dalmatien ~ Dalmatia == Kroatien ~ Croatia; Hrvatska
Skelettküste ~ Skeleton Coast == Namibia
Goldküste ~ Gold Coast == Australien ~ Australia
Halong-Bucht ~ Ha Long Bay == Vietnam
Malabarküste ~ Malabar Coast == Indien ~ India; Republik Indien ~; Bharat
Türkische Riviera um Antalya und Alanya ~ Riviera around Antalya and Alanya == Türkei ~ Turkey; Türkiye
Big Sur == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika

T m-capes | In welchem Land liegt das Kap? | In which country is the cape?
Kap der Guten Hoffnung ~ Cape of Good Hope == Südafrika ~ South Africa; Republik Südafrika ~; RSA; Süd-Afrika; Eswatini; Swasiland; Swaziland
Nordkap ~ North Cape == Norwegen ~ Norway; Norge
Kap Hoorn ~ Cape Horn == Chile
Cape Canaveral == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Cabo da Roca == Portugal
Kap Finisterre ~ Cape Finisterre == Spanien ~ Spain; Königreich Spanien ~; España
Kap Arkona ~ Cape Arkona == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Kap Sounion ~ Cape Sounion == Griechenland ~ Greece; Hellenische Republik ~; Hellas
Cape York == Australien ~ Australia
Cabo San Lucas == Mexiko ~ Mexico; México
Kap Farvel ~ Cape Farewell (Arctic) == Grönland ~ Greenland; Dänemark ~; ~ Denmark

T m-river-source | In welchem Land entspringt der Fluss? | In which country does the river rise?
Rhein ~ Rhine == Schweiz ~ Switzerland; Suisse; Svizzera
Donau ~ Danube == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Elbe == Tschechien ~ Czechia; Tschechische Republik ~; ~ Czech Republic; Tschechei ~; Tschechoslowakei; Czechoslovakia
Weichsel ~ Vistula == Polen ~ Poland; Polska
Ganges == Indien ~ India; Republik Indien ~; Bharat
Amazonas ~ Amazon == Peru; Perú
Tajo ~ Tagus == Spanien ~ Spain; Königreich Spanien ~; España
Po == Italien ~ Italy; Italia
Seine == Frankreich ~ France; Französische Republik ~
Blauer Nil ~ Blue Nile == Äthiopien ~ Ethiopia; Eritrea
Wolga ~ Volga == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation

F m-canaries | Gehört zu den Kanarischen Inseln? | Is it one of the Canary Islands?
Teneriffa ~ Tenerife == +
Lanzarote == +
La Gomera == +
El Hierro == +
La Palma == +
Fuerteventura == +
Madeira == - ## Portugal
Ibiza == - ## Balearen ~ Balearics
Menorca == - ## Balearen ~ Balearics
São Miguel == - ## Azoren ~ Azores
Boa Vista == - ## Kap Verde ~ Cape Verde

F m-greek-islands | Gehört die Insel zu Griechenland? | Does the island belong to Greece?
Rhodos ~ Rhodes == +
Korfu ~ Corfu == +
Mykonos == +
Kos == +
Lesbos == +
Naxos == +
Zypern ~ Cyprus == -
Capri == - ## Italien ~ Italy
Hvar == - ## Kroatien ~ Croatia
Gozo == - ## Malta
Lampedusa == - ## Italien ~ Italy

F m-longer-than-rhine | Ist der Fluss länger als der Rhein (1.230 km)? | Is the river longer than the Rhine (1,230 km)?
Indus == + ## 3.180 km ~ 3,180 km
Dnepr ~ Dnieper == + ## 2.200 km ~ 2,200 km
Euphrat ~ Euphrates == + ## 2.800 km ~ 2,800 km
Orinoco == + ## 2.140 km ~ 2,140 km
Donau ~ Danube == + ## 2.850 km ~ 2,850 km
Themse ~ Thames == - ## 346 km
Elbe == - ## 1.094 km ~ 1,094 km
Seine == - ## 777 km
Tiber == - ## 405 km
Loire == - ## 1.006 km ~ 1,006 km
Tajo ~ Tagus == - ## 1.007 km ~ 1,007 km

F m-danube-tributary | Ist ein Nebenfluss der Donau? | Is it a tributary of the Danube?
Inn == +
Isar == +
Save ~ Sava == +
Drau ~ Drava == +
Theiß ~ Tisza == +
Enns == +
Main == - ## Rhein ~ Rhine
Mosel ~ Moselle == - ## Rhein ~ Rhine
Moldau ~ Vltava == - ## Elbe
Neckar == - ## Rhein ~ Rhine
Etsch ~ Adige == - ## Adria ~ Adriatic Sea

F m-earth-facts | Unsere Erde: Stimmt das? | Our Earth: is it true?
Die Antarktis ist eine Wüste ~ Antarctica is a desert == + ## Es fällt kaum Niederschlag ~ there is hardly any precipitation
Russland hat mehr Fläche als der Pluto ~ Russia has a larger area than Pluto == - ## Knapp nicht, 17,1 zu 17,8 Mio. km² ~ just under: 17.1 vs 17.8 million km²
Der Himalaya wächst noch ~ The Himalayas are still growing == +
Der Chimborazo-Gipfel ist am weitesten vom Erdmittelpunkt entfernt ~ Chimborazo’s peak is farthest from the Earth’s centre == +
Grönland ist größtenteils von Eis bedeckt ~ Greenland is mostly covered in ice == + ## rund 80 % ~ about 80%
Das Tote Meer liegt unter dem Meeresspiegel ~ The Dead Sea lies below sea level == +
Am Nordpol gibt es Festland unter dem Eis ~ There is land under the ice at the North Pole == - ## Nur Meer ~ only ocean
Die Sahara ist größer als Australien ~ The Sahara is bigger than Australia == + ## rund 9 Mio. km² ~ about 9 million km²
Der Panamakanal verläuft auf Meereshöhe ~ The Panama Canal is at sea level == - ## Schleusen heben die Schiffe 26 m ~ locks lift ships 26 m
Europa und Afrika trennen an der engsten Stelle 140 km ~ Europe and Africa are 140 km apart at the closest point == - ## 14 km
Die Erde ist eine perfekte Kugel ~ The Earth is a perfect sphere == - ## An den Polen abgeplattet ~ flattened at the poles

R m-europe-peaks | Ordne die Berge Europas nach Höhe. | Order the European mountains by height. | 1 = kleinste | 1 = lowest
Monte Solaro (Capri) # 589 m
Brocken # 1.141 m ~ 1,141 m
Vesuv ~ Vesuvius # 1.281 m ~ 1,281 m
Feldberg (Schwarzwald) ~ Feldberg (Black Forest) # 1.493 m ~ 1,493 m
Schneekoppe ~ Sněžka # 1.603 m ~ 1,603 m
Olymp ~ Mount Olympus # 2.918 m ~ 2,918 m
Ätna ~ Etna # ca. 3.400 m ~ c. 3,400 m
Mulhacén (Sierra Nevada) # 3.479 m ~ 3,479 m
Großglockner # 3.798 m ~ 3,798 m
Dufourspitze (Monte Rosa) # 4.634 m ~ 4,634 m
Mont Blanc # 4.806 m ~ 4,806 m

R m-lake-depth | Ordne die Seen nach Tiefe. | Order the lakes by depth. | 1 = kleinste | 1 = lowest
Neusiedler See ~ Lake Neusiedl # 2 m
Plattensee ~ Lake Balaton # 12 m
Victoriasee ~ Lake Victoria # 80 m
Loch Ness # 230 m
Bodensee ~ Lake Constance # 251 m
Gardasee ~ Lake Garda # 346 m
Comer See ~ Lake Como # 425 m
Crater Lake (USA) # 594 m
Kaspisches Meer ~ Caspian Sea # 1.025 m ~ 1,025 m
Tanganjikasee ~ Lake Tanganyika # 1.470 m ~ 1,470 m
Baikalsee ~ Lake Baikal # 1.642 m ~ 1,642 m

R m-land-and-sea | Ordne die Kontinente, Inseln und Ozeane nach Fläche. | Order the continents, islands and oceans by area. | 1 = kleinste | 1 = smallest
Grönland ~ Greenland # 2,2 Mio. km² ~ 2.2 m km²
Australien ~ Australia # 7,7 Mio. km² ~ 7.7 m km²
Europa ~ Europe # 10,5 Mio. km² ~ 10.5 m km²
Antarktis ~ Antarctica # 14 Mio. km² ~ 14 m km²
Südamerika ~ South America # 17,8 Mio. km² ~ 17.8 m km²
Nordamerika ~ North America # 24,7 Mio. km² ~ 24.7 m km²
Afrika ~ Africa # 30,4 Mio. km² ~ 30.4 m km²
Asien ~ Asia # 44,6 Mio. km² ~ 44.6 m km²
Indischer Ozean ~ Indian Ocean # 71 Mio. km² ~ 71 m km²
Atlantik ~ Atlantic Ocean # 85 Mio. km² ~ 85 m km²
Pazifik ~ Pacific Ocean # 165 Mio. km² ~ 165 m km²

R m-eruptions | Ordne die Vulkanausbrüche chronologisch. | Order the volcanic eruptions by date. | 1 = am frühesten | 1 = earliest
Santorin (Minoische Eruption) ~ Santorini (Minoan eruption) # um 1600 v. Chr. ~ c. 1600 BC
Vesuv (Pompeji) ~ Vesuvius (Pompeii) # 79 n. Chr. ~ AD 79
Laki, Island ~ Laki, Iceland # 1783
Tambora („Jahr ohne Sommer“ danach) ~ Tambora (before the “year without a summer”) # 1815
Krakatau ~ Krakatoa # 1883
Mont Pelée, Martinique ~ Mount Pelée, Martinique # 1902
Mount St. Helens, USA # 1980
Nevado del Ruiz, Kolumbien ~ Nevado del Ruiz, Colombia # 1985
Pinatubo, Philippinen ~ Pinatubo, Philippines # 1991
Eyjafjallajökull # 2010
Hunga Tonga # 2022

R m-islands-north | Ordne die Inseln von Nord nach Süd. | Order the islands from north to south. | 1 = nördlichste | 1 = northernmost
Spitzbergen ~ Spitsbergen # 78° N
Island ~ Iceland # 65° N
Gotland # 57° N
Irland ~ Ireland # 53° N
Korsika ~ Corsica # 42° N
Kreta ~ Crete # 35° N
Teneriffa ~ Tenerife # 28° N
Kuba ~ Cuba # 22° N
Sri Lanka # 7° N
Madagaskar ~ Madagascar # 19° S
Tasmanien ~ Tasmania # 42° S

N m-earth-numbers | Unsere Erde in Zahlen | Our Earth in numbers
Höhe des Mount Everest in Metern ~ Height of Mount Everest in metres == 8849
Umfang am Äquator in Kilometern ~ Circumference at the Equator in km == 40075
Breitengrad des Nordpols ~ Latitude of the North Pole == 90
Anteil der Erdoberfläche unter Wasser in Prozent ~ Share of the surface under water, in per cent == 71
Große Seen in Nordamerika ~ Great Lakes of North America == 5
Länder, durch die die Donau fließt ~ Countries the Danube flows through == 10
Unabhängige Staaten in Südamerika ~ Independent countries in South America == 12
Staaten in Afrika (UN-Mitglieder) ~ Countries in Africa (UN members) == 54
Hauptinseln von Hawaii ~ Main islands of Hawaii == 8
Kontinente (Nord- und Südamerika getrennt) ~ Continents (North and South America apart) == 7
Grad, um die sich die Erde pro Stunde dreht ~ Degrees the Earth turns per hour == 15

C m-ranges-continent | Auf welchem Kontinent liegt das Gebirge? | On which continent is the mountain range?
ch: eu | Europa | Europe
ch: as | Asien | Asia
ch: af | Afrika | Africa
ch: na | Nordamerika | North America
ch: sa | Südamerika | South America
ch: au | Australien | Australia
Karpaten ~ Carpathians == eu
Atlas ~ Atlas Mountains == af
Appalachen ~ Appalachians == na
Hindukusch ~ Hindu Kush == as
Anden ~ Andes == sa
Drakensberge ~ Drakensberg == af
Great Dividing Range == au
Altai == as
Karakorum ~ Karakoram == as
Sierra Nevada mit dem Yosemite ~ Sierra Nevada with Yosemite == na
Apennin ~ Apennines == eu

C m-rocks | Magma-, Sediment- oder metamorphes Gestein: Was ist es? | Igneous, sedimentary or metamorphic: which type of rock is it?
ch: i | Magmatisch (aus Magma) | Igneous (from magma) | Magmatisch;Magma;Magmagestein;Magmatit;Igneous;Vulkanisch;Volcanic
ch: s | Sedimentgestein | Sedimentary | Sediment;Ablagerung
ch: m | Metamorph (umgewandelt) | Metamorphic (transformed) | Metamorph;Metamorphic
Granit ~ Granite == i
Basalt == i
Obsidian == i
Bimsstein ~ Pumice == i
Marmor ~ Marble == m
Schiefer (Dachschiefer) ~ Slate == m
Gneis ~ Gneiss == m
Kalkstein ~ Limestone == s
Sandstein ~ Sandstone == s
Kreide ~ Chalk == s
Quarzit ~ Quartzite == m

T m-volcano-countries | In welchem Land liegt der Vulkan? | Which country is the volcano in?
Ätna ~ Etna == Italien ~ Italy; Italia
Fuji == Japan; Nippon
Popocatépetl == Mexiko ~ Mexico; México
Krakatau ~ Krakatoa == Indonesien ~ Indonesia
Eyjafjallajökull == Island ~ Iceland
Mount St. Helens == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Ruapehu == Neuseeland ~ New Zealand; Aotearoa
Ararat == Türkei ~ Turkey; Türkiye
Kljutschewskaja Sopka ~ Klyuchevskaya Sopka == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Santorin ~ Santorini == Griechenland ~ Greece; Hellenische Republik ~; Hellas
Teide == Spanien ~ Spain; Königreich Spanien ~; España

T m-national-parks | In welchem Land liegt der Nationalpark? | Which country is the national park in?
Yellowstone == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Triglav == Slowenien ~ Slovenia
Hohe Tauern == Österreich ~ Austria; Republik Österreich ~
Kilimandscharo ~ Kilimanjaro == Tansania ~ Tanzania; Sansibar ~; ~ Zanzibar
Jasper == Kanada ~ Canada; Québec ~; ~ Quebec
Krka (Wasserfälle) ~ Krka (waterfalls) == Kroatien ~ Croatia; Hrvatska
Uluru-Kata Tjuta == Australien ~ Australia
Berchtesgaden == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Þingvellir == Island ~ Iceland
Chitwan (Tiger, Nashörner) ~ Chitwan (tigers, rhinos) == Nepal
Tortuguero (Meeresschildkröten) ~ Tortuguero (sea turtles) == Costa Rica

T m-at-people | Österreich: Wer ist gemeint? | Austria: who is it?
Kaiserin mit bodenlangem Haar, 1898 in Genf ermordet ~ Empress with floor-length hair, killed in Geneva in 1898 == Sisi; Sissi; Elisabeth; Kaiserin Elisabeth ~; ~ Empress Elisabeth; Elisabeth von Österreich ~; ~ Elisabeth of Austria
Sang „Rock Me Amadeus“ ~ Sang “Rock Me Amadeus” == Falco; Hans Hölzel
Dreimaliger Formel-1-Weltmeister mit roter Kappe ~ Three-time Formula 1 champion in a red cap == Niki Lauda; *Lauda
Seine Patienten lagen auf der Couch, Berggasse 19 ~ His patients lay on the couch at Berggasse 19 == Sigmund Freud; Freud
Vom Steirer zum Gouverneur von Kalifornien ~ From Styria to governor of California == Arnold Schwarzenegger; Schwarzenegger
Sprang 2012 aus 39 Kilometern Höhe ~ Jumped from 39 kilometres up in 2012 == Felix Baumgartner; Baumgartner
Hollywoodstar und Miterfinderin des Frequenzsprungs ~ Hollywood star and co-inventor of frequency hopping == Hedy Lamarr; Lamarr
Gebar 16 Kinder und regierte 40 Jahre lang in Wien ~ Had 16 children and ruled in Vienna for 40 years == Maria Theresia ~ Maria Theresa
Bunte Häuser ohne gerade Linien ~ Colourful buildings without straight lines == Friedensreich Hundertwasser; Hundertwasser
Gewann 2014 den Song Contest mit Bart und Abendkleid ~ Won Eurovision 2014 in a beard and evening gown == Conchita Wurst; Conchita; Tom Neuwirth
Gewann achtmal in Folge den Gesamtweltcup der Skifahrer ~ Won the overall ski World Cup eight times in a row == Marcel Hirscher; Hirscher

T m-de-politicians | Welche Person der deutschen Politik ist gemeint? | Which German politician is it?
Erster Bundeskanzler, bis ins Alter von 87 Jahren ~ First chancellor of West Germany, in office until 87 == Konrad Adenauer; Adenauer
Kniete 1970 in Warschau nieder ~ Knelt down in Warsaw in 1970 == Willy Brandt
„Kanzler der Einheit“ ~ “Chancellor of unity” == Helmut Kohl
Rauchte sogar im Fernsehstudio, regierte 1974 bis 1982 ~ Smoked even in TV studios, chancellor 1974–1982 == Helmut Schmidt
Promovierte Physikerin, 16 Jahre im Kanzleramt ~ Physicist with a doctorate, 16 years as chancellor == Angela Merkel; Merkel
„Eiserner Kanzler“ des Kaiserreichs ~ The “Iron Chancellor” == Otto von Bismarck; Bismarck
Wechselte nach dem Kanzleramt zu russischen Gasfirmen ~ Joined Russian gas firms after his chancellorship == Gerhard Schröder
Vom Verteidigungsministerium an die Spitze der EU-Kommission ~ From defence minister to head of the European Commission == Ursula von der Leyen; von der Leyen
Staatschef der DDR bis 1989 ~ Leader of East Germany until 1989 == Erich Honecker; Honecker
Turnschuhe bei der Vereidigung, später Außenminister ~ Sworn in wearing trainers, later foreign minister == Joschka Fischer; Fischer
Vater des „Wirtschaftswunders“ mit Zigarre ~ Cigar-smoking father of the “economic miracle” == Ludwig Erhard; Erhard

T m-austrian-words | Österreichisch: Wie heißt das in Deutschland? | Austrian German: what is it in English?
Marille == Aprikose ~ Apricot
Topfen == Quark; ~ Curd cheese; ~ Curd
Karfiol == Blumenkohl ~ Cauliflower
Schlagobers == Schlagsahne ~ Whipped cream; Sahne ~; ~ Cream
Kren == Meerrettich ~ Horseradish
Fisolen == Grüne Bohnen ~ Green beans; Bohnen ~; ~ Beans; Brechbohnen; Buschbohnen
Ribisel == Johannisbeere ~ Currant; Rote Johannisbeere ~; ~ Red currant; Johannisbeeren ~; ~ Currants
Sackerl == Tüte ~ Bag; Beutel; Tasche; Plastiktüte ~; ~ Plastic bag; Papiertüte ~; ~ Paper bag
Faschiertes == Hackfleisch ~ Minced meat; Gehacktes ~; ~ Mince; Hack ~; ~ Ground meat
Jänner == Januar ~ January
Stiege == Treppe ~ Stairs; Treppenhaus ~; ~ Staircase; ~ Stairway

T m-swiss-words | Schweizerdeutsch: Was ist gemeint? | Swiss German: what does it mean?
Velo == Fahrrad ~ Bicycle; Rad ~; ~ Bike
Rüebli == Karotte ~ Carrot; Möhre; Karotten ~; ~ Carrots; Mohrrübe
Zmorge == Frühstück ~ Breakfast
Znacht == Abendessen ~ Dinner; Abendbrot ~; ~ Supper
Natel == Handy ~ Mobile phone; Mobiltelefon ~; ~ Cell phone; ~ Mobile
Glacé == Eis ~ Ice cream; Speiseeis
Nuggi == Schnuller ~ Dummy; Nuckel ~; ~ Pacifier
Chuchichäschtli == Küchenschrank ~ Kitchen cupboard; Küchenschränkchen ~; ~ Kitchen cabinet; Küchenkästchen ~; ~ Cupboard
Trottoir == Gehsteig ~ Pavement; Bürgersteig ~; ~ Sidewalk; Gehweg
Finken == Hausschuhe ~ Slippers; Pantoffeln; Hausschuh ~; ~ Slipper; Schlappen
Gipfeli == Croissant; Hörnchen; Kipferl

T m-tatort | „Tatort“: In welcher Stadt ermitteln sie? | “Tatort”: in which city do they investigate?
Thiel und Boerne ~ Thiel and Boerne == Münster
Ballauf und Schenk ~ Ballauf and Schenk == Köln ~ Cologne; Frankfurt
Batic und Leitmayr ~ Batic and Leitmayr == München ~ Munich
Eisner und Fellner ~ Eisner and Fellner == Wien ~ Vienna
Lena Odenthal == Ludwigshafen
Lannert und Bootz ~ Lannert and Bootz == Stuttgart
Klaus Borowski == Kiel
Peter Faber == Dortmund
Horst Schimanski == Duisburg
Lessing und Dorn ~ Lessing and Dorn == Weimar
Felix Murot == Wiesbaden

T m-austropop | Austropop: Von wem ist der Song? | Austrian pop: whose song is it?
Live Is Life == Opus
I Am from Austria == Rainhard Fendrich; Fendrich
Fürstenfeld == STS; S.T.S.
Ham kummst == Seiler und Speer; ~ Seiler and Speer
Da Hofa == Wolfgang Ambros; Ambros
Der Kommissar == Falco
Bologna == Wanda
Küss die Hand, schöne Frau == EAV; Erste Allgemeine Verunsicherung
Hulapalu == Andreas Gabalier; Gabalier
Merci Chérie == Udo Jürgens; Jürgens
Jö schau == Georg Danzer; Danzer

T m-party-politics | Zu welcher Partei gehört bzw. gehörte die Person? | Which party does or did the person belong to?
Willy Brandt == SPD; Sozialdemokraten ~; ~ Social Democrats
Franz Josef Strauß == CSU
Hans-Dietrich Genscher == FDP; Liberale ~; ~ Liberals
Joschka Fischer == Die Grünen ~ The Greens; Grüne ~; ~ Greens; Bündnis 90/Die Grünen ~; ~ Green
Gregor Gysi == Die Linke ~ The Left; Linke ~; ~ Left; PDS; SED
Angela Merkel == CDU; CDU/CSU
Bruno Kreisky == SPÖ
Sebastian Kurz == ÖVP; Neue Volkspartei ~; ~ People’s Party
Jörg Haider == FPÖ; BZÖ
Beate Meinl-Reisinger == NEOS
Christoph Blocher == SVP; Schweizerische Volkspartei ~; ~ Swiss People’s Party

F m-austrian-chancellors | War die Person Bundeskanzler(in) von Österreich? | Was the person chancellor of Austria?
Bruno Kreisky == +
Franz Vranitzky == +
Wolfgang Schüssel == +
Christian Kern == +
Werner Faymann == +
Brigitte Bierlein == +
Karl Nehammer == +
Alexander Van der Bellen == - ## Bundespräsident ~ federal president
Jörg Haider == - ## Landeshauptmann von Kärnten ~ governor of Carinthia
Heinz-Christian Strache == - ## Vizekanzler ~ vice-chancellor
Michael Häupl == - ## Bürgermeister von Wien ~ mayor of Vienna

T m-austrian-plates | Österreich: Wofür steht das Autokennzeichen? | Austria: what does the number plate stand for?
G == Graz
L == Linz
I == Innsbruck
P == St. Pölten; Sankt Pölten; St Pölten
K == Klagenfurt; Klagenfurt am Wörthersee
B == Bregenz
E == Eisenstadt
VI == Villach
KB == Kitzbühel
WN == Wiener Neustadt
MD == Mödling

T m-sights-at-states | In welchem Bundesland liegt das? | In which Austrian state is it?
Neusiedler See (Ostufer) ~ Lake Neusiedl (eastern shore) == Burgenland
Wörthersee ~ Lake Wörth == Kärnten ~ Carinthia
Goldenes Dachl ~ Golden Roof == Tirol ~ Tyrol
Stift Melk ~ Melk Abbey == Niederösterreich ~ Lower Austria
Hallstatt == Oberösterreich ~ Upper Austria
Festspielhaus am Bodensee ~ Festival hall on Lake Constance == Vorarlberg
Red-Bull-Ring in Spielberg ~ Red Bull Ring in Spielberg == Steiermark ~ Styria
Festung Hohenwerfen ~ Hohenwerfen Castle == Salzburg; Salzburger Land
Tiergarten Schönbrunn ~ Schönbrunn Zoo == Wien ~ Vienna
Wachau == Niederösterreich ~ Lower Austria
Pöstlingberg == Oberösterreich ~ Upper Austria

T m-city-in-state | In welchem deutschen Bundesland liegt die Stadt? | In which German state is the city?
Münster == Nordrhein-Westfalen ~ North Rhine-Westphalia; NRW
Freiburg im Breisgau == Baden-Württemberg; BW; BaWü
Rostock == Mecklenburg-Vorpommern; MV; Meck-Pomm
Göttingen == Niedersachsen ~ Lower Saxony
Kassel == Hessen ~ Hesse
Trier == Rheinland-Pfalz ~ Rhineland-Palatinate
Jena == Thüringen ~ Thuringia
Halle == Sachsen-Anhalt ~ Saxony-Anhalt
Flensburg == Schleswig-Holstein; SH
Chemnitz == Sachsen ~ Saxony
Cottbus == Brandenburg

T m-birthplaces | In welcher Stadt wurde die Person geboren? | In which city was the person born?
Wolfgang Amadeus Mozart == Salzburg
Ludwig van Beethoven == Bonn
Albert Einstein == Ulm
Johann Wolfgang von Goethe == Frankfurt am Main ~ Frankfurt
Johann Sebastian Bach == Eisenach
Karl Marx == Trier
Thomas Mann == Lübeck
Albrecht Dürer == Nürnberg ~ Nuremberg
Bertolt Brecht == Augsburg
Richard Wagner == Leipzig
Angela Merkel == Hamburg

T m-dach-festivals | In welcher Stadt findet das statt? | In which city does it take place?
Oktoberfest == München ~ Munich
Cannstatter Wasen (Volksfest) ~ Cannstatter Volksfest == Stuttgart
Documenta (Kunst) ~ Documenta (art) == Kassel; Cassel
Festspiele mit Wagner-Opern ~ Festival of Wagner’s operas == Bayreuth
Opernball in der Staatsoper im Februar ~ State opera ball in February == Wien ~ Vienna
Gamescom == Köln ~ Cologne; Frankfurt
Autosalon im Palexpo (bis 2024) ~ Motor show at Palexpo (until 2024) == Genf ~ Geneva; Genève
Kunstmesse mit Ablegern in Miami und Hongkong ~ Art fair with offshoots in Miami and Hong Kong == Basel
„Jedermann“ auf dem Domplatz ~ “Jedermann” in front of the cathedral == Salzburg
Ars Electronica == Linz
Hafengeburtstag am 7. Mai ~ Port anniversary on 7 May == Hamburg

F m-austrian-brands | Stammt die Marke aus Österreich? | Is it an Austrian brand?
Red Bull == +
Swarovski == +
KTM == +
Manner == +
Glock == +
Almdudler == +
Lindt == - ## Schweiz ~ Switzerland
Ritter Sport == - ## Deutschland ~ Germany
Ricola == - ## Schweiz ~ Switzerland
Haribo == - ## Deutschland ~ Germany
Logitech == - ## Schweiz ~ Switzerland

F m-german-beer | Kommt die Biermarke aus Deutschland? | Is the beer brand from Germany?
Beck’s == +
Paulaner == +
Warsteiner == +
Krombacher == +
Bitburger == +
Erdinger == +
Heineken == - ## Niederlande ~ Netherlands
Stiegl == - ## Österreich ~ Austria
Pilsner Urquell == - ## Tschechien ~ Czechia
Carlsberg == - ## Dänemark ~ Denmark
Stella Artois == - ## Belgien ~ Belgium

F m-austrian-food | Ist es eine österreichische Spezialität? | Is it an Austrian speciality?
Kaiserschmarrn == +
Sachertorte == +
Tafelspitz == +
Germknödel == +
Salzburger Nockerl == +
Maultaschen == - ## Deutschland ~ Germany
Rösti == - ## Schweiz ~ Switzerland
Saumagen == - ## Deutschland ~ Germany
Älplermagronen == - ## Schweiz ~ Switzerland
Labskaus == - ## Deutschland ~ Germany
Currywurst == - ## Deutschland ~ Germany

F m-borders-bavaria | Grenzt das Bundesland an Bayern? | Does the state border Bavaria?
Baden-Württemberg == +
Hessen ~ Hesse == +
Thüringen ~ Thuringia == +
Sachsen ~ Saxony == +
Tirol ~ Tyrol == +
Vorarlberg == +
Oberösterreich ~ Upper Austria == +
Salzburg == +
Kärnten ~ Carinthia == -
Rheinland-Pfalz ~ Rhineland-Palatinate == -
Sachsen-Anhalt ~ Saxony-Anhalt == -

T m-districts-dach | In welcher Stadt liegt der Stadtteil? | Which city is the district in?
St. Pauli == Hamburg
Schwabing == München ~ Munich
Kreuzberg == Berlin
Ottakring == Wien ~ Vienna
Ehrenfeld == Köln ~ Cologne; Frankfurt
Sachsenhausen (mit Apfelweinlokalen) ~ Sachsenhausen (with its cider pubs) == Frankfurt am Main ~ Frankfurt
Connewitz == Leipzig
Bad Cannstatt == Stuttgart
Oerlikon == Zürich ~ Zurich
Hötting == Innsbruck
Urfahr == Linz

T m-east-germany | DDR: Was ist gemeint? | East Germany: what is it?
Kleinwagen aus Zwickau mit Kunststoffkarosserie ~ Small car from Zwickau with a plastic body == Trabant; Trabi
Geheimpolizei ~ Secret police == Stasi; Staatssicherheit ~; ~ Ministry for State Security
Grillhähnchen ~ Roast chicken == Broiler
Laden für Westwaren gegen Westgeld ~ Shop selling western goods for western money == Intershop
Jugendorganisation mit blauen Hemden ~ Youth organisation in blue shirts == FDJ; Freie Deutsche Jugend ~; ~ Free German Youth
Wochenendhäuschen im Grünen ~ Small weekend house in the country == Datsche ~ Dacha; Datscha
Staatspartei ~ Ruling party == SED; Sozialistische Einheitspartei Deutschlands ~; ~ Socialist Unity Party
Trägt Hut und zeigt, wann man gehen darf ~ Wears a hat and shows when you may walk == Ampelmännchen; Ampelmann ~; ~ Traffic light man
Bekannteste Sektmarke ~ Best-known sparkling wine == Rotkäppchen; Rotkäppchen-Sekt
Parlament im Palast der Republik ~ Parliament in the Palace of the Republic == Volkskammer; ~ People’s Chamber
Proteste in Leipzig 1989, immer zu Wochenbeginn ~ Weekly protests in Leipzig in 1989 == Montagsdemonstrationen ~ Monday demonstrations; Montagsdemos ~; ~ Monday demos; Montagsdemo; Montagsdemonstration

T m-kids-tv | Kinderfernsehen: Welche Figur oder Sendung ist gemeint? | German children’s TV: which character or show is it?
Rothaariger Kobold in Meister Eders Werkstatt ~ Red-haired kobold in Master Eder’s workshop == Pumuckl
Peter Lustig im blauen Bauwagen ~ Peter Lustig in his blue trailer == Löwenzahn
Schickt Kinder jeden Abend mit einem Lied ins Bett ~ Sends children to bed with a song every evening == Sandmännchen ~ Sandman; Sandmann; Das Sandmännchen
Depressives Backwerk mit viel zu kurzen Armen ~ Depressed bakery product with arms far too short == Bernd das Brot; Bernd ~; ~ Bernd the Bread
Orange, klappert mit den Augen, sonntags ~ Orange, blinks audibly, every Sunday == Die Maus ~ The Mouse; Maus ~; ~ Mouse; Die Sendung mit der Maus ~; ~ Sendung mit der Maus
Kleiner Wikinger, der sich an der Nase reibt ~ Clever little Norse boy who rubs his nose == Wickie ~ Vicky the Viking; Wickie und die starken Männer ~; ~ Vicky; Wicki ~; ~ Vic
Fleißiges Insekt mit Freund Willi ~ Striped insect with a friend called Willy == Biene Maja ~ Maya the Bee; Maja ~; ~ Maya
Seebär, der Lügengeschichten erzählt ~ Sailor who tells tall tales == Käpt’n Blaubär; Blaubär ~; ~ Captain Bluebear; Käptn Blaubär
Lokomotivführer Lukas ist sein Freund ~ His friend Luke drives a locomotive == Jim Knopf ~ Jim Button
Grüner Drache, erfunden von Peter Maffay ~ Green dragon created by Peter Maffay == Tabaluga
Holztier auf Rädern, schwarz-gelb gestreift, bei Janosch ~ Black-and-yellow wooden animal on wheels by Janosch == Tigerente ~ Tiger Duck; Die Tigerente

R m-austrian-history | Ordne die Ereignisse der österreichischen Geschichte. | Order these events in Austrian history. | 1 = am frühesten | 1 = earliest
Erste Erwähnung als „Ostarrîchi“ ~ First mention as “Ostarrîchi” # 996
Erste Türkenbelagerung Wiens ~ First Ottoman siege of Vienna # 1529
Maria Theresia kommt an die Macht ~ Maria Theresa comes to power # 1740
Wiener Kongress endet ~ Congress of Vienna ends # 1815
Franz Joseph I. wird Kaiser ~ Franz Joseph I becomes emperor # 1848
Attentat von Sarajevo ~ Assassination in Sarajevo # 1914
Ausrufung der Republik ~ The republic is proclaimed # 1918
„Anschluss“ an Nazi-Deutschland ~ “Anschluss” to Nazi Germany # 1938
Staatsvertrag und Neutralität ~ State Treaty and neutrality # 1955
Kurt Waldheim wird Bundespräsident ~ Kurt Waldheim becomes president # 1986
Beitritt zur EU ~ Joins the EU # 1995

N m-austria-numbers | Österreich in Zahlen | Austria in numbers
Bundesländer ~ Federal states == 9
Bezirke von Wien ~ Districts of Vienna == 23
Jahr des Staatsvertrags ~ Year of the State Treaty == 1955
Notruf der Rettung ~ Ambulance emergency number == 144
Notruf der Polizei ~ Police emergency number == 133
Notruf der Feuerwehr ~ Fire brigade emergency number == 122
Wahlalter bei Nationalratswahlen ~ Voting age in national elections == 16
Höhe des Großglockners in Metern ~ Height of the Großglockner in metres == 3798
Tag des Nationalfeiertags im Oktober ~ Date of the national holiday in October == 26
Sitze im Nationalrat ~ Seats in the National Council == 183
Nachbarstaaten ~ Neighbouring countries == 8

R m-at-city-size | Ordne die österreichischen Städte nach Einwohnerzahl. | Order the Austrian cities by population. | 1 = kleinste | 1 = smallest
Rust # ca. 2.000 ~ c. 2,000
Eisenstadt # ca. 15.000 ~ c. 15,000
Bregenz # ca. 29.000 ~ c. 29,000
Wiener Neustadt # ca. 48.000 ~ c. 48,000
Dornbirn # ca. 51.000 ~ c. 51,000
St. Pölten # ca. 59.000 ~ c. 59,000
Klagenfurt # ca. 105.000 ~ c. 105,000
Innsbruck # ca. 132.000 ~ c. 132,000
Linz # ca. 213.000 ~ c. 213,000
Graz # ca. 303.000 ~ c. 303,000
Wien ~ Vienna # ca. 2 Mio. ~ c. 2 million

T m-swiss-things | Schweiz: Was oder wer ist gemeint? | Switzerland: what or who is it?
Schoss seinem Sohn einen Apfel vom Kopf ~ Shot an apple off his son’s head == Wilhelm Tell ~ William Tell; Tell
Mädchen vom Alm-Öhi ~ Girl who lives with her Alpine grandfather == Heidi
Hauptstadt mit Bärenpark ~ Its de facto capital, with a bear park == Bern; Berne
Rotes Klappmesser fürs Militär ~ Red folding knife for soldiers == Schweizer Taschenmesser ~ Swiss Army knife; Victorinox; Schweizer Messer; Taschenmesser ~; ~ Pocket knife
Geschmolzener Käse mit Brotwürfeln ~ Melted cheese with cubes of bread == Fondue; Käsefondue ~; ~ Cheese fondue
Tennisspieler mit 20 Grand-Slam-Titeln ~ Tennis player with 20 Grand Slam titles == Roger Federer
Gründete nach Solferino das Rote Kreuz ~ Founded the Red Cross after Solferino == Henry Dunant
Vierte Landessprache neben Deutsch, Französisch, Italienisch ~ Fourth national language == Rätoromanisch ~ Romansh; Romanisch; Bündnerromanisch
Bunte Plastikuhren seit 1983 ~ Colourful plastic watches since 1983 == Swatch
Teilchenforschungszentrum bei Genf ~ Particle physics centre near Geneva == CERN
Schrieb „Der Besuch der alten Dame“ ~ Wrote “The Visit” and “The Physicists” == Friedrich Dürrenmatt; Dürrenmatt

T m-company-city | In welcher Stadt sitzt das deutsche Unternehmen? | In which city is the German company based?
Zeiss (Optik) ~ Zeiss (optics) == Oberkochen
Allianz (Versicherung) ~ Allianz (insurance) == München ~ Munich
Porsche == Stuttgart
Haribo == Grafschaft; Bonn
Bayer == Leverkusen
Henkel (Persil) == Düsseldorf
Miele == Gütersloh
Dr. Oetker == Bielefeld
Beiersdorf (Nivea) == Hamburg
Deutsche Bank == Frankfurt am Main ~ Frankfurt
DHL == Bonn

F m-germany-facts | Deutschland-Quiz: Stimmt das? | Germany quiz: is it true?
Berlin hat mehr Brücken als Venedig ~ Berlin has more bridges than Venice == +
Das Oktoberfest beginnt im September ~ Oktoberfest starts in September == +
Köln ist größer als Hamburg ~ Cologne is bigger than Hamburg == - ## 1,1 zu 1,9 Mio. ~ 1.1 vs 1.9 million
Die DDR gewann ein WM-Spiel gegen die BRD ~ East Germany beat West Germany at a World Cup == + ## 1974, 1:0 ~ 1974, 1–0
Bonn war Hauptstadt der Bundesrepublik ~ Bonn was the capital of West Germany == +
Gutenberg stammte aus Mainz ~ Gutenberg came from Mainz == +
Die Currywurst wurde in München erfunden ~ Currywurst was invented in Munich == - ## in Berlin
Deutschland grenzt an neun Länder ~ Germany borders nine countries == +
Schloss Neuschwanstein stammt aus dem Mittelalter ~ Neuschwanstein Castle is medieval == - ## Baubeginn 1869 ~ begun in 1869
Der Bundestag tagt im Schloss Bellevue ~ The Bundestag meets in Bellevue Palace == - ## im Reichstag ~ in the Reichstag
Berlin liegt am Rhein ~ Berlin lies on the Rhine == - ## an der Spree ~ on the Spree

T m-animal-clue-1 | Welches Tier ist gemeint? | Which animal is it?
Baut Dämme und fällt Bäume ~ Builds dams and fells trees == Biber ~ Beaver
Größte Raubkatze Amerikas ~ Largest cat in the Americas == Jaguar
Trägt einen Panzer und rollt sich zur Kugel ~ Wears armour and rolls into a ball == Gürteltier ~ Armadillo
Zieht zu Hunderttausenden durch die Serengeti ~ Migrates across the Serengeti in huge herds == Gnu ~ Wildebeest
Schwarz-weiß, verspritzt zur Abwehr ein übles Sekret ~ Black and white, sprays a foul liquid in defence == Stinktier ~ Skunk
Klingt nachts, als würde es lachen ~ Its call sounds like laughter == Hyäne ~ Hyena
Wird wegen seines Horns gewildert ~ Poached for its horn == Nashorn ~ Rhinoceros; Rhino; Breitmaulnashorn ~; ~ White rhino; Rhinozeros ~
Blind, faltig, lebt in Kolonien unter der Erde ~ Blind, wrinkly, lives in underground colonies == Nacktmull ~ Naked mole-rat; Nacktmulle
Stellt sich bei Gefahr tot ~ Plays dead when in danger == Opossum; Possum; Beutelratte
Steht oft aufrecht Wache, bekannt durch Timon ~ Stands guard upright, known from Timon == Erdmännchen ~ Meerkat; ~ Suricate; Surikate ~; Surikat ~
Punxsutawney Phil ist eines ~ Punxsutawney Phil is one == Murmeltier ~ Groundhog; Waldmurmeltier ~; ~ Marmot; ~ Woodchuck

T m-animal-clue-2 | Welches Tier ist gemeint? | Which animal is it?
Schnellstes Landtier ~ Fastest land animal == Gepard ~ Cheetah
Kreuzung aus Eselhengst und Pferdestute ~ Offspring of a male donkey and a mare == Maultier ~ Mule; Muli
Plündert nachts Mülltonnen und trägt eine Maske ~ Raids dustbins at night and wears a mask == Waschbär ~ Raccoon
Nächster Verwandter des Menschen neben dem Bonobo ~ Closest relative of humans besides the bonobo == Schimpanse ~ Chimpanzee
Größtes Tier, das je gelebt hat ~ Largest animal that ever lived == Blauwal ~ Blue whale
Trägt ein Geweih und zieht Weihnachtsschlitten ~ Has antlers and pulls Santa’s sleigh == Rentier ~ Reindeer; Ren
Rotgesichtiger Affe, badet in Japan in heißen Quellen ~ Red-faced monkey that bathes in hot springs in Japan == Makak ~ Macaque; Japanmakak ~; ~ Japanese macaque; Schneeaffe ~; ~ Snow monkey
Roter Menschenaffe von Borneo ~ Red great ape of Borneo == Orang-Utan ~ Orangutan
Furchtloser Räuber von Bienenstöcken ~ Fearless raider of beehives == Honigdachs ~ Honey badger; Ratel; ~ Badger; Dachs
Größter lebender Hirsch ~ Largest living deer == Elch ~ Moose; Elche ~; ~ Elk
Pumbaa aus „Der König der Löwen“ ist eines ~ Pumbaa from “The Lion King” is one == Warzenschwein ~ Warthog

T m-sea-animals | Welches Meeres- bzw. Wassertier ist gemeint? | Which sea or water animal is it?
Schwarz-weißer Jäger, bekannt durch „Free Willy“ ~ Black-and-white hunter from “Free Willy” == Schwertwal ~ Orca; ~ Killer whale; Killerwal; Schwertwale
„Einhorn der Meere“ ~ “Unicorn of the sea” == Narwal ~ Narwhal
Friedlicher Riese, Vorbild der Meerjungfrauen ~ Gentle giant once taken for a mermaid == Seekuh ~ Manatee; Manati ~; ~ Sea cow; Dugong
Lähmt Beute mit 600 Volt, lebt im Amazonas ~ Stuns prey with 600 volts in the Amazon == Zitteraal ~ Electric eel; ~ Eel; Aal
Schwimmt zum Laichen flussaufwärts ~ Swims upriver to spawn == Lachs ~ Salmon
Giftige Delikatesse in Japan (Fugu) ~ Poisonous delicacy in Japan (fugu) == Kugelfisch ~ Pufferfish; ~ Blowfish
Besteht fast nur aus Wasser und hat Nesselfäden ~ Almost all water, with stinging tentacles == Qualle ~ Jellyfish; Meduse ~
Wohnt in fremden Schneckenhäusern ~ Lives in empty snail shells == Einsiedlerkrebs ~ Hermit crab; Krebs ~; ~ Crab
Kopf in Form eines Werkzeugs ~ Shark with a tool-shaped head == Hammerhai ~ Hammerhead shark; ~ Hammerhead
Kann verlorene Arme nachwachsen lassen und hat meist fünf ~ Usually has five arms and can regrow them == Seestern ~ Starfish; ~ Sea star
Baut Riffe und stirbt bei „Bleiche“ ~ Builds reefs and suffers from bleaching == Koralle ~ Coral; Korallen ~; ~ Corals

T m-small-animals | Welches kleine Tier ist gemeint? | Which small creature is it?
Überträgt Borreliose ~ Spreads Lyme disease == Zecke ~ Tick; Holzbock
Überträgt Malaria ~ Spreads malaria == Mücke ~ Mosquito; Stechmücke; Gelse; Moskito; Anophelesmücke ~; ~ Anopheles
Leuchtet in Sommernächten ~ Glows on summer nights == Glühwürmchen ~ Firefly; Leuchtkäfer ~; ~ Glow-worm; Johanniskäfer ~; Johanniswürmchen ~
Roter Glücksbringer mit schwarzen Punkten ~ Red lucky charm with black dots == Marienkäfer ~ Ladybird; ~ Ladybug; Glückskäfer ~; Siebenpunkt ~
Springt weit und trinkt das Blut von Haustieren ~ Jumps far and drinks pets’ blood == Floh ~ Flea
Frisst Holz und baut meterhohe Hügel ~ Eats wood and builds tall mounds == Termite
Lockert als „Gärtner“ den Boden ~ Loosens the soil like a gardener == Regenwurm ~ Earthworm; Wurm ~; ~ Worm
Frisst Löcher in Wollpullover ~ Eats holes in woollen jumpers == Motte ~ Moth; Kleidermotte ~; ~ Clothes moth
Fliegt wie ein Hubschrauber über Teiche ~ Hovers over ponds like a helicopter == Libelle ~ Dragonfly
Spinne, deren Weibchen das Männchen fressen soll ~ Spider whose female is said to eat the male == Schwarze Witwe ~ Black widow
Biblische Plage, die in Schwärmen Felder kahl frisst ~ Biblical plague that strips fields in swarms == Heuschrecke ~ Locust; ~ Grasshopper; Heuschrecken ~; ~ Locusts; Wanderheuschrecke

T m-bird-clue | Welcher Vogel ist gemeint? | Which bird is it?
Größter Vogel der Welt ~ Largest bird in the world == Strauß ~ Ostrich
Australien verlor 1932 einen „Krieg“ gegen ihn ~ Australia lost a “war” against it in 1932 == Emu
Großer Kehlsack zum Fischen ~ Big throat pouch for fishing == Pelikan ~ Pelican
Riesiger bunter Schnabel, Regenwald Südamerikas ~ Huge colourful bill, South American rainforest == Tukan ~ Toucan
Flugunfähiges Wappentier Neuseelands ~ Flightless symbol of New Zealand == Kiwi
Singt im Dunkeln am schönsten, auch bei Romeo und Julia ~ Sings best in the dark, also for Romeo and Juliet == Nachtigall ~ Nightingale
„Eine macht noch keinen Sommer“ ~ One of them does not make a summer == Schwalbe ~ Swallow
Schwarz-weiß mit buntem Schnabel, brütet auf Island ~ Black and white with a colourful bill, nests in Iceland == Papageitaucher ~ Puffin; Papageientaucher
Wappentier der USA ~ National bird of the USA == Weißkopfseeadler ~ Bald eagle; Adler ~; ~ Eagle; Seeadler
Größter Pinguin, brütet im antarktischen Winter ~ Largest penguin, breeds in the Antarctic winter == Kaiserpinguin ~ Emperor penguin; ~ Emperor
Greift am Strand gern nach Pommes ~ Steals chips at the seaside == Möwe ~ Seagull; ~ Gull; Silbermöwe

T m-prehistoric | Urzeit: Welches Tier ist gemeint? | Prehistoric times: which animal is it?
Riesiger Räuber mit winzigen Armen ~ Huge predator with tiny arms == Tyrannosaurus rex; T. rex; Tyrannosaurus; Tyrannosaurier; Trex
Pflanzenfresser mit drei Hörnern ~ Plant-eater with three horns == Triceratops
Knochenplatten auf dem Rücken ~ Bony plates along its back == Stegosaurus; Stegosaurier
Jagt im Film „Jurassic Park“ Kinder in der Küche ~ Hunts children in the kitchen in “Jurassic Park” == Velociraptor; Raptor
Zotteliger Elefant der Eiszeit ~ Shaggy elephant of the Ice Age == Mammut ~ Mammoth; Wollhaarmammut ~; ~ Woolly mammoth
Raubkatze mit riesigen Eckzähnen ~ Big cat with huge canine teeth == Säbelzahntiger ~ Sabre-toothed cat; Säbelzahnkatze ~; ~ Sabre-toothed tiger; Smilodon; ~ Saber-toothed tiger
Flugunfähiger Vogel von Mauritius ~ Flightless bird from Mauritius == Dodo; Dronte
Urvogel mit Zähnen und Federn ~ Early bird with teeth and feathers == Archaeopteryx; Archäopteryx
Riesenhai mit handgroßen Zähnen ~ Giant shark with hand-sized teeth == Megalodon
Dreilappiges Tier, häufiges Fossil ~ Three-lobed creature, a common fossil == Trilobit ~ Trilobite; Trilobiten ~; ~ Trilobites
Spiralförmige Schale, häufig auf Alpensteinen zu finden ~ Spiral shell found as a fossil in the Alps == Ammonit ~ Ammonite; Ammoniten ~; ~ Ammonites

T m-tree-clue | Welcher Baum ist gemeint? | Which tree is it?
Weiße Rinde, typisch für Finnland ~ White bark, typical of Finland == Birke ~ Birch
Gebuchtete Blätter, Früchte für Wildschweine ~ Bears acorns == Eiche ~ Oak
Sein Blatt ist auf Kanadas Flagge ~ Its leaf is on Canada’s flag == Ahorn ~ Maple; Zuckerahorn ~; ~ Sugar maple
Koalas leben von ihm ~ Koalas live on its leaves == Eukalyptus ~ Eucalyptus
Dicker Stamm, in Afrika zu Hause, bedroht den Kleinen Prinzen ~ Thick-trunked “upside-down tree” of Africa == Baobab; Affenbrotbaum
Fächerförmige Blätter, „lebendes Fossil“ aus China ~ Fan-shaped leaves, “living fossil” from China == Ginkgo; Ginko; Gingko
Nadelbaum, der im Herbst seine Nadeln verliert ~ Conifer that sheds its needles in autumn == Lärche ~ Larch
Lässt seine Zweige bis ins Wasser hängen ~ Its branches droop down to the water == Trauerweide ~ Weeping willow; Weide ~; ~ Willow
Seine Frucht liefert Öl und steht für Athen und den Frieden ~ Its fruit gives oil, its branch stands for peace == Olivenbaum ~ Olive tree; Olive; Ölbaum
Mediterrane Säule auf Friedhöfen und in der Toskana ~ Slim column of Tuscany and cemeteries == Zypresse ~ Cypress
Süße Früchte in Oasen Nordafrikas ~ Sweet fruit in the oases of North Africa == Dattelpalme ~ Date palm; Palme ~; ~ Palm

T m-flower-clue | Welche Pflanze ist gemeint? | Which plant is it?
Löste 1637 in Holland einen Börsencrash aus ~ Caused a market crash in Holland in 1637 == Tulpe ~ Tulip; Tulpen ~; ~ Tulips
Alpenblume aus dem Musical „The Sound of Music“ ~ Alpine flower in a “Sound of Music” song == Edelweiß ~ Edelweiss
Liefert Opium ~ Source of opium == Mohn ~ Poppy; Schlafmohn ~; ~ Opium poppy
Wird zur Pusteblume ~ Turns into a fluffy seed head you blow on == Löwenzahn ~ Dandelion
Lila Felder in der Provence ~ Purple fields in Provence == Lavendel ~ Lavender
Riesige gelbe Blüte, mehrfach von van Gogh gemalt ~ Huge yellow bloom, painted many times by Van Gogh == Sonnenblume ~ Sunflower; Sonnenblumen ~; ~ Sunflowers
Klappt zu, sobald ein Insekt ihre Härchen berührt ~ Shuts as soon as an insect touches its hairs == Venusfliegenfalle ~ Venus flytrap; ~ Venus fly trap; Fliegenfalle; Fleischfressende Pflanze
Unter dieser Pflanze küsst man sich zu Weihnachten ~ People kiss under it at Christmas == Mistel ~ Mistletoe; Mistelzweig
Erste weiße Blüte des Jahres, oft schon im Januar ~ First white bloom of the year, often in January == Schneeglöckchen ~ Snowdrop
Heilige Seerose des Buddhismus ~ Sacred water plant of Buddhism == Lotus; Lotos; Lotosblume ~; ~ Lotus flower; Lotusblume
Wächst einen Meter am Tag, Futter der Pandas ~ Can grow a metre a day, food for pandas == Bambus ~ Bamboo

T m-breeds | Zu welchem Haus- bzw. Nutztier gehört die Rasse? | Which domestic animal is the breed?
Maine Coon == Katze ~ Cat; Kater
Haflinger == Pferd ~ Horse; Hauspferd; Gaul; Hengst; Stute; Domestic horse
Merino == Schaf ~ Sheep
Mangalica == Schwein ~ Pig; Hausschwein
Barsoi ~ Borzoi == Hund ~ Dog
Holstein == Kuh ~ Cow; Rind; Holstein-Rind; Schwarzbunte; Cattle; Holstein Friesian
Lipizzaner ~ Lipizzan == Pferd ~ Horse; Hauspferd; Gaul; Hengst; Stute; Domestic horse
Ragdoll == Katze ~ Cat; Kater
Leghorn == Huhn ~ Chicken; Haushuhn; Hahn; Henne; Hen; Rooster; Cock; Hühner; Hühnchen
Shiba Inu == Hund ~ Dog
Kaschmir ~ Cashmere == Ziege ~ Goat; Kaschmirziege; Cashmere goat; Ziegen

T m-dog-origin | Aus welchem Land stammt die Hunderasse? | Which country does the dog breed come from?
Chihuahua == Mexiko ~ Mexico; México
Akita == Japan; Nippon
Rottweiler == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Bernhardiner ~ St. Bernard == Schweiz ~ Switzerland; Suisse; Svizzera; Italien ~; ~ Italy
Dalmatiner ~ Dalmatian == Kroatien ~ Croatia; Hrvatska
Puli == Ungarn ~ Hungary
Mops ~ Pug == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Corgi == Wales; Vereinigtes Königreich ~; ~ United Kingdom; Großbritannien ~; ~ Great Britain
Siberian Husky == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Boston Terrier == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Basenji == Demokratische Republik Kongo ~ DR Congo; Kongo ~; ~ Congo; DR Kongo ~; ~ Democratic Republic of the Congo; Kongo-Kinshasa; Zaire

T m-male-animals | Von welchem Tier ist das das Männchen? | Which animal is this the male of?
Erpel ~ Drake == Ente ~ Duck; Stockente
Ganter ~ Gander == Gans ~ Goose
Keiler ~ Tusker (in the forest) == Wildschwein ~ Wild boar; Schwein ~; ~ Pig
Bulle ~ Bull == Rind ~ Cattle; Kuh ~; ~ Cow
Kater ~ Tom == Katze ~ Cat
Hengst ~ Stallion == Pferd ~ Horse; Esel ~; ~ Donkey; Zebra
Widder ~ Ram == Schaf ~ Sheep
Drohne ~ Drone == Biene ~ Bee; Honigbiene ~; ~ Honey bee
Gockel ~ Cockerel == Huhn ~ Chicken
Rammler ~ Buck (long ears) == Kaninchen ~ Rabbit; Hase ~; ~ Hare
Milchner ~ Milter == Fisch ~ Fish

F m-nocturnal | Ist das Tier vor allem nachts oder in der Dämmerung aktiv? | Is the animal mainly active at night or dusk?
Igel ~ Hedgehog == +
Dachs ~ Badger == +
Hamster == +
Waschbär ~ Raccoon == +
Fledermaus ~ Bat == +
Koala == +
Eichhörnchen ~ Squirrel == -
Gepard ~ Cheetah == -
Erdmännchen ~ Meerkat == -
Murmeltier ~ Groundhog == -
Gorilla == -

F m-herbivores | Frisst das Tier (fast) nur Pflanzen? | Does the animal eat (almost) only plants?
Nashorn ~ Rhinoceros == +
Seekuh ~ Manatee == +
Biber ~ Beaver == +
Flusspferd ~ Hippopotamus == +
Großer Panda ~ Giant panda == +
Schwein ~ Pig == - ## Allesfresser ~ omnivore
Igel ~ Hedgehog == - ## Insekten, Würmer ~ insects, worms
Gürteltier ~ Armadillo == - ## vor allem Insekten ~ mostly insects
Braunbär ~ Brown bear == - ## Allesfresser ~ omnivore
Mol ~ Mole == - ## Regenwürmer ~ earthworms
Schimpanse ~ Chimpanzee == - ## jagt auch kleine Affen ~ also hunts small monkeys

F m-lays-eggs | Legt das Tier Eier? | Does the animal lay eggs?
Schnabeltier ~ Platypus == +
Ameisenigel ~ Echidna == +
Pinguin ~ Penguin == +
Krokodil ~ Crocodile == +
Seepferdchen ~ Seahorse == + ## Das Männchen trägt sie aus ~ the male carries them
Komodowaran ~ Komodo dragon == +
Fledermaus ~ Bat == -
Delfin ~ Dolphin == -
Kreuzotter ~ Common adder == - ## Junge kommen lebend zur Welt ~ gives birth to live young
Weißer Hai ~ Great white shark == - ## Junge schlüpfen im Bauch ~ young hatch inside the mother
Igel ~ Hedgehog == -

F m-in-australia | Lebt das Tier wild in Australien? | Does the animal live wild in Australia?
Dingo == +
Kamel ~ Camel == + ## Eingeführt, heute Hunderttausende ~ introduced, now hundreds of thousands
Beutelteufel ~ Tasmanian devil == +
Wombat == +
Leistenkrokodil ~ Saltwater crocodile == +
Kakadu ~ Cockatoo == +
Kiwi == - ## Neuseeland ~ New Zealand
Orang-Utan ~ Orangutan == - ## Borneo, Sumatra
Faultier ~ Sloth == - ## Südamerika ~ South America
Lemur == - ## Madagaskar ~ Madagascar
Tiger == - ## Asien ~ Asia

F m-in-africa | Lebt das Tier wild in Afrika? | Does the animal live wild in Africa?
Okapi == +
Schimpanse ~ Chimpanzee == +
Pinguin ~ Penguin == + ## Brillenpinguine in Südafrika ~ African penguins in South Africa
Pavian ~ Baboon == +
Erdferkel ~ Aardvark == +
Schuppentier ~ Pangolin == +
Tiger == - ## Asien ~ Asia
Jaguar == - ## Südamerika ~ South America
Orang-Utan ~ Orangutan == - ## Borneo, Sumatra
Wasserschwein ~ Capybara == - ## Südamerika ~ South America
Waschbär ~ Raccoon == - ## Nordamerika ~ North America

F m-extinct | Ist die Tierart ausgestorben? | Is the species extinct?
Dodo == +
Beutelwolf (Tasmanischer Tiger) ~ Tasmanian tiger (thylacine) == + ## 1936
Auerochse ~ Aurochs == + ## 1627
Wandertaube ~ Passenger pigeon == + ## 1914
Riesenalk ~ Great auk == + ## um 1844 ~ c. 1844
Quastenflosser ~ Coelacanth == - ## 1938 wiederentdeckt ~ rediscovered in 1938
Wisent ~ European bison == -
Kalifornischer Kondor ~ California condor == -
Sumatra-Tiger ~ Sumatran tiger == -
Przewalski-Pferd ~ Przewalski’s horse == -
Brückenechse (Tuatara) ~ Tuatara == -

F m-cat-family | Gehört das Tier zu den Katzen? | Is it a member of the cat family?
Luchs ~ Lynx == +
Puma == +
Ozelot ~ Ocelot == +
Serval == +
Karakal ~ Caracal == +
Gepard ~ Cheetah == +
Hyäne ~ Hyena == - ## eigene Familie ~ a family of its own
Fossa == - ## Raubtier aus Madagaskar ~ predator from Madagascar
Marder ~ Marten == -
Erdmännchen ~ Meerkat == -
Ginsterkatze ~ Genet == - ## eine Schleichkatze ~ related to civets

F m-mushrooms | Ist der Pilz giftig? | Is the mushroom poisonous?
Fliegenpilz ~ Fly agaric == +
Grüner Knollenblätterpilz ~ Death cap == +
Satans-Röhrling ~ Devil’s bolete == +
Pantherpilz ~ Panther cap == +
Frühjahrs-Giftlorchel ~ False morel == +
Steinpilz ~ Penny bun (porcini) == -
Pfifferling ~ Chanterelle == -
Shiitake == -
Parasol ~ Parasol mushroom == -
Austernpilz ~ Oyster mushroom == -
Morchel ~ Morel == -

F m-true-berries | Ist die Frucht botanisch gesehen eine Beere? | Is the fruit a berry, botanically speaking?
Banane ~ Banana == +
Tomate ~ Tomato == +
Avocado == +
Aubergine == +
Weintraube ~ Grape == +
Kürbis ~ Pumpkin == + ## „Panzerbeere“ ~ a hard-shelled berry
Erdbeere ~ Strawberry == - ## Sammelnussfrucht ~ an aggregate of nutlets
Himbeere ~ Raspberry == - ## viele kleine Steinfrüchte ~ many tiny stone fruits
Brombeere ~ Blackberry == - ## viele kleine Steinfrüchte ~ many tiny stone fruits
Kirsche ~ Cherry == - ## Steinfrucht ~ a stone fruit
Apfel ~ Apple (fruit) == -

F m-plant-facts | Pflanzen und Pilze: Stimmt das? | Plants and fungi: is it true?
Pilze sind Pflanzen ~ Mushrooms are plants == - ## ein eigenes Reich ~ a kingdom of their own
Manche Bäume sind über 4.000 Jahre alt ~ Some trees are over 4,000 years old == +
Das größte Lebewesen der Welt ist ein Pilz ~ One of the largest living things is a fungus == + ## in Oregon, fast 10 km² ~ in Oregon, almost 10 km²
Karotten waren ursprünglich lila oder gelb ~ Carrots were originally purple or yellow == +
Kakteen kommen aus Afrika ~ Cacti come from Africa == - ## aus Amerika ~ from the Americas
Ananas wächst auf Bäumen ~ Pineapples grow on trees == - ## am Boden ~ on the ground
Erdnüsse reifen unter der Erde ~ Peanuts ripen underground == +
Grüner und schwarzer Tee stammen von derselben Pflanze ~ Green and black tea come from the same plant == +
Rote und grüne Paprika sind verschiedene Arten ~ Red and green peppers are different species == - ## Grüne sind unreif ~ green ones are unripe
Kaffeebohnen sind die Samen einer Kirsche ~ Coffee beans are the seeds of a cherry-like fruit == +
Mammutbäume sind die höchsten Bäume der Welt ~ Coast redwoods are the tallest trees on Earth == + ## über 115 m ~ over 115 m

R m-animal-speed | Ordne nach Höchstgeschwindigkeit. | Order by top speed. | 1 = am langsamsten | 1 = slowest
Schnecke ~ Snail # 0,003 km/h ~ 0.003 km/h
Faultier ~ Sloth # 0,3 km/h ~ 0.3 km/h
Maus ~ Mouse # 13 km/h
Eselspinguin (Wasser) ~ Gentoo penguin (water) # 36 km/h
Usain Bolt # 44 km/h
Wolf # 60 km/h
Rennpferd ~ Racehorse # 70 km/h
Gabelbock ~ Pronghorn # 88 km/h
Gepard ~ Cheetah # 110 km/h
Steinadler im Sturzflug ~ Golden eagle in a dive # 240 km/h
Wanderfalke im Sturzflug ~ Peregrine falcon in a dive # 320 km/h

R m-sea-length | Ordne die Wassertiere nach Länge. | Order the sea creatures by length. | 1 = kürzeste | 1 = shortest
Clownfisch ~ Clownfish # 10 cm
Hering ~ Herring # 30 cm
Lachs ~ Salmon # 80 cm
Großer Tümmler (Delfin) ~ Bottlenose dolphin # 3 m
Weißer Hai ~ Great white shark # 5 m
Schwertwal ~ Orca # 7 m
Riesenhai ~ Basking shark # 9 m
Walhai ~ Whale shark # 12 m
Buckelwal ~ Humpback whale # 15 m
Pottwal ~ Sperm whale # 18 m
Blauwal ~ Blue whale # 30 m

C m-animal-continent | Auf welchem Kontinent lebt das Tier von Natur aus? | On which continent does the animal live naturally?
ch: as | Asien | Asia
ch: af | Afrika | Africa
ch: na | Nordamerika | North America
ch: sa | Südamerika | South America
ch: au | Australien | Australia
Lama ~ Llama == sa
Zebra == af
Känguru ~ Kangaroo == au
Großer Panda ~ Giant panda == as
Grizzly ~ Grizzly bear == na
Gorilla == af
Koala == au
Orang-Utan ~ Orangutan == as
Faultier ~ Sloth == sa
Flusspferd ~ Hippopotamus == af
Präriehund ~ Prairie dog == na

R m-animal-sleep | Wie lange schläft das Tier am Tag? Ordne. | Order by hours of sleep per day. | 1 = am wenigsten | 1 = fewest
Afrikanischer Elefant ~ African elephant # ca. 2 h ~ c. 2 h
Pferd ~ Horse # ca. 3 h ~ c. 3 h
Mensch (Erwachsene) ~ Human adult # ca. 7,5 h ~ c. 7.5 h
Kaninchen ~ Rabbit # ca. 8,5 h ~ c. 8.5 h
Schimpanse ~ Chimpanzee # ca. 9,5 h ~ c. 9.5 h
Hund ~ Dog # ca. 11 h ~ c. 11 h
Hauskatze ~ Domestic cat # ca. 12,5 h ~ c. 12.5 h
Hamster # ca. 14 h ~ c. 14 h
Tiger # ca. 16 h ~ c. 16 h
Riesengürteltier ~ Giant armadillo # ca. 18 h ~ c. 18 h
Koala # ca. 20 h ~ c. 20 h

R m-teeth | Ordne die Tiere nach Zahl der Zähne (ausgewachsen). | Order the animals by number of teeth (adults). | 1 = am wenigsten | 1 = fewest
Huhn ~ Chicken # 0
Maus ~ Mouse # 16
Kaninchen ~ Rabbit # 28
Hauskatze ~ Domestic cat # 30
Mensch ~ Human # 32
Hund ~ Dog # 42
Schwein ~ Pig # 44
Opossum (Nordamerika) ~ Opossum (North America) # 50
Großer Tümmler (Delfin) ~ Bottlenose dolphin # ca. 90 ~ c. 90
Weißer Hai ~ Great white shark # ca. 300 ~ c. 300
Schnecke (Zähnchen auf der Zunge) ~ Snail (tiny teeth on its tongue) # ca. 14.000 ~ c. 14,000

T m-animal-homes | Welches Tier baut das oder wohnt darin? | Which animal builds this or lives in it?
Damm aus Ästen quer durch den Bach ~ Dam of branches across a stream == Biber ~ Beaver
Klebriges Netz zum Fangen von Fliegen ~ Sticky web for catching flies == Spinne ~ Spider
Sechseckige Waben aus Wachs ~ Six-sided cells made of wax == Biene ~ Bee; Honigbiene ~; ~ Honeybee
Haus auf dem eigenen Rücken, immer dabei ~ Carries its spiral house on its back == Schnecke ~ Snail; Weinbergschnecke; Schildkröte ~; ~ Tortoise; ~ Turtle
Hügel aus Nadeln und Erde im Wald, Tausende Bewohner ~ Hill of pine needles with thousands living in it == Ameise ~ Ant; Waldameise ~; ~ Wood ant; Termite ~; Ameisen ~; ~ Ants
Lange Gänge unter der Wiese, oben Erdhaufen ~ Long tunnels under the lawn, heaps of soil on top == Maulwurf ~ Mole; Wühlmaus ~; ~ Vole; ~ Gopher
Großes Nest auf Dächern und Masten, der Bewohner klappert ~ Huge nest on chimneys, its owner clatters its beak == Storch ~ Stork; Weißstorch ~; ~ White stork
Kobel hoch im Baum, für Nüsse und Nachwuchs ~ Ball-shaped nest in a tree, close to its nuts == Eichhörnchen ~ Squirrel
Löcher im Baumstamm, mit dem Schnabel gehämmert ~ Hole in a tree trunk, hammered with its beak == Specht ~ Woodpecker; Buntspecht
Leeres Schneckenhaus am Meeresgrund ~ Borrowed shell on the sea floor == Einsiedlerkrebs ~ Hermit crab; Krebs ~; ~ Crab
Wohnt in der Seeanemone, orange-weiß gestreift ~ Lives in a sea anemone, orange and white stripes == Clownfisch ~ Clownfish; Anemonenfisch ~; ~ Clown fish; ~ Anemonefish; Fisch

T m-latin-animals | Welches Tier hat diesen lateinischen Namen? | Which animal has this Latin name?
Canis lupus == Wolf; Grauwolf ~; ~ Grey wolf; ~ Gray wolf
Panthera leo == Löwe ~ Lion
Ursus maritimus == Eisbär ~ Polar bear
Vulpes vulpes == Fuchs ~ Fox; Rotfuchs ~; ~ Red fox
Apis mellifera == Honigbiene ~ Honey bee; Biene ~; ~ Bee; ~ Honeybee
Felis catus == Katze ~ Cat; Kater; Hauskatze ~; ~ Domestic cat; ~ House cat
Bos taurus == Rind ~ Cattle; Kuh ~; ~ Cow; Hausrind ~; ~ Bull; Stier ~; ~ Ox
Aquila chrysaetos == Steinadler ~ Golden eagle; Adler ~; ~ Eagle
Bubo bubo == Uhu ~ Eagle-owl; Eule ~; ~ Owl; ~ Eurasian eagle-owl
Delphinus delphis == Delfin ~ Dolphin; Gemeiner Delfin ~; ~ Common dolphin
Homo sapiens == Mensch ~ Human; Moderner Mensch ~; ~ Humans; ~ Man; ~ Human being

T m-scientist-clue | Wissenschaft: Wer ist gemeint? | Science: who is it?
Katze in der Kiste, zugleich tot und lebendig ~ Cat in a box, both dead and alive == Erwin Schrödinger; Schrödinger
Knackte im Krieg die deutsche Enigma ~ Cracked the German Enigma in the war == Alan Turing; Turing
Hunde sabberten beim Klang einer Glocke ~ Made dogs drool at the sound of a bell == Iwan Pawlow ~ Ivan Pavlov; Pawlow ~; ~ Pavlov
„Vater der Atombombe“, Kinofilm 2023 ~ “Father of the atomic bomb”, 2023 film == J. Robert Oppenheimer; Oppenheimer; Robert Oppenheimer
Serbischer Erfinder, nach ihm heißt eine Automarke ~ Serbian inventor with a car brand named after him == Nikola Tesla; Tesla
Formulierte die Unschärferelation ~ Formulated the uncertainty principle == Werner Heisenberg; Heisenberg
Nobelpreise in Physik und in Chemie ~ Nobel Prizes in both physics and chemistry == Marie Curie; Curie; Marie Skłodowska-Curie
Forschte bis zu ihrem Tod bei Gorillas in Ruanda ~ Lived with gorillas in Rwanda until her death == Dian Fossey; Fossey
Drei Gesetze der Planetenbahnen ~ Three laws of planetary motion == Johannes Kepler
Nach ihm heißen ein Pinguin und ein Meeresstrom ~ A penguin and an ocean current bear his name == Alexander von Humboldt; Humboldt
Ihr Röntgenbild zeigte den Weg zur DNA-Doppelhelix ~ Her X-ray image led to the DNA double helix == Rosalind Franklin; Franklin

T m-invention-clue | Welche Erfindung ist gemeint? | Which invention is it?
Damit rettete Otis die Fahrgäste, als das Seil riss ~ Otis made it safe even if the cable snapped == Aufzug ~ Lift; Fahrstuhl ~; ~ Elevator; Personenaufzug ~
Zeigt nach Norden, kam aus China ~ Points north, came from China == Kompass ~ Compass
Sechs Punkte, mit den Fingern gelesen ~ Six dots read with the fingertips == Blindenschrift ~ Braille; Brailleschrift
Hält Getränke dank Vakuum stundenlang heiß ~ Keeps drinks hot for hours thanks to a vacuum == Thermoskanne ~ Thermos flask; Thermosflasche ~; ~ Thermos; Isolierkanne ~; ~ Vacuum flask; Isolierflasche ~
Zwei Zahnreihen und ein Schieber an der Hose ~ Two rows of teeth and a slider on your trousers == Reißverschluss ~ Zip; ~ Zipper; Zipp ~; Zippverschluss ~
Lässt sanft zur Erde schweben, schon Leonardo zeichnete einen ~ Lets you float to earth, already sketched by Leonardo == Fallschirm ~ Parachute
Beschichtung, an der kein Ei kleben bleibt ~ Coating that no egg sticks to == Teflon; PTFE; Antihaftbeschichtung ~; ~ Non-stick coating
Schwarz-weiße Streifen an der Kasse ~ Black-and-white stripes at the checkout == Strichcode ~ Barcode; EAN-Code
Zwei Linsen auf der Nase ~ Two lenses on your nose == Brille ~ Glasses; ~ Spectacles; Augengläser ~; Augenglas ~
Behälter aus Metall, der Öffner kam erst Jahrzehnte später ~ Metal container whose opener came decades later == Konservendose ~ Tin can; Dose ~; ~ Can; Konserve ~; ~ Tin; Büchse ~; Blechdose ~; Konservenbüchse ~; Konserven ~
Zündet durch Reiben, in kleiner Schachtel ~ Lights when struck, sold in small boxes == Streichholz ~ Match; Zündholz ~; ~ Matches; Streichhölzer

T m-physics-terms | Physik: Welcher Begriff ist gemeint? | Physics: which term is it?
Lässt den Apfel vom Baum fallen ~ Makes the apple fall from the tree == Schwerkraft ~ Gravity; Gravitation ~; Erdanziehung; Gravitationskraft ~; Anziehungskraft ~; Erdanziehungskraft ~
Bremst den Schlitten auf dem Asphalt ~ Stops a sledge sliding on asphalt == Reibung ~ Friction; Friktion ~; Reibungskraft ~
Der Schall kommt vom Berg zurück ~ Sound bouncing back from the mountain == Echo; Widerhall
Gasförmiges wird flüssig, z. B. am Badspiegel ~ Gas turns liquid, as on a bathroom mirror == Kondensation ~ Condensation; Kondensieren
Fest wird direkt gasförmig ~ Solid turns straight into gas == Sublimation; Sublimieren
Die Sirene klingt beim Vorbeifahren plötzlich tiefer ~ A siren drops in pitch as it passes == Dopplereffekt ~ Doppler effect; Doppler
Licht wird beim Eintritt ins Wasser abgelenkt ~ Light bends when it enters water == Brechung ~ Refraction; Lichtbrechung; Refraktion
Widerstand gegen Bewegungsänderung ~ Resistance to a change of motion == Trägheit ~ Inertia; Massenträgheit
Masse geteilt durch Volumen ~ Mass divided by volume == Dichte ~ Density
Masse mal Beschleunigung ~ Mass times acceleration == Kraft ~ Force
Ort ohne jede Materie ~ Space without any matter == Vakuum ~ Vacuum; Leere

T m-gases | Welches Gas ist gemeint? | Which gas is it?
Lässt Ballons steigen und Stimmen piepsen ~ Makes balloons rise and voices squeak == Helium
Sprudelt im Mineralwasser ~ Fizzes in mineral water == Kohlendioxid ~ Carbon dioxide; CO2; Kohlenstoffdioxid; Kohlensäure
Zahnärzte betäuben damit, es macht heiter ~ Dentists use it and it makes you giggle == Lachgas ~ Laughing gas; Distickstoffmonoxid ~; ~ Nitrous oxide
Schützt uns in 25 km Höhe vor UV-Strahlung ~ Shields us from UV rays 25 km up == Ozon ~ Ozone
Kühe rülpsen es, Klimagas ~ Cows burp it, harming the climate == Methan ~ Methane
Macht 78 Prozent der Luft aus ~ Makes up 78 per cent of the air == Stickstoff ~ Nitrogen
Füllte das Luftschiff „Hindenburg“ ~ Filled the airship “Hindenburg” == Wasserstoff ~ Hydrogen
Geruchlos und tödlich, entsteht bei schlechter Verbrennung ~ Odourless and deadly, from poor combustion == Kohlenmonoxid ~ Carbon monoxide; CO; Kohlenstoffmonoxid
Stechender Geruch, in Dünger und Haarfarbe ~ Pungent smell, in fertiliser and hair dye == Ammoniak ~ Ammonia
Riecht nach faulen Eiern ~ Smells of rotten eggs == Schwefelwasserstoff ~ Hydrogen sulphide; H2S; ~ Hydrogen sulfide
Aus Gasflaschen beim Grillen und Campen ~ In bottles for barbecues and camping == Propan ~ Propane; Butan ~; ~ Butane; ~ LPG

T m-lab-tools | Labor und Werkstatt: Welches Gerät ist gemeint? | Lab and workshop: which tool is it?
Macht Bakterien sichtbar ~ Makes bacteria visible == Mikroskop ~ Microscope
Holt ferne Sterne näher heran ~ Brings distant stars closer == Teleskop ~ Telescope; Fernrohr
Flache Glasschale zum Züchten von Keimen ~ Shallow glass dish for growing germs == Petrischale ~ Petri dish
Gasflamme im Chemieunterricht ~ Gas flame in chemistry class == Bunsenbrenner ~ Bunsen burner
Schmales Röhrchen, unten rund, steht im Gestell ~ Slim glass with a round bottom, stands in a rack == Reagenzglas ~ Test tube
Dreht Proben so schnell, dass sie sich trennen ~ Spins samples so fast that they separate == Zentrifuge ~ Centrifuge
Zieht Tropfen auf und gibt sie genau ab ~ Sucks up drops and releases them precisely == Pipette
Prüft mit einer Luftblase, ob das Regal gerade hängt ~ An air bubble shows whether the shelf is straight == Wasserwaage ~ Spirit level; ~ Level
Verbindet Metallteile durch flüssiges Zinn ~ Joins metal parts with molten tin == Lötkolben ~ Soldering iron; Lötgerät
Führt Flüssigkeit durch einen engen Hals ~ Guides liquid through a narrow neck == Trichter ~ Funnel
Bündelt Licht zu einem extrem geraden Strahl ~ Focuses light into a perfectly straight beam == Laser; Laserpointer ~; ~ Laser pointer

T m-scientist-country | Aus welchem Land stammt die Person der Wissenschaft? | Which country was the scientist from?
Isaac Newton == England; Großbritannien ~; ~ Great Britain; Vereinigtes Königreich ~; ~ United Kingdom; ~ UK; GB; ~ Britain
Niels Bohr == Dänemark ~ Denmark; Danmark
Galileo Galilei == Italien ~ Italy; Italia
Louis Pasteur == Frankreich ~ France; Französische Republik ~
Dmitri Mendelejew ~ Dmitri Mendeleev == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Carl von Linné ~ Carl Linnaeus == Schweden ~ Sweden; Sverige
Archimedes == Griechenland ~ Greece; Hellenische Republik ~; Hellas; Sizilien ~; ~ Sicily
Nikolaus Kopernikus ~ Nicolaus Copernicus == Polen ~ Poland; Polska
Christiaan Huygens == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Ernest Rutherford == Neuseeland ~ New Zealand; Aotearoa
Thomas Edison == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika

T m-inventions-country | In welchem heutigen Land wurde es erfunden? | In which present-day country was it invented?
Papier ~ Paper == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Buchdruck mit beweglichen Metalllettern in Europa ~ Movable metal type printing in Europe == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Dreipunkt-Sicherheitsgurt (1959) ~ Three-point seat belt (1959) == Schweden ~ Sweden; Sverige
Zauberwürfel ~ Rubik’s Cube == Ungarn ~ Hungary
Blindenschrift ~ Braille == Frankreich ~ France; Französische Republik ~
Fernrohr (Patentantrag 1608) ~ Telescope (patent application, 1608) == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Karaoke-Maschine ~ Karaoke machine == Japan; Nippon
World Wide Web == Schweiz ~ Switzerland; Suisse; Svizzera
Insulin als Medikament (1921) ~ Insulin as a medicine (1921) == Kanada ~ Canada; Québec ~; ~ Quebec
Volta-Batterie ~ Voltaic battery == Italien ~ Italy; Italia
Penicillin == England; Großbritannien ~; ~ Great Britain; Vereinigtes Königreich ~; ~ United Kingdom; ~ UK; GB; ~ Britain

T m-ores | Welches chemische Element gewinnt man daraus vor allem? | Which chemical element is mainly obtained from it?
Bauxit ~ Bauxite == Aluminium
Hämatit ~ Haematite == Eisen ~ Iron
Zinnober ~ Cinnabar == Quecksilber ~ Mercury
Pechblende ~ Pitchblende == Uran ~ Uranium
Malachit ~ Malachite == Kupfer ~ Copper
Galenit ~ Galena == Blei ~ Lead
Kassiterit ~ Cassiterite == Zinn ~ Tin
Quarzsand ~ Quartz sand == Silizium ~ Silicon; Silicium; Silikon; Silicone
Rutil ~ Rutile == Titan ~ Titanium
Graphit ~ Graphite == Kohlenstoff ~ Carbon; Kohle; Coal; C
Coltan == Tantal ~ Tantalum; Niob ~; ~ Niobium

F m-conductors | Leitet es elektrischen Strom gut? | Does it conduct electricity well?
Kupfer ~ Copper == +
Silber ~ Silver == +
Aluminium == +
Bleistiftmine (Graphit) ~ Pencil lead (graphite) == +
Meerwasser ~ Seawater == +
Gold == +
Diamant ~ Diamond == -
Destilliertes Wasser ~ Distilled water == -
Gummi ~ Rubber == -
Glas ~ Glass == -
Porzellan ~ Porcelain == -

F m-alloys | Ist es eine Legierung (Metallmischung)? | Is it an alloy (a mixture of metals)?
Bronze == + ## Kupfer und Zinn ~ copper and tin
Messing ~ Brass == + ## Kupfer und Zink ~ copper and zinc
Stahl ~ Steel == + ## Eisen und Kohlenstoff ~ iron and carbon
Amalgam == + ## mit Quecksilber ~ with mercury
Weißgold ~ White gold == +
Nitinol == + ## Nickel und Titan ~ nickel and titanium
Kupfer ~ Copper == -
Zink ~ Zinc == -
Titan ~ Titanium == -
Platin ~ Platinum == -
Nickel == -

F m-acids | Ist es sauer (pH-Wert unter 7)? | Is it acidic (pH below 7)?
Kaffee ~ Coffee == + ## pH 5
Cola == + ## pH 2,5
Tomatensaft ~ Tomato juice == + ## pH 4
Wein ~ Wine == + ## pH 3,5
Natürlicher Regen ~ Natural rain == + ## pH 5,6
Honig ~ Honey == + ## pH 4
Seife ~ Soap == - ## pH 9–10
Blut ~ Blood == - ## pH 7,4
Meerwasser ~ Seawater == - ## pH 8
Eiklar (roh) ~ Egg white (raw) == - ## pH 8–9
Backnatron in Wasser ~ Baking soda in water == - ## pH 8

F m-si-base | Ist es eine der sieben SI-Basiseinheiten? | Is it one of the seven SI base units?
Meter ~ Metre == +
Kilogramm ~ Kilogram == +
Sekunde ~ Second == +
Ampere == +
Candela == + ## Lichtstärke ~ luminous intensity
Mol ~ Mole == + ## Stoffmenge ~ amount of substance
Volt == -
Newton == -
Liter ~ Litre == -
Watt == -
Grad Celsius ~ Degree Celsius == - ## Basiseinheit ist Kelvin ~ the base unit is kelvin

F m-science-facts | Naturwissenschaft: Stimmt das? | Science: is it true?
Schall ist im Wasser schneller als in der Luft ~ Sound travels faster in water than in air == +
Im Vakuum fallen Feder und Hammer gleich schnell ~ In a vacuum, a feather and a hammer fall equally fast == +
Gold hat eine höhere Dichte als Blei ~ Gold is denser than lead == + ## 19,3 zu 11,3 g/cm³ ~ 19.3 vs 11.3 g/cm³
Ein Blitz ist heißer als die Sonnenoberfläche ~ Lightning is hotter than the Sun’s surface == +
Wasser siedet auf dem Mount Everest schon bei rund 70 °C ~ Water boils at about 70 °C on Mount Everest == +
Der Blitz schlägt nie zweimal am selben Ort ein ~ Lightning never strikes the same place twice == -
Eis hat eine höhere Dichte als flüssiges Wasser ~ Ice is denser than liquid water == - ## Eis schwimmt ~ ice floats
Rotes Licht hat mehr Energie als blaues ~ Red light carries more energy than blue == -
Im Weltall hört man Explosionen ~ Explosions can be heard in space == - ## Schall braucht ein Medium ~ sound needs a medium
Diamanten können nicht brennen ~ Diamonds cannot burn == - ## reiner Kohlenstoff ~ pure carbon
Atome bestehen überwiegend aus leerem Raum ~ Atoms are mostly empty space == +

F m-noble-metals | Rostet es (bei Nässe)? | Does it rust (when wet)?
Eisennagel ~ Iron nail == +
Fahrradkette aus Stahl ~ Steel bicycle chain == +
Gusseiserne Pfanne ~ Cast-iron pan == +
Stahlwolle ~ Steel wool == +
Goldring ~ Gold ring == -
Aluminiumdose ~ Aluminium can == -
Kupferrohr ~ Copper pipe == -
Silberlöffel ~ Silver spoon == -
Plastikflasche ~ Plastic bottle == -
Messingtrompete ~ Brass trumpet == -
Glasscheibe ~ Window pane == -

R m-material-density | Ordne die Stoffe nach Dichte. | Order the materials by density. | 1 = kleinste | 1 = lowest
Styropor ~ Polystyrene foam # 0,02 g/cm³ ~ 0.02 g/cm³
Kork ~ Cork # 0,2 g/cm³ ~ 0.2 g/cm³
Olivenöl ~ Olive oil # 0,91 g/cm³ ~ 0.91 g/cm³
Wasser ~ Water # 1,0 g/cm³ ~ 1.0 g/cm³
Honig ~ Honey # 1,4 g/cm³ ~ 1.4 g/cm³
Aluminium # 2,7 g/cm³ ~ 2.7 g/cm³
Diamant ~ Diamond # 3,5 g/cm³ ~ 3.5 g/cm³
Eisen ~ Iron # 7,9 g/cm³ ~ 7.9 g/cm³
Silber ~ Silver # 10,5 g/cm³ ~ 10.5 g/cm³
Blei ~ Lead # 11,3 g/cm³ ~ 11.3 g/cm³
Gold # 19,3 g/cm³ ~ 19.3 g/cm³

R m-spectrum | Ordne die Strahlung nach Wellenlänge. | Order the radiation by wavelength. | 1 = kürzeste | 1 = shortest
Gammastrahlen ~ Gamma rays # 0,001 nm ~ 0.001 nm
Röntgenstrahlen ~ X-rays # 1 nm
UV-Strahlung ~ Ultraviolet # 300 nm
Violettes Licht ~ Violet light # 400 nm
Blaues Licht ~ Blue light # 470 nm
Grünes Licht ~ Green light # 530 nm
Gelbes Licht ~ Yellow light # 580 nm
Rotes Licht ~ Red light # 700 nm
Infrarot (Wärmebild) ~ Infrared (thermal camera) # 0,01 mm ~ 0.01 mm
Mikrowellen im Herd ~ Microwaves in the oven # 12 cm
UKW-Radio ~ FM radio waves # 3 m

R m-mohs | Ordne nach Härte (Mohs-Skala). | Order by hardness (Mohs scale). | 1 = kleinste | 1 = lowest
Talk ~ Talc # 1
Gips ~ Gypsum # 2
Fingernagel ~ Fingernail # 2,5 ~ 2.5
Calcit (Kalkspat) ~ Calcite # 3
Fluorit ~ Fluorite # 4
Apatit ~ Apatite # 5
Feldspat ~ Feldspar # 6
Quarz ~ Quartz # 7
Topas ~ Topaz # 8
Ruby # 9
Diamant ~ Diamond # 10

R m-discoveries | Ordne die Meilensteine der Wissenschaft. | Order the milestones of science. | 1 = am frühesten | 1 = earliest
Kopernikus rückt die Sonne in die Mitte ~ Copernicus puts the Sun at the centre # 1543
Newtons Gravitationsgesetz ~ Newton’s law of gravitation # 1687
Darwins „Entstehung der Arten“ ~ Darwin’s “Origin of Species” # 1859
Mendelejews Periodensystem ~ Mendeleev’s periodic table # 1869
Entdeckung der Röntgenstrahlen ~ Discovery of X-rays # 1895
Spezielle Relativitätstheorie ~ Special relativity # 1905
Penicillin # 1928
Struktur der DNA ~ Structure of DNA # 1953
Klonschaf Dolly ~ Dolly the cloned sheep # 1996
Nachweis des Higgs-Bosons ~ Higgs boson detected # 2012
Erstes Foto eines Schwarzen Lochs ~ First image of a black hole # 2019

R m-ph-scale | Ordne nach pH-Wert. | Order by pH value. | 1 = kleinste | 1 = lowest
Batteriesäure ~ Battery acid # 0
Magensäure ~ Stomach acid # 1,5 ~ 1.5
Zitronensaft ~ Lemon juice # 2,3 ~ 2.3
Orangensaft ~ Orange juice # 3,7 ~ 3.7
Schwarzer Kaffee ~ Black coffee # 5
Milch ~ Milk # 6,6 ~ 6.6
Reines Wasser ~ Pure water # 7
Meerwasser ~ Seawater # 8,1 ~ 8.1
Seifenlauge ~ Soapy water # 9,5 ~ 9.5
Ammoniakreiniger ~ Ammonia cleaner # 11,5 ~ 11.5
Rohrreiniger ~ Drain cleaner # 14

R m-mammal-heart | Ordne die Tiere nach Ruhepuls. | Order the animals by resting heart rate. | 1 = kleinste | 1 = lowest
Blauwal ~ Blue whale # 10/min
Elefant ~ Elephant # 30/min
Pferd ~ Horse # 38/min
Mensch ~ Human # 70/min
Mittelgroßer Hund ~ Medium-sized dog # 95/min
Katze ~ Cat # 150/min
Kaninchen ~ Rabbit # 205/min
Huhn ~ Chicken # 275/min
Hamster # 400/min
Maus ~ Mouse # 600/min
Kolibri im Flug ~ Hummingbird in flight # 1.200/min ~ 1,200/min

N m-science-numbers | Naturwissenschaft in Zahlen | Science in numbers
Neutraler pH-Wert ~ Neutral pH value == 7
Gefrierpunkt von Wasser in Fahrenheit ~ Freezing point of water in Fahrenheit == 32
Schallgeschwindigkeit in der Luft in m/s ~ Speed of sound in air in m/s == 343
Lichtgeschwindigkeit in km/s (gerundet) ~ Speed of light in km/s (rounded) == 300000
Ordnungszahl von Kohlenstoff ~ Atomic number of carbon == 6
Chromosomen in einer menschlichen Körperzelle ~ Chromosomes in a human body cell == 46
Farben des Regenbogens nach Newton ~ Colours of the rainbow, according to Newton == 7
Wasserstoffatome in einem Wassermolekül ~ Hydrogen atoms in a water molecule == 2
Basen (Buchstaben) der DNA ~ Bases (letters) of DNA == 4
Nobelpreise für Marie Curie ~ Nobel Prizes won by Marie Curie == 2
Siedepunkt von Wasser in Kelvin (gerundet) ~ Boiling point of water in kelvin (rounded) == 373

C m-energy-kind | Erneuerbar, fossil oder Kernenergie? | Renewable, fossil or nuclear energy?
ch: r | Erneuerbar | Renewable | Regenerativ
ch: f | Fossil | Fossil fuel | Fossile Energie
ch: n | Kernenergie | Nuclear energy | Atomkraft;Atomenergie;Nuklear;Kernkraft
Wind == r
Kohle ~ Coal == f
Erdgas ~ Natural gas == f
Uran ~ Uranium == n
Biogas == r
Erdwärme ~ Geothermal heat == r
Torf ~ Peat == f
Gezeiten ~ Tides == r
Erdöl ~ Crude oil == f
Plutonium == n
Holzpellets ~ Wood pellets == r

R m-boiling | Ordne nach dem Siedepunkt. | Order by boiling point. | 1 = kleinste | 1 = lowest
Helium # −269 °C
Stickstoff ~ Nitrogen # −196 °C
Sauerstoff ~ Oxygen # −183 °C
Propan (Campinggas) ~ Propane (camping gas) # −42 °C
Butan (Feuerzeuggas) ~ Butane (lighter gas) # −1 °C
Trinkalkohol ~ Drinking alcohol (ethanol) # 78 °C
Wasser ~ Water # 100 °C
Quecksilber ~ Mercury (metal) # 357 °C
Blei ~ Lead # 1.749 °C ~ 1,749 °C
Eisen ~ Iron # 2.862 °C ~ 2,862 °C
Wolfram ~ Tungsten # ca. 5.900 °C ~ c. 5,900 °C

C m-science-branch | Biologie, Chemie, Physik oder Mathe: Wohin gehört der Begriff? | Biology, chemistry, physics or maths: where does the term belong?
ch: b | Biologie | Biology
ch: c | Chemie | Chemistry
ch: p | Physik | Physics
ch: m | Mathematik | Mathematics
Fotosynthese ~ Photosynthesis == b
Periodensystem ~ Periodic table == c
Fliehkraft ~ Centrifugal force == p
Primfaktor ~ Prime factor == m
Mitochondrium ~ Mitochondrion == b
Edelgas ~ Noble gas == c
Hypotenuse == m
Lichtbrechung ~ Refraction of light == p
Logarithmus ~ Logarithm == m
Chromosom ~ Chromosome == b
Elektrischer Widerstand ~ Electrical resistance == p

T m-space-people | Raumfahrt und Sternenkunde: Wer ist gemeint? | Space and astronomy: who is it?
Sah als Erster vier Monde des Jupiter ~ First to see four moons of Jupiter == Galileo Galilei; Galilei; Galileo
Baute erst Hitlers V2, dann die Mondrakete ~ Built Hitler’s V-2, then the Moon rocket == Wernher von Braun; von Braun
Erster zahlender Weltraumtourist, 2001 ~ First paying space tourist, 2001 == Dennis Tito; Tito
Rechnete für die NASA, Heldin in „Hidden Figures“ ~ NASA mathematician in “Hidden Figures” == Katherine Johnson; Johnson
Straßenhündin aus Moskau, 1957 in der Umlaufbahn ~ Stray dog from Moscow, in orbit in 1957 == Laika
Zeigte, dass sich das All ausdehnt ~ Showed that the universe is expanding == Edwin Hubble; Hubble
Präsentierte die Serie „Unser Kosmos“ ~ Presented the TV series “Cosmos” == Carl Sagan; Sagan
Letzter Mensch auf dem Mond, 1972 ~ Last person on the Moon, 1972 == Eugene Cernan; Cernan; Gene Cernan
Darsteller von Captain Kirk, flog mit 90 wirklich ins All ~ Captain Kirk actor who really flew to space at 90 == William Shatner; Shatner
Steuerte die Landefähre „Eagle“ auf den Mond ~ Piloted the lander “Eagle” to the Moon == Neil Armstrong; Armstrong
Gründete SpaceX ~ Founded SpaceX == Elon Musk; Musk

T m-astronaut-countries | Aus welchem Land kommt die Raumfahrerin bzw. der Raumfahrer? | Which country is the astronaut from?
Alexander Gerst == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Samantha Cristoforetti == Italien ~ Italy; Italia
Chris Hadfield == Kanada ~ Canada; Québec ~; ~ Quebec
Thomas Pesquet == Frankreich ~ France; Französische Republik ~
Yang Liwei == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Tim Peake == Vereinigtes Königreich ~ United Kingdom; Großbritannien; Great Britain; UK; England; Britain
Franz Viehböck == Österreich ~ Austria; Republik Österreich ~
Claude Nicollier == Schweiz ~ Switzerland; Suisse; Svizzera
Andreas Mogensen == Dänemark ~ Denmark; Danmark
Rakesh Sharma == Indien ~ India; Republik Indien ~; Bharat
Mark Shuttleworth == Südafrika ~ South Africa; Republik Südafrika ~; RSA; Süd-Afrika; Eswatini; Swasiland; Swaziland

T m-space-agencies | Zu welchem Land gehört die Raumfahrtbehörde? | Which country does the space agency belong to?
NASA == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Roskosmos ~ Roscosmos == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
JAXA == Japan; Nippon
ISRO == Indien ~ India; Republik Indien ~; Bharat
CNES == Frankreich ~ France; Französische Republik ~
DLR == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
ASI == Italien ~ Italy; Italia
CNSA == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
CSA == Kanada ~ Canada; Québec ~; ~ Quebec
KASA (seit 2024) ~ KASA (since 2024) == Südkorea ~ South Korea; Korea; Republik Korea ~; ~ Republic of Korea; Süd-Korea; Nordkorea; North Korea
UKSA == Vereinigtes Königreich ~ United Kingdom; Großbritannien; Great Britain; UK; England; Britain

T m-launch-sites | In welchem Land liegt der Weltraumbahnhof? | In which country is the spaceport?
Cape Canaveral == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Baikonur == Kasachstan ~ Kazakhstan
Plessezk ~ Plesetsk == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Jiuquan == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Sriharikota == Indien ~ India; Republik Indien ~; Bharat
Tanegashima == Japan; Nippon
Alcântara == Brasilien ~ Brazil; Brasil
Mahia ~ Māhia Peninsula == Neuseeland ~ New Zealand; Aotearoa
Esrange bei Kiruna ~ Esrange near Kiruna == Schweden ~ Sweden; Sverige
Andøya == Norwegen ~ Norway; Norge
Palmachim == Israel; Palästina; Palestine

T m-mission-targets | Zu welchem Himmelskörper flog die Mission? | Which celestial body did the mission go to?
Apollo 17 == Mond ~ Moon
Perseverance == Mars
Juno == Jupiter; Iuppiter; Juppiter
Cassini-Huygens == Saturn
Parker Solar Probe == Sonne ~ Sun
Magellan == Venus
Messenger == Merkur ~ Mercury (planet); ~ Mercury
New Horizons == Pluto; Dis Pater
Chang’e 4 == Mond ~ Moon
Viking 1 == Mars
Galileo == Jupiter; Iuppiter; Juppiter

T m-planet-features | Auf bzw. bei welchem Planeten findet man das? | On or around which planet is it found?
Großer Roter Fleck ~ Great Red Spot == Jupiter; Iuppiter; Juppiter
Olympus Mons, höchster Vulkan des Sonnensystems ~ Olympus Mons, the tallest volcano == Mars
Marianengraben ~ Mariana Trench == Erde ~ Earth; Terra
Ein Tag dauert länger als ein Jahr ~ A day lasts longer than a year == Venus
Cassinische Teilung ~ Cassini Division == Saturn
Monde mit Namen von Shakespeare-Figuren ~ Moons named after Shakespeare characters == Uranus
Caloris-Becken und kaum Atmosphäre ~ Caloris Basin and hardly any atmosphere == Merkur ~ Mercury (planet); ~ Mercury
Winde mit über 2.000 km/h, 1846 durch Rechnen gefunden ~ Winds above 2,000 km/h, found by calculation in 1846 == Neptun ~ Neptune; Neptunus
Van-Allen-Gürtel und flüssige Ozeane ~ Van Allen belts and liquid oceans == Erde ~ Earth; Terra
Rover namens Opportunity und Spirit ~ Rovers called Opportunity and Spirit == Mars
Sechseckiger Sturm am Nordpol ~ Hexagonal storm at the north pole == Saturn

T m-constellation-clue | Welches Sternbild ist gemeint? | Which constellation is it?
Jäger mit drei Sternen als Gürtel ~ Hunter with three stars as a belt == Orion
Sieht aus wie ein großes W ~ Looks like a big W == Kassiopeia ~ Cassiopeia
Enthält den Großen Wagen ~ Contains the Plough (Big Dipper) == Großer Bär ~ Great Bear; Ursa Major; Große Bärin
Der Polarstern sitzt an seiner Schwanzspitze ~ The Pole Star is at the tip of its tail == Kleiner Bär ~ Little Bear; Kleiner Wagen ~; ~ Little Dipper; Ursa Minor; Kleine Bärin
Ist auf der Flagge Australiens zu sehen ~ Shown on Australia’s flag == Kreuz des Südens ~ Southern Cross; Crux
Geflügeltes Pferd ~ Winged horse == Pegasus
Tier mit Giftstachel, sein Herz heißt Antares ~ Its red heart is the star Antares and it has a sting == Skorpion ~ Scorpius; ~ Scorpio; ~ Scorpion
Fliegt mit ausgebreiteten Flügeln die Milchstraße entlang ~ Bird flying along the Milky Way == Schwan ~ Cygnus; ~ Swan; Kreuz des Nordens ~; ~ Northern Cross
Hier sitzen die Plejaden auf dem Rücken eines Tieres ~ The Pleiades sit on this animal’s back == Stier ~ Taurus; ~ Bull
Heimat der Sterne Kastor und Pollux ~ Home of the stars Castor and Pollux == Zwillinge ~ Gemini; ~ Twins
Instrument des Orpheus mit dem Stern Wega ~ Orpheus’ instrument, with the star Vega == Leier ~ Lyra; ~ Lyre; ~ Harp; Harfe

T m-movie-spaceships | Aus welchem Film bzw. welcher Serie stammt das Raumschiff? | Which film or series is the spaceship from?
USS Enterprise == Star Trek; Raumschiff Enterprise
Rasender Falke ~ Millennium Falcon == Star Wars; Krieg der Sterne
Nostromo == Alien
Discovery One mit HAL 9000 ~ Discovery One with HAL 9000 == 2001: Odyssee im Weltraum ~ 2001: A Space Odyssey; 2001
Endurance == Interstellar
Planet Express == Futurama
Axiom == WALL·E; Wall-E; Wall E; WALL-E – Der Letzte räumt die Erde auf
Serenity == Firefly; Serenity – Flucht in neue Welten
Heart of Gold / Herz aus Gold ~ Heart of Gold == Per Anhalter durch die Galaxis ~ The Hitchhiker’s Guide to the Galaxy; Per Anhalter durch die Galaxie ~; ~ Hitchhiker’s Guide; Per Anhalter
Milano == Guardians of the Galaxy
Rocinante == The Expanse; Expanse

T m-fictional-planets | In welchem Film, Buch oder welcher Serie gibt es diese Welt? | Which film, book or series is this world from?
Tatooine == Star Wars; Krieg der Sterne
Arrakis == Dune; Der Wüstenplanet
Pandora == Avatar
Krypton == Superman; Man of Steel; Supergirl
Vulkan (Heimat von Spock) ~ Vulcan (home of Spock) == Star Trek; Raumschiff Enterprise
Cybertron == Transformers
Melmac == Alf ~ ALF
Gallifrey == Doctor Who; Dr. Who
Asgard == Thor; Donar; Marvel; Avengers; Marvel Cinematic Universe; MCU
Asteroid B 612 == Der kleine Prinz ~ The Little Prince
Mongo == Flash Gordon

T m-space-songs | Wer singt bzw. spielt den Song mit Weltall-Titel? | Who performs this song with a space title?
Space Oddity == David Bowie; Bowie
Rocket Man == Elton John
Walking on the Moon == The Police; Police; Sting
Supermassive Black Hole == Muse
Champagne Supernova == Oasis
Man on the Moon == R.E.M.; REM
Brain Damage („The Dark Side of the Moon“) ~ Brain Damage (“The Dark Side of the Moon”) == Pink Floyd
Moonlight Shadow == Mike Oldfield; Maggie Reilly
Space Cowboy == Jamiroquai
A Sky Full of Stars == Coldplay
Drops of Jupiter == Train

T m-sky-events | Am Himmel: Was ist gemeint? | In the sky: what is it?
Grüne Schleier über Norwegen ~ Green veils over Norway == Polarlicht ~ Northern lights; Polarlichter ~; ~ Aurora borealis; Nordlicht ~; ~ Aurora; Nordlichter
Verglüht, und man darf sich etwas wünschen ~ It burns up and you make a wish == Sternschnuppe ~ Shooting star; Meteor ~
Zieht einen leuchtenden Schweif hinter sich her ~ Pulls a glowing tail behind it == Komet ~ Comet
Der Mond färbt sich im Erdschatten rot ~ The Moon turns red in the Earth’s shadow == Mondfinsternis ~ Lunar eclipse; Blutmond ~; ~ Blood moon; Totale Mondfinsternis ~; ~ Total lunar eclipse
Der ganze Mond ist beleuchtet, Werwölfe erwachen ~ Werewolves come out when it happens == Vollmond ~ Full moon
Der Mond ist gar nicht zu sehen ~ The Moon cannot be seen at all == Neumond ~ New moon
Hellster Punkt am Morgenhimmel, eigentlich ein Planet ~ Brightest point at dawn, really a planet == Venus; Morgenstern ~; ~ Morning star
Heller Punkt, zieht in Minuten vorbei, Menschen an Bord ~ Bright dot crossing in minutes, with people on board == Internationale Raumstation ~ International Space Station; ISS; Raumstation ~; ~ Space station
Der längste Tag des Jahres ~ The longest day of the year == Sommersonnenwende ~ Summer solstice; Sonnenwende ~; ~ Solstice; Sommeranfang ~; ~ First day of summer
Um den 20. März: zwölf Stunden hell, zwölf dunkel ~ Around 20 March: twelve hours light, twelve dark == Tagundnachtgleiche ~ Equinox; Äquinoktium; Tag-und-Nacht-Gleiche; Frühlingsanfang ~; ~ Spring equinox; Frühlingstagundnachtgleiche ~; ~ Vernal equinox
Orion und Schwan gehören dazu, es gibt genau 88 ~ Orion and Cygnus are two of exactly 88 == Sternbild ~ Constellation; Sternzeichen ~; ~ Star sign; Sternbilder ~; ~ Constellations

T m-weekday-planets | Welchem Himmelskörper verdankt der Wochentag seinen Namen? | Which celestial body gave the weekday its name?
Lundi (Französisch) ~ Lundi (French) == Mond ~ Moon
Martes (Spanisch) ~ Martes (Spanish) == Mars
Mercredi (Französisch) ~ Mercredi (French) == Merkur ~ Mercury (planet); ~ Mercury
Giovedì (Italienisch) ~ Giovedì (Italian) == Jupiter; Iuppiter; Juppiter
Viernes (Spanisch) ~ Viernes (Spanish) == Venus
Saturday (Englisch) ~ Saturday (English) == Saturn
Zondag (Niederländisch) ~ Zondag (Dutch) == Sonne ~ Sun
Nichiyōbi, 日曜日 (Japanisch) ~ Nichiyōbi, 日曜日 (Japanese) == Sonne ~ Sun
Lunedì (Italienisch) ~ Lunedì (Italian) == Mond ~ Moon
Vendredi (Französisch) ~ Vendredi (French) == Venus
Mardi (Französisch) ~ Mardi (French) == Mars

F m-space-films | Spielt der Film mindestens teilweise im Weltall? | Is at least part of the film set in space?
Gravity == +
Interstellar == +
Armageddon == +
Apollo 13 == +
WALL·E == +
Alien == +
Der Marsianer ~ The Martian == +
Arrival == - ## Die Außerirdischen kommen zu uns ~ the aliens come to us
Signs – Zeichen ~ Signs == - ## Kornkreise auf einer Farm ~ crop circles on a farm
District 9 == - ## Johannesburg
Tenet == -

F m-is-star | Ist es ein Stern (eine selbst leuchtende Sonne)? | Is it a star (a sun that shines by itself)?
Sirius == +
Beteigeuze ~ Betelgeuse == +
Wega ~ Vega == +
Proxima Centauri == +
Rigel == +
Polarstern ~ Pole Star (Polaris) == +
Morgenstern ~ Morning star == - ## Venus
Ganymed ~ Ganymede == - ## Jupitermond ~ a moon of Jupiter
Andromeda-Galaxie ~ Andromeda Galaxy == - ## Billion Sterne ~ a trillion stars
Vesta == - ## Asteroid ~ asteroid
Eris == - ## Zwergplanet ~ dwarf planet

F m-naked-eye | Kann man es am Himmel mit bloßem Auge sehen? | Can you see it in the sky with the naked eye?
Jupiter == +
Saturn == +
Merkur ~ Mercury (planet) == + ## kurz nach Sonnenuntergang oder vor Sonnenaufgang ~ just after sunset or before sunrise
Internationale Raumstation ~ International Space Station == +
Andromeda-Galaxie ~ Andromeda Galaxy == + ## 2,5 Mio. Lichtjahre entfernt ~ 2.5 million light years away
Mars == +
Neptun ~ Neptune == -
Pluto == -
Proxima Centauri == - ## nah, aber zu schwach ~ close, but too faint
Fußspuren auf dem Mond ~ Footprints on the Moon == -
Hubble-Tiefenfeld-Galaxien ~ Galaxies in the Hubble Deep Field == -

F m-moon-facts | Rund um den Mond: Stimmt das? | All about the Moon: is it true?
Man sieht von der Erde aus immer dieselbe Seite ~ We always see the same side from Earth == +
Dort wurde Golf gespielt ~ Golf has been played there == + ## Alan Shepard, 1971
Er entfernt sich langsam von der Erde ~ It is slowly moving away from Earth == + ## 3,8 cm pro Jahr ~ 3.8 cm a year
Zwölf Menschen haben ihn betreten ~ Twelve people have walked on it == +
Alle Menschen auf dem Mond waren Amerikaner ~ Everyone who walked on it was American == +
Die Rückseite ist immer dunkel ~ The far side is always dark == -
Er leuchtet aus eigener Kraft ~ It shines with its own light == -
Dort herrscht gar keine Schwerkraft ~ There is no gravity there at all == - ## ein Sechstel der Erde ~ a sixth of Earth’s
Seine Meere waren einst mit Wasser gefüllt ~ Its “seas” were once full of water == - ## erstarrte Lava ~ solidified lava
Ein Mondtag dauert rund 24 Stunden ~ A lunar day lasts about 24 hours == - ## rund 29,5 Erdentage ~ about 29.5 Earth days
Eine Frau war schon auf dem Mond ~ A woman has walked on the Moon == -

F m-dwarf-planets | Ist es einer der fünf anerkannten Zwergplaneten? | Is it one of the five recognised dwarf planets?
Pluto == +
Ceres == +
Eris == +
Makemake == +
Haumea == +
Titan ~ Titan (moon) == - ## Saturnmond ~ a moon of Saturn
Vesta == - ## Asteroid ~ asteroid
Charon == - ## Plutomond ~ a moon of Pluto
Triton == - ## Neptunmond ~ a moon of Neptune
Oumuamua ~ ʻOumuamua == - ## Besucher von außerhalb des Sonnensystems ~ visitor from outside the solar system
Antares == - ## Stern ~ star

R m-sky-brightness | Ordne nach Helligkeit am Himmel (maximal). | Order by brightness in the sky (at its brightest). | 1 = am hellsten | 1 = brightest
Sonne ~ Sun # −26,7 mag ~ −26.7 mag
Full moon # −12,7 mag ~ −12.7 mag
Venus # −4,9 mag ~ −4.9 mag
Jupiter # −2,9 mag ~ −2.9 mag
Sirius # −1,5 mag ~ −1.5 mag
Wega ~ Vega # 0,0 mag ~ 0.0 mag
Polarstern ~ Pole Star (Polaris) # 2,0 mag ~ 2.0 mag
Andromeda-Galaxie ~ Andromeda Galaxy # 3,4 mag ~ 3.4 mag
Uranus # 5,4 mag ~ 5.4 mag
Neptun ~ Neptune # 7,8 mag ~ 7.8 mag
Pluto # 13,7 mag ~ 13.7 mag

R m-gravity | Ordne nach Schwerkraft an der Oberfläche. | Order by surface gravity. | 1 = kleinste | 1 = lowest
Ceres # 0,03 g ~ 0.03 g
Pluto # 0,06 g ~ 0.06 g
Mond ~ Moon # 0,17 g ~ 0.17 g
Mars # 0,38 g ~ 0.38 g
Uranus # 0,89 g ~ 0.89 g
Venus # 0,90 g ~ 0.90 g
Erde ~ Earth # 1 g
Neptun ~ Neptune # 1,14 g ~ 1.14 g
Jupiter # 2,5 g ~ 2.5 g
Sonne ~ Sun # 28 g
Neutronenstern ~ Neutron star # 200 Mrd. g ~ 200 bn g

R m-universe-history | Ordne die Geschichte von Weltall und Erde. | Order the history of the universe and Earth. | 1 = am frühesten | 1 = earliest
Urknall ~ Big Bang # vor 13,8 Mrd. Jahren ~ 13.8 bn years ago
Erste Sterne leuchten ~ First stars shine # vor 13,6 Mrd. Jahren ~ 13.6 bn years ago
Entstehung der Erde ~ Formation of the Earth # vor 4,5 Mrd. Jahren ~ 4.5 bn years ago
Erstes Leben ~ First life # vor 3,8 Mrd. Jahren ~ 3.8 bn years ago
Sauerstoff reichert sich in der Luft an ~ Oxygen builds up in the air # vor 2,4 Mrd. Jahren ~ 2.4 bn years ago
Erste Fische ~ First fish # vor 520 Mio. Jahren ~ 520 m years ago
Erste Dinosaurier ~ First dinosaurs # vor 235 Mio. Jahren ~ 235 m years ago
Asteroid löscht die Dinosaurier aus ~ Asteroid wipes out the dinosaurs # vor 66 Mio. Jahren ~ 66 m years ago
Homo sapiens # vor 300.000 Jahren ~ 300,000 years ago
Ackerbau ~ Farming # vor 11.000 Jahren ~ 11,000 years ago
Pyramiden von Gizeh ~ Pyramids of Giza # vor 4.500 Jahren ~ 4,500 years ago

N m-spaceflight-numbers | Raumfahrt in Zahlen | Spaceflight in numbers
Nummer der ersten Apollo-Mission mit Landung ~ Number of the first Apollo mission to land == 11
Jahr des ersten Menschen im All ~ Year of the first human in space == 1961
Jahr der ersten Mondlandung ~ Year of the first Moon landing == 1969
Jahr der bisher letzten Landung von Menschen auf dem Mond ~ Year people last walked on the Moon == 1972
Menschen, die auf dem Mond waren ~ People who have walked on the Moon == 12
Space Shuttles, die ins All flogen ~ Space shuttles that flew into space == 5
Umläufe der ISS um die Erde pro Tag ~ ISS orbits of the Earth per day == 16
Jahr, in dem Pluto den Planetenstatus verlor ~ Year Pluto stopped being a planet == 2006
Jahr, in dem die erste Crew auf die ISS zog ~ Year the first crew moved into the ISS == 2000
Jahr, in dem die Hunde Belka und Strelka lebend zurückkehrten ~ Year the dogs Belka and Strelka came back alive == 1960
Planeten in unserem Sonnensystem ~ Planets in our solar system == 8

C m-body-kind | Planet, Mond, Stern oder Raumfahrzeug? | Planet, moon, star or spacecraft?
ch: p | Planet | Planet
ch: m | Mond | Moon
ch: s | Stern | Star | Sonne;Sun
ch: r | Raumfahrzeug | Spacecraft | Sonde;Raumsonde;Probe;Satellit;Satellite;Raumschiff;Spaceship;Rakete;Rocket
Io == m ## Jupiter
Aldebaran == s
Hayabusa == r ## Japan
Callisto == m ## Jupiter
Uranus == p
Enceladus == m ## Saturn
Mariner 9 == r ## Mars
Antares == s
Phobos == m ## Mars
Rosetta == r ## ESA
Deneb == s

T m-doctors | Was behandelt diese Fachärztin bzw. dieser Facharzt vor allem? | What does this medical specialist mainly treat?
Dermatologe ~ Dermatologist == Haut ~ Skin; Hautkrankheiten ~; ~ Skin diseases
Kardiologe ~ Cardiologist == Herz ~ Heart
Ophthalmologe ~ Ophthalmologist == Augen ~ Eyes; Auge ~; ~ Eye
Onkologe ~ Oncologist == Krebs ~ Cancer; Tumore ~; ~ Tumours; ~ Tumors; Tumoren ~; Krebserkrankungen ~; Tumorerkrankungen ~
Nephrologe ~ Nephrologist == Nieren ~ Kidneys; Niere ~; ~ Kidney
Hepatologe ~ Hepatologist == Leber ~ Liver
Pädiater ~ Paediatrician == Kinder ~ Children; Kinderkrankheiten ~; ~ Kids; Babys ~; ~ Babies; Säuglinge ~; Kleinkinder ~
Neurologe ~ Neurologist == Nerven ~ Nerves; Nervensystem ~; ~ Nervous system; Gehirn ~; ~ Brain
Geriater ~ Geriatrician == Alte Menschen ~ Elderly people; Senioren ~; ~ Old people; Alte ~; ~ Seniors
Pneumologe ~ Pulmonologist == Lunge ~ Lungs; ~ Lung; Atemwege ~; ~ Airways
Veterinär ~ Veterinarian == Tiere ~ Animals

T m-body-clue | Welcher Körperteil ist gemeint? | Which part of the body is it?
Nach einem griechischen Helden benannt, über der Ferse ~ Named after a Greek hero, above the heel == Achillessehne ~ Achilles tendon; Achillesferse ~; ~ Achilles
Hebt und senkt sich beim Atmen, zuckt bei Schluckauf ~ Muscle that moves with breathing and hiccups == Zwerchfell ~ Diaphragm; Diaphragma ~
Vibriert, wenn Schall ins Ohr dringt ~ Vibrates when sound enters the ear == Trommelfell ~ Eardrum
Knubbel vorn am Hals, bei Männern gut zu sehen ~ Lump at the front of the neck, visible in men == Adamsapfel ~ Adam’s apple; Kehlkopf ~; ~ Larynx
Andenken an die Zeit im Mutterleib ~ Reminder of the umbilical cord == Bauchnabel ~ Navel; Nabel ~; ~ Belly button
Kommen als letzte und müssen oft raus ~ Come in last and often have to come out == Weisheitszähne ~ Wisdom teeth; Weisheitszahn ~; ~ Wisdom tooth
Rest eines Schwanzes am Ende der Wirbelsäule ~ Very end of the spine, hurts if you fall on it == Steißbein ~ Tailbone; ~ Coccyx
Scheibe im Knie, die beim Sport oft reißt ~ Cartilage in the knee, often torn in sport == Meniskus ~ Meniscus
Farbiger Ring um die Pupille ~ Coloured ring around the pupil == Iris; Regenbogenhaut
Muskel, auf dem man sitzt ~ The muscle you sit on == Gesäß ~ Buttocks; Po ~; ~ Bottom; Hintern ~; ~ Glutes; Gesäßmuskel ~; ~ Gluteus maximus; Popo ~; ~ Bum; Arsch ~; ~ Butt; Gluteus ~; Popsch ~; Hinterteil ~; Allerwertester ~
Verbindet Mund und Magen ~ Connects the mouth and the stomach == Speiseröhre ~ Oesophagus; ~ Esophagus; ~ Gullet; Ösophagus
`);

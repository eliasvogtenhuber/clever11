/* Clever11 – extra deck 3, written as plain text to keep it short. German ~ English; one text = same in both languages.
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
T x-space-missions | Welche Mission bzw. welches Raumfahrzeug ist gemeint? | Which mission or spacecraft is it?
Erster Satellit der Welt (1957) ~ World’s first satellite (1957) == Sputnik 1; Sputnik
Brachte 1969 die ersten Menschen auf den Mond ~ Took the first people to the Moon in 1969 == Apollo 11
Weltraumteleskop seit 1990 ~ Space telescope since 1990 == Hubble; Hubble-Weltraumteleskop ~ Hubble Space Telescope
Am weitesten von der Erde entfernte Sonde ~ Probe farthest from Earth == Voyager 1; Voyager
Flog 2015 am Pluto vorbei ~ Flew past Pluto in 2015 == New Horizons
Setzte 2014 „Philae“ auf einem Kometen ab ~ Dropped “Philae” on a comet in 2014 == Rosetta
Erster Rover auf dem Mars (1997) ~ First rover on Mars (1997) == Sojourner; Pathfinder; Mars Pathfinder
Kleiner Hubschrauber auf dem Mars ~ Small helicopter on Mars == Ingenuity
Umkreiste bis 2017 den Saturn ~ Orbited Saturn until 2017 == Cassini; Cassini-Huygens
Mondflug mit Explosion an Bord (1970) ~ Moon flight with an explosion on board (1970) == Apollo 13
Großes Infrarot-Teleskop, Ende 2021 gestartet ~ Large infrared telescope launched in late 2021 == James Webb; James-Webb-Weltraumteleskop ~ James Webb Space Telescope; Webb; JWST

F x-space-facts | Weltall: Stimmt das? | Space: is it true?
Auf der Venus ist es heißer als auf dem Merkur ~ Venus is hotter than Mercury == + ## Schuld ist der Treibhauseffekt ~ because of the greenhouse effect
Der Saturn hat eine geringere Dichte als Wasser ~ Saturn is less dense than water == +
Auch der Jupiter hat Ringe ~ Jupiter has rings, too == +
Der Mars hat zwei Monde ~ Mars has two moons == + ## Phobos und Deimos ~ Phobos and Deimos
Der Uranus liegt fast auf der Seite ~ Uranus is tilted almost on its side == +
Auf dem Mond hört man keinen Schall ~ There is no sound on the Moon == + ## Es gibt keine Luft ~ there is no air
Die Sonne ist ein Roter Riese ~ The Sun is a red giant == - ## Das wird sie erst in Milliarden Jahren ~ only in billions of years
Sonnenlicht braucht acht Stunden zur Erde ~ Sunlight takes eight hours to reach Earth == - ## Acht Minuten ~ eight minutes
Der Mond dreht sich nicht um sich selbst ~ The Moon does not rotate == - ## Einmal pro Umlauf ~ once per orbit
Ein Lichtjahr ist eine Zeitspanne ~ A light-year is a length of time == - ## Es ist eine Entfernung ~ it is a distance
Sternschnuppen sind verglühende Sterne ~ Shooting stars are burning stars == - ## Es sind Staubkörner und Steinchen ~ they are grains of dust and rock

T x-star-constellation | In welchem Sternbild liegt der Stern? | Which constellation is the star in?
Sirius == Großer Hund ~ Canis Major; ~ Great Dog; ~ Greater Dog
Polarstern ~ Polaris (North Star) == Kleiner Bär ~ Ursa Minor; Kleiner Wagen ~ Little Dipper; ~ Little Bear
Beteigeuze ~ Betelgeuse == Orion
Wega ~ Vega == Leier ~ Lyra; ~ Lyre
Aldebaran == Stier ~ Taurus; ~ Bull
Antares == Skorpion ~ Scorpius; ~ Scorpio
Regulus == Löwe ~ Leo; ~ Lion
Spica == Jungfrau ~ Virgo
Atair ~ Altair == Adler ~ Aquila; ~ Eagle
Deneb == Schwan ~ Cygnus; ~ Swan
Kastor ~ Castor == Zwillinge ~ Gemini; ~ Twins

T x-astronauts | Raumfahrt: Wer ist gemeint? | Space travel: who is it?
Erster Mensch im All (1961) ~ First person in space (1961) == Juri Gagarin ~ Yuri Gagarin; Gagarin
Betrat als Zweiter den Mond ~ Second person to walk on the Moon == Buzz Aldrin; Aldrin; Edwin Aldrin
Blieb bei Apollo 11 allein in der Umlaufbahn ~ Stayed alone in orbit during Apollo 11 == Michael Collins; Collins
Erste Frau im All (1963) ~ First woman in space (1963) == Walentina Tereschkowa ~ Valentina Tereshkova; Tereschkowa ~ Tereshkova
Erster Deutscher im All (1978) ~ First German in space (1978) == Sigmund Jähn; Jähn
Sang „Space Oddity“ auf der ISS ~ Sang “Space Oddity” on the ISS == Chris Hadfield; Hadfield
Deutscher Kommandant der ISS (2018) ~ German commander of the ISS (2018) == Alexander Gerst; Gerst; Astro-Alex
Erste US-Amerikanerin im All (1983) ~ First American woman in space (1983) == Sally Ride; Ride
Erster Österreicher im All (1991) ~ First Austrian in space (1991) == Franz Viehböck; Viehböck
Umkreiste 1962 als erster US-Amerikaner die Erde ~ First American to orbit the Earth (1962) == John Glenn; Glenn
Schlug auf dem Mond Golfbälle ~ Hit golf balls on the Moon == Alan Shepard; Shepard

R x-rank-rotation | Ordne nach Dauer einer Drehung um die eigene Achse. | Order by the time of one rotation. | 1 = dreht sich am schnellsten | 1 = rotates fastest
Jupiter # 9,9 Stunden ~ 9.9 hours
Saturn # 10,7 Stunden ~ 10.7 hours
Neptun ~ Neptune # 16 Stunden ~ 16 hours
Uranus # 17 Stunden ~ 17 hours
Erde ~ Earth # 23,9 Stunden ~ 23.9 hours
Mars # 24,6 Stunden ~ 24.6 hours
Pluto # 6,4 Tage ~ 6.4 days
Sonne (am Äquator) ~ Sun (at the equator) # 25 Tage ~ 25 days
Mond ~ Moon # 27 Tage ~ 27 days
Merkur ~ Mercury # 59 Tage ~ 59 days
Venus # 243 Tage ~ 243 days

T x-space-terms | Weltall: Welcher Begriff ist gemeint? | Space: which term is it?
Gewaltige Explosion eines Sterns ~ Huge explosion of a star == Supernova; Nova
Verschluckt sogar Licht ~ Swallows even light == Schwarzes Loch ~ Black hole
Beginn des Universums ~ Beginning of the universe == Urknall ~ Big Bang
Unsere Galaxie ~ Our galaxy == Milchstraße ~ Milky Way
Der Mond schiebt sich vor die Sonne ~ The Moon moves in front of the Sun == Sonnenfinsternis ~ Solar eclipse
Brocken aus dem All, der am Boden ankommt ~ Rock from space that reaches the ground == Meteorit ~ Meteorite
Mittlerer Abstand Erde–Sonne als Maß ~ Average Earth–Sun distance as a unit == Astronomische Einheit ~ Astronomical unit; AE ~ AU
Zone der Eiskörper jenseits des Neptun ~ Zone of icy bodies beyond Neptune == Kuipergürtel ~ Kuiper belt
Grenze eines Schwarzen Lochs ~ Boundary of a black hole == Ereignishorizont ~ Event horizon
Schnell rotierender Stern, der regelmäßig „blinkt“ ~ Fast-spinning star that “blinks” regularly == Pulsar; Neutronenstern ~ Neutron star
Planet um einen fremden Stern ~ Planet around another star == Exoplanet; Extrasolarer Planet ~ Extrasolar planet

F x-body-facts | Der menschliche Körper: Stimmt das? | The human body: is it true?
Babys haben mehr Knochen als Erwachsene ~ Babies have more bones than adults == + ## Einige wachsen später zusammen ~ some fuse later
Fingernägel wachsen schneller als Zehennägel ~ Fingernails grow faster than toenails == +
Der Dünndarm ist länger als der Dickdarm ~ The small intestine is longer than the large one == +
Man kann mit offenen Augen niesen ~ You can sneeze with your eyes open == +
Die Hornhaut des Auges hat keine Blutgefäße ~ The cornea has no blood vessels == +
Der kleinste Knochen sitzt im Ohr ~ The smallest bone is in the ear == + ## Der Steigbügel ~ the stirrup
Haare und Nägel wachsen nach dem Tod weiter ~ Hair and nails keep growing after death == - ## Die Haut zieht sich zurück ~ the skin shrinks back
Wir nutzen nur 10 % des Gehirns ~ We only use 10% of our brain == -
Blut ohne Sauerstoff ist blau ~ Blood without oxygen is blue == - ## Dunkelrot ~ dark red
Fingerknacken führt zu Arthrose ~ Cracking your knuckles causes arthritis == -
Scharfes schmeckt man mit eigenen Geschmacksknospen ~ There are taste buds for “spicy” == - ## Schärfe ist ein Schmerzreiz ~ spiciness is a pain signal

T x-body-where | Zu welchem Körperteil bzw. Organ gehört das? | Which body part or organ does it belong to?
Elle ~ Ulna == Unterarm ~ Forearm; Arm; ~ Lower arm
Bizeps ~ Biceps == Oberarm ~ Upper arm; Arm
Wadenbein ~ Fibula == Unterschenkel ~ Lower leg; Bein ~ Leg; ~ Calf
Meniskus ~ Meniscus == Knie ~ Knee; Kniegelenk ~ Knee joint
Steigbügel ~ Stirrup (stapes) == Ohr ~ Ear; Mittelohr ~ Middle ear
Iris == Auge ~ Eye
Achillessehne ~ Achilles tendon == Ferse ~ Heel; Fuß ~ Foot; Bein ~ Leg; ~ Ankle
Atlas (Wirbel) ~ Atlas (vertebra) == Hals ~ Neck; Nacken ~; Wirbelsäule ~ Spine; Halswirbelsäule ~
Mitralklappe ~ Mitral valve == Herz ~ Heart
Hippocampus == Gehirn ~ Brain; Hirn ~
Langerhans-Inseln ~ Islets of Langerhans == Bauchspeicheldrüse ~ Pancreas; Pankreas ~

T x-disease | Welche Krankheit ist gemeint? | Which disease is it?
Seefahrern fehlte Vitamin C ~ Sailors lacked vitamin C == Skorbut ~ Scurvy
Behandelt man mit Insulin ~ Treated with insulin == Diabetes; Zuckerkrankheit ~; Zucker ~; Diabetes mellitus
„Schwarzer Tod“ des Mittelalters ~ “Black Death” of the Middle Ages == Pest ~ Plague; Beulenpest ~ Bubonic plague
Fieber, übertragen durch die Anophelesmücke ~ Fever spread by Anopheles mosquitoes == Malaria; Sumpffieber ~
Früher „Schwindsucht“ genannt ~ Once called “consumption” == Tuberkulose ~ Tuberculosis; TBC ~ TB
Seit 1980 dank Impfung ausgerottet ~ Wiped out by vaccination since 1980 == Pocken ~ Smallpox; Blattern ~; Variola ~
Harnsäure-Kristalle in den Gelenken ~ Uric acid crystals in the joints == Gicht ~ Gout
Zittern durch Dopaminmangel ~ Tremor from a lack of dopamine == Parkinson; Morbus Parkinson ~ Parkinson’s disease
Der Darm verträgt kein Gluten ~ The gut can’t handle gluten == Zöliakie ~ Coeliac disease; ~ Celiac disease; Sprue
Tödlich, übertragen durch den Biss kranker Tiere ~ Deadly, spread by the bite of sick animals == Tollwut ~ Rabies; Lyssa ~
Haut und Augen werden gelb ~ Skin and eyes turn yellow == Gelbsucht ~ Jaundice; Hepatitis; Ikterus ~

R x-rank-organs | Ordne nach Gewicht beim Erwachsenen. | Order by weight in an adult. | 1 = am leichtesten | 1 = lightest
Zirbeldrüse ~ Pineal gland # 0,1 g ~ 0.1 g
Hirnanhangdrüse ~ Pituitary gland # 0,6 g ~ 0.6 g
Augapfel ~ Eyeball # 7,5 g ~ 7.5 g
Schilddrüse ~ Thyroid gland # etwa 20 g ~ about 20 g
Bauchspeicheldrüse ~ Pancreas # etwa 90 g ~ about 90 g
Eine Niere ~ One kidney # etwa 150 g ~ about 150 g
Herz ~ Heart # etwa 300 g ~ about 300 g
Ein Lungenflügel ~ One lung # etwa 550 g ~ about 550 g
Gehirn ~ Brain # etwa 1,35 kg ~ about 1.35 kg
Leber ~ Liver # etwa 1,6 kg ~ about 1.6 kg
Haut ~ Skin # mehrere Kilogramm ~ several kilograms

T x-med-words | Was bedeutet das Fachwort im Alltag? | What is the everyday word for it?
Fraktur ~ Fracture == Knochenbruch ~ Broken bone; Bruch ~ Break; Gebrochener Knochen ~
Hämatom ~ Haematoma == Bluterguss ~ Bruise; Blauer Fleck ~
Hypertonie ~ Hypertension == Bluthochdruck ~ High blood pressure; Hoher Blutdruck ~
Myopie ~ Myopia == Kurzsichtigkeit ~ Short-sightedness; Kurzsichtig ~ Short-sighted; ~ Nearsightedness
Insomnie ~ Insomnia == Schlaflosigkeit ~ Sleeplessness; Schlafstörung ~ Sleep disorder; ~ Trouble sleeping
Pneumonie ~ Pneumonia == Lungenentzündung ~ Lung infection; ~ Lung inflammation
Epistaxis == Nasenbluten ~ Nosebleed
Varizen ~ Varices == Krampfadern ~ Varicose veins
Influenza == Grippe ~ Flu
Singultus == Schluckauf ~ Hiccups; ~ Hiccup; Schnackerl ~
Emesis == Erbrechen ~ Vomiting; Kotzen ~ Throwing up; Übergeben ~; Brechen ~; Speiben ~; Erbrochenes ~

T x-made-in-body | Wo im Körper wird das gebildet? | Where in the body is it made?
Insulin == Bauchspeicheldrüse ~ Pancreas; Pankreas ~
Adrenalin ~ Adrenaline == Nebennieren ~ Adrenal glands; Nebenniere ~ Adrenal gland; Nebennierenmark ~
Galle ~ Bile == Leber ~ Liver
Pepsin == Magen ~ Stomach
Melatonin == Zirbeldrüse ~ Pineal gland; Gehirn ~ Brain; Epiphyse ~
Thyroxin ~ Thyroxine == Schilddrüse ~ Thyroid; ~ Thyroid gland; Thyreoidea ~
Testosteron ~ Testosterone == Hoden ~ Testicles; ~ Testes; Testikel ~
Östrogen ~ Oestrogen == Eierstöcke ~ Ovaries; Eierstock ~ Ovary; Ovarien ~
Wachstumshormon ~ Growth hormone == Hirnanhangdrüse ~ Pituitary gland; Hypophyse ~ Pituitary
Urin ~ Urine == Nieren ~ Kidneys; Niere ~ Kidney
Rote Blutkörperchen ~ Red blood cells == Knochenmark ~ Bone marrow; Knochen ~ Bones

T x-bones-latin | Wie heißt der Knochen im Alltag? | What is the everyday name of the bone?
Femur == Oberschenkelknochen ~ Thigh bone; Oberschenkel ~ Thigh
Patella == Kniescheibe ~ Kneecap; ~ Knee cap
Clavicula ~ Clavicle == Schlüsselbein ~ Collarbone
Scapula == Schulterblatt ~ Shoulder blade
Sternum == Brustbein ~ Breastbone
Costa == Rippe ~ Rib; Rippen ~ Ribs
Cranium == Schädel ~ Skull; Schädelknochen ~
Mandibula ~ Mandible == Unterkiefer ~ Lower jaw; Kiefer ~ Jaw; ~ Jawbone
Tibia == Schienbein ~ Shinbone; ~ Shin
Os coccygis ~ Coccyx == Steißbein ~ Tailbone; Steiß ~
Pelvis == Becken ~ Hip bone; ~ Hips; ~ Hip; Beckenknochen ~

F x-vitamin-c | Enthält es viel Vitamin C? (roh) | Is it rich in vitamin C? (raw)
Paprika ~ Bell pepper == +
Hagebutte ~ Rose hip == +
Petersilie ~ Parsley == +
Brokkoli ~ Broccoli == +
Sanddorn ~ Sea buckthorn == +
Schwarze Johannisbeere ~ Blackcurrant == +
Haferflocken ~ Oats == -
Olivenöl ~ Olive oil == -
Hühnerei ~ Hen’s egg == -
Camembert == -
Reis ~ Rice == -

R x-rank-medicine | Ordne die Meilensteine der Medizin. | Order the milestones of medicine. | 1 = am frühesten | 1 = earliest
Erste Pockenimpfung ~ First smallpox vaccination # 1796
Stethoskop ~ Stethoscope # 1816
Erste öffentliche Operation mit Äthernarkose ~ First public operation under ether # 1846
Entdeckung der Röntgenstrahlen ~ Discovery of X-rays # 1895
Aspirin kommt auf den Markt ~ Aspirin goes on sale # 1899
Entdeckung der Blutgruppen ~ Discovery of blood groups # 1901
Erste Behandlung mit Insulin ~ First treatment with insulin # 1922
Entdeckung des Penicillins ~ Discovery of penicillin # 1928
Erste Herztransplantation ~ First human heart transplant # 1967
Erstes „Retortenbaby“ ~ First “test-tube baby” # 1978
Klonschaf Dolly ~ Dolly the cloned sheep # 1996

T x-real-names | Unter welchem Namen ist die Person berühmt? | Under which name is this person famous?
Gordon Sumner == Sting
Archibald Leach == Cary Grant; Grant
Cherilyn Sarkisian == Cher
Mark Sinclair == Vin Diesel; Diesel
Peter Gene Hernandez == Bruno Mars; Mars
Caryn Johnson == Whoopi Goldberg; Whoopi; Goldberg
Jorge Mario Bergoglio == Papst Franziskus ~ Pope Francis; Franziskus ~ Francis; Franziskus I. ~ Francis I
Samuel Langhorne Clemens == Mark Twain; Twain
Norma Jeane Mortenson == Marilyn Monroe; Monroe
Paul Hewson == Bono; Bono Vox
Charles Lutwidge Dodgson == Lewis Carroll; Carroll

T x-born-where | In welchem heutigen Land wurde die Person geboren? | In which present-day country was this person born?
Nikola Tesla == Kroatien ~ Croatia ## in Smiljan
Freddie Mercury == Tansania ~ Tanzania; Sansibar ~ Zanzibar ## auf Sansibar ~ on Zanzibar
Mutter Teresa ~ Mother Teresa == Nordmazedonien ~ North Macedonia; Mazedonien ~ Macedonia ## in Skopje
Elon Musk == Südafrika ~ South Africa
Keanu Reeves == Libanon ~ Lebanon ## in Beirut
Mila Kunis == Ukraine
Marie Curie == Polen ~ Poland ## in Warschau ~ in Warsaw
Bruce Willis == Deutschland ~ Germany ## in Idar-Oberstein
Che Guevara == Argentinien ~ Argentina ## in Rosario
Christoph Kolumbus ~ Christopher Columbus == Italien ~ Italy ## in Genua ~ in Genoa
Emma Watson == Frankreich ~ France ## in Paris

R x-rank-height | Ordne nach Körpergröße (ungefähr). | Order by height (roughly). | 1 = am kleinsten | 1 = shortest
Danny DeVito # 1,47 m ~ 1.47 m
Lady Gaga # 1,55 m ~ 1.55 m
Daniel Radcliffe # 1,65 m ~ 1.65 m
Tom Cruise # 1,70 m ~ 1.70 m
Brad Pitt # 1,80 m ~ 1.80 m
Barack Obama # 1,87 m ~ 1.87 m
Usain Bolt # 1,95 m ~ 1.95 m
Michael Jordan # 1,98 m ~ 1.98 m
Magic Johnson # 2,06 m ~ 2.06 m
Dirk Nowitzki # 2,13 m ~ 2.13 m
Yao Ming # 2,29 m ~ 2.29 m

T x-who-was-it | Wer ist gemeint? | Who is it?
Schrieb um 1843 das erste Computerprogramm ~ Wrote the first computer program around 1843 == Ada Lovelace; Lovelace
Blieb 1955 im Bus sitzen ~ Refused to give up her bus seat in 1955 == Rosa Parks; Parks
Flog 1932 als erste Frau allein über den Atlantik ~ First woman to fly the Atlantic alone (1932) == Amelia Earhart; Earhart
Flog 1927 als Erster allein nonstop über den Atlantik ~ First solo non-stop flight across the Atlantic (1927) == Charles Lindbergh; Lindbergh
27 Jahre in Haft, dann Präsident ~ 27 years in prison, then president == Nelson Mandela; Mandela; Madiba
Jüngster Mensch mit Nobelpreis ~ Youngest Nobel Prize winner == Malala Yousafzai; Malala; Yousafzai
Lebte und forschte unter Schimpansen ~ Lived with and studied chimpanzees == Jane Goodall; Goodall
„Dame mit der Lampe“, Pionierin der Krankenpflege ~ “Lady with the Lamp”, nursing pioneer == Florence Nightingale; Nightingale
Begann 2018 allein den Schulstreik fürs Klima ~ Started a school strike for the climate alone in 2018 == Greta Thunberg; Thunberg; Greta
Meeresforscher mit roter Mütze ~ Ocean explorer with a red cap == Jacques Cousteau; Cousteau; Jacques-Yves Cousteau
Berühmtester Entfesselungskünstler ~ Most famous escape artist == Harry Houdini; Houdini

F x-under-40 | Starb die Person vor ihrem 40. Geburtstag? | Did this person die before turning 40?
Wolfgang Amadeus Mozart == + ## mit 35 ~ at 35
Che Guevara == + ## mit 39 ~ at 39
Prinzessin Diana ~ Princess Diana == + ## mit 36 ~ at 36
Bob Marley == + ## mit 36 ~ at 36
Marilyn Monroe == + ## mit 36 ~ at 36
Martin Luther King == + ## mit 39 ~ at 39
Elvis Presley == - ## mit 42 ~ at 42
John F. Kennedy == - ## mit 46 ~ at 46
Freddie Mercury == - ## mit 45 ~ at 45
Michael Jackson == - ## mit 50 ~ at 50
Steve Jobs == - ## mit 56 ~ at 56

T x-siblings | Wie heißt das berühmte Geschwister? | Who is the famous sibling?
Venus Williams == Serena Williams; Serena
Ralf Schumacher == Michael Schumacher; Michael
Jacob Grimm == Wilhelm Grimm; Wilhelm
Orville Wright == Wilbur Wright; Wilbur
Liam Gallagher == Noel Gallagher; Noel
Maggie Gyllenhaal == Jake Gyllenhaal; Jake
Shirley MacLaine == Warren Beatty; Beatty; Warren
Vitali Klitschko == Wladimir Klitschko ~ Wladimir Klitschko; Wladimir; Vladimir
Romulus == Remus
Kain ~ Cain == Abel; Seth; Set ~
Ashley Olsen == Mary-Kate Olsen; Mary-Kate; Elizabeth Olsen; Elizabeth

C x-nobel-field | In welchem Fach bekam die Person den Nobelpreis? | In which field did this person win the Nobel Prize?
ch: phy | Physik | Physics | Physiker;Physicist
ch: che | Chemie | Chemistry | Chemiker
ch: med | Medizin | Medicine | Physiologie;Physiology;Medizin oder Physiologie
ch: lit | Literatur | Literature
ch: pea | Frieden | Peace | Friedensnobelpreis;Peace Prize
ch: eco | Wirtschaft | Economics | Wirtschaftswissenschaften;Ökonomie;Economy
Albert Einstein == phy
Bob Dylan == lit
Otto Hahn == che
Alexander Fleming == med
Willy Brandt == pea
John Nash == eco ## bekannt aus „A Beautiful Mind“ ~ known from “A Beautiful Mind”
Winston Churchill == lit
Fritz Haber == che
Robert Koch == med
Werner Heisenberg == phy
Desmond Tutu == pea

N x-num-people | Berühmte Zahlen: Wie viele? | Famous numbers: how many?
Ehefrauen von Heinrich VIII. ~ Wives of Henry VIII == 6
WM-Titel von Michael Schumacher ~ World titles of Michael Schumacher == 7
Olympia-Goldmedaillen von Michael Phelps ~ Olympic gold medals of Michael Phelps == 23
Kinder von Johann Sebastian Bach ~ Children of Johann Sebastian Bach == 20
Gewonnene Präsidentschaftswahlen von F. D. Roosevelt ~ Presidential elections won by F. D. Roosevelt == 4
Nobelpreise von Marie Curie ~ Nobel Prizes of Marie Curie == 2
Haftjahre von Nelson Mandela ~ Years Nelson Mandela spent in prison == 27
Wimbledon-Titel von Roger Federer (Einzel) ~ Wimbledon singles titles of Roger Federer == 8
Volle Thronjahre von Elizabeth II. ~ Full years Elizabeth II was queen == 70
Sinfonien von Beethoven ~ Symphonies by Beethoven == 9
Ballons d’Or von Lionel Messi ~ Ballons d’Or won by Lionel Messi == 8

T x-video-games | Aus welchem Videospiel stammt das? | Which video game is this from?
Creeper == Minecraft
„Victory Royale“ ~ “Victory Royale” == Fortnite
„The cake is a lie“ ~ “The cake is a lie” == Portal; Portal 2
Nuka-Cola == Fallout
Chocobo == Final Fantasy
Grüner Plumbob ~ Green plumbob == Die Sims ~ The Sims; Sims
Hadouken == Street Fighter
Stadt Los Santos ~ City of Los Santos == GTA; Grand Theft Auto; GTA 5; GTA V; Grand Theft Auto V; GTA San Andreas
Impostor im Raumschiff ~ Impostor on a spaceship == Among Us
Raccoon City == Resident Evil
„Finish him!“ ~ “Finish him!” == Mortal Kombat

T x-tabletop | Welches Spiel ist gemeint? | Which game is it?
Holz gegen Schafe tauschen ~ Trading wood for sheep == Catan; Siedler von Catan ~ Settlers of Catan; Die Siedler von Catan ~; Siedler ~ Settlers
Wörter aus Buchstabensteinen legen ~ Making words from letter tiles == Scrabble
Holzklotz aus dem Turm ziehen ~ Pulling a block from the tower == Jenga
„Treffer, versenkt!“ ~ “You sank my ship!” == Schiffe versenken ~ Battleship; ~ Battleships
„+4“ und Farbwechsel ~ “+4” and change colour == Uno
Bahnstrecken mit bunten Waggons bauen ~ Claiming railway routes with coloured trains == Zug um Zug ~ Ticket to Ride
Erklären ohne die verbotenen Wörter ~ Explaining without the forbidden words == Tabu ~ Taboo
Städte und Wiesen mit „Meeples“ besetzen ~ Placing “meeples” on cities and fields == Carcassonne
Begriffe zeichnen und erraten ~ Drawing words and guessing them == Pictionary; Montagsmaler ~; Activity
Fünf gleiche Würfel sind 50 Punkte ~ Five equal dice are 50 points == Kniffel ~ Yahtzee; Yahtzee
Drei in einer Reihe: Gegner verliert einen Stein ~ Three in a row: the opponent loses a piece == Mühle ~ Nine men’s morris; ~ Mill; ~ Merels

T x-comic-countries | Aus welchem Land stammt der Comic? | Which country does the comic come from?
Asterix == Frankreich ~ France
Die Schlümpfe ~ The Smurfs == Belgien ~ Belgium
Tim und Struppi ~ Tintin == Belgien ~ Belgium
Lucky Luke == Belgien ~ Belgium; Frankreich ~ France
One Piece == Japan
Garfield == USA; Vereinigte Staaten ~ United States; Amerika ~ America; Vereinigte Staaten von Amerika ~ United States of America
Mafalda == Argentinien ~ Argentina
Diabolik == Italien ~ Italy
Judge Dredd == Großbritannien ~ United Kingdom; England; Vereinigtes Königreich ~ Great Britain; ~ UK
Nick Knatterton == Deutschland ~ Germany
Die Mumins ~ The Moomins == Finnland ~ Finland

R x-rank-comics | Ordne die Figuren nach ihrem ersten Auftritt. | Order the characters by first appearance. | 1 = am frühesten | 1 = earliest
Micky Maus ~ Mickey Mouse # 1928
Tim (und Struppi) ~ Tintin # 1929
Superman # 1938
Batman # 1939
Lucky Luke # 1946
Die Peanuts ~ Peanuts # 1950
Asterix # 1959
Spider-Man # 1962
Garfield # 1978
Teenage Mutant Ninja Turtles # 1984
Deadpool # 1991

T x-logos | Zu welcher Marke gehört das Logo? | Which brand does the logo belong to?
Vier Ringe ~ Four rings == Audi
Zwei Pferde ziehen an einer Hose ~ Two horses pulling a pair of trousers == Levi’s; Levi Strauss; Levis
Meerjungfrau mit zwei Flossen ~ Mermaid with two tails == Starbucks
Blitz im Kreis (Auto) ~ Lightning bolt in a circle (car) == Opel
Dreizack ~ Trident == Maserati
Sechs Sterne ~ Six stars == Subaru
Doppelter Winkel (Auto) ~ Double chevron (car) == Citroën; Citroen
Krokodil auf dem Hemd ~ Crocodile on the shirt == Lacoste
Fledermaus ~ Bat == Bacardi; Batman
Männchen aus weißen Reifen ~ Man made of white tyres == Michelin
Drei überkreuzte Diamanten ~ Three diamonds meeting in the middle == Mitsubishi

T x-owners | Zu welchem Konzern gehört die Marke? | Which company owns the brand?
Instagram == Meta; Facebook
YouTube == Google; Alphabet
Lamborghini == Volkswagen; VW; Audi; VW-Konzern ~ Volkswagen Group
Rolls-Royce (Autos) ~ Rolls-Royce (cars) == BMW
Nespresso == Nestlé; Nestle
Fanta == Coca-Cola; Coca-Cola Company; Cola ~ Coke
LinkedIn == Microsoft
Twitch == Amazon
Beats (Kopfhörer) ~ Beats (headphones) == Apple
Pixar == Disney; Walt Disney
Converse == Nike

T x-old-brand-names | Wie heißt die Marke heute? | What is the brand called today?
Blue Ribbon Sports == Nike
BackRub == Google
Brad’s Drink == Pepsi; Pepsi-Cola
Matchbox (App) == Tinder
Pete’s Super Submarines == Subway
Burbn (App) == Instagram
Datsun == Nissan
Cadabra == Amazon
Goldstar == LG
Raider == Twix
Tokyo Tsushin Kogyo == Sony

F x-transport-facts | Verkehr: Stimmt das? | Transport: is it true?
In Schweden fuhr man bis 1967 links ~ Sweden drove on the left until 1967 == +
Die Londoner U-Bahn ist die älteste der Welt ~ London has the oldest underground railway == + ## seit 1863 ~ since 1863
Der Airbus A380 hat vier Triebwerke ~ The Airbus A380 has four engines == +
Ein TGV fuhr schon schneller als 570 km/h ~ A TGV has run faster than 570 km/h == + ## 574,8 km/h im Jahr 2007 ~ 574.8 km/h in 2007
In Luxemburg sind Bus und Bahn kostenlos ~ Buses and trains are free in Luxembourg == + ## seit 2020 (2. Klasse) ~ since 2020 (2nd class)
Die längste Bahnstrecke der Welt liegt in Russland ~ The longest railway line is in Russia == + ## Moskau–Wladiwostok ~ Moscow–Vladivostok
Elektroautos gibt es erst seit 1990 ~ Electric cars have only existed since 1990 == - ## schon im 19. Jahrhundert ~ already in the 19th century
Die Concorde flog noch 2010 ~ Concorde was still flying in 2010 == - ## bis 2003 ~ until 2003
Venedig hat eine U-Bahn ~ Venice has an underground railway == -
Der Panamakanal ist länger als der Suezkanal ~ The Panama Canal is longer than the Suez Canal == -
Flugzeuge haben eine schwarze Blackbox ~ An aircraft’s black box is black == - ## leuchtend orange ~ bright orange

R x-rank-cars | Ordne die Autos nach Markteinführung. | Order the cars by launch. | 1 = am frühesten | 1 = earliest
Ford Modell T ~ Ford Model T # 1908
VW Käfer ~ VW Beetle # 1938
Citroën 2CV („Ente“) ~ Citroën 2CV # 1948
Trabant # 1958
Mini # 1959
Porsche 911 # 1964
VW Golf # 1974
Fiat Panda # 1980
Toyota Prius # 1997
Smart # 1998
Tesla Model S # 2012

T x-tech-abbr | Wofür steht die Abkürzung? | What does the abbreviation stand for?
WWW == World Wide Web
PDF == Portable Document Format
USB == Universal Serial Bus
GPS == Global Positioning System
CPU == Central Processing Unit; Hauptprozessor ~
VPN == Virtual Private Network; Virtuelles privates Netzwerk ~
SMS == Short Message Service
HTML == HyperText Markup Language
FAQ == Frequently Asked Questions; Häufig gestellte Fragen ~
URL == Uniform Resource Locator
RAM == Random Access Memory; Arbeitsspeicher ~

T x-chat-abbr | Chat-Sprache: Wofür steht das? | Chat language: what does it stand for?
LOL == Laughing out loud; Lots of laughs
BRB == Be right back
IMHO == In my humble opinion; In my honest opinion
TL;DR == Too long; didn’t read; Too long didn’t read
FYI == For your information
ASAP == As soon as possible; So schnell wie möglich ~
OMG == Oh my God; Oh mein Gott ~; Oh my goodness; Oh my gosh
AFK == Away from keyboard
ROFL == Rolling on the floor laughing; Rolling on floor laughing
NSFW == Not safe for work
IDK == I don’t know

T x-tech-founders | Wer steckt dahinter? (eine Person reicht) | Who is behind it? (one person is enough)
Linux == Linus Torvalds; Torvalds
World Wide Web == Tim Berners-Lee; Berners-Lee
Facebook == Mark Zuckerberg; Zuckerberg; Dustin Moskovitz; Eduardo Saverin
Wikipedia == Jimmy Wales; Wales; Larry Sanger; Sanger
Telegram == Pawel Durow ~ Pavel Durov; Durow ~ Durov; Nikolai Durow ~ Nikolai Durov
Minecraft == Markus Persson; Notch; Persson
Tetris == Alexei Paschitnow ~ Alexey Pajitnov; Paschitnow ~ Pajitnov
Twitter == Jack Dorsey; Dorsey; Evan Williams; Biz Stone; Noah Glass
Google == Larry Page; Page; Sergey Brin; Brin
Python (Programmiersprache) ~ Python (programming language) == Guido van Rossum; van Rossum; Rossum
Netflix == Reed Hastings; Hastings; Marc Randolph; Randolph

C x-file-types | Bild, Ton, Video, Text oder Archiv: Was steckt in der Datei? | Image, audio, video, text or archive: what is in the file?
ch: pic | Bild | Image | Foto;Picture;Photo;Grafik;Graphic
ch: snd | Ton | Audio | Musik;Music;Sound;Lied;Song
ch: vid | Video | Video | Film;Movie
ch: txt | Text | Text | Textdokument;Dokument;Document;Text document
ch: arc | Archiv | Archive | Komprimierte Dateien;Gepackte Dateien;Zip-Archiv;Compressed files
.png == pic
.mp3 == snd
.mp4 == vid
.zip == arc
.docx == txt
.wav == snd
.jpeg == pic
.mkv == vid
.rar == arc
.odt == txt
.flac == snd

F x-tech-facts | Internet und Technik: Stimmt das? | Internet and tech: is it true?
Das erste iPhone hatte keinen App Store ~ The first iPhone had no App Store == + ## Er kam 2008 ~ it came in 2008
Das World Wide Web entstand am CERN ~ The World Wide Web was created at CERN == +
Bluetooth ist nach einem König benannt ~ Bluetooth is named after a king == + ## Harald Blauzahn ~ Harald Bluetooth
E-Mails gab es vor dem World Wide Web ~ Email existed before the World Wide Web == + ## seit 1971 ~ since 1971
Das erste YouTube-Video entstand im Zoo ~ The first YouTube video was filmed at a zoo == + ## „Me at the zoo“ (2005) ~ “Me at the zoo” (2005)
QR-Codes kommen aus Japan ~ QR codes come from Japan == + ## 1994 für Autoteile ~ 1994, for car parts
Ein Kilobit ist mehr als ein Kilobyte ~ A kilobit is more than a kilobyte == -
Der meiste Internetverkehr läuft über Satelliten ~ Most internet traffic runs through satellites == - ## durch Kabel, auch im Meer ~ through cables, also under the sea
Im Inkognito-Modus surft man anonym ~ Incognito mode makes you anonymous == -
Das @ wurde für die E-Mail erfunden ~ The @ was invented for email == - ## Es ist Jahrhunderte älter ~ it is centuries older
Google war die erste Suchmaschine ~ Google was the first search engine == -

R x-rank-tech | Ordne die Technik-Meilensteine. | Order the tech milestones. | 1 = am frühesten | 1 = earliest
Erste E-Mail zwischen zwei Computern ~ First email between two computers # 1971
Erster Anruf mit einem Handy ~ First mobile phone call # 1973
IBM PC # 1981
CD-Player im Handel ~ CD players go on sale # 1982
Erste Website ~ First website # 1991
Erste SMS ~ First text message # 1992
Google # 1998
Wikipedia # 2001
Skype # 2003
iPhone # 2007
ChatGPT # 2022

T x-tech-terms | Welcher Computerbegriff ist gemeint? | Which computer term is it?
Falsche E-Mail, die Passwörter abfischt ~ Fake email that steals passwords == Phishing
Kleine Datei, die Websites im Browser ablegen ~ Small file websites store in your browser == Cookie; Cookies
Verschlüsselt Daten und verlangt Lösegeld ~ Encrypts data and demands a ransom == Ransomware; Erpressungstrojaner ~; Trojaner ~ Trojan
„Brandmauer“ gegen Angriffe aus dem Netz ~ Barrier against attacks from the net == Firewall
Schwarz-weißes Quadrat zum Scannen ~ Black-and-white square to scan == QR-Code ~ QR code
Speicher im Internet statt auf dem Gerät ~ Storage on the internet instead of your device == Cloud
Unerwünschte Massen-E-Mails ~ Unwanted mass emails == Spam; Junk; Junkmail ~ Junk mail
„Klicke alle Bilder mit Ampeln an“ ~ “Select all images with traffic lights” == Captcha; reCAPTCHA
Lustiges Bild, das sich im Netz verbreitet ~ Funny picture that spreads online == Meme; Memes
Digitalwährung von „Satoshi Nakamoto“ ~ Digital currency by “Satoshi Nakamoto” == Bitcoin; BTC
Täuschend echtes, mit KI gefälschtes Video ~ Realistic video faked with AI == Deepfake; Deep Fake

N x-num-tech | Technik in Zahlen: Wie viele bzw. welche Zahl? | Tech in numbers: how many, or which number?
Bit in einem Byte ~ Bits in a byte == 8
Verschiedene Ziffern im Hexadezimalsystem ~ Different digits in hexadecimal == 16
Hexadezimal FF ~ Hexadecimal FF == 255
Binär 1010 ~ Binary 1010 == 10
Binär 11111 ~ Binary 11111 == 31
Zeichen in einem Tweet (bis 2017) ~ Characters in a tweet (until 2017) == 140
Zeichen in einer SMS ~ Characters in a text message == 160
Zahlenblöcke einer IPv4-Adresse ~ Number blocks in an IPv4 address == 4
Bildpunkte in der Breite bei Full HD ~ Pixels across in Full HD == 1920
Bildpunkte in der Höhe bei Full HD ~ Pixels down in Full HD == 1080
Mögliche Werte eines Bytes ~ Possible values of a byte == 256

T x-tech-countries | Aus welchem Land kommt das Unternehmen? | Which country does the company come from?
Spotify == Schweden ~ Sweden
TikTok (ByteDance) == China
Nokia == Finnland ~ Finland
Samsung == Südkorea ~ South Korea; Korea
SAP == Deutschland ~ Germany
Vinted == Litauen ~ Lithuania
Booking.com == Niederlande ~ Netherlands; Holland
Canva == Australien ~ Australia
Shopify == Kanada ~ Canada
Revolut == Großbritannien ~ United Kingdom; England; Vereinigtes Königreich ~ Great Britain; ~ UK
Deezer == Frankreich ~ France

F x-odd-food | Essen und Trinken: Stimmt das? | Food and drink: is it true?
Honig verdirbt so gut wie nie ~ Honey practically never spoils == +
Erdnüsse sind Hülsenfrüchte ~ Peanuts are legumes == +
Ketchup wurde einst als Medizin verkauft ~ Ketchup was once sold as medicine == + ## in den USA der 1830er ~ in the US in the 1830s
Pizza Hawaii wurde in Kanada erfunden ~ Hawaiian pizza was invented in Canada == + ## 1962
Viel Muskatnuss ist giftig ~ A lot of nutmeg is poisonous == +
Schwarzer und grüner Tee kommen von derselben Pflanze ~ Black and green tea come from the same plant == +
Karotten waren schon immer orange ~ Carrots have always been orange == - ## früher meist violett oder gelb ~ mostly purple or yellow before
Glückskekse sind ein alter Brauch aus China ~ Fortune cookies are an old Chinese tradition == - ## bekannt wurden sie in Kalifornien ~ they became popular in California
Caesar Salad ist nach Julius Cäsar benannt ~ Caesar salad is named after Julius Caesar == - ## nach dem Koch Caesar Cardini ~ after the chef Caesar Cardini
Rosa Pfeffer ist unreifer schwarzer Pfeffer ~ Pink pepper is unripe black pepper == - ## eine andere Pflanze ~ a different plant
Alkohol verkocht sofort vollständig ~ Alcohol cooks off completely at once == -

F x-odd-countries | Länder der Welt: Stimmt das? | Countries of the world: is it true?
Frankreich hat die meisten Zeitzonen ~ France has the most time zones == + ## 12, dank der Überseegebiete ~ 12, thanks to its overseas territories
Kanada hat mehr Seen als jedes andere Land ~ Canada has more lakes than any other country == +
Australien ist breiter als der Mond ~ Australia is wider than the Moon == + ## etwa 4.000 gegen 3.474 km ~ about 4,000 vs 3,474 km
Grönland gehört geografisch zu Nordamerika ~ Greenland is geographically part of North America == +
Island hat keine Armee ~ Iceland has no army == +
Norwegen grenzt an Russland ~ Norway borders Russia == +
China hat fünf Zeitzonen ~ China has five time zones == - ## offiziell nur eine ~ officially only one
Afrika hat 34 Staaten ~ Africa has 34 countries == - ## 54
Die Türkei liegt komplett in Asien ~ Turkey lies entirely in Asia == -
In Brasilien spricht man vor allem Spanisch ~ Brazil mainly speaks Spanish == - ## Portugiesisch ~ Portuguese
Der Nil fließt nach Süden ~ The Nile flows south == - ## nach Norden ~ north

T x-odd-festivals | In welchem Land findet das statt? | In which country does this take place?
Tomatenschlacht „La Tomatina“ ~ Tomato fight “La Tomatina” == Spanien ~ Spain
Weltmeisterschaft im Frauentragen ~ Wife-carrying World Championship == Finnland ~ Finland
Käserollen am Cooper’s Hill ~ Cooper’s Hill cheese rolling == England; Großbritannien ~ United Kingdom; Vereinigtes Königreich ~ Great Britain; ~ UK
Fest der fast nackten Männer „Hadaka Matsuri“ ~ “Hadaka Matsuri”, the nearly naked festival == Japan
Kamelringen ~ Camel wrestling == Türkei ~ Turkey
Orangenschlacht von Ivrea ~ Battle of the Oranges in Ivrea == Italien ~ Italy
Schlammfestival von Boryeong ~ Boryeong Mud Festival == Südkorea ~ South Korea; Korea
Büfett für die Affen von Lopburi ~ Buffet for the monkeys of Lopburi == Thailand
Farbenfest „Holi“ (Ursprung) ~ Colour festival “Holi” (origin) == Indien ~ India; Nepal
Bootsrennen im trockenen Flussbett ~ Boat race in a dry riverbed == Australien ~ Australia ## in Alice Springs
Tag der Toten ~ Day of the Dead == Mexiko ~ Mexico

T x-odd-animals | Welches Tier ist so kurios? | Which animal is this odd?
Macht würfelförmigen Kot ~ Produces cube-shaped poo == Wombat
Hat drei Herzen und blaues Blut ~ Has three hearts and blue blood == Oktopus ~ Octopus; Krake ~; Tintenfisch ~ Squid; Kalmar ~; Sepia ~ Cuttlefish
Hält beim Schlafen Pfötchen, um nicht abzutreiben ~ Holds paws while sleeping so as not to drift apart == Seeotter ~ Sea otter; Otter
Kann den Kopf um 270 Grad drehen ~ Can turn its head 270 degrees == Eule ~ Owl; Uhu ~; Kauz ~
Hat Fingerabdrücke fast wie ein Mensch ~ Has fingerprints almost like a human == Koala; Koalabär ~ Koala bear; Schimpanse ~ Chimpanzee; Gorilla
Das Männchen bringt die Jungen zur Welt ~ The male gives birth == Seepferdchen ~ Seahorse; Seenadel ~ Pipefish
Die Zunge ist länger als der Körper ~ Its tongue is longer than its body == Chamäleon ~ Chameleon
Legt Eier und gibt trotzdem Milch ~ Lays eggs but still gives milk == Schnabeltier ~ Platypus; Ameisenigel ~ Echidna
Winzig und überlebt sogar im Weltall ~ Tiny and survives even in space == Bärtierchen ~ Tardigrade; ~ Water bear
Schläft fast das ganze Leben kopfüber ~ Sleeps upside down == Fledermaus ~ Bat; Faultier ~ Sloth; Flughund ~ Flying fox
Friert im Winter ein und taut lebend wieder auf ~ Freezes in winter and thaws alive == Waldfrosch ~ Wood frog; Frosch ~ Frog; Eisfrosch ~

T x-record-countries | Welches Land hält den Rekord? | Which country holds the record?
Die meisten Pyramiden ~ Most pyramids == Sudan ## mehr als Ägypten ~ more than Egypt
Die längste Küste ~ Longest coastline == Kanada ~ Canada
Die meisten Inseln ~ Most islands == Schweden ~ Sweden ## über 220.000 ~ more than 220,000
Der höchstgelegene Regierungssitz ~ Highest seat of government == Bolivien ~ Bolivia ## La Paz
Die meisten Nobelpreise ~ Most Nobel Prizes == USA; Vereinigte Staaten ~ United States; Amerika ~ America; Vereinigte Staaten von Amerika ~ United States of America
Die kleinste Fläche ~ Smallest area == Vatikanstadt ~ Vatican City; Vatikan ~ Vatican; Vatikanstaat ~ Holy See
Die meisten Sprachen ~ Most languages == Papua-Neuguinea ~ Papua New Guinea
Als einziges Land bei jeder Fußball-WM dabei (Männer) ~ Only country at every men’s football World Cup == Brasilien ~ Brazil
Die meisten Einwohner ~ Largest population == Indien ~ India ## seit 2023 vor China ~ ahead of China since 2023
Die meisten Touristen pro Jahr ~ Most tourists per year == Frankreich ~ France
Die trockenste Wüste (ohne Pole) ~ Driest non-polar desert == Chile ## Atacama

F x-odd-history | Geschichte: Stimmt das? | History: is it true?
Kleopatra lebte näher an der Mondlandung als am Bau der Cheops-Pyramide ~ Cleopatra lived closer to the Moon landing than to the building of the Great Pyramid == +
Der kürzeste Krieg dauerte unter einer Stunde ~ The shortest war lasted less than an hour == + ## Britisch-Sansibarischer Krieg 1896 ~ Anglo-Zanzibar War, 1896
Australien verlor 1932 einen „Krieg“ gegen Emus ~ Australia lost a “war” against emus in 1932 == +
Mammuts lebten noch, als die Pyramiden gebaut wurden ~ Mammoths were still alive when the pyramids were built == + ## auf der Wrangelinsel ~ on Wrangel Island
Der Eiffelturm sollte nach 20 Jahren wieder weg ~ The Eiffel Tower was meant to go after 20 years == +
Die Freiheitsstatue ist ein Geschenk aus Frankreich ~ The Statue of Liberty was a gift from France == +
Wikinger trugen Helme mit Hörnern ~ Vikings wore helmets with horns == -
Kolumbus betrat das Gebiet der heutigen 50 US-Staaten ~ Columbus set foot in one of today’s 50 US states == -
Der Hundertjährige Krieg dauerte 100 Jahre ~ The Hundred Years’ War lasted 100 years == - ## 116 Jahre ~ 116 years
Napoleon starb auf Elba ~ Napoleon died on Elba == - ## auf St. Helena ~ on Saint Helena
Gelehrte im Mittelalter hielten die Erde für flach ~ Medieval scholars thought the Earth was flat == -

N x-odd-numbers | Kuriose Zahlen: Wie viele? | Odd numbers: how many?
Herzen eines Kraken ~ Hearts of an octopus == 3
Kammern eines Kuhmagens ~ Chambers of a cow’s stomach == 4
Halswirbel einer Giraffe ~ Neck bones of a giraffe == 7
Augen einer Honigbiene ~ Eyes of a honeybee == 5
Beine eines Hummers (mit Scheren) ~ Legs of a lobster (including claws) == 10
Zeitzonen Frankreichs ~ Time zones of France == 12
Ecken eines Stoppschilds ~ Corners of a stop sign == 8
Fingerlöcher einer Bowlingkugel ~ Finger holes of a bowling ball == 3
Zacken der Krone der Freiheitsstatue ~ Spikes on the Statue of Liberty’s crown == 7
Tasten eines Klaviers ~ Keys on a piano == 88
Bewegliche Ecksteine eines Zauberwürfels ~ Corner pieces of a Rubik’s Cube == 8

T x-by-accident | Durch Zufall entdeckt: Was ist gemeint? | Discovered by accident: what is it?
Schokoriegel schmolz vor einem Radargerät ~ A chocolate bar melted near a radar == Mikrowelle ~ Microwave; Mikrowellenherd ~ Microwave oven
Schimmel in einer Petrischale ~ Mould in a Petri dish == Penicillin; Antibiotikum ~ Antibiotics; Antibiotika ~ Antibiotic
Kletten im Hundefell ~ Burrs in a dog’s fur == Klettverschluss ~ Velcro; ~ Hook and loop
Kleber, der nicht richtig hielt ~ Glue that didn’t stick properly == Post-it; Haftnotiz ~ Sticky note; Klebezettel ~ Sticky notes; Post-its
Herzmittel mit unerwarteter Wirkung ~ Heart drug with an unexpected effect == Viagra; Sildenafil
Sirup gegen Kopfschmerzen aus Atlanta ~ Headache syrup from Atlanta == Coca-Cola; Cola ~ Coke
Reinigungsmasse für Tapeten ~ Wallpaper cleaner == Play-Doh; Knete ~ Modelling clay; Knetmasse ~; Spielknete ~
Feder fiel vom Regal und „lief“ weiter ~ A spring fell off a shelf and “walked” on == Slinky; Treppenläufer ~
Studenten warfen leere Kuchenformen ~ Students threw empty pie tins == Frisbee; Wurfscheibe ~ Flying disc
Kautschuk und Schwefel auf dem heißen Herd ~ Rubber and sulphur on a hot stove == Vulkanisierter Kautschuk ~ Vulcanised rubber; Gummi ~ Rubber; Vulkanisation ~ Vulcanisation; ~ Vulcanized rubber
Limo mit Rührstab blieb über Nacht draußen ~ Soda with a stirring stick left outside overnight == Eis am Stiel ~ Ice lolly; ~ Popsicle; Wassereis ~

R x-rank-lifespan | Ordne nach typischer Lebensdauer. | Order by typical lifespan. | 1 = lebt am kürzesten | 1 = shortest life
Eintagsfliege (erwachsen) ~ Mayfly (adult) # etwa 1 Tag ~ about 1 day
Honigbiene im Sommer ~ Honeybee in summer # etwa 6 Wochen ~ about 6 weeks
Hausmaus ~ House mouse # 1–2 Jahre ~ 1–2 years
Meerschweinchen ~ Guinea pig # etwa 6 Jahre ~ about 6 years
Hund ~ Dog # etwa 12 Jahre ~ about 12 years
Pferd ~ Horse # etwa 28 Jahre ~ about 28 years
Elefant ~ Elephant # etwa 65 Jahre ~ about 65 years
Riesenschildkröte ~ Giant tortoise # über 100 Jahre ~ more than 100 years
Grönlandhai ~ Greenland shark # über 250 Jahre ~ more than 250 years
Riesenmammutbaum ~ Giant sequoia # bis 3.000 Jahre ~ up to 3,000 years
Grannenkiefer ~ Bristlecone pine # bis 4.800 Jahre ~ up to 4,800 years

F x-more-than-people | Gibt es davon mehr als Menschen auf der Erde? | Are there more of these than people on Earth?
Hühner ~ Chickens == + ## etwa 25 Milliarden ~ about 25 billion
Bäume ~ Trees == + ## etwa 3 Billionen ~ about 3 trillion
Legosteine ~ Lego bricks == + ## mehrere hundert Milliarden ~ several hundred billion
Sterne in der Milchstraße ~ Stars in the Milky Way == + ## mindestens 100 Milliarden ~ at least 100 billion
Ameisen ~ Ants == + ## etwa 20 Billiarden ~ about 20 quadrillion
Zellen in einem einzigen Menschen ~ Cells in a single human == + ## etwa 30 Billionen ~ about 30 trillion
Hunde ~ Dogs == -
Rinder ~ Cattle == - ## etwa 1,5 Milliarden ~ about 1.5 billion
Autos ~ Cars == - ## etwa 1,5 Milliarden ~ about 1.5 billion
Schafe ~ Sheep == - ## etwa 1,3 Milliarden ~ about 1.3 billion
Schweine ~ Pigs == - ## knapp 1 Milliarde ~ just under 1 billion

F x-before-1889 | Gab es das schon, als der Eiffelturm eröffnet wurde? (1889) | Did it exist when the Eiffel Tower opened? (1889)
Big Ben == + ## 1859
Levi’s Jeans ~ Levi’s jeans == + ## 1873
Telefon ~ Telephone == + ## 1876
Auto mit Benzinmotor ~ Petrol car == + ## 1886
Freiheitsstatue ~ Statue of Liberty == + ## 1886
Coca-Cola == + ## 1886
Basketball == - ## 1891
Tower Bridge == - ## 1894
Kino ~ Cinema == - ## 1895
Golden Gate Bridge == - ## 1937
Teddybär ~ Teddy bear == - ## 1902

R x-rank-heavy | Ordne nach Gewicht. | Order by weight. | 1 = am leichtesten | 1 = lightest
Büroklammer ~ Paper clip # etwa 1 g ~ about 1 g
Blatt A4-Papier ~ Sheet of A4 paper # 5 g
Golfball ~ Golf ball # 46 g
Smartphone # etwa 180 g ~ about 180 g
Basketball # etwa 600 g ~ about 600 g
Ziegelstein ~ Brick # etwa 3 kg ~ about 3 kg
Autobatterie ~ Car battery # etwa 15 kg ~ about 15 kg
Waschmaschine ~ Washing machine # etwa 70 kg ~ about 70 kg
Konzertflügel ~ Concert grand piano # etwa 500 kg ~ about 500 kg
Kleinwagen ~ Small car # etwa 1.100 kg ~ about 1,100 kg
Leere Boeing 747 ~ Empty Boeing 747 # etwa 180 t ~ about 180 t
`);

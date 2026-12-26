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
T m-body-reaction | Was macht der Körper da? | What is the body doing?
„Gesundheit!“ sagt man danach ~ People say “Bless you!” after it == Niesen ~ Sneezing; Nieser ~; ~ Sneeze
Der Mund geht weit auf, und alle machen mit ~ The mouth opens wide, and it is contagious == Gähnen ~ Yawning; ~ Yawn
Kühlt die Haut in der Sauna ~ Cools the skin in the sauna == Schwitzen ~ Sweating; Schweiß ~; ~ Sweat; Transpirieren ~; Transpiration ~
Die Härchen stellen sich bei Kälte auf ~ Little hairs stand up in the cold == Gänsehaut ~ Goose bumps; ~ Goose pimples
Die Wangen werden vor Scham rot ~ Cheeks turn red with embarrassment == Erröten ~ Blushing; Rot werden ~; ~ Blush; Rotwerden ~; Schamröte ~
Lautes Geräusch im Schlaf ~ Loud noise while asleep == Schnarchen ~ Snoring; ~ Snore
Tropfen aus den Augen bei Trauer oder Zwiebeln ~ Drops from the eyes: grief or onions == Weinen ~ Crying; Tränen ~; ~ Tears; Heulen
Augen kurz schließen, etwa 15-mal pro Minute ~ Quickly shutting the eyes, about 15 times a minute == Blinzeln ~ Blinking; ~ Blink; Zwinkern; Lidschlag ~
Ein Muskel zieht sich schmerzhaft zusammen, oft in der Wade ~ Painful tightening of a muscle, often in the calf == Krampf ~ Cramp; Muskelkrampf ~; ~ Muscle cramp; Wadenkrampf; Spasmus ~
Bohnen und Kohl sind oft schuld ~ Beans and cabbage are often to blame == Blähungen ~ Flatulence; Pupsen ~; ~ Farting; Furzen ~; ~ Wind; ~ Gas; Furz ~; ~ Fart; Flatulenz ~; Flatulenzen ~; Winde ~; Pupse ~; Schas ~
Erhöhte Temperatur über 38 °C im Kampf gegen Viren ~ Temperature above 38 °C to fight viruses == Fieber ~ Fever

T m-medical-tools | Medizin: Was ist gemeint? | Medicine: what is it?
Damit hört die Ärztin das Herz ab ~ The doctor listens to your heart with it == Stethoskop ~ Stethoscope
Kleines Gerät in der Brust gegen Rhythmusstörungen ~ Small device in the chest that keeps the rhythm == Herzschrittmacher ~ Pacemaker; Schrittmacher
Messer für die Operation ~ Knife for surgery == Skalpell ~ Scalpel
Piks mit abgeschwächtem Erreger ~ Jab with a weakened germ == Impfung ~ Vaccination; Impfen ~; ~ Vaccine; Impfstoff ~; ~ Immunisation; Spritze ~; ~ Injection; Immunisierung ~; Vakzin ~; Vakzination ~; Schutzimpfung ~
Macht vor der Operation bewusstlos ~ Makes you unconscious before surgery == Narkose ~ Anaesthetic; Anästhesie ~; ~ Anaesthesia; ~ Anesthesia; Vollnarkose ~; ~ General anaesthetic; Betäubung ~; ~ Anesthetic; Narkosemittel
Scheinmedikament ohne Wirkstoff ~ Fake drug without an active ingredient == Placebo; Placebopräparat
Macht Babys im Bauch sichtbar, ohne Strahlung ~ Shows babies in the womb, without radiation == Ultraschall ~ Ultrasound; Sonografie ~; ~ Sonogram; Sonographie
Hält den gebrochenen Arm wochenlang still ~ Keeps a broken arm still for weeks == Gips ~ Plaster cast; Gipsverband ~; ~ Cast; ~ Plaster
Reinigt das Blut, wenn die Nieren versagen ~ Cleans the blood when the kidneys fail == Dialyse ~ Dialysis; Hämodialyse; Blutwäsche
Geburt durch einen Bauchschnitt ~ Birth through a cut in the belly == Kaiserschnitt ~ Caesarean section; Sectio ~; ~ C-section; ~ Caesarean; ~ Cesarean
Gezacktes Bild des Herzschlags auf Papier ~ Jagged picture of the heartbeat on paper == EKG ~ ECG; Elektrokardiogramm ~; ~ Electrocardiogram

T m-people-words | Wie nennt man so jemanden? | What do you call such a person?
Isst weder Fleisch noch Fisch ~ Eats neither meat nor fish == Vegetarier ~ Vegetarian; Vegetarierin; Vegetarisch; Veganer ~; ~ Vegan
Steht nachts auf und läuft umher, ohne wach zu sein ~ Gets up at night and wanders around, still asleep == Schlafwandler ~ Sleepwalker; Schlafwandlerin; Mondsüchtig; Somnambuler ~; Somnambul ~; Mondsüchtiger ~
Glaubt ständig, krank zu sein ~ Always believes they are ill == Hypochonder ~ Hypochondriac; Hypochonderin; Eingebildeter Kranker; Hypochondrisch ~
Muss zwanghaft stehlen ~ Has a compulsion to steal == Kleptomane ~ Kleptomaniac; Kleptomanin; Kleptomanie ~; Kleptomanisch ~
Kann nicht lesen und schreiben ~ Cannot read or write == Analphabet ~ Illiterate; Analphabetin; ~ Illiterate person; Illiterat ~; Analphabetismus ~
Verschmiert beim Schreiben die Tinte, etwa jeder Zehnte ~ Smudges the ink when writing, about one in ten == Linkshänder ~ Left-hander; Linkshänderin ~; ~ Left-handed; ~ Lefty
Sitzt auch am Sonntag im Büro und kann nicht abschalten ~ Is at the office even on Sundays, cannot switch off == Workaholic; Arbeitssüchtiger; Workaholiker; Arbeitstier ~; Arbeitssüchtig ~
Findet sich selbst großartig und braucht Bewunderung ~ Thinks they are wonderful and needs admiration == Narzisst ~ Narcissist; Narzisstin; ~ Egomaniac; Egozentriker; Egomane ~; Egoist ~; Narzisstisch ~; Selbstverliebt ~
Kann rechts und links gleich gut benutzen ~ Uses both hands equally well == Beidhänder ~ Ambidextrous; Beidhändig; Ambidexter; Beidhänderin
Haut, Haare und Augen ohne Farbstoff ~ Skin, hair and eyes without pigment == Albino; Mensch mit Albinismus ~; ~ Person with albinism; Albinismus ~; ~ Albinism
Sieht überall das Schlechte kommen ~ Always expects the worst == Pessimist; Pessimistin; Schwarzseher; Schwarzmaler

T m-psychology | Psychologie: Was ist gemeint? | Psychology: what is it?
Das Gefühl, etwas genau so schon erlebt zu haben ~ The feeling of having lived this before == Déjà-vu
Geisel entwickelt Sympathie für den Täter ~ Hostage starts to like the kidnapper == Stockholm-Syndrom ~ Stockholm syndrome; Stockholmsyndrom
Völlige Erschöpfung durch den Job ~ Total exhaustion from work == Burnout; Burn-out; Burn-out-Syndrom
Gedächtnisverlust, z. B. nach einem Unfall ~ Loss of memory, e.g. after an accident == Amnesie ~ Amnesia
Freuds Begriff: Sohn begehrt die Mutter ~ Freud’s term: a son desires his mother == Ödipuskomplex ~ Oedipus complex
Tintenkleckse werden gedeutet ~ Test in which ink blots are interpreted == Rorschachtest ~ Rorschach test; Rorschach; Tintenkleckstest ~; ~ Inkblot test
Zahl für die Intelligenz, im Schnitt 100 ~ Number for intelligence, 100 on average == IQ; Intelligenzquotient ~; ~ Intelligence quotient
Plötzliche Todesangst mit Herzrasen ~ Sudden fear of dying with a racing heart == Panikattacke ~ Panic attack; Panik ~; ~ Panic; Angstattacke ~; ~ Anxiety attack
Zählen, kontrollieren, waschen: immer wieder ~ Counting, checking, washing, again and again == Zwangsstörung ~ OCD; Zwang ~; ~ Obsessive-compulsive disorder; Zwangsneurose ~; ~ Compulsion; Zwangserkrankung
Sehnsucht nach zu Hause, wenn man weit weg ist ~ Longing you feel when you are far from your family == Heimweh ~ Homesickness
Bei Freud die innere Stimme der Regeln und Verbote ~ In Freud’s model, the inner voice of rules and bans == Über-Ich ~ Superego; ~ Super-ego; Überich; Gewissen ~; ~ Conscience

T m-medicine-people | Medizin: Wer ist gemeint? | Medicine: who is it?
Auf ihn geht der Eid der Ärzte zurück ~ Doctors’ oath goes back to him == Hippokrates ~ Hippocrates
Entdeckte den Schimmelpilz, der Bakterien tötet ~ Discovered the mould that kills bacteria == Alexander Fleming; Fleming
„Retter der Mütter“, wollte saubere Ärztehände ~ Told doctors in Vienna to wash their hands == Ignaz Semmelweis; Semmelweis
Verpflanzte 1967 das erste Herz ~ Transplanted the first heart in 1967 == Christiaan Barnard; Barnard
Urwaldarzt in Lambaréné, Friedensnobelpreis ~ Jungle doctor in Lambaréné, Nobel Peace Prize == Albert Schweitzer; Schweitzer
Erfand die Psychoanalyse ~ Invented psychoanalysis == Sigmund Freud; Freud
Pflegte im Krimkrieg, „Dame mit der Lampe“ ~ Nurse in the Crimean War, “the Lady with the Lamp” == Florence Nightingale; Nightingale
Impfte 1796 mit Kuhpocken ~ Vaccinated with cowpox in 1796 == Edward Jenner; Jenner
„Die Dosis macht das Gift“ ~ “The dose makes the poison” == Paracelsus; Theophrastus von Hohenheim
Entdeckte das Tuberkulose-Bakterium ~ Discovered the tuberculosis bacterium == Robert Koch; Koch
Machte Milch durch Erhitzen haltbar ~ Made milk last longer by heating it == Louis Pasteur; Pasteur

T m-vitamins | Welches Vitamin ist gemeint? | Which vitamin is it?
Bildet die Haut in der Sonne ~ Made by the skin in sunlight == Vitamin D; D; D3
Ohne sie bekamen Seeleute Skorbut ~ Sailors got scurvy without it == Vitamin C; C; Ascorbinsäure ~; ~ Ascorbic acid
Steckt als Vorstufe in Karotten ~ Carrots contain its precursor == Vitamin A; A; Retinol
Nehmen Veganer meist als Tablette ~ Vegans usually take it as a pill == Vitamin B12; B12; Cobalamin
Sorgt dafür, dass Blut gerinnt ~ Makes blood clot == Vitamin K; K
Folsäure: wichtig in der Schwangerschaft ~ Folic acid: important in pregnancy == Vitamin B9; B9; B11
Tocopherol: in Nüssen und Pflanzenöl ~ Tocopherol: in nuts and plant oil == Vitamin E; E
Thiamin: Mangel führt zu Beriberi ~ Thiamine: a lack causes beriberi == Vitamin B1; B1
Riboflavin: färbt Lebensmittel gelb (E 101) ~ Riboflavin: colours food yellow (E 101) == Vitamin B2; B2
Biotin: beworben für Haare und Nägel ~ Biotin: advertised for hair and nails == Vitamin B7; B7; H; Vitamin H; B8
Niacin: Mangel führt zu Pellagra ~ Niacin: a lack causes pellagra == Vitamin B3; B3; PP

T m-idioms-body | Welcher Körperteil fehlt in der Redewendung? | Which body part is missing in the saying?
Jemandem die … drücken ~ Rule of … == Daumen ~ Thumb; ~ Thumbs
Die … voll haben ~ Stick your … into other people’s business == Nase ~ Nose
Auf großem … leben ~ Put your best … forward == Fuß ~ Foot; ~ Feet; Füße
Bis über beide … verliebt ~ Play it by … == Ohren ~ Ear; ~ Ears; Ohr
Haare auf den … haben ~ Fight … and nail == Zähne ~ Tooth; Zähnen ~; ~ Teeth; Zahn
Etwas auf die leichte … nehmen ~ Give someone the cold … == Schulter ~ Shoulder
Es liegt mir auf der … ~ On the tip of my … == Zunge ~ Tongue
Jemandem den … verdrehen ~ Turn someone’s … == Kopf ~ Head
Ein … zudrücken ~ Turn a blind … == Auge ~ Eye
Lügen haben kurze … ~ Pull someone’s … == Beine ~ Leg; Bein ~; ~ Legs
Sich ein … fassen ~ Wear your … on your sleeve == Herz ~ Heart

F m-muscles | Ist es ein Muskel? | Is it a muscle?
Bizeps ~ Biceps == +
Trizeps ~ Triceps == +
Zwerchfell ~ Diaphragm == +
Herz ~ Heart == +
Quadrizeps ~ Quadriceps == +
Gluteus maximus == +
Zunge ~ Tongue == + ## besteht aus mehreren Muskeln ~ made up of several muscles
Meniskus ~ Meniscus == - ## Knorpel ~ cartilage
Milz ~ Spleen == - ## Organ ~ organ
Achillessehne ~ Achilles tendon == -
Speiche ~ Radius (bone) == - ## Knochen ~ bone

F m-digestion | Gehört es zum Verdauungssystem? | Is it part of the digestive system?
Dünndarm ~ Small intestine == +
Leber ~ Liver == +
Bauchspeicheldrüse ~ Pancreas == +
Speiseröhre ~ Oesophagus == +
Gallenblase ~ Gallbladder == +
Speicheldrüsen ~ Salivary glands == +
Zwölffingerdarm ~ Duodenum == +
Milz ~ Spleen == - ## Immunsystem ~ immune system
Luftröhre ~ Windpipe == -
Nieren ~ Kidneys == - ## Harnsystem ~ urinary system
Schilddrüse ~ Thyroid == -

F m-contagious | Ist es ansteckend? | Is it contagious?
Masern ~ Measles == +
Grippe ~ Flu == +
Kopfläuse ~ Head lice == +
Windpocken ~ Chickenpox == +
Scharlach ~ Scarlet fever == +
Fußpilz ~ Athlete’s foot == +
Asthma == -
Diabetes == -
Migräne ~ Migraine == -
Heuschnupfen ~ Hay fever == -
Bluthochdruck ~ High blood pressure == -

F m-ear-eye | Gehört es zum Auge? | Is it part of the eye?
Netzhaut ~ Retina == +
Hornhaut ~ Cornea == +
Gelber Fleck ~ Macula == +
Glaskörper ~ Vitreous body == +
Iris == +
Linse ~ Lens == +
Zapfen und Stäbchen ~ Rods and cones == +
Schnecke ~ Cochlea == - ## Ohr ~ ear
Steigbügel ~ Stirrup bone == - ## Ohr ~ ear
Zäpfchen ~ Uvula == - ## Rachen ~ throat
Bogengänge ~ Semicircular canals == - ## Ohr ~ ear

F m-health-myths | Gesundheit: Stimmt das? | Health: is it true?
Knacken mit den Fingern macht Arthrose ~ Cracking your knuckles causes arthritis == -
Rasierte Haare wachsen dicker nach ~ Shaved hair grows back thicker == -
Wir nutzen nur 10 Prozent unseres Gehirns ~ We only use 10 per cent of our brain == -
Verschluckter Kaugummi bleibt sieben Jahre im Magen ~ Swallowed gum stays in you for seven years == -
Ein Teil der Menschen muss bei hellem Licht niesen ~ Bright light makes some people sneeze == + ## photischer Niesreflex, rund 1 von 4 ~ photic sneeze reflex, about 1 in 4
Antibiotika helfen nicht gegen Viren ~ Antibiotics do not work against viruses == +
Morgens ist man etwas größer als abends ~ You are slightly taller in the morning than at night == + ## rund 1 cm ~ about 1 cm
Man kann eine Niere spenden und gut weiterleben ~ You can donate a kidney and live well == +
Eine Erkältung bekommt man allein durch Kälte ~ Cold weather alone gives you a cold == - ## Es braucht Viren ~ it takes viruses
Zucker macht Kinder nachweislich hyperaktiv ~ Sugar is proven to make children hyperactive == -
Mit Blutgruppe 0 negativ kann man fast allen spenden ~ People with O negative can give blood to almost anyone == +

R m-pandemics | Ordne die Seuchen chronologisch. | Order the epidemics by date. | 1 = am frühesten | 1 = earliest
Justinianische Pest ~ Plague of Justinian # 541
Schwarzer Tod erreicht Europa ~ Black Death reaches Europe # 1347
Pocken im Aztekenreich ~ Smallpox in the Aztec Empire # 1520
Große Pest von London ~ Great Plague of London # 1665
Erste Cholera-Pandemie ~ First cholera pandemic # 1817
Spanische Grippe ~ Spanish flu # 1918
Hongkong-Grippe ~ Hong Kong flu # 1968
Aids wird erstmals beschrieben ~ AIDS first described # 1981
Vogelgrippe H5N1 beim Menschen ~ Bird flu H5N1 in humans # 1997
Ebola-Epidemie in Westafrika ~ Ebola epidemic in West Africa # 2014
Covid-19 # 2020

R m-kid-steps | Ordne nach dem Lebensalter, in dem es typisch ist. | Order by the age at which it is typical. | 1 = am frühesten | 1 = earliest
Erstes Lächeln ~ First smile # ca. 6 Wochen ~ c. 6 weeks
Erster Milchzahn ~ First baby tooth # ca. 6 Monate ~ c. 6 months
Erste Schritte ~ First steps # ca. 12 Monate ~ c. 12 months
„Trotzphase“ ~ “Terrible twos” # ca. 2 Jahre ~ c. 2 years
Erste Zahnlücke ~ First tooth falls out # ca. 6 Jahre ~ c. 6 years
Stimmbruch ~ Voice breaks # ca. 13 Jahre ~ c. 13 years
Weisheitszähne ~ Wisdom teeth # ca. 20 Jahre ~ c. 20 years
„Midlife-Crisis“ ~ Midlife crisis # ca. 45 Jahre ~ c. 45 years
Wechseljahre ~ Menopause # ca. 51 Jahre ~ c. 51 years
Rente ~ Retirement # ca. 65 Jahre ~ c. 65 years
Dreistelliger Geburtstag ~ Birthday with three digits # 100 Jahre ~ 100 years

R m-loudness | Ordne nach Lautstärke. | Order by loudness. | 1 = am leisesten | 1 = quietest
Atmen ~ Breathing # 10 dB
Flüstern ~ Whispering # 30 dB
Kühlschrank ~ Fridge # 40 dB
Gespräch ~ Conversation # 60 dB
Staubsauger ~ Vacuum cleaner # 75 dB
Rasenmäher ~ Lawnmower # 90 dB
Disco ~ Club # 100 dB
Kettensäge ~ Chainsaw # 110 dB
Sirene ~ Siren # 120 dB
Startendes Düsenflugzeug ~ Jet taking off # 140 dB
Gewehrschuss ~ Rifle shot # 160 dB

N m-health-numbers | Gesundheit in Zahlen | Health in numbers
Notrufnummer in ganz Europa ~ Emergency number across Europe == 112
Herzdruckmassagen, dann 2 Beatmungen (Erwachsene) ~ Chest compressions, then 2 breaths (adults) == 30
Zähne im Milchgebiss ~ Milk teeth of a child == 20
Zähne eines Erwachsenen mit allen Weisheitszähnen ~ Adult teeth, including all wisdom teeth == 32
Wochen einer Schwangerschaft (gerechnet ab letzter Regel) ~ Weeks of pregnancy (from the last period) == 40
Blutgruppen im AB0-System ~ Blood groups in the ABO system == 4
Kammern des Herzens (mit Vorhöfen) ~ Chambers of the heart == 4
Kilokalorien in einem Gramm Fett (gerundet) ~ Calories (kcal) in a gram of fat (rounded) == 9
Kilokalorien in einem Gramm Zucker ~ Calories (kcal) in a gram of sugar == 4
Halswirbel des Menschen ~ Vertebrae in the human neck == 7
Obst- und Gemüseportionen am Tag laut bekannter Regel ~ Portions of fruit and veg a day, as the slogan says == 5

C m-body-region | Kopf, Rumpf, Arm oder Bein: Wo sitzt dieser Körperteil? | Head, torso, arm or leg: where is this body part?
ch: k | Kopf | Head | Schädel;Gesicht
ch: r | Rumpf | Torso | Oberkörper;Körpermitte
ch: a | Arm und Hand | Arm and hand | Arm;Hand
ch: b | Bein und Fuß | Leg and foot | Bein;Fuß;Leg;Foot
Elle ~ Ulna == a
Jochbein ~ Cheekbone == k
Brustbein ~ Breastbone == r
Quadrizeps ~ Quadriceps == b
Bizeps ~ Biceps == a
Amboss ~ Anvil bone == k
Steißbein ~ Tailbone == r
Meniskus ~ Meniscus == b
Zwerchfell ~ Diaphragm == r
Speiche ~ Radius (bone) == a
Achillessehne ~ Achilles tendon == b

T m-phobia-senses | Körper und Gefühl: Wie nennt man das? | Body and feelings: what is it called?
Müdigkeit nach einem Langstreckenflug ~ Tiredness after a long-haul flight == Jetlag ~ Jet lag
Tut am Tag nach dem Sport bei jedem Schritt weh ~ Hurts with every step the day after sport == Muskelkater ~ Muscle soreness; ~ Soreness; ~ DOMS; ~ Sore muscles; Muskelschmerzen ~
Kopfweh und Übelkeit nach zu viel Alkohol ~ Headache and nausea after too much alcohol == Kater ~ Hangover; Katerstimmung
Kribbeln, wenn ein Bein abgedrückt war ~ Tingling when your leg has been squashed == Eingeschlafener Fuß ~ Pins and needles; Ameisenlaufen ~; ~ Numbness; Eingeschlafenes Bein; Taubheit; Parästhesie ~; Einschlafen ~
Rote, heiße Haut nach einem Tag am Strand ~ Red, hot skin after a day at the beach == Sonnenbrand ~ Sunburn
Panik im Aufzug (umgangssprachlich) ~ Fear of tight spaces == Platzangst ~ Claustrophobia; Klaustrophobie; Raumangst
Stundenlang wach im Bett, Nacht für Nacht ~ Lying awake night after night == Schlaflosigkeit ~ Insomnia; Schlafstörung ~; ~ Sleeplessness; Insomnie; Schlafstörungen
Zittern vor Kälte bei steigendem Fieber ~ Shivering as a fever rises == Schüttelfrost ~ Chills; Frösteln ~; ~ Shivers; ~ The shivers; ~ The chills
Juckende Beule nach einer Sommernacht am See ~ Itchy bump after a summer night by the lake == Mückenstich ~ Mosquito bite; Gelsenstich ~; ~ Insect bite; Insektenstich ~; ~ Midge bite; Stich ~; ~ Bite; Gelsentippel; Bremsenstich ~; ~ Horsefly bite
Drehgefühl auf dem hohen Turm ~ Dizzy, spinning feeling on a high tower == Schwindel ~ Vertigo; Höhenschwindel ~; ~ Dizziness; Höhenangst ~; ~ Fear of heights; Akrophobie ~; ~ Acrophobia
Übelkeit im Auto oder auf dem Schiff ~ Feeling queasy in a car or on a boat == Reisekrankheit ~ Travel sickness; Seekrankheit ~; ~ Motion sickness; Reiseübelkeit ~; ~ Seasickness; ~ Car sickness; Seekrank ~; ~ Carsickness; Kinetose ~

F m-body-odd | Der menschliche Körper: Stimmt das? | The human body: is it true?
Kinder haben weniger Zähne als Erwachsene ~ Children have fewer teeth than adults == + ## 20 / 32
Morgens ist man etwas größer als abends ~ You are slightly taller in the morning == +
Der stärkste Knochen ist der Oberschenkelknochen ~ The strongest bone is the thigh bone == +
Die Haut ist das größte Organ ~ The skin is the largest organ == +
Jeder Mensch hat einen blinden Fleck im Auge ~ Everyone has a blind spot in each eye == +
Eineiige Zwillinge haben denselben Fingerabdruck ~ Identical twins have the same fingerprints == -
Die Zunge besteht aus einem einzigen Muskel ~ The tongue is a single muscle == - ## acht ~ eight
Das Blut fließt nur einmal am Tag durch das Herz ~ Blood passes through the heart once a day == - ## Etwa einmal pro Minute ~ about once a minute
Zahnschmelz wächst nach ~ Tooth enamel grows back == -
Das Herz bleibt beim Niesen stehen ~ The heart stops when you sneeze == -
Mit einer Niere kann man leben ~ You can live with one kidney == +

F m-fibonacci | Ist es eine Fibonacci-Zahl? | Is it a Fibonacci number?
8 == +
13 == +
21 == +
34 == +
89 == +
144 == +
18 == -
45 == -
65 == -
100 == -
120 == -

F m-sums-true | Stimmt die Rechnung? | Is the sum correct?
13 × 7 = 91 == +
17 × 6 = 102 == +
15 × 15 = 225 == +
125 × 8 = 1000 == +
1000 − 387 = 613 == +
2 × 2 × 2 × 2 × 2 = 32 == +
9 × 16 = 154 == - ## 144
11 × 11 = 111 == - ## 121
14 × 14 = 186 == - ## 196
7 × 8 = 54 == - ## 56
99 × 3 = 287 == - ## 297

F m-more-than-half | Ist der Bruch größer als ½? | Is the fraction greater than ½?
5/9 == +
4/7 == +
7/13 == +
12/23 == +
11/20 == +
51/101 == +
6/13 == -
8/17 == -
5/11 == -
24/49 == -
99/200 == -

F m-by-seven | Ist die Zahl durch 7 teilbar? | Is the number divisible by 7?
84 == + ## 12 × 7
91 == + ## 13 × 7
119 == + ## 17 × 7
133 == + ## 19 × 7
161 == + ## 23 × 7
686 == + ## 98 × 7
57 == - ## 3 × 19
93 == - ## 3 × 31
117 == - ## 9 × 13
129 == - ## 3 × 43
204 == - ## 12 × 17

F m-number-facts | Mathematik: Stimmt das? | Maths: is it true?
0 ist eine gerade Zahl ~ 0 is an even number == +
Jedes Quadrat ist auch ein Rechteck ~ Every square is also a rectangle == +
Eine Milliarde Sekunden sind mehr als 30 Jahre ~ A billion seconds is more than 30 years == + ## 31,7 Jahre ~ 31.7 years
Ein Kreis hat unendlich viele Symmetrieachsen ~ A circle has infinitely many lines of symmetry == +
20 % von 50 ist gleich viel wie 50 % von 20 ~ 20% of 50 is the same as 50% of 20 == +
0,999… (unendlich viele Neunen) ist genau 1 ~ 0.999… (with endless nines) equals exactly 1 == +
1 ist eine Primzahl ~ 1 is a prime number == -
Pi ist genau 3,14 ~ Pi is exactly 3.14 == -
Nach fünfmal Kopf ist Zahl wahrscheinlicher ~ After five heads in a row, tails is more likely == -
Man kann jede Zahl durch 0 teilen ~ You can divide any number by 0 == -
Die Winkel im Dreieck ergeben zusammen 360° ~ The angles of a triangle add up to 360° == - ## 180°

F m-over-1-km | Ist es länger, höher oder tiefer als 1 Kilometer? | Is it longer, taller or deeper than 1 kilometre?
Golden Gate Bridge == + ## 2,7 km ~ 2.7 km
Champs-Élysées == + ## 1,9 km ~ 1.9 km
Tiefe des Grand Canyon ~ Depth of the Grand Canyon == + ## 1,8 km ~ 1.8 km
Tafelberg (Kapstadt) ~ Table Mountain (Cape Town) == + ## 1.085 m ~ 1,085 m
Eine Seemeile ~ A nautical mile == + ## 1.852 m ~ 1,852 m
Burj Khalifa == - ## 828 m
Titanic == - ## 269 m
Eine Runde im Leichtathletikstadion ~ One lap of an athletics track == - ## 400 m
Salto Ángel (Wasserfall) ~ Angel Falls == - ## 979 m
Größtes Kreuzfahrtschiff ~ Largest cruise ship == - ## 365 m
Tiefe von Loch Ness ~ Depth of Loch Ness == - ## 230 m

N m-powers | Wie lautet das Ergebnis? | What is the result?
2⁶ == 64
√144 == 12
3⁴ == 81
5³ == 125
10⁰ == 1
13² == 169
√81 == 9
2⁸ == 256
4! (1 × 2 × 3 × 4) == 24
√10000 == 100
1¹⁰⁰ == 1

N m-binary | Binärzahlen: Welche Zahl ist das im Zehnersystem? | Binary numbers: what is it in decimal?
10 == 2
11 == 3
101 == 5
111 == 7
1000 == 8
1010 == 10
1100 == 12
1111 == 15
10000 == 16
11001 == 25
100000 == 32

N m-percent | Prozentrechnen: Wie viel ist das? | Percentages: how much is it?
25 % von 80 ~ 25% of 80 == 20
10 % von 450 ~ 10% of 450 == 45
75 % von 40 ~ 75% of 40 == 30
15 % von 60 ~ 15% of 60 == 9
20 % von 35 ~ 20% of 35 == 7
1 % von 1.200 ~ 1% of 1,200 == 12
90 % von 70 ~ 90% of 70 == 63
150 % von 30 ~ 150% of 30 == 45
12 % von 50 ~ 12% of 50 == 6
5 % von 340 ~ 5% of 340 == 17
30 % von 110 ~ 30% of 110 == 33

N m-time-convert | Zeit umrechnen: Wie viele sind es? | Converting time: how many?
Stunden in 3 Tagen ~ Hours in 3 days == 72
Minuten in 2½ Stunden ~ Minutes in 2½ hours == 150
Sekunden in einer Stunde ~ Seconds in an hour == 3600
Stunden in einer Woche ~ Hours in a week == 168
Monate in 15 Jahren ~ Months in 15 years == 180
Tage in 9 Wochen ~ Days in 9 weeks == 63
Jahre in 7 Jahrzehnten ~ Years in 7 decades == 70
Quartale in 3 Jahren ~ Quarters in 3 years == 12
Minuten eines Tages ~ Minutes in a day == 1440
Tage vom 1. Januar bis 1. März (Schaltjahr) ~ Days from 1 January to 1 March (leap year) == 60
Stunden von 22:30 bis 6:30 Uhr ~ Hours from 10:30 pm to 6:30 am == 8

N m-foreign-numbers | Welche Zahl ist das? | Which number is it?
Quinze (Französisch) ~ Quinze (French) == 15
Quatre-vingt-dix (Französisch) ~ Quatre-vingt-dix (French) == 90
Otto (Italienisch) ~ Otto (Italian) == 8
Catorce (Spanisch) ~ Catorce (Spanish) == 14
Venti (Italienisch) ~ Venti (Italian) == 20
Go (Japanisch) ~ Go (Japanese) == 5
Tjugo (Schwedisch) ~ Tjugo (Swedish) == 20
Cem (Portugiesisch) ~ Cem (Portuguese) == 100
Pjat (Russisch) ~ Pyat (Russian) == 5
Elf (Niederländisch) ~ Elf (Dutch) == 11
Yedi (Türkisch) ~ Yedi (Turkish) == 7

N m-geometry-numbers | Geometrie: Wie viele sind es? | Geometry: how many?
Kanten eines Würfels ~ Edges of a cube == 12
Winkelsumme im Viereck in Grad ~ Sum of the angles of a quadrilateral, in degrees == 360
Symmetrieachsen eines Quadrats ~ Lines of symmetry of a square == 4
Grad in einem gleichseitigen Dreieck (pro Winkel) ~ Degrees in each angle of an equilateral triangle == 60
Diagonalen eines Quadrats ~ Diagonals of a square == 2
Diagonalen eines Fünfecks ~ Diagonals of a pentagon == 5
Flächen einer Schachtel (Quader) ~ Faces of a box (cuboid) == 6
Fläche eines Rechtecks 7 × 6 ~ Area of a 7 × 6 rectangle == 42
Umfang eines Quadrats mit Seite 9 ~ Perimeter of a square with side 9 == 36
Rauminhalt eines Würfels mit Kante 3 ~ Volume of a cube with edge 3 == 27
Teile am Zauberwürfel, die drei Farben zeigen ~ Pieces of a Rubik’s Cube that show three colours == 8

R m-fractions | Ordne nach Wert. | Order by value. | 1 = kleinster Wert | 1 = smallest value
1/9 # 11 %
1/5 # 20 %
2/7 # 29 %
3/8 # 37,5 % ~ 37.5%
4/9 # 44 %
1/2 # 50 %
4/7 # 57 %
2/3 # 67 %
3/4 # 75 %
5/6 # 83 %
9/10 # 90 %

R m-results | Ordne die Ergebnisse nach Größe. | Order the results by size. | 1 = kleinster Wert | 1 = smallest value
63 ÷ 9 # 7
√100 # 10
2 × 2 × 2 × 2 # 16
100 ÷ 4 # 25
4 × 9 # 36
7 × 7 # 49
2⁶ # 64
6 × 13 # 78
9 × 9 # 81
12 × 12 # 144
5 × 5 × 5 × 5 # 625

R m-areas | Ordne nach Fläche. | Order by area. | 1 = kleinste | 1 = smallest
Bankkarte ~ Bank card # 46 cm²
A4-Blatt ~ Sheet of A4 paper # 624 cm²
Tischtennisplatte ~ Table tennis table # 4,2 m² ~ 4.2 m²
Boxring ~ Boxing ring # 37 m²
Volleyballfeld ~ Volleyball court # 162 m²
Tennisplatz (Doppel) ~ Tennis court (doubles) # 261 m²
Basketballfeld ~ Basketball court # 420 m²
Eishockeyfeld ~ Ice hockey rink # ca. 1.600 m² ~ c. 1,600 m²
Fußballfeld ~ Football pitch # 7.140 m² ~ 7,140 m²
Vatikanstadt ~ Vatican City # 0,44 km² ~ 0.44 km²
Central Park # 3,4 km² ~ 3.4 km²

R m-volumes | Ordne nach Rauminhalt. | Order by volume. | 1 = kleinste | 1 = smallest
Teelöffel ~ Teaspoon # 5 ml
Espresso (Portion) ~ Shot of espresso # 30 ml
Coladose ~ Can of cola # 330 ml
Weinflasche ~ Wine bottle # 750 ml
Putzeimer ~ Bucket # 10 l
Autotank ~ Car fuel tank # 50 l
Barrel Öl ~ Barrel of oil # 159 l
Kubikmeter ~ Cubic metre # 1.000 l ~ 1,000 l
Tanklaster ~ Tanker lorry # 30.000 l ~ 30,000 l
Olympisches Schwimmbecken ~ Olympic swimming pool # 2,5 Mio. l ~ 2.5 million l
Bodensee ~ Lake Constance # 48 km³

R m-count-order | Ordne nach Anzahl. | Order by number. | 1 = am wenigsten | 1 = fewest
Räder eines Einrads ~ Wheels on a unicycle # 1
Musketiere im Titel bei Dumas ~ Musketeers in Dumas’ title # 3
Todsünden ~ Deadly sins # 7
Musen der Antike ~ Muses of antiquity # 9
Sternzeichen ~ Signs of the zodiac # 12
Buchstaben im englischen Alphabet ~ Letters in the English alphabet # 26
Schachfiguren zu Beginn ~ Chess pieces at the start # 32
Felder auf dem Schachbrett ~ Squares on a chessboard # 64
Tasten eines Klaviers ~ Keys on a piano # 88
Dalmatiner bei Disney ~ Dalmatians in the Disney film # 101
Mitglieder der Vereinten Nationen ~ Members of the United Nations # 193

T m-shape-objects | Welche Form hat das? | What shape is it?
Bienenwabe (eine Zelle) ~ Cell of a honeycomb == Sechseck ~ Hexagon; sechseckig ~; ~ hexagonal
Stoppschild ~ Stop sign == Achteck ~ Octagon; Oktogon; achteckig ~; ~ octagonal; Oktagon ~
Vorfahrt-gewähren-Schild ~ Give-way sign == Dreieck ~ Triangle; dreieckig ~; ~ triangular
Konservendose ~ Tin can == Zylinder ~ Cylinder; zylindrisch ~; Walze ~
Globus ~ Globe == Kugel ~ Sphere; ~ Ball; rund ~; ~ round; Sphäre ~; kugelförmig ~
Partyhut ~ Party hat == Kegel ~ Cone; Konus ~; kegelförmig ~
Toblerone == Prisma ~ Prism; Dreiecksprisma ~; ~ Triangular prism; Dreieck ~; ~ Triangle
Umlaufbahn der Erde ~ Orbit of the Earth == Ellipse; elliptisch ~; ~ elliptical; Oval
Donut ~ Doughnut == Torus; Ring
Zuckerstück ~ Sugar lump == Würfel ~ Cube; Quader ~; ~ Cuboid; Kubus ~; würfelförmig ~
US-Verteidigungsministerium von oben ~ US defence ministry seen from above == Fünfeck ~ Pentagon; fünfeckig ~; ~ pentagonal

T m-symbols | Wie heißt das Zeichen? | What is the symbol called?
% == Prozent ~ Per cent; Prozentzeichen ~; ~ Percent; ~ Percentage
& == Und-Zeichen ~ Ampersand; Et-Zeichen ~; ~ And; Und ~; ~ And sign; Kaufmanns-Und
# == Raute ~ Hash; Hashtag; Rautezeichen; Rautenzeichen; Doppelkreuz ~; ~ Number sign; ~ Pound sign; ~ Pound; ~ Hash sign
∞ == Unendlich ~ Infinity; Unendlichkeit ~; ~ Infinite
√ == Wurzel ~ Square root; Quadratwurzel ~; ~ Root; Wurzelzeichen ~; ~ Radical
§ == Paragraf ~ Section sign; Paragraph ~; ~ Section
! == Ausrufezeichen ~ Exclamation mark; Rufzeichen ~; ~ Exclamation point
+ == Plus; Pluszeichen ~; ~ Plus sign; Additionszeichen ~; ~ Add
© == Copyright; Urheberrecht
≠ == Ungleich ~ Not equal; Ungleichheitszeichen ~; ~ Not equal to; ist nicht gleich ~; ~ Unequal; nicht gleich ~; ~ Does not equal
Σ == Summe ~ Sum; Sigma; Summenzeichen ~; ~ Summation

T m-math-people | Mathematik: Wer ist gemeint? | Mathematics: who is it?
a² + b² = c² == Pythagoras
Sprang nackt aus der Badewanne: „Heureka!“ ~ Leapt naked from the bath: “Eureka!” == Archimedes
Addierte als Kind blitzschnell 1 bis 100 ~ As a child, added 1 to 100 in a flash == Carl Friedrich Gauß ~ Carl Friedrich Gauss; Gauß ~; ~ Gauss
Zählte Kaninchenpaare: 1, 1, 2, 3, 5, 8 … ~ Counted pairs of rabbits: 1, 1, 2, 3, 5, 8 … == Fibonacci; Leonardo Fibonacci; Leonardo von Pisa ~; ~ Leonardo of Pisa
Schrieb „Die Elemente“ über Geometrie ~ Wrote “Elements” on geometry == Euklid ~ Euclid; Eukleides
„Das macht nach …“: deutscher Rechenmeister ~ His name is a German byword for sums done right == Adam Ries; Adam Riese; Riese
Koordinatensystem und „Ich denke, also bin ich“ ~ Coordinates and “I think, therefore I am” == René Descartes; Descartes
Schrieb das erste Computerprogramm der Welt ~ Wrote the world’s first computer program == Ada Lovelace; Lovelace
Nobelpreisträger aus „A Beautiful Mind“ ~ Nobel winner in “A Beautiful Mind” == John Nash; John Forbes Nash; Nash
Dreieck aus Zahlen und eine frühe Rechenmaschine ~ A number triangle and an early calculator == Blaise Pascal; Pascal
Großer Satz von 1637, erst 1994 bewiesen ~ His last theorem of 1637 was proved only in 1994 == Pierre de Fermat; Fermat

C m-bigger-unit | Länge, Gewicht, Fläche oder Volumen: Was misst man damit? | Length, weight, area or volume: what is measured with it?
ch: l | Länge | Length | Strecke;Distance
ch: g | Gewicht | Weight | Masse;Mass
ch: f | Fläche | Area
ch: v | Volumen | Volume | Rauminhalt;Hohlmaß
Hektar ~ Hectare == f
Unze ~ Ounce == g
Gallone ~ Gallon == v
Zoll ~ Inch == l
Karat (Edelsteine) ~ Carat (gems) == g
Lichtjahr ~ Light year == l
Barrel == v
Acre == f
Faden (Seefahrt) ~ Fathom (at sea) == l
Pint == v
Pfund ~ Pound == g

T m-number-groups | Wie nennt man das? | What is it called?
12 Stück ~ 12 items == Dutzend ~ Dozen
100 Jahre ~ 100 years == Jahrhundert ~ Century
1.000 Jahre ~ 1,000 years == Jahrtausend ~ Millennium
10 Jahre ~ 10 years == Jahrzehnt ~ Decade; Dekade
4 Musiker ~ 4 musicians == Quartett ~ Quartet
3 zusammengehörige Bücher oder Filme ~ 3 books or films that belong together == Trilogie ~ Trilogy
Wettkampf mit 5 Disziplinen ~ Contest with 5 events == Fünfkampf ~ Pentathlon; Moderner Fünfkampf ~; ~ Modern pentathlon
90 Grad ~ 90 degrees == Rechter Winkel ~ Right angle
1.000 Kilogramm ~ 1,000 kilograms == Tonne; ~ Ton; ~ Metric ton
Die Hälfte vom Durchmesser ~ Half of the diameter == Radius; Halbmesser
Ziffer 1 mit 100 Nullen ~ The digit 1 with 100 zeros == Googol; Google

T m-history-who-1 | Geschichte: Wer ist gemeint? | History: who is it?
Letzte Pharaonin, geliebt von Cäsar und Mark Anton ~ Last pharaoh, loved by Caesar and Mark Antony == Kleopatra ~ Cleopatra
Hatte sechs Ehefrauen und gründete eine eigene Kirche ~ Had six wives and founded his own church == Heinrich VIII. ~ Henry VIII; Heinrich der Achte ~; ~ Henry the Eighth
Ging 1934 auf den „Langen Marsch“ ~ Led the “Long March” in 1934 == Mao Zedong; Mao; Mao Tse-tung; Mao Tsetung
Verlor 1815 bei Waterloo ~ Lost at Waterloo in 1815 == Napoleon Bonaparte; Napoleon; Napoleon I.
Revolutionär mit Baskenmütze auf vielen T-Shirts ~ Revolutionary in a beret on countless T-shirts == Che Guevara; Che; Ernesto Che Guevara; Ernesto Guevara
Eroberte bis 323 v. Chr. ein Reich bis nach Indien ~ Built an empire as far as India by 323 BC == Alexander der Große ~ Alexander the Great; Alexander
Führte Tagebuch im Amsterdamer Hinterhaus ~ Kept a diary in hiding in Amsterdam == Anne Frank; Anna Frank
Wollte 1605 das englische Parlament sprengen ~ Tried to blow up England’s parliament in 1605 == Guy Fawkes; Fawkes
Mönch und Vertrauter der letzten Zarenfamilie ~ Mystic trusted by the last tsar’s family == Grigori Rasputin; Rasputin
Letzter Staatschef der Sowjetunion, Glasnost ~ Last leader of the Soviet Union, glasnost == Michail Gorbatschow ~ Mikhail Gorbachev; Gorbatschow ~; ~ Gorbachev
Venezianer am Hof des Kublai Khan ~ Venetian at the court of Kublai Khan == Marco Polo; Polo

T m-history-who-2 | Geschichte: Wer ist gemeint? | History: who is it?
Wurde 1793 mit der Guillotine enthauptet, aus Wien ~ Vienna-born queen, guillotined in 1793 == Marie Antoinette
Schaffte die Sklaverei ab und starb im Theater ~ Abolished slavery and was shot at the theatre == Abraham Lincoln; Lincoln
Segelte 1492 los, um Indien zu finden ~ Set sail in 1492 to find India == Christoph Kolumbus ~ Christopher Columbus; Kolumbus ~; ~ Columbus
Zarin aus Deutschland, 34 Jahre auf dem Thron ~ German-born empress of Russia for 34 years == Katharina die Große ~ Catherine the Great; Katharina II. ~; ~ Catherine II; Katharina ~; ~ Catherine
„Blut, Schweiß und Tränen“, Premier im Zweiten Weltkrieg ~ “Blood, toil, tears and sweat”, wartime prime minister == Winston Churchill; Churchill
Erster römischer Kaiser, ein Monat heißt nach ihm ~ First Roman emperor, with a month named after him == Augustus; Octavian; Oktavian
Eroberte das Aztekenreich ~ Conquered the Aztec Empire == Hernán Cortés; Cortés; Cortez
Wollte Hitler am 20. Juli 1944 mit einer Bombe töten ~ Planted a bomb to kill Hitler on 20 July 1944 == Claus von Stauffenberg; Stauffenberg; Claus Schenk Graf von Stauffenberg
In Chile 1973 gestürzt, Präsident der Sozialisten ~ Socialist president of Chile, overthrown in 1973 == Salvador Allende; Allende
Rettete 1.200 Juden, Film von Spielberg ~ Saved 1,200 Jews, subject of a Spielberg film == Oskar Schindler; Schindler
Befreite halb Südamerika, ein Land heißt nach ihm ~ Freed much of South America, a country bears his name == Simón Bolívar; Bolívar; Simon Bolivar; Bolivar

T m-history-events | Welches Ereignis ist gemeint? | Which event is it?
9. November 1989 in Berlin ~ 9 November 1989 in Berlin == Mauerfall ~ Fall of the Berlin Wall; Fall der Berliner Mauer ~; ~ Fall of the Wall; Fall der Mauer ~; ~ Berlin Wall; Öffnung der Mauer
14. Juli 1789 in Paris ~ 14 July 1789 in Paris == Sturm auf die Bastille ~ Storming of the Bastille; Bastille; Französische Revolution ~; ~ French Revolution
Kisten fliegen 1773 aus Protest ins Hafenwasser ~ Crates thrown into the harbour in protest, 1773 == Boston Tea Party; Tea Party
26. April 1986 in der Ukraine ~ 26 April 1986 in Ukraine == Tschernobyl ~ Chernobyl; Reaktorunglück von Tschernobyl ~; ~ Chernobyl disaster; Tschernobyl-Katastrophe
11. September 2001 in New York ~ 11 September 2001 in New York == Terroranschläge auf das World Trade Center ~ Terrorist attacks on the World Trade Center; 9/11; Terroranschläge ~; ~ Terrorist attacks; World Trade Center ~; ~ Twin Towers; Anschlag auf das World Trade Center ~; ~ Terrorist attack; Terroranschlag; Zwillingstürme; Terror
6. Juni 1944 in der Normandie ~ 6 June 1944 in Normandy == D-Day; Landung der Alliierten ~; ~ Allied landings; Invasion ~; ~ Normandy landings; Landung in der Normandie ~; ~ Landing
15. April 1912 im Nordatlantik ~ 15 April 1912 in the North Atlantic == Untergang der Titanic ~ Sinking of the Titanic; Titanic
22. November 1963 in Dallas ~ 22 November 1963 in Dallas == Attentat auf John F. Kennedy ~ Assassination of John F. Kennedy; Kennedy; JFK; Kennedy-Mord ~; ~ Kennedy assassination; Ermordung Kennedys ~; ~ Assassination of Kennedy; Kennedy-Attentat
13 Tage im Oktober 1962: Kennedy gegen Chruschtschow ~ 13 days in October 1962: Kennedy against Khrushchev == Kubakrise ~ Cuban Missile Crisis; Kuba-Krise ~; ~ Cuban Crisis
29. Oktober 1929 an der Wall Street ~ October 1929 on Wall Street == Börsencrash ~ Stock market crash; Börsenkrach ~; ~ Crash; Schwarzer Freitag ~; ~ Black Tuesday; Schwarzer Donnerstag ~; ~ Black Thursday; Weltwirtschaftskrise ~; ~ Great Depression; ~ Wall Street Crash
31. Januar 2020 in London, nach dem Referendum von 2016 ~ 31 January 2020 in London, after a vote in 2016 == Brexit; EU-Austritt ~; ~ Leaving the EU

T m-treaties | In welcher Stadt wurde es unterzeichnet bzw. gegründet? | In which city was it signed or founded?
Allgemeine Erklärung der Menschenrechte, 1948 ~ Universal Declaration of Human Rights, 1948 == Paris
Gründungsverträge der EWG, 1957 ~ Founding treaties of the EEC, 1957 == Rom ~ Rome; Roma
Vertrag über die Europäische Union, 1992 ~ Treaty on European Union, 1992 == Maastricht
Klimaschutzprotokoll, 1997 ~ Climate protocol, 1997 == Kyoto; Kioto
Westfälischer Friede (eine der beiden Städte), 1648 ~ Peace of Westphalia (one of two cities), 1648 == Münster; Osnabrück
Gründung der Vereinten Nationen, 1945 ~ Founding of the United Nations, 1945 == San Francisco; SF; Frisco
Militärbündnis des Ostblocks, 1955 ~ Military alliance of the Eastern Bloc, 1955 == Warschau ~ Warsaw; Warszawa
Staatsvertrag, der Österreich frei machte, 1955 ~ State Treaty freeing Austria, 1955 == Wien ~ Vienna
Abkommen über das Sudetenland, 1938 ~ Agreement on the Sudetenland, 1938 == München ~ Munich
Hier ausgehandelt: Frieden für Bosnien, 1995 (Ohio) ~ Negotiated here: peace for Bosnia, 1995 (Ohio) == Dayton
Vertrag nach dem Ersten Weltkrieg im Spiegelsaal, 1919 ~ Treaty in the Hall of Mirrors, 1919 == Versailles; ~ Versaille

T m-rulers-land-2 | Welches Land regierte die Person? | Which country did the person rule?
Fidel Castro == Kuba ~ Cuba
Mustafa Kemal Atatürk == Türkei ~ Turkey; Türkiye
Francisco Franco == Spanien ~ Spain; Königreich Spanien ~; España
Josip Broz Tito == Jugoslawien ~ Yugoslavia
Pol Pot == Kambodscha ~ Cambodia; Kampuchea
Idi Amin == Uganda
Nicolae Ceaușescu == Rumänien ~ Romania; Roumania; Republik Moldau; Moldawien
Saddam Hussein == Irak ~ Iraq
Golda Meir == Israel; Palästina; Palestine
Indira Gandhi == Indien ~ India; Republik Indien ~; Bharat
Muammar al-Gaddafi ~ Muammar Gaddafi == Libyen ~ Libya

T m-capitals-of-empires | Welche Stadt war Hauptstadt dieses Reiches? | Which city was the capital of this empire?
Inkareich ~ Inca Empire == Cusco; Cuzco
Osmanisches Reich (ab 1453) ~ Ottoman Empire (from 1453) == Istanbul; Konstantinopel; Constantinople
Österreich-Ungarn ~ Austria-Hungary == Wien ~ Vienna; Budapest
Zarenreich (1712 bis 1918) ~ Russian Empire (1712 to 1918) == St. Petersburg ~ Saint Petersburg; Sankt Petersburg ~; ~ St Petersburg; Petrograd
Königreich Preußen ~ Kingdom of Prussia == Berlin
Aztekenreich (Stadt im See) ~ Aztec Empire (city in a lake) == Tenochtitlan; Mexiko-Stadt ~; ~ Mexico City
Reich von Karl dem Großen ~ Empire of Charlemagne == Aachen
Kalifat der Umayyaden ~ Umayyad Caliphate == Damaskus ~ Damascus
Kalifat der Abbasiden ~ Abbasid Caliphate == Bagdad ~ Baghdad
Oströmisches Reich ~ Eastern Roman Empire == Konstantinopel ~ Constantinople; Istanbul; Byzanz ~; ~ Byzantium
Britisches Weltreich ~ British Empire == London; Londres

T m-revolutions | In welchem Land war diese Revolution? | In which country was this revolution?
Nelkenrevolution (1974) ~ Carnation Revolution (1974) == Portugal
Samtene Revolution (1989) ~ Velvet Revolution (1989) == Tschechoslowakei ~ Czechoslovakia; Tschechien ~; ~ Czechia; ~ Czech Republic; Slowakei ~; ~ Slovakia
Orangene Revolution (2004) ~ Orange Revolution (2004) == Ukraine; Weißrussland
Rosenrevolution (2003) ~ Rose Revolution (2003) == Georgien ~ Georgia
Oktoberrevolution (1917) ~ October Revolution (1917) == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Jasminrevolution (2010/11) ~ Jasmine Revolution (2010–11) == Tunesien ~ Tunisia
Islamische Revolution (1979) ~ Islamic Revolution (1979) == Iran; Islamische Republik Iran ~; Persien ~; ~ Persia
Meiji-Restauration (1868) ~ Meiji Restoration (1868) == Japan; Nippon
Kulturrevolution (1966) ~ Cultural Revolution (1966) == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Glorious Revolution (1688) == England; Großbritannien ~; ~ Great Britain; Vereinigtes Königreich ~; ~ United Kingdom; ~ UK; GB; ~ Britain
Sandinistische Revolution (1979) ~ Sandinista Revolution (1979) == Nicaragua; Nikaragua

T m-battle-winner | Wer gewann die Schlacht bzw. den Krieg? | Who won the battle or war?
Schlacht bei Hastings, 1066 ~ Battle of Hastings, 1066 == Normannen ~ Normans; Wilhelm der Eroberer ~; ~ William the Conqueror; Normandie ~; ~ Normandy
Punische Kriege ~ Punic Wars == Rom ~ Rome; Römer ~; ~ Romans; Römisches Reich ~; ~ Roman Empire; Die Römer ~; ~ The Romans
Schlacht bei Marathon, 490 v. Chr. ~ Battle of Marathon, 490 BC == Athen ~ Athens; Griechen ~; ~ Greeks; Griechenland ~; ~ Greece; Athener ~; ~ Athenians
Peloponnesischer Krieg ~ Peloponnesian War == Sparta; Spartaner ~; ~ Spartans
Seeschlacht von Trafalgar, 1805 ~ Battle of Trafalgar, 1805 == Vereinigtes Königreich ~ United Kingdom; Großbritannien; Great Britain; UK; England; Britain; Admiral Nelson ~; ~ Nelson; Briten ~; ~ British; Engländer ~
Königgrätz, 1866 ~ Königgrätz (Sadowa), 1866 == Preußen ~ Prussia; ~ Prussians
Falklandkrieg, 1982 ~ Falklands War, 1982 == Vereinigtes Königreich ~ United Kingdom; Großbritannien; Great Britain; UK; England; Britain; Briten ~; ~ British; Engländer ~
Trojanischer Krieg (Sage) ~ Trojan War (legend) == Griechen ~ Greeks; Griechenland ~; ~ Greece; Die Griechen ~; ~ The Greeks
Little Bighorn, 1876 == Sioux; Lakota; Indianer ~; ~ Native Americans; Indigene ~; ~ American Indians; Cheyenne; Sitting Bull; Crazy Horse; ~ Indians
Kampf um Saigon, 1975 ~ Battle for Saigon, 1975 == Nordvietnam ~ North Vietnam; Vietnam; Vietcong; Der Norden ~; ~ The North; Kommunisten ~; ~ Communists
Varusschlacht im Teutoburger Wald, 9 n. Chr. ~ Teutoburg Forest, AD 9 == Germanen ~ Germanic tribes; Arminius; Cherusker ~; ~ Cherusci; Hermann der Cherusker ~; ~ Germans; ~ Germanic peoples; Hermann

F m-us-president-party | War er Präsident der USA für die Demokraten? | Was he a US president for the Democrats?
John F. Kennedy == +
Jimmy Carter == +
Bill Clinton == +
Franklin D. Roosevelt == +
Barack Obama == +
Joe Biden == +
Harry S. Truman == +
Abraham Lincoln == - ## Republikaner ~ Republican
Richard Nixon == - ## Republikaner ~ Republican
Dwight D. Eisenhower == - ## Republikaner ~ Republican
Al Gore == - ## verlor 2000 gegen Bush ~ lost to Bush in 2000

F m-popes | War er Papst? | Was he a pope?
Karol Wojtyła == + ## Johannes Paul II. ~ John Paul II
Joseph Ratzinger == + ## Benedikt XVI. ~ Benedict XVI
Jorge Mario Bergoglio == + ## Franziskus ~ Francis
Robert Francis Prevost == + ## Leo XIV. ~ Leo XIV
Rodrigo Borgia == + ## Alexander VI. ~ Alexander VI
Simon Petrus ~ Saint Peter == + ## gilt als erster Papst ~ regarded as the first
Martin Luther == -
Thomas von Aquin ~ Thomas Aquinas == -
Óscar Romero == - ## Erzbischof ~ archbishop
Desmond Tutu == - ## Erzbischof ~ archbishop
Franz von Assisi ~ Francis of Assisi == -

F m-assassinated | Wurde die Person durch ein Attentat getötet? | Was the person assassinated?
Mahatma Gandhi == +
Martin Luther King == +
John Lennon == +
Olof Palme == +
Indira Gandhi == +
Abraham Lincoln == +
Julius Caesar == +
Nelson Mandela == -
Winston Churchill == -
Ronald Reagan == - ## überlebte 1981 einen Anschlag ~ survived a shooting in 1981
Johannes Paul II. ~ John Paul II == - ## überlebte 1981 einen Anschlag ~ survived a shooting in 1981

F m-nuclear-weapons | Besitzt das Land Atomwaffen? | Does the country have nuclear weapons?
Pakistan == +
Indien ~ India == +
Israel == + ## gilt als sicher, wird offiziell nicht bestätigt ~ widely accepted, never officially confirmed
Nordkorea ~ North Korea == +
Vereinigtes Königreich ~ United Kingdom == +
Frankreich ~ France == +
Deutschland ~ Germany == - ## US-Bomben lagern dort ~ US bombs are stored there
Japan == -
Südafrika ~ South Africa == - ## baute seine Bomben ab ~ dismantled its bombs
Ukraine == - ## gab sie in den 1990ern ab ~ gave them up in the 1990s
Kanada ~ Canada == -

F m-roman-facts | Das alte Rom: Stimmt das? | Ancient Rome: is it true?
Julius Cäsar war Kaiser ~ Julius Caesar was emperor == - ## Diktator ~ dictator
Im Kolosseum fanden Tierhetzen statt ~ Animal hunts were held in the Colosseum == +
Die Römer kannten Fußbodenheizung ~ The Romans had underfloor heating == +
Sie aßen gern Tomaten ~ They loved eating tomatoes == - ## Tomaten kamen erst nach 1492 ~ tomatoes came after 1492
Rom soll 753 v. Chr. gegründet worden sein ~ Rome is said to have been founded in 753 BC == +
Nero spielte beim Brand Roms Geige ~ Nero played the violin while Rome burned == - ## Es gab noch keine Geigen ~ violins did not exist yet
Urin wurde zum Wäschewaschen benutzt ~ Urine was used to wash clothes == +
Die Woche hatte lange acht Tage ~ For a long time the week had eight days == +
Frauen durften wählen ~ Women could vote == -
Schottland gehörte komplett zum Römischen Reich ~ All of Scotland was part of the empire == - ## Hadrianswall ~ Hadrian’s Wall
Romulus tötete der Sage nach seinen Bruder Remus ~ In legend, Romulus killed his brother Remus == +

F m-soviet-leaders | Führte die Person die Sowjetunion? | Did the person lead the Soviet Union?
Lenin == +
Josef Stalin ~ Joseph Stalin == +
Nikita Chruschtschow ~ Nikita Khrushchev == +
Leonid Breschnew ~ Leonid Brezhnev == +
Juri Andropow ~ Yuri Andropov == +
Konstantin Tschernenko ~ Konstantin Chernenko == +
Boris Jelzin ~ Boris Yeltsin == - ## Russland ~ Russia
Leo Trotzki ~ Leon Trotsky == - ## verlor den Machtkampf ~ lost the power struggle
Karl Marx == -
Juri Gagarin ~ Yuri Gagarin == -
Wladimir Putin ~ Vladimir Putin == - ## Russland ~ Russia

R m-womens-vote | Wann durften Frauen landesweit wählen? | When could women vote nationwide? | 1 = am frühesten | 1 = earliest
Neuseeland ~ New Zealand # 1893
Australien ~ Australia # 1902
Finnland ~ Finland # 1906
Norwegen ~ Norway # 1913
Dänemark ~ Denmark # 1915
Deutschland ~ Germany # 1918
USA # 1920
Spanien ~ Spain # 1931
Frankreich ~ France # 1944
Italien ~ Italy # 1945
Schweiz ~ Switzerland # 1971

R m-world-war | Ordne die Ereignisse des Zweiten Weltkriegs. | Order the events of the Second World War. | 1 = am frühesten | 1 = earliest
Überfall auf Polen ~ Invasion of Poland # 09/1939
Einmarsch in Paris ~ Germans enter Paris # 06/1940
Angriff auf die Sowjetunion ~ Attack on the Soviet Union # 06/1941
Pearl Harbor # 12/1941
Kapitulation in Stalingrad ~ Surrender at Stalingrad # 02/1943
Mussolini wird gestürzt ~ Mussolini is overthrown # 07/1943
Landung in der Normandie ~ Normandy landings # 06/1944
Attentat von Stauffenberg ~ Stauffenberg’s bomb plot # 07/1944
Befreiung von Auschwitz ~ Liberation of Auschwitz # 01/1945
Kapitulation Deutschlands ~ Germany surrenders # 05/1945
Atombombe auf Hiroshima ~ Atomic bomb on Hiroshima # 08/1945

R m-ancient | Ordne die Ereignisse der Antike und des Mittelalters. | Order the events of antiquity and the Middle Ages. | 1 = am frühesten | 1 = earliest
Cheops-Pyramide ~ Great Pyramid of Giza # um 2560 v. Chr. ~ c. 2560 BC
Erste bekannte Olympische Spiele ~ First recorded Olympic Games # 776 v. Chr. ~ 776 BC
Hannibal zieht über die Alpen ~ Hannibal crosses the Alps # 218 v. Chr. ~ 218 BC
Ermordung Cäsars ~ Assassination of Caesar # 44 v. Chr. ~ 44 BC
Untergang von Pompeji ~ Destruction of Pompeii # 79
Ende des Weströmischen Reichs ~ End of the Western Roman Empire # 476
Karl der Große wird Kaiser ~ Charlemagne is crowned emperor # 800
Schlacht bei Hastings ~ Battle of Hastings # 1066
Magna Carta # 1215
Die Pest erreicht Europa ~ The Black Death reaches Europe # 1347
Fall von Konstantinopel ~ Fall of Constantinople # 1453

R m-long-ruled | Ordne nach Dauer der Herrschaft bzw. Amtszeit. | Order by length of reign or term in office. | 1 = kürzeste | 1 = shortest
Papst Johannes Paul I. ~ Pope John Paul I # 33 Tage ~ 33 days
Liz Truss (Premier) ~ Liz Truss (PM) # 49 Tage ~ 49 days
John F. Kennedy # 2,8 Jahre ~ 2.8 years
Barack Obama # 8 Jahre ~ 8 years
Franklin D. Roosevelt # 12 Jahre ~ 12 years
Angela Merkel # 16 Jahre ~ 16 years
Johannes Paul II. ~ John Paul II # 26 Jahre ~ 26 years
Fidel Castro # 49 Jahre ~ 49 years
Queen Victoria # 63 Jahre ~ 63 years
Franz Joseph I. ~ Franz Joseph I # 68 Jahre ~ 68 years
Ludwig XIV. ~ Louis XIV # 72 Jahre ~ 72 years

R m-recent-history | Ordne die Ereignisse der letzten Jahrzehnte. | Order the events of recent decades. | 1 = am frühesten | 1 = earliest
Erste Mondlandung ~ First Moon landing # 1969
Tod von Elvis Presley ~ Death of Elvis Presley # 1977
Explosion der Challenger ~ Challenger explodes # 1986
Fall der Berliner Mauer ~ Fall of the Berlin Wall # 1989
Nelson Mandela wird Präsident ~ Nelson Mandela becomes president # 1994
Tod von Prinzessin Diana ~ Death of Princess Diana # 1997
Anschläge vom 11. September ~ September 11 attacks # 2001
Pleite von Lehman Brothers ~ Lehman Brothers collapses # 2008
Fukushima # 2011
Brexit-Referendum ~ Brexit referendum # 2016
Tod von Königin Elisabeth II. ~ Death of Queen Elizabeth II # 2022

N m-history-years | In welchem Jahr war das? | In which year was it?
Beginn des Ersten Weltkriegs ~ First World War begins == 1914
Ende des Zweiten Weltkriegs ~ Second World War ends == 1945
Deutsche Wiedervereinigung ~ German reunification == 1990
Martin Luthers 95 Thesen ~ Martin Luther’s 95 theses == 1517
Beginn der Französischen Revolution ~ French Revolution begins == 1789
Euro-Bargeld kommt ~ Euro cash is introduced == 2002
Auflösung der Sowjetunion ~ The Soviet Union is dissolved == 1991
Bau der Berliner Mauer ~ The Berlin Wall is built == 1961
Unabhängigkeitserklärung der USA ~ US Declaration of Independence == 1776
Russlands Großangriff auf die Ukraine ~ Russia’s full-scale invasion of Ukraine == 2022
Kolumbus erreicht Amerika ~ Columbus reaches America == 1492

T m-politics-terms | Politik: Welcher Begriff ist gemeint? | Politics: which term is it?
„Herrschaft des Volkes“ ~ “Rule by the people” == Demokratie ~ Democracy
Ein Einzelner herrscht mit Gewalt und ohne Kontrolle ~ One person rules by force, without checks == Diktatur ~ Dictatorship; Autokratie ~; ~ Autocracy; Diktator ~; ~ Dictator; Tyrannei ~; ~ Tyranny
König oder Königin an der Spitze ~ A king or queen is head of state == Monarchie ~ Monarchy; Königreich ~; ~ Kingdom
Kirche und Priester regieren den Staat ~ Priests govern the state == Theokratie ~ Theocracy; Gottesstaat
Das Volk stimmt direkt über eine Frage ab ~ The people vote directly on a question == Referendum; Volksabstimmung ~; ~ Plebiscite; Volksentscheid; Volksbefragung; Plebiszit ~
Zusammenschluss von Parteien zur Regierung ~ Parties join forces to govern == Koalition ~ Coalition; ~ Coalition government
Parteien im Parlament, die nicht regieren ~ Parties in parliament that do not govern == Opposition
Grundgesetz eines Staates ~ The basic law of a state == Verfassung ~ Constitution
Einspruch, der einen Beschluss ganz verhindert ~ A “no” that blocks a decision == Veto
Ein Land verbietet den Handel mit einem anderen ~ A ban on trade with another country == Embargo; Handelsembargo ~; ~ Trade embargo; Sanktionen ~; ~ Sanctions; Boykott ~; ~ Boycott
Völliges Fehlen von Herrschaft und Staat ~ No rule and no state at all == Anarchie ~ Anarchy; Anarchismus ~; ~ Anarchism

T m-peoples | Welches Volk bzw. welche Gruppe ist gemeint? | Which people or group is it?
Fuhren mit Drachenbooten nach Island und Grönland ~ Sailed longships to Iceland and Greenland == Wikinger ~ Vikings; ~ Viking; Normannen ~; ~ Norsemen
Reiter unter Attila ~ Horsemen led by Attila == Hunnen ~ Huns; ~ Hun
Japanische Krieger mit Ehrenkodex und Schwert ~ Japanese warriors with a sword and a code of honour == Samurai
Ritterorden mit weißem Mantel und rotem Kreuz ~ Order of knights in white cloaks with a red cross == Templer ~ Templars; Tempelritter ~; ~ Knights Templar; Tempelorden ~; ~ Templar
Kämpften in der Arena zur Unterhaltung ~ Fought in the arena to entertain == Gladiatoren ~ Gladiators; Gladiator ~
Asterix gehört zu ihnen ~ Asterix is one of them == Gallier ~ Gauls; Kelten ~; ~ Celts; ~ Gaul
Ureinwohner Neuseelands, Haka ~ Indigenous people of New Zealand, haka == Maori ~ Māori; ~ Maoris
Frauen, die in der Sage ohne Männer kämpften ~ Warrior women of Greek legend == Amazonen ~ Amazons; Amazone ~; ~ Amazon
Kämpferinnen für das Frauenwahlrecht in England ~ Fought for votes for women in Britain == Suffragetten ~ Suffragettes; Suffragette; Sufragetten
Seefahrer aus Tyros und Sidon, erfanden ein Alphabet ~ Seafarers from Tyre and Sidon who created an alphabet == Phönizier ~ Phoenicians; ~ Phoenician
Ohne eigenen Staat in Türkei, Syrien, Irak und Iran ~ Stateless people in Turkey, Syria, Iraq and Iran == Kurden ~ Kurds; ~ Kurdish

T m-first-names-kings | Beinamen: Wie hieß der Herrscher? | Nicknames: which ruler was it?
… der Schreckliche (Zar) ~ … the Terrible (tsar) == Iwan ~ Ivan; Iwan IV. ~; ~ Ivan IV
… Löwenherz ~ … the Lionheart == Richard; Richard I. ~; ~ Richard I
… Barbarossa == Friedrich ~ Frederick; Friedrich I. ~; ~ Frederick I
… der Prächtige (Sultan) ~ … the Magnificent (sultan) == Süleyman ~ Suleiman; Soliman
… der Eroberer (1066) ~ … the Conqueror (1066) == Wilhelm ~ William; Wilhelm I. ~; ~ William I
… der Starke (Sachsen, Zwinger) ~ … the Strong (Saxony) == August ~ Augustus; August II.
… der Fromme (Sohn Karls des Großen) ~ … the Pious (son of Charlemagne) == Ludwig ~ Louis; Ludwig I. ~; ~ Louis I
… die Blutige (England) ~ “Bloody …” (England) == Maria ~ Mary; Maria I. ~; ~ Mary I; Maria Tudor ~; ~ Mary Tudor
… der Pfähler (Vorbild für Dracula) ~ … the Impaler (model for Dracula) == Vlad; Vlad III.
… die Wahnsinnige (Kastilien) ~ … the Mad (Castile) == Johanna ~ Joanna; Juana
… Ohneland (England, Magna Carta) ~ … Lackland (England, Magna Carta) == Johann ~ John; König Johann ~; ~ King John

C m-who-ruled | Wer regierte Deutschland bzw. die BRD, als das geschah? | Who governed (West) Germany when this happened?
ch: a | Konrad Adenauer | Konrad Adenauer
ch: b | Willy Brandt | Willy Brandt
ch: k | Helmut Kohl | Helmut Kohl
ch: m | Angela Merkel | Angela Merkel
Fall der Berliner Mauer ~ Fall of the Berlin Wall == k ## 1989
Bau der Berliner Mauer ~ Building of the Berlin Wall == a ## 1961
Fukushima == m ## 2011
Olympische Spiele in München ~ Olympic Games in Munich == b ## 1972
„Wunder von Bern“ ~ “Miracle of Bern” == a ## 1954
Beginn der Covid-Pandemie ~ Covid pandemic begins == m ## 2020
Tschernobyl ~ Chernobyl == k ## 1986
Kniefall von Warschau ~ Kneeling in Warsaw == b ## 1970
WM-Titel in Brasilien ~ World Cup win in Brazil == m ## 2014
Beitritt zur NATO ~ Joining NATO == a ## 1955
Währungsunion mit der DDR ~ Monetary union with East Germany == k ## 1990

T m-odd-history-clue | Wer oder was war das? | Who or what was it?
Seuche, die im 14. Jahrhundert Europa entvölkerte ~ Disease that emptied Europe in the 14th century == Pest ~ Black Death; Der Schwarze Tod ~; ~ The Black Death; Schwarzer Tod ~; ~ Bubonic plague; Die Pest ~; ~ Plague; ~ The plague
Zog 1849 Tausende nach Kalifornien ~ Drew thousands to California in 1849 == Goldrausch ~ Gold rush; Gold ~; Goldfieber ~; ~ Gold fever; ~ The Gold Rush; ~ California Gold Rush
Handelsweg von China bis ans Mittelmeer ~ Trade route from China to the Mediterranean == Seidenstraße ~ Silk Road; ~ The Silk Road; ~ Silk Route
Durfte als Einziger dem König frech kommen ~ The only one allowed to mock the king == Hofnarr ~ Court jester; Narr ~; ~ Jester; ~ Fool; Der Narr; Kasper
Geheimbund, 1776 in Ingolstadt gegründet ~ Secret society founded in Bavaria in 1776 == Illuminaten ~ Illuminati; ~ The Illuminati
Gladiator, führte einen Sklavenaufstand an ~ Gladiator who led a slave revolt == Spartacus; Spartakus
Er zog mit Elefanten über die Alpen ~ He crossed the Alps with elephants == Hannibal
Seeräuber mit Erlaubnis des Königs ~ Pirate with a licence from the king == Freibeuter ~ Privateer; Korsar ~; ~ Buccaneer; Kaperfahrer ~; ~ Corsair; Kaper
Pharao, dessen Grab 1922 fast unberührt war ~ Pharaoh whose tomb was found nearly intact in 1922 == Tutanchamun ~ Tutankhamun; Tut-ench-Amun ~; ~ King Tut; ~ Tutankhamen; ~ Tut
Verbot von Alkohol in den USA, 1920–1933 ~ US ban on alcohol, 1920–1933 == Prohibition; ~ The Prohibition
Attentat von Sarajevo 1914: Wer wurde ermordet? ~ Who was assassinated in Sarajevo in 1914? == Franz Ferdinand; Erzherzog Franz Ferdinand ~; ~ Archduke Franz Ferdinand; ~ Archduke Ferdinand

F m-existed-together | Haben diese beiden gleichzeitig gelebt? | Were these two alive at the same time?
Mozart und Marie Antoinette ~ Mozart and Marie Antoinette == +
Charlie Chaplin und Adolf Hitler ~ Charlie Chaplin and Adolf Hitler == + ## 1889 im selben Monat geboren ~ born in the same month of 1889
Pablo Picasso und Eminem ~ Pablo Picasso and Eminem == + ## 1972–1973
Abraham Lincoln und Charles Darwin ~ Abraham Lincoln and Charles Darwin == + ## Am selben Tag geboren ~ born on the same day
Anne Frank und Audrey Hepburn ~ Anne Frank and Audrey Hepburn == + ## Beide 1929 geboren ~ both born in 1929
Leonardo da Vinci und Christoph Kolumbus ~ Leonardo da Vinci and Christopher Columbus == +
Karl Marx und Albert Einstein ~ Karl Marx and Albert Einstein == + ## 1879–1883
Shakespeare und Mozart ~ Shakespeare and Mozart == -
Julius Caesar und Jesus ~ Julius Caesar and Jesus == -
Napoleon und Königin Elisabeth I. ~ Napoleon and Queen Elizabeth I == -
Galileo Galilei und Isaac Newton ~ Galileo Galilei and Isaac Newton == - ## Galilei † 1642, Newton * 1643 ~ Galileo d. 1642, Newton b. 1643

C m-century-invention | In welchem Jahrhundert lebte die Person vor allem? | In which century did the person mainly live?
ch: 6 | 16. Jahrhundert | 16th century
ch: 7 | 17. Jahrhundert | 17th century
ch: 8 | 18. Jahrhundert | 18th century
ch: 9 | 19. Jahrhundert | 19th century
Martin Luther == 6
Queen Victoria == 9
Heinrich VIII. ~ Henry VIII == 6
Rembrandt == 7
Maria Theresia ~ Maria Theresa == 8
Charles Dickens == 9
Molière == 7
Vincent van Gogh == 9
George Washington == 8
Otto von Bismarck == 9
Voltaire == 8

T m-presidents-clue | Welcher US-Präsident ist gemeint? | Which US president is it?
„Ich bin ein Berliner“ ~ “Ich bin ein Berliner” == John F. Kennedy; Kennedy; JFK
Trat 1974 wegen der Watergate-Affäre zurück ~ Resigned over Watergate in 1974 == Richard Nixon; Nixon
Schaffte im Bürgerkrieg die Sklaverei ab ~ Ended slavery during the Civil War == Abraham Lincoln
War vorher Schauspieler in Hollywood ~ Was a Hollywood actor first == Ronald Reagan
„Yes, we can“ ~ “Yes, we can” == Barack Obama; Obama
Affäre mit der Praktikantin Monica Lewinsky ~ Affair with the intern Monica Lewinsky == Bill Clinton
Als Einziger viermal gewählt, saß im Rollstuhl ~ The only one elected four times, used a wheelchair == Franklin D. Roosevelt
Regierte am 11. September 2001 ~ In office on 11 September 2001 == George W. Bush; Bush; George Bush
Immobilien, „The Apprentice“ und „You’re fired!“ ~ Property, “The Apprentice” and “You’re fired!” == Donald Trump
Erdnussfarmer aus Georgia, wurde 100 Jahre alt ~ Peanut farmer from Georgia who lived to 100 == Jimmy Carter; Carter
Hauptverfasser der Unabhängigkeitserklärung ~ Main author of the Declaration of Independence == Thomas Jefferson; Jefferson

F m-china-invented | Wurde es in China erfunden? | Was it invented in China?
Papier ~ Paper == +
Schießpulver ~ Gunpowder == +
Kompass ~ Compass == +
Porzellan ~ Porcelain == +
Papiergeld ~ Paper money == +
Seidenherstellung ~ Silk making == +
Schubkarre ~ Wheelbarrow == +
Fernrohr ~ Telescope == - ## Niederlande ~ Netherlands
Dampfmaschine ~ Steam engine == - ## England
Brille ~ Glasses == - ## Italien ~ Italy
Alphabet aus Buchstaben ~ Alphabet of letters == - ## Naher Osten ~ Middle East

T m-economy-terms | Geld und Wirtschaft: Was ist gemeint? | Money and business: what is it?
Alles wird teurer, das Geld ist weniger wert ~ Everything costs more, money is worth less == Inflation; Teuerung
Kleiner Anteil an einem Unternehmen ~ Small slice of ownership in a company == Aktie ~ Share; Aktien ~; ~ Stock; ~ Shares; ~ Stocks
Preis dafür, dass man sich Geld leiht ~ The price of borrowing money == Zinsen ~ Interest; Zins ~; ~ Interest rate; ~ Interest rates
Firma kann ihre Rechnungen nicht mehr zahlen ~ A company can no longer pay its bills == Insolvenz ~ Bankruptcy; Konkurs ~; ~ Insolvency; Pleite ~; ~ Bankrupt; Bankrott
Nur ein einziger Anbieter auf dem Markt ~ Only one seller in the whole market == Monopol ~ Monopoly; Monopolist
Firmen sprechen heimlich Preise ab ~ Companies secretly agree on prices == Kartell ~ Cartel; Preisabsprache ~; ~ Price fixing
Anteil am Gewinn, den Aktionäre bekommen ~ Share of profits paid to shareholders == Dividende ~ Dividend; Dividenden ~; ~ Dividends
Wert aller Waren und Dienste eines Landes pro Jahr ~ Value of all a country makes in a year == Bruttoinlandsprodukt ~ Gross domestic product; BIP ~; ~ GDP; Bruttosozialprodukt ~; ~ Gross national product; Bruttonationaleinkommen
Zuschuss vom Staat, etwa für Bauern ~ Money from the state, for farmers for example == Subvention ~ Subsidy; Förderung ~; ~ Grant; Subventionen ~; ~ Subsidies
Digitales Geld ohne Bank, etwa Bitcoin ~ Digital money without banks, such as Bitcoin == Kryptowährung ~ Cryptocurrency; Krypto ~; ~ Crypto; Kryptowährungen
Firma geht zum ersten Mal an die Aktienmärkte ~ A company sells its shares to the public for the first time == Börsengang ~ IPO; ~ Initial public offering; ~ Flotation; ~ Going public

T m-law-terms | Recht und Gericht: Was ist gemeint? | Law and court: what is it?
Beweis, dass man zur Tatzeit woanders war ~ Proof you were elsewhere at the time of the crime == Alibi
Geld, damit man bis zum Prozess freikommt ~ Money paid to be free until the trial == Kaution ~ Bail
Hat die Tat gesehen und sagt vor Gericht aus ~ Saw the crime and speaks in court == Zeuge ~ Witness; Zeugin ~; ~ Eyewitness; Augenzeuge
Zwölf Laien, die über Schuld entscheiden ~ Twelve ordinary people who decide guilt == Geschworene ~ Jury; ~ Jurors; Schöffen ~; ~ The jury; Geschworenengericht; Laienrichter; Geschworener ~; Schöffe ~
Lüge vor Gericht unter Eid ~ Lying in court under oath == Meineid ~ Perjury; Falschaussage ~; ~ False testimony
Regelt schriftlich, wer nach dem Tod was bekommt ~ Your last wishes on paper == Testament ~ Will; ~ Last will; Letzter Wille
Darum darf man einen Angreifer schlagen, ohne Strafe ~ Lets you hit an attacker without being punished == Notwehr ~ Self-defence; ~ Self defence; ~ Self-defense; Selbstverteidigung; Nothilfe
Die Tat ist zu lange her, um bestraft zu werden ~ Too long ago to be punished == Verjährung ~ Statute of limitations; Verjährt ~; ~ Limitation; ~ Time-barred; ~ Limitation period
Regelt nach der Scheidung, bei wem das Kind lebt ~ Who a child lives with after a divorce == Sorgerecht ~ Custody; Obsorge ~; ~ Child custody; Obhut
Schützt Lieder, Bücher und Fotos vor dem Kopieren ~ Protects songs, books and photos from copying == Urheberrecht ~ Copyright; ~ Copyright law
Strafe wird nur bei neuem Vergehen vollstreckt ~ You go to prison only if you offend again == Bewährung ~ Probation; Bewährungsstrafe ~; ~ Suspended sentence; Bedingte Strafe ~; ~ Parole; Bedingt

T m-trademark-look | Woran man sie erkennt: Wer ist gemeint? | Known by their look: who is it?
Ein einzelner weißer Glitzerhandschuh ~ A single sparkly white glove == Michael Jackson; Jackson
Melone, Stock und kleiner Schnurrbart ~ Bowler hat, cane and small moustache == Charlie Chaplin; Chaplin; Charles Chaplin; Der Tramp ~; ~ The Tramp
Zusammengewachsene Brauen und Blumen im Haar ~ Joined eyebrows and flowers in the hair == Frida Kahlo; Kahlo; Frida
Schwarzer Rollkragenpulli und Jeans auf der Bühne ~ Black turtleneck and jeans on stage == Steve Jobs; Jobs; Steve Wozniak; Wozniak
Weißer Zopf, Sonnenbrille, fingerlose Handschuhe ~ White ponytail, sunglasses, fingerless gloves == Karl Lagerfeld; Lagerfeld
Nach oben gezwirbelter Schnurrbart ~ Moustache twirled up to the sky == Salvador Dalí; Dalí; Dali
Wirre weiße Haare und herausgestreckte Zunge ~ Wild white hair and tongue sticking out == Albert Einstein; Einstein
Trat 2010 in einem Kleid aus rohem Fleisch auf ~ Wore a dress made of raw meat in 2010 == Lady Gaga; Gaga
Tanzte in den 1920ern im Bananenrock ~ Danced in a banana skirt in the 1920s == Josephine Baker; Baker
Weißes Kleid, das über einem U-Bahn-Schacht hochweht ~ White dress blown up over a subway grate == Marilyn Monroe; Monroe
Runde Nickelbrille, Friedenszeichen, New York ~ Round glasses, peace sign, New York == John Lennon; Lennon

T m-royals | Königshäuser: Wer ist gemeint? | Royals: who is it?
„Königin der Herzen“, starb 1997 in Paris ~ “Queen of people’s hearts”, died in Paris in 1997 == Diana; Lady Di; Prinzessin Diana ~; ~ Princess Diana; Diana Spencer; Lady Diana
Hollywoodstar, wurde 1956 Fürstin von Monaco ~ Film star who became Princess of Monaco in 1956 == Grace Kelly; Gracia Patricia; Grace
Regierte ab 1952 mehr als 70 Jahre ~ Reigned for over 70 years from 1952 == Elisabeth II. ~ Elizabeth II; Queen Elizabeth; Die Queen ~; ~ The Queen; Queen; Elisabeth ~; ~ Elizabeth
US-Schauspielerin aus „Suits“, heiratete 2018 ~ Actress from “Suits”, married in 2018 == Meghan Markle; Meghan; Megan
Argentinierin, seit 2013 Königin der Niederlande ~ Argentine-born queen of the Netherlands == Máxima; Maxima; Königin Máxima ~; ~ Queen Máxima
Schrieb das Buch „Reserve“ („Spare“) ~ Wrote the memoir “Spare” == Harry; Prinz Harry ~; ~ Prince Harry
Wartete 73 Jahre auf seine Krone ~ Waited 73 years for his crown == Charles III. ~ Charles III; Charles; Prinz Charles ~; ~ King Charles; ~ Prince Charles; König Charles
Journalistin, seit 2014 Königin von Spanien ~ TV journalist, queen of Spain since 2014 == Letizia; Letizia Ortiz; Königin Letizia ~; ~ Queen Letizia
Ihre Schwester Pippa trug 2011 die Schleppe ~ Her sister Pippa carried her train in 2011 == Kate Middleton; Kate; Catherine; Prinzessin Kate ~; ~ Princess of Wales; Catherine Middleton
Kaiser Äthiopiens, von Rastafari verehrt ~ Emperor of Ethiopia, revered by Rastafarians == Haile Selassie; Ras Tafari
Trat 2024 nach 52 Jahren als Königin von Dänemark ab ~ Abdicated as queen of Denmark in 2024 == Margrethe II. ~ Margrethe II; Margrethe; Margarethe ~; ~ Margaret

T m-explorers-2 | Abenteurer und Entdecker: Wer ist gemeint? | Adventurers and explorers: who is it?
Erreichte den Südpol 1912 als Zweiter und starb ~ Reached the South Pole second, in 1912, and died == Robert Falcon Scott; Scott; Robert Scott
Rettete seine ganze Crew, als die „Endurance“ sank ~ Saved his whole crew when the “Endurance” sank == Ernest Shackleton; Shackleton
Kapitän, 1779 auf Hawaii erschlagen ~ Captain killed in Hawaii in 1779 == James Cook; Cook; Captain Cook
Bestieg als Erster alle 14 Achttausender ~ First to climb all 14 eight-thousanders == Reinhold Messner; Messner
Stand 1953 mit Hillary auf dem Everest ~ Stood on Everest with Hillary in 1953 == Tenzing Norgay; Tenzing; Norgay; Sherpa Tenzing
Überquerte den Pazifik mit dem Floß „Kon-Tiki“ ~ Crossed the Pacific on the raft “Kon-Tiki” == Thor Heyerdahl; Heyerdahl
Zwei Kontinente heißen nach seinem Vornamen ~ Two continents bear his first name == Amerigo Vespucci; Vespucci
Wikinger, erreichte Amerika um das Jahr 1000 ~ Viking who reached America around the year 1000 == Leif Eriksson; Leif Erikson; Eriksson; Leif Ericson
„… I presume?“, Missionar in Afrika ~ “Dr …, I presume?”, missionary in Africa == David Livingstone; Livingstone
Tauchte 1960 mit Don Walsh in den Marianengraben ~ Dived into the Mariana Trench in 1960 == Jacques Piccard; Piccard
Umrundete 1999 als Erster die Erde im Ballon ~ First to circle the Earth non-stop in a balloon, 1999 == Bertrand Piccard; Piccard; Brian Jones

T m-criminals | Verbrechen: Wer ist gemeint? | Crime: who is it?
Gangster aus Chicago, verurteilt wegen Steuern ~ Chicago gangster jailed for tax evasion == Al Capone; Capone
Kokainkönig von Medellín ~ Cocaine king of Medellín == Pablo Escobar; Escobar
Unbekannter Frauenmörder, London 1888 ~ Unidentified killer, London 1888 == Jack the Ripper; Jack
Raubte Banken mit ihrem Freund Clyde ~ Robbed banks with her boyfriend Clyde == Bonnie Parker; Bonnie
Tänzerin, 1917 als Spionin erschossen ~ Dancer, shot as a spy in 1917 == Mata Hari; Margaretha Zelle
Erschoss John F. Kennedy (laut Untersuchung) ~ Shot John F. Kennedy (according to the inquiry) == Lee Harvey Oswald; Oswald
Sektenführer in Kalifornien, „Helter Skelter“ ~ Californian cult leader, “Helter Skelter” == Charles Manson; Manson
Baute das größte Schneeballsystem der Wall Street ~ Ran Wall Street’s biggest Ponzi scheme == Bernie Madoff; Bernard Madoff; Madoff
Mexikanischer Drogenboss, floh durch einen Tunnel ~ Mexican drug lord who escaped by tunnel == El Chapo; Joaquín Guzmán; Guzmán; Chapo; Chapo Guzmán
Betrüger aus „Catch Me If You Can“ ~ Con man from “Catch Me If You Can” == Frank Abagnale; Abagnale
Junger Revolverheld im Wilden Westen, starb mit 21 ~ Young Wild West gunman, died at 21 == Billy the Kid; William Bonney

T m-business-people | Wirtschaft: Wer ist gemeint? | Business: who is it?
Investor aus Omaha, isst gern bei McDonald’s ~ Investor from Omaha who loves McDonald’s == Warren Buffett; Buffett
Machte das kleine Schwarze berühmt ~ Made the little black dress famous == Coco Chanel; Chanel; Gabrielle Chanel
Brachte das Fließband in die Autofabrik ~ Brought the moving assembly line to cars == Henry Ford; Ford
Wurde mit Standard Oil zum reichsten Mann der Welt ~ Became the world’s richest man with Standard Oil == John D. Rockefeller; Rockefeller
Österreicher, machte einen Energydrink weltberühmt ~ Austrian who made an energy drink world-famous == Dietrich Mateschitz; Mateschitz
Franzose hinter Louis Vuitton, Dior und Moët ~ Frenchman behind Louis Vuitton, Dior and Moët == Bernard Arnault; Arnault
Talkshow-Königin, wurde Milliardärin ~ Talk show queen who became a billionaire == Oprah Winfrey; Oprah
Chef von OpenAI, kurz gefeuert und zurückgeholt ~ OpenAI boss, briefly fired and rehired == Sam Altman; Altman
Fing mit Büchern an, besitzt heute die „Washington Post“ ~ Started with books, now owns the “Washington Post” == Jeff Bezos; Bezos
Mit Microsoft reich geworden, spendet Milliarden ~ Got rich with Microsoft, gives away billions == Bill Gates; Gates; Paul Allen; Allen
Schwedischer Möbelgründer, galt als sehr sparsam ~ Thrifty Swedish founder of a furniture giant == Ingvar Kamprad; Kamprad

T m-initials | Wer steckt hinter der Abkürzung? | Who is behind the initials?
JFK == John F. Kennedy; Kennedy
MLK == Martin Luther King; Martin Luther King Jr.; King
J.Lo == Jennifer Lopez
CR7 == Cristiano Ronaldo
FDR == Franklin D. Roosevelt
AOC == Alexandria Ocasio-Cortez; Ocasio-Cortez
MJ (Basketball) ~ MJ (basketball) == Michael Jordan
SJP == Sarah Jessica Parker
MbS == Mohammed bin Salman; Bin Salman; Mohammed bin Salman Al Saud
J.R.R. (Fantasy) ~ J.R.R. (fantasy) == J. R. R. Tolkien; Tolkien; JRR Tolkien; John Ronald Reuel Tolkien
B.B. (Saint-Tropez) == Brigitte Bardot; Bardot

T m-couples | Mit wem ist oder war die Person verheiratet? | Who is or was this person married to?
Michelle Robinson == Barack Obama; Obama
Victoria Adams (Posh Spice) == David Beckham; Beckham
Yoko Ono == John Lennon; Lennon
Beyoncé == Jay-Z; Jay Z
Blake Lively == Ryan Reynolds
Priscilla Beaulieu == Elvis Presley; Elvis; Presley
Penélope Cruz == Javier Bardem; Bardem
Amal Alamuddin == George Clooney; Clooney
Jackie Bouvier == John F. Kennedy; Kennedy; JFK; Aristoteles Onassis ~; ~ Aristotle Onassis; Onassis
Melania Knauss == Donald Trump; Trump
Frida Kahlo == Diego Rivera; Rivera

T m-famous-parent | Wie heißt der berühmte Vater bzw. die berühmte Mutter? | Who is the famous father or mother?
Liza Minnelli == Judy Garland; Vincente Minnelli
Angelina Jolie == Jon Voight; Voight
Norah Jones == Ravi Shankar; Shankar
Liv Tyler == Steven Tyler
Kate Hudson == Goldie Hawn; Kurt Russell
Dakota Johnson == Melanie Griffith; Don Johnson
Isabella Rossellini == Ingrid Bergman; Roberto Rossellini
Zoë Kravitz == Lenny Kravitz; Lisa Bonet
Sofia Coppola == Francis Ford Coppola
Nastassja Kinski == Klaus Kinski
Carrie Fisher == Debbie Reynolds; Eddie Fisher

T m-actor-countries-1 | Aus welchem Land kommt der Filmstar? | Which country is the film star from?
Penélope Cruz == Spanien ~ Spain; Königreich Spanien ~; España
Arnold Schwarzenegger == Österreich ~ Austria; Republik Österreich ~
Jackie Chan == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC; Hongkong ~; ~ Hong Kong
Mads Mikkelsen == Dänemark ~ Denmark; Danmark
Charlize Theron == Südafrika ~ South Africa; Republik Südafrika ~; RSA; Süd-Afrika; Eswatini; Swasiland; Swaziland
Nicole Kidman == Australien ~ Australia
Salma Hayek == Mexiko ~ Mexico; México
Ryan Gosling == Kanada ~ Canada; Québec ~; ~ Quebec
Diane Kruger == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Marion Cotillard == Frankreich ~ France; Französische Republik ~
Daniel Craig == England; Großbritannien ~; ~ Great Britain; Vereinigtes Königreich ~; ~ United Kingdom; ~ UK; GB; ~ Britain

T m-actor-countries-2 | Aus welchem Land kommt der Filmstar? | Which country is the film star from?
Colin Farrell == Irland ~ Ireland; Republik Irland ~; ~ Republic of Ireland; Éire
Gal Gadot == Israel; Palästina; Palestine
Jean-Claude Van Damme == Belgien ~ Belgium; Belgique; België
Alicia Vikander == Schweden ~ Sweden; Sverige
Pedro Pascal == Chile
Ana de Armas == Kuba ~ Cuba
Sofía Vergara == Kolumbien ~ Colombia; Columbia
Sophia Loren == Italien ~ Italy; Italia
Shah Rukh Khan == Indien ~ India; Republik Indien ~; Bharat
Mila Kunis == Ukraine; Weißrussland
Sean Connery == Schottland ~ Scotland; Vereinigtes Königreich; UK; Großbritannien; ~ United Kingdom; ~ Great Britain

T m-designers | Aus welchem Land stammt die Modedesignerin bzw. der Modedesigner? | Which country is the fashion designer from?
Coco Chanel == Frankreich ~ France; Französische Republik ~
Giorgio Armani == Italien ~ Italy; Italia
Karl Lagerfeld == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Ralph Lauren == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Vivienne Westwood == England; Großbritannien ~; ~ Great Britain; Vereinigtes Königreich ~; ~ United Kingdom; ~ UK; GB; ~ Britain
Cristóbal Balenciaga == Spanien ~ Spain; Königreich Spanien ~; España
Helmut Lang == Österreich ~ Austria; Republik Österreich ~
Kenzo Takada == Japan; Nippon
Dries Van Noten == Belgien ~ Belgium; Belgique; België
Carolina Herrera == Venezuela
Elie Saab == Libanon ~ Lebanon

T m-austrian-stars | Österreichische Promis: Wer ist gemeint? | Austrian celebrities: who is it?
Zwei Oscars mit Tarantino-Filmen ~ Two Oscars for Tarantino films == Christoph Waltz; Waltz
„Herminator“ auf Skiern ~ The “Herminator” on skis == Hermann Maier; Maier
Spielte die Sisi, starb 1982 in Paris ~ Played Sisi, died in Paris in 1982 == Romy Schneider; Schneider
Fußballer bei Bayern und Real Madrid ~ Footballer at Bayern and Real Madrid == David Alaba; Alaba
„Ein Stern, der deinen Namen trägt“ ~ Singer of “Hey Baby” with a white woolly hat == DJ Ötzi; Gerry Friedle
Literaturnobelpreis 2004, „Die Klavierspielerin“ ~ Nobel Prize for Literature 2004, “The Piano Teacher” == Elfriede Jelinek; Jelinek
Nobelpreis 2019, „Publikumsbeschimpfung“ ~ Nobel Prize 2019, “Offending the Audience” == Peter Handke; Handke
Starkoch in Hollywood, kocht zur Oscar-Nacht ~ Celebrity chef who cooks for the Oscars == Wolfgang Puck; Puck
Tennisspieler, Paris-Sieger 1995 ~ Tennis player who won Paris in 1995 == Thomas Muster; Muster
Tennisspieler, US-Open-Sieger 2020 ~ Tennis player who won the US Open in 2020 == Dominic Thiem; Thiem
Regisseur von „Das weiße Band“ und „Liebe“ ~ Director of “The White Ribbon” and “Amour” == Michael Haneke; Haneke

T m-german-stars | Deutsche Promis: Wer ist gemeint? | German celebrities: who is it?
Erfand „Wetten, dass ..?“ und moderierte es zuerst ~ Invented “Wetten, dass ..?” and hosted it first == Frank Elstner; Elstner
Hut, Sonnenbrille, „Sonderzug nach Pankow“ ~ Hat, dark glasses, “Sonderzug nach Pankow” == Udo Lindenberg; Lindenberg
„Ladykracher“ und „LOL“, Komikerin mit vielen Rollen ~ Comedian of “Ladykracher” == Anke Engelke; Engelke
„99 Luftballons“ ~ Sang “99 Luftballons” == Nena
Gewann 2010 den Song Contest mit „Satellite“ ~ Won Eurovision 2010 with “Satellite” == Lena Meyer-Landrut; Lena
Drehte „Der Schuh des Manitu“ ~ Made the film “Der Schuh des Manitu” == Michael Herbig; Bully Herbig; Bully
„Keinohrhasen“, dreht und spielt meist selbst ~ Directed and starred in “Keinohrhasen” == Til Schweiger; Schweiger
„Atemlos durch die Nacht“ ~ Sang “Atemlos durch die Nacht” == Helene Fischer; Fischer
Humorist mit Knollennasen, Möpsen und Jodeldiplom ~ Humorist with bulbous-nosed cartoons and pugs == Loriot; Vicco von Bülow
Ottifanten und ostfriesischer Humor ~ Frisian comedian who draws “Ottifanten” == Otto Waalkes; Otto
Füllte das Olympiastadion mit Witzen über „meine Freundin“ ~ Filled a stadium with jokes about his girlfriend == Mario Barth; Barth

F m-stage-names | Ist es ein Künstlername (nicht der Geburtsname)? | Is it a stage name (not the birth name)?
Lady Gaga == + ## Stefani Germanotta
Elton John == + ## Reginald Dwight
Freddie Mercury == + ## Farrokh Bulsara
Stevie Wonder == + ## Stevland Hardaway Judkins
Nicolas Cage == + ## Nicolas Coppola
Katy Perry == + ## Katheryn Hudson
Meryl Streep == + ## Mary Louise Streep
Britney Spears == -
Whitney Houston == -
Bruce Springsteen == -
Leonardo DiCaprio == -

F m-peace-nobel | Hat die Person den Friedensnobelpreis erhalten? | Did the person win the Nobel Peace Prize?
Barack Obama == + ## 2009
Nelson Mandela == + ## 1993
Mutter Teresa ~ Mother Teresa == + ## 1979
Martin Luther King == + ## 1964
Malala Yousafzai == + ## 2014
Willy Brandt == + ## 1971
Henry Kissinger == + ## 1973
Mahatma Gandhi == - ## fünfmal nominiert ~ nominated five times
Greta Thunberg == -
Winston Churchill == - ## Literaturnobelpreis ~ Nobel Prize in Literature
Angela Merkel == -

F m-over-ninety | Wurde die Person über 90 Jahre alt? | Did the person live to be over 90?
Nelson Mandela == + ## 95
Pablo Picasso == + ## 91
Astrid Lindgren == + ## 94
Kirk Douglas == + ## 103
Betty White == + ## 99
Jimmy Carter == + ## 100
Michail Gorbatschow ~ Mikhail Gorbachev == + ## 91
Charlie Chaplin == - ## 88
Albert Einstein == - ## 76
Mutter Teresa ~ Mother Teresa == - ## 87
Agatha Christie == - ## 85

F m-knighted | Wurde die Person in Großbritannien zum „Sir“ bzw. zur „Dame“ ernannt? | Has the person been made a Sir or a Dame?
Elton John == +
Paul McCartney == +
Mick Jagger == +
Judi Dench == +
Anthony Hopkins == +
Ian McKellen == +
Lewis Hamilton == +
David Bowie == - ## lehnte 2003 ab ~ turned it down in 2003
Keith Richards == -
Hugh Grant == -
John Lennon == - ## MBE, zurückgegeben ~ MBE, returned

R m-death-years | Ordne nach Todesjahr. | Order by year of death. | 1 = am frühesten | 1 = earliest
Marilyn Monroe # 1962
John F. Kennedy # 1963
Elvis Presley # 1977
John Lennon # 1980
Freddie Mercury # 1991
Kurt Cobain # 1994
Prinzessin Diana ~ Princess Diana # 1997
Michael Jackson # 2009
Steve Jobs # 2011
Nelson Mandela # 2013
David Bowie # 2016

R m-young-stars | Ordne nach dem Alter, in dem die Person starb. | Order by age at death. | 1 = am jüngsten | 1 = youngest
Anne Frank # 15
James Dean # 24
Amy Winehouse # 27
Wolfgang Amadeus Mozart # 35
Bob Marley # 36
Elvis Presley # 42
John F. Kennedy # 46
Michael Jackson # 50
Steve Jobs # 56
Walt Disney # 65
Albert Einstein # 76

R m-us-stars-born | Ordne nach Geburtsjahr. | Order by year of birth. | 1 = am frühesten | 1 = earliest
Charlie Chaplin # 1889
Audrey Hepburn # 1929
Clint Eastwood # 1930
Robert De Niro # 1943
Arnold Schwarzenegger # 1947
Tom Hanks # 1956
Brad Pitt # 1963
Leonardo DiCaprio # 1974
Scarlett Johansson # 1984
Emma Watson # 1990
Timothée Chalamet # 1995

N m-age-at-death | Wie alt wurde die Person? | How old was the person when they died?
Marilyn Monroe == 36
James Dean == 24
Kurt Cobain == 27
Wolfgang Amadeus Mozart == 35
Elvis Presley == 42
Prinzessin Diana ~ Princess Diana == 36
Elisabeth II. ~ Elizabeth II == 96
Michael Jackson == 50
John F. Kennedy == 46
Alexander der Große ~ Alexander the Great == 32
Freddie Mercury == 45

T m-philosophers | Philosophie und Ideen: Wer ist gemeint? | Philosophy and ideas: who is it?
Erzählte das Höhlengleichnis ~ Told the allegory of the cave == Platon ~ Plato
Musste den Schierlingsbecher trinken ~ Had to drink the cup of hemlock == Sokrates ~ Socrates
„Gott ist tot“ ~ “God is dead” == Friedrich Nietzsche; Nietzsche
Lehrer von Alexander dem Großen ~ Teacher of Alexander the Great == Aristoteles ~ Aristotle
Lebte angeblich in einer Tonne ~ Said to have lived in a barrel == Diogenes
Kategorischer Imperativ, nie weit weg von Königsberg ~ Categorical imperative, never far from Königsberg == Immanuel Kant; Kant
„Das Kapital“ ~ “Capital” == Karl Marx; Marx
„Das andere Geschlecht“, Partnerin von Sartre ~ “The Second Sex”, partner of Sartre == Simone de Beauvoir; Beauvoir; de Beauvoir
„Banalität des Bösen“ im Eichmann-Prozess ~ “Banality of evil” at the Eichmann trial == Hannah Arendt; Arendt
Chinesischer Weiser, „Meister Kong“ ~ Chinese sage, “Master Kong” == Konfuzius ~ Confucius
„Der Zweck heiligt die Mittel“, schrieb „Der Fürst“ ~ Wrote “The Prince” about ruthless power == Niccolò Machiavelli; Machiavelli

T m-activists | Einsatz für andere: Wer ist gemeint? | Standing up for others: who is it?
„I have a dream“, 1963 in Washington ~ “I have a dream”, Washington, 1963 == Martin Luther King; Martin Luther King Jr.; MLK; King
Ging 1930 aus Protest zum Meer, um Salz zu holen ~ Marched to the sea for salt in protest in 1930 == Mahatma Gandhi; Gandhi; Mohandas Gandhi
27 Jahre in Haft, dann Präsident Südafrikas ~ 27 years in prison, then president of South Africa == Nelson Mandela; Mandela; Madiba
Pflegte Sterbende in Kalkutta ~ Cared for the dying in Kolkata == Mutter Teresa ~ Mother Teresa; Teresa
Schulstreik freitags für das Klima ~ School strike on Fridays for the climate == Greta Thunberg; Thunberg; Greta
Kämpfte in Pakistan für Bildung, überlebte ein Attentat ~ Pakistani campaigner for girls’ education, shot at 15 == Malala Yousafzai; Malala; Yousafzai
Geistliches Oberhaupt der Tibeter im Exil ~ Spiritual leader of the Tibetans in exile == Dalai Lama; Tenzin Gyatso
Druckte Flugblätter gegen Hitler, „Weiße Rose“ ~ Printed leaflets against Hitler, “White Rose” == Sophie Scholl; Scholl; Hans Scholl
Taubblind, wurde Schriftstellerin ~ Deafblind, became a writer == Helen Keller; Keller
Gründete die Pfadfinder ~ Founded the Scouts == Robert Baden-Powell; Baden-Powell
Verriet die Überwachung durch die NSA und floh nach Moskau ~ Revealed NSA surveillance and fled to Moscow == Edward Snowden; Snowden

T m-known-for | Musik, Sport, Film oder Bücher: Wofür ist die Person berühmt? | Music, sport, film or books: what is the person famous for?
Rihanna == Musik ~ Music; Singen ~; ~ Singing; Songs; Popmusik ~; ~ Pop music; Pop; Lieder ~; Gesang ~
Roger Federer == Sport; ~ Sports; Tennis; Tennisspielen ~; ~ Playing tennis
Stephen King == Bücher ~ Books; Literatur ~; ~ Literature; Schreiben ~; ~ Writing; Romane ~; ~ Novels; Horror; Horrorromane ~; ~ Horror novels; Horrorbücher ~; ~ Horror books
Meryl Streep == Film; Filme ~; ~ Films; Kino ~; ~ Movies; Schauspiel ~; ~ Acting; Schauspielerei ~; Hollywood
Lionel Messi == Sport; ~ Sports; Fußball ~; ~ Football; ~ Soccer
Ed Sheeran == Musik ~ Music; Singen ~; ~ Singing; Songs; Popmusik ~; ~ Pop music; Pop; Lieder ~; Gesang ~
Leonardo DiCaprio == Film; Filme ~; ~ Films; Kino ~; ~ Movies; Schauspiel ~; ~ Acting; Schauspielerei ~; Hollywood
J. K. Rowling == Bücher ~ Books; Literatur ~; ~ Literature; Schreiben ~; ~ Writing; Romane ~; ~ Novels; Harry Potter
Serena Williams == Sport; ~ Sports; Tennis; Tennisspielen ~; ~ Playing tennis
Agatha Christie == Bücher ~ Books; Literatur ~; ~ Literature; Schreiben ~; ~ Writing; Romane ~; ~ Novels; Krimis ~; ~ Crime novels; Kriminalromane ~; ~ Detective stories
Freddie Mercury == Musik ~ Music; Singen ~; ~ Singing; Songs; Popmusik ~; ~ Pop music; Pop; Lieder ~; Gesang ~; Queen; Rock; Rockmusik ~; ~ Rock music

T m-first-names-1 | Welchen Vornamen haben alle drei? | Which first name do all three share?
Jackson, Jordan, Schumacher == Michael
Bowie, Beckham, Attenborough == David
Hanks, Cruise, Holland == Tom
Watson, Stone, Thompson == Emma
Clooney, Washington, Orwell == George
Winslet, Middleton, Moss == Kate
Hawking, King, Curry == Stephen; Steven; Steve
Monroe, Manson, vos Savant == Marilyn
Merkel, Davis, Lansbury == Angela
Pitt, Paisley, Garrett == Brad
Gates, Clinton, Murray == Bill

T m-first-names-2 | Welchen Vornamen haben alle drei? | Which first name do all three share?
Grant, Laurie, Jackman == Hugh
Presley, Costello, Stojko == Elvis
Aniston, Lopez, Lawrence == Jennifer; Jenny
Klum, Montag, Weng == Heidi
Cabello, Parker Bowles, Läckberg == Camilla; Camila
Hendrix, Carter, Fallon == Jimmy; Jimi
Armstrong, Diamond, Young == Neil
Marx, Lagerfeld, Benz == Karl; Carl
Darwin, Dickens, Chaplin == Charles; Charlie
Ford, Matisse, Kissinger == Henry; Henri
Sinatra, Zappa, Lampard == Frank

T m-three-words-person | Drei Stichwörter, eine Person: Wer? | Three clues, one person: who?
Apfel, Schwerkraft, Perücke ~ Apple, gravity, wig == Isaac Newton; Newton
Armbrust, Apfel, Schweiz ~ Crossbow, apple, Switzerland == Wilhelm Tell ~ William Tell; Tell ~
Taubheit, Klavier, Neunte Sinfonie ~ Deafness, piano, Ninth Symphony == Ludwig van Beethoven; Beethoven
Scheiterhaufen, Rüstung, Orléans ~ Stake, armour, Orléans == Jeanne d’Arc ~ Joan of Arc; Johanna von Orléans; Jungfrau von Orléans; Johanna von Orleans
Ohr, Sonnenblumen, Arles ~ Ear, sunflowers, Arles == Vincent van Gogh; van Gogh
Kalkutta, Orden, Friedensnobelpreis ~ Calcutta, nun, Nobel Peace Prize == Mutter Teresa ~ Mother Teresa; ~ Teresa
Moonwalk, Neverland, Thriller == Michael Jackson; Jackson
Teslas, Raketen, X ~ Teslas, rockets, X == Elon Musk; Musk
Corgis, Handtasche, 70 Jahre Krone ~ Corgis, handbag, 70 years on the throne == Elisabeth II. ~ Elizabeth II; Königin Elisabeth ~; ~ Queen Elizabeth; ~ Queen Elizabeth II; Die Queen ~; ~ The Queen; Queen Elizabeth II.; Elisabeth die Zweite
27 Jahre Haft, Apartheid, Regenbogennation ~ 27 years in jail, apartheid, rainbow nation == Nelson Mandela; Mandela; Madiba
Hercule Poirot, Miss Marple, Gift ~ Hercule Poirot, Miss Marple, poison == Agatha Christie; Christie

T m-film-plot-1 | Welcher Film ist gemeint? | Which film is it?
Mann erlebt denselben Tag immer wieder ~ A man relives the same day over and over == Und täglich grüßt das Murmeltier ~ Groundhog Day; Murmeltier; Täglich grüßt das Murmeltier
Achtjähriger wird Weihnachten daheim vergessen ~ Eight-year-old left behind at Christmas == Kevin – Allein zu Haus ~ Home Alone; Kevin allein zu Haus; Kevin allein zu Hause; Kevin
Vor Amity Island ist Baden plötzlich lebensgefährlich ~ Swimming off Amity Island is suddenly deadly == Der weiße Hai ~ Jaws
Vier Jahre allein mit dem Volleyball „Wilson“ ~ Four years alone with a volleyball called Wilson == Cast Away; Verschollen; Castaway
Assistentin leidet unter Miranda Priestly ~ An assistant suffers under Miranda Priestly == Der Teufel trägt Prada ~ The Devil Wears Prada
Ein Mann ahnt nicht, dass sein ganzes Leben gefilmt wird ~ A man has no idea his whole life is being filmed == Die Truman Show ~ The Truman Show; Truman Show
Diebe dringen in Träume ein ~ Thieves break into people’s dreams == Inception
„Ich sehe tote Menschen“ ~ “I see dead people” == The Sixth Sense; Der sechste Sinn
Junge sitzt mit einem Tiger im Rettungsboot ~ A boy shares a lifeboat with a tiger == Life of Pi; Schiffbruch mit Tiger
Mann hat die Wahl: rote oder blaue Pille ~ A man must choose: red pill or blue pill == Matrix ~ The Matrix
Astronaut baut auf einem Planeten Kartoffeln an ~ A stranded astronaut grows potatoes == Der Marsianer ~ The Martian; Marsianer; Rettet Mark Watney

T m-film-plot-2 | Welcher Film ist gemeint? | Which film is it?
Im DeLorean ins Jahr 1955 ~ To 1955 in a DeLorean == Zurück in die Zukunft ~ Back to the Future
Arme Familie nistet sich bei einer reichen ein (Seoul) ~ A poor family moves in on a rich one (Seoul) == Parasite
Reicher Gelähmter und sein Pfleger Driss ~ A rich quadriplegic and his carer Driss == Ziemlich beste Freunde ~ The Intouchables; ~ Intouchables; ~ Untouchable
Junggesellenabschied, Tiger im Bad, Bräutigam weg ~ Stag party, a tiger in the bathroom, no groom == Hangover ~ The Hangover
Vater verkleidet sich als Kindermädchen ~ A father disguises himself as a nanny == Mrs. Doubtfire; Doubtfire; Das stachelige Kindermädchen
Bus darf nicht langsamer als 80 km/h fahren ~ A bus must not drop below 50 mph == Speed
Brettspiel lässt den Dschungel ins Haus ~ A board game unleashes the jungle == Jumanji
Eine Ballerina verliert vor der Premiere den Verstand ~ A ballerina loses her mind before opening night == Black Swan
Stotternder Monarch findet einen Sprachlehrer ~ A stammering monarch gets help from an Australian == The King’s Speech
Der kranken Mutter wird die DDR vorgespielt ~ A son hides the end of East Germany from his mother == Good Bye, Lenin!; Goodbye Lenin
„Mein Baby gehört zu mir“, Tanzfilm von 1987 ~ “Nobody puts Baby in a corner”, 1987 == Dirty Dancing

T m-film-classics | Filmklassiker: Welcher Film ist gemeint? | Classic films: which one is it?
Mord unter der Dusche im Motel ~ Murder in a motel shower == Psycho
„Schau mir in die Augen, Kleines“ ~ “Here’s looking at you, kid” == Casablanca
Zwei Musiker fliehen als Frauen verkleidet ~ Two musicians flee dressed as women == Manche mögen’s heiß ~ Some Like It Hot
Scarlett O’Hara im Bürgerkrieg ~ Scarlett O’Hara in the Civil War == Vom Winde verweht ~ Gone with the Wind
Zweiter Weltkrieg unter Wasser, von W. Petersen ~ War under water, by Wolfgang Petersen == Das Boot; ~ The Boat
Elf sind für „schuldig“, einer hat Zweifel ~ A jury argues over a murder charge == Die zwölf Geschworenen ~ 12 Angry Men; 12 Geschworene; ~ Twelve Angry Men
Bordcomputer HAL 9000 dreht durch ~ Ship’s computer HAL 9000 turns deadly == 2001: Odyssee im Weltraum ~ 2001: A Space Odyssey; 2001; Odyssee im Weltraum ~; ~ Space Odyssey
Boxer aus Philadelphia rennt die Treppen hoch ~ Philadelphia boxer runs up the steps == Rocky
Mafiafamilie Corleone ~ The Corleone mafia family == Der Pate ~ The Godfather; ~ Godfather; Pate
Riesenaffe am Empire State Building ~ Giant ape on the Empire State Building == King Kong; Kong; King Kong und die weiße Frau
Dorothy, Toto und die gelbe Ziegelsteinstraße ~ Dorothy, Toto and the yellow brick road == Der Zauberer von Oz ~ The Wizard of Oz; Zauberer von Oz; ~ Wizard of Oz; Das zauberhafte Land

T m-series-plot-1 | Welche Serie ist gemeint? | Which series is it?
Chemielehrer kocht Crystal Meth ~ A chemistry teacher cooks crystal meth == Breaking Bad
456 Verschuldete in grünen Trainingsanzügen (Südkorea) ~ 456 people in debt, all in green tracksuits (Korea) == Squid Game
Bankräuber mit Dalí-Masken in Madrid ~ Robbers in Dalí masks in Madrid == Haus des Geldes ~ Money Heist; La casa de papel
Flugzeugabsturz auf einer rätselhaften Insel ~ Plane crash on a mysterious island == Lost
Werbeagentur in New York, 1960er-Jahre ~ New York advertising agency in the 1960s == Mad Men
Mürrischer Arzt mit Gehstock löst Krankheitsrätsel ~ Grumpy doctor with a cane solves medical puzzles == Dr. House ~ House; ~ Dr House; ~ House MD
Vier Freundinnen, New York, Schuhe und Männer ~ Four friends, New York, shoes and men == Sex and the City
Kinder in Hawkins jagen ein Monster ~ Kids in Hawkins fight a monster from another world == Stranger Things
Gangsterbrüder in Birmingham, 1919 ~ Gangster brothers in Birmingham, 1919 == Peaky Blinders
Forensiker ist nachts Serienmörder ~ A forensic analyst is a serial killer by night == Dexter
Das Leben der Windsors ab 1947 ~ The life of the Windsors from 1947 == The Crown

T m-series-places | Zu welcher Serie gehört der Ort? | Which series does the place belong to?
Central Perk (Café) ~ Central Perk (coffee house) == Friends
MacLaren’s Pub == How I Met Your Mother; HIMYM
Winterfell == Game of Thrones; GoT
Wisteria Lane == Desperate Housewives
Bikini Bottom == SpongeBob Schwammkopf ~ SpongeBob SquarePants; SpongeBob
Krankenhaus Seattle Grace ~ Seattle Grace Hospital == Grey’s Anatomy
Papierfirma Dunder Mifflin ~ Dunder Mifflin paper company == The Office; Office
Baker Street 221b ~ 221B Baker Street == Sherlock; Sherlock Holmes
Bar „Bada Bing!“ in New Jersey ~ “Bada Bing!” club in New Jersey == Die Sopranos ~ The Sopranos; Sopranos
USS Enterprise == Star Trek; Raumschiff Enterprise
Kleinstadt Capeside ~ Town of Capeside == Dawson’s Creek

T m-animated-films | Welcher Zeichentrick- oder Animationsfilm ist gemeint? | Which animated film is it?
Ratte kocht in einem Pariser Restaurant ~ A rat cooks in a Paris restaurant == Ratatouille
Haus fliegt mit Tausenden Luftballons davon ~ A house floats off with thousands of balloons == Oben ~ Up
Freude, Kummer und Wut steuern ein Mädchen ~ Emotions live in a girl’s head == Alles steht Kopf ~ Inside Out
Grüner Oger holt eine Prinzessin, Esel redet zu viel ~ Green ogre, princess and a talkative donkey == Shrek
Vater durchquert das Meer, um seinen Sohn zu retten ~ A father crosses the sea to rescue his son == Findet Nemo ~ Finding Nemo; Nemo
Einsamer Müllroboter auf der Erde ~ A lonely rubbish robot on Earth == WALL·E; Wall E; Wall-E
Gelbe Helferlein mit Latzhosen und Brille ~ Yellow helpers in dungarees and goggles == Ich – Einfach unverbesserlich ~ Despicable Me; Minions; Einfach unverbesserlich; Die Minions ~; ~ The Minions
Säbelzahntiger, Mammut und Faultier ~ Sabre-toothed tiger, mammoth and sloth == Ice Age
Mexikanischer Junge landet im Totenreich ~ A Mexican boy ends up in the Land of the Dead == Coco; Coco – Lebendiger als das Leben
Zootiere stranden auf einer Insel ~ Zoo animals are stranded on an island == Madagascar
Familie mit Superkräften, Mutter ist dehnbar ~ Family with superpowers, stretchy mum == Die Unglaublichen ~ The Incredibles; ~ Incredibles; Die Unglaublichen – The Incredibles

T m-movie-quotes | Aus welchem Film stammt der Satz? | Which film is the line from?
„Ich komme wieder.“ (Cyborg) ~ “I’ll be back.” (cyborg) == Terminator ~ The Terminator
„Ich bin der König der Welt!“ ~ “I’m the king of the world!” == Titanic
„Das Leben ist wie eine Schachtel Pralinen.“ ~ “Life was like a box of chocolates.” == Forrest Gump; Forest Gump
„Houston, wir haben ein Problem.“ ~ “Houston, we have a problem.” == Apollo 13
„Nach Hause telefonieren.“ ~ “Phone home.” == E.T.; E.T. – Der Außerirdische ~; ~ E.T. the Extra-Terrestrial; ET
„Du kommst nicht vorbei!“ (Gandalf) ~ “You shall not pass!” (Gandalf) == Der Herr der Ringe ~ The Lord of the Rings; Herr der Ringe ~; ~ Lord of the Rings; Die Gefährten ~; ~ The Fellowship of the Ring; LOTR
„Regel Nr. 1: Ihr verliert kein Wort darüber.“ ~ “The first rule: you do not talk about it.” == Fight Club
„Ich mache ihm ein Angebot, das er nicht ablehnen kann.“ ~ “I’m gonna make him an offer he can’t refuse.” == Der Pate ~ The Godfather; ~ Godfather; Pate
„Luke, ich bin dein Vater“ (so ähnlich) ~ “No, I am your father.” == Krieg der Sterne (Star Wars) ~ Star Wars; Krieg der Sterne; Das Imperium schlägt zurück ~; ~ The Empire Strikes Back
„Warum so ernst?“ (Joker) ~ “Why so serious?” (Joker) == The Dark Knight; Batman; Dark Knight
„Yippie-ya-yeah, Schweinebacke!“ ~ “Yippee-ki-yay …” (John McClane) == Stirb langsam ~ Die Hard

T m-film-roles | Wer spielte diese Rolle? | Who played this role?
Jack Dawson in „Titanic“ ~ Jack Dawson in “Titanic” == Leonardo DiCaprio
Katniss Everdeen == Jennifer Lawrence
Neo in „Matrix“ ~ Neo in “The Matrix” == Keanu Reeves; Reeves; Keanu
Mia Wallace in „Pulp Fiction“ ~ Mia Wallace in “Pulp Fiction” == Uma Thurman
Der Joker, 2008 ~ The Joker, 2008 == Heath Ledger; Ledger
Barbie, 2023 == Margot Robbie
Edward Cullen == Robert Pattinson
J. Robert Oppenheimer, 2023 == Cillian Murphy
Maria in „The Sound of Music“ ~ Maria in “The Sound of Music” == Julie Andrews
Hannibal Lecter, 1991 == Anthony Hopkins
Wednesday Addams, 2022 == Jenna Ortega

T m-actor-three-films | Welcher Star spielt in allen drei Filmen mit? | Which star is in all three films?
Top Gun, Mission: Impossible, Rain Man == Tom Cruise
Notting Hill, Pretty Woman, Erin Brockovich == Julia Roberts
Pulp Fiction, Grease, Face/Off == John Travolta
Taxi Driver, Casino, Heat == Robert De Niro; De Niro
Gladiator, Joker, Her == Joaquin Phoenix
Bohemian Rhapsody, Mr. Robot, James Bond (2021) == Rami Malek
Speed, Gravity, Miss Undercover ~ Speed, Gravity, Miss Congeniality == Sandra Bullock
Mamma Mia!, Die Eiserne Lady, Jenseits von Afrika ~ Mamma Mia!, The Iron Lady, Out of Africa == Meryl Streep
Men in Black, Ali, Independence Day == Will Smith
Inglourious Basterds, Django Unchained, Big Eyes == Christoph Waltz; Waltz
La La Land, Cruella, Poor Things == Emma Stone

T m-directors-clue | Regie: Wer ist gemeint? | Directors: who is it?
„Django Unchained“ und „Kill Bill“ ~ “Django Unchained” and “Kill Bill” == Quentin Tarantino; Tarantino
„Gladiator“, „Alien“ und „Blade Runner“ ~ “Gladiator”, “Alien” and “Blade Runner” == Ridley Scott; Scott
„Terminator“ und „Avatar“ ~ “The Terminator” and “Avatar” == James Cameron; Cameron
„Grand Budapest Hotel“, alles pastellfarben ~ “The Grand Budapest Hotel”, all in pastels == Wes Anderson; Anderson
„Der Stadtneurotiker“ und „Manhattan“ ~ “Annie Hall” and “Manhattan” == Woody Allen; Allen
Meister des Suspense, tritt selbst kurz auf ~ Master of suspense with tiny cameos == Alfred Hitchcock
„Shining“ und „Uhrwerk Orange“ ~ “The Shining” and “A Clockwork Orange” == Stanley Kubrick; Kubrick
„Edward mit den Scherenhänden“, mag es schaurig ~ “Edward Scissorhands” and other spooky tales == Tim Burton; Burton
Japaner hinter „Chihiros Reise ins Zauberland“ ~ Japanese animator of “Spirited Away” == Hayao Miyazaki; Miyazaki
„Volver“ und andere bunte Dramen aus Spanien ~ “Volver” and other colourful Spanish dramas == Pedro Almodóvar; Almodóvar; Almodovar
„Independence Day“ und andere Weltuntergänge, Schwabe ~ German behind “Independence Day” and other disasters == Roland Emmerich; Emmerich

T m-biopics | Um welche echte Person geht es in dem Film? | Which real person is the film about?
Bohemian Rhapsody == Freddie Mercury; Queen
Walk the Line == Johnny Cash; June Carter
Rocketman == Elton John
The Social Network == Mark Zuckerberg; Zuckerberg; Dustin Moskovitz; Eduardo Saverin
Die Entdeckung der Unendlichkeit ~ The Theory of Everything == Stephen Hawking; Hawking
The Imitation Game == Alan Turing
Die Eiserne Lady ~ The Iron Lady == Margaret Thatcher; Thatcher
Amadeus == Wolfgang Amadeus Mozart; Mozart; Antonio Salieri; Salieri
Blond (2022) ~ Blonde (2022) == Marilyn Monroe; Monroe; Norma Jeane Baker; Norma Jeane
Like a Complete Unknown (2024) ~ A Complete Unknown (2024) == Bob Dylan; Dylan
La vie en rose (Marion Cotillard) == Édith Piaf

T m-harry-potter-clue | Harry Potter: Wer oder was ist gemeint? | Harry Potter: who or what is it?
Harrys Schneeeule ~ Harry’s snowy owl == Hedwig
Spiegel, der die größte Sehnsucht zeigt ~ Mirror that shows your deepest desire == Nerhegeb ~ Mirror of Erised; Der Spiegel Nerhegeb ~; ~ Erised; Spiegel Nerhegeb ~; ~ The Mirror of Erised
Zauberer, dessen Namen man nicht nennen darf ~ Wizard whose name must not be spoken == Lord Voldemort; Voldemort; Du-weißt-schon-wer ~; ~ You-Know-Who; Der, dessen Name nicht genannt werden darf; He Who Must Not Be Named; Dunkler Lord; Dark Lord; Tom Riddle; Tom Riddell; Tom Vorlost Riddle
Hauself, der sich über eine Socke freut ~ House-elf who is delighted by a sock == Dobby
Harrys Pate, entkam aus dem Gefängnis ~ Harry’s godfather, an escaped prisoner == Sirius Black; Sirius; Black
Riesenhafter Wildhüter ~ Giant gamekeeper == Rubeus Hagrid; Hagrid
Professor für Zaubertränke, erst Feind, dann Held ~ Potions master, foe or hero? == Severus Snape; Snape
Wächter von Askaban ~ Guards of Azkaban == Dementoren ~ Dementors; ~ Dementor
Bankiers der Zaubererbank Gringotts ~ Bankers at Gringotts == Kobolde ~ Goblins; ~ Goblin
Kluge Freundin, Tochter von Zahnärzten ~ Clever friend, daughter of dentists == Hermine Granger ~ Hermione Granger; Hermine ~; ~ Hermione; Granger ~
Blonder Rivale aus reicher Familie ~ Blond rival from a rich family == Draco Malfoy; Malfoy; Draco

T m-film-crew | Wer macht das beim Film? | Who does this on a film?
Leitet den Dreh und die Schauspieler ~ Leads the shoot and guides the actors == Regisseur ~ Director; Regie; Regisseurin
Springt für den Star aus dem Fenster ~ Jumps out of the window for the star == Stuntman ~ Stunt performer; Stuntfrau ~; Stuntdouble ~; ~ Stunt double; Double; ~ Stuntwoman
Schreibt die Dialoge und die Handlung ~ Writes the plot and the dialogue == Drehbuchautor ~ Screenwriter; Autor ~; ~ Writer; Drehbuchautorin ~; ~ Scriptwriter; Drehbuch
Besorgt das Geld und die Leute ~ Gets the money and the people together == Produzent ~ Producer; Produzentin
Setzt aus stundenlangem Material den Film zusammen ~ Turns hours of footage into one film == Cutter ~ Editor; Cutterin ~; ~ Film editor; Schnitt; Schnittmeister; Filmeditor ~; Filmeditorin ~
Läuft im Hintergrund durchs Bild ~ Walks past in the background == Statist ~ Extra; Komparse ~; ~ Background actor; Statistin; Komparsin
Leiht dem Star in der eigenen Sprache die Stimme ~ Lends the star a voice in another language == Synchronsprecher ~ Voice actor; Sprecher; Synchronsprecherin ~; ~ Dubbing artist; Synchronstimme ~; ~ Voice artist
Nimmt die Bilder auf ~ Films the pictures == Kameramann ~ Camera operator; Kamerafrau ~; ~ Cameraman; ~ Cinematographer; ~ Camerawoman; Kamera; Kameraführung ~; Bildgestalter ~
Vertont Schritte mit Schuhen und Hufe mit Kokosnüssen ~ Makes hooves with coconuts and steps with shoes == Geräuschemacher ~ Foley artist; ~ Foley; Foley Artist ~; ~ Sound effects artist; Tontechniker ~; ~ Sound engineer
Sucht aus, wer die Rolle bekommt (Fachwort) ~ The search for the right actors (one word) == Casting; Besetzung; Vorsprechen ~; ~ Audition; Casting-Direktor ~; ~ Casting director
Chef über alle Lampen und Scheinwerfer ~ Head of the lighting crew == Oberbeleuchter ~ Gaffer; Beleuchter ~; ~ Lighting technician

T m-film-animals | Aus welchem Film oder welcher Serie kennt man das Tier? | Which film or series is the animal from?
Hund Toto ~ Toto the dog == Der Zauberer von Oz ~ The Wizard of Oz; Zauberer von Oz; ~ Wizard of Oz
Ohnezahn (Drache) ~ Toothless == Drachenzähmen leicht gemacht ~ How to Train Your Dragon; Dragons; Drachenzähmen
Spinne Kankra ~ Shelob the spider == Der Herr der Ringe ~ The Lord of the Rings; Herr der Ringe ~; ~ Lord of the Rings; Die Rückkehr des Königs ~; ~ The Return of the King; LOTR
Glücksdrache Fuchur ~ Falkor the luckdragon == Die unendliche Geschichte ~ The NeverEnding Story; Unendliche Geschichte ~; ~ NeverEnding Story
Schimpanse Cheeta ~ Cheeta the chimpanzee == Tarzan
Bär Balu ~ Baloo the bear == Das Dschungelbuch ~ The Jungle Book; Dschungelbuch ~; ~ Jungle Book
Riesenwal Monstro ~ Monstro the whale == Pinocchio
Drei Drachen: Drogon, Rhaegal, Viserion ~ Three dragons: Drogon, Rhaegal, Viserion == Game of Thrones; GoT
Bernhardiner bei Familie Newton ~ St Bernard living with the Newtons == Ein Hund namens Beethoven ~ Beethoven
Kater Salem ~ Salem the cat == Sabrina ~ Sabrina the Teenage Witch; Sabrina – total verhext! ~; Sabrina total verhext
Affe Jack mit Piratenkapitän Barbossa ~ Jack the monkey, with Captain Barbossa == Fluch der Karibik ~ Pirates of the Caribbean

T m-film-cars | Von welcher Marke ist das Auto aus Film oder Fernsehen? | What make is the car from film or TV?
Herbie == Volkswagen; VW; VW-Konzern ~; ~ Volkswagen Group
Dienstwagen von James Bond in „Goldfinger“ ~ James Bond’s car in “Goldfinger” == Aston Martin
Roter Sportwagen von Magnum (Hawaii) ~ Magnum’s red sports car (Hawaii) == Ferrari
Kleinwagen in „The Italian Job“ ~ Small cars in “The Italian Job” == Mini; Mini Cooper; Austin
Auto von Mr. Bean (hellgrün) ~ Mr Bean’s car (lime green) == Mini; Mini Cooper; Austin; British Leyland
Zeitmaschine aus „Zurück in die Zukunft“ ~ Time machine from “Back to the Future” == DeLorean; DMC; De Lorean
Altes Cabrio von Inspektor Columbo ~ Lieutenant Columbo’s old convertible == Peugeot
Gelber „Bumblebee“ in „Transformers“ (2007) ~ Yellow Bumblebee in “Transformers” (2007) == Chevrolet; Camaro; Chevy; Chevrolet Camaro
Sprechendes Auto K.I.T.T. ~ K.I.T.T., the talking car == Pontiac; Pontiac Firebird
Kombi der „Ghostbusters“ ~ The “Ghostbusters” car == Cadillac
Bus von „Little Miss Sunshine“ ~ The van in “Little Miss Sunshine” == Volkswagen; VW; VW-Konzern ~; ~ Volkswagen Group

T m-film-country-setting | In welchem Land spielt der Film hauptsächlich? | Which country is the film mainly set in?
Slumdog Millionär ~ Slumdog Millionaire == Indien ~ India; Republik Indien ~; Bharat
Mamma Mia! == Griechenland ~ Greece; Hellenische Republik ~; Hellas
Der Pianist ~ The Pianist == Polen ~ Poland; Polska
City of God == Brasilien ~ Brazil; Brasil
Braveheart == Schottland ~ Scotland; Vereinigtes Königreich; UK; Großbritannien
Gorillas im Nebel ~ Gorillas in the Mist == Ruanda ~ Rwanda
Blood Diamond == Sierra Leone
Lost in Translation == Japan; Nippon
The Sound of Music == Österreich ~ Austria; Republik Österreich ~
Mulan == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Borat (Heimat der Titelfigur) ~ Borat (the hero’s homeland) == Kasachstan ~ Kazakhstan

T m-simpsons | Die Simpsons: Wer ist gemeint? | The Simpsons: who is it?
Vater, isst Donuts und arbeitet im Atomkraftwerk ~ Father who eats doughnuts and works at a nuclear plant == Homer Simpson; Homer
Mutter mit blauer Turmfrisur ~ Mother with a tower of blue hair == Marge Simpson; Marge
Sohn mit Skateboard ~ Son with a skateboard == Bart Simpson; Bart
Kluge Tochter mit Saxofon ~ Clever daughter with a saxophone == Lisa Simpson; Lisa
Baby mit Schnuller ~ Baby with a dummy == Maggie Simpson; Maggie
Frommer Nachbar mit Schnurrbart ~ Pious neighbour with a moustache == Ned Flanders; Ned; Flanders
Wirt der Kneipe ~ Barman at the tavern == Moe; Moe Szyslak
Fieser Chef mit Hakennase ~ Evil hook-nosed boss == Mr. Burns ~ Mr Burns; Burns; Montgomery Burns
Clown im Fernsehen ~ Clown on television == Krusty; Krusty der Clown ~; ~ Krusty the Clown
Barts bester Freund mit Brille ~ Bart’s best friend with glasses == Milhouse; Milhouse Van Houten
Ladenbesitzer im Kwik-E-Mart ~ Runs the Kwik-E-Mart == Apu; Apu Nahasapeemapetilon

T m-series-people-clue | Seriencharaktere: Wer ist gemeint? | TV characters: who is it?
Physikgenie aus „The Big Bang Theory“, klopft dreimal ~ “The Big Bang Theory” genius who knocks three times == Sheldon Cooper; Sheldon; Cooper
„How you doin’?“ in „Friends“ ~ “How you doin’?” in “Friends” == Joey Tribbiani; Joey
Mutter der Drachen ~ Mother of Dragons == Daenerys Targaryen; Daenerys; Khaleesi
Nennt sich „Heisenberg“ ~ Calls himself “Heisenberg” == Walter White
„Legen… es kommt gleich… där!“ in „How I Met Your Mother“ ~ “Legen… wait for it… dary!” in “How I Met Your Mother” == Barney Stinson; Barney; Stinson
Mädchen mit Superkräften, liebt Waffeln (Stranger Things) ~ Girl with powers who loves waffles (Stranger Things) == Eleven; Elf; Elfi; Elf / Eleven
Kolumnistin mit Manolo-Blahnik-Schuhen ~ Columnist in Manolo Blahnik shoes == Carrie Bradshaw; Carrie
Vulkanier mit spitzen Ohren ~ Vulcan with pointed ears == Spock; Mr. Spock
Tochter der Addams Family mit zwei Zöpfen ~ Addams daughter with two plaits == Wednesday Addams; Wednesday
Außerirdischer mit Appetit auf Katzen ~ Furry alien who wants to eat the cat == ALF; Gordon Shumway
Bastelt aus Kaugummi und Taschenmesser alles ~ Can build anything from gum and a penknife == MacGyver; McGyver; Angus MacGyver

T m-german-films | Deutschsprachige Filme und Serien: Was ist gemeint? | German-language films and series: which one is it?
Lehrer Zeki Müller und die Chaosklasse ~ Teacher Zeki Müller and the chaos class == Fack ju Göhte ~ Suck Me Shakespeer; Fack ju Goethe ~
Zwei Todkranke wollen ans Meer (Til Schweiger) ~ Two terminally ill men drive to the sea == Knockin’ on Heaven’s Door
Zeitreisen in Winden, von Netflix ~ Time travel in the town of Winden, on Netflix == Dark
Kaiserin mit Romy Schneider ~ Empress played by Romy Schneider == Sissi; Sisi
Tschechisches Märchen, jedes Weihnachten im Fernsehen ~ Czech fairy tale, on TV every Christmas == Drei Haselnüsse für Aschenbrödel ~ Three Wishes for Cinderella; Aschenbrödel ~; ~ Cinderella; Drei Nüsse für Aschenbrödel
Stasi-Mann belauscht ein Paar, Oscar 2007 ~ Stasi man listens in on a couple, Oscar 2007 == Das Leben der Anderen ~ The Lives of Others
Franka Potente hat 20 Minuten für 100.000 Mark ~ Franka Potente has 20 minutes to find 100,000 marks == !Lola rennt ~ Run Lola Run; Lola; ~ Lola Runs
Experiment eines Lehrers mit Diktatur ~ A teacher’s classroom experiment with dictatorship == Die Welle ~ The Wave; Welle
Schäferhund klaut in Wien Wurstsemmeln und löst Mordfälle ~ Dog steals sausage rolls in Vienna and solves murders == Kommissar Rex ~ Inspector Rex; Rex
Jeden Silvester: „Same procedure as every year“ ~ Every New Year’s Eve: “Same procedure as every year” == Dinner for One; Der 90. Geburtstag
Beuteltier, Kommunist und WG-Mitbewohner ~ A communist marsupial as a flatmate == Die Känguru-Chroniken ~ The Kangaroo Chronicles; Känguru-Chroniken; Känguru Chroniken

F m-oscar-actors | Hat die Person einen Oscar fürs Schauspielen gewonnen? | Has the person won an acting Oscar?
Leonardo DiCaprio == + ## The Revenant
Anthony Hopkins == +
Natalie Portman == + ## 2011
Penélope Cruz == + ## Vicky Cristina Barcelona
Nicolas Cage == + ## Leaving Las Vegas
Cillian Murphy == + ## Oppenheimer
Will Smith == + ## King Richard
Bradley Cooper == -
Johnny Depp == -
Scarlett Johansson == -
Hugh Grant == -

F m-best-picture | Gewann der Film den Oscar als bester Film? | Did it win the Oscar for Best Picture?
Titanic == +
Parasite == +
Forrest Gump == +
Gladiator == +
Oppenheimer == +
The King’s Speech == +
Avatar == - ## verlor gegen „Tödliches Kommando“ ~ lost to “The Hurt Locker”
Pulp Fiction == - ## verlor gegen „Forrest Gump“ ~ lost to “Forrest Gump”
La La Land == - ## wurde erst irrtümlich ausgerufen ~ announced by mistake
E.T. == -
Barbie == -

F m-film-facts | Kino: Stimmt das? | Cinema: is it true?
Darth Vader sagt nie „Luke, ich bin dein Vater“ ~ Darth Vader never says “Luke, I am your father” == + ## „Nein, ich bin dein Vater“ ~ “No, I am your father”
Das „Hollywood“-Schild war Werbung für Häuser ~ The Hollywood sign began as an advert for houses == + ## 1923: „Hollywoodland“ ~ 1923: “Hollywoodland”
Bollywood dreht mehr Filme als Hollywood ~ India makes more films than Hollywood == +
Der Oscar ist aus massivem Gold ~ The Oscar statuette is solid gold == - ## vergoldete Bronze ~ gold-plated bronze
„Der Zauberer von Oz“ war der erste Tonfilm ~ “The Wizard of Oz” was the first sound film == - ## „The Jazz Singer“, 1927 ~ “The Jazz Singer”, 1927
Das Blut in „Psycho“ war Schokoladensirup ~ The blood in “Psycho” was chocolate syrup == +
Ein Schauspieler gewann den Oscar nach seinem Tod ~ An actor won an Oscar after his death == + ## Heath Ledger, Peter Finch
„Titanic“ dauert länger als drei Stunden ~ “Titanic” runs longer than three hours == + ## 194 min
Kermit ist ein Krokodil ~ Kermit is a crocodile == - ## Frosch ~ frog
Für „Der weiße Hai“ trainierte man echte Haie ~ Real sharks were trained for “Jaws” == -
Walt Disney war die erste Stimme von Micky Maus ~ Walt Disney was the first voice of Mickey Mouse == +

F m-bond-actors | Spielte er in einem Kinofilm James Bond? | Did he play James Bond on the big screen?
Sean Connery == +
Roger Moore == +
Timothy Dalton == +
Pierce Brosnan == +
Daniel Craig == +
George Lazenby == +
Idris Elba == -
Hugh Jackman == -
Colin Firth == -
Christopher Lee == - ## Bösewicht Scaramanga ~ the villain Scaramanga
Jason Statham == -

R m-film-lengths | Ordne die Filme nach Laufzeit. | Order the films by running time. | 1 = kürzeste | 1 = shortest
Dumbo (1941) # 64 min
Der König der Löwen (1994) ~ The Lion King (1994) # 88 min
Shrek (2001) # 90 min
Casablanca # 102 min
Barbie (2023) # 114 min
Matrix ~ The Matrix # 136 min
Pulp Fiction # 154 min
Der Pate ~ The Godfather # 175 min
Titanic (1997) # 194 min
Ben Hur (1959) ~ Ben-Hur (1959) # 212 min
Vom Winde verweht ~ Gone with the Wind # 238 min

R m-film-decades | Ordne die Filme nach Erscheinen. | Order the films by release. | 1 = am frühesten | 1 = earliest
Metropolis # 1927
King Kong (Original) ~ King Kong (original) # 1933
Cinderella (Disney) # 1950
Mary Poppins # 1964
Der weiße Hai ~ Jaws # 1975
Ghostbusters # 1984
Pretty Woman # 1990
Shrek # 2001
Inception # 2010
Joker # 2019
Oppenheimer # 2023

R m-harry-potter-order | Ordne die Harry-Potter-Bände und -Ableger nach Erscheinen. | Order the Harry Potter books and spin-offs by publication. | 1 = am frühesten | 1 = earliest
Der Stein der Weisen (Buch) ~ The Philosopher’s Stone (book) # 1997
Die Kammer des Schreckens (Buch) ~ The Chamber of Secrets (book) # 1998
Der Gefangene von Askaban (Buch) ~ The Prisoner of Azkaban (book) # 1999
Der Feuerkelch (Buch) ~ The Goblet of Fire (book) # 2000
Erster Kinofilm ~ First cinema film # 2001
Der Orden des Phönix (Buch) ~ The Order of the Phoenix (book) # 2003
Der Halbblutprinz (Buch) ~ The Half-Blood Prince (book) # 2005
Die Heiligtümer des Todes (Buch) ~ The Deathly Hallows (book) # 2007
Letzter Kinofilm der Hauptreihe ~ Last film of the main series # 2011
Phantastische Tierwesen (Film) ~ Fantastic Beasts (film) # 2016
Hogwarts Legacy (Videospiel) ~ Hogwarts Legacy (video game) # 2023

R m-series-seasons | Ordne nach Zahl der Staffeln. | Order by number of seasons. | 1 = am wenigsten | 1 = fewest
Chernobyl # 1
Fleabag # 2
Dark # 3
Sherlock # 4
Breaking Bad # 5
Lost # 6
Mad Men # 7
Game of Thrones # 8
How I Met Your Mother # 9
Friends # 10
The Big Bang Theory # 12

N m-film-numbers | Film und Fernsehen: Wie viele? | Film and TV: how many?
Oscars für „Titanic“ ~ Oscars for “Titanic” == 11
Staffeln von „Friends“ ~ Seasons of “Friends” == 10
Harry-Potter-Filme (Hauptreihe) ~ Harry Potter films (main series) == 8
Ringe für die Menschen in „Der Herr der Ringe“ ~ Rings for men in “The Lord of the Rings” == 9
Zwerge bei Schneewittchen ~ Dwarfs in Snow White == 7
Finger einer Hand bei Homer Simpson ~ Fingers on Homer Simpson’s hand (with thumb) == 4
Kinofilme mit Daniel Craig als Bond ~ Bond films starring Daniel Craig == 5
Geschworene im Klassiker von Sidney Lumet ~ Jurors in Sidney Lumet’s classic == 12
Bilder pro Sekunde im klassischen Kinofilm ~ Frames per second in classic cinema == 24
Dienstnummer von James Bond (ohne Nullen) ~ James Bond’s number (without the zeros) == 7
Jahre Haft von Andy in „Die Verurteilten“ ~ Years Andy spends in Shawshank == 19

C m-saga-choice | Zu welcher Filmreihe gehört das? | Which film series does it belong to?
ch: w | Krieg der Sterne (Star Wars) | Star Wars | Krieg der Sterne
ch: h | Harry Potter | Harry Potter
ch: r | Der Herr der Ringe | The Lord of the Rings | Herr der Ringe;Lord of the Rings
ch: m | Marvel | Marvel | Marvel-Filme
Thanos == m
Nimbus 2000 == h
Todesstern ~ Death Star == w
Mordor == r
Mjölnir (Hammer) ~ Mjölnir (hammer) == m
Millennium-Falke ~ Millennium Falcon == w
Legolas == r
Infinity-Steine ~ Infinity Stones == m
Wookiees == w
Hippogreif Seidenschnabel ~ Buckbeak the hippogriff == h
Ents (sprechende Bäume) ~ Ents (talking trees) == r

T m-three-words-film | Drei Stichwörter, ein Film: Welcher? | Three clues, one film: which?
Rote oder blaue Pille, Neo, grüner Code ~ Red or blue pill, Neo, green code == Matrix; The Matrix; Die Matrix
Bank, Pralinenschachtel, Laufen ~ Bench, box of chocolates, running == Forrest Gump; Forest Gump
DeLorean, 88 Meilen, Fluxkompensator ~ DeLorean, 88 miles, flux capacitor == Zurück in die Zukunft ~ Back to the Future
Hakuna Matata, Savanne, böser Onkel ~ Hakuna matata, savanna, evil uncle == Der König der Löwen ~ The Lion King; König der Löwen ~; ~ Lion King
Fahrrad, Mond, nach Hause telefonieren ~ Bicycle, Moon, phone home == E.T.; E.T. – Der Außerirdische ~; ~ E.T. the Extra-Terrestrial
Barfuß, Glasscherben, Hochhaus ~ Bare feet, broken glass, skyscraper == Stirb langsam ~ Die Hard
Töpferscheibe, Geist, „Unchained Melody“ ~ Potter’s wheel, spirit, “Unchained Melody” == Ghost – Nachricht von Sam ~ Ghost; Nachricht von Sam
Wassermelone, Tanzlehrer, Hebefigur ~ Watermelon, summer resort, the lift == Dirty Dancing
Insel, Dinosaurier, Mücke in Bernstein ~ Island, dinosaurs, mosquito in amber == Jurassic Park; Jurassic World
Ohne Eltern, Farbeimer, zwei Einbrecher ~ No parents, paint cans, two burglars == Kevin – Allein zu Haus ~ Home Alone; Kevin allein zu Haus; Kevin allein zu Hause; Kevin; Kevin allein in New York ~; ~ Home Alone 2
Blaue Wesen, Pandora, 3-D-Brille ~ Blue beings, Pandora, 3D glasses == Avatar

T m-songs-1 | Wer singt oder spielt den Song (Original)? | Who sings or plays the song (original)?
Wannabe == Spice Girls
Toxic == Britney Spears
Take On Me == a-ha; aha
Viva la Vida == Coldplay
Umbrella == Rihanna
Dancing Queen == ABBA
Under the Bridge == Red Hot Chili Peppers; RHCP
Believe (1998) == Cher
Sweet Child o’ Mine == Guns N’ Roses; Guns N' Roses; Guns N Roses; Guns and Roses; Guns n Roses
Tubular Bells == Mike Oldfield; Oldfield
No Woman, No Cry == Bob Marley; Bob Marley and the Wailers; The Wailers

T m-songs-2 | Wer singt oder spielt den Song (Original)? | Who sings or plays the song (original)?
Enter Sandman == Metallica
Hips Don’t Lie == Shakira
Livin’ on a Prayer == Bon Jovi
Lose Yourself == Eminem
Firework == Katy Perry
Losing My Religion == R.E.M.; REM
Stairway to Heaven == Led Zeppelin
Someone Like You == Adele
Highway to Hell == AC/DC; ACDC
Zombie == The Cranberries; Cranberries
Born in the U.S.A. == Bruce Springsteen; Springsteen

T m-songs-3 | Wer singt oder spielt den Song (Original)? | Who sings or plays the song (original)?
Paint It Black == The Rolling Stones; Rolling Stones; Stones
Creep == Radiohead
Mr. Brightside == The Killers; Killers
Get Lucky == Daft Punk
Seven Nation Army == The White Stripes; White Stripes
Every Breath You Take == The Police; Police
Come as You Are == Nirvana
Clocks == Coldplay
What’s Up? (1992) == 4 Non Blondes; Four Non Blondes
Sweet Dreams (Are Made of This) == Eurythmics; Annie Lennox
The Final Countdown == Europe

T m-songs-new | Hits seit 2015: Wer singt den Song? | Hits since 2015: who sings the song?
drivers license == Olivia Rodrigo
As It Was == Harry Styles
Levitating == Dua Lipa
Anti-Hero == Taylor Swift; Swift
Espresso == Sabrina Carpenter
Flowers == Miley Cyrus
Dance Monkey == Tones and I; Tones & I
Perfect (2017) == Ed Sheeran; Sheeran
Birds of a Feather == Billie Eilish; Eilish
Someone You Loved == Lewis Capaldi
7 rings == Ariana Grande

T m-singer-countries-1 | Aus welchem Land kommt der Musikstar? | Which country is the music star from?
Rosalía == Spanien ~ Spain; Königreich Spanien ~; España
Stromae == Belgien ~ Belgium; Belgique; België
The Weeknd == Kanada ~ Canada; Québec ~; ~ Quebec
Kaleo (Band) ~ Kaleo (band) == Island ~ Iceland
Enya == Irland ~ Ireland; Republik Irland ~; ~ Republic of Ireland; Éire
Sia == Australien ~ Australia
Karol G == Kolumbien ~ Colombia; Columbia
Eros Ramazzotti == Italien ~ Italy; Italia
Nana Mouskouri == Griechenland ~ Greece; Hellenische Republik ~; Hellas
Sean Paul == Jamaika ~ Jamaica
Lorde == Neuseeland ~ New Zealand; Aotearoa

T m-singer-countries-2 | Aus welchem Land kommt der Musikstar? | Which country is the music star from?
Bad Bunny == Puerto Rico
Avicii == Schweden ~ Sweden; Sverige
Burna Boy == Nigeria
Tiësto == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Falco == Österreich ~ Austria; Republik Österreich ~
Zaz == Frankreich ~ France; Französische Republik ~
Drake == Kanada ~ Canada; Québec ~; ~ Quebec
Cesária Évora == Kap Verde ~ Cape Verde; Cabo Verde
Miriam Makeba == Südafrika ~ South Africa; Republik Südafrika ~; RSA; Süd-Afrika; Eswatini; Swasiland; Swaziland
Ricky Martin == Puerto Rico
Hans Zimmer == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany

T m-composer-countries | In welchem heutigen Land wurde der Komponist geboren? | In which present-day country was the composer born?
Ludwig van Beethoven == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Wolfgang Amadeus Mozart == Österreich ~ Austria; Republik Österreich ~
Frédéric Chopin == Polen ~ Poland; Polska
Antonio Vivaldi == Italien ~ Italy; Italia
Edvard Grieg == Norwegen ~ Norway; Norge
Jean Sibelius == Finnland ~ Finland; Suomi
Georges Bizet == Frankreich ~ France; Französische Republik ~
Antonín Dvořák == Tschechien ~ Czechia; Tschechische Republik ~; ~ Czech Republic
Pjotr Tschaikowski ~ Pyotr Tchaikovsky == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Manuel de Falla == Spanien ~ Spain; Königreich Spanien ~; España
Béla Bartók == Rumänien ~ Romania; Roumania; Republik Moldau; Moldawien; Ungarn ~; ~ Hungary

T m-frontmen | Wer ist die Stimme der Band (bekannteste Besetzung)? | Who sings lead in the band (best-known line-up)?
Coldplay == Chris Martin
The Doors == Jim Morrison
Red Hot Chili Peppers == Anthony Kiedis; Kiedis
Green Day == Billie Joe Armstrong
No Doubt == Gwen Stefani
Radiohead == Thom Yorke
Blondie == Debbie Harry
Oasis == Liam Gallagher; Gallagher; Noel Gallagher
Linkin Park (2000–2017) == Chester Bennington; Bennington; Mike Shinoda
The Cure == Robert Smith
Foo Fighters == Dave Grohl; Grohl

T m-song-gap-1 | Welches Wort fehlt im Songtitel? | Which word is missing from the song title?
Smells Like Teen … (Nirvana) == Spirit
Another Brick in the … (Pink Floyd) == Wall
Livin’ la Vida … (Ricky Martin) == Loca
I Want to Hold Your … (The Beatles) == Hand
Girls Just Want to Have … (Cyndi Lauper) == Fun
Don’t Stop … (Journey) == Believin’; Believing; Believin
Sympathy for the … (The Rolling Stones) == Devil
Knockin’ on Heaven’s … (Bob Dylan) == Door
(I Can’t Get No) … (The Rolling Stones) == Satisfaction
We Didn’t Start the … (Billy Joel) == Fire
Total Eclipse of the … (Bonnie Tyler) == Heart

T m-song-gap-2 | Welches Wort fehlt im Songtitel? | Which word is missing from the song title?
Yellow … (The Beatles) == Submarine
Dancing in the … (Bruce Springsteen) == Dark
I Will Always … You (Whitney Houston) == Love
Black Hole … (Soundgarden) == Sun
Killing Me Softly with His … (Roberta Flack) == Song
Radio … (Queen, 1984) == Ga Ga; Gaga
Mamma … (ABBA) == Mia
Boulevard of Broken … (Green Day) == Dreams; Dream
Red Red … (UB40) == Wine
Where Is My … ? (Pixies) == Mind
Walk This … (Aerosmith) == Way

N m-band-numbers | Welche Zahl fehlt im Namen oder Titel? | Which number is missing from the name or title?
Maroon … == 5
Blink-… == 182
… Cent (In da Club) == 50
Sum … == 41
… Seconds to Mars == 30
Jackson … == 5
… Pilots == 21
Summer of ’… (Bryan Adams) == 69
… Problems (Jay-Z) == 99
Level … (Lessons in Love) == 42
… Doors Down (Kryptonite) == 3

T m-music-people-1 | Musik: Wer ist gemeint? | Music: who is it?
„King of Pop“ mit Moonwalk ~ “King of Pop” with the moonwalk == Michael Jackson; Jackson
Schrieb im Alter fast taub die 9. Sinfonie ~ Wrote his Ninth Symphony almost deaf == Ludwig van Beethoven; Beethoven
Wunderkind aus Salzburg ~ Child prodigy from Salzburg == Wolfgang Amadeus Mozart; Mozart
Musiker mit Literaturnobelpreis ~ Songwriter who won the Nobel Prize in Literature == Bob Dylan; Dylan
Zündete 1967 in Monterey seine Gitarre an ~ Set his guitar on fire at Monterey in 1967 == Jimi Hendrix; Hendrix
Reggae-Star mit Rastalocken ~ Reggae star with dreadlocks == Bob Marley
Leipziger Thomaskantor mit 20 Kindern ~ Baroque composer in Leipzig with 20 children == Johann Sebastian Bach; Bach
„Ziggy Stardust“ mit Blitz im Gesicht ~ “Ziggy Stardust” with a lightning bolt on the face == David Bowie
Walzerkönig aus Wien ~ Waltz king of Vienna == Johann Strauss; Johann Strauß; Strauss; Strauß; Johann Strauss Sohn ~; ~ Johann Strauss II
Startenor aus Modena, „Nessun dorma“ ~ Star tenor from Modena, “Nessun dorma” == Luciano Pavarotti; Pavarotti
Rock ’n’ Roll aus Tupelo, Haartolle und Hüftschwung ~ Rock ’n’ roll singer from Tupelo with swinging hips == Elvis Presley; Elvis; Presley

T m-music-people-2 | Musik: Wer ist gemeint? | Music: who is it?
„The Eras Tour“ und Freundschaftsarmbänder ~ “The Eras Tour” and friendship bracelets == Taylor Swift; Swift
Rothaariger Brite mit Gitarre und Loop-Pedal ~ Red-haired Brit with a guitar and loop pedal == Ed Sheeran; Sheeran
Früher bei Genesis, trommelt „In the Air Tonight“ ~ Ex-Genesis drummer of “In the Air Tonight” == Phil Collins; Collins
Blinder Soulstar, „Superstition“ ~ Blind soul star, “Superstition” == Stevie Wonder
Wien, „Rock Me Amadeus“, starb 1998 ~ Vienna, “Rock Me Amadeus”, died in 1998 == Falco
Früher bei den Beatles, „Yesterday“, Linkshänder ~ Left-handed Beatle who wrote “Yesterday” == Paul McCartney; McCartney
Kam als Farrokh Bulsara auf Sansibar zur Welt ~ Born Farrokh Bulsara in Zanzibar == Freddie Mercury
Rapper aus Detroit, „8 Mile“ ~ Rapper from Detroit, “8 Mile” == Eminem; Marshall Mathers; Slim Shady
Musik zu „Star Wars“, „Harry Potter“, „Der weiße Hai“ ~ Music for “Star Wars”, “Harry Potter” and “Jaws” == John Williams; Williams
Schwedischer DJ, „Wake Me Up“ ~ Swedish DJ, “Wake Me Up” == Avicii; Tim Bergling
Sang „Back to Black“ mit hochgetürmten Haaren ~ Sang “Back to Black” with a beehive hairdo == Amy Winehouse; Winehouse

T m-bands-clue | Welche Band ist gemeint? | Which band is it?
Zunge als Logo, seit 1962 auf der Bühne ~ Tongue logo, on stage since 1962 == The Rolling Stones; Rolling Stones; Stones
Vier Pilzköpfe aus Liverpool ~ Four mop-tops from Liverpool == The Beatles; Beatles
Gewann 1974 den Song Contest mit „Waterloo“ ~ Won Eurovision 1974 with “Waterloo” == ABBA
Schwarz-weiß geschminkte Rocker ~ Rockers in black-and-white make-up == Kiss
Deutsche Band mit viel Feuer, „Du hast“ ~ German band with lots of fire, “Du hast” == Rammstein
Prisma auf dem Album von 1973 ~ A prism on their 1973 album == Pink Floyd
Gitarrist in Schuluniform ~ Guitarist in a school uniform == AC/DC; ACDC
Zeichentrickband um Damon Albarn ~ Cartoon band created by Damon Albarn == Gorillaz
Fünf Freundinnen: Posh, Scary, Sporty, Baby, Ginger ~ Posh, Scary, Sporty, Baby and Ginger == Spice Girls
Zwei Franzosen mit Roboterhelmen ~ Two Frenchmen in robot helmets == Daft Punk
„Wind of Change“, Rockband aus Hannover ~ “Wind of Change”, rock band from Hanover == Scorpions; The Scorpions

T m-operas-clue | Oper: Welches Werk ist gemeint? | Opera: which work is it?
Königin der Nacht, Papageno, Tamino ~ Queen of the Night, Papageno, Tamino == Die Zauberflöte ~ The Magic Flute; Zauberflöte ~; ~ Magic Flute
Verführerin in Sevilla und ein Torero ~ A temptress in Seville and a bullfighter == Carmen
Haarschneider in Spanien, von Rossini ~ A Spanish hairdresser, by Rossini == Der Barbier von Sevilla ~ The Barber of Seville; Barbier von Sevilla ~; ~ Barber of Seville
„Nessun dorma“, chinesische Prinzessin mit Rätseln ~ “Nessun dorma”, Chinese princess with riddles == Turandot
Sklavin am Nil, mit Triumphmarsch ~ Slave by the Nile, with a triumphal march == Aida
Hofnarr und seine Tochter Gilda, „La donna è mobile“ ~ Court jester and his daughter Gilda == Rigoletto
Frauenheld wird vom steinernen Gast geholt ~ A womaniser is dragged off by a stone guest == Don Giovanni; Don Juan
Geisha wartet auf Leutnant Pinkerton ~ A geisha waits for Lieutenant Pinkerton == Madama Butterfly; Madame Butterfly
Pariser Künstler in kalter Dachkammer, Mimì ~ Poor artists in a cold Paris attic, Mimì == La Bohème; Bohème; Boheme
Freikugeln und die Wolfsschlucht ~ Magic bullets and the Wolf’s Glen == Der Freischütz; Freischütz; ~ The Freeshooter; ~ The Marksman
Frau verkleidet sich als Mann, um Florestan zu retten ~ A woman disguised as a man saves Florestan == Fidelio

T m-musicals | Welches Musical ist gemeint? | Which musical is it?
Maskierter Mann, Sängerin Christine, Kronleuchter stürzt ~ Masked man, the singer Christine, a falling chandelier == Das Phantom der Oper ~ The Phantom of the Opera; Phantom der Oper ~; ~ Phantom of the Opera
ABBA-Lieder auf einer griechischen Insel ~ ABBA songs on a Greek island == Mamma Mia!; Mamma Mia
Danny und Sandy an der Rydell High ~ Danny and Sandy at Rydell High == Grease
Jets gegen Sharks in New York ~ Jets versus Sharks in New York == West Side Story
„Memory“ und tanzende Straßentiere ~ “Memory” and dancing strays == Cats
Hexen von Oz: Elphaba und Glinda ~ The witches of Oz: Elphaba and Glinda == Wicked
Gründervater der USA als Rap ~ A US founding father, told in rap == Hamilton
Rollschuhe und Lokomotiven ~ Roller skates and locomotives == Starlight Express
Berliner Nachtclub, Sally Bowles ~ Berlin nightclub, Sally Bowles == Cabaret
Hippies: „Aquarius“ und „Let the Sunshine In“ ~ Hippies: “Aquarius” and “Let the Sunshine In” == Hair
Jean Valjean und der Aufstand in Paris ~ Jean Valjean and the Paris uprising == Les Misérables; Les Miserables; Les Mis; Die Elenden

T m-film-songs | Aus welchem Film ist der Song bekannt? | Which film is the song known from?
My Heart Will Go On == Titanic
Eye of the Tiger == Rocky III; Rocky; Rocky 3
Let It Go == Die Eiskönigin ~ Frozen; Die Eiskönigin – Völlig unverfroren
I Will Always Love You (1992) == Bodyguard ~ The Bodyguard
Stayin’ Alive == Saturday Night Fever; Nur Samstag Nacht
Shallow == A Star Is Born
(I’ve Had) The Time of My Life == Dirty Dancing
Can You Feel the Love Tonight == Der König der Löwen ~ The Lion King; König der Löwen ~; ~ Lion King
Moon River == Frühstück bei Tiffany ~ Breakfast at Tiffany’s
Don’t You (Forget About Me) == The Breakfast Club; Breakfast Club; Der Frühstücksclub
Lose Yourself == 8 Mile; Eight Mile

T m-christmas-songs | Wer singt den Weihnachtssong (bekannteste Version)? | Who sings the Christmas song (best-known version)?
All I Want for Christmas Is You == Mariah Carey
Last Christmas == Wham!; Wham; George Michael
Driving Home for Christmas == Chris Rea
White Christmas == Bing Crosby
Santa Tell Me == Ariana Grande
Feliz Navidad == José Feliciano; Jose Feliciano
Blue Christmas == Elvis Presley; Elvis; Presley
Rockin’ Around the Christmas Tree == Brenda Lee
Happy Xmas (War Is Over) == John Lennon; Lennon; Yoko Ono
Wonderful Christmastime == Paul McCartney
It’s Beginning to Look a Lot Like Christmas == Michael Bublé; Perry Como; Bing Crosby; Michael Buble

T m-eurovision-winners | Welches Land gewann damit den Song Contest? | Which country won Eurovision with this song?
Waterloo (1974) == Schweden ~ Sweden; Sverige
Rise Like a Phoenix (2014) == Österreich ~ Austria; Republik Österreich ~
Satellite (2010) == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Hard Rock Hallelujah (2006) == Finnland ~ Finland; Suomi
Stefania (2022) == Ukraine; Weißrussland
Zitti e buoni (2021) == Italien ~ Italy; Italia
The Code (2024) == Schweiz ~ Switzerland; Suisse; Svizzera
Amar pelos dois (2017) == Portugal
Fairytale (2009) == Norwegen ~ Norway; Norge
Toy (2018) == Israel; Palästina; Palestine
Arcade (2019) == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland

T m-german-hits | Wer singt den Song? | Who sings the song?
Dickes B == Seeed
Mensch (2002) == Herbert Grönemeyer; Grönemeyer
Verdammt, ich lieb’ dich == Matthias Reim
Durch den Monsun == Tokio Hotel
Tage wie diese == Die Toten Hosen; Toten Hosen; Tote Hosen
Griechischer Wein == Udo Jürgens
Sonderzug nach Pankow == Udo Lindenberg; Lindenberg
Sie ist weg == Die Fantastischen Vier; Fanta 4; Fanta Vier; Fantastische Vier
Lila Wolken == Marteria; Yasha; Miss Platnum
Schrei nach Liebe == Die Ärzte; Ärzte
Applaus, Applaus == Sportfreunde Stiller; Sportis

C m-tempo-terms | Tempo, Lautstärke oder Spielweise: Was regelt der Musikbegriff? | Tempo, volume or way of playing: what does the musical term set?
ch: t | Tempo | Tempo | Geschwindigkeit;Speed
ch: l | Lautstärke | Volume | Dynamik;Dynamics
ch: s | Spielweise | Way of playing | Artikulation;Technik
Adagio == t
Fortissimo == l
Pizzicato == s
Allegro == t
Crescendo == l
Staccato == s
Presto == t
Piano (Vortragsangabe) ~ Piano (as an instruction) == l
Legato == s
Andante == t
Mezzoforte == l

F m-michael-jackson | Ist es ein Hit von Michael Jackson? | Is it a Michael Jackson hit?
Billie Jean == +
Beat It == +
Smooth Criminal == +
Bad == +
Black or White == +
Earth Song == +
They Don’t Care About Us == +
Kiss == - ## Prince
Careless Whisper == - ## George Michael
Billie Jean King == - ## Tennisspielerin ~ tennis player
Hello == - ## Lionel Richie, Adele

F m-taylor-swift | Ist es ein Album von Taylor Swift? | Is it a Taylor Swift album?
Folklore == +
Midnights == +
Reputation == +
1989 == +
Fearless == +
Lover == +
Rot ~ Red == +
Lemonade == - ## Beyoncé
Future Nostalgia == - ## Dua Lipa
Teenage Dream == - ## Katy Perry
21 == - ## Adele

F m-woodwind | Ist es ein Holzblasinstrument? | Is it a woodwind instrument?
Klarinette ~ Clarinet == +
Oboe == +
Fagott ~ Bassoon == +
Saxofon ~ Saxophone == + ## trotz Metall ~ despite the metal
Querflöte ~ Flute == + ## trotz Metall ~ despite the metal
Panflöte ~ Pan flute == +
Blockflöte ~ Recorder == +
Waldhorn ~ French horn == -
Posaune ~ Trombone == -
Alphorn == - ## Blech, obwohl aus Holz ~ brass, though made of wood
Xylofon ~ Xylophone == -

F m-music-facts | Musik: Stimmt das? | Music: is it true?
Beethoven konnte im Alter kaum noch hören ~ Beethoven was almost deaf late in life == +
Eine Geige hat vier Saiten ~ A violin has four strings == +
Freddie Mercury schrieb „Bohemian Rhapsody“ ~ Freddie Mercury wrote “Bohemian Rhapsody” == +
John Cage schrieb ein Stück aus 4:33 Minuten Stille ~ John Cage wrote a piece of 4:33 minutes of silence == +
Die Triangel sitzt im Orchester ganz vorn ~ The triangle player sits at the front of the orchestra == -
Elvis gab nie ein Konzert in Europa ~ Elvis never gave a concert in Europe == +
Mozart wurde in Wien geboren ~ Mozart was born in Vienna == - ## Salzburg
Das Klavier ist älter als das Cembalo ~ The piano is older than the harpsichord == -
„Happy Birthday“ war lange urheberrechtlich geschützt ~ “Happy Birthday” was long under copyright == + ## in den USA bis 2016 ~ in the US until 2016
Alle Mitglieder von ZZ Top hatten lange Bärte ~ All three members of ZZ Top had long beards == - ## Frank Beard nicht ~ not Frank Beard
Die Band Europe kommt aus Deutschland ~ The band Europe is from Germany == - ## Schweden ~ Sweden

F m-eurovision-countries | Hat das Land den Song Contest schon gewonnen? | Has the country ever won Eurovision?
Irland ~ Ireland == + ## siebenmal ~ seven times
Luxemburg ~ Luxembourg == + ## fünfmal ~ five times
Aserbaidschan ~ Azerbaijan == + ## 2011
Monaco == + ## 1971
Türkei ~ Turkey == + ## 2003
Estland ~ Estonia == + ## 2001
Island ~ Iceland == -
Polen ~ Poland == -
Malta == -
Australien ~ Australia == - ## macht seit 2015 mit ~ taking part since 2015
Kroatien ~ Croatia == -

R m-tempo-order | Ordne die Tempoangaben von langsam nach schnell. | Order the tempo markings from slow to fast. | 1 = am langsamsten | 1 = slowest
Larghissimo # 20 bpm
Grave # 35 bpm
Largo # 50 bpm
Larghetto # 63 bpm
Adagio # 70 bpm
Andante # 90 bpm
Moderato # 110 bpm
Allegretto # 116 bpm
Allegro # 140 bpm
Presto # 180 bpm
Prestissimo # 210 bpm

R m-bands-founded | Ordne die Bands nach Gründung. | Order the bands by year formed. | 1 = am frühesten | 1 = earliest
The Beatles # 1960
The Rolling Stones # 1962
Queen # 1970
ABBA # 1972
AC/DC # 1973
U2 # 1976
Depeche Mode # 1980
Nirvana # 1987
Spice Girls # 1994
Coldplay # 1997
One Direction # 2010

R m-instrument-size | Ordne die Instrumente nach Größe. | Order the instruments by size. | 1 = kleinste | 1 = smallest
Maultrommel ~ Jew’s harp # ca. 6 cm ~ c. 6 cm
Mundharmonika ~ Harmonica # ca. 10 cm ~ c. 10 cm
Triangel ~ Triangle # ca. 20 cm ~ c. 20 cm
Piccoloflöte ~ Piccolo # ca. 32 cm ~ c. 32 cm
Trompete ~ Trumpet # ca. 48 cm ~ c. 48 cm
Geige ~ Violin # ca. 60 cm ~ c. 60 cm
Gitarre ~ Guitar # ca. 1 m ~ c. 1 m
Cello # ca. 1,2 m ~ c. 1.2 m
Kontrabass ~ Double bass # ca. 1,8 m ~ c. 1.8 m
Konzertflügel ~ Concert grand piano # ca. 2,7 m ~ c. 2.7 m
Alphorn # ca. 3,5 m ~ c. 3.5 m

R m-voices-hits | Ordne die Hits nach Erscheinen. | Order the hits by release. | 1 = am frühesten | 1 = earliest
Rock Around the Clock # 1954
(I Can’t Get No) Satisfaction # 1965
Dancing Queen # 1976
Billie Jean # 1983
Wind of Change # 1991
Baby One More Time # 1998
Umbrella # 2007
Gangnam Style # 2012
Despacito # 2017
Blinding Lights # 2019
Flowers # 2023

T m-latin-gap | Latein: Welches Wort fehlt? | Latin: which word is missing?
Veni, vidi, … == Vici
Carpe … == Diem
In vino … == Veritas
Cogito, ergo … == Sum
Memento … == Mori
Persona non … == Grata
Quo … ? == Vadis
Alea iacta … == Est
Habemus … == Papam
Per aspera ad … == Astra
Mens sana in corpore … == Sano

T m-native-names | Welches Land nennt sich selbst so? | Which country calls itself this?
Éire == Irland ~ Ireland; Republik Irland ~; ~ Republic of Ireland
Sverige == Schweden ~ Sweden
Lietuva == Litauen ~ Lithuania
Crna Gora == Montenegro
Polska == Polen ~ Poland
Elláda == Griechenland ~ Greece; Hellenische Republik ~; Hellas
Al-Maghrib == Marokko ~ Morocco
Aotearoa (Maori) ~ Aotearoa (Māori) == Neuseeland ~ New Zealand
Hanguk == Südkorea ~ South Korea; Korea; Republik Korea ~; ~ Republic of Korea; Süd-Korea; Nordkorea; North Korea
Slovensko == Slowakei ~ Slovakia
Latvija == Lettland ~ Latvia

T m-i-love-you | In welcher Sprache heißt das „Ich liebe dich“? | In which language does this mean “I love you”?
Je t’aime == Französisch ~ French
Ti amo == Italienisch ~ Italian
Te quiero == Spanisch ~ Spanish; Español; Kastilisch; Castilian
Jag älskar dig == Schwedisch ~ Swedish
Ik hou van jou == Niederländisch ~ Dutch; Holländisch ~; Flämisch; Flemish
Seni seviyorum == Türkisch ~ Turkish; Aserbaidschanisch; Azerbaijani; Azeri; Turkmenisch; Turkmen
Miluji tě == Tschechisch ~ Czech; Slowakisch; Slovak
Kocham cię == Polnisch ~ Polish
Szeretlek == Ungarisch ~ Hungarian; Magyar
Eu te amo == Portugiesisch ~ Portuguese
Aishiteru == Japanisch ~ Japanese

T m-water-word | In welcher Sprache heißt Wasser so? | In which language is this the word for water?
Water == Englisch ~ English; Niederländisch ~; ~ Dutch; Holländisch; Afrikaans
Eau == Französisch ~ French
Acqua == Italienisch ~ Italian
Agua == Spanisch ~ Spanish; Español; Kastilisch; Castilian
Vesi == Finnisch ~ Finnish; Suomi; Estnisch ~; ~ Estonian
Víz == Ungarisch ~ Hungarian; Magyar
Su == Türkisch ~ Turkish; Aserbaidschanisch; Azerbaijani; Azeri; Turkmenisch; Turkmen
Voda == Tschechisch ~ Czech; Slowakisch; Slovak; Russisch ~; ~ Russian; Kroatisch ~; ~ Croatian; Slowenisch ~; ~ Slovenian; Serbisch ~; ~ Serbian; Bosnisch ~; ~ Bosnian; Bulgarisch ~; ~ Bulgarian; ~ Slovene; Ukrainisch ~; ~ Ukrainian; Mazedonisch ~; ~ Macedonian; Montenegrinisch
Mizu == Japanisch ~ Japanese
Vatten == Schwedisch ~ Swedish
Woda == Polnisch ~ Polish

T m-which-script | In welcher Sprache steht hier ein Ländername? | In which language is this country name written?
日本 == Japanisch ~ Japanese; Chinesisch ~; ~ Chinese; ~ Mandarin
한국 == Koreanisch ~ Korean; Hangul
Ελλάδα == Griechisch ~ Greek; Neugriechisch; Modern Greek
Россия == Russisch ~ Russian
ישראל == Hebräisch ~ Hebrew; Jiddisch ~; ~ Yiddish; Ivrit; Iwrit
مصر == Arabisch ~ Arabic; Persisch ~; ~ Persian; Farsi
ประเทศไทย == Thai; Thailändisch
भारत == Hindi; Nepali; Nepalesisch; Sanskrit
Україна == Ukrainisch ~ Ukrainian
საქართველო == Georgisch ~ Georgian; Kartuli
Հայաստան == Armenisch ~ Armenian

T m-language-clue | Welche Sprache ist gemeint? | Which language is it?
Sprache von Cicero und Cäsar ~ Language of Cicero and Caesar == Latein ~ Latin; Lateinisch
Erfunden 1887 von Ludwik Zamenhof ~ Invented by Ludwik Zamenhof in 1887 == Esperanto
Einzige semitische Amtssprache der EU ~ The only Semitic official language of the EU == Maltesisch ~ Maltese
Tochtersprache des Niederländischen am Kap ~ Offshoot of Dutch at the Cape == Afrikaans
Sprache der Inka ~ Language of the Incas == Quechua; Ketschua
Sprache rund um Bilbao, mit keiner anderen verwandt ~ Spoken around Bilbao, related to no other == Baskisch ~ Basque; Euskara
Mischung aus Deutsch und Hebräisch ~ Blend of German and Hebrew, spoken by Jews == Jiddisch ~ Yiddish
Sprache Brasiliens ~ Language of Brazil == Portugiesisch ~ Portuguese
Meiste Muttersprachler der Welt ~ Most native speakers in the world == Chinesisch ~ Chinese; Mandarin; Hochchinesisch ~; ~ Mandarin Chinese
Vierte Landessprache der Schweiz ~ The fourth national language of Switzerland == Rätoromanisch ~ Romansh; Romanisch; Bündnerromanisch ~; ~ Romansch
Keltisch, mit Orten wie Llanfairpwll ~ Celtic, with place names like Llanfairpwll == Walisisch ~ Welsh; Kymrisch; Englisch ~; ~ English

T m-language-family | Zu welcher Sprachgruppe gehört die Sprache (z. B. Baltisch)? | Which language group does it belong to (e.g. Baltic)?
Norwegisch ~ Norwegian == Germanisch ~ Germanic; Nordgermanisch ~; ~ North Germanic; Skandinavisch ~; ~ Scandinavian; Nordisch ~; ~ Nordic
Rumänisch ~ Romanian == Romanisch ~ Romance
Bulgarisch ~ Bulgarian == Slawisch ~ Slavic; Südslawisch ~; ~ South Slavic; ~ Slavonic
Ungarisch ~ Hungarian == Finno-ugrisch ~ Finno-Ugric; Uralisch ~; ~ Uralic; Ugrisch ~; ~ Ugric
Katalanisch ~ Catalan == Romanisch ~ Romance
Niederländisch ~ Dutch == Germanisch ~ Germanic; Westgermanisch ~; ~ West Germanic
Finnisch ~ Finnish == Finno-ugrisch ~ Finno-Ugric; Uralisch ~; ~ Uralic; Ugrisch ~; ~ Ugric; Ostseefinnisch ~; ~ Finnic
Slowenisch ~ Slovenian == Slawisch ~ Slavic; Südslawisch ~; ~ South Slavic; ~ Slavonic
Arabisch ~ Arabic == Semitisch ~ Semitic; Afroasiatisch ~; ~ Afro-Asiatic
Irisch ~ Irish == Keltisch ~ Celtic; Gälisch ~; ~ Gaelic; Inselkeltisch ~
Afrikaans == Germanisch ~ Germanic; Westgermanisch ~; ~ West Germanic

F m-invented-languages | Ist es eine erfundene Sprache? | Is it an invented language?
Klingonisch ~ Klingon == + ## Star Trek
Esperanto == +
Dothraki == + ## Game of Thrones
Sindarin == + ## J. R. R. Tolkien
Na’vi == + ## Avatar
Volapük == + ## 1879
Quechua == - ## Anden ~ Andes
Xhosa == - ## Südafrika ~ South Africa
Baskisch ~ Basque == -
Tagalog == - ## Philippinen ~ Philippines
Sorbisch ~ Sorbian == - ## Lausitz ~ Lusatia (Germany)

F m-german-in-english | Gibt es das deutsche Wort auch im Englischen? | Is this German word used in English?
Kindergarten == +
Rucksack == +
Poltergeist == +
Zeitgeist == +
Angst == +
Schadenfreude == +
Wanderlust == +
Schmetterling == -
Feierabend == -
Handschuh == -
Streichholz == -

F m-palindromes | Liest es sich rückwärts genauso? | Does it read the same backwards?
ANNA == +
ROTOR == +
HANNAH == +
KAJAK ~ KAYAK == +
RADAR == +
AIBOHPHOBIA == + ## Angst vor Palindromen ~ fear of palindromes
12.02.2021 == + ## 12022021
MAMA == -
TOMATO == -
SISSI == -
BANANA == -

F m-language-facts | Sprachen: Stimmt das? | Languages: is it true?
In Papua-Neuguinea gibt es über 800 Sprachen ~ Papua New Guinea has over 800 languages == +
Finnisch hat 15 Fälle ~ Finnish has 15 cases == +
Chinesisch hat kein Alphabet ~ Chinese has no alphabet == +
Auf La Gomera gibt es eine Pfeifsprache ~ There is a whistled language on La Gomera == +
Hebräisch liest man von rechts nach links ~ Hebrew is read from right to left == +
„Emoji“ kommt aus dem Japanischen ~ “Emoji” comes from Japanese == +
Gebärdensprache ist weltweit gleich ~ Sign language is the same worldwide == -
In Brasilien spricht man Spanisch ~ People in Brazil speak Spanish == - ## Portugiesisch ~ Portuguese
Österreichisch ist eine eigene Amtssprache ~ “Austrian” is an official language == - ## Deutsch ~ German
Ungarisch ist mit Russisch eng verwandt ~ Hungarian is closely related to Russian == -
Das Englische hat mehr als 26 Buchstaben ~ The English alphabet has more than 26 letters == -

T m-anagram-countries | Buchstabensalat: Welches Land ist das? | Jumbled letters: which country is it?
REALIS == Israel; Palästina; Palestine
LAGONA == Angola
MANAPA == Panama
MASOA == Samoa
DIRUNUB == Burundi
RUHSONDA == Honduras
GUACARINA == Nicaragua; Nikaragua
ROSTICACA == Costa Rica
ZELUNEVEA == Venezuela
GAMETAULA == Guatemala
KARLASIN == Sri Lanka

T m-nato-alphabet | Welches Wort steht im Funkalphabet für den Buchstaben? | Which word stands for the letter in the NATO alphabet?
B == Bravo
G == Golf
F == Foxtrot
H == Hotel; Grand Budapest Hotel
J == Juliett; Juliet; Juliette; Julia
K == Kilo
M == Mike
R == Romeo
T == Tango
W == Whiskey; Bourbon; Rye; Whisky; Rye whiskey; Bourbon whiskey; Canadian Whisky; Roggenwhiskey
Z == Zulu

T m-morse | Morsezeichen: Welcher Buchstabe ist das? | Morse code: which letter is it?
· == E
– == T
· · · == S
– – – == O
· – == A
– – == M
· · == I
– · == N
· · · · == H
– · – == K
· · · – == V

N m-alphabet-position | An welcher Stelle steht der Buchstabe im Alphabet (A–Z)? | What position is the letter in the alphabet (A–Z)?
E == 5
H == 8
J == 10
L == 12
M == 13
O == 15
Q == 17
S == 19
U == 21
W == 23
Y == 25

N m-language-numbers | Sprachen und Schrift: Wie viele? | Languages and writing: how many?
Amtssprachen der Vereinten Nationen ~ Official languages of the United Nations == 6
Landessprachen der Schweiz ~ National languages of Switzerland == 4
Amtssprachen der EU ~ Official languages of the EU == 24
Amtssprachen Belgiens ~ Official languages of Belgium == 3
Buchstaben im griechischen Alphabet ~ Letters in the Greek alphabet == 24
Buchstaben im englischen Alphabet ~ Letters in the English alphabet == 26
Punkte eines Braille-Zeichens (Raster) ~ Dots in a Braille cell == 6
Silben eines Haikus ~ Syllables in a haiku == 17
Verse eines Sonetts ~ Lines in a sonnet == 14
Zeilen eines Limericks ~ Lines in a limerick == 5
Vokale im lateinischen Alphabet (ohne Y) ~ Vowels in the Latin alphabet (without Y) == 5

T m-greek-prefixes | Was bedeutet der Wortteil? | What does this part of a word mean?
bio- == Leben ~ Life; lebendig ~; ~ Living
geo- == Erde ~ Earth
hydro- == Wasser ~ Water
tele- == Fern ~ Far; Weit ~; ~ Distant; Entfernt ~; ~ Distance; Ferne ~; ~ Far away; weit weg ~; ~ At a distance
photo- == Licht ~ Light
auto- == Selbst ~ Self; ~ Oneself
poly- == Viele ~ Many; Viel ~; ~ Much; ~ Multiple; ~ Several
pseudo- == Falsch ~ False; Unecht ~; ~ Fake; Scheinbar; vorgetäuscht ~; ~ Not genuine; Schein ~; ~ Pretend; Schein-; nicht echt ~; ~ Not real
thermo- == Wärme ~ Heat; Hitze ~; ~ Warmth; warm ~; ~ Warm; Temperatur ~; ~ Temperature; heiß ~; ~ Hot
-phobie ~ -phobia == Angst ~ Fear; Furcht; Abneigung
-kratie ~ -cracy == Herrschaft ~ Rule; Macht ~; ~ Power; Regierung ~; ~ Government; Regieren

T m-foreign-words-1 | Welches Wort ist gemeint? | Which word is it?
Gefühl, etwas schon einmal erlebt zu haben ~ Feeling that you have lived a moment before == Déjà-vu ~ Déjà vu; Deja vu
Singen zu Musik vom Band in der Bar ~ Singing along to backing tracks in a bar == Karaoke
Mittagsschlaf auf Spanisch ~ A Spanish afternoon nap == Siesta
Sehnsucht nach vergangenen Zeiten ~ Longing for the past == Nostalgie ~ Nostalgia
Staat verbietet unliebsame Texte ~ State control of what may be published == Zensur ~ Censorship
Erstes Modell eines neuen Produkts ~ First working model of a product == Prototyp ~ Prototype
Etwas, worüber man nicht spricht ~ Something nobody talks about == Tabu ~ Taboo
Erfundener Name eines Autors ~ An author’s invented name == Pseudonym; Künstlername ~; ~ Pen name; Deckname ~; ~ Alias
Fähigkeit, sich in andere hineinzufühlen ~ The ability to feel what others feel == Empathie ~ Empathy; Mitgefühl ~; ~ Compassion; Einfühlungsvermögen
Genau zur gleichen Zeit ~ At exactly the same time == Synchron ~ Synchronous; Simultan ~; ~ Simultaneous; Gleichzeitig ~; ~ In sync; ~ Simultaneously; Zeitgleich
Angeblich geheimer Plan von Mächtigen ~ Belief in a secret plot by the powerful == Verschwörungstheorie ~ Conspiracy theory; Verschwörung ~; ~ Conspiracy; Verschwörungsmythos

T m-literary-devices | Welches Stilmittel ist das? | Which figure of speech is it?
Milch macht müde Männer munter ~ Peter Piper picked a peck of pickled peppers == Alliteration; Stabreim
„Das hast du ja toll gemacht!“ (Vase kaputt) ~ “Well done!” (the vase is broken) == Ironie ~ Irony; Sarkasmus ~; ~ Sarcasm
„Ich habe es dir tausendmal gesagt“ ~ “I’ve told you a million times” == Hyperbel ~ Hyperbole; Übertreibung ~; ~ Exaggeration
Bittersüß, offenes Geheimnis ~ Bittersweet, open secret == Oxymoron; Widerspruch ~; ~ Contradiction
Stark wie ein Löwe ~ Strong as a lion == Vergleich ~ Simile; ~ Comparison
Ein Meer von Sorgen, ein Herz aus Stein ~ A sea of troubles, a heart of stone == Metapher ~ Metaphor
Entschlafen statt sterben ~ “Passed away” instead of “died” == Euphemismus ~ Euphemism; Beschönigung; Verharmlosung; Schönfärberei
Der Wind flüstert, die Sonne lacht ~ The wind whispers, the sun smiles == Personifikation ~ Personification; Vermenschlichung
Boing, Wumm, Miau ~ Bang, boom, miaow == Onomatopöie ~ Onomatopoeia; Lautmalerei; Onomatopoesie
„Wer will das schon wissen?“ ~ “Who cares?” == Rhetorische Frage ~ Rhetorical question
Weißer Schimmel, tote Leiche ~ Free gift, added bonus == Pleonasmus ~ Pleonasm; Tautologie ~; ~ Tautology; ~ Redundancy

T m-grammar-clue | Wie heißt das in der Grammatik? | What is it called in grammar?
Schön, groß, blau ~ Beautiful, big, blue == Adjektiv ~ Adjective; Eigenschaftswort; Wiewort
Laufen, denken, sein ~ Run, think, be == Verb; Zeitwort; Tunwort; Tuwort
Haus, Liebe, Hund ~ House, love, dog == Substantiv ~ Noun; Nomen; Hauptwort; Namenwort
Und, aber, weil ~ And, but, because == Konjunktion ~ Conjunction; Bindewort
Ich, du, wir ~ I, you, we == Pronomen ~ Pronoun; Fürwort; Personalpronomen ~; ~ Personal pronoun; persönliches Fürwort
Auf, unter, zwischen ~ On, under, between == Präposition ~ Preposition; Verhältniswort; Vorwort
Der, die, das ~ The, a, an == Artikel ~ Article; Geschlechtswort; Begleiter
„Häuser“ statt „Haus“ ~ “Houses” instead of “house” == Plural; Mehrzahl
Höchste Stufe: am besten ~ Highest degree: the best == Superlativ ~ Superlative; Höchststufe
Wer oder was tut etwas im Satz? ~ Who or what does something in the sentence? == Subjekt ~ Subject; Satzgegenstand
„Geh!“, „Hör auf!“ ~ “Go!”, “Stop it!” == Imperativ ~ Imperative; Befehlsform ~; ~ Command

R m-native-speakers | Ordne die Sprachen nach Zahl der Muttersprachler. | Order the languages by number of native speakers. | 1 = am wenigsten | 1 = fewest
Isländisch ~ Icelandic # 0,35 Mio. ~ 0.35 m
Estnisch ~ Estonian # 1,1 Mio. ~ 1.1 m
Finnisch ~ Finnish # 5 Mio. ~ 5 m
Schwedisch ~ Swedish # 10 Mio. ~ 10 m
Griechisch ~ Greek # 13 Mio. ~ 13 m
Polnisch ~ Polish # 40 Mio. ~ 40 m
Deutsch ~ German # ca. 90 Mio. ~ c. 90 m
Japanisch ~ Japanese # 123 Mio. ~ 123 m
Portugiesisch ~ Portuguese # 240 Mio. ~ 240 m
Englisch ~ English # ca. 380 Mio. ~ c. 380 m
Spanisch ~ Spanish # ca. 480 Mio. ~ c. 480 m

R m-alphabet-size | Ordne die Alphabete nach Zahl der Buchstaben. | Order the alphabets by number of letters. | 1 = am wenigsten | 1 = fewest
Rotokas (Bougainville) # 12
Hawaiisch ~ Hawaiian # 13
Italienisch ~ Italian # 21
Hebräisch ~ Hebrew # 22
Griechisch ~ Greek # 24
Englisch ~ English # 26
Spanisch ~ Spanish # 27
Arabisch ~ Arabic # 28
Russisch ~ Russian # 33
Armenisch ~ Armenian # 38
Khmer (Kambodscha) ~ Khmer (Cambodia) # 74

T m-proverbs-1 | Sprichwörter: Welches Wort fehlt? | Proverbs: which word is missing?
Wer andern eine Grube gräbt, fällt selbst … ~ A bird in the hand is worth two in the … == Hinein ~ Bush; Rein
Morgenstund hat Gold im … ~ The early bird catches the … == Mund ~ Worm
Der Apfel fällt nicht weit vom … ~ The apple never falls far from the … == Stamm ~ Tree
Viele Köche verderben den … ~ Too many cooks spoil the … == Brei ~ Broth
Wer im Glashaus sitzt, soll nicht mit … werfen ~ People in glass houses shouldn’t throw … == Steinen ~ Stones; Steine ~; ~ Stone
Lügen haben kurze … ~ Actions speak louder than … == Beine ~ Words
Wo gehobelt wird, da fallen … ~ You can’t make an omelette without breaking … == Späne ~ Eggs
Übung macht den … ~ Practice makes … == Meister ~ Perfect
Einem geschenkten Gaul schaut man nicht ins … ~ Never look a gift horse in the … == Maul ~ Mouth
Steter Tropfen höhlt den … ~ A rolling stone gathers no … == Stein ~ Moss
Hochmut kommt vor dem … ~ Pride comes before a … == Fall
`);

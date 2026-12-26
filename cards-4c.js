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
T m-animal-idioms | Redensarten: Welches Tier fehlt? | Idioms: which animal is missing?
Die … im Sack kaufen ~ Buy a … in a poke == Katze ~ Pig
Da steppt der … ~ A … in the room (nobody mentions it) == Bär ~ Elephant
Einen … im Hals haben ~ Have a … in your throat == Frosch ~ Frog
Aus einer Mücke einen … machen ~ Straight from the …’s mouth == Elefanten ~ Horse; Elefant
Den … bei den Hörnern packen ~ Take the … by the horns == Stier ~ Bull
Mein Name ist … ~ A … in the headlights == Hase ~ Deer
Mit jemandem ein … rupfen ~ Kill two … with one stone == Hühnchen ~ Birds; Huhn
Zwei … mit einer Klappe schlagen ~ Let the … out of the bag == Fliegen ~ Cat; Fliege
Auf den … kommen ~ Hold your … (be patient) == Hund ~ Horses
Jemandem einen … aufbinden ~ Go on a wild … chase == Bären ~ Goose; Bär
Stur wie ein … ~ Stubborn as a … == Esel ~ Mule; Bock ~; ~ Donkey; Ochse

T m-two-meanings | Ein Wort, zwei Bedeutungen: Welches? | One word, two meanings: which one?
Sitzgelegenheit und Geldinstitut ~ Money house and riverside == Bank
Obst und Leuchtmittel ~ Flying mammal and baseball stick == Birne ~ Bat
Königssitz und Teil der Tür ~ Small animal and computer device == Schloss ~ Mouse
Vogel und Baumaschine ~ Bird and building-site machine == Kran ~ Crane; Kranich
Tanzfest und rundes Spielgerät ~ Round toy and formal dance == Ball
Kleines Pferd und Frisur über der Stirn ~ Dog’s noise and tree’s skin == Pony ~ Bark
Blutstiller und Straßenbelag ~ Part of a clock and part of the body == Pflaster ~ Hand
Teil des Baums und Papier ~ Page of a book and part of a tree == Blatt ~ Leaf
Teil der Wasserleitung und Bauernhoftier ~ Season and metal coil == Hahn ~ Spring
Nadelbaum und Teil des Gesichts ~ Tree and hollow part of the hand == Kiefer ~ Palm
Töpfermaterial und Geräusch ~ Fruit and calendar day == Ton ~ Date

F m-spelling | Ist das Wort richtig geschrieben? | Is the word spelt correctly?
Rhythmus ~ Rhythm == +
Standard ~ Necessary == +
Portemonnaie ~ Accommodation == +
Kommissar ~ Embarrass == +
Atmosphäre ~ Queue == +
Voraussetzung ~ Millennium == +
Addresse ~ Seperate == - ## Adresse ~ separate
Reperatur ~ Definately == - ## Reparatur ~ definitely
Wiederspruch ~ Goverment == - ## Widerspruch ~ government
Entgültig ~ Occured == - ## endgültig ~ occurred
Packet ~ Wierd == - ## Paket ~ weird

T m-book-clue-1 | Welches Buch ist gemeint? | Which book is it?
Mann wacht als riesiges Ungeziefer auf ~ A man wakes up as a giant insect == Die Verwandlung ~ The Metamorphosis; Verwandlung ~; ~ Metamorphosis
Kapitän jagt besessen einen weißen Wal ~ A captain is obsessed with a white whale == Moby-Dick
Ritter kämpft gegen Windmühlen ~ A knight fights windmills == Don Quijote ~ Don Quixote
„Der Große Bruder sieht dich“ ~ “Big Brother is watching you” == 1984; Neunzehnhundertvierundachtzig ~; ~ Nineteen Eighty-Four
Junge vom Asteroiden B 612 und sein Fuchs ~ A boy from asteroid B 612 and a fox == Der kleine Prinz ~ The Little Prince; Kleiner Prinz ~; ~ Little Prince
Gelehrter schließt einen Pakt mit Mephisto ~ A scholar makes a pact with Mephistopheles == Faust
Schweine reißen nach einem Aufstand die Macht an sich ~ Pigs seize power after an uprising == Farm der Tiere ~ Animal Farm
Mörder mit genialer Nase und ohne Eigengeruch ~ A murderer with a brilliant nose and no scent == Das Parfum ~ Perfume; Parfum; Das Parfüm
Jungen stranden ohne Erwachsene auf einer Insel ~ Boys stranded on an island without adults == Herr der Fliegen ~ Lord of the Flies; Der Herr der Fliegen
Symbolforscher und ein Geheimnis im Louvre ~ A symbologist and a secret in the Louvre == Sakrileg ~ The Da Vinci Code; Der Da Vinci Code ~; ~ Da Vinci Code; Da-Vinci-Code
Schiffbrüchiger trifft Freitag ~ A castaway meets Friday == Robinson Crusoe; Robinson

T m-book-clue-2 | Welches Buch ist gemeint? | Which book is it?
24 Jugendliche kämpfen vor Kameras ums Überleben ~ 24 teenagers fight to survive in Panem == Die Tribute von Panem ~ The Hunger Games; Tribute von Panem ~; ~ Hunger Games
Bella liebt einen Vampir ~ Bella falls in love with a vampire == Bis(s) zum Morgengrauen ~ Twilight; Biss zum Morgengrauen; Biss; Bis(s)
Phileas Fogg wettet 20.000 Pfund und bricht auf ~ Phileas Fogg bets £20,000 and sets off == Reise um die Erde in 80 Tagen ~ Around the World in Eighty Days; In 80 Tagen um die Welt ~; ~ Around the World in 80 Days
Mädchen folgt einem weißen Kaninchen ~ A girl follows a white rabbit == Alice im Wunderland ~ Alice in Wonderland
Student erschlägt eine Pfandleiherin ~ A student kills a pawnbroker == Schuld und Sühne ~ Crime and Punishment; Verbrechen und Strafe
Mönch ermittelt im Kloster, 1327 ~ A friar investigates in an abbey, 1327 == Der Name der Rose ~ The Name of the Rose; Name der Rose ~; ~ Name of the Rose
Zwei Liebende aus verfeindeten Familien in Verona ~ Lovers from feuding families in Verona == Romeo und Julia ~ Romeo and Juliet
Bilbo, 13 Zwerge und der Schatz eines Drachen ~ Bilbo, 13 dwarves and a dragon’s treasure == Der Hobbit ~ The Hobbit; Hobbit; Der kleine Hobbit
„Graue Herren“ stehlen den Menschen die Zeit ~ Grey men steal people’s time == Momo
Mr. Darcy und Elizabeth Bennet ~ Mr Darcy and Elizabeth Bennet == Stolz und Vorurteil ~ Pride and Prejudice
Bücher werden verbrannt, Feuerwehrmann Montag ~ Firemen burn books, Guy Montag == Fahrenheit 451

T m-author-clue | Literatur: Wer ist gemeint? | Literature: who is it?
Schrieb „Hamlet“ und „Macbeth“ ~ Wrote “Hamlet” and “Macbeth” == William Shakespeare; Shakespeare
„Queen of Crime“ mit 66 Krimis ~ Queen of crime with 66 detective novels == Agatha Christie; Christie
Horror aus Maine: „Es“, „Shining“, „Carrie“ ~ Horror from Maine: “It”, “The Shining”, “Carrie” == Stephen King
Versicherungsangestellter aus Prag, „Der Process“ ~ Insurance clerk from Prague, “The Trial” == Franz Kafka; Kafka
Fischte auf Kuba und liebte Daiquiris ~ Fished in Cuba and loved daiquiris == Ernest Hemingway; Hemingway
Aus Nantes, schickte Kapitän Nemo unter Wasser ~ Nantes-born author who sent Nemo under the sea == Jules Verne; Verne
Schwedin, erfand Pippi und Michel ~ Swedish creator of Pippi Longstocking == Astrid Lindgren; Lindgren
Ire, wegen seiner Liebe in Haft, „Dorian Gray“ ~ Irish wit jailed for his love, “Dorian Gray” == Oscar Wilde; Wilde
Dichterfürst in Weimar ~ Poet of Weimar, “The Sorrows of Young Werther” == Johann Wolfgang von Goethe; Goethe; J. W. von Goethe; Johann Wolfgang Goethe
Kolumbianer, „Hundert Jahre Einsamkeit“ ~ Colombian, “One Hundred Years of Solitude” == Gabriel García Márquez; García Márquez; Marquez; Márquez; Garcia Marquez
Alleinerziehend in Edinburgh, schrieb im Café ~ Single mother who wrote in Edinburgh cafés == J. K. Rowling; Rowling; Joanne K. Rowling; Joanne Rowling; JK Rowling

T m-author-countries | Aus welchem heutigen Land stammt die Schriftstellerin bzw. der Schriftsteller? | Which present-day country is the writer from?
Franz Kafka == Tschechien ~ Czechia; Tschechische Republik ~; ~ Czech Republic
Isabel Allende == Chile; Peru
Umberto Eco == Italien ~ Italy; Italia
Astrid Lindgren == Schweden ~ Sweden; Sverige
Oscar Wilde == Irland ~ Ireland; Republik Irland ~; ~ Republic of Ireland; Éire
Jane Austen == England; Großbritannien ~; ~ Great Britain; Vereinigtes Königreich ~; ~ United Kingdom; ~ UK; GB; ~ Britain
Margaret Atwood == Kanada ~ Canada; Québec ~; ~ Quebec
Hans Christian Andersen == Dänemark ~ Denmark; Danmark
Elena Ferrante == Italien ~ Italy; Italia
Orhan Pamuk == Türkei ~ Turkey; Türkiye
Jorge Luis Borges == Argentinien ~ Argentina

T m-kids-book-heroes | Kinderbücher: Wer ist gemeint? | Children’s books: who is it?
Holzpuppe, deren Nase beim Lügen wächst ~ Wooden puppet whose nose grows when it lies == Pinocchio
Junge, der nie erwachsen wird ~ Boy who never grows up == Peter Pan; Pan
Bär liebt Honig und wohnt im Hundertmorgenwald ~ Honey-loving bear of the Hundred Acre Wood == Winnie Puuh ~ Winnie-the-Pooh; Pu der Bär ~; ~ Winnie the Pooh; Puuh; Pu ~; ~ Pooh
Mädchen auf der Alm mit Geißenpeter ~ Girl in the Swiss Alps with Peter the goatherd == Heidi
Bär aus Peru, mag Orangenmarmelade ~ Bear from Peru who loves marmalade == Paddington; Paddington Bär ~; ~ Paddington Bear
Stärkstes Mädchen der Welt ~ Strongest girl in the world == Pippi Langstrumpf ~ Pippi Longstocking; Pippi
Weiße Trollfamilie aus Finnland ~ White troll family from Finland == Mumins ~ Moomins; Die Mumins ~; ~ The Moomins; Mumin ~; ~ Moomin
Magisches Kindermädchen mit Regenschirm ~ Magical nanny with an umbrella == Mary Poppins
Wolfsjunge im indischen Dschungel ~ Boy raised by wolves in the Indian jungle == Mogli ~ Mowgli
Findet eine goldene Eintrittskarte im Schokoriegel ~ Boy who finds a golden ticket to a factory == Charlie Bucket; Charlie
Jagt mit Freunden einen Dieb durch Berlin ~ Berlin boy who chases a thief with his friends == Emil; Emil Tischbein; Emil und die Detektive ~; ~ Emil and the Detectives

T m-detectives | Welcher Detektiv bzw. welche Ermittlerin ist gemeint? | Which detective is it?
Baker Street 221b, Geige und Pfeife ~ 221B Baker Street, violin and pipe == Sherlock Holmes
Belgier mit gezwirbeltem Schnurrbart ~ Belgian with a waxed moustache == Hercule Poirot; Poirot
Strickende alte Dame in St. Mary Mead ~ Knitting old lady of St Mary Mead == Miss Marple; Jane Marple
Pariser Kommissar mit Pfeife, von Simenon ~ Paris police inspector by Simenon == Jules Maigret; Maigret; Kommissar Maigret
„Ich hätte da noch eine Frage“, Trenchcoat ~ “Just one more thing”, raincoat == Columbo; Inspektor Columbo
Schwede aus Ystad, von Henning Mankell ~ Swede from Ystad, by Henning Mankell == Kurt Wallander; Wallander
Kommissar in Venedig, von Donna Leon ~ Commissario in Venice, by Donna Leon == Guido Brunetti; Brunetti; Commissario Brunetti
Professor aus Harvard, Romane von Dan Brown ~ Harvard professor in Dan Brown’s novels == Robert Langdon; Langdon
Hackerin aus Schweden mit Drachentattoo ~ Swedish hacker with a dragon tattoo == Lisbeth Salander; Salander; Lisbeth
Sizilianer, isst gern gut, von Andrea Camilleri ~ Sicilian gourmet, by Andrea Camilleri == Salvo Montalbano; Montalbano
Hawaiihemd, Schnurrbart, Ferrari ~ Hawaiian shirt, moustache, Ferrari == Thomas Magnum; Magnum

T m-literary-terms | Literatur: Welcher Begriff ist gemeint? | Literature: which term is it?
Eigene Lebensgeschichte ~ The story of one’s own life == Autobiografie ~ Autobiography; Memoiren ~; ~ Memoir; ~ Memoirs
Geschichte mit Tieren und einer Moral ~ A story with animals and a moral == Fabel ~ Fable
Bühnenstück mit schlimmem Ende ~ A play that ends badly == Tragödie ~ Tragedy; Trauerspiel; Drama
Gruppe von Zeilen in einem Gedicht ~ A group of lines in a poem == Strophe ~ Stanza; ~ Verse
Text auf dem Grabstein ~ Text on a gravestone == Epitaph; Grabinschrift ~; ~ Inscription; Inschrift; Grabspruch
Schlussteil nach dem Ende der Geschichte ~ Closing section after the end of a novel == Epilog ~ Epilogue; Nachwort ~; ~ Afterword; Nachspiel
Buch nur aus Post, z. B. Goethes „Werther“ ~ A novel made up of letters == Briefroman ~ Epistolary novel; ~ Epistolary
Steht hinten auf dem Buch und soll neugierig machen ~ Short text on the back cover == Klappentext ~ Blurb; ~ Synopsis
Hauptfigur ~ Main character == Protagonist; Held ~; ~ Hero; Protagonistin
Unerlaubtes Abschreiben ~ Copying someone else’s work == Plagiat ~ Plagiarism
Böse Welt der Zukunft, Gegenteil der Utopie ~ A terrible future world, the opposite of utopia == Dystopie ~ Dystopia

T m-book-figures | Aus welchem Buch oder Theaterstück kennt man die Figur? | Which book or play is the character from?
Ophelia == Hamlet
Shylock == Der Kaufmann von Venedig ~ The Merchant of Venice; Kaufmann von Venedig ~; ~ Merchant of Venice
Long John Silver == Die Schatzinsel ~ Treasure Island
Heathcliff == Sturmhöhe ~ Wuthering Heights
Daisy Buchanan == Der große Gatsby ~ The Great Gatsby; Gatsby
Quasimodo == Der Glöckner von Notre-Dame ~ The Hunchback of Notre Dame; Glöckner ~; ~ Hunchback; Notre-Dame; Notre-Dame von Paris ~
Van Helsing == Dracula
Atticus Finch == Wer die Nachtigall stört ~ To Kill a Mockingbird; Gehe hin, stelle einen Wächter ~; ~ Go Set a Watchman
Scarlett O’Hara == Vom Winde verweht ~ Gone with the Wind
D’Artagnan == Die drei Musketiere ~ The Three Musketeers; Musketiere ~; ~ Musketeers; Drei Musketiere ~; ~ Three Musketeers
Penelope == Die Odyssee ~ The Odyssey; Odyssee ~; ~ Odyssey

F m-nobel-literature | Hat die Person den Literaturnobelpreis bekommen? | Did the person win the Nobel Prize in Literature?
Bob Dylan == + ## 2016
Ernest Hemingway == + ## 1954
Thomas Mann == + ## 1929
Gabriel García Márquez == + ## 1982
Günter Grass == + ## 1999
Winston Churchill == + ## 1953
Toni Morrison == + ## 1993
Franz Kafka == -
Leo Tolstoi ~ Leo Tolstoy == -
J. K. Rowling == -
James Joyce == -

F m-stephen-king | Ist es ein Buch von Stephen King? | Is it a book by Stephen King?
Es ~ It == +
Shining ~ The Shining == +
Friedhof der Kuscheltiere ~ Pet Sematary == +
Carrie == +
Sie ~ Misery == +
The Green Mile == +
Das Schweigen der Lämmer ~ The Silence of the Lambs == - ## Thomas Harris
Der Exorzist ~ The Exorcist == - ## William Peter Blatty
Rosemaries Baby ~ Rosemary’s Baby == - ## Ira Levin
Die Vögel ~ The Birds == - ## Daphne du Maurier
Jurassic Park == - ## Michael Crichton

R m-books-published | Ordne die Bücher nach Erscheinen. | Order the books by publication. | 1 = am frühesten | 1 = earliest
Don Quijote (Teil 1) ~ Don Quixote (part one) # 1605
Robinson Crusoe # 1719
Frankenstein # 1818
Moby-Dick # 1851
Dracula # 1897
Mord im Orient-Express ~ Murder on the Orient Express # 1934
Der kleine Prinz ~ The Little Prince # 1943
Lolita # 1955
Der Name der Rose ~ The Name of the Rose # 1980
Harry Potter und der Stein der Weisen ~ Harry Potter and the Philosopher’s Stone # 1997
Die Tribute von Panem ~ The Hunger Games # 2008

R m-authors-born | Ordne nach Geburtsjahr. | Order by year of birth. | 1 = am frühesten | 1 = earliest
Homer # 8. Jh. v. Chr. ~ 8th century BC
Dante Alighieri # 1265
Miguel de Cervantes # 1547
William Shakespeare # 1564
Johann Wolfgang von Goethe # 1749
Jane Austen # 1775
Charles Dickens # 1812
Mark Twain # 1835
Franz Kafka # 1883
Astrid Lindgren # 1907
Stephen King # 1947

N m-book-titles-numbers | Welche Zahl fehlt im Titel? | Which number is missing from the title?
Ali Baba und die … Räuber ~ Ali Baba and the … Thieves == 40
… Jahre Einsamkeit ~ … Years of Solitude == 100
Fahrenheit … == 451
Catch-… == 22
Schlachthof … ~ Slaughterhouse-… == 5
Die … Musketiere ~ The … Musketeers == 3
…000 Meilen unter dem Meer ~ … Thousand Leagues Under the Seas == 20
Harry Potter: Gleis … ¾ ~ Harry Potter: Platform … ¾ == 9
Der Wolf und die … Geißlein ~ The Wolf and the … Young Goats == 7
… (Roman von George Orwell) ~ … (novel by George Orwell) == 1984
Shades of Grey: … Schatten ~ … Shades of Grey == 50

T m-german-literature | Deutschsprachige Bücher: Welches ist gemeint? | German-language books: which one is it?
Oskar Matzerath hört mit drei Jahren auf zu wachsen ~ Oskar Matzerath stops growing at the age of three == Die Blechtrommel ~ The Tin Drum; Blechtrommel
Lübecker Kaufmannsfamilie verfällt ~ Decline of a Lübeck merchant family == Buddenbrooks; Die Buddenbrooks ~; ~ The Buddenbrooks
Unglücklich verliebter Briefschreiber, Goethe ~ Unhappy letter writer, by Goethe == Die Leiden des jungen Werthers ~ The Sorrows of Young Werther; Werther; Die Leiden des jungen Werther
Apache und Old Shatterhand ~ Apache chief and Old Shatterhand == Winnetou
Hitler wacht 2011 in Berlin auf ~ Hitler wakes up in Berlin in 2011 == Er ist wieder da ~ Look Who’s Back
Zwei Jungen fahren im Lada in die Walachei ~ Two boys drive off in a stolen Lada == Tschick ~ Why We Took the Car
Gauß und Humboldt, von Daniel Kehlmann ~ Gauss and Humboldt, by Daniel Kehlmann == Die Vermessung der Welt ~ Measuring the World; Vermessung der Welt
Zwei Lausbuben und sieben Streiche ~ Two boys and seven pranks == Max und Moritz ~ Max and Moritz
Analphabetin und ein Schüler ~ An illiterate woman and a schoolboy == Der Vorleser ~ The Reader; Vorleser
Harry Haller, halb Mensch, halb Tier ~ Harry Haller, half man, half beast == Der Steppenwolf ~ Steppenwolf
Klaut Großmutters Kaffeemühle, trägt sieben Messer ~ Steals Grandmother’s coffee mill, carries seven knives == Räuber Hotzenplotz ~ The Robber Hotzenplotz; Hotzenplotz; Der Räuber Hotzenplotz

T m-painter-clue | Kunst: Wer ist gemeint? | Art: who is it?
Schnitt sich ein Stück vom Ohr ab ~ Cut off part of his own ear == Vincent van Gogh
Malte die Decke der Sixtinischen Kapelle ~ Painted the Sistine Chapel ceiling == Michelangelo; Michelangelo Buonarroti
Mitbegründer des Kubismus aus Málaga ~ Co-founder of Cubism, from Málaga == Pablo Picasso; Picasso
Malte Suppendosen und druckte Marilyn in Serie ~ Painted soup cans and printed rows of Marilyns == Andy Warhol; Warhol
Anonymer Straßenkünstler aus Bristol ~ Anonymous street artist from Bristol == Banksy
Malte in Giverny seinen Garten ~ Painted his garden at Giverny == Claude Monet; Monet
Goldener „Kuss“ aus Wien ~ Golden “Kiss” from Vienna == Gustav Klimt; Klimt
Verpackte den Reichstag, mit Jeanne-Claude ~ Wrapped the Reichstag with Jeanne-Claude == Christo; Christo und Jeanne-Claude ~; ~ Christo and Jeanne-Claude
Nürnberger, zeichnete Hase und betende Hände ~ Nuremberg artist of a hare and praying hands == Albrecht Dürer; Dürer; Durer
Wiener, der gerade Linien hasste ~ Viennese who hated straight lines == Friedensreich Hundertwasser; Hundertwasser
Japanerin, malt alles voller Punkte ~ Japanese artist who covers everything in dots == Yayoi Kusama; Kusama

T m-famous-paintings | Welches Kunstwerk ist gemeint? | Which work of art is it?
Geheimnisvolles Lächeln hinter Panzerglas ~ Mysterious smile behind bulletproof glass == Mona Lisa; Gioconda; La Gioconda
Figur mit aufgerissenem Mund auf einer Brücke ~ Figure with open mouth on a bridge == Der Schrei ~ The Scream; Schrei ~; ~ Scream
Jesus und zwölf Jünger an einer Tafel in Mailand ~ Jesus and twelve disciples at a table in Milan == Das Abendmahl ~ The Last Supper; Das letzte Abendmahl ~; ~ Last Supper; Abendmahl
Zerlaufende Uhren am Strand ~ Melting clocks on a beach == Die Beständigkeit der Erinnerung ~ The Persistence of Memory; Die zerrinnende Zeit ~; Die weichen Uhren ~; ~ Soft Watches
Nackte Göttin steht in einer Muschel ~ A goddess stands in a shell == Die Geburt der Venus ~ The Birth of Venus; Geburt der Venus ~; ~ Birth of Venus
Bomben auf eine baskische Stadt, 3,5 × 7,8 m ~ Bombs on a Basque town, 3.5 × 7.8 m == Guernica
Nächtliche Bar mit drei Gästen, New York ~ Late-night diner with three customers == Nighthawks; Nachtschwärmer
Bauer mit Heugabel und Frau vor dem Haus ~ Farmer with a pitchfork beside a woman == American Gothic
Blauer Turban, Blick über die Schulter, von Vermeer ~ Blue turban, a look over the shoulder, by Vermeer == Das Mädchen mit dem Perlenohrring ~ Girl with a Pearl Earring; Mädchen mit Perlenohrring ~; ~ The Girl with the Pearl Earring; Das Mädchen mit dem Perlenohrgehänge
Tabakspfeife mit einem Satz darunter ~ A pipe with a sentence beneath it == Der Verrat der Bilder ~ The Treachery of Images; Das ist keine Pfeife ~; ~ This Is Not a Pipe; Dies ist keine Pfeife; Ceci n’est pas une pipe
Mit Klebeband an der Wand: Frucht für 6 Mio. Dollar ~ Fruit taped to a wall, sold for $6 million == Comedian; Banane ~; ~ Banana; Die Banane

T m-sculptures | Wer schuf das Werk? | Who created the work?
David (Florenz) ~ David (Florence) == Michelangelo; Michelangelo Buonarroti
Der Denker ~ The Thinker == Auguste Rodin; Rodin
Nanas (bunte, runde Frauen) ~ Nanas (round, colourful women) == Niki de Saint Phalle; Saint Phalle; De Saint Phalle
Balloon Dog == Jeff Koons; Koons
Maman (Riesenspinne) ~ Maman (giant spider) == Louise Bourgeois; Bourgeois
L’Homme qui marche (Der Schreitende) ~ Walking Man == Alberto Giacometti; Giacometti
Fountain (Urinal, 1917) ~ Fountain (urinal, 1917) == Marcel Duchamp; Duchamp
Hai in Formaldehyd ~ Shark in formaldehyde == Damien Hirst; Hirst
Hummertelefon ~ Lobster Telephone == Salvador Dalí; Dalí; Dali
Love is in the Bin (geschreddertes Bild) ~ Love Is in the Bin (shredded picture) == Banksy
Fettecke (Düsseldorf) ~ Fat Corner (Düsseldorf) == Joseph Beuys; Beuys

C m-art-styles | Zu welchem Stil gehört der Künstler vor allem? | Which style is the artist mainly known for?
ch: r | Renaissance | Renaissance
ch: i | Impressionismus | Impressionism
ch: s | Surrealismus | Surrealism
ch: p | Pop-Art | Pop art
Leonardo da Vinci == r
Claude Monet == i
Salvador Dalí == s
Andy Warhol == p
René Magritte == s
Roy Lichtenstein == p
Raffael ~ Raphael == r
Pierre-Auguste Renoir == i
Max Ernst == s
Sandro Botticelli == r
Edgar Degas == i

T m-artist-countries | Aus welchem Land stammt die Künstlerin bzw. der Künstler? | Which country is the artist from?
Vincent van Gogh == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Edvard Munch == Norwegen ~ Norway; Norge
Frida Kahlo == Mexiko ~ Mexico; México
Francisco de Goya == Spanien ~ Spain; Königreich Spanien ~; España
René Magritte == Belgien ~ Belgium; Belgique; België
Egon Schiele == Österreich ~ Austria; Republik Österreich ~
Paul Klee == Schweiz ~ Switzerland; Suisse; Svizzera; Deutschland ~; ~ Germany
Katsushika Hokusai == Japan; Nippon
Ai Weiwei == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Fernando Botero == Kolumbien ~ Colombia; Columbia
Caravaggio == Italien ~ Italy; Italia

T m-art-terms | Kunst: Welcher Begriff ist gemeint? | Art: which term is it?
Bild aus vielen kleinen bunten Steinchen ~ Picture made of many small coloured stones == Mosaik ~ Mosaic
Malerei auf feuchtem Putz ~ Painting on wet plaster == Fresko ~ Fresco
Gemälde von Obst, Blumen und Krügen ~ Painting of fruit, flowers and jugs == Stillleben ~ Still life
Rembrandt und Frida Kahlo malten davon Dutzende ~ Rembrandt and Frida Kahlo painted dozens of these == Selbstporträt ~ Self-portrait; Selbstbildnis
Zusammengeklebt aus Papier und Zeitungen ~ Glued together from paper and newspapers == Collage; Kollage
Gestell für die Leinwand ~ Stand that holds the canvas == Staffelei ~ Easel
Darstellung eines unbekleideten Menschen ~ Artwork showing an unclothed person == Akt ~ Nude; Aktbild ~; ~ Naked; Aktmalerei
Wandbilder aus der Sprühdose ~ Wall pictures from a spray can == Graffiti; Graffito; ~ Street art; Street Art
Brett zum Mischen der Farben ~ Board for mixing paints == Palette; Farbpalette
Faltkunst aus Japan ~ Japanese art of folding == Origami
Bild aus drei aufklappbaren Teilen, oft auf Altären ~ Three-panel picture, often on an altar == Triptychon ~ Triptych; Flügelaltar; Dreiflügelaltar

T m-myth-people | Griechische Sagen: Wer ist gemeint? | Greek legends: who is it?
Rollt ewig einen Stein den Berg hinauf ~ Forever rolls a stone uphill == Sisyphos ~ Sisyphus
Flog mit Wachsflügeln zu nah an die Sonne ~ Flew too close to the sun on wax wings == Ikarus ~ Icarus; Ikaros
Nur an der Ferse verwundbar ~ Vulnerable only at the heel == Achill ~ Achilles; Achilleus
Irrte zehn Jahre über das Meer nach Ithaka ~ Wandered the seas for ten years to reach Ithaca == Odysseus; Ulysses; Ulixes
Verliebte sich in sein eigenes Spiegelbild ~ Fell in love with his own reflection == Narziss ~ Narcissus; Narkissos
Öffnete eine Büchse voller Übel ~ Opened a jar full of evils == Pandora
Stahl den Göttern das Feuer ~ Stole fire from the gods == Prometheus
Erledigte zwölf Aufgaben ~ Completed twelve labours == Herakles ~ Heracles; Herkules ~; ~ Hercules
Ihr Blick verwandelt in Stein ~ Her gaze turns people to stone == Medusa; Gorgone ~; ~ Gorgon
Alles, was er berührte, wurde zu Gold ~ Everything he touched turned to gold == Midas; König Midas ~; ~ King Midas
Trägt den Himmel auf den Schultern ~ Carries the heavens on his shoulders == Atlas

T m-norse-myths | Nordische Sagen: Wie heißt es? | Norse mythology: what is it called?
Halle der gefallenen Krieger ~ Hall of the fallen warriors == Walhall ~ Valhalla; Walhalla
Weltuntergang ~ The end of the world == Ragnarök; Ragnarok; Götterdämmerung ~; ~ Twilight of the Gods
Hammer des Donnergottes ~ Hammer of the god of thunder == Mjölnir; Mjolnir; Mjöllnir
Weltenbaum ~ The world tree == Yggdrasil; Weltesche
Achtbeiniges Pferd ~ Eight-legged horse == Sleipnir
Schlange, die die Erde umspannt ~ Serpent that circles the Earth == Midgardschlange ~ Jörmungandr; ~ Midgard Serpent; Jormungand ~; ~ Jormungandr
Riesiger, gefesselter Wolf ~ Giant chained wolf == Fenriswolf ~ Fenrir; Fenris ~
Botinnen, die Gefallene vom Schlachtfeld holen ~ Women who fetch the fallen from battle == Walküren ~ Valkyries; Walküre ~; ~ Valkyrie
Regenbogenbrücke zu den Göttern ~ Rainbow bridge to the gods == Bifröst; Bifrost
Heimat der Götter ~ Home of the gods == Asgard
Liebling der Götter, durch einen Mistelzweig getötet ~ Beloved god killed by mistletoe == Balder ~ Baldr; Baldur

T m-holidays-clue | Welcher Feiertag oder Brauch ist gemeint? | Which holiday or custom is it?
Bemalte Totenköpfe in Mexiko, 2. November ~ Painted skulls in Mexico, 2 November == Tag der Toten ~ Day of the Dead; Día de Muertos; Dia de los Muertos; ~ Día de los Muertos; Allerseelen ~; ~ All Souls’ Day
Truthahn und Football in den USA, November ~ Turkey and football in the USA, November == Thanksgiving; Erntedankfest; ~ Thanksgiving Day
Grünes Bier für Irlands Schutzheiligen ~ Green beer for Ireland’s patron saint == St. Patrick’s Day ~ St Patrick’s Day; St. Patricks Day; Patrick’s Day ~; ~ Saint Patrick’s Day
Viel Süßes und Besuche, sobald der Ramadan vorbei ist ~ Sweets and visits as soon as Ramadan is over == Zuckerfest ~ Eid al-Fitr; Eid; Fest des Fastenbrechens; Fastenbrechen; Ramadanfest; Bayram
Hinduistisches Fest mit Farbpulver im Frühling ~ Hindu spring festival of coloured powder == Holi; Holi-Fest ~; ~ Festival of Colours
Lichterfest der Hindus im Herbst ~ Hindu festival of lights in autumn == Diwali; Divali; Deepavali
Acht Lichter und ein Helferlicht, Dreidel, Krapfen ~ Eight nights, a dreidel and doughnuts == Chanukka ~ Hanukkah; ~ Chanukah; Lichterfest
Verkleidete Kinder fordern „Süßes oder Saures“ ~ Children in costume shout “Trick or treat” == Halloween; Reformationstag; Reformation Day
Liebende schenken Rosen, 14. Februar ~ Lovers give roses, 14 February == Valentinstag ~ Valentine’s Day; ~ Saint Valentine’s Day
Schornsteinfeger, Blei und Böller ~ Fireworks and good resolutions == Silvester ~ New Year’s Eve; Neujahr ~; ~ New Year; ~ New Year’s; Jahreswechsel
Wer dich heute anlügt, darf das ~ Newspapers print made-up stories on this day == 1. April ~ April Fools’ Day; Erster April ~; ~ 1 April; Aprilscherz ~; ~ April Fools; ~ April 1

T m-religion-clue | Religion: Was ist gemeint? | Religion: what is it?
Heiliges Buch des Islams ~ Holy book of Islam == Koran ~ Quran; Qur’an ~
Pilgerziel mit der Kaaba ~ Pilgrimage city with the Kaaba == Mekka ~ Mecca
Gotteshaus der Juden ~ Jewish house of worship == Synagoge ~ Synagogue
Turm einer Moschee ~ Tower of a mosque == Minarett ~ Minaret
Wiedergeburt der Seele in einem neuen Körper ~ Rebirth of the soul in a new body == Reinkarnation ~ Reincarnation; Seelenwanderung
Erlösung im Buddhismus ~ State of release in Buddhism == Nirwana ~ Nirvana; Erleuchtung ~; ~ Enlightenment
Wahl des Papstes hinter verschlossenen Türen ~ Election of a pope behind closed doors == Konklave ~ Conclave
Jüdischer Ruhetag ~ Jewish day of rest == Sabbat ~ Sabbath; Schabbat ~; ~ Shabbat; Samstag ~; ~ Saturday
Nahrungsregeln im Judentum: erlaubt ~ Allowed under Jewish food laws == Koscher ~ Kosher
Glaubt, dass es keinen Gott gibt ~ Someone who believes there is no god == Atheist; Atheismus ~; ~ Atheism
Kreislauf: gute und böse Taten wirken zurück ~ Good and bad deeds come back to you == Karma

F m-andersen | Ist es ein Märchen von Hans Christian Andersen? | Is it a tale by Hans Christian Andersen?
Die kleine Meerjungfrau ~ The Little Mermaid == +
Die Prinzessin auf der Erbse ~ The Princess and the Pea == +
Des Kaisers neue Kleider ~ The Emperor’s New Clothes == +
Das hässliche Entlein ~ The Ugly Duckling == +
Die Schneekönigin ~ The Snow Queen == +
Däumelinchen ~ Thumbelina == +
Das Mädchen mit den Schwefelhölzern ~ The Little Match Girl == +
Rapunzel == - ## Brüder Grimm ~ Brothers Grimm
Rotkäppchen ~ Little Red Riding Hood == - ## Perrault, Brüder Grimm ~ Perrault, Brothers Grimm
Der gestiefelte Kater ~ Puss in Boots == - ## Perrault
Pinocchio == - ## Carlo Collodi

F m-art-facts | Kunst: Stimmt das? | Art: is it true?
Die Mona Lisa wurde 1911 gestohlen ~ The Mona Lisa was stolen in 1911 == +
Van Gogh verkaufte zu Lebzeiten Tausende Bilder ~ Van Gogh sold thousands of paintings in his lifetime == - ## kaum eines ~ hardly any
Griechische Statuen waren ursprünglich bunt bemalt ~ Greek statues were originally painted in colour == +
Banksys Bild schredderte sich bei der Auktion ~ A Banksy picture shredded itself at auction == +
Im Louvre hängt Leonardos „Abendmahl“ ~ Leonardo’s “Last Supper” hangs in the Louvre == - ## Mailand ~ Milan
Früher gab es bei Olympia Medaillen für Kunst ~ There were once Olympic medals for art == + ## 1912–1948
Die „Sixtinische Kapelle“ steht in Florenz ~ The Sistine Chapel is in Florence == - ## Vatikan ~ Vatican
Dalí entwarf das Logo von Chupa Chups ~ Dalí designed the Chupa Chups logo == +
Picasso war Franzose ~ Picasso was French == - ## Spanier ~ Spanish
Aus Mumien stellte man früher braune Farbe her ~ Mummies were once ground up to make brown paint == + ## Mumienbraun ~ mummy brown
Beethoven malte die „Nachtwache“ ~ Beethoven painted “The Night Watch” == - ## Rembrandt

F m-superstitions | Bringt es in der jeweiligen Kultur Unglück? | Is it considered bad luck there?
Die Zahl 4 in China ~ The number 4 in China == + ## klingt wie „Tod“ ~ sounds like “death”
Die Zahl 17 in Italien ~ The number 17 in Italy == +
Ein zerbrochener Spiegel ~ A broken mirror == +
Unter einer Leiter durchgehen ~ Walking under a ladder == +
„Macbeth“ im Theater laut sagen (England) ~ Saying “Macbeth” in a theatre (England) == +
Dienstag, der 13., in Spanien ~ Tuesday the 13th in Spain == +
Die Zahl 8 in China ~ The number 8 in China == - ## Glückszahl ~ lucky number
Ein vierblättriges Kleeblatt ~ A four-leaf clover == -
Eine Winkekatze in Japan ~ A beckoning cat in Japan == -
Ein Hufeisen über der Tür ~ A horseshoe over the door == -
Zwölf Trauben zu Neujahr in Spanien ~ Twelve grapes at New Year in Spain == -

F m-unesco | Ist es immaterielles Kulturerbe der UNESCO? | Is it on UNESCO’s intangible heritage list?
Karaoke == -
Pizzabacken in Neapel ~ Neapolitan pizza-making == +
Tango == +
Baguette ~ The French baguette == +
Finnische Saunakultur ~ Finnish sauna culture == +
Flamenco == +
Spanische Hofreitschule ~ Spanish Riding School in Vienna == +
Reggae == +
Borschtsch in der Ukraine ~ Ukrainian borscht == +
Oktoberfest ~ Oktoberfest in Munich == -
Halloween == -

R m-paintings-year | Ordne die Kunstwerke nach Entstehung. | Order the works of art by date. | 1 = am frühesten | 1 = earliest
Höhlenmalereien von Lascaux ~ Lascaux cave paintings # ca. 17.000 v. Chr. ~ c. 17,000 BC
Büste der Nofretete ~ Bust of Nefertiti # ca. 1340 v. Chr. ~ c. 1340 BC
Venus von Milo ~ Venus de Milo # ca. 130 v. Chr. ~ c. 130 BC
Mona Lisa # 1503
Das Mädchen mit dem Perlenohrring ~ Girl with a Pearl Earring # 1665
Die Freiheit führt das Volk ~ Liberty Leading the People # 1830
Sternennacht ~ The Starry Night # 1889
Der Kuss (Klimt) ~ The Kiss (Klimt) # 1908
Guernica # 1937
Campbell-Suppendosen ~ Campbell’s Soup Cans # 1962
Verhüllter Reichstag ~ Wrapped Reichstag # 1995

N m-culture-numbers | Religion und Sagen: Wie viele? | Religion and legends: how many?
Gebote im Alten Testament (Tafeln) ~ Commandments given to Moses == 10
Apostel Jesu ~ Apostles of Jesus == 12
Aufgaben des Herakles ~ Labours of Heracles == 12
Evangelien im Neuen Testament ~ Gospels in the New Testament == 4
Säulen des Islams ~ Pillars of Islam == 5
Kerzen am Adventskranz ~ Candles on an Advent wreath == 4
Tage der Schöpfung (mit Ruhetag) ~ Days of creation, including the day of rest == 7
Tage der Fastenzeit (ohne Sonntage) ~ Days of Lent (without Sundays) == 40
Köpfe des Höllenhunds Zerberus ~ Heads of the hellhound Cerberus == 3
Nächte in „Tausendundeine Nacht“ ~ Nights in the “Arabian Nights” (full number) == 1001
Silberlinge für den Verrat des Judas ~ Pieces of silver paid to Judas == 30

T m-architecture | Bauwerke: Welcher Bauteil ist gemeint? | Buildings: which part is it?
Runde Haube, z. B. auf dem Petersdom ~ Round roof, as on St Peter’s Basilica == Kuppel ~ Dome; ~ Cupola
Hohe, runde Stützen griechischer Tempel ~ Tall, round supports of Greek temples == Säule ~ Column; Säulen ~; ~ Columns; ~ Pillar; ~ Pillars
Vorderseite eines Hauses ~ Front of a building == Fassade ~ Facade
Kleiner Vorsprung mit Geländer, z. B. bei Julia ~ Railed platform, like Juliet’s == Balkon ~ Balcony
Fratzen an Notre-Dame, aus denen Regen läuft ~ Grotesque water spouts on Notre-Dame == Wasserspeier ~ Gargoyle; ~ Gargoyles
Ganz oben im Haus, voller Kisten und Staub ~ Top of the house, full of boxes and dust == Dachboden ~ Attic; Speicher ~; ~ Loft; Estrich; Mansarde ~; ~ Garret; Dachgeschoss
Zugang zur Burg, den man hochziehen kann ~ Castle entrance that can be raised == Zugbrücke ~ Drawbridge
Glockenturm einer Kirche, in Venedig freistehend ~ Free-standing bell tower in Italy == Campanile; Kirchturm ~; ~ Steeple
Unterirdische Gewölbe mit Gräbern in Rom und Paris ~ Underground burial tunnels in Rome and Paris == Katakomben ~ Catacombs; Katakombe ~; ~ Catacomb; Krypta ~; ~ Crypt; Gruft
Buntes, rundes Kirchenfenster, z. B. in Chartres ~ Round stained glass in church, as in Chartres == Rosette ~ Rose window; Fensterrose ~; Rosenfenster; Rose
Führt im Turm im Kreis nach oben ~ Takes you up a tower in circles == Wendeltreppe ~ Spiral staircase; ~ Spiral stairs; ~ Winding staircase

T m-garments | Welches Kleidungsstück ist gemeint? | Which item of clothing is it?
Rock der Schotten ~ Skirt worn by Scotsmen == Kilt; Schottenrock
Japanisches Gewand mit breitem Gürtel ~ Japanese robe with a wide sash == Kimono; Yukata
Fünf Meter Stoff, von Inderinnen gewickelt ~ Five metres of cloth wrapped by Indian women == Sari; ~ Saree
Zweiteiler, benannt nach einem Atoll ~ Two-piece named after an atoll == Bikini
Decke mit Loch für den Kopf, aus Südamerika ~ Blanket with a hole for the head, South America == Poncho
Breitkrempiger Hut aus Mexiko ~ Wide-brimmed Mexican hat == Sombrero
Alpenkleid mit Schürze und Mieder ~ Alpine dress with an apron and bodice == Dirndl; Trachtenkleid; Tracht
Abendanzug von James Bond ~ James Bond’s evening suit == Smoking ~ Tuxedo; ~ Dinner jacket; Dinnerjacket ~; ~ Dinner suit; ~ Tux; ~ Black tie
Schnürt die Taille ein ~ Lace-up garment that narrows the waist == Korsett ~ Corset; Mieder ~; ~ Girdle; Korsage ~; ~ Corsage
Gewickeltes Tuch der alten Römer ~ Draped cloth of the ancient Romans == Toga; Tunika ~; ~ Tunic
Um den Kopf gewickeltes Tuch der Sikhs ~ Cloth wound around the head by Sikhs == Turban

T m-gift-bringers | Weihnachten und Brauchtum: Wer ist gemeint? | Christmas and customs: who is it?
Gehörnter, haariger Begleiter des Nikolaus ~ Horned, hairy companion of St Nicholas in the Alps == Krampus; Perchten; Percht
Füllt am 6. Dezember die Stiefel ~ Fills boots and shoes on 6 December == Nikolaus ~ Saint Nicholas; Heiliger Nikolaus ~; ~ St Nicholas; Sankt Nikolaus ~; ~ Nicholas; Nikolo ~; ~ St. Nicholas; Sinterklaas
Hexe, bringt in Italien Geschenke zu Dreikönig ~ Witch who brings gifts in Italy at Epiphany == Befana; La Befana; ~ The Befana
Kaspar, Melchior und Balthasar ~ Caspar, Melchior and Balthazar == Die Heiligen Drei Könige ~ The Three Wise Men; Heilige Drei Könige ~; ~ Three Kings; Drei Könige ~; ~ The Three Kings; Weisen aus dem Morgenland ~; ~ Three Wise Men; Sternsinger ~; ~ The Magi; ~ Magi
Rentier mit leuchtend roter Nase ~ Reindeer with a shining red nose == Rudolph; Rudolf; ~ Rudolph the Red-Nosed Reindeer
Geizhals bei Dickens, hasst Weihnachten ~ Dickens miser who hates Christmas == Ebenezer Scrooge; Scrooge
Grüner Miesepeter, stiehlt Weihnachten ~ Green grump who stole Christmas == Der Grinch ~ The Grinch; Grinch ~
Versteckt bunte Eier im Garten ~ Hides coloured eggs in the garden == Osterhase ~ Easter Bunny; Hase ~; ~ Easter Rabbit
Bringt in Österreich und Bayern die Geschenke ~ Wears red and drives a sleigh == Christkind ~ Father Christmas; Das Christkind ~; ~ Santa Claus; Christkindl ~; ~ Santa
Holzsoldat, kämpft gegen den Mausekönig ~ Wooden soldier who fights the Mouse King == Nussknacker ~ The Nutcracker; Der Nussknacker ~; ~ Nutcracker
Schneemann mit Zylinder, wird im Lied lebendig ~ Snowman who comes to life in the song == Frosty; Frosty the Snowman; Olaf; Frosty der Schneemann; Frosty The Snowman

T m-theatre-terms | Theater und Bühne: Was ist gemeint? | Theatre and stage: what is it?
Allererste Aufführung ~ The very first performance == Premiere; Uraufführung ~; ~ Opening night; Erstaufführung ~; ~ First night
Flüstert vergessenen Text zu ~ Whispers forgotten lines == Souffleur ~ Prompter; Souffleuse ~; ~ Prompt; Einsager
Leitet die Proben und gibt Anweisungen ~ Runs rehearsals and tells actors what to do == Regisseur ~ Stage director; Regie ~; ~ Director; Regisseurin
Extra-Lied, wenn das Publikum nicht aufhört ~ Extra song when the audience won’t stop clapping == Zugabe ~ Encore; Dacapo ~; Da capo ~
Nervosität vor dem Auftritt ~ Shaking knees before the show == Lampenfieber ~ Stage fright; ~ Performance anxiety
„Hals- und Beinbruch!“ wünscht man, das heißt … ~ “Break a leg!” means … == Viel Glück ~ Good luck; Glück ~; ~ Luck; Viel Erfolg
Kleine Rolle ohne Text, in der Menge ~ Person in the crowd with no lines == Statist ~ Extra; Komparse ~; ~ Background actor; Statistin
Rede eines Einzelnen auf der Bühne ~ Long speech by one person on stage == Monolog ~ Monologue; ~ Soliloquy
Tanz auf Zehenspitzen im Tutu ~ Dancing on tiptoe in a tutu == Ballett ~ Ballet; Spitzentanz
Hier hängt man Mantel und Schirm auf ~ Where you leave your coat and umbrella == Garderobe ~ Cloakroom; ~ Coat check; ~ Checkroom
Gegenstände, die auf der Bühne benutzt werden ~ Objects actors use on stage == Requisiten ~ Props; Requisite ~; ~ Prop; ~ Properties

T m-colour-names | Zu welcher Grundfarbe gehört der Farbton? | Which basic colour is this a shade of?
Karmin ~ Carmine == Rot ~ Red; Rötlich; Hellrot; Reddish; Dunkelrot; Rosa ~; ~ Pink
Azur ~ Azure == Blau ~ Blue; Bläulich; Blueish; Bluish; Light blue; Blaugrau
Smaragd ~ Emerald == Grün ~ Green; Hellgrün; Dunkelgrün
Elfenbein ~ Ivory == Weiß ~ White; Beige ~; ~ Cream; Creme ~; Gelb ~; ~ Yellow
Ebenholz ~ Ebony == Schwarz ~ Black; Dunkel; Dunkelgrau; Dark; Braun ~; ~ Brown
Sepia == Braun ~ Brown
Fuchsia == Pink; Rosa ~; ~ Purple; Magenta ~; Lila ~; ~ Red; Rot; Violett
Anthrazit ~ Anthracite == Grau ~ Grey; Schwarz ~; ~ Gray; ~ Black
Flieder ~ Lilac == Violett ~ Purple; Lila ~; ~ Violet; Rosa ~; ~ Pink
Ocker ~ Ochre == Gelb ~ Yellow; Golden; Braun ~; ~ Brown; Orange ~
Kobalt ~ Cobalt == Blau ~ Blue; Bläulich; Blueish; Bluish; Light blue; Blaugrau

T m-hobbies | Freizeit: Welches Hobby ist gemeint? | Free time: which hobby is it?
Mit zwei Nadeln und Wolle einen Pulli machen ~ Making a jumper with two needles and wool == Stricken ~ Knitting; ~ Knit
Briefmarken sammeln (Fachwort) ~ Collecting stamps (proper term) == Philatelie ~ Philately
Schätze per GPS suchen ~ Hunting for hidden boxes with GPS == Geocaching; ~ Geocache
Mit der Rute geduldig am Wasser sitzen ~ Sitting patiently by the water with a rod == Angeln ~ Fishing; Fischen ~; ~ Angling; Fliegenfischen ~; ~ Fly fishing
Vögel mit dem Fernglas beobachten (Englisch) ~ Out at dawn with binoculars, ticking off species == Birdwatching; Birding ~; Vogelbeobachtung ~; ~ Bird watching; ~ Twitching; ~ Ornithology; Ornithologie
Zerschnittenes Bild aus 1.000 Teilen zusammensetzen ~ Putting 1,000 pieces together into a picture == Puzzle ~ Jigsaw puzzle; Puzzeln ~; ~ Jigsaw; ~ Puzzles
Teller und Vasen auf der Drehscheibe formen ~ Shaping pots on a spinning wheel == Töpfern ~ Pottery; Keramik ~; ~ Ceramics; Töpferei
Schöne Schrift mit Feder und Tinte ~ Beautiful writing with pen and ink == Kalligrafie ~ Calligraphy; Schönschreiben ~; ~ Hand lettering; Handlettering; Schönschrift
Mit Verkleidung als Animefigur zur Convention ~ Dressing up as an anime character == Cosplay; Cosplayen
Schlafen im Zelt oder Wohnwagen ~ Sleeping in a tent or caravan == Camping; Zelten ~; ~ Caravanning; Campen
„Der herabschauende Hund“ auf der Matte ~ “Downward dog” on the mat == Yoga

T m-dance-clue | Welcher Tanz ist gemeint? | Which dance is it?
Dreivierteltakt, Königin der Ballnacht in Wien ~ Three-four time, queen of the Vienna balls == Walzer ~ Waltz; Wiener Walzer ~; ~ Viennese waltz
Leidenschaft und Bandoneon aus Buenos Aires ~ Passion and bandoneon from Buenos Aires == Tango
Kastagnetten, Gitarre, stampfende Absätze ~ Castanets, guitar, stamping heels == Flamenco
Auf dem Kopf drehen, erfunden in der Bronx ~ Head spins, born in the Bronx == Breakdance ~ Breakdancing; Breaking ~; ~ Break dancing; ~ Hip-hop; Breaken; Hip-Hop
Hohe Beine und Rüschenröcke im Moulin Rouge ~ High kicks and frilly skirts at the Moulin Rouge == Cancan; Can-Can; Can Can; French Cancan
Tanz zum Karneval in Rio ~ Dance of the Rio carnival == Samba
Klackernde Eisen unter den Schuhen ~ Clicking metal plates under the shoes == Stepptanz ~ Tap dance; Steppen ~; ~ Tap dancing; Stepp ~; ~ Tap
Hüftschwung auf Hawaii ~ Swaying hips on Hawaii == Hula; Hula-Tanz
Rückwärts unter der Stange durch ~ Bending backwards under a bar == Limbo
Alle in einer Reihe, mit Cowboystiefeln ~ All in rows, in cowboy boots == Line Dance ~ Line dance; Linedance ~; ~ Line dancing; Line Dancing ~; ~ Country dance; Country
Schneller Hopser im Zweivierteltakt aus Böhmen ~ Quick hopping dance from Bohemia == Polka

T m-athletes-sport | In welcher Sportart wurde die Person berühmt? | In which sport did the person become famous?
Tony Hawk == Skateboarden ~ Skateboarding; Skateboard; Skaten ~; ~ Skating
Muhammad Ali == Boxen ~ Boxing; Boxsport
Kelly Slater == Surfen ~ Surfing; Wellenreiten ~; ~ Surf
Tom Brady == American Football ~ American football; Football ~; NFL
LeBron James == Basketball
Lewis Hamilton == Formel 1 ~ Formula One; Motorsport ~; ~ Formula 1; Autorennen ~; ~ Motor racing; Rennsport ~; F1; Autorennsport ~; ~ Car racing
Serena Williams == Tennis
Babe Ruth == Baseball
Eddy Merckx == Radsport ~ Cycling; Radfahren; Radrennen ~; ~ Road cycling; Rennrad; Straßenradsport
Marcel Hirscher == Ski alpin ~ Alpine skiing; Skifahren ~; ~ Skiing; Ski ~; ~ Ski racing; Skirennen; Skisport; Slalom
Jonah Lomu == Rugby; Rugby Union

T m-sport-who-1 | Sport: Wer ist gemeint? | Sport: who is it?
Lief 100 Meter in 9,58 Sekunden ~ Ran 100 metres in 9.58 seconds == Usain Bolt; Bolt
Gewann 23-mal olympisches Gold im Schwimmen ~ Won 23 Olympic golds in swimming == Michael Phelps; Phelps
„Schweben wie ein Schmetterling, stechen wie eine Biene“ ~ “Float like a butterfly, sting like a bee” == Muhammad Ali; Ali; Cassius Clay
14-mal Sieger in Roland Garros ~ 14-time champion at Roland Garros == Rafael Nadal; Nadal; Rafa Nadal
Turnerin mit eigenen Sprüngen und Salti ~ Gymnast with moves named after her == Simone Biles; Biles
Nr. 23 der Chicago Bulls ~ No. 23 of the Chicago Bulls == Michael Jordan; Jordan
Verlor alle sieben Tour-Siege wegen Dopings ~ Stripped of seven Tour wins for doping == Lance Armstrong; Armstrong
Golfstar im roten Shirt ~ Golf star in the red shirt on Sundays == Tiger Woods; Woods
Biss 1997 Holyfield ins Ohr ~ Bit Holyfield’s ear in 1997 == Mike Tyson; Tyson
Österreichs Formel-1-Champion mit roter Kappe ~ Austrian F1 champion in a red cap == Niki Lauda; Lauda
Schweizer mit 20 Grand-Slam-Titeln ~ Swiss player with 20 Grand Slam titles == Roger Federer

T m-footballers-clue | Fußball: Wer ist gemeint? | Football: who is it?
„Hand Gottes“, 1986 ~ “Hand of God”, 1986 == Diego Maradona; Maradona; Diego Armando Maradona
Kopfstoß im WM-Finale 2006 ~ Headbutt in the 2006 World Cup final == Zinédine Zidane; Zidane; Zinedine Zidane
Dreimal Weltmeister mit Brasilien ~ Three World Cups with Brazil == Pelé
„Siuuu!“ ~ “Siuuu!” == Cristiano Ronaldo; Ronaldo; CR7
Rekord mit acht Goldenen Bällen ~ Record eight Ballons d’Or == Lionel Messi; Messi; Leo Messi
Der „Kaiser“ als Libero ~ The “Kaiser” of German football == Franz Beckenbauer; Beckenbauer
Norweger, trifft für Manchester City ~ Norwegian scorer for Manchester City == Erling Haaland; Haaland
Schwede, vergleicht sich gern mit einem Löwen ~ Tall Swede who compares himself to a lion == Zlatan Ibrahimović; Ibrahimović; Zlatan; Ibrahimovic
Niederländer mit der Nr. 14, Ajax und Barcelona ~ Dutchman with No. 14, Ajax and Barcelona == Johan Cruyff; Cruyff; Cruijff; Johan Cruijff
Biss 2014 Chiellini in die Schulter ~ Bit Chiellini’s shoulder in 2014 == Luis Suárez; Suárez; Suarez
Wurde mit 19 in Russland Weltmeister ~ World champion in Russia at 19 == Kylian Mbappé; Mbappé; Mbappe

T m-sport-clue-1 | Welche Sportart ist gemeint? | Which sport is it?
Schwere Steine gleiten über Eis, Kollegen wischen ~ Heavy stones slide on ice while others sweep == Curling
Langlauf und Schießen ~ Cross-country skiing and shooting == Biathlon
Schwimmen, Radfahren, Laufen ~ Swimming, cycling, running == Triathlon; Ironman
Zwei Riesen im Lehmring in Japan ~ Two giants in a clay ring in Japan == Sumo; Sumoringen ~; ~ Sumo wrestling
Kopfüber im Eiskanal auf dem Bauch ~ Head first down an ice track, lying face down == Skeleton
Volleyball mit den Füßen, aus Südostasien ~ Volleyball with the feet, from South-East Asia == Sepak Takraw ~ Sepak takraw; Fußballtennis ~; ~ Footvolley; Sepak; ~ Kick volleyball; Takraw
Mit Pferd und Schläger auf den Ball ~ Hitting a ball with a mallet on horseback == Polo
Balken, Barren und Boden ~ Beam, bars and floor == Turnen ~ Gymnastics; Geräteturnen ~; ~ Artistic gymnastics; Kunstturnen
Bully, Bande und Powerplay ~ Face-off, boards and power play == Eishockey ~ Ice hockey; Hockey
Fechten, Schwimmen, Schießen, Laufen, bis 2024 Reiten ~ Five events with an épée and a pistol == Moderner Fünfkampf ~ Modern pentathlon; Fünfkampf ~; ~ Pentathlon
Springen von Dach zu Dach ~ Leaping across city rooftops == Parkour; Freerunning ~; ~ Free running; Le Parkour

T m-sports-terms-2 | Zu welcher Sportart gehört der Begriff? | Which sport does the term belong to?
Peloton == Radsport ~ Cycling; Radfahren; Radrennen ~; ~ Road cycling
Scrum == Rugby; Rugby Union
Dreifacher Axel ~ Triple Axel == Eiskunstlauf ~ Figure skating; Eislaufen ~; ~ Ice skating; Eislauf ~; ~ Skating
Wicket == Cricket; Kricket
Telemark (Landung) ~ Telemark (landing) == Skispringen ~ Ski jumping; Skisprung; Skifliegen ~; ~ Ski flying
Rochade ~ Castling == Schach ~ Chess
Schmetterling ~ Butterfly == Schwimmen ~ Swimming
Uppercut == Boxen ~ Boxing; Boxsport; Kickboxen ~; ~ Kickboxing
Kempa-Trick ~ In-flight (shot in the goal area) == Handball
Alley-oop == Basketball
Parade-Riposte ~ Parry-riposte == Fechten ~ Fencing

T m-football-terms-clue | Fußball: Welcher Begriff ist gemeint? | Football: which term is it?
Drei Tore eines Spielers in einem Spiel ~ Three goals by one player in a match == Hattrick ~ Hat-trick; Dreierpack
Ball ins falsche Netz ~ Ball in your own net == Eigentor ~ Own goal; Selbsttor
Näher am Tor als Ball und vorletzter Gegner ~ Nearer the goal than ball and second-last opponent == Abseits ~ Offside
Vorgetäuschtes Foul ~ Pretending to be fouled == Schwalbe ~ Dive; Simulation ~; ~ Diving
Schuss vom Punkt, nur Torwart und Schütze ~ A kick from the spot, just taker and keeper == Elfmeter ~ Penalty; Strafstoß ~; ~ Penalty kick; Elfer
Schuss in der Luft liegend über den eigenen Kopf ~ Shot in mid-air over one’s own head == Fallrückzieher ~ Bicycle kick; ~ Overhead kick; ~ Scissor kick
Nach dem Seitenaus: Ball mit den Händen ins Spiel ~ Restart with the hands from the touchline == Einwurf ~ Throw-in
Videobeweis, drei Buchstaben ~ Replay referee, three letters == VAR; Videoassistent ~; ~ Video assistant referee; Video Assistant Referee
Ball durch die Beine des Gegners ~ Ball through an opponent’s legs == Tunnel ~ Nutmeg; Beinschuss ~; ~ Panna; Gurkerl; ~ Megs
Farbe der Karte beim Platzverweis ~ Colour of the card for a sending-off == Rot ~ Red; Rötlich; Hellrot; Reddish; Dunkelrot
Gewinn von Liga, Pokal und Champions League ~ Winning league, cup and Champions League == Triple ~ Treble; Tripel

T m-team-nicknames | Welche Fußball-Nationalmannschaft hat den Spitznamen? | Which national football team has this nickname?
Squadra Azzurra == Italien ~ Italy; Italia
Les Bleus == Frankreich ~ France; Französische Republik ~
Three Lions == England; Großbritannien ~; ~ Great Britain; Vereinigtes Königreich ~; ~ United Kingdom; ~ UK; GB; ~ Britain
Oranje == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Socceroos == Australien ~ Australia
La Albiceleste == Argentinien ~ Argentina
Seleção Canarinho == Brasilien ~ Brazil; Brasil
Samurai Blue == Japan; Nippon
Super Eagles == Nigeria
Red Devils (Europa) ~ Red Devils (Europe) == Belgien ~ Belgium; Belgique; België
Atlaslöwen ~ Atlas Lions == Marokko ~ Morocco

T m-footballer-countries-2 | Für welches Land spielt oder spielte der Fußballer? | Which country does or did the footballer play for?
Erling Haaland == Norwegen ~ Norway; Norge
Kevin De Bruyne == Belgien ~ Belgium; Belgique; België
Son Heung-min == Südkorea ~ South Korea; Korea; Republik Korea ~; ~ Republic of Korea; Süd-Korea; Nordkorea; North Korea
Neymar == Brasilien ~ Brazil; Brasil
Sadio Mané == Senegal
Peter Schmeichel == Dänemark ~ Denmark; Danmark
Samuel Eto’o == Kamerun ~ Cameroon
Andrij Schewtschenko ~ Andriy Shevchenko == Ukraine; Weißrussland
Luis Suárez == Uruguay
Petr Čech == Tschechien ~ Czechia; Tschechische Republik ~; ~ Czech Republic
George Weah == Liberia

T m-racing-drivers | Aus welchem Land stammt der Formel-1-Fahrer? | Which country is the Formula One driver from?
Max Verstappen == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Fernando Alonso == Spanien ~ Spain; Königreich Spanien ~; España
Sebastian Vettel == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Kimi Räikkönen == Finnland ~ Finland; Suomi
Ayrton Senna == Brasilien ~ Brazil; Brasil
Niki Lauda == Österreich ~ Austria; Republik Österreich ~
Alain Prost == Frankreich ~ France; Französische Republik ~
Jacques Villeneuve == Kanada ~ Canada; Québec ~; ~ Quebec
Sergio Pérez == Mexiko ~ Mexico; México
Charles Leclerc == Monaco
Daniel Ricciardo == Australien ~ Australia

T m-clubs-cities-2 | In welcher Stadt ist der Fußballverein zu Hause? | Which city is the football club from?
FC St. Pauli == Hamburg
Everton == Liverpool
Fenerbahçe == Istanbul; Konstantinopel; Constantinople
Atalanta == Bergamo
Sporting CP == Lissabon ~ Lisbon; Lisboa
Feyenoord == Rotterdam
Espanyol == Barcelona
Aston Villa == Birmingham
Young Boys == Bern; Berne
Flamengo == Rio de Janeiro; Rio
Sampdoria == Genua ~ Genoa; Genova

T m-us-teams | In welcher Stadt ist das Profiteam zu Hause? | Which city is the professional team from?
Lakers == Los Angeles; Malibu; LA; Santa Monica
Bulls == Chicago
Celtics == Boston
Cowboys == Dallas
Heat == Miami
49ers == San Francisco; SF; Frisco
Eagles == Philadelphia
Raptors == Toronto
Packers == Green Bay
Pistons == Detroit
Penguins == Pittsburgh

T m-worldcup-year | Wer wurde Fußball-Weltmeister (Männer)? | Who won the men’s football World Cup?
1930 == Uruguay
1954 == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
1966 == England; Großbritannien ~; ~ Great Britain; Vereinigtes Königreich ~; ~ United Kingdom; ~ UK; GB; ~ Britain
1970 == Brasilien ~ Brazil; Brasil
1978 == Argentinien ~ Argentina
1982 == Italien ~ Italy; Italia
1998 == Frankreich ~ France; Französische Republik ~
2002 == Brasilien ~ Brazil; Brasil
2006 == Italien ~ Italy; Italia
2010 == Spanien ~ Spain; Königreich Spanien ~; España
2022 == Argentinien ~ Argentina

T m-euro-year | Wer wurde Fußball-Europameister (Männer)? | Who won the men’s football European Championship?
1960 == Sowjetunion ~ Soviet Union; UdSSR ~; ~ USSR; Russland ~; ~ Russia
1968 == Italien ~ Italy; Italia
1976 == Tschechoslowakei ~ Czechoslovakia; Tschechien ~; ~ Czechia; ~ Czech Republic; Slowakei ~; ~ Slovakia
1984 == Frankreich ~ France; Französische Republik ~
1988 == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
1992 == Dänemark ~ Denmark; Danmark
1996 == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
2004 == Griechenland ~ Greece; Hellenische Republik ~; Hellas
2012 == Spanien ~ Spain; Königreich Spanien ~; España
2016 == Portugal
2021 == Italien ~ Italy; Italia

T m-olympics-summer-2 | Wo fanden diese Olympischen Sommerspiele statt? | Where were these Summer Olympics held?
1936 == Berlin
1968 == Mexiko-Stadt ~ Mexico City; Ciudad de México; Mexiko City; CDMX
1972 == München ~ Munich
1976 == Montreal
1980 == Moskau ~ Moscow; Moskva
1988 == Seoul
1992 == Barcelona
1996 == Atlanta
2000 == Sydney
2008 == Peking ~ Beijing
2016 == Rio de Janeiro; Rio

T m-olympics-winter-2 | Wo fanden diese Olympischen Winterspiele statt? | Where were these Winter Olympics held?
1924 == Chamonix
1928 == St. Moritz ~ St Moritz; Sankt Moritz ~
1936 == Garmisch-Partenkirchen; Garmisch
1964 == Innsbruck
1980 == Lake Placid
1984 == Sarajevo
1988 == Calgary
1992 == Albertville
1998 == Nagano
2002 == Salt Lake City
2022 == Peking ~ Beijing

T m-club-first-names | Fußballvereine: Welche Stadt fehlt? | Football clubs: which town is missing?
Werder … == Bremen
Arminia … == Bielefeld
Fortuna … == Düsseldorf; Köln
Hansa … == Rostock
Dynamo … == Dresden
Sturm … == Graz
Alemannia … == Aachen
Rot-Weiss … == Essen; Erfurt; Oberhausen; Ahlen
Holstein … == Kiel
Austria … (Lila-Weiß) ~ Austria … (violet) == Wien ~ Vienna; Klagenfurt; Salzburg; Lustenau
Grasshoppers … == Zürich ~ Zurich

F m-ballon-dor | Gewann er den Ballon d’Or? | Did he win the Ballon d’Or?
Luka Modrić == + ## 2018
Karim Benzema == + ## 2022
Kaká == + ## 2007
Matthias Sammer == + ## 1996
Andrij Schewtschenko ~ Andriy Shevchenko == + ## 2004
Rodri == + ## 2024
Ronaldinho == + ## 2005
Neymar == -
Andrés Iniesta == - ## Zweiter 2010 ~ second in 2010
Robert Lewandowski == - ## Zweiter 2021 ~ second in 2021
Thierry Henry == - ## Zweiter 2003 ~ second in 2003

F m-once-olympic | War das schon einmal olympisch? | Has this ever been an Olympic event?
Tauziehen ~ Tug of war == + ## 1900–1920
Seilklettern ~ Rope climbing == + ## 1896–1932
Breakdance ~ Breaking == + ## 2024
Skateboarden ~ Skateboarding == + ## 2020
Siebener-Rugby ~ Rugby sevens == + ## 2016
Weitsprung aus dem Stand ~ Standing long jump == + ## 1900–1912
Sportklettern ~ Sport climbing == + ## 2020
Schach ~ Chess == -
Darts == -
Sumo == -
Quidditch == -

F m-football-rules | Fußballregeln: Stimmt das? | Football rules: is it true?
Beim Einwurf gibt es kein Abseits ~ You can’t be offside from a throw-in == +
In der eigenen Hälfte gibt es kein Abseits ~ You can’t be offside in your own half == +
Direkt nach dem Anstoß darf man aufs Tor schießen ~ You can score straight from kick-off == +
Zweimal Gelb ergibt Rot ~ Two yellow cards make a red == +
Ein Eckball darf direkt verwandelt werden ~ You can score directly from a corner == +
Ein direkter Einwurf ins Tor zählt ~ A goal scored directly from a throw-in counts == -
Der Torwart darf den Ball überall fangen ~ The goalkeeper may catch the ball anywhere == -
Unter sieben Spielern wird abgebrochen ~ A team with fewer than seven players can’t go on == +
Eine Halbzeit dauert 40 Minuten ~ A half lasts 40 minutes == - ## 45
Das Tor ist 5 Meter breit ~ The goal is 5 metres wide == - ## 7,32 m ~ 7.32 m
Der Trainer kann keine Karte sehen ~ A coach cannot be shown a card == -

F m-sport-facts | Sport: Stimmt das? | Sport: is it true?
Der Golfball fliegt dank seiner Dellen weiter ~ Dimples make a golf ball fly further == +
In der Antike trat man bei Olympia nackt an ~ Ancient Olympic athletes competed naked == +
Olympisches Gold besteht vor allem aus Silber ~ Olympic gold medals are mostly silver == +
Auf dem Mond wurde Golf gespielt ~ Golf has been played on the Moon == + ## Alan Shepard, 1971
Der Führende der Tour de France trägt Grün ~ The leader of the Tour de France wears green == - ## Gelb ~ yellow
Bei Wimbledon müssen Spieler Weiß tragen ~ Players must wear white at Wimbledon == +
Basketball wurde in Kanada erfunden ~ Basketball was invented in Canada == - ## USA, von einem Kanadier ~ USA, by a Canadian
Beim Marathon läuft man genau 40 Kilometer ~ A marathon is exactly 40 kilometres == - ## 42,195 km ~ 42.195 km
Ein Boxkampf dauerte einmal über 7 Stunden ~ A boxing match once lasted over 7 hours == + ## 1893, 110 Runden ~ 1893, 110 rounds
Österreich war schon Fußball-Weltmeister ~ Austria has won the football World Cup == -
Ein Tennismatch dauerte einmal über 11 Stunden ~ A tennis match once lasted over 11 hours == + ## Isner – Mahut, 2010

R m-ball-weights | Ordne nach Gewicht. | Order by weight. | 1 = am leichtesten | 1 = lightest
Tischtennisball ~ Table tennis ball # 2,7 g ~ 2.7 g
Federball ~ Shuttlecock # 5 g
Golfball ~ Golf ball # 46 g
Tennisball ~ Tennis ball # 58 g
Baseball ~ Baseball ball # 145 g
Volleyball ~ Volleyball ball # 270 g
Fußball ~ Football (ball) # 430 g
Basketball ~ Basketball ball # 600 g
Speer der Männer ~ Men’s javelin # 800 g
Kugel der Männer (Kugelstoßen) ~ Men’s shot # 7,26 kg ~ 7.26 kg
Curlingstein ~ Curling stone # 19 kg

R m-match-lengths | Ordne nach regulärer Dauer. | Order by regular length. | 1 = kürzeste | 1 = shortest
100-Meter-Lauf ~ 100-metre sprint # ca. 10 s ~ c. 10 s
Runde im Profiboxen ~ Round of pro boxing # 3 min
Kampf im Judo ~ Judo bout # 4 min
Drittel im Eishockey ~ Period of ice hockey # 20 min
Wasserball ~ Water polo match # 32 min
Basketball in Europa ~ Basketball in Europe # 40 min
Basketball in der NBA ~ Basketball in the NBA # 48 min
Handballspiel ~ Handball match # 60 min
Rugbyspiel ~ Rugby match # 80 min
Fußballspiel ~ Football match # 90 min
Test-Match im Cricket ~ Test match in cricket # 5 Tage ~ 5 days

R m-sport-speeds | Ordne nach Rekordgeschwindigkeit. | Order by record speed. | 1 = am langsamsten | 1 = slowest
Usain Bolt im Sprint ~ Usain Bolt sprinting # 45 km/h
Schmetterball im Tischtennis ~ Table tennis smash # 116 km/h
Schmetterball im Volleyball ~ Volleyball spike # 138 km/h
Wurf im Cricket ~ Cricket delivery # 161 km/h
Wurf im Baseball ~ Baseball pitch # 170 km/h
Schuss im Eishockey ~ Ice hockey shot # 178 km/h
Speedski (Mensch auf Ski) ~ Speed skiing # 255 km/h
Aufschlag im Tennis ~ Tennis serve # 263 km/h
Abschlag auf der Golf-Profitour ~ Golf drive on the pro tour # ca. 310 km/h ~ c. 310 km/h
Formel-1-Auto (Rennen) ~ Formula One car (race) # 372 km/h
Schmetterball im Badminton ~ Badminton smash # 565 km/h

N m-sport-points | Sport und Spiel: Wie viele? | Sport and scoring: how many?
Punkte für das Bullseye beim Darts ~ Points for a bullseye in darts == 50
Höchste Punktzahl mit drei Dartpfeilen ~ Highest score with three darts == 180
Punkte beim perfekten Bowlingspiel ~ Points in a perfect bowling game == 300
Punkte für einen Touchdown (ohne Extrapunkt) ~ Points for a touchdown (before the extra) == 6
Rote Kugeln beim Snooker ~ Red balls in snooker == 15
Punkte bis zum Satzgewinn im Volleyball ~ Points to win a volleyball set == 25
Punkte bis zum Satzgewinn im Tischtennis ~ Points to win a table tennis game == 11
Disziplinen im Siebenkampf ~ Events in the heptathlon == 7
Hürden auf 110 Metern ~ Hurdles in the 110 metres hurdles == 10
Ringe im Olympia-Logo ~ Rings in the Olympic logo == 5
Punkte für einen Korb von weit draußen ~ Points for a long-range basket == 3

C m-sport-surface | Eis, Schnee, Wasser oder Matte: Worauf findet die Sportart statt? | Ice, snow, water or mat: what does the sport take place on?
ch: i | Eis | Ice
ch: s | Schnee | Snow
ch: w | Wasser | Water
ch: m | Matte | Mat | Tatami
Shorttrack ~ Short track == i
Biathlon == s
Judo == m
Kanuslalom ~ Canoe slalom == w
Skeleton == i
Freestyle-Ringen ~ Freestyle wrestling == m
Slopestyle == s
Kitesurfen ~ Kitesurfing == w
Curling == i
Nordische Kombination ~ Nordic combined == s
Rudern ~ Rowing == w

T m-winter-stars | Wintersport: Wer ist gemeint? | Winter sports: who is it?
Abfahrts-Olympiasieger 1976 in Innsbruck ~ Olympic downhill champion, Innsbruck 1976 == Franz Klammer; Klammer
Biathletin, 2010 zweimal Gold, trat mit 25 zurück ~ Biathlete who retired at 25, two golds in 2010 == Magdalena Neuner; Neuner
Achtmal in Folge Sieger im Gesamtweltcup (Ski) ~ Eight overall World Cup titles in a row (skiing) == Marcel Hirscher; Hirscher
Schweizer Skispringer mit vier Olympiasiegen, „Harry Potter“ ~ Swiss ski jumper, four golds, “Harry Potter” == Simon Ammann; Ammann
Rodlerin mit den meisten Olympiasiegen ~ Luger with the most Olympic golds == Natalie Geisenberger; Geisenberger
Eiskunstläuferin, Gold 1984 und 1988 ~ Figure skater, gold in 1984 and 1988 == Katarina Witt; Witt
Rodler aus Berchtesgaden, dreimal Gold in Folge bis 1998 ~ German luge star, three golds in a row to 1998 == Georg Hackl; Hackl
Bobpilot, 2018 und 2022 je zweimal Gold ~ Bobsleigh pilot, two golds in both 2018 and 2022 == Francesco Friedrich; Friedrich
Schweizer Ski-Star, Nidwaldner, „Odi“ ~ Swiss ski star nicknamed “Odi” == Marco Odermatt; Odermatt
Österreicher, zweimal Olympiagold im Skispringen 2006 ~ Austrian ski jumper, two golds in 2006 == Thomas Morgenstern; Morgenstern
Zweimal Gold in Innsbruck 1976, Sohn Felix Neureuther ~ Two golds in Innsbruck 1976, her son is Felix Neureuther == Rosi Mittermaier; Mittermaier

T m-martial-arts | Welche Kampfsportart ist gemeint? | Which martial art is it?
Brasilianischer Kampf, der wie ein Tanz aussieht ~ Brazilian fight that looks like a dance == Capoeira
Olympischer Sport aus Korea mit hohen Tritten ~ Olympic sport from Korea with high kicks == Taekwondo; Tae Kwon Do
„Leere Hand“ aus Okinawa, Holzbretter zerschlagen ~ “Empty hand” from Okinawa, breaks boards == Karate
Werfen und Festhalten auf der Matte, Gürtel in Farben ~ Throws and holds, with coloured belts, by Jigoro Kano == Judo; Jiu-Jitsu
Zwölf Runden, dicke Handschuhe, K. o. ~ Twelve rounds, thick gloves, knockout == Boxen ~ Boxing
Säbel, Degen, Florett ~ Sabre, épée, foil == Fechten ~ Fencing
Kunst der acht Glieder aus Bangkok, auch mit Ellbogen ~ The art of eight limbs, from Bangkok == Thaiboxen ~ Muay Thai; ~ Thai boxing; Kickboxen ~; ~ Kickboxing
Selbstverteidigung des israelischen Militärs ~ Self-defence of the Israeli military == Krav Maga
Mönche im Kloster Shaolin, Filme mit Bruce Lee ~ Shaolin monks and Bruce Lee films == Kung-Fu ~ Kung fu; Kung Fu; Wushu
Japanischer Schwertkampf mit Bambusstock ~ Japanese sword fighting with bamboo sticks == Kendo
Käfig im Achteck, fast alles erlaubt (Abkürzung) ~ Eight-sided cage, almost anything goes (short form) == MMA; Mixed Martial Arts ~; ~ Mixed martial arts; UFC; Ultimate Fighting ~; ~ Cage fighting

R m-sport-fields | Ordne die Spielflächen nach Größe. | Order the playing areas by size. | 1 = kleinste | 1 = smallest
Dartscheibe ~ Dartboard # ca. 0,16 m² ~ c. 0.16 m²
Tischtennisplatte ~ Table tennis table # 4,2 m² ~ 4.2 m²
Snookertisch ~ Snooker table # ca. 6,5 m² ~ c. 6.5 m²
Boxring ~ Boxing ring # ca. 37 m² ~ c. 37 m²
Badminton (Doppel) ~ Badminton (doubles) # 82 m²
Volleyball # 162 m²
Tennis (Doppel) ~ Tennis (doubles) # 261 m²
Basketball # 420 m²
Handball # 800 m²
Fußball ~ Football # 7.140 m² ~ 7,140 m²
Polo (mit Pferden) ~ Polo (on horses) # ca. 40.000 m² ~ c. 40,000 m²

T m-dish-clue | Welches Gericht ist gemeint? | Which dish is it?
Österreichs berühmtestes Gericht: paniertes Kalbfleisch ~ Austria’s best-known dish: breaded veal == Wiener Schnitzel ~ Wiener schnitzel; Schnitzel ~; ~ Viennese schnitzel
Roher Fisch auf gesäuertem Reis ~ Raw fish on vinegared rice == Sushi; Nigiri
Kalte Tomatensuppe aus Andalusien ~ Cold tomato soup from Andalusia == Gazpacho; Salmorejo
Wer sein Brot im Topf verliert, zahlt eine Runde (Schweiz) ~ Lose your bread in the pot and you buy a round (Swiss) == Käsefondue ~ Cheese fondue; Fondue ~
Reisgericht mit Safran aus Valencia ~ Saffron rice dish from Valencia == Paella
Rote-Bete-Suppe aus Osteuropa ~ Beetroot soup from Eastern Europe == Borschtsch ~ Borscht; Borsch; ~ Borshch
Frittierte Bällchen aus Kichererbsen ~ Deep-fried chickpea balls == Falafel
Fleisch vom Drehspieß im Fladenbrot ~ Meat from a vertical spit in flatbread == Döner Kebab ~ Doner kebab; Döner ~; ~ Doner; Kebap; Kebab; Gyros; Schawarma ~; ~ Shawarma; Dürüm ~; ~ Durum
Gefüllte Teigtaschen aus Schwaben, „Herrgottsbscheißerle“ ~ Swabian stuffed pasta squares == Maultaschen; Maultasche
Koreanischer scharf eingelegter Kohl ~ Spicy fermented cabbage from Korea == Kimchi; Kimtschi
Gemüsetopf aus Nizza, auch ein Pixar-Film ~ Vegetable stew from Nice, also a Pixar film == Ratatouille; Ratatui

T m-dish-origin-3 | Aus welchem Land stammt das Gericht? | Which country does the dish come from?
Gulasch ~ Goulash == Ungarn ~ Hungary
Paella == Spanien ~ Spain; Königreich Spanien ~; España
Kimchi == Südkorea ~ South Korea; Korea; Republik Korea ~; ~ Republic of Korea; Süd-Korea; Nordkorea; North Korea
Chili con Carne (Tex-Mex) ~ Chili con carne (Tex-Mex) == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Fish and Chips ~ Fish and chips == Vereinigtes Königreich ~ United Kingdom; England; Großbritannien ~; ~ Great Britain; ~ UK; ~ Britain
Ćevapi == Bosnien und Herzegowina ~ Bosnia and Herzegovina; Bosnien ~; ~ Bosnia; Serbien ~; ~ Serbia; Kroatien ~; ~ Croatia; Montenegro; Nordmazedonien ~; ~ North Macedonia; Slowenien ~; ~ Slovenia
Nasi Goreng ~ Nasi goreng == Indonesien ~ Indonesia; Malaysia ~; Singapur ~; ~ Singapore
Zaziki ~ Tzatziki == Griechenland ~ Greece; Hellenische Republik ~; Hellas; Türkei ~; ~ Turkey; Zypern ~; ~ Cyprus
Boeuf Stroganoff ~ Beef Stroganoff == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Ramen == Japan; Nippon; China ~
Shakshuka (Nordafrika) ~ Shakshuka (North Africa) == Tunesien ~ Tunisia; Israel; Algerien ~; ~ Algeria; Libyen ~; ~ Libya; Marokko ~; ~ Morocco; Ägypten ~; ~ Egypt

T m-made-from-2 | Woraus wird es vor allem gemacht? | What is it mainly made from?
Sake == Reis ~ Rice; Reiswein; Poliertem Reis; Fermentierter Reis; Fermented rice; Polished rice
Polenta == Mais ~ Maize; ~ Corn; ~ Sweetcorn; Maiskörner
Mozzarella (Original) ~ Mozzarella (the original) == Büffelmilch ~ Buffalo milk; Milch ~; ~ Milk; Wasserbüffelmilch; Büffel ~; ~ Buffalo
Cidre ~ Cider == Äpfel ~ Apples; Apfel ~; ~ Apple; Apfelsaft ~; ~ Apple juice
Tapioka ~ Tapioca == Maniok ~ Cassava; ~ Manioc; Maniokwurzel ~; ~ Yuca
Mayonnaise (wichtigste Zutat) ~ Mayonnaise (main ingredient) == Öl ~ Oil; Pflanzenöl ~; ~ Vegetable oil; Sonnenblumenöl ~; ~ Sunflower oil; Eigelb ~; ~ Egg yolk; Ei ~; ~ Egg; Eier ~; ~ Eggs; Rapsöl
Bourbon == Mais ~ Maize; ~ Corn
Kaviar (echter) ~ Caviar (real) == Stör ~ Sturgeon; Störeier ~; ~ Sturgeon eggs; Fischeier ~; ~ Fish eggs; Rogen ~; ~ Roe; Fischrogen ~; ~ Fish roe; Beluga; Eier vom Stör
Schokolade ~ Chocolate == Kakaobohnen ~ Cocoa beans; Kakao ~; ~ Cocoa; ~ Cacao; Kakaobohne; ~ Cacao beans; Kakaomasse
Pumpernickel == Roggen ~ Rye; Roggenschrot; Roggenmehl ~; ~ Rye flour
Schottischer Single Malt ~ Scottish single malt == Gerste ~ Barley; Malz ~; ~ Malted barley; Gerstenmalz ~

T m-kitchen-words | Küche: Welcher Begriff ist gemeint? | Kitchen: which term is it?
Garen in heißem Wasserdampf ~ Cooking over boiling water, not in it == Dämpfen ~ Steaming; Dampfgaren ~; ~ Steam; Dünsten
Pasta mit etwas Biss ~ Pasta with a slight bite == Al dente
Fleisch im Vakuumbeutel im Wasserbad ~ Meat vacuum-sealed in a warm water bath == Sous-vide ~ Sous vide; Vakuumgaren
Gemüse in feinste Streifen schneiden ~ Cutting vegetables into thin matchsticks == Julienne
Mit Alkohol übergießen und anzünden ~ Pouring on alcohol and setting it alight == Flambieren ~ Flambé; ~ Flaming
Zutat, die Teig aufgehen lässt ~ Ingredient that makes dough rise == Hefe ~ Yeast; Backpulver ~; ~ Baking powder; Germ; Sauerteig ~; ~ Sourdough; Natron ~; ~ Baking soda; ~ Leaven
Fleisch über Nacht in Öl und Kräuter legen ~ Leaving meat overnight in oil and herbs == Marinieren ~ Marinating; Marinade ~; Einlegen ~; ~ Marinate; Beizen
Kurz und heiß im Wok garen ~ Quick, hot and always moving, in a wok == Pfannenrühren ~ Stir-frying; Anbraten ~; ~ Stir-fry; Braten ~; ~ Frying; Rührbraten; Sautieren ~; ~ Sautéing; ~ Sauté
Gast bringt eigenen Wein mit, zahlt eine Gebühr ~ Fee for bringing your own wine == Korkgeld ~ Corkage; Entkorkungsgebühr ~; ~ Corkage fee; Stoppelgeld
Weinfachmann im Restaurant ~ Wine expert in a restaurant == Sommelier; Sommelière
Fünfte Geschmacksrichtung, herzhaft ~ The fifth taste, savoury == Umami

T m-pasta-sauces | Pasta und Pizza: Was ist gemeint? | Pasta and pizza: what is it?
Pizza in den Farben Italiens, nach einer Königin ~ Pizza in Italy’s colours, named after a queen == Margherita; Margarita; Pizza Margherita
Sauce mit Ei, Speck und Pecorino ~ Sauce of egg, cured pork and pecorino == Carbonara; Spaghetti Carbonara
Scharfe Tomatensauce, übersetzt „wütend“ ~ Spicy tomato sauce, literally “angry” == Arrabbiata; Arrabiata; All’arrabbiata
Zusammengeklappte Pizza ~ Folded-over pizza == Calzone
Käse und schwarzer Pfeffer, sonst nichts ~ Just cheese and black pepper == Cacio e Pepe ~ Cacio e pepe
Teigplatten geschichtet mit Hackfleisch ~ Layered sheets with minced meat == Lasagne; Lasagna
Grünes Pesto aus dieser Hafenstadt ~ Port city where green pesto comes from == Genua ~ Genoa; Genova; Ligurien ~; ~ Liguria
Pizza mit Mozzarella, Gorgonzola und zwei weiteren ~ Pizza with mozzarella, gorgonzola and two more == Quattro Formaggi ~ Quattro formaggi; 4 Formaggi; Vier Käse ~; ~ Four cheeses
Kleine Kartoffelklößchen ~ Small potato dumplings == Gnocchi
Sauce mit Kapern, Oliven und Sardellen ~ Sauce with capers, olives and anchovies == Puttanesca; Alla puttanesca
Hackfleischsauce, benannt nach einer Stadt ~ Meat sauce named after a city == Bolognese; Ragù ~; ~ Ragu; Ragù alla bolognese; Spaghetti Bolognese; Ragout alla bolognese

T m-drinks-clue | Welches Getränk ist gemeint? | Which drink is it?
Destillat aus blauer Agave ~ Spirit made from blue agave == Tequila; Mezcal; Mescal
Schaumwein, nur aus einer französischen Region ~ Sparkling wine from just one French region == Champagner ~ Champagne
Orange Aperitif mit Prosecco und Soda ~ Orange aperitif with prosecco and soda == Aperol Spritz ~ Aperol spritz; Spritz; Aperol
Grünes Pulver, in Japan schaumig geschlagen ~ Green powder whisked to a foam in Japan == Matcha; Matcha-Tee ~; ~ Matcha tea
Tee mit Bergamotte ~ Black tea with bergamot == Earl Grey
Weihnachtsmarkt-Klassiker mit Zimt und Nelken ~ Hot Christmas market drink with cinnamon and cloves == Glühwein ~ Mulled wine; Punsch; Gewürzwein ~; ~ Punch
Grün, 70 %, „die grüne Fee“ ~ Strong and green, “the green fairy” == Absinth ~ Absinthe
Espresso mit Vanilleeis ~ Espresso over vanilla ice cream == Affogato
Perlen aus Tapioka, mit dickem Strohhalm ~ With tapioca pearls and a wide straw == Bubble Tea ~ Bubble tea; Boba ~; ~ Boba tea; Perlentee ~; ~ Pearl milk tea; Boba Tea
Bier und Zitronenlimonade gemischt ~ Beer mixed with lemonade == Radler ~ Shandy; Alster ~; Alsterwasser; Panaché; Panasch
Weißwein mit Cassis aus Dijon ~ White wine with blackcurrant liqueur == Kir; Kir Royal

T m-sweets-clue | Süßes: Was ist gemeint? | Sweet things: what is it?
Wiener Torte mit Marillenmarmelade und Schokolade ~ Viennese chocolate cake with apricot jam == Sachertorte; Sacher; ~ Sacher cake
Italienisch „zieh mich hoch“, mit Kaffee ~ Italian for “pick me up”, with coffee == Tiramisu
Zuckerkruste wird mit dem Löffel geknackt ~ You crack its sugar crust with a spoon == Crème brûlée; Creme brulee; Crema catalana ~
Bunte französische Doppelkekse aus Mandeln ~ Colourful French almond sandwich biscuits == Macarons; Macaron; Makronen ~; ~ Macaroons
Österreichs zerrissener Pfannkuchen ~ Austrian pancake torn into pieces == Kaiserschmarrn; Schmarrn; Kaiserschmarren
Weihnachtsbrot aus Dresden mit Puderzucker ~ Dresden Christmas bread under icing sugar == Christstollen ~ Stollen; Dresdner Stollen ~; ~ Christmas stollen; Weihnachtsstollen
Hoher Weihnachtskuchen aus Mailand ~ Tall Christmas cake from Milan == Panettone
Baisertorte mit dem Namen einer Ballerina ~ Meringue cake named after a ballerina == Pavlova; Pawlowa
Rosa Wolke am Stiel vom Jahrmarkt ~ Pink cloud on a stick at the fair == Zuckerwatte ~ Candyfloss; ~ Cotton candy; ~ Fairy floss
Ring aus Teig, Lieblingssnack von Homer Simpson ~ Fried ring with icing, Homer Simpson’s favourite == Donut ~ Doughnut; Doughnuts ~; ~ Donuts
Italienisches Halbgefrorenes, „halb kalt“ ~ Italian frozen dessert, literally “half cold” == Semifreddo; Parfait

T m-herbs-clue | Gemüse, Kräuter und Pilze: Was ist gemeint? | Vegetables, herbs and mushrooms: what is it?
Bringt beim Schneiden zum Weinen ~ Makes you cry when you cut it == Zwiebel ~ Onion; Zwiebeln ~; ~ Onions
Weiße oder grüne Stangen im Frühling ~ White or green spears in spring == Spargel ~ Asparagus
Macht Popeye stark ~ Makes Popeye strong == Spinat ~ Spinach
Von Schweinen und Hunden im Wald gesucht ~ Sniffed out by pigs and dogs in the woods == Trüffel ~ Truffle; ~ Truffles
Lila Eierfrucht, Hauptzutat von Moussaka ~ Purple fruit used in moussaka == Aubergine; Melanzani ~; ~ Eggplant
Grüne Röschen wie ein Bäumchen ~ Green florets like a little tree == Brokkoli ~ Broccoli
Kraut im Mojito ~ Herb in a mojito == Minze ~ Mint; Pfefferminze ~; ~ Peppermint
Kraut auf Kartoffeln und Lamm, nadelförmig ~ Needle-like herb for lamb and potatoes == Rosmarin ~ Rosemary
Kraut, das für manche nach Seife schmeckt ~ Herb that tastes of soap to some people == Koriander ~ Coriander; ~ Cilantro
Oranges Wurzelgemüse, Nase des Schneemanns ~ Orange root, the snowman’s nose == Karotte ~ Carrot; Möhre ~; ~ Carrots; Mohrrübe; Rübe; Gelbe Rübe; Karotten; Möhren
Bittere Familie von Radicchio und Endivie ~ The bitter family of radicchio and endive == Chicorée ~ Chicory; Zichorie; Wegwarte

T m-fast-food | Welche Kette ist gemeint? | Which chain is it?
Big Mac == McDonald’s; McDonalds; Mäci; Mecces
Whopper == Burger King; BK; Hungry Jacks
Eimer voller Hähnchen, elf Kräuter und Gewürze ~ Buckets of chicken, eleven herbs and spices == KFC; Kentucky Fried Chicken
„Venti“ und „Tall“ statt groß und klein ~ “Venti” and “Tall” cups == Starbucks
Sandwich wird vor dem Gast belegt, 30 cm ~ Footlong sandwiches made as you watch == Subway
Pizza-Kette aus Kansas mit rotem Dach im Logo ~ Pizza chain from Kansas with a red roof logo == Pizza Hut
Pizza-Kette mit einem Spielstein im Logo ~ Pizza chain with a game tile in its logo == Domino’s; Dominos; Domino’s Pizza
Tex-Mex-Kette aus Kalifornien, lila Logo ~ Tex-Mex chain from California, purple logo == Taco Bell
Donuts mit „Runs on …“, rosa und orange ~ Doughnuts in pink and orange == Dunkin’; Dunkin’ Donuts; Dunkin; Dunkin Donuts
Möbelhaus, berühmt für Fleischbällchen ~ Furniture store famous for meatballs == IKEA
Burger-Kette aus den USA, Erdnüsse gratis ~ US burger chain with free peanuts == Five Guys

F m-spicy-true | Essen: Stimmt das? | Food: is it true?
Die Kartoffel stammt aus Südamerika ~ The potato comes from South America == +
Tomaten kamen erst nach Kolumbus nach Italien ~ Tomatoes reached Italy only after Columbus == +
Weiße Schokolade enthält Kakaomasse ~ White chocolate contains cocoa solids == - ## nur Kakaobutter ~ only cocoa butter
Schwarzer Knoblauch ist eine eigene Knoblauchsorte ~ Black garlic is a variety of its own == - ## gereift ~ aged
Grüne Paprika sind meist unreife rote ~ Green peppers are usually unripe red ones == +
Milch hilft gegen Schärfe besser als Wasser ~ Milk soothes chilli burn better than water == +
Sushi bedeutet „roher Fisch“ ~ “Sushi” means “raw fish” == - ## gesäuerter Reis ~ vinegared rice
Wasabi aus der Tube ist oft gefärbter Meerrettich ~ Tube wasabi is often dyed horseradish == +
Eine Avocado ist botanisch ein Gemüse ~ An avocado is botanically a vegetable == - ## Frucht ~ fruit
Das Croissant hat Vorfahren in Wien ~ The croissant has its roots in Vienna == + ## Kipferl
Alle Rosinen waren einmal Pflaumen ~ All raisins used to be plums == - ## Trauben ~ grapes

F m-fermented | Wird es durch Gärung oder Fermentation hergestellt? | Is it made by fermentation?
Sauerkraut == +
Kimchi == +
Joghurt ~ Yoghurt == +
Miso == +
Tabasco == + ## bis zu 3 Jahre im Fass ~ up to 3 years in barrels
Sojasauce ~ Soy sauce == +
Schokolade ~ Chocolate == + ## die Bohnen ~ the beans
Tofu == -
Ricotta == -
Mayonnaise == -
Senf ~ Mustard == -

F m-gluten | Enthält es von Natur aus Gluten? | Does it naturally contain gluten?
Dinkel ~ Spelt == +
Couscous == + ## Hartweizen ~ durum wheat
Bulgur == + ## Weizen ~ wheat
Roggen ~ Rye == +
Seitan == + ## fast reines Gluten ~ almost pure gluten
Buchweizen ~ Buckwheat == -
Quinoa == -
Hirse ~ Millet == -
Mais ~ Maize == -
Polenta == - ## Mais ~ maize
Reis ~ Rice == -

F m-vegan | Ist es immer vegan? | Is it always vegan?
Klassische Gummibärchen ~ Classic gummy bears == - ## Gelatine ~ gelatine
Honig ~ Honey == - ## Bienen ~ bees
Parmesan == - ## Milch und Lab ~ milk and rennet
Worcestersauce ~ Worcestershire sauce == - ## Sardellen ~ anchovies
Panna Cotta ~ Panna cotta == - ## Sahne ~ cream
Tahini == +
Tempeh == +
Agar-Agar ~ Agar-agar == + ## Algen ~ algae
Seitan == +
Kokosmilch ~ Coconut milk == +
Ahornsirup ~ Maple syrup == +

R m-scoville | Ordne nach Schärfe. | Order by spiciness. | 1 = kleinste | 1 = lowest
Gemüsepaprika ~ Bell pepper # 0 Scoville
Eingelegte milde Peperoni ~ Pickled pepperoncini # ca. 300 ~ c. 300
Klassischer Tabasco ~ Classic Tabasco # 2.500–5.000 ~ 2,500–5,000
Serrano-Chili ~ Serrano chilli # 10.000–23.000 ~ 10,000–23,000
Cayennepfeffer ~ Cayenne pepper # 30.000–50.000 ~ 30,000–50,000
Habanero # 100.000–350.000 ~ 100,000–350,000
Bhut Jolokia („Geisterchili“) ~ Ghost pepper (bhut jolokia) # ca. 1 Mio. ~ c. 1 million
Carolina Reaper # ca. 1,6 Mio. ~ c. 1.6 million
Pepper X # ca. 2,7 Mio. ~ c. 2.7 million
Polizei-Pfefferspray (stark) ~ Strong police pepper spray # ca. 5 Mio. ~ c. 5 million
Reines Capsaicin ~ Pure capsaicin # 16 Mio. ~ 16 million

T m-coffee-clue | Kaffee: Was ist gemeint? | Coffee: which one is it?
Klein, stark, mit Crema ~ Small, strong, with crema == Espresso; Kleiner Schwarzer; Mokka
Espresso, Milch und viel Milchschaum, nach Mönchen benannt ~ Frothy milk coffee named after monks == Cappuccino; Melange ~
Dreischichtig im hohen Glas ~ Three layers in a tall glass == Latte Macchiato ~ Latte macchiato; Latte ~
Espresso mit viel heißem Wasser ~ Espresso topped up with hot water == Americano; Café Americano; Verlängerter ~; ~ Long black; Lungo
Espresso mit einem Schuss Alkohol ~ Espresso with a shot of spirits == Corretto; Caffè Corretto; Carajillo; Espresso corretto
Kaffee mit Whiskey und Sahnehaube ~ Coffee with whiskey and cream == Irish Coffee ~ Irish coffee
Espresso mit Milch und Schokolade ~ Espresso with milk and chocolate == Mokka ~ Mocha; Caffè Mocha; Mocca ~; ~ Mochaccino
Zieht viele Stunden ganz ohne Hitze ~ Steeps for many hours without any heat == Cold Brew ~ Cold brew
Aus Bohnen, die eine Schleichkatze ausschied ~ From beans passed by a civet == Kopi Luwak ~ Kopi luwak; Katzenkaffee ~; ~ Civet coffee; Luwak
Macht auch spätabends nicht wach ~ Won’t keep you awake at night == Entkoffeiniert ~ Decaf; Koffeinfrei ~; ~ Decaffeinated
Kanne mit Siebstempel ~ Coffee pot with a plunger == French Press ~ French press; Pressstempelkanne ~; ~ Cafetière; Stempelkanne; Bodum

T m-kitchen-tools | Welches Küchengerät ist gemeint? | Which kitchen tool is it?
Macht Teig flach, in Comics auch eine Waffe ~ Flattens dough, and a weapon in comics == Nudelholz ~ Rolling pin; Teigrolle; Nudelwalker; Wellholz; Teigroller
Hält Spaghetti zurück und lässt Wasser durch ~ Keeps the spaghetti and lets the water through == Sieb ~ Colander; Nudelsieb ~; ~ Strainer; Seiher; Abtropfsieb ~; ~ Sieve; Durchschlag
Eiweiß steif schlagen, ohne Strom ~ Beats egg whites, no electricity == Schneebesen ~ Whisk; Schneerute; Schaumbesen
Ohne ihn bleibt die Weinflasche zu ~ Without it the wine stays in the bottle == Korkenzieher ~ Corkscrew; Stoppelzieher
Macht Kartoffeln und Karotten nackt ~ Leaves potatoes and carrots naked == Sparschäler ~ Peeler; Kartoffelschäler ~; ~ Potato peeler; Schäler ~; ~ Vegetable peeler; Erdäpfelschäler
Schüssel und Keule zum Zerstoßen ~ Bowl and club for crushing spices == Mörser ~ Mortar; ~ Mortar and pestle; ~ Pestle and mortar; Mörser und Stößel
Macht aus Käse feine Flocken ~ Shreds cheese == Reibe ~ Grater; Käsereibe ~; ~ Cheese grater; Raspel; Raffel; Reibeisen
Klingelt nach genau fünf Minuten fürs Frühstück ~ Rings after exactly five minutes at breakfast == Eieruhr ~ Egg timer; Timer ~; Kurzzeitwecker; Küchenwecker; Sanduhr ~; ~ Hourglass; Küchenuhr ~; ~ Kitchen timer; Wecker ~; ~ Alarm clock
Marokkanischer Topf mit spitzem Deckel ~ Moroccan pot with a cone-shaped lid == Tajine ~ Tagine
Dicht verschlossen, zischt und spart viel Zeit ~ Sealed tight, hisses and saves a lot of time == Schnellkochtopf ~ Pressure cooker; Druckkochtopf; Dampfkochtopf; Kelomat
Holt den letzten Rest aus der Rührschüssel ~ Gets the last bit out of the mixing bowl == Teigschaber ~ Spatula; Spatel ~; ~ Rubber spatula; Gummischaber ~; ~ Scraper; Schaber; Teigspachtel; Schlesinger; Gummihund; Teigkarte

C m-food-kind | Käse, Apfel, Traube oder Kartoffel? | Cheese, apple, grape or potato?
ch: k | Käse | Cheese
ch: a | Apfel | Apple
ch: t | Traube | Grape
ch: p | Kartoffel | Potato
Taleggio == k
Pink Lady == a
Zweigelt == t
Linda == p
Boskoop == a
Manchego == k
Tempranillo == t
Bintje == p
Pecorino == k
Granny Smith == a
Sauvignon blanc == t

T m-bread-country | Aus welchem Land stammt das Gebäck? | Which country does this baked good come from?
Baguette == Frankreich ~ France; Französische Republik ~
Focaccia == Italien ~ Italy; Italia
Naan == Indien ~ India; Republik Indien ~; Bharat; Pakistan; Iran; Afghanistan
Tortilla (Fladen) ~ Tortilla (flatbread) == Mexiko ~ Mexico; México
Scones == Vereinigtes Königreich ~ United Kingdom; England; Großbritannien ~; ~ Great Britain; Schottland ~; ~ Scotland; ~ UK; Irland ~; ~ Ireland; ~ Britain
Stroopwafel == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Zimtschnecke (Kanelbulle) ~ Cinnamon bun (kanelbulle) == Schweden ~ Sweden; Sverige
Pão de Queijo ~ Pão de queijo == Brasilien ~ Brazil; Brasil
Bagel (jüdische Gemeinden, 17. Jh.) ~ Bagel (Jewish communities, 17th c.) == Polen ~ Poland; Polska
Simit (Sesamring) ~ Simit (sesame ring) == Türkei ~ Turkey; Türkiye
Laugenbrezel ~ Soft pretzel (Laugenbrezel) == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany

R m-calories-100g | Ordne nach Kalorien pro 100 Gramm. | Order by calories per 100 grams. | 1 = kleinste | 1 = lowest
Gurke ~ Cucumber # ca. 12 kcal ~ c. 12 kcal
Apfel ~ Apple # ca. 52 kcal ~ c. 52 kcal
Banane ~ Banana # ca. 90 kcal ~ c. 90 kcal
Hühnerei ~ Hen’s egg # ca. 140 kcal ~ c. 140 kcal
Avocado # ca. 160 kcal ~ c. 160 kcal
Weißbrot ~ White bread # ca. 260 kcal ~ c. 260 kcal
Gouda ~ Gouda cheese # ca. 360 kcal ~ c. 360 kcal
Vollmilchschokolade ~ Milk chocolate # ca. 540 kcal ~ c. 540 kcal
Walnüsse ~ Walnuts # ca. 655 kcal ~ c. 655 kcal
Butter # ca. 740 kcal ~ c. 740 kcal
Olivenöl ~ Olive oil # ca. 880 kcal ~ c. 880 kcal

N m-food-numbers | Essen und Trinken: Wie viele? | Food and drink: how many?
Höchstzahl an Michelin-Sternen pro Restaurant ~ Maximum Michelin stars for one restaurant == 3
Normale Weinflaschen in einer Magnum ~ Standard wine bottles in a magnum == 2
Milliliter in einer normalen Weinflasche ~ Millilitres in a standard wine bottle == 750
Zahl auf der Heinz-Ketchup-Flasche ~ Number on a Heinz ketchup bottle == 57
Grundgeschmacksrichtungen des Menschen ~ Basic tastes humans can sense == 5
Jahre, die Scotch mindestens reifen muss ~ Minimum years a Scotch must mature == 3
Eier in einem Dutzend ~ Eggs in a dozen == 12
Zutaten eines Negroni (ohne Eis und Orange) ~ Ingredients of a Negroni (without ice and orange) == 3
Teelöffel in einem Esslöffel ~ Teaspoons in a tablespoon == 3
Geheime Kräuter und Gewürze bei KFC ~ Secret herbs and spices at KFC == 11
Gramm Zucker in einer 330-ml-Dose Cola ~ Grams of sugar in a 330 ml can of cola == 35

T m-cheese-countries | Aus welchem Land stammt der Käse? | Which country is the cheese from?
Gouda == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Emmentaler ~ Emmental == Schweiz ~ Switzerland; Suisse; Svizzera
Feta == Griechenland ~ Greece; Hellenische Republik ~; Hellas
Cheddar == Vereinigtes Königreich ~ United Kingdom; England; Großbritannien ~; ~ Great Britain; ~ UK; ~ Britain
Gorgonzola == Italien ~ Italy; Italia
Manchego == Spanien ~ Spain; Königreich Spanien ~; España
Monterey Jack == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Camembert == Frankreich ~ France; Französische Republik ~
Brunost (brauner Käse) ~ Brunost (brown cheese) == Norwegen ~ Norway; Norge
Oaxaca-Käse (zieht Fäden) ~ Oaxaca cheese (stringy) == Mexiko ~ Mexico; México
Danablu == Dänemark ~ Denmark; Danmark

C m-food-groups | Obst, Gemüse, Getreide oder Gewürz? | Fruit, vegetable, grain or spice?
ch: o | Obst | Fruit
ch: g | Gemüse | Vegetable
ch: k | Getreide | Grain | Korn;Cereal;Cereal grain
ch: w | Gewürz | Spice
Hirse ~ Millet == k
Zimt ~ Cinnamon == w
Aubergine == g
Papaya == o
Dinkel ~ Spelt == k
Kurkuma ~ Turmeric == w
Mangold ~ Chard == g
Quitte ~ Quince == o
Roggen ~ Rye == k
Muskatnuss ~ Nutmeg == w
Lauch ~ Leek == g

T m-cocktails | Welcher Cocktail ist das? | Which cocktail is it?
Cachaça, Limette, Zucker ~ Cachaça, lime, sugar == Caipirinha
Weißer Rum, Minze, Limette, Soda ~ White rum, mint, lime, soda == Mojito
Tequila, Orangenlikör, Limette, Salzrand ~ Tequila, orange liqueur, lime, salted rim == Margarita
Wodka, Tomatensaft, Tabasco ~ Vodka, tomato juice, Tabasco == Bloody Mary
Rum, Kokos, Ananas ~ Rum, coconut, pineapple == Piña Colada
Gin, Campari, roter Wermut ~ Gin, Campari, red vermouth == Negroni
Wodka, Ingwerbier, Limette im Kupferbecher ~ Vodka, ginger beer, lime in a copper mug == Moscow Mule
Gin, trockener Wermut, Olive ~ Gin, dry vermouth, olive == Martini; Dry Martini; Martini Dry
Rum und Cola mit Limette ~ Rum and cola with lime == Cuba Libre; ~ Rum and Coke
Wodka und Orangensaft, heißt wie ein Werkzeug ~ Vodka and orange juice, named after a tool == Screwdriver; Schraubenzieher; Wodka Orange ~; ~ Vodka orange; Wodka-Orange
Wodka, Pfirsichlikör, Orange, Cranberry ~ Vodka, peach schnapps, orange, cranberry == Sex on the Beach

T m-game-clue-1 | Welches Spiel ist gemeint? | Which game is it?
Straßen kaufen, Hotels bauen, Miete kassieren ~ Buy streets, build hotels, collect rent == Monopoly; DKT
Mord im Landhaus: Wer, womit, wo? ~ Murder in a mansion: who, how, where? == Cluedo; ~ Clue
Mit Armeen Kontinente erobern ~ Conquer continents with armies == Risiko ~ Risk
Bunte Punkte auf der Matte, linke Hand auf Rot ~ Left hand on red on a dotted mat == Twister
Dünne Stäbchen aufheben, ohne dass etwas wackelt ~ A pile of thin rods: nothing may wobble == Mikado ~ Pick-up sticks; ~ Spillikins; ~ Jackstraws
Wissensfragen und bunte Tortenecken ~ Quiz questions and coloured wedges == Trivial Pursuit
24 Dreiecke, Würfel und ein Verdopplungswürfel ~ 24 triangles, dice and a doubling cube == Backgammon; Tric Trac
Steine mit Augen aneinanderlegen ~ Tiles with dots laid end to end == Domino ~ Dominoes
Schwarze und weiße Steine auf 19 × 19 Linien ~ Black and white stones on 19 × 19 lines == Go; Baduk; Weiqi; Go-Spiel; Igo; Wei Chi
Chips in ein stehendes Gitter werfen ~ Drop discs into an upright grid == Vier gewinnt ~ Connect Four; 4 gewinnt ~; ~ Connect 4; ~ Four in a row
Ein Dorf sucht die Bestie unter den Mitspielern ~ A village hunts the beast among its players == Werwolf ~ Werewolf; Die Werwölfe von Düsterwald ~; ~ The Werewolves of Millers Hollow; Werwölfe ~; ~ Werewolves; Mafia ~

T m-kids-games | Kinderspiele: Was ist gemeint? | Children’s games: which one is it?
Einer zählt, die anderen verschwinden ~ One counts while the others disappear == Verstecken ~ Hide and seek; Versteckspiel; Versteckerl
Musik stoppt, ein Stuhl zu wenig ~ When it goes quiet, there is one seat too few == Reise nach Jerusalem ~ Musical chairs; Sesseltanz; Stuhltanz; Sesseltanzen
Wort wird von Ohr zu Ohr geflüstert ~ A word changes as it goes from ear to ear == Stille Post ~ Chinese whispers; Flüsterpost ~; ~ Telephone; ~ Broken telephone; ~ Telephone game
Mit verbundenen Augen die anderen fangen ~ Catch the others without seeing anything == Blinde Kuh ~ Blind man’s buff; ~ Blind man’s bluff
Auf einem Bein durch Kreidefelder ~ Hopping through chalk squares == Himmel und Hölle ~ Hopscotch; Tempelhüpfen; Hüpfekästchen; Himmel und Erde; Hüpfspiel; Hickelkasten; Kästchenhüpfen
Blind am Boden, Kochlöffel in der Hand: „Heiß! Kalt!“ ~ Blindfolded, hit the hanging paper animal == Topfschlagen ~ Piñata; Topf schlagen ~; ~ Pinata
Faust, flache Hand, zwei Finger ~ Fist, flat hand, two fingers == Schere, Stein, Papier ~ Rock paper scissors; Schnick Schnack Schnuck; Ching Chang Chong; Schere Stein Papier ~; ~ Scissors paper stone; ~ Paper scissors rock; ~ Paper scissors stone
Ein Buchstabe, dazu Ort, Staat und Gewässer ~ Words for one letter: city, country, river == Stadt, Land, Fluss ~ Categories; Stadt Land Fluss ~; ~ Scattergories; Stadt-Land-Fluss; Stadt Land; ~ Country, city, river
Buchstaben raten, bevor das Strichmännchen fertig ist ~ Guess letters before the stick figure is finished == Galgenmännchen ~ Hangman; Galgenraten; Hängemännchen
Rückwärts gebeugt unter einer Stange durch ~ Bending backwards under a lower and lower bar == Limbo
Zwei schwingen, einer hüpft und zählt ~ Two people swing, one hops and counts == Seilspringen ~ Skipping; Seilhüpfen ~; ~ Jump rope; Springschnur ~; ~ Skipping rope; Schnurspringen; ~ Jumping rope

T m-toys-clue | Welches Spielzeug ist gemeint? | Which toy is it?
Bunte Steine, auf die man barfuß nicht treten will ~ Bricks you don’t want to step on barefoot == LEGO
Digitales Küken aus Japan, das gefüttert werden will ~ Digital pet in an egg that needs feeding == Tamagotchi
Sechs Farben: drehen, bis alles stimmt ~ Six colours: turn until they all match == Zauberwürfel ~ Rubik’s Cube; Rubikwürfel; Rubiks Würfel; Rubik-Würfel
Puppe mit eigener Traumvilla, Freund Ken ~ Doll with a dream house and a boyfriend, Ken == Barbie
Nach US-Präsident Roosevelt benannt ~ Named after US President Roosevelt == Teddybär ~ Teddy bear; Teddy ~
Reifen, der um die Hüfte kreist ~ Ring that spins around the hips == Hula-Hoop ~ Hula hoop; Hula-Hoop-Reifen; Hula Hoop
Rolle an der Schnur, rauf und runter ~ Disc on a string, up and down == Jo-Jo ~ Yo-yo; Yo-Yo; Yoyo
Plastikfiguren mit Greifhänden aus Zirndorf ~ German plastic figures with gripping hands == Playmobil
Fliegende Scheibe für Park und Hund ~ Flying disc for parks and dogs == Frisbee; Wurfscheibe
Plappernde Eule von 1998 mit Kulleraugen ~ Chattering owl-like robot from 1998 == Furby
Russische Puppe in der Puppe in der Puppe ~ Doll inside a doll inside a doll == Matrjoschka ~ Matryoshka; Matroschka; Babuschka ~; ~ Babushka; ~ Russian doll; ~ Nesting doll

T m-card-games | Karten und Casino: Was ist gemeint? | Cards and casino: what is it?
Möglichst nahe an 21 ~ Get as close to 21 as you can == Blackjack; Siebzehn und vier ~; ~ Twenty-one; Black Jack
Bluffen, setzen, „All-in“ ~ Bluffing, betting, “all in” == Poker; Texas Hold’em
Spielt man allein, war auf jedem Windows-PC ~ Played alone, came with every Windows PC == Solitär ~ Solitaire; Patience ~; ~ Klondike
Wer die einzelne schwarze Karte behält, verliert ~ Whoever keeps the unpaired card loses == Schwarzer Peter ~ Old Maid
Zu viert, zwei Paare, „Dummy“ ~ Four players, two pairs, and a “dummy” == Bridge
Gleiche Bilder finden, Karten verdeckt ~ Find matching pictures, face down == Memory; Memo; ~ Pairs; ~ Concentration; ~ Pelmanism
Kugel, Rot oder Schwarz, 37 Fächer ~ A ball, red or black, 37 pockets == Roulette
„Rien ne va plus“ sagt diese Person ~ The person dealing cards or spinning the wheel == Croupier; Dealer ~; Croupière
Undurchschaubare Miene beim Bluffen ~ Blank expression while bluffing == Pokerface ~ Poker face
Spielkarte, die jede andere ersetzt ~ Stands in for any other card, often shows a jester == Joker ~ Wild card; Wildcard
Bunter Hebelautomat mit drei gleichen Symbolen ~ Pull the lever and hope for three matching symbols == Einarmiger Bandit ~ Slot machine; Spielautomat ~; ~ One-armed bandit; Slotmaschine ~; ~ Fruit machine; Slot Machine; Glücksspielautomat ~; ~ Slots; ~ Poker machine; Slot ~; ~ Pokie; Spielothek-Automat

T m-video-games-2 | Welches Videospiel ist gemeint? | Which video game is it?
Gelber Kreis frisst Punkte, Geister jagen ihn ~ A yellow circle eats dots, chased by ghosts == Pac-Man; Pacman
Fallende Blöcke, volle Reihen verschwinden ~ Falling blocks, full rows vanish == Tetris
Vögel mit der Schleuder auf Schweine schießen ~ Green pigs stole the eggs: load the slingshot == Angry Birds
Bonbons zu dritt verschieben, Handy-Hit 2012 ~ Swap sweets into threes, a 2012 phone hit == Candy Crush; Candy Crush Saga
Monster fangen auf der Straße, Sommer 2016 ~ Catching monsters in the street, summer 2016 == Pokémon Go; Pokemon Go
Zwei Balken und ein Ball, 1972 ~ Two paddles and a ball, 1972 == Pong
Wird auf dem Nokia-Handy immer länger ~ It keeps growing on old Nokia phones == Snake; Schlange
Leben auf der Insel von Waschbär Tom Nook ~ Life on the island of Tom Nook, a raccoon dog == Animal Crossing; Animal Crossing: New Horizons
Schneller blauer Igel sammelt Ringe ~ Fast blue hedgehog collects rings == Sonic; Sonic the Hedgehog
Städte bauen als Bürgermeister, seit 1989 ~ Zone land and raise taxes as mayor, since 1989 == SimCity; Cities: Skylines; Sim City; Cities Skylines
Bomben neben Zahlen vermeiden, auf altem Windows ~ Numbers hint at hidden bombs, on old Windows == Minesweeper

T m-anime-clue | Anime und Manga: Welcher Titel ist gemeint? | Anime and manga: which title is it?
Son-Goku sucht sieben Kugeln ~ Goku looks for seven magic orbs == Dragon Ball; Dragonball; Dragon Ball Z; Dragonball Z
Ruffy mit dem Strohhut will Piratenkönig werden ~ Luffy in a straw hat wants to be Pirate King == One Piece
Ninja mit dem Fuchsgeist in sich ~ Ninja with a fox spirit inside him == Naruto; Naruto Shippuden; Boruto
Heft, in dem jeder Name den Tod bringt ~ Write a name in it and that person dies == Death Note
Mondprinzessin im Matrosenanzug ~ Schoolgirl Usagi transforms and throws her tiara == Sailor Moon; Pretty Guardian Sailor Moon
Schrumpft durch Gift zum Grundschüler, löst Mordfälle ~ Poison shrinks him to a schoolboy, he solves murders == Detektiv Conan ~ Detective Conan; Conan ~; ~ Case Closed
Riesen bedrohen eine Stadt hinter Mauern ~ Giants threaten a city behind walls == Attack on Titan; Shingeki no Kyojin
Tanjiro will seine Schwester Nezuko retten ~ Tanjiro wants to save his sister Nezuko == Demon Slayer; Kimetsu no Yaiba
Glatzkopf besiegt jeden Gegner mit einem Hieb ~ Bald hero beats every foe with one blow == One Punch Man; One-Punch Man
Schweizer Waisenmädchen beim Großvater in den Alpen ~ Swiss orphan girl with a grandfather in the Alps == Heidi
Junge Fußballer auf endlos langem Spielfeld ~ Young footballers on a seemingly endless pitch == Captain Tsubasa; Die tollen Fußballstars ~; ~ Flash Kicker

T m-comics-2 | Comics: Wer oder was ist gemeint? | Comics: who or what is it?
Zwei Gallier, die die Römer verrückt machen ~ Two Gauls who drive the Romans mad == Asterix und Obelix ~ Asterix and Obelix; Asterix ~
Blaue Wichtel in Pilzhäusern ~ Little blue people in mushroom houses == Die Schlümpfe ~ The Smurfs; Schlümpfe ~; ~ Smurfs; Schlumpf ~; ~ Smurf
Schießt schneller als sein Schatten ~ Shoots faster than his own shadow == Lucky Luke
Reporter mit Haartolle und Kapitän Haddock ~ Reporter with a quiff and Captain Haddock == Tim ~ Tintin; Tim und Struppi ~; ~ The Adventures of Tintin
Charlie Browns Hund ~ Charlie Brown’s dog == Snoopy
Junge mit lebendigem Stofftiger ~ Boy with a living toy tiger == Calvin und Hobbes ~ Calvin and Hobbes; Calvin
Oranger Kater, hasst Montage ~ Orange cat who hates Mondays == Garfield
Erfinder in Entenhausen, mit Helferlein ~ Duckburg inventor with a light bulb helper == Daniel Düsentrieb ~ Gyro Gearloose; Düsentrieb; ~ Gyro
Donald Ducks drei Neffen (einen nennen) ~ One of Donald Duck’s three nephews == Tick ~ Huey; Trick ~; ~ Dewey; Track ~; ~ Louie; Tick, Trick und Track ~; ~ Huey, Dewey and Louie
Held mit Klauen aus Adamantium ~ Hero with adamantium claws == Wolverine; Logan
Stadt, in der Batman wacht ~ Batman keeps watch here at night == Gotham City; Gotham

T m-game-series | In welcher Spielereihe kommt das vor? | Which game series features this?
Hyrule und das Triforce ~ Hyrule and the Triforce == The Legend of Zelda; Zelda; Legend of Zelda
Bowser entführt Prinzessin Peach ~ Bowser kidnaps Princess Peach == Super Mario; Mario; Super Mario Bros.; Luigi’s Mansion; Super Mario Bros
Geheimbund gegen Tempelritter ~ A secret order against the Templars == Assassin’s Creed; Assassins Creed
Geralt und Ciri ~ Geralt and Ciri == The Witcher; Witcher; Hexer; Der Hexer
Arthur Morgan im Wilden Westen ~ Arthur Morgan in the Wild West == Red Dead Redemption; Red Dead; Red Dead Redemption 2
Captain Price und der Modus „Warzone“ ~ Captain Price and the Warzone mode == Call of Duty; Call of Duty: Modern Warfare; Modern Warfare
Leon Kennedy und die Umbrella Corporation ~ Leon Kennedy and the Umbrella Corporation == Resident Evil
Ryu, Ken und Chun-Li ~ Ryu, Ken and Chun-Li == Street Fighter; Street Fighter 2; Street Fighter II
Bananenschalen und blauer Panzer ~ Banana skins and the blue shell == Mario Kart; Mario Kart 8; Mario Kart World
Joel und Ellie zwischen Pilz-Zombies ~ Joel and Ellie among fungus zombies == The Last of Us; Last of Us
„Nur noch eine Runde“, und Gandhi mit Atombombe ~ “Just one more turn”, and Gandhi with nukes == Civilization; Civ; Sid Meier’s Civilization; Sid Meiers Civilization

C m-pokemon-type | Pokémon: Welcher Typ ist es (auch)? | Pokémon: which of these types is it?
ch: f | Feuer | Fire
ch: w | Wasser | Water
ch: p | Pflanze | Grass
ch: e | Elektro | Electric
Glumanda ~ Charmander == f
Schiggy ~ Squirtle == w
Bisasam ~ Bulbasaur == p
Pikachu == e
Karpador ~ Magikarp == w
Arkani ~ Arcanine == f
Magnetilo ~ Magnemite == e
Myrapla ~ Oddish == p
Garados ~ Gyarados == w
Vulpix == f
Voltobal ~ Voltorb == e

C m-pokemon-or-pill | Pokémon, Medikament, IKEA-Möbel oder Käse? | Pokémon, medicine, IKEA furniture or cheese?
ch: p | Pokémon | Pokémon
ch: m | Medikament | Medicine
ch: i | IKEA | IKEA
ch: k | Käse | Cheese
Dratini == p
Lyrica == m
Kallax == i
Halloumi == k
Celebrex == m
Mew == p
Hemnes == i
Lucario == p
Lipitor == m
Provolone == k
Ektorp == i

F m-game-facts | Spiele: Stimmt das? | Games: is it true?
Gegenüberliegende Würfelseiten ergeben 7 ~ Opposite sides of a die add up to 7 == +
LEGO baut mehr Reifen als jeder Reifenhersteller ~ LEGO makes more tyres than any tyre company == + ## pro Stück ~ by number
Die Zahlen beim Roulette ergeben zusammen 666 ~ The numbers on a roulette wheel add up to 666 == +
Beim Schach zieht Schwarz zuerst ~ Black moves first in chess == - ## Weiß beginnt ~ White starts
Monopoly begann als Protest gegen Großgrundbesitzer ~ Monopoly began as a protest against landlords == + ## The Landlord’s Game, 1904
Mario hieß in seinem ersten Spiel „Jumpman“ ~ Mario was called “Jumpman” in his first game == +
Nintendo begann als Hersteller von Spielkarten ~ Nintendo started out making playing cards == + ## 1889
Uno gibt es seit dem Mittelalter ~ Uno dates back to the Middle Ages == - ## 1971
Tetris wurde in Japan erfunden ~ Tetris was invented in Japan == - ## Sowjetunion ~ Soviet Union
Jeder Zauberwürfel ist in höchstens 20 Zügen lösbar ~ Any Rubik’s Cube can be solved in 20 moves or fewer == +
Die erste Spielkonsole kam von Nintendo ~ The first games console was made by Nintendo == - ## Magnavox, 1972

F m-chess-facts | Schach: Stimmt das? | Chess: is it true?
Ein Springer kann über andere Figuren springen ~ A knight can jump over other pieces == +
Ein Bauer kann zur Dame werden ~ A pawn can become a queen == +
Der Läufer bleibt immer auf seiner Farbe ~ A bishop always stays on its colour == +
Man kann im zweiten Zug matt sein ~ You can be checkmated on move two == + ## Narrenmatt ~ fool’s mate
Bei Patt gewinnt, wer am Zug war ~ In stalemate, the player to move wins == - ## Remis ~ draw
Ein Computer schlug 1997 den Weltmeister Kasparow ~ A computer beat world champion Kasparov in 1997 == + ## Deep Blue
Der König darf auf ein bedrohtes Feld ziehen ~ The king may move onto an attacked square == -
Bobby Fischer war Russe ~ Bobby Fischer was Russian == - ## USA
Schach kommt ursprünglich aus Indien ~ Chess originally comes from India == +
Es gibt mehr mögliche Partien als Atome im All ~ There are more possible games than atoms in the universe == +
Zwei Könige können sich gegenseitig schlagen ~ Two kings can capture each other == -

R m-poker-hands | Ordne die Pokerblätter nach Wert. | Order the poker hands by value. | 1 = kleinste | 1 = lowest
Höchste Karte Ass ~ Ace high # High Card ~ high card
Zwei Zweier ~ Two twos # Paar ~ pair
Zwei Könige ~ Two kings # höheres Paar ~ higher pair
Zwei Asse und zwei Zweier ~ Two aces and two twos # zwei Paare ~ two pair
Drei Damen ~ Three queens # Drilling ~ three of a kind
5-6-7-8-9 gemischt ~ 5-6-7-8-9, mixed suits # Straße ~ straight
Fünfmal Herz ~ Five hearts # Flush ~ flush
Drei Zehner und zwei Buben ~ Three tens and two jacks # Full House ~ full house
Vier Dreier ~ Four threes # Vierling ~ four of a kind
4-5-6-7-8 in Pik ~ 4-5-6-7-8 of spades # Straight Flush ~ straight flush
10-B-D-K-A in Karo ~ 10-J-Q-K-A of diamonds # Royal Flush ~ royal flush

T m-superhero-clue | Superhelden: Wer ist gemeint? | Superheroes: who is it?
Peter Parker, klettert in New York Wände hoch ~ Peter Parker, climbs walls in New York == Spider-Man; Spiderman
Wird grün, wenn er wütend ist ~ Turns green when he gets angry == Hulk; Der unglaubliche Hulk; The Incredible Hulk; Der Hulk; Bruce Banner
Schwach gegen Kryptonit ~ Weakened by kryptonite == Superman; Clark Kent; Supergirl
Milliardär in Rüstung mit leuchtender Brust ~ Billionaire in armour with a glowing chest == Iron Man; Tony Stark
Amazone mit goldenem Lasso ~ Amazon with a golden lasso == Wonder Woman; Diana Prince
Schild mit Stern, 70 Jahre im Eis ~ Shield with a star, 70 years on ice == Captain America; Steve Rogers
Rot-schwarzer Söldner, spricht mit dem Publikum ~ Red and black mercenary who talks to the audience == Deadpool; Wade Wilson
König von Wakanda ~ King of Wakanda == Black Panther; T’Challa
Schnellster Mann, roter Anzug mit Blitz ~ Fastest man, red suit with a lightning bolt == The Flash; Flash ~; Barry Allen; Der Rote Blitz
Kleinster Avenger, redet mit Insekten ~ Shrinks down and commands insects == Ant-Man; Scott Lang; Hank Pym; Antman
Lebt unter Wasser, trägt einen Dreizack ~ Lives underwater and carries a trident == Aquaman; Arthur Curry; Namor

R m-game-ages | Ordne die Spiele nach Alter. | Order the games by when they appeared. | 1 = am frühesten | 1 = earliest
Senet (Ägypten) ~ Senet (Egypt) # ca. 3100 v. Chr. ~ c. 3100 BC
Schach (Vorläufer) ~ Chess (early form) # ca. 600 ~ c. 600
Mensch ärgere Dich nicht ~ German Ludo (Mensch ärgere Dich nicht) # 1910
Monopoly # 1935
Scrabble # 1948
UNO # 1971
Zauberwürfel (Erfindung) ~ Rubik’s Cube (invention) # 1974
Trivial Pursuit # 1981
Tetris # 1984
Die Siedler von Catan ~ Catan # 1995
Pokémon Go # 2016

N m-game-counts | Spiele: Wie viele? | Games: how many?
Felder auf dem Schachbrett ~ Squares on a chessboard == 64
Karten im Pokerblatt (ohne Joker) ~ Cards in a poker deck (no jokers) == 52
Augen auf allen sechs Würfelseiten zusammen ~ Dots on all six sides of a die together == 21
Zahlenfächer beim europäischen Roulette ~ Pockets on a European roulette wheel == 37
Startkarten pro Spieler bei UNO ~ Starting cards per player in UNO == 7
Tetris-Steine (verschiedene Formen) ~ Different Tetris pieces == 7
Ursprüngliche Pokémon (Rot und Blau) ~ Original Pokémon (Red and Blue) == 151
Farben beim Zauberwürfel ~ Colours on a Rubik’s Cube == 6
Bahnhöfe auf dem Monopoly-Brett ~ Railway stations on a Monopoly board == 4
Geister, die Pac-Man jagen ~ Ghosts chasing Pac-Man == 4
Steine pro Spieler bei Backgammon ~ Checkers per player in backgammon == 15

T m-duckburg | Entenhausen: Wer oder was ist gemeint? | Duckburg: who or what is it?
Badet in seinem Geldspeicher ~ Swims in his money bin == Dagobert Duck ~ Scrooge McDuck; Onkel Dagobert ~; ~ Uncle Scrooge; Dagobert ~; ~ Scrooge
Einbrecherbande mit Nummern auf der Brust ~ Burglars with numbers on their chests == Panzerknacker ~ Beagle Boys; Die Panzerknacker ~; ~ The Beagle Boys; Panzerknackerbande
Der größte Glückspilz von Entenhausen ~ The luckiest bird in Duckburg == Gustav Gans ~ Gladstone Gander; Gustav ~; ~ Gladstone
Hexe vom Vesuv, will den ersten Taler ~ Witch from Vesuvius who wants the first dime == Gundel Gaukeley ~ Magica De Spell; Gundel ~; ~ Magica
Mickys dicker Erzfeind, immer auf krummen Touren ~ Mickey’s burly arch-enemy, always up to no good == Kater Karlo ~ Pete; Karlo ~; ~ Peg-Leg Pete
Mickys schlaksiger bester Freund ~ Mickey’s lanky best friend == Goofy
Lebt auf dem Bauernhof und backt den besten Apfelkuchen ~ Lives on the farm and bakes the best apple pies == Oma Duck ~ Grandma Duck; Dorette Duck ~; ~ Elvira Coot
Mickys Verlobte mit Schleife ~ Mickey’s girlfriend with a bow == Minnie Maus ~ Minnie Mouse; Minnie ~; Minni Maus
Donalds Superhelden-Ich in der Nacht ~ Donald’s superhero alter ego == Phantomias ~ Duck Avenger; ~ Paperinik; ~ Superduck
Pfadfindertruppe von Tick, Trick und Track ~ Scout troop of Huey, Dewey and Louie == Fähnlein Fieselschweif ~ Junior Woodchucks; Fieselschweif ~; ~ The Junior Woodchucks; ~ Woodchucks
Zahl auf Donalds Autokennzeichen ~ Number on Donald’s licence plate == 313

T m-game-inventors | Aus welchem Land stammt das Spiel oder Spielzeug? | Which country does the game or toy come from?
LEGO == Dänemark ~ Denmark; Danmark
Playmobil == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Zauberwürfel ~ Rubik’s Cube == Ungarn ~ Hungary
Tetris == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Barbie == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Cluedo == Vereinigtes Königreich ~ United Kingdom; England; Großbritannien ~; ~ Great Britain; ~ UK; ~ Britain
Tamagotchi == Japan; Nippon
Trivial Pursuit == Kanada ~ Canada; Québec ~; ~ Quebec
Die Siedler von Catan ~ Catan == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Minecraft == Schweden ~ Sweden; Sverige
Angry Birds == Finnland ~ Finland; Suomi

F m-real-game | Gibt es dieses Videospiel wirklich? | Is it a real video game?
Goat Simulator (Ziege spielen) ~ Goat Simulator (you are a goat) == +
PowerWash Simulator (Hochdruckreiniger) ~ PowerWash Simulator (cleaning things) == +
Papers, Please (Passkontrolle) ~ Papers, Please (passport control) == +
Untitled Goose Game (freche Gans) ~ Untitled Goose Game (a rude goose) == +
Hatoful Boyfriend (Dating mit Tauben) ~ Hatoful Boyfriend (dating pigeons) == +
I Am Bread (Brotscheibe wird Toast) ~ I Am Bread (a slice becomes toast) == +
Desert Bus (8 Stunden geradeaus fahren) ~ Desert Bus (8 hours straight ahead) == +
Tax Office Tycoon 3 (Finanzamt leiten) ~ Tax Office Tycoon 3 (run a tax office) == -
Super Toaster Kart (Rennen mit Toastern) ~ Super Toaster Kart (toaster racing) == -
Elevator Hero Online (Liftmusik spielen) ~ Elevator Hero Online (play lift music) == -
Snail Rally 2000 (Schnecken-Rallye) ~ Snail Rally 2000 (snail racing) == -

T m-riddles-1 | Rätsel: Was bin ich? | Riddles: what am I?
Habe Zähne und beiße doch nicht ~ I have teeth but never bite == Kamm ~ Comb; Säge ~; ~ Saw; Reißverschluss ~; ~ Zip; Gabel ~; ~ Zipper; Zahnrad ~; ~ Gear
Habe nur ein Auge und kann nichts sehen ~ I have one eye but cannot see == Nadel ~ Needle; Nähnadel ~; ~ Sewing needle; Hurrikan ~; ~ Hurricane; Sturm ~; ~ Storm; Orkan
Werde nasser, je mehr ich trockne ~ The more I dry, the wetter I get == Handtuch ~ Towel; Badetuch; Geschirrtuch ~; ~ Tea towel
Habe Blätter, bin aber kein Baum ~ I have many leaves but am not a tree == Buch ~ Book; Heft ~; ~ Notebook; Block ~; ~ Table; Zeitung ~; ~ Newspaper; Kalender ~; ~ Calendar; Tisch; Notizblock; Blume ~; ~ Flower
Habe einen Hals, aber keinen Kopf ~ I have a neck but no head == Flasche ~ Bottle; Hemd ~; ~ Shirt; Gitarre ~; ~ Guitar; Pullover; Geige ~; ~ Violin; ~ Sweater; Vase ~
Je mehr man wegnimmt, desto größer werde ich ~ The more you take away, the bigger I get == Loch ~ Hole; Grube ~; ~ Pit; Graben ~; ~ Ditch
Habe Städte ohne Häuser und Flüsse ohne Wasser ~ I have cities without houses, rivers without water == Landkarte ~ Map; Karte; Globus ~; ~ Globe; Atlas ~; Stadtplan; Weltkarte ~; ~ World map
Gehöre dir, doch andere benutzen mich öfter ~ I am yours, but others use me more == Name; Dein Name ~; ~ Your name; Vorname ~; ~ First name; Telefonnummer ~; ~ Phone number
Habe Zeiger, aber keine Finger ~ I have hands but no fingers == Uhr ~ Clock; Armbanduhr ~; ~ Watch; Wecker ~; ~ Alarm clock; Tacho
Folge dir in der Sonne, verschwinde im Dunkeln ~ I follow you in the sun and vanish in the dark == Schatten ~ Shadow
Sobald du mich aussprichst, bin ich weg ~ Say my name and I am gone == Stille ~ Silence; Schweigen ~; ~ Quiet; Ruhe; Geheimnis ~; ~ Secret

T m-riddles-2 | Rätsel: Was ist gemeint? | Riddles: what is it?
Fällt oft, tut sich aber nie weh ~ It falls often but never gets hurt == Regen ~ Rain; Schnee ~; ~ Snow; Regentropfen ~; ~ Raindrop; Nacht ~; ~ Night; Schneeflocke ~; ~ Snowflake; Temperatur ~; ~ Temperature
Geht durch die Scheibe, ohne sie zu zerbrechen ~ It goes through glass without breaking it == Licht ~ Light; Sonnenlicht ~; ~ Sunlight; Sonnenstrahl ~; ~ Sunbeam; Sonne ~; ~ Sun; Blick
Man muss es erst zerbrechen, bevor man es isst ~ You must break it before you can eat it == Ei ~ Egg; Nuss ~; ~ Nut; Walnuss ~; ~ Walnut; Kokosnuss ~; ~ Coconut
Wird jedes Jahr mehr, aber nie weniger ~ It goes up and never comes down == Alter ~ Your age; Das Alter ~; ~ Age; Lebensalter; Lebensjahre ~; ~ Years; Geburtstage
Reist um die Welt und bleibt doch in der Ecke ~ Travels the world but stays in the corner == Briefmarke ~ Stamp; ~ Postage stamp
Kommt aus der Leitung, läuft ohne Beine ~ It runs but has no legs == Wasser ~ Water; Fluss ~; ~ River; Bach ~; ~ Stream; Nase ~; ~ Nose; Leitungswasser ~; ~ Tap; Zeit ~; ~ Time; ~ Clock
Hat schwarze und weiße Tasten, aber keinen Bildschirm ~ It has black and white keys but opens no door == Klavier ~ Piano; Flügel; Pianoforte; ~ Grand piano; ~ Keyboard; Orgel ~; ~ Organ; Akkordeon ~; ~ Accordion
Wer es benutzt, sieht es nie ~ The one who uses it never sees it == Sarg ~ Coffin; ~ Casket; Grab ~; ~ Grave
Je mehr davon da ist, desto weniger sieht man ~ The more of it there is, the less you see == Dunkelheit ~ Darkness; Nebel ~; ~ Fog; Finsternis ~; ~ The dark; ~ Mist; Rauch ~; ~ Smoke
Hat vier Beine und kann nicht laufen ~ It has four legs but cannot walk == Tisch ~ Table; Stuhl ~; ~ Chair; Bett ~; ~ Bed; Sessel ~; ~ Sofa; Schemel ~; ~ Stool
Wer es erzählt, hat es nicht mehr ~ Share it, and you no longer have it == Geheimnis ~ Secret; Ein Geheimnis ~; ~ A secret

T m-ikea-names | IKEA: Was für ein Produkt ist das? | IKEA: what kind of product is it?
BILLY == Bücherregal ~ Bookcase; Regal ~; ~ Bookshelf; ~ Shelf; Schrank; ~ Shelves; Bücherschrank
MALM == Bett ~ Bed; Bettgestell ~; ~ Bed frame; Doppelbett ~; ~ Double bed; Nachtkästchen ~; ~ Nightstand; Kommode ~; ~ Chest of drawers; ~ Dresser; Nachttisch ~; ~ Bedside table; Schminktisch
PAX == Kleiderschrank ~ Wardrobe; Schrank ~; ~ Closet; Schranksystem; Kasten ~; Garderobe ~
FRAKTA (blau) ~ FRAKTA (blue) == Tasche ~ Bag; Tragetasche ~; ~ Carrier bag; Einkaufstasche ~; ~ Shopping bag; Sack; Tüte ~; ~ Tote bag; Sackerl ~; Einkaufssackerl ~; Einkaufstüte ~
POÄNG == Sessel ~ Armchair; Stuhl ~; ~ Chair; Schwingsessel; Lehnstuhl; Lehnsessel; Fauteuil; Relaxsessel ~; ~ Lounge chair; Schaukelsessel; Schaukelstuhl ~; ~ Rocking chair
LACK == Beistelltisch ~ Side table; Tisch ~; ~ Table; Couchtisch ~; ~ Coffee table; Sofatisch ~; Wohnzimmertisch ~; Kaffeetisch ~; Wandregal ~; ~ Wall shelf; Regal ~; ~ Shelf
KLIPPAN == Sofa; Couch ~; ~ Settee; Zweisitzer ~; ~ Loveseat; Zweiersofa ~; ~ Two-seater; Diwan
BLÅHAJ == Stoffhai ~ Toy shark; Hai ~; ~ Shark; Stofftier ~; ~ Soft toy; Kuscheltier ~; ~ Cuddly toy; Plüschhai; Plüschtier ~; ~ Plush shark; ~ Stuffed shark; Kuschelhai
FÄRGRIK == Tasse ~ Mug; Kaffeetasse ~; ~ Cup; Becher ~; ~ Coffee mug; Häferl; Geschirr
MARKUS == Bürostuhl ~ Office chair; Schreibtischstuhl ~; ~ Desk chair; Schreibtischsessel ~; ~ Computer chair; Drehstuhl ~; ~ Swivel chair; Drehsessel ~; ~ Desk seat; Chefsessel ~; ~ Gaming chair; Computerstuhl ~; Stuhl ~; ~ Chair; Sessel; Bürosessel
HUVUDROLL (im Restaurant) ~ HUVUDROLL (in the restaurant) == Fleischbällchen ~ Meatballs; Köttbullar; Fleischklößchen ~; ~ Meatball; Faschierte Laibchen ~; Faschierte Bällchen ~; Fleischknödel ~; Fleischbälle ~; Hackbällchen

T m-brand-product | Wofür ist die Marke vor allem bekannt? | What is the brand mainly known for?
Steinway & Sons == Klaviere ~ Pianos; Flügel ~; ~ Grand pianos; Klavier ~; ~ Piano; Konzertflügel
Stihl == Motorsägen ~ Chainsaws; Kettensägen ~; ~ Chainsaw; Motorsäge; Kettensäge; Sägen ~; ~ Saws
Rimowa == Koffer ~ Suitcases; Reisekoffer ~; ~ Luggage; ~ Suitcase; ~ Bags; Gepäck
Fender == Gitarren ~ Guitars; E-Gitarren ~; ~ Electric guitars; Gitarre ~; ~ Guitar; E-Gitarre; Verstärker ~; ~ Amplifiers
Montblanc == Füllfederhalter ~ Fountain pens; Füller ~; ~ Pens; Füllfedern; Stifte ~; ~ Pen; Kugelschreiber ~; ~ Fountain pen; Schreibgeräte; Füllfeder
Leica == Kameras ~ Cameras; Fotoapparate ~; ~ Camera; Kamera; Objektive ~; ~ Lenses; Fotokameras
Ray-Ban == Sonnenbrillen ~ Sunglasses; Brillen ~; ~ Glasses; Sonnenbrille; Brille
Swarovski == Kristalle ~ Crystals; Kristallglas ~; ~ Crystal; Glaskristalle; Glas ~; ~ Glass; Schmuck ~; ~ Jewellery; Glassteine; ~ Jewelry
Pirelli == Reifen ~ Tyres; Autoreifen ~; ~ Tires; Kalender ~; ~ Calendar
Dyson == Staubsauger ~ Vacuum cleaners; Föhn ~; ~ Vacuums; ~ Vacuum cleaner; ~ Hoovers; Haartrockner ~; ~ Hair dryers
Zippo == Feuerzeuge ~ Lighters; Feuerzeug ~; ~ Lighter; Benzinfeuerzeuge ~; ~ Cigarette lighters; Sturmfeuerzeuge

T m-car-logo | Welche Automarke hat dieses Logo? | Which car brand has this logo?
Springendes Pferd auf Gelb ~ Prancing horse on yellow == Ferrari
Weiß-blauer Kreis mit vier Feldern ~ Blue and white quartered circle == BMW
Stern mit drei Zacken ~ Three-pointed star == Mercedes-Benz; Mercedes; Daimler
Löwe auf den Hinterbeinen ~ Lion standing on its hind legs == Peugeot
Zorniger Stier ~ Raging bull == Lamborghini; Lambo
Drei ovale Ringe, die ein T bilden ~ Three ovals that form a T == Toyota
Geflügelter Pfeil in Grün ~ Green winged arrow == Škoda; Skoda
Schlange, die einen Menschen verschlingt ~ Snake swallowing a person == Alfa Romeo
Goldenes Kreuz, wie eine Fliege ~ Golden cross shaped like a bow tie == Chevrolet; Chevy
Pferd auf rot-schwarz-goldenem Wappen ~ Horse on a red, black and gold crest == Porsche
Geflügeltes „B“ ~ Winged “B” == Bentley

T m-car-group | Zu welchem Konzern gehört die Automarke? | Which group owns the car brand?
Audi == Volkswagen; VW; VW-Konzern ~; ~ Volkswagen Group; Volkswagen-Konzern
Mini == BMW; BMW Group
Lexus == Toyota
Opel == Stellantis; PSA
Jeep == Stellantis; Fiat Chrysler; Chrysler
Jaguar == Tata; Tata Motors; Jaguar Land Rover; JLR
Volvo (Pkw) ~ Volvo (cars) == Geely
Dacia == Renault; Renault Group
Bentley == Volkswagen; VW; VW-Konzern ~; ~ Volkswagen Group; Volkswagen-Konzern
Kia == Hyundai; Hyundai Motor Group
Rolls-Royce == BMW; BMW Group

T m-car-countries-2 | Aus welchem Land stammt die Automarke? | Which country is the car brand from?
Ferrari == Italien ~ Italy; Italia
Citroën == Frankreich ~ France; Französische Republik ~
Kia == Südkorea ~ South Korea; Korea; Republik Korea ~; ~ Republic of Korea; Süd-Korea; Nordkorea; North Korea
Subaru == Japan; Nippon
BYD == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
Cupra == Spanien ~ Spain; Königreich Spanien ~; España
Mini == Vereinigtes Königreich ~ United Kingdom; England; Großbritannien ~; ~ Great Britain; ~ UK; ~ Britain
Lada == Russland ~ Russia; Sowjetunion ~; ~ Soviet Union; UdSSR ~; ~ USSR; Russische Föderation ~; ~ Russian Federation
Koenigsegg == Schweden ~ Sweden; Sverige
Rimac == Kroatien ~ Croatia; Hrvatska
Chevrolet == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika

T m-mascots | Zu welcher Marke gehört die Figur? | Which brand does the character belong to?
Lila Kuh ~ Purple cow == Milka
Trommelnder rosa Hase ~ Pink bunny beating a drum == Duracell; Energizer
Grüne Eule, die zum Lernen drängt ~ Green owl that nags you to practise == Duolingo
Clown Ronald ~ Ronald the clown == McDonald’s; McDonalds
Glatzköpfiger Muskelmann mit Ohrring ~ Bald, muscular man with an earring == Meister Proper ~ Mr. Clean; Mr. Proper ~; ~ Mr Clean; ~ Flash
Goldener Bär aus Gummi ~ Golden gummy bear == Haribo
Eisbären zu Weihnachten ~ Polar bears at Christmas == Coca-Cola; Coca-Cola Company; Cola ~; ~ Coke; Coca Cola
Tiger Tony ~ Tony the Tiger == Kellogg’s; Frosties; Kelloggs; Frosted Flakes
Kapitän mit Bart und Fischstäbchen ~ Bearded captain with fish fingers == Iglo ~ Birds Eye; Käpt’n Iglo ~; ~ Captain Birds Eye; Iglu; Findus ~; ~ Captain Igloo; ~ Igloo
Rote und gelbe Schokolinse mit Armen und Beinen ~ Red and yellow candies with arms and legs == M&M’s; Treets; M & M; M and Ms; M und Ms; M und M; M and M; M&Ms; M & M’s
Männchen aus Reifen ~ Man made of tyres == Michelin; Bibendum

T m-brand-country-2 | Aus welchem Land stammt die Marke? | Which country is the brand from?
Bosch == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
LG == Südkorea ~ South Korea; Korea; Republik Korea ~; ~ Republic of Korea; Süd-Korea; Nordkorea; North Korea
Philips == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Uniqlo == Japan; Nippon
Gucci == Italien ~ Italy; Italia
Chanel == Frankreich ~ France; Französische Republik ~
Nike == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Swatch == Schweiz ~ Switzerland; Suisse; Svizzera
Swarovski == Österreich ~ Austria; Republik Österreich ~
Electrolux == Schweden ~ Sweden; Sverige
Havaianas == Brasilien ~ Brazil; Brasil

T m-supermarkets | Aus welchem Land stammt die Supermarktkette? | Which country is the supermarket chain from?
Aldi == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Carrefour == Frankreich ~ France; Französische Republik ~
Tesco == Vereinigtes Königreich ~ United Kingdom; England; Großbritannien ~; ~ Great Britain; ~ UK; ~ Britain
Mercadona == Spanien ~ Spain; Königreich Spanien ~; España
Migros == Schweiz ~ Switzerland; Suisse; Svizzera
Billa == Österreich ~ Austria; Republik Österreich ~
Albert Heijn == Niederlande ~ Netherlands; Holland; Königreich der Niederlande ~; ~ the Netherlands; Nederland
Walmart == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Biedronka == Polen ~ Poland; Polska
Esselunga == Italien ~ Italy; Italia
Continente == Portugal

T m-airport-names | In welcher Stadt liegt der Flughafen? | Which city does the airport serve?
Heathrow == London; Londres
Charles de Gaulle == Paris
Schiphol == Amsterdam
Fiumicino == Rom ~ Rome; Roma
John F. Kennedy == New York; New York City; NYC; NY
Barajas == Madrid
Arlanda == Stockholm
Malpensa == Mailand ~ Milan; Milano
O’Hare == Chicago
Ben Gurion == Tel Aviv; Jerusalem; Tel Aviv-Jaffa
Kastrup == Kopenhagen ~ Copenhagen; København

T m-stations | In welcher Stadt steht der Bahnhof? | Which city is the railway station in?
King’s Cross == London; Londres
Gare du Nord == Paris
Termini == Rom ~ Rome; Roma
Atocha == Madrid
Grand Central Terminal == New York; New York City; NYC; NY
Zoologischer Garten == Berlin
Shinjuku == Tokio ~ Tokyo
Santa Lucia (am Kanal) ~ Santa Lucia (by the canal) == Venedig ~ Venice; Venezia; Mestre
Keleti == Budapest
Flinders Street == Melbourne
Sants == Barcelona

T m-car-parts | Auto: Welches Teil ist gemeint? | Car: which part is it?
Damit bestimmt man die Fahrtrichtung ~ Turn it and the whole car turns too == Lenkrad ~ Steering wheel; Volant; Lenker ~; ~ Wheel; Steuer
Hält bei Regen die Sicht frei ~ Keeps your view clear in the rain == Scheibenwischer ~ Windscreen wiper; Wischer ~; ~ Wiper; ~ Windshield wiper; ~ Wipers; Scheibenwischerblatt
Bläst sich beim Aufprall in Millisekunden auf ~ Inflates in milliseconds in a crash == Airbag
Reinigt die Abgase ~ Cleans the exhaust gases == Katalysator ~ Catalytic converter; Kat ~; ~ Cat; Partikelfilter ~; ~ Particulate filter; ~ Catalyst; Dieselpartikelfilter; Rußpartikelfilter
Pedal ganz links bei Schaltwagen ~ Left-hand pedal in a manual car == Kupplung ~ Clutch; Kupplungspedal
Zeigt an, dass man abbiegt ~ Blinks when you turn off == Blinker ~ Indicator; Fahrtrichtungsanzeiger ~; ~ Turn signal; Richtungsanzeiger ~; ~ Indicators
Liegt im Kofferraum, falls ein Reifen platzt ~ For when you have a flat == Reserverad ~ Spare wheel; Ersatzrad ~; ~ Spare tyre; ~ Spare tire; Notrad ~; ~ Spare; Reservereifen; ~ Jack; Wagenheber
Lässt das Gemisch im Benzinmotor explodieren ~ Ignites the mixture in a petrol engine == Zündkerze ~ Spark plug; Zündkerzen ~; ~ Spark plugs
Zeigt, was hinter dem Auto los ist ~ Shows what is going on behind you == Rückspiegel ~ Rear-view mirror; Rückfahrkamera ~; ~ Reversing camera; Spiegel ~; ~ Mirror; Seitenspiegel ~; ~ Wing mirror; ~ Backup camera; Außenspiegel ~; ~ Side mirror; ~ Rearview mirror
Schnallt Fahrgäste fest ~ Click! Holds everyone in place == Sicherheitsgurt ~ Seat belt; Gurt ~; ~ Belt; Anschnallgurt ~; ~ Safety belt
Zeigt, wie weit das Auto schon gefahren ist ~ Shows how far the car has ever been driven == Kilometerzähler ~ Odometer; Tacho ~; ~ Mileometer; Tachometer ~; ~ Milometer; Wegstreckenzähler; ~ Mileage counter; Hodometer ~

T m-vehicle-clue | Welches Verkehrsmittel ist gemeint? | Which means of transport is it?
Schwarzes Boot in Venedig ~ Black boat in Venice == Gondel ~ Gondola
Fahrrad für zwei hintereinander ~ Bicycle for two, one behind the other == Tandem
Zwei Räder nebeneinander, im Stehen, seit 2001 ~ Self-balancing two-wheeler you stand on, 2001 == Segway; Hoverboard
Riesiges Luftschiff wie die „Hindenburg“ ~ Giant airship like the Hindenburg == Zeppelin; ~ Blimp
Schwebt knapp über Wasser und Land, mit Propellern ~ Floats just above water and land, with propellers == Luftkissenboot ~ Hovercraft; Luftkissenfahrzeug
Taxi, das ein Mensch zu Fuß oder per Rad zieht ~ Taxi pulled by a person on foot or pedalling == Rikscha ~ Rickshaw; ~ Pedicab
Boot mit zwei Rümpfen ~ Boat with two hulls == Katamaran ~ Catamaran
Korb mit Brenner, startet am liebsten früh am Morgen ~ Basket with a burner, best launched at dawn == Heißluftballon ~ Hot-air balloon; Ballon ~; ~ Balloon
Geschlossene Kabine am Drahtseil, in den Bergen ~ Closed cabin on a wire, up a mountain == Seilbahn ~ Cable car; Gondel ~; ~ Gondola; Gondelbahn ~; ~ Aerial tramway; Kabinenbahn ~; ~ Gondola lift; Luftseilbahn
Von Hunden oder Rentieren über Schnee gezogen ~ Pulled over snow by dogs or reindeer == Schlitten ~ Sleigh; Hundeschlitten ~; ~ Sled; ~ Sledge; ~ Dog sled; Rentierschlitten
Fährt unter Wasser, mit Periskop ~ Travels underwater, has a periscope == U-Boot ~ Submarine; Unterseeboot ~; ~ Sub

C m-traffic-signs | Gefahr, Verbot, Gebot oder Hinweis: Was bedeutet das Verkehrszeichen? | Danger, prohibition, order or information: what does the road sign mean?
ch: g | Gefahr | Danger
ch: v | Verbot | Prohibition
ch: b | Gebot | Order
ch: h | Hinweis | Information
Rotes Dreieck, darin eine Kuh ~ Red triangle with a cow == g
Blauer Kreis, weißer Pfeil nach rechts ~ Blue circle, white arrow to the right == b
Roter Kreis, weißer Querbalken ~ Red circle, white bar == v
Blaues Quadrat mit „P“ ~ Blue square with a “P” == h
Rotes Dreieck, darin eine Schneeflocke ~ Red triangle with a snowflake == g
Weißer Kreis, roter Rand, darin ein Lkw ~ White circle, red edge, with a lorry == v
Blauer Kreis mit weißem Fahrrad ~ Blue circle with a white bicycle == b
Blaues Schild mit rotem Kreuz ~ Blue sign with a red cross == h
Rotes Dreieck, darin zwei Buckel ~ Red triangle with two bumps == g
Roter Rand, rotes Auto neben schwarzem ~ Red edge, a red car beside a black one == v
Blauer Kreis mit weißer „30“ ~ Blue circle with a white “30” == b

F m-brand-facts | Marken: Stimmt das? | Brands: is it true?
Adidas und Puma wurden von zwei Brüdern gegründet ~ Adidas and Puma were founded by two brothers == +
Lamborghini baute zuerst Traktoren ~ Lamborghini started with tractors == +
Fanta wurde in Deutschland erfunden ~ Fanta was invented in Germany == + ## 1940
Im FedEx-Logo versteckt sich ein Pfeil ~ There is a hidden arrow in the FedEx logo == +
IKEA ist nach einem schwedischen See benannt ~ IKEA is named after a Swedish lake == - ## Initialen des Gründers ~ founder’s initials
Häagen-Dazs kommt aus Dänemark ~ Häagen-Dazs is Danish == - ## USA, Fantasiename ~ USA, made-up name
Der Name LEGO bedeutet „spiel gut“ ~ The name LEGO means “play well” == +
Coca-Cola gab es von Anfang an in Dosen ~ Coca-Cola came in cans from the start == -
Rolls-Royce baut auch heute Flugzeugtriebwerke ~ Rolls-Royce makes aircraft engines today == +
Der Nike-Swoosh kostete zuerst nur 35 Dollar ~ The Nike swoosh first cost only $35 == +
Red Bull wurde in den USA erfunden ~ Red Bull was invented in the USA == - ## Thailand/Österreich ~ Thailand/Austria

T m-slogans | Welche Marke wirbt oder warb so? | Which brand uses or used this slogan?
Freude am Fahren ~ The ultimate driving machine == BMW
Quadratisch. Praktisch. Gut. ~ Quality in a square (chocolate) == Ritter Sport
Nichts ist unmöglich. ~ Let’s go places == Toyota
Geiz ist geil! ~ Never knowingly undersold == Saturn ~ John Lewis
Ich bin doch nicht blöd. ~ Expect more. Pay less. == Media Markt ~ Target; MediaMarkt; Mediamarkt
… verleiht Flügel ~ … gives you wings == Red Bull
Wohnst du noch oder lebst du schon? ~ The wonderful everyday == IKEA
Morgens halb zehn in Deutschland ~ Have a break == Knoppers ~ KitKat; ~ Kit Kat
… macht Kinder froh ~ Hippy … kids and grown-ups love it so == Haribo
Weil ich es mir wert bin ~ Because you’re worth it == L’Oréal; L’Oréal Paris; Oreal; Loreal
Wir lieben Lebensmittel. ~ Every little helps == Edeka ~ Tesco

T m-generic-names | Markenname für alles: Was ist es eigentlich? | Brand name for everything: what is it really?
Tempo ~ Kleenex == Taschentuch ~ Tissue; Papiertaschentuch ~; ~ Paper tissue; Taschentücher ~; ~ Tissues; ~ Handkerchief
Tesa oder Tixo ~ Sellotape == Klebeband ~ Sticky tape; Klebestreifen ~; ~ Adhesive tape; ~ Tape; ~ Clear tape
Edding ~ Sharpie == Filzstift ~ Marker; Permanentmarker ~; ~ Permanent marker; ~ Marker pen; Faserschreiber ~; ~ Felt-tip pen; Stift ~; ~ Pen
Labello ~ Chapstick == Lippenpflegestift ~ Lip balm; Lippenbalsam ~; ~ Lip salve; Lippenstift; Lippenpflege
Uhu ~ Pritt Stick == Klebstoff ~ Glue; Kleber ~; ~ Adhesive; Klebestift
Zewa ~ Bounty (not the chocolate) == Küchenrolle ~ Paper towel; Küchenpapier ~; ~ Paper towels; Haushaltspapier ~; ~ Kitchen roll; Küchentuch; Haushaltsrolle
Q-Tip ~ Q-tip == Wattestäbchen ~ Cotton bud; Ohrenstäbchen ~; ~ Cotton swab; Ohrstäbchen ~; ~ Cotton buds
Post-it == Haftnotiz ~ Sticky note; Klebezettel ~; ~ Sticky notes; Notizzettel ~; ~ Note; Haftnotizzettel
Tipp-Ex ~ Tipp-Ex or Wite-Out == Korrekturflüssigkeit ~ Correction fluid; Korrekturlack; Korrekturband ~; ~ Correction tape; Tippex ~; ~ Whiteout; Korrekturstift
Inbus ~ Allen key == Sechskantschlüssel ~ Hex key; Innensechskant ~; ~ Hexagon key; Innensechskantschlüssel ~; ~ Hex wrench; Sechskant; Schraubenschlüssel
Aspirin == Schmerzmittel ~ Painkiller; Schmerztablette ~; ~ Pain reliever; Acetylsalicylsäure ~; ~ Acetylsalicylic acid; Kopfschmerztablette ~; ~ Headache tablet; ASS

C m-brand-kind | Auto, Uhr, Mode oder Bier? | Car, watch, fashion or beer?
ch: a | Auto | Car
ch: u | Uhr | Watch
ch: m | Mode | Fashion
ch: b | Bier | Beer
Omega == u
Moretti == b
Prada == m
Polestar == a
Patek Philippe == u
Stella Artois == b
Balenciaga == m
Lancia == a
Seiko == u
Asahi == b
Subaru == a

C m-brand-colours | Welche Farbe hat das Logo vor allem? | What is the main colour of the logo?
ch: r | Rot | Red
ch: b | Blau | Blue
ch: g | Grün | Green
ch: l | Lila | Purple
Coca-Cola == r
Spotify == g
Facebook == b
Milka == l
Netflix == r
WhatsApp == g
Twitch == l
Starbucks == g
YouTube == r
PayPal == b
Nivea == b

T m-ship-clue | Welches Schiff ist gemeint? | Which ship is it?
Sank 1912 nach einem Eisberg ~ Sank in 1912 after hitting an iceberg == Titanic
Kenterte 2012 vor der Insel Giglio ~ Capsized in 2012 off the island of Giglio == Costa Concordia
Blockierte 2021 den Suezkanal ~ Blocked the Suez Canal in 2021 == Ever Given; Evergreen
Deutsches Schlachtschiff, 1941 versenkt ~ German battleship sunk in 1941 == Bismarck
Mit Tieren aller Art, vor der Sintflut ~ Carried two of every animal before the flood == Arche Noah ~ Noah’s Ark; Arche ~; ~ The Ark
Sank 1628 in Stockholm auf der Jungfernfahrt ~ Sank in Stockholm on her maiden voyage in 1628 == Vasa; Wasa
Meuterei gegen Kapitän Bligh, 1789 ~ Mutiny against Captain Bligh, 1789 == Bounty; HMS Bounty
Santa María, Pinta und … ~ Santa María, Pinta and … == Niña
Shackletons Schiff, vom Eis zerdrückt ~ Shackleton’s ship, crushed by ice == Endurance
Greenpeace-Schiff, 1985 in Neuseeland gesprengt ~ Greenpeace ship blown up in New Zealand in 1985 == Rainbow Warrior
Geisterschiff, 1872 ohne Mannschaft gefunden ~ Ghost ship found without a crew in 1872 == Mary Celeste; Marie Celeste

R m-top-speeds | Ordne nach Höchst- oder Rekordgeschwindigkeit. | Order by top speed. | 1 = am langsamsten | 1 = slowest
E-Scooter (Deutschland, erlaubt) ~ E-scooter (legal limit in Germany) # 20 km/h
Titanic # 43 km/h
Zeppelin „Hindenburg“ ~ Airship Hindenburg # ca. 135 km/h ~ c. 135 km/h
ICE 3 (Fahrplan) ~ ICE 3 train (in service) # 300 km/h
Transrapid Shanghai ~ Shanghai maglev train # 431 km/h
Bugatti Chiron (Rekord) ~ Bugatti Chiron (record) # 490 km/h
Airbus A320 im Reiseflug ~ Airbus A320 cruising # ca. 830 km/h ~ c. 830 km/h
ThrustSSC (schnellstes Auto) ~ ThrustSSC (fastest car) # 1.228 km/h ~ 1,228 km/h
Concorde # ca. 2.180 km/h ~ c. 2,180 km/h
Lockheed SR-71 „Blackbird“ ~ Lockheed SR-71 Blackbird # ca. 3.530 km/h ~ c. 3,530 km/h
ISS # ca. 28.000 km/h ~ c. 28,000 km/h

R m-transport-first | Ordne nach dem ersten Mal. | Order by when it first happened. | 1 = am frühesten | 1 = earliest
Flug im Heißluftballon mit Menschen ~ Hot-air balloon flight with people # 1783
Öffentliche Dampfeisenbahn für Personen ~ Public steam railway for passengers # 1825
U-Bahn in London ~ London Underground # 1863
Auto von Carl Benz ~ Carl Benz’s car # 1886
Motorflug der Brüder Wright ~ Wright brothers’ powered flight # 1903
Alleinflug über den Atlantik (Lindbergh) ~ Solo flight across the Atlantic (Lindbergh) # 1927
Dreipunktgurt im Serienauto ~ Three-point seat belt in a production car # 1959
Shinkansen in Japan # 1964
Linienflug der Concorde ~ Concorde passenger service # 1976
Eurotunnel unter dem Ärmelkanal ~ Channel Tunnel # 1994
Tesla Model S # 2012

R m-company-ages | Ordne nach dem Gründungsjahr. | Order by founding year. | 1 = am frühesten | 1 = earliest
Beretta # 1526
Faber-Castell # 1761
Siemens # 1847
Levi’s # 1853
Heineken # 1864
Nestlé # 1866
Ford # 1903
Boeing # 1916
Disney # 1923
Honda # 1948
Nike # 1964

N m-traffic-numbers | Unterwegs: Wie viele? | On the road: how many?
Tempolimit innerorts in Deutschland (km/h) ~ Speed limit in German towns (km/h) == 50
Höchsttempo auf Österreichs Autobahnen (km/h) ~ Speed limit on Austrian motorways (km/h) == 130
Autobahn-Tempolimit in der Schweiz (km/h) ~ Motorway speed limit in Switzerland (km/h) == 120
Notruf in ganz Europa ~ Emergency number across Europe == 112
Triebwerke einer Boeing 747 ~ Engines on a Boeing 747 == 4
Sitzreihe, die in vielen Flugzeugen fehlt ~ Row number missing on many planes == 13
Mindestalter fürs Alleinfahren (meist in der EU) ~ Minimum age to drive alone in most EU countries == 18
Jahr, in dem die Titanic sank ~ Year the Titanic sank == 1912
Schornsteine der Titanic ~ Funnels on the Titanic == 4
Meter einer Seemeile ~ Metres in a nautical mile == 1852
Sterne auf der Euro-NCAP-Bestnote ~ Stars for a top crash-test score == 5

T m-ship-terms | An Bord: Was ist gemeint? | On board: what is it?
Vorderster Teil des Schiffs ~ Front end of a ship == Bug ~ Bow; ~ Prow
Hinterster Teil des Schiffs ~ Back end of a ship == Heck ~ Stern; Achtern ~; ~ Aft
Links, in Fahrtrichtung gesehen ~ Left, facing forward == Backbord ~ Port; ~ Larboard; ~ Port side
Rechts, in Fahrtrichtung gesehen ~ Right, facing forward == Steuerbord ~ Starboard
Schweres Eisen, das das Schiff am Grund festhält ~ Heavy iron that holds the ship in place == Anker ~ Anchor
Senkrechter Pfahl, an dem die Segel hängen ~ Upright pole that carries the sails == Mast; Mastbaum
Schlafraum mit Bullauge ~ Bedroom with a porthole == Kabine ~ Cabin; Kajüte ~; ~ Stateroom; Koje ~; ~ Berth
Schwarze Fahne mit Totenkopf ~ Black flag with a skull == Jolly Roger; Piratenflagge ~; ~ Pirate flag; Totenkopfflagge ~; ~ Skull and crossbones; Piratenfahne
Maß für das Tempo auf See ~ Unit of speed at sea == Knoten ~ Knot; ~ Knots
Rund, orange, wird Ertrinkenden zugeworfen ~ Round, orange, thrown to a drowning person == Rettungsring ~ Lifebuoy; ~ Life ring; ~ Lifebelt; ~ Life preserver; Schwimmreifen; ~ Life buoy
Notruf mit drei kurzen, drei langen, drei kurzen ~ Emergency signal: three short, three long, three short == SOS; S.O.S.

T m-emoji-films | Welcher Film steckt in den Emojis? | Which film do the emojis show?
🚢🧊💔 == Titanic
🦁👑🌅 == Der König der Löwen ~ The Lion King; König der Löwen ~; ~ Lion King
🦈🏖️😱 == Der weiße Hai ~ Jaws; Weißer Hai
🐠🔍🌊 == Findet Nemo ~ Finding Nemo; Nemo; Findet Dorie ~; ~ Finding Dory
👻🚫🔫 == Ghostbusters; Ghostbusters – Die Geisterjäger
🦖🏝️🚙 == Jurassic Park; Jurassic World
🧙‍♂️💍🌋 == Der Herr der Ringe ~ The Lord of the Rings; Herr der Ringe ~; ~ Lord of the Rings
🐀👨‍🍳🍲 == Ratatouille; Ratatui
🏠🎈👴 == Oben ~ Up
❄️👸⛄ == Die Eiskönigin ~ Frozen; Die Eiskönigin – Völlig unverfroren; Eiskönigin
🍫🏭🎩 == Charlie und die Schokoladenfabrik ~ Charlie and the Chocolate Factory; Wonka ~; ~ Willy Wonka; ~ Willy Wonka and the Chocolate Factory

T m-emoji-films-2 | Welcher Film oder welche Serie steckt in den Emojis? | Which film or series do the emojis show?
⚡👓🦉 == Harry Potter
🕷️👦🏙️ == Spider-Man; Spiderman
🤠🚀🧸 == Toy Story
🐼🥋🍜 == Kung Fu Panda
🦑🎮💰 == Squid Game
🐉👑🗡️❄️ == Game of Thrones; House of the Dragon; Das Lied von Eis und Feuer
🃏🦇🏙️ == Batman; Joker; The Dark Knight ~
🚗⚡⏰🧑‍🔬 == Zurück in die Zukunft ~ Back to the Future
⚗️👨‍🏫💎🏜️ == Breaking Bad
🌹👹📚 == Die Schöne und das Biest ~ Beauty and the Beast
🍎👸7️⃣ == Schneewittchen ~ Snow White; Schneewittchen und die sieben Zwerge ~; ~ Snow White and the Seven Dwarfs

T m-emoji-tales | Welches Märchen oder Buch steckt in den Emojis? | Which tale or book do the emojis show?
👧🧺🐺👵 == Rotkäppchen ~ Little Red Riding Hood; ~ Red Riding Hood
👠🎃🐁🕛 == Aschenputtel ~ Cinderella
👫🍬🏠🧙‍♀️ == Hänsel und Gretel ~ Hansel and Gretel
🐸💋🤴 == Der Froschkönig ~ The Frog Prince; Froschkönig ~; ~ Frog Prince; ~ The Princess and the Frog
👸😴🌹💯 == Dornröschen ~ Sleeping Beauty
👱‍♀️🗼💇 == Rapunzel
🐋⚓👨‍✈️ == Moby Dick
🐇🕳️🎩☕ == Alice im Wunderland ~ Alice in Wonderland; ~ Alice’s Adventures in Wonderland
🌹🪐👑👦 == Der kleine Prinz ~ The Little Prince
🎈🌍8️⃣0️⃣ == In 80 Tagen um die Welt ~ Around the World in Eighty Days; In achtzig Tagen um die Welt; Reise um die Erde in 80 Tagen ~; ~ Around the World in 80 Days
🧛🏰🦇 == Dracula

T m-emoji-places | Welche Stadt oder welches Land ist gemeint? | Which city or country is it?
🗽🍎🚕 == New York; New York City; NYC; NY; USA
🗼🥐❤️ == Paris; Frankreich ~; ~ France
🍕🏛️⛲🛵 == Rom ~ Rome; Roma; Italien ~; ~ Italy
🦘🐨🏄 == Australien ~ Australia
🍣🗻🌸 == Japan; Nippon
🎰🎲🏜️ == Las Vegas
🎬⭐🌴 == Los Angeles; Malibu; LA; Santa Monica; Hollywood
🐫🔺🔺 == Ägypten ~ Egypt; Kairo ~; ~ Cairo; Gizeh ~; ~ Giza
🍁🏒🦫 == Kanada ~ Canada; Québec ~; ~ Quebec
☕🎻🎡 == Wien ~ Vienna; Österreich ~; ~ Austria
🌉🌁🚋🦭 == San Francisco; SF; Frisco

T m-app-clue | Welche App oder Website ist gemeint? | Which app or website is it?
Nach rechts wischen heißt „gefällt mir“ ~ Swipe right if you like someone == Tinder; Bumble
Lied erkennen, indem man das Handy hinhält ~ Names the song that is playing near you == Shazam; SoundHound
Musikstreaming aus Schweden ~ Music streaming from Sweden == Spotify
Freies Lexikon, an dem alle mitschreiben ~ Free encyclopaedia anyone can edit == Wikipedia
Zimmer bei Privatleuten buchen ~ Book a room in somebody’s home == Airbnb
Fotos verschwinden nach dem Ansehen ~ Photos vanish once they are viewed == Snapchat
Kurze Videos, früher Musical.ly ~ Short videos, formerly Musical.ly == TikTok; Tik Tok
Beruf, Lebenslauf und Netzwerken ~ Jobs, CVs and professional networking == LinkedIn; Xing
Fahrdienst per App aus San Francisco, seit 2009 ~ Ride-hailing app from San Francisco, since 2009 == Uber; Lyft
Pinnwände voller Bilder und Ideen ~ Boards full of pictures and ideas == Pinterest
Chatten in „Servern“, beliebt bei Gamern ~ Chat “servers” loved by gamers == Discord

T m-ai-companies | Welche Firma steckt hinter der KI? | Which company is behind the AI?
ChatGPT == OpenAI; Open AI
Claude == Anthropic
Zwillinge ~ Gemini == Google; Alphabet; Google DeepMind
Copilot == Microsoft; GitHub
Lama ~ Llama == Meta; Facebook
Grok == xAI; X; SpaceX
Siri == Apple; Apple Inc
Alexa == Amazon
Sora (Videos) ~ Sora (videos) == OpenAI; Open AI
AlphaGo == DeepMind; Google; Google DeepMind; Alphabet
Watson (gewann „Jeopardy!“) ~ Watson (won “Jeopardy!”) == IBM

T m-device-makers | Von welcher Firma ist das Gerät? | Which company makes the device?
Kindle == Amazon
PlayStation == Sony
Xbox == Microsoft
Switch == Nintendo
Galaxy S25 == Samsung
iPad == Apple; Apple Inc
Pixel (Handy) ~ Pixel (phone) == Google; Alphabet
ThinkPad == Lenovo; IBM
Walkman == Sony
Roomba == iRobot; Picea; Picea Robotics
Quest (VR-Brille) ~ Quest (VR headset) == Meta; Facebook; Oculus

T m-net-words | Internet: Welcher Begriff ist gemeint? | Internet: which term is it?
Selbst aufgenommenes Foto von sich ~ Photo you take of yourself == Selfie
Mehrere Folgen am Stück schauen ~ Getting through a whole season in one night == Binge-Watching ~ Binge-watching; Bingen ~; ~ Bingeing; Serienmarathon ~; ~ Marathon; Komaglotzen
Provoziert im Netz absichtlich andere ~ Someone who provokes others online for fun == Troll; Hater ~
Schlagwort mit Rautezeichen davor ~ Keyword with a pound sign in front == Hashtag
Hörsendung zum Abonnieren ~ Audio show you can subscribe to == Podcast
Verdient Geld mit Followern und Werbung ~ Earns money from followers and advertising == Influencer; Influencerin; Creator ~; ~ Content creator
Titel wie „Du wirst nicht glauben, was dann geschah“ ~ Headline like “You won’t believe what happened next” == Clickbait; Klickköder
Plötzlich nicht mehr antworten und verschwinden ~ Suddenly cutting all contact without a word == Ghosting; Ghosten ~; ~ Ghost
Kleine bewegte Bildchen im Chat ~ Short looping image in a chat == GIF; Sticker
Teil des Netzes, erreichbar mit dem Tor-Browser ~ Part of the web reached with the Tor browser == Darknet ~ Dark web; Dark Web ~; Darkweb ~; ~ Dark net; Deep Web ~; ~ Deep web
Mit falscher Identität online verlieben lassen ~ Luring someone online with a fake identity == Catfishing; Catfish; Love Scamming ~; ~ Romance scam; Romance Scamming; Love Scam; Fakeprofil ~; ~ Fake profile; Heiratsschwindel

T m-shortcuts | Was macht die Tastenkombination (Windows)? | What does the keyboard shortcut do (Windows)?
Strg + C ~ Ctrl + C == Kopieren ~ Copy; Kopiert ~; ~ Copies
Strg + V ~ Ctrl + V == Einfügen ~ Paste; ~ Pastes; ~ Insert
Strg + Z ~ Ctrl + Z == Rückgängig machen ~ Undo; Rückgängig ~; ~ Undo last action; Zurück ~; ~ Go back
Strg + X ~ Ctrl + X == Ausschneiden ~ Cut; ~ Cuts
Strg + F ~ Ctrl + F == Suchen ~ Find; Suche ~; ~ Search; Finden
Strg + P ~ Ctrl + P == Drucken ~ Print
Strg + S ~ Ctrl + S (German: Strg + S) == Speichern ~ Save; Abspeichern
Alt + Tab == Zwischen Fenstern wechseln ~ Switch windows; Fenster wechseln ~; ~ Switch between windows; Programm wechseln ~; ~ Switch programs; ~ Switch apps; Fensterwechsel ~; ~ Change window; App wechseln; ~ Change windows; Programme wechseln; Fenster umschalten
Alt + F4 == Fenster schließen ~ Close window; Programm schließen ~; ~ Close the program; Schließen ~; ~ Close; Beenden ~; ~ Quit; Programm beenden ~; ~ Exit; ~ Close the window; ~ Close app; ~ Shut down; Herunterfahren
F5 im Browser ~ F5 in a browser == Seite neu laden ~ Reload the page; Neu laden ~; ~ Refresh; Aktualisieren ~; ~ Reload; Seite aktualisieren ~; ~ Refresh the page; ~ Refresh page; ~ Reload page; ~ Refreshes the page
Windows-Taste + L ~ Windows key + L == Bildschirm sperren ~ Lock the screen; Sperren ~; ~ Lock; PC sperren ~; ~ Lock the computer; Computer sperren ~; ~ Lock the PC; ~ Lock screen; Abmelden

T m-pc-parts | Computer: Was ist gemeint? | Computers: what is it?
Das „Gehirn“ des Computers ~ The computer’s “brain” == Prozessor ~ Processor; CPU; Hauptprozessor; ~ Chip
Zeigegerät mit Rad und zwei Tasten ~ Pointing device with a wheel and two buttons == Maus ~ Computer mouse; Computermaus ~; ~ Mouse
Darauf sitzen Prozessor, Speicher und alle Stecker ~ Holds the processor, the memory and all the sockets == Hauptplatine ~ Motherboard; Mainboard ~
Sorgt für Bilder und 3D in Spielen ~ Draws the images and 3D in games == Grafikkarte ~ Graphics card; GPU; ~ Video card; Grafikchip
Kühlt mit Rotorblättern und rauscht ~ Cools with spinning blades, and hums == Lüfter ~ Fan; Ventilator ~; ~ Cooling fan; Kühler ~; ~ Cooler
Verteilt das Internet in der Wohnung ~ Spreads the internet around the home == Router; WLAN-Router ~; ~ Wi-Fi router; Modem ~; ~ Hub; Access Point
Kleiner Datenspeicher für die Hosentasche ~ Small memory for your pocket == USB-Stick ~ USB stick; Stick ~; ~ Flash drive; ~ Memory stick; ~ Thumb drive; ~ USB drive; ~ Pen drive; Speicherstick
Unter der Laptop-Tastatur, mit dem Finger bedient ~ Below a laptop’s keyboard, worked with a finger == Touchpad; Trackpad ~
Dreht sich im PC, wird von SSDs verdrängt ~ Spins inside the PC, being replaced by SSDs == Festplatte ~ Hard drive; HDD; ~ Hard disk; ~ Hard disk drive; Harddisk
Macht aus Papier digitale Bilder ~ Turns paper into digital images == Scanner
Quadratischer Datenträger, heute Speichersymbol ~ Square, held 1.44 MB, lives on as the “save” icon == Diskette ~ Floppy disk; Floppy ~; Floppy Disk ~

T m-tech-people | Technik: Wer ist gemeint? | Tech: who is it?
Stellte 2007 im Rollkragenpulli das iPhone vor ~ Unveiled the iPhone in a black turtleneck, 2007 == Steve Jobs; Jobs; Steve Wozniak; Wozniak
Gründete Microsoft, heute Stifter ~ Microsoft founder turned philanthropist == Bill Gates; Gates; Paul Allen; Allen
Knackte die Enigma, Test für Maschinen ~ Broke Enigma, has an AI test named after him == Alan Turing
Schrieb 1843 das erste Computerprogramm ~ Wrote the first computer program in 1843 == Ada Lovelace; Lovelace
Erfand am CERN das World Wide Web ~ Invented the World Wide Web at CERN == Tim Berners-Lee; Berners-Lee; Berners Lee
Kaufte 2022 Twitter und nannte es X ~ Bought Twitter in 2022 and renamed it X == Elon Musk; Musk
Gründete Facebook im Studentenheim ~ Founded Facebook in his college dorm == Mark Zuckerberg; Zuckerberg; Dustin Moskovitz; Eduardo Saverin
Begann mit einem Online-Buchladen ~ Started with an online bookshop == Jeff Bezos; Bezos
Finne, schrieb den Kern von Linux ~ Finn who wrote the Linux kernel == Linus Torvalds; Torvalds
Enthüllte 2013 die Überwachung durch die NSA ~ Exposed NSA surveillance in 2013 == Edward Snowden
Chef von OpenAI, wurde 2023 kurz gefeuert ~ OpenAI boss, briefly fired in 2023 == Sam Altman

T m-fiction-ai | Roboter und Computer: Aus welchem Film oder welcher Serie? | Robots and computers: from which film or series?
HAL 9000 == 2001: Odyssee im Weltraum ~ 2001: A Space Odyssey; Odyssee im Weltraum ~; ~ Space Odyssey; 2001
R2-D2 == Star Wars; Krieg der Sterne
T-800 == Terminator ~ The Terminator; Der Terminator ~
Agent Smith == Matrix ~ The Matrix
K.I.T.T. == Knight Rider
Bender == Futurama
Marvin, der depressive Roboter ~ Marvin the depressed robot == Per Anhalter durch die Galaxis ~ The Hitchhiker’s Guide to the Galaxy; Anhalter durch die Galaxis ~; ~ Hitchhiker’s Guide; ~ Hitchhiker’s Guide to the Galaxy
Data (Androide auf der Enterprise) ~ Data (android on the Enterprise) == Star Trek; Raumschiff Enterprise; Star Trek: The Next Generation; Star Trek The Next Generation
J.A.R.V.I.S. == Iron Man; Avengers ~; Marvel; The Avengers
Samantha (Stimme im Betriebssystem) ~ Samantha (voice of an operating system) == Her
Sonny, träumt und hilft Will Smith ~ Sonny, who dreams and helps Will Smith == I, Robot; I Robot

T m-youth-words | Jugendsprache: Welches Wort ist gemeint? | Gen Z slang: which word is it?
Peinlich, zum Fremdschämen ~ Embarrassing, makes you squirm == Cringe; Cringy ~; ~ Cringey; Cringe sein
Ahnungslos, verloren ~ Clueless, out of it == Lost; Verpeilt; Planlos
Verdächtig, aus „Among Us“ ~ Suspicious, from Among Us == Sus; Suspekt ~
Charme beim Flirten ~ Charm when flirting == Rizz; Charisma ~
Anrede unter Kumpels, aus Hamburg ~ Term for a friend, two letters shorter than brother == Digga ~ Bro; Diggi ~; ~ Bruh; Digger; Dicka; Bruder
Entspann dich! ~ Relax! == Chill; Chill mal ~; ~ Chill out; Chill dein Leben; Chillen
Angeben, protzen ~ To show off == Flexen ~ Flex; ~ Flexing
Spöttisch für Ältere, die nichts mehr verstehen ~ What the young say to an out-of-touch older person == Boomer ~ OK boomer; OK Boomer ~; Okay Boomer ~; ~ Okay boomer
Ernsthaft, ohne Witz ~ Seriously, no lie == No Cap ~ No cap; Kein Cap ~; ~ Cap; Safe; Wallah; Ehrlich; Auf Ehre
Klar, ganz bestimmt (englisches Wort) ~ Extremely good (food) == Safe ~ Bussin; Save ~; ~ Bussing; Sure ~; ~ Fire
„… dir!“ – sich etwas erlauben ~ Weird internet nonsense like Skibidi Toilet == Gönn ~ Brain rot; Gönn dir ~; ~ Brainrot; Gönnen

T m-old-tech | Welches Gerät oder Medium von früher ist gemeint? | Which old device or medium is it?
Band zum Zurückspulen, mit Bleistift retten ~ Could be rescued with a pencil when tangled == Kassette ~ Cassette; Musikkassette ~; ~ Cassette tape; Audiokassette ~; ~ Audio cassette; MC; ~ Tape
Hat Rillen, dreht sich 33-mal pro Minute ~ Has grooves, turns 33 times a minute == Schallplatte ~ Record; Platte ~; ~ LP; ~ Vinyl record; Vinyl ~; ~ Gramophone record; Langspielplatte
Schickt Papierseiten durchs Telefonnetz ~ Sends paper pages over the phone line == Fax; Faxgerät ~; ~ Fax machine; Telefax
Heimvideo-System, das Betamax besiegte ~ Home video system that beat Betamax == VHS; Videokassette ~; ~ Video cassette; VHS-Kassette ~; ~ VHS tape; Video ~; ~ Video tape; Video Home System
Kleines Gerät, das piepst und eine Nummer zeigt ~ Small device that beeps and shows a number == Pager; Piepser ~; ~ Beeper; Pieper; Funkmeldeempfänger
Nachricht per Draht, Preis pro Wort ~ Message sent by wire and paid per word == Telegramm ~ Telegram; Depesche ~; ~ Cable; ~ Telegraph; Telegraf
Foto kommt sofort aus der Kamera ~ The photo comes straight out of the camera == Polaroid; Sofortbildkamera ~; ~ Instant camera; Polaroidkamera ~; ~ Polaroid camera
Klappert, und am Zeilenende macht es „pling“ ~ Clatters, and goes “ping” at the end of each line == Schreibmaschine ~ Typewriter
Pfeift und rauscht beim Einwählen ins Internet ~ Screeches when dialling up to the internet == Modem
Tragbarer Kassettenspieler von Sony, 1979 ~ Portable tape player by Sony, 1979 == Walkman
Weißer Musikspieler mit Klickrad, 2001 ~ White music player with a click wheel, 2001 == iPod

F m-net-facts | Internet und Handy: Stimmt das? | Internet and phones: is it true?
Die erste SMS lautete „Merry Christmas“ ~ The first text message said “Merry Christmas” == + ## 1992
Die erste Webcam filmte eine Kaffeekanne ~ The first webcam watched a coffee pot == + ## Cambridge
„Emoji“ kommt vom englischen „emotion“ ~ “Emoji” comes from the word “emotion” == - ## japanisch: Bild + Zeichen ~ Japanese: picture + character
Amazon verkaufte anfangs nur Bücher ~ Amazon only sold books at first == +
Auf Niederländisch heißt das @ „Affenschwanz“ ~ The Dutch call the @ sign a “monkey’s tail” == +
Netflix verschickte anfangs DVDs per Post ~ Netflix started by posting DVDs == +
Das erste Handy wog über ein Kilo ~ The first mobile phone weighed over a kilo == + ## Motorola, 1973
QWERTZ-Tastaturen sind alphabetisch sortiert ~ QWERTY keyboards are in alphabetical order == -
Der Name Google kommt von einer 1 mit 100 Nullen ~ Google’s name comes from a 1 with 100 zeros == +
Der erste Tweet stammt von Elon Musk ~ Elon Musk wrote the first tweet == - ## Jack Dorsey, 2006
Wi-Fi steht für „Wireless Fidelity Institute“ ~ Wi-Fi stands for “wireless fidelity institute” == - ## reiner Fantasiename ~ just a made-up name

F m-net-security | Ist das eine gute Idee? | Is this a good idea?
Für jedes Konto ein eigenes Passwort ~ A different password for every account == +
Zwei-Faktor-Anmeldung einschalten ~ Turning on two-factor login == +
Updates gleich installieren ~ Installing updates straight away == +
Passwort-Manager benutzen ~ Using a password manager == +
Lange Passwörter aus mehreren Wörtern ~ Long passwords made of several words == +
PIN per Telefon an die „Bank“ sagen ~ Telling the “bank” your PIN by phone == -
Gefundenen USB-Stick gleich anstecken ~ Plugging in a USB stick you found == -
Backup auf derselben Festplatte speichern ~ Keeping the backup on the same drive == -
Geburtsdatum als Passwort ~ Your date of birth as your password == -
Unbekannten Anhang „Rechnung.exe“ öffnen ~ Opening an unknown “invoice.exe” == -
Foto der Bordkarte posten ~ Posting a photo of your boarding pass == -

F m-google-graves | Hat Google den Dienst eingestellt? | Has Google shut this down?
Google+ == + ## 2019
Stadia (Spiele) ~ Stadia (games) == + ## 2023
Google Reader == + ## 2013
Picasa == + ## 2016
Google Glass == + ## 2023
Hangouts == + ## 2022
Google Earth == -
Google Lens == -
Google Scholar == -
Chromecast (Gerät) ~ Chromecast (device) == + ## 2024
Google Docs == -

R m-resolutions | Ordne nach Zahl der Pixel. | Order by number of pixels. | 1 = kleinste | 1 = smallest
Game Boy (1989) # 160 × 144
Commodore 64 # 320 × 200
VGA # 640 × 480
SVGA # 800 × 600
XGA # 1024 × 768
HD (720p) # 1280 × 720
Full HD # 1920 × 1080
WQHD # 2560 × 1440
4K (UHD) # 3840 × 2160
5K # 5120 × 2880
8K # 7680 × 4320

R m-tech-history | Ordne nach dem Jahr. | Order by year. | 1 = am frühesten | 1 = earliest
Erste E-Mail mit @ ~ First e-mail with @ # 1971
Erstes tragbares Handy vorgestellt ~ First handheld mobile phone shown # 1973
Erster IBM-PC ~ First IBM PC # 1981
Erste Website geht online ~ First website goes online # 1991
Gründung von Amazon ~ Amazon is founded # 1994
Gründung von Google ~ Google is founded # 1998
Start der Wikipedia ~ Wikipedia is launched # 2001
Gründung von Facebook ~ Facebook is founded # 2004
Bitcoin startet ~ Bitcoin is launched # 2009
AlphaGo besiegt den Go-Meister Lee Sedol ~ AlphaGo beats Go master Lee Sedol # 2016
ChatGPT erscheint ~ ChatGPT is released # 2022

T m-tech-abbr-2 | Wofür steht die Abkürzung? | What does the abbreviation stand for?
KI ~ AI == Künstliche Intelligenz ~ Artificial intelligence
LED == Leuchtdiode ~ Light-emitting diode; Light Emitting Diode
PC == Personal Computer ~ Personal computer
PIN == Persönliche Identifikationsnummer ~ Personal identification number; Personal Identification Number
HD == High Definition ~ High definition; Hochauflösend
UFO == Unbekanntes Flugobjekt ~ Unidentified flying object; Unidentifiziertes Flugobjekt; Unidentified Flying Object
DJ == Disc Jockey ~ Disc jockey; Discjockey ~; ~ Disk jockey; Diskjockey
VIP == Very Important Person ~ Very important person; Sehr wichtige Person
AGB ~ T&C == Allgemeine Geschäftsbedingungen ~ Terms and conditions; ~ Terms & conditions
HIV (das „I“ steht für …) ~ HIV (the “I” stands for …) == Immunschwäche ~ Immunodeficiency; Immundefizienz ~; ~ Immune deficiency; Immun ~; ~ Immune
GmbH ~ Ltd == Gesellschaft mit beschränkter Haftung ~ Limited; ~ Limited company

T m-memes | Internet-Kult: Wer oder was ist gemeint? | Internet legends: who or what is it?
Shiba-Hund, Gesicht einer Kryptowährung ~ Shiba dog, face of a cryptocurrency == Doge; Dogecoin; Kabosu
Mürrisch schauende Katze ~ Cat with a permanent frown == Grumpy Cat
Song von Rick Astley, der als Falle verlinkt wird ~ Rick Astley song used as a prank link == Never Gonna Give You Up; Rickroll; Rickrolling
Kübel mit Eiswasser über den Kopf, 2014 ~ Soaking yourself for ALS research, summer 2014 == Ice Bucket Challenge; ALS Challenge; Ice Bucket; Ice-Bucket-Challenge
Lied aus Korea, erstes Video mit 1 Milliarde Klicks ~ Korean hit, first video to reach 1 billion views == Gangnam Style; Psy
Lied über eine Hai-Familie, meistgesehenes Video ~ Doo doo doo: children’s song, most watched video == Baby Shark
YouTuber, verschenkt Millionen in Challenges ~ YouTuber who gives away millions in challenges == MrBeast; Mr Beast; Mr. Beast; Jimmy Donaldson
Senegalese, der Life-Hacks stumm verspottet ~ Silently mocks silly life hacks on TikTok == Khaby Lame; Khaby
Kleid: Blau-Schwarz oder …? ~ The 2015 dress: blue and black, or …? == Weiß-Gold ~ White and gold; Weiß und Gold ~; ~ White gold; Gold-Weiß ~; ~ Gold and white; Weißgold
Kopf aus der Kloschüssel, Hit bei Kindern 2023 ~ Singing heads in the bathroom, 2023 craze == Skibidi Toilet; Skibidi
Gorilla, 2016 im Zoo von Cincinnati erschossen ~ Gorilla shot at Cincinnati Zoo in 2016 == Harambe

T m-software-kind | Was für ein Programm bzw. eine App ist das (z. B. Musikplayer)? | What kind of program or app is it (e.g. music player)?
Firefox == Browser; Webbrowser ~; ~ Web browser; Internetbrowser ~; ~ Internet browser
Signal == Messenger ~ Messaging app; Messenger-App ~; Nachrichten-App ~; ~ Messaging; Chat; Chat-App ~; ~ Chat app; Nachrichtendienst ~
Photoshop == Bildbearbeitung ~ Photo editor; Bildbearbeitungsprogramm ~; ~ Image editor; Fotobearbeitung ~; ~ Photo editing; Bildbearbeitungssoftware ~; ~ Image editing; Fotobearbeitungsprogramm ~; ~ Picture editor; Grafikprogramm ~; ~ Graphics software; Grafik ~; ~ Graphics
Excel == Tabellenkalkulation ~ Spreadsheet; Tabellen ~; ~ Spreadsheets; Tabellenprogramm ~; ~ Spreadsheet program; Kalkulation ~; Kalkulationsprogramm ~; ~ Spreadsheet software; Tabellenkalkulationsprogramm ~
PowerPoint == Präsentationsprogramm ~ Presentation software; Präsentation ~; ~ Presentation; Präsentationen ~; ~ Presentations; Präsentationssoftware ~; ~ Slides; Folien ~; ~ Slideshow
DuckDuckGo == Suchmaschine ~ Search engine; Suche ~; ~ Search; Browser
Final Cut Pro == Videoschnitt ~ Video editor; Videobearbeitung ~; ~ Video editing; Schnittprogramm ~; ~ Film editing; Videoschnittprogramm ~; ~ Video editing software; Videobearbeitungsprogramm ~; ~ Movie editor; Filmschnitt ~
Outlook == E-Mail-Programm ~ Email program; E-Mail ~; ~ Email; Mail; Mailprogramm ~; ~ Email client; Mail-Client ~; ~ Mail client; Kalender ~; ~ Calendar
Linux == Betriebssystem ~ Operating system; OS
Norton == Virenschutz ~ Antivirus software; Antivirenprogramm ~; ~ Antivirus; Virenscanner ~; ~ Virus scanner; Antivirus-Programm ~; ~ Virus protection; Virenprogramm ~; Antivirensoftware ~; ~ Security software; Sicherheitssoftware ~
Zoom == Videokonferenz ~ Video conferencing; Videoanruf ~; ~ Video call; Videotelefonie ~; ~ Video calls; Videocall ~; ~ Video chat; Videochat ~; ~ Video conference; Videokonferenzen ~; ~ Online meetings; Online-Meeting ~; ~ Meetings

N m-net-numbers | Technik: Welche Zahl ist gesucht? | Tech: which number is it?
Bits in einem Byte ~ Bits in a byte == 8
Zeichen eines Tweets ganz am Anfang (max.) ~ Characters allowed in the first tweets == 140
Zeichen einer SMS (max.) ~ Characters in one text message (max.) == 160
Fehlercode „Seite nicht gefunden“ ~ Error code for “page not found” == 404
Jahr, in dem das erste iPhone erschien ~ Year the first iPhone came out == 2007
Jahr, in dem YouTube startete ~ Year YouTube was launched == 2005
Farben im Google-Logo ~ Colours in the Google logo == 4
F-Tasten auf einer normalen Tastatur ~ F keys on a normal keyboard == 12
Ziffern im Binärsystem ~ Digits in the binary system == 2
Felder in einer IP-Adresse (IPv4) ~ Numbers in an IPv4 address == 4
Watt in einem Kilowatt ~ Watts in a kilowatt == 1000

T m-emoji-proverbs | Welches Sprichwort steckt in den Emojis? | Which saying do the emojis show?
🍎🌳📏 ~ 🍎🌳 == Der Apfel fällt nicht weit vom Stamm ~ The apple doesn’t fall far from the tree; Apfel fällt nicht weit vom Stamm ~; ~ The apple never falls far from the tree
🐦✋🕊️🏠 ~ 🐦✋🌳🐦🐦 == Lieber den Spatz in der Hand als die Taube auf dem Dach ~ A bird in the hand is worth two in the bush; Besser den Spatz in der Hand als die Taube auf dem Dach ~; ~ Bird in the hand
🌅🐦🪱 == Der frühe Vogel fängt den Wurm ~ The early bird catches the worm; Früher Vogel fängt den Wurm ~; ~ Early bird catches the worm; Der frühe Vogel ~; ~ The early bird gets the worm; ~ Early bird
👨‍🍳👨‍🍳👨‍🍳🥣🤢 == Viele Köche verderben den Brei ~ Too many cooks spoil the broth; Zu viele Köche verderben den Brei ~; ~ Too many cooks
🐶🗣️🚫🦷 == Hunde, die bellen, beißen nicht ~ Barking dogs seldom bite; Bellende Hunde beißen nicht ~; ~ Barking dogs never bite; ~ His bark is worse than his bite; ~ All bark and no bite
🪞💔7️⃣ == Scherben bringen Glück ~ Seven years of bad luck; Sieben Jahre Pech ~; ~ 7 years bad luck; 7 Jahre Pech ~; ~ Seven years’ bad luck
🐱🚫🏠🐭💃 == Wenn die Katze aus dem Haus ist, tanzen die Mäuse auf dem Tisch ~ When the cat’s away, the mice will play; Ist die Katze aus dem Haus, tanzen die Mäuse auf dem Tisch ~; ~ When the cat is away the mice will play; Ist die Katze aus dem Haus, tanzen die Mäuse ~; ~ While the cat’s away the mice will play; Wenn die Katze aus dem Haus ist, tanzen die Mäuse
🌧️➡️🌊 ~ 🌧️🐱🐶 == Vom Regen in die Traufe ~ It’s raining cats and dogs; Vom Regen in die Traufe kommen ~; ~ Raining cats and dogs
🦷🎁🐴 == Einem geschenkten Gaul schaut man nicht ins Maul ~ Don’t look a gift horse in the mouth; Geschenktem Gaul schaut man nicht ins Maul ~; ~ Never look a gift horse in the mouth; Einem geschenkten Gaul
✨🚫🏅 == Es ist nicht alles Gold, was glänzt ~ All that glitters is not gold; Nicht alles, was glänzt, ist Gold ~; ~ Not all that glitters is gold; Nicht alles Gold, was glänzt
🥚🧺 ~ 🥚🥚🥚🧺 == Nicht alle Eier in einen Korb legen ~ Don’t put all your eggs in one basket; Alle Eier in einen Korb legen ~; ~ All your eggs in one basket; ~ Putting all your eggs in one basket; Man soll nicht alle Eier in einen Korb legen

T m-wrong-origin | Der Name täuscht: Aus welchem Land kommt es wirklich? | The name misleads: which country is it really from?
Panamahut ~ Panama hat == Ecuador; Ekuador; Equador
Dänischer Plunder ~ Danish pastry == Österreich ~ Austria; Republik Österreich ~
Hawaii-Pizza ~ Hawaiian pizza == Kanada ~ Canada; Québec ~; ~ Quebec
Kiwi (die Frucht) ~ Kiwi (the fruit) == China; Volksrepublik China; ~ People's Republic of China; VR China ~; ~ PRC
„Great Dane“ (Hund, englischer Name) ~ Great Dane == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Glückskekse in der heutigen Form ~ Fortune cookies as we know them == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika; Japan ~
Toast Hawaii == Deutschland ~ Germany; Bundesrepublik Deutschland ~; Bundesrepublik ~; BRD ~; ~ Federal Republic of Germany; Westdeutschland ~; ~ West Germany
Australian Shepherd == USA; Vereinigte Staaten ~; Vereinigte Staaten von Amerika ~; ~ United States; ~ United States of America; ~ US; Amerika ~; ~ America; the States; Nordamerika
Mongolisches Barbecue ~ Mongolian barbecue == Taiwan; Chinese Taipei; Republik Taiwan
Weihnachtsstern (Pflanze) ~ Poinsettia (Christmas star) == Mexiko ~ Mexico; México
India Pale Ale (Bier) ~ India pale ale (beer) == Vereinigtes Königreich ~ United Kingdom; England; Großbritannien ~; ~ Great Britain; ~ UK; ~ Britain

T m-famous-animals | Berühmte Tiere: Welche Tierart war oder ist es? | Famous animals: what species was or is it?
Dolly, 1996 geklont ~ Dolly, cloned in 1996 == Schaf ~ Sheep; Merinoschaf; Lamm; Lamb; Schafe; Merino sheep; ~ Ewe
Laika, 1957 im All ~ Laika, in space in 1957 == Hund ~ Dog; Hündin
Cher Ami, Heldin im Ersten Weltkrieg ~ Cher Ami, First World War hero == Taube ~ Pigeon; Brieftaube ~; ~ Homing pigeon; ~ Carrier pigeon; ~ Dove
Félicette, 1963 im All ~ Félicette, in space in 1963 == Katze ~ Cat; Kater
Phil aus Punxsutawney, Wetterprophet ~ Punxsutawney Phil, weather prophet == Murmeltier ~ Groundhog; Waldmurmeltier ~; ~ Marmot; ~ Woodchuck
Keiko, Star aus „Free Willy“ ~ Keiko, star of Free Willy == Orca; Schwertwal ~; ~ Killer whale; Wal ~; ~ Whale; Killerwal; Orka
Koko, lernte Gebärdensprache ~ Koko, who learned sign language == Gorilla; Affe ~; ~ Ape; Menschenaffe ~; ~ Monkey
Ham, 1961 im All ~ Ham, in space in 1961 == Schimpanse ~ Chimpanzee; Affe ~; ~ Chimp; ~ Monkey; ~ Ape; Menschenaffe
Seabiscuit, Star der 1930er ~ Seabiscuit, star of the 1930s == Pferd ~ Horse; Rennpferd ~; ~ Racehorse
Lonesome George, letzter seiner Art ~ Lonesome George, last of his kind == Schildkröte ~ Tortoise; Riesenschildkröte ~; ~ Giant tortoise; Galapagos-Riesenschildkröte ~; ~ Turtle
Moo Deng, TikTok-Star aus Thailand ~ Moo Deng, TikTok star from Thailand == Zwergflusspferd ~ Pygmy hippo; Flusspferd ~; ~ Hippo; Nilpferd ~; ~ Hippopotamus; ~ Pygmy hippopotamus; Zwergnilpferd

T m-cryptids | Fabelwesen und Phantome: Was ist gemeint? | Creatures of legend: what is it?
Wohnt angeblich in einem See in Schottland ~ Said to live in a lake in Scotland == Ungeheuer von Loch Ness ~ Loch Ness Monster; Nessie; Monster von Loch Ness; Loch-Ness-Monster; Loch Ness; Seeungeheuer
Schneemensch im Himalaya ~ Snowman of the Himalayas == Yeti; ~ Abominable Snowman
Riesiger, haariger Zweibeiner in Nordamerika ~ Big hairy biped of North America == Bigfoot; Sasquatch
Saugt in Lateinamerika Ziegen aus ~ Sucks the blood of goats in Latin America == Chupacabra; Chupacabras
Tentakel, die ganze Schiffe in die Tiefe ziehen ~ Giant squid that drags ships under == Krake ~ Kraken; Der Kraken ~; ~ The Kraken
Versteinert bei Sonnenlicht, wohnt unter Brücken ~ Lives under bridges, turns to stone in sunlight == Troll
Steigt aus dem Grab und frisst Gehirne ~ Rises from the grave and eats brains == Zombie ~ A zombie; Untoter ~; ~ The undead
Löwenkörper mit Menschenkopf ~ Lion’s body, human head == Sphinx
Bewacht am Ende des Regenbogens einen Goldtopf ~ Guards a pot of gold at the end of the rainbow == Leprechaun; Kobold ~; ~ Goblin
Kommt aus der Lampe und erfüllt drei Wünsche ~ Comes out of a lamp and grants three wishes == Dschinn ~ Genie; Flaschengeist ~; ~ Djinn; ~ Jinn; Lampengeist; Geist
Legt Kindern nachts eine Münze unters Kissen ~ Leaves a coin under children’s pillows at night == Zahnfee ~ Tooth fairy; Zahnmaus

T m-mysteries | Rätsel der Geschichte: Wer oder was ist gemeint? | Mysteries of history: who or what is it?
Versunkene Insel aus Platons Schriften ~ Sunken island described by Plato == Atlantis
Mörder von Whitechapel, 1888, nie gefasst ~ Whitechapel murderer of 1888, never caught == Jack the Ripper
Pilotin, 1937 im Pazifik verschollen ~ Pilot lost over the Pacific in 1937 == Amelia Earhart; Earhart
Malaysischer Flug, 2014 verschwunden ~ Malaysian flight that vanished in 2014 == MH370; MH 370; Malaysia-Airlines-Flug 370 ~; ~ Malaysia Airlines Flight 370
Seegebiet zwischen Florida, Puerto Rico und … ~ Sea area where ships are said to disappear == Bermudadreieck ~ Bermuda Triangle; ~ The Bermuda Triangle
Steinkreis in Südengland ~ Stone circle in southern England == Stonehenge
Riesige Bilder in der Wüste Perus ~ Giant drawings in the desert of Peru == Nazca-Linien ~ Nazca Lines; Nazca ~; Nasca-Linien; Nasca
Militärgebiet in Nevada, angeblich mit Aliens ~ Nevada military base, rumoured to hold aliens == Area 51
Buch in unbekannter Schrift, bis heute nicht entziffert ~ Book in an unknown script no one can read == Voynich-Manuskript ~ Voynich manuscript; Voynich
Findelkind, 1828 in Nürnberg aufgetaucht ~ Foundling who appeared in Nuremberg in 1828 == Kaspar Hauser; Hauser
Zeigt angeblich das Abbild Jesu, liegt in Italien ~ Said to bear the image of Jesus, kept in Italy == Turiner Grabtuch ~ Shroud of Turin; Grabtuch von Turin ~; ~ Turin Shroud; Grabtuch ~; ~ Holy Shroud

F m-place-names | Gibt es diesen Ort wirklich? | Does this place really exist?
Hell in Norwegen (friert im Winter zu) ~ Hell in Norway (freezes over in winter) == +
Batman in der Türkei ~ Batman in Turkey == +
Condom in Frankreich ~ Condom in France == +
Å in Norwegen ~ Å in Norway == +
Y in Frankreich ~ Y in France == +
Boring in Oregon, Partnerstadt von Dull ~ Boring in Oregon, twinned with Dull == +
Truth or Consequences in New Mexico == +
Legoland-City in Dänemark (150.000 Einwohner) ~ Legoland City in Denmark (pop. 150,000) == -
Draculaville in Rumänien ~ Draculaville in Romania == -
Gotham City in Spanien ~ Gotham City in Spain == -
Mount Doom in der Schweiz (4.001 m) ~ Mount Doom in Switzerland (4,001 m) == -

F m-odd-museums | Gibt es dieses Museum wirklich? | Does this museum really exist?
Museum der zerbrochenen Beziehungen (Zagreb) ~ Museum of Broken Relationships (Zagreb) == +
Instantnudel-Museum (Japan) ~ Instant noodle museum (Japan) == +
Currywurst-Museum (Berlin, bis 2018) ~ Currywurst museum (Berlin, until 2018) == +
Toilettenmuseum (Neu-Delhi) ~ Museum of toilets (New Delhi) == +
Phallusmuseum (Island) ~ Phallological Museum (Iceland) == +
Museum der schlechten Kunst (USA) ~ Museum of Bad Art (USA) == +
Unterwassermuseum mit Statuen (Cancún) ~ Underwater statue museum (Cancún) == +
Museum der unsichtbaren Fahrräder (Amsterdam) ~ Museum of Invisible Bicycles (Amsterdam) == -
Museum der verlorenen Socken (Oslo) ~ Museum of Lost Socks (Oslo) == -
Nationalmuseum der Warteschlange (London) ~ National Museum of Queuing (London) == -
Museum der vergessenen Passwörter (Zürich) ~ Museum of Forgotten Passwords (Zurich) == -

F m-odd-championships | Gibt es diese Meisterschaft wirklich? | Is this championship real?
Zehenringen (England) ~ Toe wrestling (England) == +
Luftgitarre (Finnland) ~ Air guitar (Finland) == +
Schachboxen ~ Chess boxing == +
Moorschnorcheln (Wales) ~ Bog snorkelling (Wales) == +
Extrembügeln ~ Extreme ironing == +
Gummistiefelweitwurf ~ Wellington boot throwing == +
Schneckenrennen (England) ~ Snail racing (England) == +
Synchronzähneputzen ~ Synchronised toothbrushing == -
Unterwasser-Dudelsack ~ Underwater bagpipes == -
Einparken rückwärts mit Pferdekutsche ~ Reverse parking a horse carriage == -
Schweigen im Chor ~ Choir silence == -

F m-odd-days | Gibt es diesen Tag wirklich? | Is this day really celebrated?
Welttoilettentag ~ World Toilet Day == + ## 19.11. ~ 19 Nov
Star-Wars-Tag ~ Star Wars Day == + ## 4.5. ~ 4 May
Pi-Tag ~ Pi Day == + ## 14.3. ~ 14 March
Handtuchtag ~ Towel Day == + ## 25.5., Douglas Adams ~ 25 May, Douglas Adams
Weltlinkshändertag ~ International Left-Handers Day == + ## 13.8. ~ 13 Aug
Sprich-wie-ein-Pirat-Tag ~ Talk Like a Pirate Day == + ## 19.9. ~ 19 Sept
Internationaler Tag des Kusses ~ International Kissing Day == + ## 6.7. ~ 6 July
Welttag der verlegten Schlüssel ~ World Lost Keys Day == -
Internationaler Tag des kalten Kaffees im Regen ~ International Cold Coffee in the Rain Day == -
UNO-Tag der Bügelfalte ~ UN Day of the Trouser Crease == -
Welttag des dritten Montags ~ World Third Monday Day == -

F m-misconceptions | Stimmt das – oder erzählt man es nur? | True, or just something people say?
Die Chinesische Mauer sieht man vom Mond aus ~ You can see the Great Wall from the Moon == -
Stiere werden vom Rot des Tuchs wütend ~ Bulls are enraged by the colour red == - ## die Bewegung ~ the movement
Strauße stecken den Kopf in den Sand ~ Ostriches bury their heads in the sand == -
Ein Blitz schlägt nie zweimal am selben Ort ein ~ Lightning never strikes the same place twice == -
Eine Münze vom Eiffelturm kann jemanden erschlagen ~ A coin dropped off the Eiffel Tower can kill == -
Lemminge stürzen sich gemeinsam in den Tod ~ Lemmings jump off cliffs together == -
Haie müssen alle ständig schwimmen, sonst ersticken sie ~ All sharks suffocate if they stop swimming == -
Bananen sind krumm, weil sie zum Licht wachsen ~ Bananas curve because they grow towards the light == +
Fledermäuse sind nicht blind ~ Bats can see == +
Heißes Wasser kann schneller gefrieren als kaltes ~ Hot water can sometimes freeze faster than cold == + ## Mpemba-Effekt ~ Mpemba effect
Der Eiffelturm wird im Sommer größer ~ The Eiffel Tower grows in summer == + ## bis 15 cm ~ up to 15 cm

F m-animal-real | Gibt es dieses Tier wirklich? | Is this a real animal?
Blobfisch ~ Blobfish == +
Nacktmull ~ Naked mole-rat == +
Pistolenkrebs ~ Pistol shrimp == +
Yeti-Krabbe ~ Yeti crab == +
Dumbo-Oktopus ~ Dumbo octopus == +
Fingertier ~ Aye-aye == +
Riesenassel der Tiefsee ~ Giant isopod == +
Wolpertinger ~ Jackalope == -
Zwergmammut (lebt auf Sri Lanka) ~ Dwarf mammoth (alive in Sri Lanka) == -
Baumkrake ~ Tree octopus == -
Fliegender Igel ~ Flying hedgehog == -

T m-words-from-names | Das Wort geht auf einen Namen zurück: Was ist es? | The word comes from a person’s name: what is it?
Belegtes Brot, nach einem englischen Earl ~ Snack named after an English earl == Sandwich
Motor und Kraftstoff, nach einem deutschen Ingenieur ~ Engine and fuel, after a German engineer == Diesel
Gemeinsames Meiden, nach einem Gutsverwalter ~ To shun someone, after a land agent in Ireland == Boykott ~ Boycott; Boykottieren
Blasinstrument, nach einem Belgier ~ Wind instrument, after a Belgian == Saxofon ~ Saxophone; Saxophon ~; ~ Sax
Fallbeil, nach einem französischen Arzt ~ Beheading machine, after a French doctor == Guillotine
Knabberei mit Käse, nach dem Koch Ignacio Anaya ~ Cheesy snack, after the chef Ignacio Anaya == Nachos; Nacho
Stoff im Tabak, nach einem französischen Diplomaten ~ Tobacco drug, after a French diplomat == Nikotin ~ Nicotine
Umriss einer Figur, nach einem französischen Minister ~ Outline of a figure, after a French minister == Silhouette
Erhitzen gegen Keime, nach einem Chemiker ~ Heating to kill germs, after a chemist == Pasteurisieren ~ Pasteurisation; Pasteurisierung ~; ~ Pasteurise; ~ Pasteurising; Pasteurisiert ~; ~ Pasteurization
Schrift für Blinde, nach einem Franzosen ~ Script for the blind, after a Frenchman == Braille; Brailleschrift; Blindenschrift
Sprudelbad, nach italienischen Brüdern ~ Whirlpool bath, after Italian brothers == Jacuzzi; Whirlpool ~; ~ Hot tub

T m-odd-customs | Andere Länder, andere Bräuche: In welchem Land macht man das? | Curious customs: in which country do people do this?
Zwölf Trauben um Mitternacht zu Silvester ~ Twelve grapes at midnight on New Year’s Eve == Spanien ~ Spain; Königreich Spanien ~; España
Zu Weihnachten Hähnchen von KFC essen ~ Eating KFC chicken at Christmas == Japan; Nippon
Zu Silvester Teller an die Türen der Freunde werfen ~ Throwing plates at friends’ doors on New Year’s Eve == Dänemark ~ Denmark; Danmark
Auf Rollschuhen zur Weihnachtsmesse ~ Roller-skating to Christmas mass == Venezuela
13 Trolle bringen im Advent die Geschenke ~ 13 trolls bring the presents in December == Island ~ Iceland
Künstliche Spinnennetze am Weihnachtsbaum ~ Artificial cobwebs on the Christmas tree == Ukraine; Weißrussland
Riesige Wasserschlacht zu Neujahr im April ~ A huge water fight for New Year in April == Thailand; Laos; Myanmar; Kambodscha ~; ~ Cambodia
Mit den Toten tanzen, in frische Tücher gehüllt ~ Dancing with the dead, wrapped in fresh cloth == Madagaskar ~ Madagascar
Vor Weihnachten um die Wette Radieschen schnitzen ~ Radish-carving contest just before Christmas == Mexiko ~ Mexico; México
Riesige Ziege aus Stroh, die oft abgefackelt wird ~ A giant straw goat that often gets burned down == Schweden ~ Sweden; Sverige ## in Gävle
Schon ab September Weihnachtslieder ~ Christmas songs from September onwards == Philippinen ~ Philippines; Die Philippinen; The Philippines

R m-probability | Ordne nach Wahrscheinlichkeit. | Order by probability. | 1 = kleinste | 1 = lowest
Sechs Richtige mit Superzahl (6 aus 49) ~ German lottery jackpot (6 of 49 plus superball) # 1 : 140 Mio. ~ 1 in 140 million
Sechs Richtige ohne Superzahl ~ Six numbers out of 49 # 1 : 14 Mio. ~ 1 in 14 million
Royal Flush mit fünf Karten ~ Royal flush dealt in five cards # 1 : 649.740 ~ 1 in 649,740
Zehnmal hintereinander Kopf ~ Ten heads in a row # 1 : 1.024 ~ 1 in 1,024
Drei Sechser mit drei Würfeln ~ Three sixes with three dice # 1 : 216 ~ 1 in 216
Eine bestimmte Zahl beim Roulette ~ One given number at roulette # 1 : 37 ~ 1 in 37
Ass aus dem Pokerblatt ziehen ~ Drawing an ace from a poker deck # 1 : 13 ~ 1 in 13
Linkshändig sein ~ Being left-handed # ca. 1 : 10 ~ c. 1 in 10
Eine Sechs würfeln ~ Rolling a six # 1 : 6 ~ 1 in 6
Rot beim Roulette ~ Red at roulette # 18 : 37 ~ 18 in 37
Unter 40 Leuten haben zwei am selben Tag Geburtstag ~ Two of 40 people share a birthday # 89 %

T m-country-oddities | Welches Land ist gemeint? | Which country is it?
Verkauf von Kaugummi ist dort verboten ~ Selling chewing gum is banned there == Singapur ~ Singapore
Ein ganzer Ort zog für ein Bergwerk um: Kiruna ~ A whole town, Kiruna, is moving for a mine == Schweden ~ Sweden; Sverige
Einzige nicht rechteckige Nationalflagge ~ The only national flag that isn’t a rectangle == Nepal
Dreizehn Monate im Kalender, Neujahr im September ~ Thirteen months a year, New Year in September == Äthiopien ~ Ethiopia; Eritrea
Die Regierung tagte einmal unter Wasser ~ Its government once met underwater == Malediven ~ Maldives
Baut sich in der Wüste eine neue Hauptstadt ~ Is building a new capital in the desert near Cairo == Ägypten ~ Egypt
Größtes Land ohne ständigen Fluss ~ The largest country without a permanent river == Saudi-Arabien ~ Saudi Arabia; Saudi Arabien
Eine Grenze teilt die Hauptstadt in zwei Hälften ~ A border splits its capital in two == Zypern ~ Cyprus; Republik Zypern ~
Wählte 2016 den Austritt aus der EU ~ Voted to leave the EU in 2016 == Vereinigtes Königreich ~ United Kingdom; England; Großbritannien ~; ~ Great Britain; ~ UK; ~ Britain
Das Nationaltier ist das Einhorn ~ Its national animal is the unicorn == Schottland ~ Scotland
Dort darf man Meerschweinchen nicht einzeln halten ~ It is illegal to keep just one guinea pig there == Schweiz ~ Switzerland; Suisse; Svizzera

T m-animal-sounds | Welches Tier macht dieses Geräusch? | Which animal makes this sound?
„Wan wan“ (Japan) ~ “Wan wan” (Japan) == Hund ~ Dog
„Cocorico“ (Frankreich) ~ “Cocorico” (France) == Hahn ~ Rooster; ~ Cockerel; ~ Cock; Henne ~; ~ Chicken; Huhn; Gockel
„Oink“ (England) ~ “Groin groin” (France) == Schwein ~ Pig; Hausschwein
„Kero kero“ (Japan) ~ “Kero kero” (Japan) == Frosch ~ Frog; Kröte ~; ~ Toad
„Nyan“ (Japan) ~ “Nyan” (Japan) == Katze ~ Cat; Kater
„Hihin“ (Japan) ~ “Hihiin” (Japan) == Pferd ~ Horse; Hauspferd; Gaul; Hengst; Stute; Domestic horse
„Coin coin“ (Frankreich) ~ “Coin coin” (France) == Ente ~ Duck; Gans ~; ~ Goose
„Baa“ (England) ~ “Mäh” (Germany) == Schaf ~ Sheep; Merinoschaf; Lamm; Lamb; Schafe; Merino sheep; Ziege ~; ~ Goat
„Buzz“ (England) ~ “Summ” (Germany) == Biene ~ Bee; Fliege ~; ~ Fly; Hummel ~; ~ Bumblebee; Wespe ~; ~ Wasp; Mücke ~; ~ Mosquito
„Hoot“ (England) ~ “Uhu” (Germany) == Eule ~ Owl; Kauz
„Moo“ (England) ~ “Muh” (Germany) == Kuh ~ Cow; Rind ~; ~ Cattle; Stier ~; ~ Bull

N m-odd-numbers-2 | Kuriose Zahlen: Wie viele? | Curious numbers: how many?
Noppen eines normalen 2×4-LEGO-Steins ~ Studs on a 2×4 LEGO brick == 8
Sterne auf der Europaflagge ~ Stars on the European flag == 12
Augen der meisten Spinnen ~ Eyes most spiders have == 8
Menschen, die bisher auf dem Mond standen ~ People who have walked on the Moon == 12
Länder, an die Portugal grenzt ~ Countries bordering Portugal == 1
Minuten, die der kürzeste Krieg etwa dauerte ~ Approximate minutes of the shortest war == 38
Zehen einer Katze (alle Pfoten zusammen) ~ Toes on a normal cat, all paws together == 18
Bundesstaaten der USA, die mit „New“ beginnen ~ US states starting with “New” == 4
Punkte des wertvollsten Buchstabens bei Scrabble ~ Points for the most valuable Scrabble tile == 10
Kilometer pro Sekunde: Licht, in Tausend ~ Thousands of km light travels per second == 300
Monate mit mindestens 28 Tagen ~ Months with at least 28 days == 12

R m-long-ago | Kaum zu glauben: Ordne nach dem Jahr. | Hard to believe: order by year. | 1 = am frühesten | 1 = earliest
Erste Vorlesungen in Oxford ~ First teaching at Oxford # 1096
Gründung der Aztekenstadt Tenochtitlán ~ Founding of the Aztec city Tenochtitlan # 1325
Bayerisches Reinheitsgebot für Bier ~ Bavarian beer purity law # 1516
Die letzten Dodos sterben ~ The last dodos die # ca. 1662–1690 ~ c. 1662–1690
Gründung von Guinness in Dublin ~ Guinness is founded in Dublin # 1759
Erstes Faxpatent ~ First patent for a fax machine # 1843
Nintendo wird gegründet ~ Nintendo is founded # 1889
Erste Fußball-WM ~ First football World Cup # 1930
Erster Mensch auf dem Mond ~ First person on the Moon # 1969
Letzte Hinrichtung mit der Guillotine ~ Last execution by guillotine # 1977
Frauen dürfen in ganz Appenzell wählen ~ All Swiss women can vote in cantonal polls # 1990

F m-really-happened | Kuriose Geschichte: Ist das wirklich passiert? | Odd history: did it really happen?
1919 tötete in Boston eine Sirupwelle 21 Menschen ~ A wave of molasses killed 21 people in Boston in 1919 == +
In Straßburg tanzten 1518 Menschen wochenlang ~ People danced for weeks in Strasbourg in 1518 == + ## Tanzwut ~ dancing plague
Der Eiffelturm wurde von einem Betrüger „verkauft“ ~ A con man “sold” the Eiffel Tower == + ## Victor Lustig, 1925
Ein Bär diente als Soldat in der polnischen Armee ~ A bear served in the Polish army == + ## Wojtek
In Frankreich wurde 1386 ein Schwein verurteilt ~ A pig was put on trial in France in 1386 == +
Ein toter Papst wurde vor Gericht gestellt ~ A dead pope was put on trial == + ## Formosus, 897
Finnland und Schweden führten Krieg um eine Sauna ~ Finland and Sweden went to war over a sauna == -
Napoleon ließ einen ersten Eiffelturm abreißen ~ Napoleon had a first Eiffel Tower torn down == -
Die Schweiz verkaufte 1902 das Matterhorn an Italien ~ Switzerland sold the Matterhorn to Italy in 1902 == -
Mozart gewann ein Wettrennen gegen ein Pferd ~ Mozart won a race against a horse == -
1986 verschwand der Mond für zwei Nächte ~ The Moon vanished for two nights in 1986 == -

T m-national-animals | Welches Tier ist das Wappen- oder Nationaltier? | Which animal is the national animal?
Australien ~ Australia == Känguru ~ Kangaroo; Rotes Riesenkänguru ~; ~ Red kangaroo; Emu ~
USA == Weißkopfseeadler ~ Bald eagle; Adler ~; ~ Eagle; Bison ~
Frankreich ~ France == Hahn ~ Rooster; Gallischer Hahn ~; ~ Gallic rooster; ~ Cockerel; ~ Cock
Thailand == Elefant ~ Elephant; Asiatischer Elefant ~; ~ Asian elephant; ~ Thai elephant
Indien ~ India == Tiger; Bengal-Tiger; Bengal tiger; Königstiger; Bengalischer Tiger
Marokko ~ Morocco == Löwe ~ Lion; Berberlöwe ~; ~ Barbary lion; Atlaslöwe
Kanada (seit 1975) ~ Canada (since 1975) == Biber ~ Beaver; Kanadisches Pferd ~; ~ Canadian horse
Spanien ~ Spain == Stier ~ Bull
Schottland ~ Scotland == Einhorn ~ Unicorn
Russland ~ Russia == Bär ~ Bear; Braunbär ~; ~ Brown bear; Doppeladler ~; ~ Double-headed eagle; Adler ~; ~ Eagle
Peru == Vikunja ~ Vicuña; ~ Vicuna; Lama ~; ~ Llama; Alpaka ~; ~ Alpaca

R m-odd-durations | Ordne nach Dauer. | Order by duration. | 1 = kürzeste | 1 = shortest
Flügelschlag eines Kolibris ~ One wingbeat of a hummingbird # ca. 0,02 s ~ c. 0.02 s
Sprung vom Zehn-Meter-Turm ~ Dive from the ten-metre platform # ca. 1,4 s ~ c. 1.4 s
Weltrekord über 100 Meter ~ 100 m world record # 9,58 s ~ 9.58 s
Erster Motorflug der Brüder Wright ~ First powered flight of the Wright brothers # 12 s
„Bohemian Rhapsody“ von Queen ~ “Bohemian Rhapsody” by Queen # 5:55 min ~ 5 min 55 s
Ein Umlauf der ISS um die Erde ~ One ISS orbit of Earth # ca. 92 min ~ c. 92 min
Längstes Tennismatch (Isner–Mahut, 2010) ~ Longest tennis match (Isner–Mahut, 2010) # 11:05 h ~ 11 h 5 min
Flug zum Mond (Apollo 11) ~ Flight to the Moon (Apollo 11) # ca. 3 Tage ~ c. 3 days
Schwangerschaft beim Menschen ~ Human pregnancy # ca. 9 Monate ~ c. 9 months
Schwangerschaft beim Elefanten ~ Elephant pregnancy # ca. 22 Monate ~ c. 22 months
Ein Jahr auf dem Jupiter ~ One year on Jupiter # ca. 12 Erdjahre ~ c. 12 Earth years

T m-three-words-object | Drei Stichwörter, ein Gegenstand: Was? | Three clues, one object: what?
Sattel, Kette, Klingel ~ Saddle, chain, bell == Fahrrad ~ Bicycle; Rad ~; ~ Bike; Velo
Docht, Wachs, Flamme ~ Wick, wax, flame == Kerze ~ Candle
Linse, Blitz, Auslöser ~ Lens, flash, shutter == Kamera ~ Camera; Fotoapparat ~; ~ Photo camera
Trommel, Schleudern, verlorene Socken ~ Drum, spin cycle, lost socks == Waschmaschine ~ Washing machine; ~ Washer; Trockner ~; ~ Dryer; ~ Tumble dryer
Stiel, Borsten, zweimal täglich ~ Handle, bristles, twice a day == Zahnbürste ~ Toothbrush
Speichen, Griff, Mary Poppins ~ Ribs, handle, Mary Poppins == Regenschirm ~ Umbrella; Schirm ~; ~ Brolly
Gläser, Bügel, Nase ~ Lenses, arms, nose == Brille ~ Glasses; Sonnenbrille ~; ~ Spectacles; ~ Sunglasses
Korb, Brenner, Wind ~ Basket, burner, wind == Heißluftballon ~ Hot-air balloon; Ballon ~; ~ Balloon
Zwei Griffe, Walze, Teig ~ Two handles, roller, dough == Nudelholz ~ Rolling pin; Teigrolle; Nudelwalker; Wallholz
Matratze, Kissen, Decke ~ Mattress, pillow, duvet == Bett ~ Bed; Sofa ~; Schlafsofa
Zifferblatt, Zeiger, Lederriemen ~ Dial, hands, leather strap == Armbanduhr ~ Wristwatch; Uhr ~; ~ Watch

T m-jobs-clue | Welcher Beruf ist gemeint? | Which job is it?
Kümmert sich um Bienenvölker und Honig ~ Looks after bee colonies and honey == Imker ~ Beekeeper; Bienenzüchter ~; ~ Apiarist; Imkerin; Bienenwirt ~; Zeidler ~
Empfiehlt im Restaurant den passenden Wein ~ Recommends the right wine in a restaurant == Sommelier; Weinkellner ~; ~ Wine waiter; Sommelière
Kehrt Kamine und soll Glück bringen ~ Cleans flues and is said to bring luck == Schornsteinfeger ~ Chimney sweep; Rauchfangkehrer; Kaminkehrer; Kaminfeger; Schlotfeger ~; Essenkehrer ~; Schornsteinfegerin ~; Rauchfangkehrerin ~
Hilft Babys auf die Welt ~ Helps babies into the world == Hebamme ~ Midwife; Geburtshelfer ~; ~ Obstetrician; Frauenarzt ~; ~ Gynaecologist; ~ Doula; Geburtshelferin ~; Entbindungspfleger ~; Frauenärztin ~; Gynäkologe ~; Gynäkologin ~
Übersetzt mündlich, oft gleichzeitig ~ Translates out loud, often at the same time == Dolmetscher ~ Interpreter; Dolmetscherin ~; ~ Translator; Übersetzer; Dolmetsch ~; Simultandolmetscher ~; Übersetzerin ~
Fällt vom Dach, damit es der Star nicht muss ~ Falls off roofs so the star doesn’t have to == Stuntman ~ Stunt double; Stuntdouble ~; Stuntwoman ~; Double ~; ~ Stunt performer
Beurkundet Hauskauf und Testament ~ Certifies house sales and wills in much of Europe == Notar ~ Notary; Notarin ~; ~ Notary public; ~ Solicitor; ~ Lawyer; Anwalt; Rechtsanwalt ~; Notariat ~
Macht hinter der Bar Herzen in den Milchschaum ~ Draws hearts in your cappuccino foam == Barista
Beschlägt Pferde mit Eisen ~ Fits iron shoes on horses == Hufschmied ~ Farrier; Schmied ~; ~ Blacksmith; Hufschmiedin ~; ~ Smith
Leitet Starts und Landungen vom Tower aus ~ Guides take-offs and landings from the tower == Fluglotse ~ Air traffic controller; Lotse ~; ~ Air-traffic controller; ~ Controller; Fluglotsin; Flugverkehrsleiter ~; Towerlotse ~; Flugsicherung ~
Macht tote Füchse fürs Museum haltbar ~ Makes dead foxes last for the museum == Tierpräparator ~ Taxidermist; Präparator; Taxidermistin ~; Tierpräparatorin ~; Präparatorin ~; Tierausstopfer ~; Ausstopfer ~; Dermoplastiker ~
`);

// levels-c-de.js — the C part of each GERMAN level (20C, 21C ...): MORE FORMS of that level's words.
// (Daniel 2026-12-21: "add C levels to the other language learning". The Hebrew course's are in levels-c.js.)
//
// A level's A part teaches its words, and its B part mixes them into sentences (both in levels-de.js).
// Its C part drills every FORM of them: the plural and article of each noun, every person of each
// verb, every case and ending, every pronoun, and so on.
// Auto never picks a C level, and the review checkpoints don't ask C questions: a player picks a
// C level by hand in the list of levels (like "25C").
//
// ⚠️ Written by Claude's writers. Nobody who speaks German (or Hebrew) has checked these lists yet.
//
// HOW IT LOOKS: a heading line for each level, then one question per line (the same kind of line
// as in levels-de.js: the question is Hebrew without nikud, the answers are German):
//   ## level-de-sein                                   ← "level-" + the level's id in levels-de.js
//   אנחנו (להיות) = wir sind | wir seid | wir ist | wir bin # sein
//   hebrew = right answer | wrong | wrong | wrong # hint (the hint is optional)
// For a GIRL: || and then her own question and/or her own answers (after the hint, if any):
//   אני עייף = Ich bin müde | Ich habe müde | Ich bist müde | Ich ist müde || אני עייפה =
// Lines starting with // are notes. Never use = | # or ` inside the words themselves.
//
// This file loads after levels-de.js (it uses its linesBySection) and before words.js.

const C_LINES_DE = String.raw`
## level-de-words-animals
// --- Plural ---
החיות = die Tiere | die Tieren | die Tiers | das Tiere
הארנבים = die Hasen | die Hase | die Hases | die Häsen
החזירים = die Schweine | die Schweinen | die Schweins | das Schweine
הכבשים = die Schafe | die Schafen | die Schäfe | die Schafs
העזים = die Ziegen | die Ziege | die Zieges | der Ziegen
התרנגולות = die Hühner | die Huhner | die Hühne | die Huhns
התרנגולים = die Hähne | die Hahne | die Hähnen | die Hahns
החמורים = die Esel | die Eseln | die Esels | die Esele
הברווזים = die Enten | die Ente | die Entes | der Enten
האריות = die Löwen | die Löwe | die Löwes | die Löwer
הפילים = die Elefanten | die Elefante | die Elefants | der Elefanten
הקופים = die Affen | die Affe | die Affes | die Äffen
הדובים = die Bären | die Bäre | die Bärs | die Baren
הזאבים = die Wölfe | die Wolfe | die Wölfen | die Wolfs
השועלים = die Füchse | die Fuchse | die Füchsen | die Fuchsen
הג'ירפות = die Giraffen | die Giraffe | die Giraffes | der Giraffen
הנחשים = die Schlangen | die Schlange | die Schlanges | die Schlängen
הצבים = die Schildkröten | die Schildkröte | die Schildkrötes | die Schildkroten
התנינים = die Krokodile | die Krokodilen | die Krokodils | das Krokodile
הדבורים = die Bienen | die Biene | die Bienes | die Birnen
הזבובים = die Fliegen | die Fliege | die Flieges | die Ziegen
הפרפרים = die Schmetterlinge | die Schmetterlingen | die Schmetterlings | die Schmetterling
העכבישים = die Spinnen | die Spinne | die Spinnes | die Sonnen
הנמלים = die Ameisen | die Ameise | die Ameises | die Amseln
הצפרדעים = die Frösche | die Frosche | die Fröschen | die Froschen
הכרישים = die Haie | die Haien | die Hai | die Haier
הלוויתנים = die Wale | die Walen | die Wals | die Wäle
היונים = die Tauben | die Taube | die Taubes | die Trauben
הינשופים = die Eulen | die Eule | die Eules | die Eulens
// --- ein / eine ---
כלב = ein Hund | eine Hund | einer Hund | ein Hunde
חתול = eine Katze | ein Katze | einer Katze | eine Katzen
סוס = ein Pferd | eine Pferd | einer Pferd | ein Pferde
עכבר = eine Maus | ein Maus | einer Maus | eine Mäuse
פרה = eine Kuh | ein Kuh | einer Kuh | eine Kühe
חזיר = ein Schwein | eine Schwein | einer Schwein | ein Schweine
ציפור = ein Vogel | eine Vogel | einer Vogel | ein Vögel
דבורה = eine Biene | ein Biene | einer Biene | eine Birne
פיל = ein Elefant | eine Elefant | einer Elefant | ein Elefanten
כבשה = ein Schaf | eine Schaf | einer Schaf | ein Schafe
תרנגולת = ein Huhn | eine Huhn | einer Huhn | ein Hühner
אריה = ein Löwe | eine Löwe | einer Löwe | ein Löwen
ברווז = eine Ente | ein Ente | einer Ente | eine Enten
דג = ein Fisch | eine Fisch | einer Fisch | ein Fische
// --- zusammengesetzte Wörter ---
חיית המחמד = das Haustier | der Haustier | die Haustier | das Haustiere
חיות המחמד = die Haustiere | die Haustieren | die Haustier | das Haustiere
דג הזהב = der Goldfisch | die Goldfisch | das Goldfisch | der Goldtisch
דוב הקוטב = der Eisbär | die Eisbär | das Eisbär | der Eisbar

## level-de-words-food
// --- Plural ---
הלחמים = die Brote | die Broten | die Bröte | die Brots
הבננות = die Bananen | die Banane | die Bananes | der Bananen
התפוזים = die Orangen | die Orange | die Oranges | der Orangen
האגסים = die Birnen | die Birne | die Birnes | die Bienen
התותים = die Erdbeeren | die Erdbeere | die Erdbeeres | die Erdbeerer
המלפפונים = die Gurken | die Gurke | die Gurkes | der Gurken
תפוחי האדמה = die Kartoffeln | die Kartoffel | die Kartoffels | die Kartoffelen
הגזרים = die Karotten | die Karotte | die Karottes | die Kartoffeln
הבצלים = die Zwiebeln | die Zwiebel | die Zwiebels | die Zwiebelen
העוגות = die Kuchen | die Kuchens | die Küchen | die Kuchene
העוגיות = die Kekse | die Keksen | die Kekses | die Kiese
המרקים = die Suppen | die Suppe | die Suppes | die Puppen
הסלטים = die Salate | die Salaten | die Salats | die Soldaten
המיצים = die Säfte | die Safte | die Säften | die Safts
הענב (אחד) = die Traube | der Traube | das Traube | die Taube
// --- ein / eine ---
תפוח = ein Apfel | eine Apfel | einer Apfel | ein Äpfel
בננה = eine Banane | ein Banane | einer Banane | eine Bananen
ביצה = ein Ei | eine Ei | einer Ei | ein Eier
עגבנייה = eine Tomate | ein Tomate | einer Tomate | eine Tomaten
עוגה = ein Kuchen | eine Kuchen | einer Kuchen | ein Küchen
תפוז = eine Orange | ein Orange | einer Orange | eine Orangen
אגס = eine Birne | ein Birne | einer Birne | eine Biene
מלפפון = eine Gurke | ein Gurke | einer Gurke | eine Gurken
לחם = ein Brot | eine Brot | einer Brot | ein Brote
מרק = eine Suppe | ein Suppe | einer Suppe | eine Puppe
סלט = ein Salat | eine Salat | einer Salat | ein Soldat
קפה = ein Kaffee | eine Kaffee | einer Kaffee | ein Kaffe
מיץ = ein Saft | eine Saft | einer Saft | ein Säfte
תה = ein Tee | eine Tee | einer Tee | ein See
גלידה = ein Eis | eine Eis | einer Eis | ein Ei
עוגייה = ein Keks | eine Keks | einer Keks | ein Kekse
// --- zusammengesetzte Wörter ---
מיץ התפוזים = der Orangensaft | die Orangensaft | das Orangensaft | der Orangesaft
מיץ התפוחים = der Apfelsaft | die Apfelsaft | das Apfelsaft | der Äpfelsaft
עוגת התפוחים = der Apfelkuchen | die Apfelkuchen | das Apfelkuchen | der Äpfelkuchen
עוגת השוקולד = der Schokoladenkuchen | die Schokoladenkuchen | das Schokoladenkuchen | der Schokoladekuchen
עוגת הגבינה = der Käsekuchen | die Käsekuchen | das Käsekuchen | der Käsenkuchen
מרק העגבניות = die Tomatensuppe | der Tomatensuppe | das Tomatensuppe | die Tomatesuppe
מרק העוף = die Hühnersuppe | der Hühnersuppe | das Hühnersuppe | die Huhnsuppe
סלט תפוחי האדמה = der Kartoffelsalat | die Kartoffelsalat | das Kartoffelsalat | der Kartoffelnsalat
גלידת השוקולד = das Schokoladeneis | der Schokoladeneis | die Schokoladeneis | das Schokoladeeis
מי המלח = das Salzwasser | der Salzwasser | die Salzwasser | das Salzewasser

## level-de-words-school
// --- Plural ---
בתי הספר = die Schulen | die Schule | die Schules | der Schulen
הכיתות = die Klassen | die Klasse | die Klasses | die Kassen
התלמידות = die Schülerinnen | die Schülerin | die Schülerinen | die Schülerins
המורים = die Lehrer | die Lehrern | die Lehrers | der Lehrer
המורות = die Lehrerinnen | die Lehrerin | die Lehrerinen | die Lehrerins
המחברות = die Hefte | die Heften | die Hefts | die Hefter
העטים = die Kugelschreiber | die Kugelschreibern | die Kugelschreibers | die Kugelschreibe
הסרגלים = die Lineale | die Linealen | die Lineals | die Linien
הדפים = die Blätter | die Blatter | die Blätte | die Blatts
העמודים (בספר) = die Seiten | die Seite | die Seites | die Saiten
המחשבים = die Computer | die Computern | die Computers | die Computere
המילונים = die Wörterbücher | die Wörterbuchs | die Wörterbucher | die Wortbücher
המבחנים = die Prüfungen | die Prüfung | die Prüfunge | die Prüfungs
התרגילים = die Übungen | die Übung | die Übunge | die Übungs
השאלות = die Fragen | die Frage | die Frages | der Fragen
התשובות = die Antworten | die Antworte | die Antworts | die Antwörter
המשפטים (במילים) = die Sätze | die Satze | die Sätzen | die Satzen
השפות = die Sprachen | die Sprache | die Spraches | die Sachen
הציונים = die Noten | die Note | die Notes | die Nöten
ההפסקות = die Pausen | die Pause | die Pauses | der Pausen
הילקוטים = die Schultaschen | die Schultasche | die Schultasches | die Schultasten
הלוחות = die Tafeln | die Tafel | die Tafels | die Tafelen
המחשבונים = die Taschenrechner | die Taschenrechnern | die Taschenrechners | die Taschenrechnungen
המחקים = die Radiergummis | die Radiergummi | die Radiergummien | die Radiergummie
שיעור הבית (אחד) = die Hausaufgabe | der Hausaufgabe | das Hausaufgabe | die Hausaufgaben
// --- ein / eine ---
ספר = ein Buch | eine Buch | einer Buch | ein Bücher
מחברת = ein Heft | eine Heft | einer Heft | ein Hefte
עט = ein Kugelschreiber | eine Kugelschreiber | einer Kugelschreiber | ein Kugelschreibe
עיפרון = ein Bleistift | eine Bleistift | einer Bleistift | ein Bleistifte
שאלה = eine Frage | ein Frage | einer Frage | eine Fragen
תשובה = eine Antwort | ein Antwort | einer Antwort | eine Antworten
מילה = ein Wort | eine Wort | einer Wort | ein Wörter
תרגיל = eine Übung | ein Übung | einer Übung | eine Übungen
מבחן = eine Prüfung | ein Prüfung | einer Prüfung | eine Prüfungen
סרגל = ein Lineal | eine Lineal | einer Lineal | ein Lineale
מחשב = ein Computer | eine Computer | einer Computer | ein Komputer
תלמיד = ein Schüler | eine Schüler | einer Schüler | ein Schülerin
תלמידה = eine Schülerin | ein Schülerin | eine Schüler | einer Schülerin
הפסקה = eine Pause | ein Pause | einer Pause | eine Pausen
// --- zusammengesetzte Wörter ---
ספר המתמטיקה = das Mathematikbuch | der Mathematikbuch | die Mathematikbuch | das Mathematikerbuch
ספר ההיסטוריה = das Geschichtsbuch | der Geschichtsbuch | die Geschichtsbuch | das Geschichtebuch
מורה המוזיקה (גבר) = der Musiklehrer | die Musiklehrer | das Musiklehrer | der Musikerlehrer
מורת המוזיקה = die Musiklehrerin | der Musiklehrerin | das Musiklehrerin | die Musiklehrer
חדר הכיתה = das Klassenzimmer | der Klassenzimmer | die Klassenzimmer | das Klassezimmer
מחברת התרגילים = das Übungsheft | der Übungsheft | die Übungsheft | das Übungheft

## level-de-words-people
// --- Plural ---
הגברים = die Männer | die Manner | die Männe | die Manns
הנשים = die Frauen | die Fraus | die Frauens | die Fräuen
הילדות = die Mädchen | die Mädchens | die Mädchenen | die Mädcher
הנערים = die Jungen | die Junge | die Junger | die Jüngen
התינוקות = die Babys | die Baby | die Babyen | die Babyes
החברים = die Freunde | die Freunden | die Freunds | die Fründe
החברות (ידידות) = die Freundinnen | die Freundin | die Freundinen | die Freundins
המשפחות = die Familien | die Familie | die Families | die Familier
האמהות = die Mütter | die Mutter | die Mutters | die Müttern
האבות = die Väter | die Vater | die Vaters | die Vätern
האחים (רק בנים) = die Brüder | die Bruder | die Bruders | die Brüdern
האחיות = die Schwestern | die Schwester | die Schwesters | die Schwesteren
הבנים (של ההורים) = die Söhne | die Sohne | die Söhnen | die Sohns
הבנות (של ההורים) = die Töchter | die Tochter | die Tochters | die Töchtern
הסבים = die Opas | die Opa | die Open | die Opäs
הסבתות = die Omas | die Oma | die Omen | die Omäs
הדודים = die Onkel | die Onkeln | die Onkele | die Enkel
הדודות = die Tanten | die Tante | die Tantes | die Tannen
הנכדים = die Enkel | die Enkeln | die Enkels | die Onkel
בני הדודים = die Cousins | die Cousin | die Cousinen | die Cousine
בת הדודה = die Cousine | der Cousine | das Cousine | der Cousin
הראשים = die Köpfe | die Kopfe | die Köpfen | die Kopfs
השערה (אחת) = das Haar | der Haar | die Haar | das Jahr
הפרצופים = die Gesichter | die Gesichtern | die Gesichts | die Gedichte
האוזניים = die Ohren | die Ohre | die Ohrs | die Öhren
האפים = die Nasen | die Nase | die Nases | die Vasen
השיניים = die Zähne | die Zahne | die Zähnen | die Zahns
הזרועות = die Arme | die Armen | die Ärme | die Arms
הרגליים = die Beine | die Beinen | die Beins | die Beiner
כפות הרגליים = die Füße | die Fuße | die Füßen | die Fußen
הלבבות = die Herzen | die Herze | die Herzes | die Härzen
האצבעות = die Finger | die Fingern | die Fingers | die Fänger
// --- ein / eine ---
איש = ein Mann | eine Mann | einer Mann | ein Männer
אישה = eine Frau | ein Frau | einer Frau | eine Frauen
ילד = ein Kind | eine Kind | einer Kind | ein Kinder
ילדה = ein Mädchen | eine Mädchen | einer Mädchen | ein Märchen
נער = ein Junge | eine Junge | einer Junge | ein Jungen
תינוק = ein Baby | eine Baby | einer Baby | ein Babys
חבר = ein Freund | eine Freund | einer Freund | ein Freunde
חברה (ידידה) = eine Freundin | ein Freundin | eine Freund | einer Freundin
אח = ein Bruder | eine Bruder | einer Bruder | ein Brüder
אחות = eine Schwester | ein Schwester | einer Schwester | eine Schwestern
משפחה = eine Familie | ein Familie | einer Familie | eine Familien
דוד = ein Onkel | eine Onkel | einer Onkel | ein Enkel
דודה = eine Tante | ein Tante | einer Tante | eine Tanten
// --- zusammengesetzte Wörter ---
הסבא והסבתא = die Großeltern | der Großeltern | die Großelter | die Großaltern

## level-de-words-clothes
// --- Plural ---
החולצות המכופתרות = die Hemden | die Hemde | die Hemds | die Hemder
הטישרטים = die T-Shirts | die T-Shirt | die T-Shirten | die T-Shirte
החצאיות = die Röcke | die Rocke | die Röcken | die Rocks
השמלות = die Kleider | die Kleide | die Kleids | die Kleidern
הסוודרים = die Pullover | die Pullovern | die Pullovers | die Pullöver
המעילים = die Mäntel | die Mantel | die Mantels | die Mänteln
הז'קטים = die Jacken | die Jacke | die Jackes | die Backen
המגף (אחד) = der Stiefel | die Stiefel | das Stiefel | der Stiefeln
הכובעים (עם שוליים) = die Hüte | die Hute | die Hüten | die Huts
כובעי הצמר = die Mützen | die Mütze | die Mützes | die Mutzen
הצעיפים = die Schals | die Schalen | die Schal | die Schäle
הכפפות = die Handschuhe | die Handschuhen | die Handschuhs | die Handtücher
החגורות = die Gürtel | die Gürteln | die Gürtels | die Gurtel
התיקים = die Taschen | die Tasche | die Tasches | die Tassen
הכפתורים = die Knöpfe | die Knopfe | die Knöpfen | die Köpfe
שעוני היד = die Uhren | die Uhre | die Uhrs | die Ohren
הפיג'מות = die Schlafanzüge | die Schlafanzuge | die Schlafanzügen | die Schlafzüge
הצבעים = die Farben | die Farbe | die Farbes | die Fahnen
// --- ein / eine ---
חולצה מכופתרת = ein Hemd | eine Hemd | einer Hemd | ein Heft
טישרט = ein T-Shirt | eine T-Shirt | einer T-Shirt | ein T-Shirts
חצאית = ein Rock | eine Rock | einer Rock | ein Röcke
שמלה = ein Kleid | eine Kleid | einer Kleid | ein Kleider
סוודר = ein Pullover | eine Pullover | einer Pullover | ein Pulover
מעיל = ein Mantel | eine Mantel | einer Mantel | ein Mäntel
ז'קט = eine Jacke | ein Jacke | einer Jacke | eine Jacken
כובע צמר = eine Mütze | ein Mütze | einer Mütze | eine Mützen
צעיף = ein Schal | eine Schal | einer Schal | eine Schale
תיק = eine Tasche | ein Tasche | einer Tasche | eine Tasse
מכנסיים (זוג אחד) = eine Hose | ein Hose | einer Hose | eine Rose
משקפיים (זוג אחד) = eine Brille | ein Brille | einer Brille | eine Brillen
חגורה = ein Gürtel | eine Gürtel | einer Gürtel | ein Gürteln
נעל = ein Schuh | eine Schuh | einer Schuh | ein Schuhe
// --- hell und dunkel ---
כחול בהיר = hellblau | blauhell | dunkelblau | hellblond
כחול כהה = dunkelblau | blaudunkel | hellblau | dunkelbraun
ירוק בהיר = hellgrün | hellgrun | grünhell | dunkelgrün
ירוק כהה = dunkelgrün | dunkelgrun | hellgrün | gründunkel
אדום כהה = dunkelrot | dunkelrosa | rotdunkel | hellrot
אפור בהיר = hellgrau | hellgrün | dunkelgrau | grauhell
// --- zusammengesetzte Wörter ---
תיק היד = die Handtasche | der Handtasche | das Handtasche | die Handtasse
נעל הילדים = der Kinderschuh | die Kinderschuh | das Kinderschuh | der Kindschuh

## level-de-words-actions
// --- essen, trinken, schlafen ---
אני אוכל = ich esse | ich isst | ich esst | ich essen # essen || אני אוכלת =
אתה אוכל = du isst | du esst | du isse | du essen # essen
היא אוכלת = sie isst | sie esst | sie isse | sie ist # essen
אנחנו שותים = wir trinken | wir trinkt | wir trinke | wir trinkst # trinken || אנחנו שותות =
אתה ישן = du schläfst | du schlafst | du schläft | du schlafen # schlafen
הוא ישן = er schläft | er schlaft | er schläfst | er schlafen # schlafen
אני הולך = ich gehe | ich gehst | ich geht | ich gehen # gehen || אני הולכת =
הם באים = sie kommen | sie kommt | sie kommst | sie kommet # kommen
את גרה = du wohnst | du wohnt | du wohne | du wohnen # wohnen
// --- sehen, sprechen, lesen ---
אתה רואה = du siehst | du sehst | du sieht | du sehen # sehen
היא רואה = sie sieht | sie seht | sie siehst | sie sehe # sehen
אנחנו שומעים = wir hören | wir hört | wir höre | wir hörst # hören || אנחנו שומעות =
אתה מדבר = du sprichst | du sprechst | du spricht | du sprechen # sprechen
הוא מדבר = er spricht | er sprecht | er sprichst | er sprechen # sprechen
אתם מדברים = ihr sprecht | ihr spricht | ihr sprechen | ihr sprichst # sprechen
אני שואל = ich frage | ich fragst | ich fragt | ich fragen # fragen || אני שואלת =
אתה עונה = du antwortest | du antwortst | du antwortet | du antworten # antworten
את קוראת (ספר) = du liest | du lest | du liesst | du lesen # lesen
אתם קוראים (ספר) = ihr lest | ihr liest | ihr lesen | ihr leset # lesen
הם כותבים = sie schreiben | sie schreibt | sie schreibst | sie schreien # schreiben
// --- lernen, arbeiten, wissen ---
אנחנו לומדים = wir lernen | wir lernt | wir lerne | wir lehren # lernen || אנחנו לומדות =
היא עובדת = sie arbeitet | sie arbeitt | sie arbeitest | sie arbeite # arbeiten
אני חושב = ich denke | ich denkst | ich denkt | ich danke # denken || אני חושבת =
אני יודע = ich weiß | ich weiße | ich wisse | ich weißt # wissen || אני יודעת =
אתה יודע = du weißt | du wisst | du weiß | du wissen # wissen
היא שוכחת = sie vergisst | sie vergesst | sie vergisse | sie vergessen # vergessen
// --- laufen, fahren, schwimmen ---
אתה רץ = du läufst | du laufst | du läuft | du laufen # laufen
הוא רץ = er läuft | er lauft | er läufst | er laufe # laufen
את נוסעת = du fährst | du fahrst | du fährt | du fahren # fahren
היא נוסעת = sie fährt | sie fahrt | sie fährst | sie fahre # fahren
אנחנו נוסעים = wir fahren | wir fähren | wir fahrt | wir fährt # fahren || אנחנו נוסעות =
אני שוחה = ich schwimme | ich schwimmst | ich schwimmt | ich schwimmen # schwimmen
אתה יושב = du sitzt | du sitzst | du sitze | du sitzen # sitzen
// --- kaufen, geben, nehmen ---
אני קונה = ich kaufe | ich kaufst | ich kauft | ich laufe # kaufen
היא פותחת = sie öffnet | sie öffnt | sie öffnest | sie offnet # öffnen
אתה נותן = du gibst | du gebst | du gibt | du geben # geben
היא נותנת = sie gibt | sie gebt | sie gibst | sie gebe # geben
אתה לוקח = du nimmst | du nehmst | du nimmt | du nehmen # nehmen
הוא לוקח = er nimmt | er nehmt | er nimmst | er nihmt # nehmen
אנחנו מחפשים = wir suchen | wir sucht | wir suche | wir besuchen # suchen || אנחנו מחפשות =
את מוצאת = du findest | du findst | du findet | du finden # finden
אני מבשל = ich koche | ich kochst | ich kocht | ich kochen # kochen || אני מבשלת =
// --- warten, helfen, treffen ---
היא מחכה = sie wartet | sie wartt | sie wartest | sie warte # warten
אתה עוזר = du hilfst | du helfst | du hilft | du helfen # helfen
היא עוזרת = sie hilft | sie helft | sie hilfst | sie helfe # helfen
הוא פוגש = er trifft | er trefft | er triffst | er treffe # treffen
אני אוהב = ich liebe | ich liebst | ich liebt | ich lebe # lieben || אני אוהבת =
אתם שרים = ihr singt | ihr singen | ihr singst | ihr sinkt # singen
את רוקדת = du tanzt | du tanzst | du tanze | du tanzen # tanzen
הן צוחקות = sie lachen | sie lacht | sie lachst | sie machen # lachen

## level-de-words-describing
// --- groß, klein, alt, neu ---
הוא גדול = Er ist groß | Er ist klein | Er bist groß | Er ist grob
היא קטנה = Sie ist klein | Sie ist kein | Sie sind klein | Sie ist groß
הספר חדש = Das Buch ist neu | Das Buch ist alt | Das Buch ist nie | Das Buch sind neu
הסבא זקן = Der Opa ist alt | Der Opa ist jung | Der Opa ist als | Der Opa bist alt
הסבתא לא צעירה = Die Oma ist nicht jung | Die Oma ist kein jung | Die Oma nicht ist jung | Die Oma ist nicht lang
השמלה יפה = Das Kleid ist schön | Das Kleid ist schon | Das Kleid ist hässlich | Das Kleid sind schön
השמלה יפה מאוד = Das Kleid ist sehr schön | Das Kleid ist viel schön | Das Kleid ist sehr schon | Das Kleid sehr ist schön
הכובע מכוער = Der Hut ist hässlich | Der Hut ist schön | Der Hut ist hastig | Der Hut bist hässlich
האוכל טוב = Das Essen ist gut | Das Essen ist schlecht | Das Essen sind gut | Das Essen bist gut
האוכל לא רע = Das Essen ist nicht schlecht | Das Essen ist kein schlecht | Das Essen ist nicht schlicht | Das Essen nicht ist schlecht
// --- schnell, lang, schwer ---
הסוס מהיר = Das Pferd ist schnell | Das Pferd ist langsam | Das Pferd ist schmal | Das Pferd sind schnell
הצב איטי מאוד = Die Schildkröte ist sehr langsam | Die Schildkröte ist sehr lang | Die Schildkröte ist viel langsam | Die Schildkröte ist sehr schnell
הנחש ארוך = Die Schlange ist lang | Die Schlange ist kurz | Die Schlange ist langsam | Die Schlange sind lang
החצאית קצרה = Der Rock ist kurz | Der Rock ist lang | Der Rock ist kühl | Der Rock ist krank
הילקוט כבד = Die Schultasche ist schwer | Die Schultasche ist leicht | Die Schultasche ist schwarz | Die Schultasche ist schwach
התיק לא כבד = Die Tasche ist nicht schwer | Die Tasche ist kein schwer | Die Tasche ist nicht schwarz | Die Tasche nicht ist schwer
// --- heiß, kalt, teuer ---
המרק חם = Die Suppe ist heiß | Die Suppe ist weiß | Die Suppe ist kalt | Die Suppe ist heißt
התה קר = Der Tee ist kalt | Der Tee ist kahl | Der Tee ist heiß | Der Tee ist alt
המעיל יקר = Der Mantel ist teuer | Der Mantel ist billig | Der Mantel ist treu | Der Mantel sind teuer
הלחם זול = Das Brot ist billig | Das Brot ist teuer | Das Brot ist bitter | Das Brot bist billig
הדוד עשיר = Der Onkel ist reich | Der Onkel ist arm | Der Onkel ist reif | Der Onkel ist rein
הם עניים = Sie sind arm | Sie sind warm | Sie sind reich | Sie seid arm
הכיתה מלאה = Die Klasse ist voll | Die Klasse ist leer | Die Klasse ist toll | Die Klasse ist viel
התיק ריק = Die Tasche ist leer | Die Tasche ist voll | Die Tasche ist lieb | Die Tasche sind leer
הידיים נקיות = Die Hände sind sauber | Die Hände sind sauer | Die Hände ist sauber | Die Hände sind schmutzig
הנעליים מלוכלכות = Die Schuhe sind schmutzig | Die Schuhe sind sauber | Die Schuhe ist schmutzig | Die Schuhe sind schwierig
// --- wie man sich fühlt ---
אני ער = Ich bin wach | Ich bin schwach | Ich bin müde | Ich bist wach || אני ערה =
את עייפה = Du bist müde | Du ist müde | Du bist mutig | Du bist munter
היא עייפה מאוד = Sie ist sehr müde | Sie ist viel müde | Sie ist sehr mutig | Sie sehr ist müde
אנחנו חזקים = Wir sind stark | Wir sind schwach | Wir seid stark | Wir sind stur || אנחנו חזקות =
אתה לא חלש = Du bist nicht schwach | Du bist kein schwach | Du bist nicht schwer | Du nicht bist schwach
אני מאושר = Ich bin glücklich | Ich bin gemütlich | Ich bin traurig | Ich bist glücklich || אני מאושרת =
הם עצובים = Sie sind traurig | Sie sind trocken | Sie seid traurig | Sie sind treu
היא לא עצובה = Sie ist nicht traurig | Sie ist kein traurig | Sie nicht ist traurig | Sie ist nicht trocken
החתול חולה = Die Katze ist krank | Die Katze ist gesund | Die Katze ist kalt | Die Katze sind krank
אתם בריאים = Ihr seid gesund | Ihr seid krank | Ihr sind gesund | Ihr seid gesamt
אני עסוק מאוד = Ich bin sehr beschäftigt | Ich bin sehr beschädigt | Ich bin viel beschäftigt | Ich bist sehr beschäftigt || אני עסוקה מאוד =
// --- Meinung ---
התרגיל קל = Die Übung ist einfach | Die Übung ist schwierig | Die Übung ist einzig | Die Übung ist eilig
המבחן קשה מאוד = Die Prüfung ist sehr schwierig | Die Prüfung ist sehr einfach | Die Prüfung ist viel schwierig | Die Prüfung ist sehr schwindlig
השאלה חשובה = Die Frage ist wichtig | Die Frage ist richtig | Die Frage ist witzig | Die Frage sind wichtig
התשובה נכונה = Die Antwort ist richtig | Die Antwort ist wichtig | Die Antwort ist falsch | Die Antwort ist rechts
המילה שגויה = Das Wort ist falsch | Das Wort ist fast | Das Wort ist flach | Das Wort ist richtig
הקוף מצחיק = Der Affe ist lustig | Der Affe ist listig | Der Affe ist lästig | Der Affe ist traurig
העוגה טעימה מאוד = Der Kuchen ist sehr lecker | Der Kuchen ist sehr locker | Der Kuchen ist viel lecker | Die Kuchen ist sehr lecker
המורה (אישה) נחמדה = Die Lehrerin ist nett | Die Lehrerin ist nass | Die Lehrerin ist satt | Die Lehrerin sind nett
הילדים נחמדים מאוד = Die Kinder sind sehr nett | Die Kinder ist sehr nett | Die Kinder sind viel nett | Die Kinder sind sehr nass

## level-de-words-town
// --- Plural ---
הכפרים = die Dörfer | die Dorfer | die Dörfe | die Dorfs
הכיכרות = die Plätze | die Platze | die Plätzen | die Platzen
הגשרים = die Brücken | die Brücke | die Brückes | die Rücken
הרמזורים = die Ampeln | die Ampel | die Ampels | die Amseln
הפינות = die Ecken | die Ecke | die Eckes | die Decken
הצמתים = die Kreuzungen | die Kreuzung | die Kreuzunge | die Kreuzungs
החניות = die Parkplätze | die Parkplatze | die Parkplätzen | die Parkplatzen
המדרכות = die Bürgersteige | die Bürgersteigen | die Bürgersteigs | die Bürgermeister
הסופרמרקטים = die Supermärkte | die Supermarkte | die Supermärkten | die Supermarkts
השווקים = die Märkte | die Markte | die Märkten | die Marken
הקניונים = die Einkaufszentren | die Einkaufszentrum | die Einkaufszentrums | die Einkaufszentrume
המאפיות = die Bäckereien | die Bäckerei | die Bäckereis | die Büchereien
בתי המרקחת = die Apotheken | die Apotheke | die Apothekes | die Theken
חנויות הספרים = die Buchhandlungen | die Buchhandlung | die Buchhandlunge | die Bibliotheken
הבנקים = die Banken | die Bänke | die Banks | die Bahnen
המסעדות = die Restaurants | die Restaurant | die Restaurante | die Restauranten
בתי הקפה = die Cafés | die Café | die Cafées | die Kaffees
בתי הקולנוע = die Kinos | die Kino | die Kinen | die Kinoen
התיאטראות = die Theater | die Theatern | die Theaters | die Theatere
המוזיאונים = die Museen | die Museums | die Museum | die Musen
הספריות = die Bibliotheken | die Bibliothek | die Bibliotheks | die Buchhandlungen
הפארקים = die Parks | die Parken | die Park | die Parkplätze
גני השעשועים = die Spielplätze | die Spielplatze | die Spielplätzen | die Spielzeuge
הבריכות = die Schwimmbäder | die Schwimmbader | die Schwimmbäde | die Schwimmbads
גני החיות = die Zoos | die Zoo | die Zooen | die Züge
בתי החולים = die Krankenhäuser | die Krankenhauser | die Krankenhäuse | die Krankenhause
בתי הכנסת = die Synagogen | die Synagoge | die Synagoges | die Synagogs
הכנסיות = die Kirchen | die Kirche | die Kirches | die Kirschen
// --- ein / eine ---
עיר = eine Stadt | ein Stadt | einer Stadt | eine Städte
כפר = ein Dorf | eine Dorf | einer Dorf | ein Dörfer
רחוב = eine Straße | ein Straße | einer Straße | eine Strafe
גשר = eine Brücke | ein Brücke | einer Brücke | eine Brücken
חנות = ein Geschäft | eine Geschäft | einer Geschäft | ein Geschäfte
סופרמרקט = ein Supermarkt | eine Supermarkt | einer Supermarkt | ein Supermärkte
מסעדה = ein Restaurant | eine Restaurant | einer Restaurant | ein Restaurants
בית קפה = ein Café | eine Café | einer Café | ein Kaffee
קולנוע = ein Kino | eine Kino | einer Kino | ein Kinos
פארק = ein Park | eine Park | einer Park | ein Parks
בית חולים = ein Krankenhaus | eine Krankenhaus | einer Krankenhaus | ein Krankenhäuser
ספרייה = eine Bibliothek | ein Bibliothek | einer Bibliothek | eine Bibliotheken
בנק = eine Bank | ein Bank | einer Bank | eine Bahn
מוזיאון = ein Museum | eine Museum | einer Museum | ein Museen
// --- zusammengesetzte Wörter ---
פארק העיר = der Stadtpark | die Stadtpark | das Stadtpark | der Stadtplatz
ספריית העיר = die Stadtbibliothek | der Stadtbibliothek | das Stadtbibliothek | die Städtebibliothek
ספריית בית הספר = die Schulbibliothek | der Schulbibliothek | das Schulbibliothek | die Schulebibliothek
חנות הבגדים = das Kleidergeschäft | der Kleidergeschäft | die Kleidergeschäft | das Kleidgeschäft
שוק הדגים = der Fischmarkt | die Fischmarkt | das Fischmarkt | der Fischemarkt

## level-de-words-nature
// --- Plural ---
הכוכבים = die Sterne | die Sternen | die Sterns | die Stürme
העלים (של עץ) = die Blätter | die Blatter | die Blätte | die Betten
הגבעות = die Hügel | die Hügeln | die Hügels | die Flügel
הנהרות = die Flüsse | die Flusse | die Flüssen | die Füße
הימים (ים, ברבים) = die Meere | die Meeren | die Meers | die Moore
האגמים = die Seen | die See | die Sees | die Seeen
החופים = die Strände | die Strande | die Stränden | die Stände
האבנים = die Steine | die Steinen | die Steins | die Scheine
היערות = die Wälder | die Walder | die Wälde | die Welten
המדבריות = die Wüsten | die Wüste | die Wüstes | die Würste
האיים = die Inseln | die Insel | die Insels | die Inselen
הסערות = die Stürme | die Sturme | die Stürmen | die Türme
הברקים = die Blitze | die Blitzen | die Blitzs | die Plätze
הרוחות (שנושבות) = die Winde | die Winden | die Winds | die Weine
הירחים = die Monde | die Monden | die Mönde | die Münder
העולמות = die Welten | die Welte | die Welts | die Wälder
הטמפרטורות = die Temperaturen | die Temperatur | die Temperature | die Temperaturs
// --- ein / eine ---
עץ = ein Baum | eine Baum | einer Baum | ein Bäume
פרח = eine Blume | ein Blume | einer Blume | eine Blumen
כוכב = ein Stern | eine Stern | einer Stern | ein Sterne
הר = ein Berg | eine Berg | einer Berg | eine Burg
נהר = ein Fluss | eine Fluss | einer Fluss | ein Fuß
אגם = ein See | eine See | einer See | ein Tee
יער = ein Wald | eine Wald | einer Wald | eine Welt
אי = eine Insel | ein Insel | einer Insel | eine Inseln
ענן = eine Wolke | ein Wolke | einer Wolke | eine Wolle
סערה = ein Sturm | eine Sturm | einer Sturm | ein Turm
אבן = ein Stein | eine Stein | einer Stein | ein Steine
// --- wie ist das Wetter? ---
חם (מזג אוויר) = Es ist heiß | Es ist weiß | Es ist heißt | Er ist heiß
קר מאוד (מזג אוויר) = Es ist sehr kalt | Es ist viel kalt | Es ist sehr alt | Es sehr ist kalt
לא קר (מזג אוויר) = Es ist nicht kalt | Es ist kein kalt | Es nicht ist kalt | Es ist nicht kahl
לא יורד גשם = Es regnet nicht | Es regnet kein | Es nicht regnet | Es regnen nicht
לא יורד שלג = Es schneit nicht | Es schneit kein | Es nicht schneit | Es schneien nicht
מזג האוויר שמשי = Das Wetter ist sonnig | Der Wetter ist sonnig | Das Wetter ist sonnich | Das Wetter sind sonnig
מזג האוויר יפה = Das Wetter ist schön | Das Wetter ist schon | Der Wetter ist schön | Die Wetter ist schön
השמיים מעוננים = Der Himmel ist bewölkt | Die Himmel sind bewölkt | Der Himmel ist bewolkt | Das Himmel ist bewölkt
השמיים כחולים = Der Himmel ist blau | Die Himmel sind blau | Das Himmel ist blau | Der Himmel ist blond
// --- zusammengesetzte Wörter ---
מי הגשם = das Regenwasser | der Regenwasser | die Regenwasser | das Regnenwasser
מי הים = das Meerwasser | der Meerwasser | die Meerwasser | das Mehrwasser
איש השלג = der Schneemann | die Schneemann | das Schneemann | der Schneeman
יער הגשם = der Regenwald | die Regenwald | das Regenwald | der Regenswald
ענן הגשם = die Regenwolke | der Regenwolke | das Regenwolke | die Regenwolle
פרח השמש (חמנייה) = die Sonnenblume | der Sonnenblume | das Sonnenblume | die Sonneblume
הר הקרח (קרחון) = der Eisberg | die Eisberg | das Eisberg | der Eisburg

## level-de-words-house
// --- Plural ---
הבתים = die Häuser | die Hauser | die Häuse | die Häusern
הדירות = die Wohnungen | die Wohnung | die Wohnunge | die Wohnungs
המטבחים = die Küchen | die Küche | die Küches | die Kuchen
הגינות = die Gärten | die Garten | die Gärtens | die Gärtner
הקירות = die Wände | die Wande | die Wänden | die Hände
הרצפות = die Böden | die Boden | die Bödens | die Fäden
התקרות = die Decken | die Decke | die Deckes | die Ecken
החלונות = die Fenster | die Fenstern | die Fensters | die Fenstere
המפתחות = die Schlüssel | die Schlüsseln | die Schlüssels | die Schüsseln
הספות = die Sofas | die Sofa | die Sofen | die Sofaen
הארונות = die Schränke | die Schranke | die Schränken | die Schranken
הכורסאות = die Sessel | die Sesseln | die Sessels | die Esel
המדפים = die Regale | die Regalen | die Regals | die Regeln
המנורות = die Lampen | die Lampe | die Lampes | die Lappen
המראות = die Spiegel | die Spiegeln | die Spiegels | die Siegel
השטיחים = die Teppiche | die Teppichen | die Teppichs | die Teppich
הכריות = die Kissen | die Kissens | die Kisse | die Küssen
המקררים = die Kühlschränke | die Kühlschranke | die Kühlschränken | die Kühlschranken
התנורים = die Öfen | die Ofen | die Öfens | die Häfen
הסירים = die Töpfe | die Topfe | die Töpfen | die Köpfe
הצלחות = die Teller | die Tellern | die Tellers | die Taler
המזלגות = die Gabeln | die Gabel | die Gabels | die Kabel
הסכינים = die Messer | die Messern | die Messers | die Meser
הכפיות = die Löffel | die Löffeln | die Löffels | die Loffel
המגבות = die Handtücher | die Handtucher | die Handtüche | die Handtuchs
// --- ein / eine ---
בית = ein Haus | eine Haus | einer Haus | ein Häuser
דירה = eine Wohnung | ein Wohnung | einer Wohnung | eine Wohnungen
חדר = ein Zimmer | eine Zimmer | einer Zimmer | ein Zimmern
מטבח = eine Küche | ein Küche | einer Küche | ein Kuchen
גינה = ein Garten | eine Garten | einer Garten | ein Gärten
דלת = eine Tür | ein Tür | einer Tür | eine Türen
חלון = ein Fenster | eine Fenster | einer Fenster | ein Fenstern
מפתח = ein Schlüssel | eine Schlüssel | einer Schlüssel | eine Schüssel
מיטה = ein Bett | eine Bett | einer Bett | ein Brett
ארון = ein Schrank | eine Schrank | einer Schrank | ein Schränke
מנורה = eine Lampe | ein Lampe | einer Lampe | eine Lampen
צלחת = ein Teller | eine Teller | einer Teller | ein Tellern
מזלג = eine Gabel | ein Gabel | einer Gabel | ein Kabel
סכין = ein Messer | eine Messer | einer Messer | ein Meser
כפית = ein Löffel | eine Löffel | einer Löffel | ein Löffeln
// --- zusammengesetzte Wörter ---
חדר הילדים = das Kinderzimmer | der Kinderzimmer | die Kinderzimmer | das Kindzimmer
מפתח הבית = der Hausschlüssel | die Hausschlüssel | das Hausschlüssel | der Hausschüssel
דלת המטבח = die Küchentür | der Küchentür | das Küchentür | die Küchetür
חלון המטבח = das Küchenfenster | der Küchenfenster | die Küchenfenster | das Küchefenster
ארון הבגדים = der Kleiderschrank | die Kleiderschrank | das Kleiderschrank | der Kleidschrank
מדף הספרים = das Bücherregal | der Bücherregal | die Bücherregal | das Buchregal
כפית התה = der Teelöffel | die Teelöffel | das Teelöffel | der Teeleffel

## level-de-words-time
// --- noch mehr Monate ---
פברואר = der Februar | der Febuar | die Februar | der Januar
אפריל = der April | der Aprill | die April | der August
ספטמבר = der September | der Septembar | die September | der Dezember
אוקטובר = der Oktober | der October | die Oktober | der November
נובמבר = der November | der Novembar | die November | der Dezember
// --- am + Tag ---
ביום ראשון = am Sonntag | im Sonntag | um Sonntag | an Sonntag
ביום שני = am Montag | im Montag | um Montag | am Mittwoch
ביום שלישי = am Dienstag | im Dienstag | am Donnerstag | an Dienstag
ביום רביעי = am Mittwoch | im Mittwoch | am Mittag | um Mittwoch
ביום חמישי = am Donnerstag | im Donnerstag | am Dienstag | um Donnerstag
ביום שישי = am Freitag | im Freitag | um Freitag | an Freitag
ביום שבת = am Samstag | im Samstag | am Sonntag | um Samstag
בסוף השבוע = am Wochenende | im Wochenende | um Wochenende | an Wochenende
// --- im + Monat ---
בינואר = im Januar | am Januar | um Januar | in Januar
בפברואר = im Februar | am Februar | um Februar | im Febuar
במרץ = im März | am März | im Mai | in März
באפריל = im April | am April | um April | im August
במאי = im Mai | am Mai | im März | in Mai
ביוני = im Juni | am Juni | im Juli | in Juni
ביולי = im Juli | am Juli | im Juni | um Juli
באוגוסט = im August | am August | um August | in August
בספטמבר = im September | am September | im Dezember | um September
בדצמבר = im Dezember | am Dezember | im November | in Dezember
// --- im + Jahreszeit ---
באביב = im Frühling | am Frühling | um Frühling | in Frühling
בקיץ = im Sommer | am Sommer | um Sommer | in Sommer
בסתיו = im Herbst | am Herbst | um Herbst | in Herbst
בחורף = im Winter | am Winter | um Winter | im Wind
// --- der Tag: am, in der, um ---
בבוקר = am Morgen | im Morgen | um Morgen | an Morgen
בצהריים = am Mittag | im Mittag | am Mittwoch | an Mittag
בערב = am Abend | im Abend | um Abend | an Abend
בלילה = in der Nacht | am Nacht | im Nacht | in die Nacht
בחצות = um Mitternacht | am Mitternacht | im Mitternacht | in Mitternacht
בשעה שמונה = um acht Uhr | am acht Uhr | im acht Uhr | um acht Uhren
בשעה שלוש = um drei Uhr | am drei Uhr | in drei Uhr | um drei Stunde
בשעה עשר = um zehn Uhr | am zehn Uhr | im zehn Uhr | um zehn Stunden
// --- Plural ---
הימים = die Tage | die Tagen | die Tags | die Täge
השבועות = die Wochen | die Woche | die Woches | die Wachen
החודשים = die Monate | die Monaten | die Monats | die Monde
השנים = die Jahre | die Jahren | die Jahrs | die Haare
השעות (60 דקות) = die Stunden | die Stunde | die Stundes | die Uhren
הדקות = die Minuten | die Minute | die Minutes | die Minuter
הלילות = die Nächte | die Nachte | die Nächten | die Nachts
ימי ההולדת = die Geburtstage | die Geburtstagen | die Geburtstags | die Geburtsorte

## level-de-words-travel
// --- Plural ---
האוטובוסים = die Busse | die Bussen | die Buse | die Büsse
האופניים (יותר מזוג אחד) = die Fahrräder | die Fahrrader | die Fahrräde | die Fahrrads
האופנועים = die Motorräder | die Motorrader | die Motorräde | die Motorrads
הספינות = die Schiffe | die Schiffen | die Schiffs | die Schafe
הסירות = die Boote | die Booten | die Boots | die Brote
המוניות = die Taxis | die Taxi | die Taxie | die Tassen
המשאיות = die Lastwagen | die Lastwagens | die Lastwagene | die Lastwagener
הנסיעות (הטיולים) = die Reisen | die Reise | die Reises | die Riesen
החופשות = die Urlaube | die Urlauben | die Urlaubs | die Urläube
כרטיסי הנסיעה = die Fahrkarten | die Fahrkarte | die Fahrkartes | die Landkarten
הדרכונים = die Reisepässe | die Reisepasse | die Reisepässen | die Reisepläne
המפות = die Landkarten | die Landkarte | die Landkartes | die Fahrkarten
התיירים = die Touristen | die Touriste | die Tourists | die Touristens
הנהגים = die Fahrer | die Fahrern | die Fahrers | die Fährer
שדות התעופה = die Flughäfen | die Flughafen | die Flughäfens | die Flughafens
הטיסות = die Flüge | die Fluge | die Flügen | die Flügel
הנמלים (לספינות) = die Häfen | die Hafen | die Häfens | die Öfen
הרציפים = die Bahnsteige | die Bahnsteigen | die Bahnsteigs | die Bahnstiege
תחנות האוטובוס = die Haltestellen | die Haltestelle | die Haltestelles | die Haltstellen
המלונות = die Hotels | die Hotel | die Hotele | die Hotelen
הגבולות = die Grenzen | die Grenze | die Grenzes | die Gänse
הפקקים (בכביש) = die Staus | die Stau | die Stäue | die Stauen
הכבישים המהירים = die Autobahnen | die Autobahn | die Autobahns | die Autobähne
// --- ein / eine ---
מכונית = ein Auto | eine Auto | einer Auto | ein Autos
אוטובוס = ein Bus | eine Bus | einer Bus | ein Busse
רכבת = ein Zug | eine Zug | einer Zug | ein Züge
מטוס = ein Flugzeug | eine Flugzeug | einer Flugzeug | ein Flugzeuge
ספינה = ein Schiff | eine Schiff | einer Schiff | ein Schaf
מונית = ein Taxi | eine Taxi | einer Taxi | ein Taxis
נסיעה (טיול) = eine Reise | ein Reise | einer Reise | ein Reis
מזוודה = ein Koffer | eine Koffer | einer Koffer | ein Koffern
כרטיס נסיעה = eine Fahrkarte | ein Fahrkarte | einer Fahrkarte | eine Fahrkarten
מלון = ein Hotel | eine Hotel | einer Hotel | ein Hotels
תייר = ein Tourist | eine Tourist | einer Tourist | ein Touristen
תיירת = eine Touristin | ein Touristin | eine Tourist | einer Touristin
נהגת = eine Fahrerin | ein Fahrerin | eine Fahrer | einer Fahrerin
// --- zusammengesetzte Wörter ---
נהג האוטובוס = der Busfahrer | die Busfahrer | das Busfahrer | der Busfährer
נהג המונית = der Taxifahrer | die Taxifahrer | das Taxifahrer | der Taxifährer
נהג המשאית = der Lastwagenfahrer | die Lastwagenfahrer | das Lastwagenfahrer | der Lastwagenfährer
הנסיעה בספינה = die Schiffsreise | der Schiffsreise | das Schiffsreise | die Schiffreise
הנסיעה ברכבת = die Zugreise | der Zugreise | das Zugreise | die Zügereise

## level-de-words-hobbies
// --- Plural ---
הכדורים = die Bälle | die Balle | die Bällen | die Balls
הקבוצות (בספורט) = die Mannschaften | die Mannschaft | die Mannschafte | die Mannschafts
התחביבים = die Hobbys | die Hobby | die Hobbyen | die Hobbyes
הגיטרות = die Gitarren | die Gitarre | die Gitarres | die Gitaren
הפסנתרים = die Klaviere | die Klavieren | die Klaviers | die Klavier
התופים = die Trommeln | die Trommel | die Trommels | die Trompeten
הסרטים = die Filme | die Filmen | die Films | die Filmer
משחקי המחשב = die Computerspiele | die Computerspielen | die Computerspiels | die Computerspiel
הריקודים = die Tänze | die Tanze | die Tänzen | die Tanzen
הטיולים (ברגל) = die Wanderungen | die Wanderung | die Wanderunge | die Wanderungs
המקצועות = die Berufe | die Berufen | die Berufs | die Berüfe
הרופאות = die Ärztinnen | die Ärztin | die Ärztinen | die Arztinnen
השוטרים = die Polizisten | die Poliziste | die Polizists | die Politiker
הטבחים = die Köche | die Koche | die Köchen | die Kuchen
המהנדסים = die Ingenieure | die Ingenieuren | die Ingenieurs | die Ingenieur
עורכי הדין = die Anwälte | die Anwalte | die Anwälten | die Anwalts
המלצרים = die Kellner | die Kellnern | die Kellners | die Keller
המלצריות = die Kellnerinnen | die Kellnerin | die Kellnerinen | die Kellerinnen
הזמרים = die Sänger | die Sängern | die Sängers | die Sanger
הזמרות = die Sängerinnen | die Sängerin | die Sängerinen | die Sangerinnen
החיילים = die Soldaten | die Soldate | die Soldats | die Salate
הטייסים = die Piloten | die Pilote | die Pilots | die Pilotens
החקלאים = die Bauern | die Bauer | die Bauers | die Bayern
הציירים = die Maler | die Malern | die Malers | die Mäler
// --- Berufe: die Frau ---
השוטרת = die Polizistin | der Polizistin | die Polizist | die Polizistinnen
הטבחית = die Köchin | die Kochin | der Köchin | die Köche
המהנדסת = die Ingenieurin | der Ingenieurin | die Ingenieur | die Ingenieurinnen
עורכת הדין = die Anwältin | die Anwaltin | der Anwältin | die Anwälte
הטייסת (אישה) = die Pilotin | der Pilotin | die Pilot | die Pilotinnen
החיילת = die Soldatin | der Soldatin | die Soldat | die Soldaten
המתכנתת = die Programmiererin | der Programmiererin | die Programmierin | die Programmierer
הציירת = die Malerin | der Malerin | die Maler | die Mahlerin
החקלאית = die Bäuerin | die Bauerin | der Bäuerin | die Bauern
הספרית (במספרה) = die Friseurin | der Friseurin | die Frisur | die Friseur
// --- ein / eine ---
כדור = ein Ball | eine Ball | einer Ball | ein Bälle
משחק = ein Spiel | eine Spiel | einer Spiel | ein Spiele
שיר = ein Lied | eine Lied | einer Lied | ein Leid
סרט = ein Film | eine Film | einer Film | ein Filme
גיטרה = eine Gitarre | ein Gitarre | einer Gitarre | eine Gitarren
תחביב = ein Hobby | eine Hobby | einer Hobby | ein Hobbys
קבוצה (בספורט) = eine Mannschaft | ein Mannschaft | einer Mannschaft | eine Mannschaften
// --- zusammengesetzte Wörter ---
קבוצת הכדורגל = die Fußballmannschaft | der Fußballmannschaft | das Fußballmannschaft | die Fußballmanschaft
משחק הכדורגל = das Fußballspiel | der Fußballspiel | die Fußballspiel | das Fußballspielen
כדור הטניס = der Tennisball | die Tennisball | das Tennisball | der Tennisbal
משחק השחמט = das Schachspiel | der Schachspiel | die Schachspiel | das Schachtspiel
מורה הספורט (גבר) = der Sportlehrer | die Sportlehrer | das Sportlehrer | der Sportlehre
רופא השיניים = der Zahnarzt | die Zahnarzt | das Zahnarzt | der Zähnearzt
רופאת הילדים = die Kinderärztin | der Kinderärztin | die Kinderarztin | die Kindärztin

## level-de-words-verbs2
// --- jeden Tag ---
אני מביא = ich bringe | ich bringst | ich bringt | ich bringen # bringen || אני מביאה =
היא מביאה = sie bringt | sie bringst | sie bringe | sie springt # bringen
אתה צריך = du brauchst | du braucht | du brauche | du brauchen # brauchen
אנחנו צריכים = wir brauchen | wir braucht | wir brauche | wir brauchst # brauchen || אנחנו צריכות =
הוא מסביר = er erklärt | er erklärst | er erkläre | er erzählt # erklären
אנחנו מבקרים = wir besuchen | wir besucht | wir besuche | wir versuchen # besuchen || אנחנו מבקרות =
היא מספרת (סיפור) = sie erzählt | sie erzählst | sie erzähle | sie erklärt # erzählen
אתם בוחרים = ihr wählt | ihr wählen | ihr wählst | ihr wohnt # wählen
הוא מציל = er rettet | er rettest | er rette | er reitet # retten
את חותכת = du schneidest | du schneidst | du schneidet | du schneiden # schneiden
הוא חותך = er schneidet | er schneidt | er schneidest | er schneit # schneiden
הם אוספים = sie sammeln | sie sammelt | sie sammelst | sie sammelen # sammeln
אני קופץ = ich springe | ich springst | ich springt | ich singe # springen || אני קופצת =
היא מטפסת = sie klettert | sie kletterst | sie klettern | sie kletteret # klettern
אתה חולם = du träumst | du traumst | du träumt | du träumen # träumen
אנחנו חוגגים = wir feiern | wir feiert | wir feieren | wir feuern # feiern || אנחנו חוגגות =
הוא משקר = er lügt | er lügst | er lüge | er liegt # lügen
אתם מחביאים = ihr versteckt | ihr verstecken | ihr versteckst | ihr versteht # verstecken
אני מראה = ich zeige | ich zeigst | ich zeigt | ich zeichne # zeigen
אתה משלם = du zahlst | du zählst | du zahlt | du zahlen # zahlen
היא סופרת = sie zählt | sie zahlt | sie zählst | sie zähle # zählen
את משתמשת = du benutzt | du benutzst | du benutze | du benutzen # benutzen
הם שוכרים (דירה) = sie mieten | sie mietet | sie mietest | sie meinen # mieten
אני שולח = ich schicke | ich schickst | ich schickt | ich schicken # schicken || אני שולחת =
// --- bewegen ---
אתם בונים = ihr baut | ihr bauen | ihr baust | ihr braut # bauen
הוא מושך = er zieht | er ziehst | er ziehe | er zeigt # ziehen
אתה זורק = du wirfst | du werfst | du wirft | du werfen # werfen
היא זורקת = sie wirft | sie werft | sie wirfst | sie wird # werfen
אתם זורקים = ihr werft | ihr wirft | ihr werfen | ihr wirfst # werfen
אתה נופל = du fällst | du fallst | du fällt | du fallen # fallen
הוא נופל = er fällt | er fallt | er fällst | er falle # fallen
את סוחבת = du trägst | du tragst | du trägt | du tragen # tragen
היא סוחבת = sie trägt | sie tragt | sie trägst | sie fragt # tragen
אני נשאר = ich bleibe | ich bleibst | ich bleibt | ich bleiben # bleiben || אני נשארת =
אתה מטייל (בעולם) = du reist | du reisst | du reise | du reisen # reisen
היא מציירת = sie malt | sie malst | sie male | sie mahlt # malen
// --- Gefühle ---
הוא מחייך = er lächelt | er lächelst | er lächeln | er lacht # lächeln
אתם צועקים = ihr schreit | ihr schreien | ihr schreist | ihr schreibt # schreien
אתה שונא = du hasst | du hasse | du hassen | du hast # hassen
היא מנשקת = sie küsst | sie küst | sie küsse | sie kostet # küssen
אני מרגיש = ich fühle | ich fühlst | ich fühlt | ich fülle # fühlen || אני מרגישה =
אנחנו מאמינים = wir glauben | wir glaubt | wir glaube | wir glaubst # glauben || אנחנו מאמינות =
אני מקווה = ich hoffe | ich hoffst | ich hofft | ich hoffen # hoffen
הם מאחלים = sie wünschen | sie wünscht | sie wünschst | sie waschen # wünschen
אתה מבטיח = du versprichst | du versprechst | du verspricht | du versprechen # versprechen
הוא מבטיח = er verspricht | er versprecht | er versprichst | er verspreche # versprechen
// --- Leben und Spiel ---
הן חיות = sie leben | sie lebt | sie lebst | sie lieben # leben
הוא מתחיל = er beginnt | er beginnst | er beginne | er gewinnt # beginnen
אתם מנצחים = ihr gewinnt | ihr gewinnen | ihr gewinnst | ihr beginnt # gewinnen
אנחנו מפסידים = wir verlieren | wir verliert | wir verliere | wir verdienen # verlieren || אנחנו מפסידות =

## level-de-words-phrases
// --- danke, bitte, Entschuldigung ---
תודה יפה = Danke schön | Danke schon | Danken schön | Danke schöne
בבקשה (תשובה לתודה רבה) = Bitte schön | Bitte schon | Bitten schön | Bitter schön
לא, תודה = Nein, danke | Nein, bitte | Nicht, danke | Neun, danke
כן, בבקשה = Ja, bitte | Ja, danke | Je, bitte | Ja, bitter
מים, בבקשה = Wasser, bitte | Wasser, danke | Wasser, bitter | Messer, bitte
קפה, בבקשה = Kaffee, bitte | Café, bitte | Kaffee, bitter | Kaffee, bitten
סליחה (בנימוס) = Entschuldigen Sie | Entschuldigst Sie | Entschuldige Sie | Entschuldigt Sie
סליחה (לחבר אחד) = Entschuldige | Entschuldigen | Entschuldigst | Entschuldigt
אנחנו מצטערים = Es tut uns leid | Es tut wir leid | Es tut unser leid | Es tun uns leid || אנחנו מצטערות =
הוא מצטער = Es tut ihm leid | Es tut er leid | Es tut ihn leid | Es tut sein leid
היא מצטערת = Es tut ihr leid | Es tut sie leid | Es tut ihre leid | Es tut ihm leid
// --- ja, nein, vielleicht ---
כן, כמובן = Ja, natürlich | Ja, natürlig | Je, natürlich | Ja, nützlich
באמת לא = Wirklich nicht | Wirklich kein | Wichtig nicht | Wirtlich nicht
אולי מחר = Vielleicht morgen | Vielleicht gestern | Vielleich morgen | Vielmehr morgen
// --- kein Problem ---
אין בעיות = Keine Probleme | Kein Probleme | Keine Problem | Nicht Probleme
זה לא משנה = Das macht nichts | Das macht nicht | Das mag nichts | Das machen nichts
חבל מאוד = Sehr schade | Viel schade | Sehr Schaden | Sehr Schatten
זה לא נורא = Das ist nicht schlimm | Das ist kein schlimm | Das ist nicht schlank | Das nicht ist schlimm
מה קורה איתך? = Was ist los mit dir? | Was ist los mit du? | Was ist los mit dich? | Wo ist los mit dir?
// --- verstehen und wissen ---
הוא לא יודע = Er weiß nicht | Er weißt nicht | Er wisst nicht | Er wisse nicht
אנחנו לא יודעים = Wir wissen nicht | Wir weiß nicht | Wir wisst nicht | Wir weißen nicht || אנחנו לא יודעות =
אתה לא יודע? = Weißt du nicht? | Weiß du nicht? | Wisst du nicht? | Wissen du nicht?
אתה מבין? = Verstehst du? | Versteht du? | Verstehen du? | Verstehe du?
אתה מבין? (בנימוס) = Verstehen Sie? | Verstehst Sie? | Versteht Sie? | Verstehe Sie?
אני לא מבין = Ich verstehe nicht | Ich verstehe kein | Ich nicht verstehe | Ich verstehst nicht || אני לא מבינה =
אנחנו מבינים = Wir verstehen | Wir versteht | Wir verstehe | Wir verstanden || אנחנו מבינות =
היא מבינה = Sie versteht | Sie verstehst | Sie verstehe | Sie verstehen
// --- Wünsche ---
כל טוב! = Alles Gute! | Alle Gute! | Alles Guten! | Allem Gute!
יום הולדת שמח = Alles Gute zum Geburtstag | Alles Gute am Geburtstag | Alles Gut zum Geburtstag | Alle Gute zum Geburtstag
מזל טוב ליום ההולדת = Herzlichen Glückwunsch zum Geburtstag | Herzlichen Glückwunsch am Geburtstag | Herzliche Glückwunsch zum Geburtstag | Herzlichen Glückwunsch zur Geburtstag
ערב נעים = Schönen Abend | Schöne Abend | Schönes Abend | Schönen Abende
חופשה נעימה = Schönen Urlaub | Schöne Urlaub | Schönes Urlaub | Schönen Urlaube
נסיעה טובה = Gute Reise | Guten Reise | Gutes Reise | Gute Reisen
שבוע טוב = Schöne Woche | Schönen Woche | Schönes Woche | Schöne Wochen
שיהיה כיף! = Viel Spaß! | Viele Spaß! | Vielen Spaß! | Viel Späße!
לילה טוב, ילדים = Gute Nacht, Kinder | Guten Nacht, Kinder | Gute Nacht, Kindern | Gut Nacht, Kinder
ברוכים הבאים לישראל = Willkommen in Israel | Willkommen nach Israel | Willkommen aus Israel | Wilkommen in Israel
ברוך הבא לגרמניה = Willkommen in Deutschland | Willkommen nach Deutschland | Willkommen zu Deutschland | Willkommt in Deutschland
// --- bis ... ---
נתראה ביום שני = Bis Montag | Bei Montag | Ab Montag | Bis Mittag
נתראה הערב = Bis heute Abend | Bis heute Abends | Bei heute Abend | Bis morgen Abend
נתראה בשבוע הבא = Bis nächste Woche | Bis nächsten Woche | Bis nächstes Woche | Bei nächste Woche
נתראה בסוף השבוע = Bis zum Wochenende | Bis zur Wochenende | Bei zum Wochenende | Bis zum Wochentag
נתראה מחרתיים = Bis übermorgen | Bis vorgestern | Bei übermorgen | Bis übergestern
// --- Achtung! ---
זהירות, מכונית! = Vorsicht, ein Auto! | Vorschrift, ein Auto! | Vorsicht, eine Auto! | Aussicht, ein Auto!

## level-de-hallo
// --- Wie heißt ihr? Wie heißt er? ---
איך קוראים לכם? = Wie heißt ihr? | Wie heißen ihr? | Wie heiße ihr? | Wie heißt euch?
איך קוראים לו? = Wie heißt er? | Wie heiße er? | Wie heißen er? | Wie heißt ihn?
איך קוראים לה? = Wie heißt sie? | Wie heißst sie? | Wie heiße sie? | Wie heißt ihre?
קוראים לו דניאל = Er heißt Daniel | Er heiße Daniel | Er heißen Daniel | Ihn heißt Daniel
קוראים לה נועה = Sie heißt Noa | Sie heiße Noa | Sie heißst Noa | Ihr heißt Noa
קוראים לנו טל ורון = Wir heißen Tal und Ron | Wir heißt Tal und Ron | Wir heiße Tal und Ron | Uns heißen Tal und Ron
ואתה? (בנימוס, איך קוראים לך) = Und Sie? | Und Ihnen? | Und Ihr? | Oder Sie? # Sie
ואתם? (איך קוראים לכם) = Und ihr? | Und euch? | Und euer? | Oder ihr?
// --- Wie geht es euch? ---
מה שלומכם? = Wie geht es euch? | Wie geht es ihr? | Wie geht es dir? | Wie gehen es euch? # ihr
מה שלומו? = Wie geht es ihm? | Wie geht es er? | Wie geht es ihn? | Wie geht es ihr? # er
מה שלומה? = Wie geht es ihr? | Wie geht es sie? | Wie geht es ihm? | Wie geht es ihre? # sie
שלומי טוב = Mir geht es gut | Ich gehe es gut | Mich geht es gut | Mir gehe es gut
ולך? (מה שלומך) = Und dir? | Und du? | Und dich? | Und dein?
ולך? (מה שלומך, בנימוס) = Und Ihnen? | Und Sie? | Und Ihr? | Und euch? # Sie
// --- Woher kommt ihr? ---
מאיפה אתם? = Woher kommt ihr? | Woher kommen ihr? | Woher kommst ihr? | Wohin kommt ihr?
מאיפה הוא? = Woher kommt er? | Woher kommst er? | Woher kommen er? | Wo kommt er?
מאיפה הם? = Woher kommen sie? | Woher kommt sie? | Woher kommst sie? | Wohin kommen sie?
אנחנו מישראל = Wir kommen aus Israel | Wir kommt aus Israel | Wir kommen von Israel | Wir komme aus Israel
הם מגרמניה = Sie kommen aus Deutschland | Sie kommt aus Deutschland | Sie kommen aus Deutsch | Sie kommst aus Deutschland
אתם מאוסטריה? = Kommt ihr aus Österreich? | Kommen ihr aus Österreich? | Kommst ihr aus Österreich? | Kommt ihr von Österreich?
איפה אתם גרים? = Wo wohnt ihr? | Wo wohnen ihr? | Wo wohnst ihr? | Woher wohnt ihr?
איפה אתה גר? (בנימוס) = Wo wohnen Sie? | Wo wohnst Sie? | Wo wohnt Sie? | Wohin wohnen Sie? # Sie
הוא גר בברלין = Er wohnt in Berlin | Er wohnst in Berlin | Er wohne in Berlin | Er wohnt aus Berlin
אנחנו גרים בחיפה = Wir wohnen in Haifa | Wir wohnt in Haifa | Wir wohne in Haifa | Wir wohnen nach Haifa || אנחנו גרות בחיפה =
// --- Sprachen und Alter ---
אתה מדבר גרמנית? (בנימוס) = Sprechen Sie Deutsch? | Sprichst Sie Deutsch? | Spricht Sie Deutsch? | Sprechen Sie Deutschland? # Sie
אתם מדברים עברית? = Sprecht ihr Hebräisch? | Spricht ihr Hebräisch? | Sprechen ihr Hebräisch? | Sprichst ihr Hebräisch?
היא מדברת גרמנית = Sie spricht Deutsch | Sie sprecht Deutsch | Sie sprichst Deutsch | Sie spricht Deutsche
בן כמה אתה? (בנימוס) = Wie alt sind Sie? | Wie alt bist Sie? | Wie alt haben Sie? | Wie alt seid Sie? # Sie
בני כמה אתם? = Wie alt seid ihr? | Wie alt sind ihr? | Wie alt habt ihr? | Wie alt seit ihr?
בת כמה היא? = Wie alt ist sie? | Wie alt hat sie? | Wie alt bist sie? | Wie viel alt ist sie?

## level-de-sein
// --- sein + תואר ---
אני חולה = Ich bin krank | Ich bist krank | Ich ist krank | Ich habe krank
אתה עייף = Du bist müde | Du ist müde | Du bin müde | Du seid müde
את עסוקה = Du bist beschäftigt | Du ist beschäftigt | Du bin beschäftigt | Du seid beschäftigt
הוא חזק = Er ist stark | Er bist stark | Er sind stark | Er seid stark
היא צעירה = Sie ist jung | Sie sind jung | Sie bist jung | Sie seid jung
אנחנו עייפים = Wir sind müde | Wir seid müde | Wir ist müde | Wir bin müde || אנחנו עייפות =
אנחנו בריאים = Wir sind gesund | Wir seid gesund | Wir sein gesund | Wir bist gesund || אנחנו בריאות =
אתם מצחיקים = Ihr seid lustig | Ihr sind lustig | Ihr seit lustig | Ihr bist lustig
אתן צעירות = Ihr seid jung | Ihr sind jung | Ihr seit jung | Ihr ist jung
הם עשירים = Sie sind reich | Sie ist reich | Sie seid reich | Sie bist reich
הן עצובות = Sie sind traurig | Sie ist traurig | Sie seid traurig | Sie sein traurig
אתה (בנימוס) עייף = Sie sind müde | Sie ist müde | Sie bist müde | Sie seid müde
את (בנימוס) עסוקה = Sie sind beschäftigt | Sie ist beschäftigt | Sie bist beschäftigt | Sie seid beschäftigt
// --- שאלות ---
אתה עייף? = Bist du müde? | Bin du müde? | Ist du müde? | Seid du müde?
את חולה? = Bist du krank? | Ist du krank? | Seid du krank? | Bin du krank?
הוא כאן? = Ist er hier? | Bist er hier? | Sind er hier? | Ist ihn hier?
היא מורה? = Ist sie Lehrerin? | Ist sie Lehrer? | Bist sie Lehrerin? | Sind sie Lehrerin?
אתם מוכנים? = Seid ihr bereit? | Sind ihr bereit? | Seit ihr bereit? | Bist ihr bereit?
הם בבית? = Sind sie zu Hause? | Ist sie zu Hause? | Seid sie zu Hause? | Sein sie zu Hause?
אתה (בנימוס) רופא? = Sind Sie Arzt? | Bist Sie Arzt? | Ist Sie Arzt? | Seid Sie Arzt?
אנחנו מוכנים? = Sind wir bereit? | Seid wir bereit? | Ist wir bereit? | Bin wir bereit? || אנחנו מוכנות? =
אתה מישראל? = Bist du aus Israel? | Ist du aus Israel? | Bist du von Israel? | Seid du aus Israel?
מי אתה? = Wer bist du? | Wer ist du? | Wie bist du? | Wer bin du?
מי זה? = Wer ist das? | Wer bist das? | Wie ist das? | Wo ist das?
איפה אתם? = Wo seid ihr? | Wo sind ihr? | Wo seit ihr? | Wer seid ihr?
איפה היא? = Wo ist sie? | Wo bist sie? | Wo sind sie? | Wer ist sie?
// --- nicht ---
אני לא חולה = Ich bin nicht krank | Ich bin kein krank | Ich nicht bin krank | Ich bist nicht krank
אתה לא זקן = Du bist nicht alt | Du bist kein alt | Du nicht bist alt | Du ist nicht alt
היא לא כאן = Sie ist nicht hier | Sie ist kein hier | Sie nicht ist hier | Sie sind nicht hier
אנחנו לא עייפים = Wir sind nicht müde | Wir sind kein müde | Wir seid nicht müde | Wir nicht sind müde || אנחנו לא עייפות =
אתם לא בבית = Ihr seid nicht zu Hause | Ihr sind nicht zu Hause | Ihr seid kein zu Hause | Ihr seit nicht zu Hause
הם לא מגרמניה = Sie sind nicht aus Deutschland | Sie ist nicht aus Deutschland | Sie sind kein aus Deutschland | Sie seid nicht aus Deutschland
// --- לאומים ---
הוא ישראלי = Er ist Israeli | Er ist Israelin | Er ist Israel | Er bist Israeli
היא ישראלית = Sie ist Israelin | Sie ist Israel | Sie sind Israelin | Sie bist Israelin
הם ישראלים = Sie sind Israelis | Sie sind Israeli | Sie ist Israelis | Sie sind Israel
אתן ישראליות = Ihr seid Israelinnen | Ihr sind Israelinnen | Ihr seid Israelin | Ihr seit Israelinnen
אני גרמני = Ich bin Deutscher | Ich bin Deutsche | Ich bin Deutschland | Ich bist Deutscher || אני גרמנייה = Ich bin Deutsche | Ich bin Deutscher | Ich bin Deutschland | Ich bist Deutsche
הם גרמנים = Sie sind Deutsche | Sie sind Deutscher | Sie sind Deutschland | Sie ist Deutsche
היא אוסטרית = Sie ist Österreicherin | Sie ist Österreicher | Sie ist Österreich | Sie sind Österreicherin
הם אוסטרים = Sie sind Österreicher | Sie sind Österreich | Sie ist Österreicher | Sie sind Österreichern
הוא שווייצרי = Er ist Schweizer | Er ist Schweizerin | Er ist Schweiz | Er sind Schweizer
היא צרפתייה = Sie ist Französin | Sie ist Franzose | Sie ist Frankreich | Sie ist Franzosin
הם צרפתים = Sie sind Franzosen | Sie sind Franzose | Sie sind Frankreich | Sie seid Franzosen
הוא איטלקי = Er ist Italiener | Er ist Italienerin | Er ist Italien | Er bist Italiener
היא אמריקאית = Sie ist Amerikanerin | Sie ist Amerikaner | Sie ist Amerika | Sie sind Amerikanerin
הוא ספרדי = Er ist Spanier | Er ist Spanierin | Er ist Spanien | Er sind Spanier
היא אנגלייה = Sie ist Engländerin | Sie ist Engländer | Sie ist England | Sie ist Englanderin
// --- מקצועות: גבר, אישה, רבים ---
הוא מורה = Er ist Lehrer | Er ist Lehrerin | Er bist Lehrer | Er sind Lehrer
היא מורה = Sie ist Lehrerin | Sie ist Lehrer | Sie bist Lehrerin | Sie sind Lehrerin
הם מורים = Sie sind Lehrer | Sie sind Lehrerin | Sie ist Lehrer | Sie sind Lehrern
הן מורות = Sie sind Lehrerinnen | Sie sind Lehrerin | Sie ist Lehrerinnen | Sie sind Lehrerinen
היא סטודנטית = Sie ist Studentin | Sie ist Student | Sie sind Studentin | Sie bist Studentin
הן סטודנטיות = Sie sind Studentinnen | Sie sind Studentin | Sie ist Studentinnen | Sie seid Studentinnen
הוא שוטר = Er ist Polizist | Er ist Polizistin | Er ist Polizei | Er bist Polizist
הם שוטרים = Sie sind Polizisten | Sie sind Polizist | Sie ist Polizisten | Sie sind Polizei
היא טבחית = Sie ist Köchin | Sie ist Koch | Sie ist Kochin | Sie sind Köchin
הם רופאים = Sie sind Ärzte | Sie sind Arzt | Sie sind Arzte | Sie ist Ärzte
הן רופאות = Sie sind Ärztinnen | Sie sind Ärztin | Sie sind Ärzte | Sie ist Ärztinnen
היא מהנדסת = Sie ist Ingenieurin | Sie ist Ingenieur | Sie sind Ingenieurin | Sie ist Ingenieure
הוא מלצר = Er ist Kellner | Er ist Kellnerin | Er ist Keller | Er sind Kellner
היא זמרת = Sie ist Sängerin | Sie ist Sänger | Sie ist Sangerin | Sie sind Sängerin
אתה טייס? = Bist du Pilot? | Ist du Pilot? | Bist du Pilotin? | Seid du Pilot?
את תלמידה? = Bist du Schülerin? | Bist du Schüler? | Ist du Schülerin? | Bist du Schule?
אני חייל = Ich bin Soldat | Ich bin Soldatin | Ich bist Soldat | Ich bin Salat || אני חיילת = Ich bin Soldatin | Ich bin Soldat | Ich bist Soldatin | Ich bin Soldaten
אנחנו תלמידים = Wir sind Schüler | Wir seid Schüler | Wir sind Schule | Wir ist Schüler || אנחנו תלמידות = Wir sind Schülerinnen | Wir seid Schülerinnen | Wir sind Schülerin | Wir ist Schülerinnen
אנחנו מורים = Wir sind Lehrer | Wir seid Lehrer | Wir sind Lehrern | Wir bin Lehrer || אנחנו מורות = Wir sind Lehrerinnen | Wir seid Lehrerinnen | Wir sind Lehrerin | Wir bin Lehrerinnen
אתם חיילים = Ihr seid Soldaten | Ihr sind Soldaten | Ihr seid Soldat | Ihr seit Soldaten

## level-de-articles
// --- Das ist der / die / das ---
זה הכלב = Das ist der Hund | Das ist die Hund | Das ist das Hund | Das sind der Hund
זה החתול = Das ist die Katze | Das ist der Katze | Das ist das Katze | Das sind die Katze
זה הסוס = Das ist das Pferd | Das ist der Pferd | Das ist die Pferd | Das ist das Pfund
זה הלחם = Das ist das Brot | Das ist der Brot | Das ist die Brot | Das ist das Boot
זאת הגבינה = Das ist der Käse | Das ist die Käse | Das ist das Käse | Das sind der Käse
זאת המחברת = Das ist das Heft | Das ist der Heft | Das ist die Heft | Das ist das Hemd
זה העיפרון = Das ist der Bleistift | Das ist die Bleistift | Das ist das Bleistift | Das sind der Bleistift
זאת החצאית = Das ist der Rock | Das ist die Rock | Das ist das Rock | Das ist der Stock
זאת השמלה = Das ist das Kleid | Das ist der Kleid | Das ist die Kleid | Das ist das Kind
זה המעיל = Das ist der Mantel | Das ist die Mantel | Das ist das Mantel | Das ist der Mäntel
זה הרחוב = Das ist die Straße | Das ist der Straße | Das ist das Straße | Das ist die Strafe
זאת המסעדה = Das ist das Restaurant | Das ist der Restaurant | Das ist die Restaurant | Das sind das Restaurant
זה העץ = Das ist der Baum | Das ist die Baum | Das ist das Baum | Das ist der Bäume
זה הים = Das ist das Meer | Das ist der Meer | Das ist die Meer | Das ist das Mehr
זאת המיטה = Das ist das Bett | Das ist der Bett | Das ist die Bett | Das ist das Brett
זה המטבח = Das ist die Küche | Das ist der Küche | Das ist das Küche | Das ist der Kuchen
זאת הרכבת = Das ist der Zug | Das ist die Zug | Das ist das Zug | Das sind der Zug
זה המטוס = Das ist das Flugzeug | Das ist der Flugzeug | Das ist die Flugzeug | Das ist das Fahrzeug
זה הכדור = Das ist der Ball | Das ist die Ball | Das ist das Ball | Das ist der Bälle
// --- der / die / das + sein ---
הסוס מהיר = Das Pferd ist schnell | Der Pferd ist schnell | Die Pferd ist schnell | Das Pferd sind schnell
המרק חם = Die Suppe ist heiß | Der Suppe ist heiß | Das Suppe ist heiß | Die Suppe sind heiß
השמלה יפה = Das Kleid ist schön | Der Kleid ist schön | Die Kleid ist schön | Das Kleid sind schön
הרכבת ארוכה = Der Zug ist lang | Die Zug ist lang | Das Zug ist lang | Der Zug sind lang
המיטה קטנה = Das Bett ist klein | Der Bett ist klein | Die Bett ist klein | Das Bett sind klein
הים כחול = Das Meer ist blau | Der Meer ist blau | Die Meer ist blau | Das Meer sind blau
// --- er, sie, es: לפי המילה בגרמנית ---
הוא (הכלב) קטן = Er ist klein | Es ist klein | Sie ist klein | Er sind klein # der Hund
הוא (החתול) שחור = Sie ist schwarz | Er ist schwarz | Es ist schwarz | Sie sind schwarz # die Katze
הוא (הספר) חדש = Es ist neu | Er ist neu | Sie ist neu | Es sind neu # das Buch
היא (השמלה) ארוכה = Es ist lang | Sie ist lang | Er ist lang | Es sind lang # das Kleid
היא (החצאית) קצרה = Er ist kurz | Sie ist kurz | Es ist kurz | Er sind kurz # der Rock
הוא (הרחוב) ארוך = Sie ist lang | Er ist lang | Es ist lang | Sie sind lang # die Straße
// --- רבים: -e ---
החברים = die Freunde | der Freunde | die Freunden | die Freunds
הסרטים = die Filme | die Filmen | die Films | der Filme
הרכבות = die Züge | die Zuge | die Zügen | der Züge
העצים = die Bäume | die Baume | die Bäumen | die Baums
הערים = die Städte | die Stadte | die Städten | die Stadts
// --- רבים: -n / -en ---
הרחובות = die Straßen | die Straße | die Straßes | der Straßen
המנורות = die Lampen | die Lampe | die Lampes | der Lampen
השאלות = die Fragen | die Frage | die Frages | der Fragen
האחיות = die Schwestern | die Schwester | die Schwesters | die Schwesteren
הסטודנטים = die Studenten | die Studente | die Students | die Studenter
המורות = die Lehrerinnen | die Lehrerin | die Lehrerinen | die Lehrerins
// --- רבים: -er ---
הגברים = die Männer | die Manner | die Manns | die Männern
השמלות = die Kleider | die Kleide | die Kleids | die Kleidern
הכפרים = die Dörfer | die Dorfer | die Dörfe | die Dorfs
היערות = die Wälder | die Walder | die Wälde | die Waldes
// --- רבים: Umlaut ---
הגינות = die Gärten | die Garten | die Gartens | die Gärtens
הבנות (של ההורים) = die Töchter | die Tochter | die Tochters | die Töchtern
// --- רבים: -s ---
הסבתות = die Omas | die Oma | die Omen | die Omäs
התינוקות = die Babys | die Baby | die Babyen | die Babyes
בתי הקולנוע = die Kinos | die Kino | die Kinoen | die Kinen
המסעדות = die Restaurants | die Restaurant | die Restaurante | die Restauranten
// --- רבים: בלי שינוי ---
המפתחות = die Schlüssel | die Schlüssels | die Schlüsseln | die Schlüsselen
המחשבים = die Computer | die Computers | die Computern | die Computeren
// --- Das sind ... ---
אלה החתולים = Das sind die Katzen | Das ist die Katzen | Das sind der Katzen | Das sind die Katze
אלה התפוחים = Das sind die Äpfel | Das ist die Äpfel | Das sind die Apfel | Das sind der Äpfel
אלה הבתים = Das sind die Häuser | Das ist die Häuser | Das sind das Häuser | Das sind die Hauser
אלה המכוניות = Das sind die Autos | Das ist die Autos | Das sind das Autos | Das sind die Auto
הכלבים גדולים = Die Hunde sind groß | Die Hunde ist groß | Der Hunde sind groß | Die Hund sind groß
הפרחים יפים = Die Blumen sind schön | Die Blumen ist schön | Die Blume sind schön | Der Blumen sind schön
הבתים ישנים = Die Häuser sind alt | Die Häuser ist alt | Die Hauser sind alt | Das Häuser sind alt
הנשים כאן = Die Frauen sind hier | Die Frauen ist hier | Die Frau sind hier | Der Frauen sind hier
הם (הספרים) חדשים = Sie sind neu | Sie ist neu | Es ist neu | Sie seid neu # die Bücher
הן (המכוניות) ישנות = Sie sind alt | Es sind alt | Sie ist alt | Sie seid alt # die Autos
// --- מילים מחוברות: המילה האחרונה קובעת ---
דלת המכונית = die Autotür | das Autotür | der Autotür | die Autostür
ספר הילדים = das Kinderbuch | der Kinderbuch | die Kinderbuch | das Kindbuch
שולחן המטבח = der Küchentisch | die Küchentisch | das Küchentisch | der Küchetisch
מנורת השולחן = die Tischlampe | der Tischlampe | das Tischlampe | die Tischelampe
כיסא הילדים = der Kinderstuhl | die Kinderstuhl | das Kinderstuhl | der Kindstuhl
שעון הקיר = die Wanduhr | der Wanduhr | das Wanduhr | die Wändeuhr

## level-de-ein-kein
// --- ein / eine ---
זה סוס = Das ist ein Pferd | Das ist eine Pferd | Das ist das Pferd | Das ist einer Pferd
זאת פרה = Das ist eine Kuh | Das ist ein Kuh | Das ist die Kuh | Das ist einer Kuh
זה דג = Das ist ein Fisch | Das ist eine Fisch | Das ist der Fisch | Das ist ein Fische
זאת ביצה = Das ist ein Ei | Das ist eine Ei | Das ist das Ei | Das ist ein Eier
זאת עגבנייה = Das ist eine Tomate | Das ist ein Tomate | Das ist die Tomate | Das ist eine Tomaten
זה עיפרון = Das ist ein Bleistift | Das ist eine Bleistift | Das ist der Bleistift | Das ist einer Bleistift
זאת מחברת = Das ist ein Heft | Das ist eine Heft | Das ist das Heft | Das ist ein Hefte
זה חבר = Das ist ein Freund | Das ist eine Freund | Das ist der Freund | Das ist ein Freundin
זאת חברה (ידידה) = Das ist eine Freundin | Das ist ein Freundin | Das ist eine Freund | Das ist einer Freundin
זאת שמלה = Das ist ein Kleid | Das ist eine Kleid | Das ist das Kleid | Das ist ein Kleider
זה תיק = Das ist eine Tasche | Das ist ein Tasche | Das ist die Tasche | Das ist eine Taschen
זאת עיר = Das ist eine Stadt | Das ist ein Stadt | Das ist die Stadt | Das ist eine Städte
זה פרח = Das ist eine Blume | Das ist ein Blume | Das ist die Blume | Das ist eine Blumen
זה חדר = Das ist ein Zimmer | Das ist eine Zimmer | Das ist das Zimmer | Das ist einer Zimmer
// --- kein / keine ---
זה לא סוס = Das ist kein Pferd | Das ist keine Pferd | Das ist nicht Pferd | Das ist keiner Pferd
זה לא חתול = Das ist keine Katze | Das ist kein Katze | Das ist nicht Katze | Das ist keiner Katze
זאת לא ביצה = Das ist kein Ei | Das ist keine Ei | Das ist nicht Ei | Das ist kein Eier
זה לא עיפרון = Das ist kein Bleistift | Das ist keine Bleistift | Das ist nicht Bleistift | Das ist keiner Bleistift
זאת לא עיר = Das ist keine Stadt | Das ist kein Stadt | Das ist nicht Stadt | Das ist keine Städte
זאת לא תשובה = Das ist keine Antwort | Das ist kein Antwort | Das ist nicht Antwort | Das ist keine Antworten
זה לא משחק = Das ist kein Spiel | Das ist keine Spiel | Das ist nicht Spiel | Das ist kein Spiele
זה לא פרח, זה עץ = Das ist keine Blume, das ist ein Baum | Das ist kein Blume, das ist ein Baum | Das ist keine Blume, das ist eine Baum | Das ist nicht Blume, das ist ein Baum
זה לא סוס, זאת פרה = Das ist kein Pferd, das ist eine Kuh | Das ist keine Pferd, das ist eine Kuh | Das ist kein Pferd, das ist ein Kuh | Das ist nicht Pferd, das ist eine Kuh
// --- keine + רבים ---
אלה לא חתולים = Das sind keine Katzen | Das sind kein Katzen | Das ist keine Katzen | Das sind keine Katze
אלה לא תפוחים = Das sind keine Äpfel | Das sind kein Äpfel | Das sind keine Apfel | Das ist kein Äpfel
אלה לא ילדים = Das sind keine Kinder | Das sind kein Kinder | Das sind keine Kind | Das ist keine Kinder
אלה לא מכוניות = Das sind keine Autos | Das sind kein Autos | Das sind keine Auto | Das ist keine Autos
אלה לא פרחים = Das sind keine Blumen | Das sind kein Blumen | Das sind keine Blume | Das sind nicht Blumen
אלה לא בתים = Das sind keine Häuser | Das sind kein Häuser | Das sind keine Hauser | Das ist kein Häuser
// --- kein + מקצוע / לאום ---
אנחנו לא מורים = Wir sind keine Lehrer | Wir sind kein Lehrer | Wir seid keine Lehrer | Wir keine sind Lehrer || אנחנו לא מורות = Wir sind keine Lehrerinnen | Wir sind kein Lehrerinnen | Wir seid keine Lehrerinnen | Wir sind keine Lehrerin
אתם לא רופאים = Ihr seid keine Ärzte | Ihr seid kein Ärzte | Ihr sind keine Ärzte | Ihr seid keine Arzt
היא לא מורה = Sie ist keine Lehrerin | Sie ist kein Lehrerin | Sie ist keine Lehrer | Sie keine ist Lehrerin
הוא לא שוטר = Er ist kein Polizist | Er ist keine Polizist | Er ist kein Polizistin | Er kein ist Polizist
אתה לא ילד = Du bist kein Kind | Du bist keine Kind | Du bist keiner Kind | Du kein bist Kind
הוא לא ישראלי = Er ist kein Israeli | Er ist keine Israeli | Er ist kein Israelin | Er kein ist Israeli
היא לא אוסטרית = Sie ist keine Österreicherin | Sie ist kein Österreicherin | Sie ist keine Österreicher | Sie keine ist Österreicherin
הן לא סטודנטיות = Sie sind keine Studentinnen | Sie sind kein Studentinnen | Sie sind keine Studentin | Sie ist keine Studentinnen
// --- nicht ---
השמלה לא יקרה = Das Kleid ist nicht teuer | Das Kleid ist kein teuer | Das Kleid ist keine teuer | Das Kleid nicht ist teuer
המרק לא חם = Die Suppe ist nicht heiß | Die Suppe ist kein heiß | Die Suppe ist keine heiß | Die Suppe nicht ist heiß
אתה לא חולה = Du bist nicht krank | Du bist kein krank | Du bist keine krank | Du nicht bist krank
היא לא בבית = Sie ist nicht zu Hause | Sie ist kein zu Hause | Sie ist keine zu Hause | Sie nicht ist zu Hause
התשובה לא נכונה = Die Antwort ist nicht richtig | Die Antwort ist kein richtig | Die Antwort ist keine richtig | Die Antwort nicht ist richtig
הילדים לא כאן = Die Kinder sind nicht hier | Die Kinder sind keine hier | Die Kinder ist nicht hier | Die Kinder nicht sind hier
אני לא מגרמניה = Ich bin nicht aus Deutschland | Ich bin kein aus Deutschland | Ich bin keine aus Deutschland | Ich nicht bin aus Deutschland
הספרים לא חדשים = Die Bücher sind nicht neu | Die Bücher sind keine neu | Die Bücher sind kein neu | Die Bücher nicht sind neu
זה לא חדש = Das ist nicht neu | Das ist kein neu | Das ist keine neu | Das nicht ist neu
// --- nicht + der/die/das ---
זה לא הכלב = Das ist nicht der Hund | Das ist kein der Hund | Das ist kein Hund | Das ist nicht die Hund
זאת לא המכונית = Das ist nicht das Auto | Das ist kein das Auto | Das ist kein Auto | Das ist nicht der Auto
זה לא הבית = Das ist nicht das Haus | Das ist kein das Haus | Das ist kein Haus | Das ist nicht der Haus
אלה לא הילדים = Das sind nicht die Kinder | Das sind keine die Kinder | Das sind keine Kinder | Das ist nicht die Kinder
// --- es gibt (יש / אין) ---
יש פה בית חולים = Es gibt hier ein Krankenhaus | Es gibt hier eine Krankenhaus | Es gibt hier Krankenhaus | Es geben hier ein Krankenhaus
אין פה בית חולים = Es gibt hier kein Krankenhaus | Es gibt hier keine Krankenhaus | Es gibt hier nicht Krankenhaus | Es gibt hier ein Krankenhaus
יש פה ספרייה = Es gibt hier eine Bibliothek | Es gibt hier ein Bibliothek | Es gibt hier einer Bibliothek | Es geben hier eine Bibliothek
אין פה ספרייה = Es gibt hier keine Bibliothek | Es gibt hier kein Bibliothek | Es gibt hier nicht Bibliothek | Es gibt hier eine Bibliothek
יש פה קולנוע = Es gibt hier ein Kino | Es gibt hier eine Kino | Es gibt hier Kino | Es geben hier ein Kino
אין פה קולנוע = Es gibt hier kein Kino | Es gibt hier keine Kino | Es gibt hier nicht Kino | Es gibt hier ein Kino
יש פה מסעדה = Es gibt hier ein Restaurant | Es gibt hier eine Restaurant | Es gibt hier Restaurant | Es ist hier ein Restaurant
יש פה בריכה = Es gibt hier ein Schwimmbad | Es gibt hier eine Schwimmbad | Es gibt hier kein Schwimmbad | Es geben hier ein Schwimmbad
אין פה מסעדות = Es gibt hier keine Restaurants | Es gibt hier kein Restaurants | Es gibt hier nicht Restaurants | Es geben hier keine Restaurants
אין פה ילדים = Es gibt hier keine Kinder | Es gibt hier kein Kinder | Es gibt hier nicht Kinder | Es geben hier keine Kinder
אין פה מלונות = Es gibt hier keine Hotels | Es gibt hier kein Hotels | Es gibt hier keine Hotel | Es geben hier keine Hotels
יש פה הרבה חנויות = Es gibt hier viele Geschäfte | Es gibt hier viel Geschäfte | Es gibt hier viele Geschäft | Es geben hier viele Geschäfte
יש פה הרבה מכוניות = Es gibt hier viele Autos | Es gibt hier viel Autos | Es gibt hier viele Auto | Es geben hier viele Autos
יש חלב = Es gibt Milch | Es geben Milch | Es ist Milch | Es gibt keine Milch
אין חלב = Es gibt keine Milch | Es gibt kein Milch | Es gibt nicht Milch | Es geben keine Milch
אין מים = Es gibt kein Wasser | Es gibt keine Wasser | Es gibt nicht Wasser | Es geben kein Wasser
אין לחם = Es gibt kein Brot | Es gibt keine Brot | Es gibt nicht Brot | Es geben kein Brot
יש פה סופרמרקט = Es gibt hier einen Supermarkt | Es gibt hier ein Supermarkt | Es gibt hier eine Supermarkt | Es gibt hier kein Supermarkt # der Supermarkt: einen
אין פה פארק = Es gibt hier keinen Park | Es gibt hier kein Park | Es gibt hier keine Park | Es gibt hier nicht Park # der Park: keinen

## level-de-present
// --- wohnen: כל הגופים ---
אני גר = ich wohne | ich wohnst | ich wohnt | ich wohnen # wohnen || אני גרה =
אתה גר = du wohnst | du wohnt | du wohne | du wohnen # wohnen
הוא גר = er wohnt | er wohnst | er wohne | er wohnen # wohnen
אנחנו גרים = wir wohnen | wir wohnt | wir wohne | wir wohnst # wohnen || אנחנו גרות =
אתם גרים = ihr wohnt | ihr wohnen | ihr wohnst | ihr wohne # wohnen
הן גרות = sie wohnen | sie wohnt | sie wohnst | sie wohne # wohnen
את (בנימוס) גרה = Sie wohnen | Sie wohnt | Sie wohnst | Sie wohne # wohnen
// --- lernen: כל הגופים ---
אני לומד = ich lerne | ich lernst | ich lernt | ich lernen # lernen || אני לומדת =
את לומדת = du lernst | du lernt | du lerne | du lernen # lernen
הוא לומד = er lernt | er lernst | er lerne | er lernen # lernen
אנחנו לומדים = wir lernen | wir lernt | wir lerne | wir lernst # lernen || אנחנו לומדות =
אתן לומדות = ihr lernt | ihr lernen | ihr lernst | ihr lerne # lernen
הם לומדים = sie lernen | sie lernt | sie lernst | sie lerne # lernen
אתה (בנימוס) לומד = Sie lernen | Sie lernt | Sie lernst | Sie lerne # lernen
// --- machen, kommen, gehen, trinken ---
אני עושה = ich mache | ich machst | ich macht | ich machen # machen
אתה עושה = du machst | du macht | du mache | du machen # machen
הוא עושה = er macht | er machst | er mache | er machen # machen
אנחנו עושים = wir machen | wir macht | wir mache | wir machst # machen || אנחנו עושות =
הם עושים = sie machen | sie macht | sie machst | sie mache # machen
אני בא = ich komme | ich kommst | ich kommt | ich kommen # kommen || אני באה =
את באה = du kommst | du kommt | du komme | du kommen # kommen
היא באה = sie kommt | sie kommst | sie komme | sie kommen # kommen
הם באים = sie kommen | sie kommt | sie kommst | sie komme # kommen
את (בנימוס) באה = Sie kommen | Sie kommt | Sie kommst | Sie komme # kommen
אנחנו הולכים = wir gehen | wir geht | wir gehe | wir gehst # gehen || אנחנו הולכות =
אתם הולכים = ihr geht | ihr gehen | ihr gehst | ihr gehe # gehen
היא הולכת = sie geht | sie gehst | sie gehe | sie gehen # gehen
הן הולכות = sie gehen | sie geht | sie gehst | sie gehe # gehen
אני שותה = ich trinke | ich trinkst | ich trinkt | ich trinken # trinken
היא שותה = sie trinkt | sie trinkst | sie trinke | sie trinken # trinken
הם שותים = sie trinken | sie trinkt | sie trinkst | sie trinke # trinken
אתה (בנימוס) שותה = Sie trinken | Sie trinkt | Sie trinkst | Sie trinke # trinken
// --- arbeiten, warten, kosten: עם -e- ---
אנחנו עובדים = wir arbeiten | wir arbeitet | wir arbeitest | wir arbeite # arbeiten || אנחנו עובדות =
את (בנימוס) עובדת = Sie arbeiten | Sie arbeitet | Sie arbeitest | Sie arbeite # arbeiten
אני מחכה = ich warte | ich wartest | ich wartet | ich warten # warten
הוא מחכה = er wartet | er wart | er wartest | er warten # warten
אתם מחכים = ihr wartet | ihr wartt | ihr warten | ihr wartest # warten
הם מחכים = sie warten | sie wartet | sie wartest | sie wart # warten
הספרים עולים 20 יורו = Die Bücher kosten 20 Euro | Die Bücher kostet 20 Euro | Die Bücher kostest 20 Euro | Die Bücher kost 20 Euro # kosten
// --- heißen, tanzen ---
קוראים לי דני = Ich heiße Dani | Ich heißt Dani | Ich heißen Dani | Ich heißst Dani # heißen || קוראים לי דנה = Ich heiße Dana | Ich heißt Dana | Ich heißen Dana | Ich heißst Dana
קוראים לנו אנה ותום = Wir heißen Anna und Tom | Wir heißt Anna und Tom | Wir heiße Anna und Tom | Wir heißst Anna und Tom # heißen
קוראים לכם אנה ותום = Ihr heißt Anna und Tom | Ihr heißen Anna und Tom | Ihr heißst Anna und Tom | Ihr heiße Anna und Tom # heißen
אני רוקד = ich tanze | ich tanzt | ich tanzst | ich tanzen # tanzen || אני רוקדת =
הוא רוקד = er tanzt | er tanzst | er tanze | er tanzen # tanzen
אתם רוקדים = ihr tanzt | ihr tanzen | ihr tanzst | ihr tanze # tanzen
הן רוקדות = sie tanzen | sie tanzt | sie tanzst | sie tanze # tanzen
// --- hören, schreiben ---
אתה שומע = du hörst | du hört | du höre | du hören # hören
הוא שומע = er hört | er hörst | er höre | er hören # hören
אנחנו שומעים = wir hören | wir hört | wir höre | wir hörst # hören || אנחנו שומעות =
את כותבת = du schreibst | du schreibt | du schreibe | du schreiben # schreiben
היא כותבת = sie schreibt | sie schreibst | sie schreibe | sie schreiben # schreiben
אתם כותבים = ihr schreibt | ihr schreiben | ihr schreibst | ihr schreibe # schreiben
הם כותבים = sie schreiben | sie schreibt | sie schreibst | sie schreibe # schreiben
// --- kochen, schwimmen, kaufen ---
אני מבשל = ich koche | ich kochst | ich kocht | ich kochen # kochen || אני מבשלת =
אנחנו מבשלים = wir kochen | wir kocht | wir koche | wir kochst # kochen || אנחנו מבשלות =
אתם מבשלים = ihr kocht | ihr kochen | ihr kochst | ihr koche # kochen
אני שוחה = ich schwimme | ich schwimmst | ich schwimmt | ich schwimmen # schwimmen
אתה שוחה = du schwimmst | du schwimmt | du schwimme | du schwimmen # schwimmen
הוא שוחה = er schwimmt | er schwimmst | er schwimme | er schwimmen # schwimmen
אני קונה = ich kaufe | ich kaufst | ich kauft | ich kaufen # kaufen
את קונה = du kaufst | du kauft | du kaufe | du kaufen # kaufen
אתם קונים = ihr kauft | ihr kaufen | ihr kaufst | ihr kaufe # kaufen
// --- fragen, sagen, singen ---
אני שואל = ich frage | ich fragst | ich fragt | ich fragen # fragen || אני שואלת =
הוא שואל = er fragt | er fragst | er frage | er fragen # fragen
אני אומר = ich sage | ich sagst | ich sagt | ich sagen # sagen || אני אומרת =
אתה אומר = du sagst | du sagt | du sage | du sagen # sagen
אני שר = ich singe | ich singst | ich singt | ich singen # singen || אני שרה =
את שרה = du singst | du singt | du singe | du singen # singen
הוא שר = er singt | er singst | er singe | er singen # singen
אתם שרים = ihr singt | ihr singen | ihr singst | ihr singe # singen
// --- nicht: בגופים אחרים ---
את לא עובדת = Du arbeitest nicht | Du nicht arbeitest | Du arbeitest kein | Du arbeitst nicht
הוא לא בא = Er kommt nicht | Er nicht kommt | Er kommt kein | Er kommst nicht
אנחנו לא משחקים = Wir spielen nicht | Wir nicht spielen | Wir spielen kein | Wir spielt nicht || אנחנו לא משחקות =
אתם לא לומדים = Ihr lernt nicht | Ihr nicht lernt | Ihr lernt kein | Ihr lernen nicht
הם לא רוקדים = Sie tanzen nicht | Sie nicht tanzen | Sie tanzen kein | Sie tanzt nicht
היא לא שרה = Sie singt nicht | Sie nicht singt | Sie singt kein | Sie singst nicht
אתה (בנימוס) לא מחכה = Sie warten nicht | Sie nicht warten | Sie wartet nicht | Sie wartest nicht

## level-de-haben-questions
// --- haben: כל הגופים במשפט ---
יש לך חתול = Du hast eine Katze | Du habst eine Katze | Du hat eine Katze | Du hast ein Katze
יש לו מכונית = Er hat ein Auto | Er hast ein Auto | Er habt ein Auto | Er hat eine Auto
יש לה שאלה = Sie hat eine Frage | Sie haben eine Frage | Sie hast eine Frage | Sie hat ein Frage
יש לנו חתול = Wir haben eine Katze | Wir habt eine Katze | Wir hat eine Katze | Wir haben ein Katze
יש לכם זמן = Ihr habt Zeit | Ihr haben Zeit | Ihr hast Zeit | Ihr hat Zeit
יש להן בית = Sie haben ein Haus | Sie hat ein Haus | Sie habt ein Haus | Sie haben eine Haus
יש לך (בנימוס) זמן = Sie haben Zeit | Sie hat Zeit | Sie hast Zeit | Sie habt Zeit
יש לי שתי אחיות = Ich habe zwei Schwestern | Ich habe zwei Schwester | Ich hat zwei Schwestern | Ich bin zwei Schwestern
יש לך שני אחים = Du hast zwei Brüder | Du hat zwei Brüder | Du habst zwei Brüder | Du hast zwei Bruder
// --- Hunger, Durst ---
אתה רעב = Du hast Hunger | Du bist Hunger | Du hat Hunger | Du habst Hunger
הוא רעב = Er hat Hunger | Er ist Hunger | Er hast Hunger | Er habt Hunger
היא צמאה = Sie hat Durst | Sie ist Durst | Sie hast Durst | Sie haben Durst
אנחנו רעבים = Wir haben Hunger | Wir sind Hunger | Wir habt Hunger | Wir hat Hunger || אנחנו רעבות =
אתם צמאים = Ihr habt Durst | Ihr seid Durst | Ihr haben Durst | Ihr hast Durst
הם רעבים = Sie haben Hunger | Sie sind Hunger | Sie hat Hunger | Sie habt Hunger
אני צמא = Ich habe Durst | Ich bin Durst | Ich hast Durst | Ich hat Durst || אני צמאה =
// --- kein, keine ---
אין לך זמן = Du hast keine Zeit | Du hast kein Zeit | Du hast nicht Zeit | Du hat keine Zeit
אין לו מכונית = Er hat kein Auto | Er hat keine Auto | Er hat nicht Auto | Er hast kein Auto
אין לה חתול = Sie hat keine Katze | Sie hat kein Katze | Sie hat nicht Katze | Sie haben keine Katze
אין לנו זמן = Wir haben keine Zeit | Wir haben kein Zeit | Wir habt keine Zeit | Wir haben nicht Zeit
אין לכם בית = Ihr habt kein Haus | Ihr habt keine Haus | Ihr haben kein Haus | Ihr habt nicht Haus
אין להם ילדים = Sie haben keine Kinder | Sie haben kein Kinder | Sie hat keine Kinder | Sie haben nicht Kinder
// --- שאלות כן/לא עם haben ---
יש לו זמן? = Hat er Zeit? | Hast er Zeit? | Habt er Zeit? | Er Zeit hat?
יש לה אחות? = Hat sie eine Schwester? | Haben sie eine Schwester? | Hat sie ein Schwester? | Hast sie eine Schwester?
יש לנו זמן? = Haben wir Zeit? | Habt wir Zeit? | Hat wir Zeit? | Wir Zeit haben?
יש לכם ילדים? = Habt ihr Kinder? | Haben ihr Kinder? | Hast ihr Kinder? | Ihr Kinder habt?
יש להן מכונית? = Haben sie ein Auto? | Hat sie ein Auto? | Habt sie ein Auto? | Haben sie eine Auto?
יש לך (בנימוס) שאלה? = Haben Sie eine Frage? | Hat Sie eine Frage? | Hast Sie eine Frage? | Haben Sie ein Frage?
יש לי זמן? = Habe ich Zeit? | Hat ich Zeit? | Hast ich Zeit? | Ich Zeit habe?
אתם רעבים? = Habt ihr Hunger? | Seid ihr Hunger? | Haben ihr Hunger? | Hast ihr Hunger?
הוא צמא? = Hat er Durst? | Ist er Durst? | Hast er Durst? | Er Durst hat?
את (בנימוס) רעבה? = Haben Sie Hunger? | Sind Sie Hunger? | Hat Sie Hunger? | Hast Sie Hunger?
// --- שאלות כן/לא עם פעלים אחרים ---
הוא עייף? = Ist er müde? | Bist er müde? | Sind er müde? | Er müde ist?
אתם עייפים? = Seid ihr müde? | Sind ihr müde? | Seit ihr müde? | Ihr müde seid?
הן בבית? = Sind sie zu Hause? | Ist sie zu Hause? | Seid sie zu Hause? | Sie zu Hause sind?
אתה (בנימוס) מגרמניה? = Sind Sie aus Deutschland? | Ist Sie aus Deutschland? | Bist Sie aus Deutschland? | Seid Sie aus Deutschland?
הוא משחק כדורגל? = Spielt er Fußball? | Spielst er Fußball? | Spielen er Fußball? | Er Fußball spielt?
אתם גרים כאן? = Wohnt ihr hier? | Wohnen ihr hier? | Wohnst ihr hier? | Ihr hier wohnt?
הם באים היום? = Kommen sie heute? | Kommt sie heute? | Kommst sie heute? | Sie heute kommen?
את לומדת גרמנית? = Lernst du Deutsch? | Lernt du Deutsch? | Lerne du Deutsch? | Du Deutsch lernst?
את (בנימוס) עובדת כאן? = Arbeiten Sie hier? | Arbeitet Sie hier? | Arbeitest Sie hier? | Sie hier arbeiten?
היא שותה קפה? = Trinkt sie Kaffee? | Trinkst sie Kaffee? | Trinken sie Kaffee? | Sie Kaffee trinkt?
// --- was, wo, wohin, woher: בגופים אחרים ---
מה יש לו? = Was hat er? | Was er hat? | Was hast er? | Wer hat er?
מה יש לכם? = Was habt ihr? | Was haben ihr? | Was ihr habt? | Was hast ihr?
מה יש להם? = Was haben sie? | Was hat sie? | Was sie haben? | Was habt sie?
איפה היא גרה? = Wo wohnt sie? | Wo sie wohnt? | Wohin wohnt sie? | Wo wohnst sie?
איפה אתם גרים? = Wo wohnt ihr? | Wo wohnen ihr? | Wo ihr wohnt? | Wohin wohnt ihr?
איפה הם גרים? = Wo wohnen sie? | Wo wohnt sie? | Wo sie wohnen? | Woher wohnen sie?
לאן הוא הולך? = Wohin geht er? | Wo geht er? | Wohin gehst er? | Wohin er geht?
לאן אתם הולכים? = Wohin geht ihr? | Wohin gehen ihr? | Woher geht ihr? | Wohin ihr geht?
לאן הן הולכות? = Wohin gehen sie? | Wohin geht sie? | Wo gehen sie? | Wohin sie gehen?
מאיפה אתה בא? = Woher kommst du? | Wohin kommst du? | Woher kommt du? | Woher du kommst?
מאיפה היא באה? = Woher kommt sie? | Woher kommen sie? | Wo kommt sie? | Woher sie kommt?
מאיפה את (בנימוס) באה? = Woher kommen Sie? | Woher kommt Sie? | Woher kommst Sie? | Woher Sie kommen?
// --- wie, wann, warum: בגופים אחרים ---
איך קוראים לו? = Wie heißt er? | Wie heißen er? | Was heißt er? | Wie er heißt?
איך קוראים לכם? = Wie heißt ihr? | Wie heißen ihr? | Wie heißst ihr? | Wie ihr heißt?
איך קוראים להם? = Wie heißen sie? | Wie heißt sie? | Wer heißen sie? | Wie sie heißen?
איך קוראים לך (בנימוס)? = Wie heißen Sie? | Wie heißt Sie? | Wie heißst Sie? | Wie Sie heißen?
בן כמה הוא? = Wie alt ist er? | Wie alt hat er? | Wie alt bist er? | Wie alt er ist?
בת כמה היא? = Wie alt ist sie? | Wie alt hat sie? | Wie alt sind sie? | Wie alt sie ist?
בני כמה אתם? = Wie alt seid ihr? | Wie alt sind ihr? | Wie alt habt ihr? | Wie alt ihr seid?
בני כמה הם? = Wie alt sind sie? | Wie alt ist sie? | Wie alt haben sie? | Wie alt seid sie?
מתי הוא בא? = Wann kommt er? | Wenn kommt er? | Wann kommst er? | Wann er kommt?
מתי אתם באים? = Wann kommt ihr? | Wann kommen ihr? | Wenn kommt ihr? | Wann ihr kommt?
מתי הם באים? = Wann kommen sie? | Wann kommt sie? | Wenn kommen sie? | Wann sie kommen?
למה הוא עייף? = Warum ist er müde? | Warum er ist müde? | Warum bist er müde? | Wann ist er müde?
למה אתם עייפים? = Warum seid ihr müde? | Warum sind ihr müde? | Warum ihr seid müde? | Wann seid ihr müde?
למה היא לומדת גרמנית? = Warum lernt sie Deutsch? | Warum sie lernt Deutsch? | Warum lernst sie Deutsch? | Wann lernt sie Deutsch?
מה היא עושה? = Was macht sie? | Was sie macht? | Was machst sie? | Wer macht sie?
מה אתם עושים? = Was macht ihr? | Was machen ihr? | Was ihr macht? | Was machst ihr?
מה הם עושים? = Was machen sie? | Was macht sie? | Was sie machen? | Wer machen sie?
מה את (בנימוס) שותה? = Was trinken Sie? | Was trinkt Sie? | Was Sie trinken? | Was trinkst Sie?
// --- wer, wie viele, wie viel ---
מי גר כאן? = Wer wohnt hier? | Wer wohnen hier? | Was wohnt hier? | Wer wohnst hier?
מי משחק כדורגל? = Wer spielt Fußball? | Wer spielen Fußball? | Wo spielt Fußball? | Wer spielst Fußball?
כמה ילדים יש להם? = Wie viele Kinder haben sie? | Wie viele Kinder hat sie? | Wie viele Kinder habt sie? | Wie viele Kinder sie haben?
כמה אחים יש לו? = Wie viele Brüder hat er? | Wie viele Brüder hast er? | Wie viele Bruder hat er? | Wie viele Brüder er hat?
כמה הספרים עולים? = Wie viel kosten die Bücher? | Wie viel kostet die Bücher? | Wie viele kostet die Bücher? | Wie viel die Bücher kosten?

## level-de-stem-change
// --- fahren, schlafen: שאר הגופים ---
היא נוסעת = sie fährt | sie fahrt | sie fährst | sie fahren # fahren
את (בנימוס) נוסעת = Sie fahren | Sie fährt | Sie fährst | Sie fähren # fahren
הוא ישן = er schläft | er schlaft | er schläfst | er schlafen # schlafen
אנחנו ישנים = wir schlafen | wir schläfen | wir schläft | wir schlaft # schlafen || אנחנו ישנות =
אתם ישנים = ihr schlaft | ihr schläft | ihr schlafen | ihr schläfst # schlafen
הם ישנים = sie schlafen | sie schläfen | sie schläft | sie schlaft # schlafen
אתה (בנימוס) ישן = Sie schlafen | Sie schläft | Sie schläfst | Sie schläfen # schlafen
// --- laufen, tragen ---
אני רץ = ich laufe | ich läufe | ich läuft | ich läufst # laufen || אני רצה =
היא רצה = sie läuft | sie lauft | sie läufst | sie laufen # laufen
אנחנו רצים = wir laufen | wir läufen | wir läuft | wir lauft # laufen || אנחנו רצות =
אתם רצים = ihr lauft | ihr läuft | ihr laufen | ihr läufst # laufen
הם רצים = sie laufen | sie läufen | sie läuft | sie lauft # laufen
אני לובש = ich trage | ich träge | ich trägt | ich trägst # tragen || אני לובשת =
אתה לובש = du trägst | du tragst | du trägt | du tragen # tragen
היא לובשת = sie trägt | sie tragt | sie trägst | sie tragen # tragen
אנחנו לובשים = wir tragen | wir trägen | wir trägt | wir tragt # tragen || אנחנו לובשות =
הם לובשים = sie tragen | sie trägen | sie trägt | sie tragt # tragen
// --- essen, sprechen ---
היא אוכלת = sie isst | sie esst | sie ist | sie essen # essen
אנחנו אוכלים = wir essen | wir issen | wir isst | wir esst # essen || אנחנו אוכלות =
אתם אוכלים = ihr esst | ihr isst | ihr essen | ihr est # essen
הם אוכלים = sie essen | sie issen | sie isst | sie esst # essen
את (בנימוס) אוכלת = Sie essen | Sie isst | Sie esst | Sie issen # essen
אני מדבר = ich spreche | ich spriche | ich spricht | ich sprichst # sprechen || אני מדברת =
היא מדברת = sie spricht | sie sprecht | sie sprichst | sie sprechen # sprechen
אתם מדברים = ihr sprecht | ihr spricht | ihr sprechen | ihr sprichst # sprechen
הם מדברים = sie sprechen | sie sprichen | sie spricht | sie sprecht # sprechen
אתה (בנימוס) מדבר = Sie sprechen | Sie spricht | Sie sprichst | Sie sprichen # sprechen
// --- helfen, nehmen, geben ---
אני עוזר = ich helfe | ich hilfe | ich hilft | ich hilfst # helfen || אני עוזרת =
היא עוזרת = sie hilft | sie helft | sie hilfst | sie helfen # helfen
אנחנו עוזרים = wir helfen | wir hilfen | wir hilft | wir helft # helfen || אנחנו עוזרות =
אתם עוזרים = ihr helft | ihr hilft | ihr helfen | ihr hilfst # helfen
הם עוזרים = sie helfen | sie hilfen | sie hilft | sie helft # helfen
אני לוקח = ich nehme | ich nimme | ich nimmt | ich nimmst # nehmen || אני לוקחת =
היא לוקחת = sie nimmt | sie nehmt | sie nimmst | sie nehmen # nehmen
אנחנו לוקחים = wir nehmen | wir nimmen | wir nimmt | wir nehmt # nehmen || אנחנו לוקחות =
אתם לוקחים = ihr nehmt | ihr nimmt | ihr nehmen | ihr nimmst # nehmen
הם לוקחים = sie nehmen | sie nimmen | sie nimmt | sie nehmt # nehmen
אני נותן = ich gebe | ich gibe | ich gibt | ich gibst # geben || אני נותנת =
היא נותנת = sie gibt | sie gebt | sie gibst | sie geben # geben
אנחנו נותנים = wir geben | wir giben | wir gibt | wir gebt # geben || אנחנו נותנות =
אתם נותנים = ihr gebt | ihr gibt | ihr geben | ihr gibst # geben
// --- treffen, vergessen ---
אני פוגש = ich treffe | ich triffe | ich trifft | ich triffst # treffen || אני פוגשת =
את פוגשת = du triffst | du treffst | du trifft | du treffen # treffen
אנחנו פוגשים = wir treffen | wir triffen | wir trifft | wir trefft # treffen || אנחנו פוגשות =
אתם פוגשים = ihr trefft | ihr trifft | ihr treffen | ihr triffst # treffen
אני שוכח = ich vergesse | ich vergisse | ich vergisst | ich vergesst # vergessen || אני שוכחת =
אתה שוכח = du vergisst | du vergesst | du vergissst | du vergessen # vergessen
הוא שוכח = er vergisst | er vergesst | er vergisse | er vergessen # vergessen
אנחנו שוכחים = wir vergessen | wir vergissen | wir vergisst | wir vergesst # vergessen || אנחנו שוכחות =
אתם שוכחים = ihr vergesst | ihr vergisst | ihr vergessen | ihr vergissen # vergessen
// --- lesen, sehen ---
אני קורא = ich lese | ich liese | ich liest | ich lest # lesen || אני קוראת =
היא קוראת = sie liest | sie lest | sie liesst | sie lesen # lesen
אנחנו קוראים = wir lesen | wir liesen | wir liest | wir lest # lesen || אנחנו קוראות =
אתם קוראים = ihr lest | ihr liest | ihr lesen | ihr liesst # lesen
הן קוראות = sie lesen | sie liesen | sie liest | sie lest # lesen
אני רואה = ich sehe | ich siehe | ich sieht | ich siehst # sehen
היא רואה = sie sieht | sie seht | sie siehst | sie sehen # sehen
אנחנו רואים = wir sehen | wir siehen | wir sieht | wir seht # sehen || אנחנו רואות =
הם רואים = sie sehen | sie siehen | sie sieht | sie seht # sehen
// --- wissen, werden ---
היא יודעת = sie weiß | sie weißt | sie wisst | sie wissen # wissen
הם יודעים = sie wissen | sie weißen | sie wisst | sie weiß # wissen
אתה (בנימוס) יודע = Sie wissen | Sie weiß | Sie weißt | Sie wisst # wissen
אני מתעייף = Ich werde müde | Ich wirde müde | Ich wird müde | Ich wirst müde # werden || אני מתעייפת =
אנחנו מתעייפים = Wir werden müde | Wir wirden müde | Wir werdet müde | Wir wird müde # werden || אנחנו מתעייפות =
אתם מתעייפים = Ihr werdet müde | Ihr wirdet müde | Ihr werden müde | Ihr wird müde # werden
הם מתעייפים = Sie werden müde | Sie wirden müde | Sie wird müde | Sie werdet müde # werden
// --- שאלות ---
את נוסעת היום? = Fährst du heute? | Fahrst du heute? | Fährt du heute? | Du heute fährst?
הוא ישן? = Schläft er? | Schlaft er? | Schläfst er? | Schlafen er?
את רואה את זה? = Siehst du das? | Sehst du das? | Sieht du das? | Sehen du das?
אתם מדברים עברית? = Sprecht ihr Hebräisch? | Spricht ihr Hebräisch? | Sprechen ihr Hebräisch? | Sprichst ihr Hebräisch?
היא קוראת הרבה? = Liest sie viel? | Lest sie viel? | Lesen sie viel? | Liesst sie viel?
מה היא אוכלת? = Was isst sie? | Was esst sie? | Was essen sie? | Was sie isst?
מה אתם קוראים? = Was lest ihr? | Was liest ihr? | Was lesen ihr? | Was ihr lest?
לאן הוא נוסע? = Wohin fährt er? | Wohin fahrt er? | Wohin fährst er? | Wohin er fährt?
// --- nicht ---
הוא לא ישן = Er schläft nicht | Er schlaft nicht | Er nicht schläft | Er schläft kein
את לא עוזרת = Du hilfst nicht | Du helfst nicht | Du nicht hilfst | Du hilft nicht
היא לא יודעת = Sie weiß nicht | Sie weißt nicht | Sie nicht weiß | Sie wisst nicht
הם לא נוסעים = Sie fahren nicht | Sie fähren nicht | Sie nicht fahren | Sie fahrt nicht

## level-de-word-order
// --- היום, מחר, ביום שני: בגופים אחרים ---
היום אתה משחק כדורגל = Heute spielst du Fußball | Heute du spielst Fußball | Heute spielt du Fußball | Heute du Fußball spielst
היום הוא משחק כדורגל = Heute spielt er Fußball | Heute er spielt Fußball | Heute spielst er Fußball | Heute er Fußball spielt
היום אנחנו משחקים כדורגל = Heute spielen wir Fußball | Heute wir spielen Fußball | Heute spielt wir Fußball | Heute wir Fußball spielen || היום אנחנו משחקות כדורגל =
היום אתם משחקים כדורגל = Heute spielt ihr Fußball | Heute ihr spielt Fußball | Heute spielen ihr Fußball | Heute ihr Fußball spielt
היום הם משחקים כדורגל = Heute spielen sie Fußball | Heute sie spielen Fußball | Heute spielst sie Fußball | Heute sie Fußball spielen
מחר את עובדת = Morgen arbeitest du | Morgen du arbeitest | Morgen arbeitet du | Morgen du arbeiten
מחר היא עובדת = Morgen arbeitet sie | Morgen sie arbeitet | Morgen arbeitest sie | Morgen arbeit sie
מחר אנחנו עובדים = Morgen arbeiten wir | Morgen wir arbeiten | Morgen arbeitet wir | Wir morgen arbeiten || מחר אנחנו עובדות =
מחר אתם עובדים = Morgen arbeitet ihr | Morgen ihr arbeitet | Morgen arbeiten ihr | Ihr morgen arbeitet
מחר אתה (בנימוס) עובד = Morgen arbeiten Sie | Morgen Sie arbeiten | Morgen arbeitet Sie | Morgen arbeitest Sie
ביום שני הוא לומד גרמנית = Am Montag lernt er Deutsch | Am Montag er lernt Deutsch | Am Montag lernst er Deutsch | Am Montag er Deutsch lernt
ביום שני אנחנו לומדים גרמנית = Am Montag lernen wir Deutsch | Am Montag wir lernen Deutsch | Am Montag lernt wir Deutsch | Am Montag wir Deutsch lernen || ביום שני אנחנו לומדות גרמנית =
ביום שני הן לומדות גרמנית = Am Montag lernen sie Deutsch | Am Montag sie lernen Deutsch | Am Montag lernst sie Deutsch | Am Montag sie Deutsch lernen
// --- עכשיו, בערב, בבוקר ---
עכשיו אני ישן = Jetzt schlafe ich | Jetzt ich schlafe | Jetzt schläft ich | Ich jetzt schlafe || עכשיו אני ישנה =
עכשיו את ישנה = Jetzt schläfst du | Jetzt du schläfst | Jetzt schlafst du | Du jetzt schläfst
עכשיו הם ישנים = Jetzt schlafen sie | Jetzt sie schlafen | Jetzt schläfen sie | Sie jetzt schlafen
בערב אני אוכל = Am Abend esse ich | Am Abend ich esse | Am Abend isst ich | Ich am Abend esse || בערב אני אוכלת =
בערב הוא אוכל = Am Abend isst er | Am Abend er isst | Am Abend esst er | Er am Abend isst
בערב אתם אוכלים = Am Abend esst ihr | Am Abend ihr esst | Am Abend isst ihr | Am Abend essen ihr
בבוקר אני שותה קפה = Am Morgen trinke ich Kaffee | Am Morgen ich trinke Kaffee | Am Morgen trinkt ich Kaffee | Am Morgen ich Kaffee trinke
בבוקר אתה שותה תה = Am Morgen trinkst du Tee | Am Morgen du trinkst Tee | Am Morgen trinkt du Tee | Am Morgen trinkst Tee du
בבוקר הם שותים קפה = Am Morgen trinken sie Kaffee | Am Morgen sie trinken Kaffee | Am Morgen trinken Kaffee sie | Am Morgen sie Kaffee trinken
// --- haben, dann, dort, hier, vielleicht ---
היום יש לך זמן = Heute hast du Zeit | Heute du hast Zeit | Heute hat du Zeit | Heute du Zeit hast
היום יש לנו זמן = Heute haben wir Zeit | Heute wir haben Zeit | Heute habt wir Zeit | Heute wir Zeit haben
מחר יש לו זמן = Morgen hat er Zeit | Morgen er hat Zeit | Morgen hast er Zeit | Morgen er Zeit hat
אחר כך אני משחק = Dann spiele ich | Dann ich spiele | Dann spielt ich | Ich dann spiele || אחר כך אני משחקת =
אחר כך הוא ישן = Dann schläft er | Dann er schläft | Dann schlaft er | Er dann schläft
שם גר סבא = Dort wohnt Opa | Dort Opa wohnt | Dort wohnen Opa | Opa dort wohnt
כאן אני גר = Hier wohne ich | Hier ich wohne | Hier wohnt ich | Ich hier wohne || כאן אני גרה =
שם הם גרים = Dort wohnen sie | Dort sie wohnen | Dort wohnst sie | Sie dort wohnen
אולי היא באה = Vielleicht kommt sie | Vielleicht sie kommt | Vielleicht kommst sie | Sie vielleicht kommt
אולי אנחנו באים = Vielleicht kommen wir | Vielleicht wir kommen | Vielleicht kommt wir | Wir vielleicht kommen || אולי אנחנו באות =
אולי אתם באים מחר = Vielleicht kommt ihr morgen | Vielleicht ihr kommt morgen | Vielleicht kommen ihr morgen | Ihr vielleicht kommt morgen
// --- es ist, es gibt ---
בחורף קר = Im Winter ist es kalt | Im Winter es ist kalt | Im Winter ist kalt | Im Winter kalt es ist
היום חם = Heute ist es heiß | Heute es ist heiß | Heute ist heiß | Heute heiß es ist
במינכן יש הרבה פארקים = In München gibt es viele Parks | In München es gibt viele Parks | In München gibt viele Parks | In München viele Parks gibt es
מחר יש מבחן = Morgen gibt es eine Prüfung | Morgen es gibt eine Prüfung | Morgen gibt eine Prüfung | Es morgen gibt eine Prüfung
כאן יש בית ספר = Hier gibt es eine Schule | Hier es gibt eine Schule | Hier gibt eine Schule | Es hier gibt eine Schule
// --- ביום ראשון, בסוף השבוע ---
ביום ראשון אני נוסע = Am Sonntag fahre ich | Am Sonntag ich fahre | Am Sonntag fährt ich | Ich am Sonntag fahre || ביום ראשון אני נוסעת =
ביום ראשון הוא נוסע = Am Sonntag fährt er | Am Sonntag er fährt | Am Sonntag fahrt er | Er am Sonntag fährt
בסוף השבוע אני ישן הרבה = Am Wochenende schlafe ich viel | Am Wochenende ich schlafe viel | Am Wochenende schläft ich viel | Am Wochenende ich viel schlafe || בסוף השבוע אני ישנה הרבה =
בסוף השבוע היא ישנה הרבה = Am Wochenende schläft sie viel | Am Wochenende sie schläft viel | Am Wochenende schlaft sie viel | Am Wochenende sie viel schläft
// --- שאלות בגופים אחרים ---
הוא בא היום? = Kommt er heute? | Er heute kommt? | Heute er kommt? | Kommst er heute?
אתם באים מחר? = Kommt ihr morgen? | Ihr morgen kommt? | Kommen ihr morgen? | Morgen ihr kommt?
הם גרים בברלין? = Wohnen sie in Berlin? | Sie in Berlin wohnen? | Wohnst sie in Berlin? | In Berlin sie wohnen?
יש לכם שאלה? = Habt ihr eine Frage? | Habt eine Frage ihr? | Haben ihr eine Frage? | Hast ihr eine Frage?
את מדברת גרמנית? = Sprichst du Deutsch? | Sprechst du Deutsch? | Sprichst Deutsch du? | Spricht du Deutsch?
הוא עובד היום? = Arbeitet er heute? | Er heute arbeitet? | Arbeitest er heute? | Arbeit er heute?
איפה הוא גר עכשיו? = Wo wohnt er jetzt? | Wo er wohnt jetzt? | Wo wohnst er jetzt? | Wohnt wo er jetzt?
איפה אתם גרים עכשיו? = Wo wohnt ihr jetzt? | Wo ihr wohnt jetzt? | Wo wohnen ihr jetzt? | Wohnt wo ihr jetzt?
מה את עושה היום? = Was machst du heute? | Was du machst heute? | Was du heute machst? | Was macht du heute?
מה הם עושים מחר? = Was machen sie morgen? | Was sie machen morgen? | Was sie morgen machen? | Was machst sie morgen?
מתי האוטובוס בא? = Wann kommt der Bus? | Wann der Bus kommt? | Wann kommt die Bus? | Der Bus wann kommt?
למה הוא לומד עברית? = Warum lernt er Hebräisch? | Warum er lernt Hebräisch? | Warum lernst er Hebräisch? | Warum Hebräisch lernt er?
מתי אתם אוכלים? = Wann esst ihr? | Wann ihr esst? | Wann isst ihr? | Esst wann ihr?
מתי היא אוכלת? = Wann isst sie? | Wann sie isst? | Wann esst sie? | Isst wann sie?
מה את לומדת? = Was lernst du? | Was du lernst? | Was lernt du? | Lernst was du?
// --- nicht בגופים אחרים ---
את לא באה = Du kommst nicht | Du nicht kommst | Du kommst kein | Nicht du kommst
הם לא באים = Sie kommen nicht | Sie nicht kommen | Sie kommen kein | Nicht sie kommen
אני לא עייף = Ich bin nicht müde | Ich bin müde nicht | Ich nicht bin müde | Ich bin kein müde || אני לא עייפה =
אנחנו לא עייפים = Wir sind nicht müde | Wir sind müde nicht | Wir nicht sind müde | Wir sind kein müde || אנחנו לא עייפות =
הוא לא גר כאן = Er wohnt nicht hier | Er nicht wohnt hier | Nicht er wohnt hier | Er wohnt kein hier
אתה לא משחק היום = Du spielst heute nicht | Du nicht spielst heute | Du spielst heute kein | Du heute nicht spielst
היא לא מבינה את זה = Sie versteht das nicht | Sie nicht versteht das | Sie versteht kein das | Sie das nicht versteht
בשבת אני לא עובד = Am Samstag arbeite ich nicht | Am Samstag ich arbeite nicht | Am Samstag ich nicht arbeite | Am Samstag nicht arbeite ich || בשבת אני לא עובדת =
היום הוא לא עובד = Heute arbeitet er nicht | Heute er arbeitet nicht | Heute er nicht arbeitet | Heute arbeitet er kein
מחר אנחנו לא באים = Morgen kommen wir nicht | Morgen wir kommen nicht | Morgen wir nicht kommen | Morgen kommen wir kein || מחר אנחנו לא באות =
// --- und, aber, oder, denn: בגופים אחרים ---
הוא גר כאן ואני גר שם = Er wohnt hier und ich wohne dort | Er wohnt hier und wohne ich dort | Er wohnt hier und ich dort wohne | Er wohnt hier oder ich wohne dort || הוא גר כאן ואני גרה שם =
היא עייפה, אבל היא עובדת = Sie ist müde, aber sie arbeitet | Sie ist müde, aber arbeitet sie | Sie ist müde, aber sie arbeiten | Sie ist müde, oder sie arbeitet
אנחנו שרים והם רוקדים = Wir singen und sie tanzen | Wir singen und tanzen sie | Wir singen und sie tanzt | Wir singen oder sie tanzen || אנחנו שרות והם רוקדים =
אתם שותים קפה או תה? = Trinkt ihr Kaffee oder Tee? | Trinkt ihr Kaffee aber Tee? | Trinkt ihr Kaffee denn Tee? | Trinken ihr Kaffee oder Tee?
היא לא באה, כי היא חולה = Sie kommt nicht, denn sie ist krank | Sie kommt nicht, denn ist sie krank | Sie kommt nicht, denn sie krank ist | Sie kommt nicht, oder sie ist krank
אני לא בא, כי אין לי זמן = Ich komme nicht, denn ich habe keine Zeit | Ich komme nicht, denn habe ich keine Zeit | Ich komme nicht, denn ich keine Zeit habe | Ich komme nicht, oder ich habe keine Zeit || אני לא באה, כי אין לי זמן =
הם נשארים בבית כי הם עייפים = Sie bleiben zu Hause, denn sie sind müde | Sie bleiben zu Hause, denn sind sie müde | Sie bleiben zu Hause, denn sie müde sind | Sie bleiben zu Hause, oder sie sind müde
// --- sondern ---
היא לא מורה, אלא רופאה = Sie ist keine Lehrerin, sondern Ärztin | Sie ist keine Lehrerin, aber Ärztin | Sie ist nicht Lehrerin, aber Ärztin | Sie ist keine Lehrerin, oder Ärztin
זה לא קטן, אלא גדול = Das ist nicht klein, sondern groß | Das ist nicht klein, aber groß | Das ist nicht klein, denn groß | Das nicht ist klein, sondern groß
אנחנו לא באים היום, אלא מחר = Wir kommen nicht heute, sondern morgen | Wir kommen nicht heute, aber morgen | Wir nicht kommen heute, sondern morgen | Wir kommen nicht heute, oder morgen || אנחנו לא באות היום, אלא מחר =
הם לא גרים בברלין, אלא בווינה = Sie wohnen nicht in Berlin, sondern in Wien | Sie wohnen nicht in Berlin, aber in Wien | Sie wohnen nicht in Berlin, oder in Wien | Sie wohnen nicht in Berlin, denn in Wien
## level-de-accusative
// --- den: עם פעלים וגופים אחרים ---
אתה רואה את הכלב? = Siehst du den Hund? | Siehst du der Hund? | Siehst du dem Hund? | Sehst du den Hund?
הוא קונה את השולחן = Er kauft den Tisch | Er kauft der Tisch | Er kauft das Tisch | Er kauft dem Tisch
אנחנו שותים את הקפה = Wir trinken den Kaffee | Wir trinken der Kaffee | Wir trinken die Kaffee | Wir trinken das Kaffee || אנחנו שותות את הקפה =
היא מכירה את האיש = Sie kennt den Mann | Sie kennt der Mann | Sie kennt dem Mann | Sie kennt die Mann
אנחנו לוקחים את האוטובוס = Wir nehmen den Bus | Wir nehmen der Bus | Wir nehmen das Bus | Wir nehmen dem Bus || אנחנו לוקחות את האוטובוס =
הוא קורא את המכתב = Er liest den Brief | Er liest der Brief | Er liest das Brief | Er liest dem Brief
הם מחפשים את הכלב = Sie suchen den Hund | Sie suchen der Hund | Sie suchen dem Hund | Sie suchen das Hund
אני צריך את המחשב = Ich brauche den Computer | Ich brauche der Computer | Ich brauche das Computer | Ich brauche dem Computer || אני צריכה את המחשב =
אתם שותים את המיץ? = Trinkt ihr den Saft? | Trinkt ihr der Saft? | Trinkt ihr das Saft? | Trinkt ihr dem Saft?
היא אוכלת את התפוח = Sie isst den Apfel | Sie isst der Apfel | Sie isst das Apfel | Sie isst dem Apfel
אני מכיר את המורה = Ich kenne den Lehrer | Ich kenne der Lehrer | Ich kenne dem Lehrer | Ich kenne das Lehrer # der Lehrer || אני מכירה את המורה =
אתם רואים את העץ? = Seht ihr den Baum? | Seht ihr der Baum? | Seht ihr dem Baum? | Seht ihr das Baum?
// --- die, das, die (רבים): בלי שינוי ---
הוא רואה את האישה = Er sieht die Frau | Er sieht den Frau | Er sieht der Frau | Er sieht das Frau
אני קונה את הספר = Ich kaufe das Buch | Ich kaufe den Buch | Ich kaufe der Buch | Ich kaufe dem Buch
היא מכירה את הילד = Sie kennt das Kind | Sie kennt den Kind | Sie kennt der Kind | Sie kennt dem Kind
אנחנו רואים את הילדים = Wir sehen die Kinder | Wir sehen den Kinder | Wir sehen der Kinder | Wir sehen die Kindern || אנחנו רואות את הילדים =
הוא מכיר את הרחוב = Er kennt die Straße | Er kennt den Straße | Er kennt der Straße | Er kennt das Straße
אני קונה את הכרטיסים = Ich kaufe die Tickets | Ich kaufe den Tickets | Ich kaufe der Tickets | Ich kaufe das Tickets
את קוראת את העיתון = Du liest die Zeitung | Du liest den Zeitung | Du liest der Zeitung | Du liest das Zeitung
הם לוקחים את המכונית = Sie nehmen das Auto | Sie nehmen den Auto | Sie nehmen der Auto | Sie nehmen dem Auto
אני מחפש את התיק = Ich suche die Tasche | Ich suche den Tasche | Ich suche der Tasche | Ich suche das Tasche || אני מחפשת את התיק =
היא צריכה את הספרים = Sie braucht die Bücher | Sie braucht den Bücher | Sie braucht der Bücher | Sie braucht das Bücher
// --- einen, eine, ein ---
יש לך כלב = Du hast einen Hund | Du hast ein Hund | Du hast eine Hund | Du hast einem Hund
יש לה אח = Sie hat einen Bruder | Sie hat ein Bruder | Sie hat eine Bruder | Sie hat einer Bruder
יש לו אחות = Er hat eine Schwester | Er hat einen Schwester | Er hat ein Schwester | Er hat einer Schwester
יש להם בית = Sie haben ein Haus | Sie haben einen Haus | Sie haben eine Haus | Sie haben einem Haus
את צריכה עט = Du brauchst einen Stift | Du brauchst ein Stift | Du brauchst eine Stift | Du brauchst einem Stift
הוא קונה מעיל = Er kauft einen Mantel | Er kauft ein Mantel | Er kauft eine Mantel | Er kauft einem Mantel
היא קונה מחברת = Sie kauft ein Heft | Sie kauft einen Heft | Sie kauft eine Heft | Sie kauft einem Heft
אני אוכל עוגה = Ich esse einen Kuchen | Ich esse ein Kuchen | Ich esse eine Kuchen | Ich esse einem Kuchen || אני אוכלת עוגה =
אתם צריכים רופא = Ihr braucht einen Arzt | Ihr braucht ein Arzt | Ihr braucht eine Arzt | Ihr braucht einem Arzt
אני קונה תיק = Ich kaufe eine Tasche | Ich kaufe einen Tasche | Ich kaufe ein Tasche | Ich kaufe einer Tasche
הוא קורא ספר = Er liest ein Buch | Er liest einen Buch | Er liest eine Buch | Er liest einem Buch
אנחנו רואים סרט = Wir sehen einen Film | Wir sehen ein Film | Wir sehen eine Film | Wir sehen einem Film || אנחנו רואות סרט =
הם קונים שולחן = Sie kaufen einen Tisch | Sie kaufen ein Tisch | Sie kaufen eine Tisch | Sie kaufen einem Tisch
// --- möchten ---
הוא רוצה קפה = Er möchte einen Kaffee | Er möchte ein Kaffee | Er möchte eine Kaffee | Er möchtet einen Kaffee # möchten
אנחנו רוצים מיץ = Wir möchten einen Saft | Wir möchten ein Saft | Wir möchten eine Saft | Wir möchte einen Saft # möchten || אנחנו רוצות מיץ =
את רוצה תפוח? = Möchtest du einen Apfel? | Möchtest du ein Apfel? | Möchtest du eine Apfel? | Möchtest du einem Apfel? # möchten
אני רוצה עוגה = Ich möchte einen Kuchen | Ich möchte ein Kuchen | Ich möchte eine Kuchen | Ich möchte einem Kuchen # möchten
// --- keinen, keine, kein ---
אין לך כלב = Du hast keinen Hund | Du hast kein Hund | Du hast keine Hund | Du hast nicht Hund
אין לה אח = Sie hat keinen Bruder | Sie hat kein Bruder | Sie hat keine Bruder | Sie hat nicht Bruder
אין לי מכונית = Ich habe kein Auto | Ich habe keinen Auto | Ich habe keine Auto | Ich habe nicht Auto
אין לו תיק = Er hat keine Tasche | Er hat keinen Tasche | Er hat kein Tasche | Er hat nicht Tasche
אין לנו מחשב = Wir haben keinen Computer | Wir haben kein Computer | Wir haben keine Computer | Wir haben keinem Computer
אני לא צריך עט = Ich brauche keinen Stift | Ich brauche kein Stift | Ich brauche keine Stift | Ich brauche keinem Stift || אני לא צריכה עט =
הוא לא אוכל עוגה = Er isst keinen Kuchen | Er isst kein Kuchen | Er isst keine Kuchen | Er isst nicht Kuchen
יש כאן פארק? = Gibt es hier einen Park? | Gibt es hier ein Park? | Gibt es hier eine Park? | Gibt es hier einem Park?
אין כאן סופרמרקט = Hier gibt es keinen Supermarkt | Hier gibt es kein Supermarkt | Hier gibt es keine Supermarkt | Hier es gibt keinen Supermarkt
// --- mich, dich ---
הוא רואה אותי = Er sieht mich | Er sieht mir | Er sieht ich | Er seht mich
היא מכירה אותי = Sie kennt mich | Sie kennt mir | Sie kennt ich | Sie kennt mein
הם מחפשים אותי = Sie suchen mich | Sie suchen mir | Sie suchen ich | Sie mich suchen
אני רואה אותך = Ich sehe dich | Ich sehe dir | Ich sehe du | Ich sehe dein
אנחנו מכירים אותך = Wir kennen dich | Wir kennen dir | Wir kennen du | Wir dich kennen || אנחנו מכירות אותך =
היא מחפשת אותך = Sie sucht dich | Sie sucht dir | Sie sucht du | Sie sucht dein
// --- ihn, sie ---
היא אוהבת אותו = Sie liebt ihn | Sie liebt ihm | Sie liebt er | Sie liebt sein
אתה מכיר אותו? = Kennst du ihn? | Kennst du ihm? | Kennst du er? | Kennt du ihn?
אנחנו מחפשים אותו (את האיש) = Wir suchen ihn | Wir suchen ihm | Wir suchen er | Wir suchen es || אנחנו מחפשות אותו (את האיש) =
אני מכיר אותה = Ich kenne sie | Ich kenne ihr | Ich kenne ihn | Ich kenne ihm || אני מכירה אותה =
הוא אוהב אותה = Er liebt sie | Er liebt ihr | Er liebt ihn | Er liebt ihnen
את רואה אותה? (את האישה) = Siehst du sie? | Siehst du ihr? | Siehst du ihn? | Sehst du sie?
// --- uns, euch, sie, Sie ---
הוא מכיר אותנו = Er kennt uns | Er kennt wir | Er kennt unser | Er kennt euch
אתם רואים אותנו? = Seht ihr uns? | Seht ihr wir? | Seht ihr unser? | Sieht ihr uns?
אני מכיר אתכם = Ich kenne euch | Ich kenne ihr | Ich kenne euer | Ich kenne uns || אני מכירה אתכם =
הוא מחפש אתכם = Er sucht euch | Er sucht ihr | Er sucht euer | Er euch sucht
אני רואה אותם = Ich sehe sie | Ich sehe ihnen | Ich sehe ihn | Ich sehe euch
אנחנו מכירים אותם = Wir kennen sie | Wir kennen ihnen | Wir kennen ihn | Wir kennen ihr || אנחנו מכירות אותם =
היא מחפשת אותן = Sie sucht sie | Sie sucht ihnen | Sie sucht ihn | Sie sucht ihm
אני מכיר אותך (בנימוס) = Ich kenne Sie | Ich kenne Ihnen | Ich kenne dich | Ich kenne Ihr || אני מכירה אותך (בנימוס) =
אנחנו מחפשים אותך (בנימוס) = Wir suchen Sie | Wir suchen Ihnen | Wir suchen dich | Wir suchen euch || אנחנו מחפשות אותך (בנימוס) =
אני לא שומע אותך = Ich höre dich nicht | Ich höre dir nicht | Ich nicht höre dich | Ich höre du nicht || אני לא שומעת אותך =
הוא לא רואה אותנו = Er sieht uns nicht | Er sieht wir nicht | Er nicht sieht uns | Er seht uns nicht
// --- אותו, אותה: לפי המין בגרמנית ---
העט? אני צריך אותו = Der Stift? Ich brauche ihn | Der Stift? Ich brauche es | Der Stift? Ich brauche ihm | Der Stift? Ich brauche er || העט? אני צריכה אותו =
המחברת? אני קונה אותה = Das Heft? Ich kaufe es | Das Heft? Ich kaufe sie | Das Heft? Ich kaufe ihn | Das Heft? Ich kaufe ihm
העיתון? הוא קורא אותו = Die Zeitung? Er liest sie | Die Zeitung? Er liest ihn | Die Zeitung? Er liest es | Die Zeitung? Er liest ihr
המעיל? היא לוקחת אותו = Der Mantel? Sie nimmt ihn | Der Mantel? Sie nimmt es | Der Mantel? Sie nimmt sie | Der Mantel? Sie nimmt ihm
הספרים? אנחנו קונים אותם = Die Bücher? Wir kaufen sie | Die Bücher? Wir kaufen ihn | Die Bücher? Wir kaufen es | Die Bücher? Wir kaufen ihnen || הספרים? אנחנו קונות אותם =
// --- wen? ---
את מי היא מחפשת? = Wen sucht sie? | Wem sucht sie? | Wen sie sucht? | Wen suchst sie?
את מי אתם מכירים? = Wen kennt ihr? | Wer kennt ihr? | Wem kennt ihr? | Wen ihr kennt?

## level-de-possessives
// --- mein: זכר, נקבה, סתמי, רבים ---
זה האח שלי = Das ist mein Bruder | Das ist meine Bruder | Das ist meinen Bruder | Das ist dein Bruder
זאת האחות שלי = Das ist meine Schwester | Das ist mein Schwester | Das ist meinen Schwester | Das ist deine Schwester
זה הספר שלי = Das ist mein Buch | Das ist meine Buch | Das ist meinen Buch | Das ist dein Buch
אלה החברים שלי = Das sind meine Freunde | Das sind mein Freunde | Das sind meinen Freunde | Das ist meine Freunde
// --- dein ---
זה הכלב שלך = Das ist dein Hund | Das ist deine Hund | Das ist deinen Hund | Das ist mein Hund
זאת אמא שלך? = Ist das deine Mutter? | Ist das dein Mutter? | Ist das deinen Mutter? | Ist das meine Mutter?
זה הבית שלך? = Ist das dein Haus? | Ist das deine Haus? | Ist das deinen Haus? | Ist das mein Haus?
אלה ההורים שלך? = Sind das deine Eltern? | Sind das dein Eltern? | Ist das deine Eltern? | Sind das deinen Eltern?
// --- sein (שלו) ---
זה הכלב שלו = Das ist sein Hund | Das ist ihr Hund | Das ist seine Hund | Das ist seinen Hund
זאת האחות שלו = Das ist seine Schwester | Das ist sein Schwester | Das ist ihre Schwester | Das ist seinen Schwester
זה הבית שלו = Das ist sein Haus | Das ist ihr Haus | Das ist seine Haus | Das ist seinen Haus
אלה ההורים שלו = Das sind seine Eltern | Das sind sein Eltern | Das sind ihre Eltern | Das sind seinen Eltern
// --- ihr (שלה) ---
זה האח שלה = Das ist ihr Bruder | Das ist sein Bruder | Das ist ihre Bruder | Das ist ihren Bruder
זאת אמא שלה = Das ist ihre Mutter | Das ist ihr Mutter | Das ist seine Mutter | Das ist ihren Mutter
זה הספר שלה = Das ist ihr Buch | Das ist ihre Buch | Das ist sein Buch | Das ist ihren Buch
אלה הילדים שלה = Das sind ihre Kinder | Das sind ihr Kinder | Das sind seine Kinder | Das sind ihren Kinder
// --- unser ---
זה הכלב שלנו = Das ist unser Hund | Das ist unsere Hund | Das ist unseren Hund | Das ist euer Hund
זאת המורה שלנו = Das ist unsere Lehrerin | Das ist unser Lehrerin | Das ist unseren Lehrerin | Das ist eure Lehrerin
זה האוטו שלנו = Das ist unser Auto | Das ist unsere Auto | Das ist unseren Auto | Das ist euer Auto
אלה הילדים שלנו = Das sind unsere Kinder | Das sind unser Kinder | Das sind eure Kinder | Das sind unseren Kinder
// --- euer ---
זה הכלב שלכם? = Ist das euer Hund? | Ist das eure Hund? | Ist das euren Hund? | Ist das unser Hund?
זאת אמא שלכם? = Ist das eure Mutter? | Ist das euer Mutter? | Ist das euren Mutter? | Ist das unsere Mutter?
זה האוטו שלכם? = Ist das euer Auto? | Ist das eure Auto? | Ist das euren Auto? | Ist das unser Auto?
אלה הספרים שלכם? = Sind das eure Bücher? | Sind das euer Bücher? | Sind das unsere Bücher? | Sind das euren Bücher?
// --- ihr (שלהם) ---
זה אבא שלהם = Das ist ihr Vater | Das ist sein Vater | Das ist ihre Vater | Das ist euer Vater
זאת הבת שלהם = Das ist ihre Tochter | Das ist ihr Tochter | Das ist seine Tochter | Das ist eure Tochter
זה הבית שלהם = Das ist ihr Haus | Das ist ihre Haus | Das ist sein Haus | Das ist euer Haus
אלה הילדים שלהם = Das sind ihre Kinder | Das sind ihr Kinder | Das sind seine Kinder | Das sind eure Kinder
// --- Ihr (בנימוס) ---
זה הכלב שלך (בנימוס)? = Ist das Ihr Hund? | Ist das Ihre Hund? | Ist das dein Hund? | Ist das Ihren Hund?
זאת הבת שלך (בנימוס)? = Ist das Ihre Tochter? | Ist das Ihr Tochter? | Ist das deine Tochter? | Ist das Ihren Tochter?
זה האוטו שלך (בנימוס)? = Ist das Ihr Auto? | Ist das Ihre Auto? | Ist das dein Auto? | Ist das Ihren Auto?
אלה הילדים שלך (בנימוס)? = Sind das Ihre Kinder? | Sind das Ihr Kinder? | Sind das deine Kinder? | Sind das Ihren Kinder?
// --- בתחילת המשפט (נושא) ---
האח שלך בא? = Kommt dein Bruder? | Kommt deinen Bruder? | Kommt deine Bruder? | Kommst dein Bruder?
החברה שלי באה = Meine Freundin kommt | Mein Freundin kommt | Meinen Freundin kommt | Meine Freundin kommst
הכלב שלו ישן = Sein Hund schläft | Seinen Hund schläft | Ihr Hund schläft | Seine Hund schläft
הבית שלנו גדול = Unser Haus ist groß | Unsere Haus ist groß | Unseren Haus ist groß | Euer Haus ist groß
המורה שלכם נחמד = Euer Lehrer ist nett | Eure Lehrer ist nett | Euren Lehrer ist nett | Unser Lehrer ist nett
ההורים שלהם עובדים = Ihre Eltern arbeiten | Ihr Eltern arbeiten | Seine Eltern arbeiten | Ihre Eltern arbeitet
הבת שלה לומדת = Ihre Tochter lernt | Ihr Tochter lernt | Seine Tochter lernt | Ihren Tochter lernt
// --- Akkusativ: meinen, meine, mein ---
אתה רואה את האח שלי? = Siehst du meinen Bruder? | Siehst du mein Bruder? | Siehst du meine Bruder? | Siehst du meinem Bruder?
אני מחפש את התיק שלי = Ich suche meine Tasche | Ich suche meinen Tasche | Ich suche mein Tasche | Ich suche meiner Tasche || אני מחפשת את התיק שלי =
אני מחפש את הספר שלי = Ich suche mein Buch | Ich suche meinen Buch | Ich suche meine Buch | Ich suche meinem Buch || אני מחפשת את הספר שלי =
אני אוהב את ההורים שלי = Ich liebe meine Eltern | Ich liebe meinen Eltern | Ich liebe mein Eltern | Ich liebe meiner Eltern || אני אוהבת את ההורים שלי =
// --- deinen, deine, dein ---
אני מכיר את האח שלך = Ich kenne deinen Bruder | Ich kenne dein Bruder | Ich kenne deine Bruder | Ich kenne deinem Bruder || אני מכירה את האח שלך =
אני מכיר את האחות שלך = Ich kenne deine Schwester | Ich kenne deinen Schwester | Ich kenne dein Schwester | Ich kenne deiner Schwester || אני מכירה את האחות שלך =
אני רואה את הבית שלך = Ich sehe dein Haus | Ich sehe deinen Haus | Ich sehe deine Haus | Ich sehe deinem Haus
אני מכיר את ההורים שלך = Ich kenne deine Eltern | Ich kenne deinen Eltern | Ich kenne dein Eltern | Ich kenne deiner Eltern || אני מכירה את ההורים שלך =
// --- seinen, seine, sein ---
הוא אוהב את האח שלו = Er liebt seinen Bruder | Er liebt sein Bruder | Er liebt ihren Bruder | Er liebt seinem Bruder
הוא מבקר את אמא שלו = Er besucht seine Mutter | Er besucht seinen Mutter | Er besucht ihre Mutter | Er besucht sein Mutter
הוא מוכר את האוטו שלו = Er verkauft sein Auto | Er verkauft seinen Auto | Er verkauft ihr Auto | Er verkauft seine Auto
הוא מחפש את הילדים שלו = Er sucht seine Kinder | Er sucht sein Kinder | Er sucht ihre Kinder | Er sucht seinen Kinder
// --- ihren, ihre, ihr (שלה) ---
היא אוהבת את אבא שלה = Sie liebt ihren Vater | Sie liebt ihr Vater | Sie liebt seinen Vater | Sie liebt ihre Vater
היא מחפשת את התיק שלה = Sie sucht ihre Tasche | Sie sucht ihren Tasche | Sie sucht seine Tasche | Sie sucht ihr Tasche
היא קוראת את הספר שלה = Sie liest ihr Buch | Sie liest ihren Buch | Sie liest sein Buch | Sie liest ihre Buch
היא מבקרת את ההורים שלה = Sie besucht ihre Eltern | Sie besucht ihr Eltern | Sie besucht seine Eltern | Sie besucht ihren Eltern
// --- unseren, unsere, unser ---
אנחנו מחפשים את הכלב שלנו = Wir suchen unseren Hund | Wir suchen unser Hund | Wir suchen unsere Hund | Wir suchen euren Hund || אנחנו מחפשות את הכלב שלנו =
אנחנו אוהבים את העיר שלנו = Wir lieben unsere Stadt | Wir lieben unseren Stadt | Wir lieben unser Stadt | Wir lieben eure Stadt || אנחנו אוהבות את העיר שלנו =
אנחנו אוהבים את הבית שלנו = Wir lieben unser Haus | Wir lieben unseren Haus | Wir lieben unsere Haus | Wir lieben euer Haus || אנחנו אוהבות את הבית שלנו =
אנחנו מבקרים את החברים שלנו = Wir besuchen unsere Freunde | Wir besuchen unser Freunde | Wir besuchen unseren Freunde | Wir besuchen eure Freunde || אנחנו מבקרות את החברים שלנו =
// --- euren, eure, euer ---
אתם מחפשים את הכלב שלכם? = Sucht ihr euren Hund? | Sucht ihr euer Hund? | Sucht ihr eure Hund? | Sucht ihr unseren Hund?
אתם אוהבים את העיר שלכם? = Liebt ihr eure Stadt? | Liebt ihr euren Stadt? | Liebt ihr euer Stadt? | Liebt ihr unsere Stadt?
אתם מבקרים את ההורים שלכם? = Besucht ihr eure Eltern? | Besucht ihr euer Eltern? | Besucht ihr euren Eltern? | Besucht ihr unsere Eltern?
// --- ihren, ihre, ihr (שלהם) ---
הם מחפשים את הכלב שלהם = Sie suchen ihren Hund | Sie suchen ihr Hund | Sie suchen seinen Hund | Sie suchen ihre Hund
הם מבקרים את סבתא שלהם = Sie besuchen ihre Oma | Sie besuchen ihren Oma | Sie besuchen seine Oma | Sie besuchen ihr Oma
הם מוכרים את הבית שלהם = Sie verkaufen ihr Haus | Sie verkaufen ihren Haus | Sie verkaufen sein Haus | Sie verkaufen ihre Haus
הם אוהבים את הילדים שלהם = Sie lieben ihre Kinder | Sie lieben ihr Kinder | Sie lieben seine Kinder | Sie lieben ihren Kinder
// --- Ihren, Ihre, Ihr (בנימוס) ---
אני מכיר את הבן שלך (בנימוס) = Ich kenne Ihren Sohn | Ich kenne Ihr Sohn | Ich kenne deinen Sohn | Ich kenne Ihre Sohn || אני מכירה את הבן שלך (בנימוס) =
אני רואה את התיק שלך (בנימוס) = Ich sehe Ihre Tasche | Ich sehe Ihren Tasche | Ich sehe deine Tasche | Ich sehe Ihr Tasche
אני צריך את הכרטיס שלך (בנימוס) = Ich brauche Ihr Ticket | Ich brauche Ihren Ticket | Ich brauche dein Ticket | Ich brauche Ihre Ticket || אני צריכה את הכרטיס שלך (בנימוס) =

## level-de-modals
// --- können, müssen, wollen: שאר הגופים ---
היא יכולה = sie kann | sie kannt | sie kannst | sie könnt # können
את (בנימוס) יכולה = Sie können | Sie kann | Sie könnt | Sie kannen # können
היא צריכה = sie muss | sie musst | sie müsst | sie müssen # müssen
הם צריכים = sie müssen | sie muss | sie müsst | sie mussen # müssen
אתה (בנימוס) צריך = Sie müssen | Sie muss | Sie musst | Sie müsst # müssen
הוא רוצה = er will | er willt | er wollt | er willst # wollen
הם רוצים = sie wollen | sie will | sie wollt | sie willen # wollen
את (בנימוס) רוצה = Sie wollen | Sie will | Sie willst | Sie wollt # wollen
// --- dürfen, sollen: שאר הגופים ---
מותר לה = sie darf | sie darft | sie dürft | sie darfst # dürfen
מותר לנו = wir dürfen | wir darfen | wir dürft | wir darf # dürfen
מותר לכם = ihr dürft | ihr darft | ihr dürfen | ihr darfst # dürfen
מותר להם = sie dürfen | sie darf | sie darfen | sie dürft # dürfen
מותר לך (בנימוס) = Sie dürfen | Sie darf | Sie darfst | Sie dürft # dürfen
היא אמורה = sie soll | sie sollt | sie sollst | sie sollen # sollen
אנחנו אמורים = wir sollen | wir sollt | wir soll | wir sollst # sollen || אנחנו אמורות =
אתם אמורים = ihr sollt | ihr sollen | ihr sollst | ihr soll # sollen
הם אמורים = sie sollen | sie soll | sie sollt | sie sollst # sollen
את (בנימוס) אמורה = Sie sollen | Sie soll | Sie sollst | Sie sollt # sollen
// --- mögen: כל הגופים ---
אתה אוהב פיצה = Du magst Pizza | Du mögst Pizza | Du mag Pizza | Du magt Pizza # mögen
הוא אוהב חתולים = Er mag Katzen | Er magt Katzen | Er mögt Katzen | Er magst Katzen # mögen
אנחנו אוהבים פיצה = Wir mögen Pizza | Wir magen Pizza | Wir mögt Pizza | Wir mag Pizza # mögen || אנחנו אוהבות פיצה =
אתם אוהבים שוקולד = Ihr mögt Schokolade | Ihr magt Schokolade | Ihr mögen Schokolade | Ihr mag Schokolade # mögen
הם אוהבים כלבים = Sie mögen Hunde | Sie magen Hunde | Sie mag Hunde | Sie mögt Hunde # mögen
אתה (בנימוס) אוהב קפה? = Mögen Sie Kaffee? | Mag Sie Kaffee? | Magst Sie Kaffee? | Mögt Sie Kaffee? # mögen
// --- möchten: כל הגופים ---
הוא רוצה תה = Er möchte einen Tee | Er möchtet einen Tee | Er möchtest einen Tee | Er möchten einen Tee # möchten
אנחנו רוצים פיצה = Wir möchten Pizza | Wir möchte Pizza | Wir möchtet Pizza | Wir möchtest Pizza # möchten || אנחנו רוצות פיצה =
מה אתם רוצים? = Was möchtet ihr? | Was möchten ihr? | Was möchtest ihr? | Was ihr möchtet? # möchten
מה הם רוצים? = Was möchten sie? | Was möchtet sie? | Was möchtest sie? | Was sie möchten? # möchten
מה את (בנימוס) רוצה? = Was möchten Sie? | Was möchtet Sie? | Was möchtest Sie? | Was Sie möchten? # möchten
// --- können + פועל בסוף ---
אתה יכול לשחות = Du kannst schwimmen | Du kannst schwimmst | Du schwimmen kannst | Du kann schwimmen
הוא יכול לבוא היום = Er kann heute kommen | Er kann kommen heute | Er kann heute kommt | Er kannst heute kommen
אנחנו יכולים לעזור = Wir können helfen | Wir können helft | Wir könnt helfen | Wir helfen können || אנחנו יכולות לעזור =
אתם יכולים לבוא מחר? = Könnt ihr morgen kommen? | Können ihr morgen kommen? | Könnt ihr kommen morgen? | Könnt ihr morgen kommt?
הם יכולים לשחות = Sie können schwimmen | Sie kann schwimmen | Sie können schwimmt | Sie könnt schwimmen
את (בנימוס) יכולה לעזור? = Können Sie helfen? | Kann Sie helfen? | Kannst Sie helfen? | Können Sie helft?
// --- müssen + פועל בסוף ---
את צריכה ללמוד = Du musst lernen | Du musst lernst | Du muss lernen | Du lernen musst # müssen
הוא צריך ללכת עכשיו = Er muss jetzt gehen | Er muss gehen jetzt | Er muss jetzt geht | Er musst jetzt gehen # müssen
אתם צריכים לעבוד מחר = Ihr müsst morgen arbeiten | Ihr müsst arbeiten morgen | Ihr musst morgen arbeiten | Ihr müssen morgen arbeiten # müssen
הם צריכים לחכות = Sie müssen warten | Sie muss warten | Sie müssen wartet | Sie müsst warten # müssen
אתה (בנימוס) צריך לחכות כאן = Sie müssen hier warten | Sie muss hier warten | Sie müssen warten hier | Sie müsst hier warten # müssen
// --- wollen + פועל בסוף ---
אני רוצה לשחק = Ich will spielen | Ich will spiele | Ich spielen will | Ich willst spielen # wollen
היא רוצה לקנות ספר = Sie will ein Buch kaufen | Sie will kaufen ein Buch | Sie will ein Buch kauft | Sie willst ein Buch kaufen # wollen
אנחנו רוצים לנסוע מחר = Wir wollen morgen fahren | Wir wollen fahren morgen | Wir wollt morgen fahren | Wir will morgen fahren # wollen || אנחנו רוצות לנסוע מחר =
אתה רוצה לבוא? = Willst du kommen? | Willst du kommst? | Will du kommen? | Wollst du kommen? # wollen
הם לא רוצים לאכול = Sie wollen nicht essen | Sie wollen essen nicht | Sie will nicht essen | Sie nicht wollen essen # wollen
מה היא רוצה לאכול? = Was will sie essen? | Was will sie isst? | Was sie will essen? | Was willst sie essen? # wollen
מה אתם רוצים לעשות? = Was wollt ihr machen? | Was wollt ihr macht? | Was ihr wollt machen? | Was wollen ihr machen? # wollen
// --- dürfen + פועל בסוף ---
מותר לך לשחק כאן = Du darfst hier spielen | Du darfst spielen hier | Du darf hier spielen | Du darfst hier spielst
אסור לו לעשן = Er darf nicht rauchen | Er darf rauchen nicht | Er darfst nicht rauchen | Er nicht darf rauchen
אסור לנו לעשן כאן = Wir dürfen hier nicht rauchen | Wir darfen hier nicht rauchen | Wir dürfen hier nicht raucht | Wir dürft hier nicht rauchen
מותר לכם לבוא = Ihr dürft kommen | Ihr darft kommen | Ihr dürfen kommen | Ihr dürft kommt
מותר להם לשאול = Sie dürfen fragen | Sie darf fragen | Sie darfen fragen | Sie dürfen fragt
אסור לך (בנימוס) לעשן כאן = Sie dürfen hier nicht rauchen | Sie darf hier nicht rauchen | Sie dürft hier nicht rauchen | Sie dürfen hier rauchen nicht
מותר לה ללכת? = Darf sie gehen? | Darfst sie gehen? | Dürft sie gehen? | Darf sie geht?
// --- sollen + פועל בסוף ---
אני אמור לעבוד היום = Ich soll heute arbeiten | Ich soll arbeiten heute | Ich sollst heute arbeiten | Ich soll heute arbeite || אני אמורה לעבוד היום =
אתה אמור לחכות = Du sollst warten | Du soll warten | Du sollst wartest | Du sollt warten
היא אמורה לבוא מחר = Sie soll morgen kommen | Sie soll kommen morgen | Sie sollt morgen kommen | Sie soll morgen kommt
אתם אמורים ללמוד = Ihr sollt lernen | Ihr sollen lernen | Ihr sollst lernen | Ihr sollt lernt
הם אמורים לעזור = Sie sollen helfen | Sie soll helfen | Sie sollt helfen | Sie sollen hilft
מה אני אמור לעשות? = Was soll ich machen? | Was soll ich mache? | Was ich soll machen? | Was sollst ich machen? || מה אני אמורה לעשות? =
// --- "יודע ל..." = können ---
אתה יודע לשחות? = Kannst du schwimmen? | Weißt du schwimmen? | Kann du schwimmen? | Kannst du schwimmst?
היא יודעת לנהוג = Sie kann Auto fahren | Sie weiß Auto fahren | Sie kann Auto fährt | Sie kann fahren Auto
הם יודעים גרמנית = Sie können Deutsch | Sie wissen Deutsch | Sie kann Deutsch | Sie könnt Deutsch
אנחנו לא יודעים לשחות = Wir können nicht schwimmen | Wir wissen nicht schwimmen | Wir können schwimmen nicht | Wir könnt nicht schwimmen || אנחנו לא יודעות לשחות =
// --- הפועל המודאלי שני, הפועל השני בסוף ---
היום אתה צריך לעבוד = Heute musst du arbeiten | Heute du musst arbeiten | Heute musst du arbeitest | Heute muss du arbeiten
מחר הוא רוצה לשחק כדורגל = Morgen will er Fußball spielen | Morgen er will Fußball spielen | Morgen will er spielen Fußball | Morgen willst er Fußball spielen
היום אנחנו לא יכולים לבוא = Heute können wir nicht kommen | Heute wir können nicht kommen | Heute können wir kommen nicht | Heute könnt wir nicht kommen || היום אנחנו לא יכולות לבוא =
עכשיו אתם צריכים לישון = Jetzt müsst ihr schlafen | Jetzt ihr müsst schlafen | Jetzt müsst ihr schlaft | Jetzt müssen ihr schlafen
מתי הוא צריך ללכת? = Wann muss er gehen? | Wann muss er geht? | Wann er muss gehen? | Wann musst er gehen?
מתי אתם רוצים לאכול? = Wann wollt ihr essen? | Wann wollt ihr esst? | Wann ihr wollt essen? | Wann wollen ihr essen?

## level-de-separable
// --- aufstehen: שאר הגופים ---
היא קמה = sie steht auf | sie aufsteht | sie stehst auf | sie stehen auf # aufstehen
אתם קמים = ihr steht auf | ihr aufsteht | ihr stehen auf | ihr stehst auf # aufstehen
הם קמים = sie stehen auf | sie aufstehen | sie steht auf | sie stehen an # aufstehen
אתה (בנימוס) קם = Sie stehen auf | Sie aufstehen | Sie steht auf | Sie stehst auf # aufstehen
// --- anrufen: כל הגופים ---
אתה מתקשר = du rufst an | du anrufst | du ruft an | du rufst auf # anrufen
הוא מתקשר = er ruft an | er anruft | er rufst an | er ruft auf # anrufen
אנחנו מתקשרים = wir rufen an | wir anrufen | wir ruft an | wir rufen auf # anrufen || אנחנו מתקשרות =
אתם מתקשרים = ihr ruft an | ihr anruft | ihr rufen an | ihr rufst an # anrufen
הן מתקשרות = sie rufen an | sie anrufen | sie ruft an | sie rufen auf # anrufen
את (בנימוס) מתקשרת = Sie rufen an | Sie anrufen | Sie ruft an | Sie rufst an # anrufen
// --- einkaufen: כל הגופים ---
אני עושה קניות = ich kaufe ein | ich einkaufe | ich kaufst ein | ich kaufe an # einkaufen
אתה עושה קניות = du kaufst ein | du einkaufst | du kauft ein | du kaufst an # einkaufen
היא עושה קניות = sie kauft ein | sie einkauft | sie kaufst ein | sie kaufen ein # einkaufen
אנחנו עושים קניות = wir kaufen ein | wir einkaufen | wir kauft ein | wir kaufen an # einkaufen || אנחנו עושות קניות =
אתם עושים קניות = ihr kauft ein | ihr einkauft | ihr kaufen ein | ihr kaufst ein # einkaufen
// --- fernsehen: כל הגופים ---
אני רואה טלוויזיה = ich sehe fern | ich fernsehe | ich siehe fern | ich sieht fern # fernsehen
את רואה טלוויזיה = du siehst fern | du sehst fern | du fernsiehst | du sieht fern # fernsehen
אתם רואים טלוויזיה = ihr seht fern | ihr sieht fern | ihr fernseht | ihr sehen fern # fernsehen
הם רואים טלוויזיה = sie sehen fern | sie fernsehen | sie sieht fern | sie siehen fern # fernsehen
// --- mitkommen: כל הגופים ---
אני בא איתכם = ich komme mit | ich mitkomme | ich kommst mit | ich komme zu # mitkommen || אני באה איתכם =
הוא בא איתנו = er kommt mit | er mitkommt | er kommst mit | er kommt zu # mitkommen
אנחנו באים איתכם = wir kommen mit | wir mitkommen | wir kommt mit | wir kommen zu # mitkommen || אנחנו באות איתכם =
הם באים איתנו = sie kommen mit | sie mitkommen | sie kommt mit | sie bekommen # mitkommen
את (בנימוס) באה איתנו? = Kommen Sie mit? | Mitkommen Sie? | Kommt Sie mit? | Kommst Sie mit? # mitkommen
// --- anfangen: כל הגופים ---
אני מתחיל = ich fange an | ich anfange | ich fänge an | ich fängt an # anfangen || אני מתחילה =
אתה מתחיל = du fängst an | du fangst an | du anfängst | du fängt an # anfangen
הוא מתחיל = er fängt an | er fangt an | er anfängt | er fängst an # anfangen
אנחנו מתחילים = wir fangen an | wir anfangen | wir fängen an | wir fangt an # anfangen || אנחנו מתחילות =
אתם מתחילים = ihr fangt an | ihr fängt an | ihr anfangt | ihr fangen an # anfangen
הם מתחילים = sie fangen an | sie fängen an | sie anfangen | sie fängt an # anfangen
// --- aufmachen, zumachen ---
אני פותח את החלון = Ich mache das Fenster auf | Ich aufmache das Fenster | Ich mache auf das Fenster | Ich mache das Fenster zu # aufmachen || אני פותחת את החלון =
אתה פותח את הדלת = Du machst die Tür auf | Du aufmachst die Tür | Du machst auf die Tür | Du machst die Tür zu # aufmachen
הם פותחים את הדלת = Sie machen die Tür auf | Sie aufmachen die Tür | Sie machen auf die Tür | Sie macht die Tür auf # aufmachen
אנחנו סוגרים את החלון = Wir machen das Fenster zu | Wir zumachen das Fenster | Wir machen zu das Fenster | Wir machen das Fenster auf # zumachen || אנחנו סוגרות את החלון =
היא סוגרת את הדלת = Sie macht die Tür zu | Sie zumacht die Tür | Sie macht zu die Tür | Sie macht die Tür auf # zumachen
אתם סוגרים את הספרים = Ihr macht die Bücher zu | Ihr zumacht die Bücher | Ihr macht zu die Bücher | Ihr machen die Bücher zu # zumachen
// --- einladen, abfahren ---
אתה מזמין אותי? = Lädst du mich ein? | Ladst du mich ein? | Lädst du mir ein? | Einlädst du mich? # einladen
היא מזמינה אותנו = Sie lädt uns ein | Sie ladt uns ein | Sie einlädt uns | Sie lädt ein uns # einladen
אנחנו מזמינים אתכם = Wir laden euch ein | Wir einladen euch | Wir laden ein euch | Wir laden ihr ein # einladen || אנחנו מזמינות אתכם =
אתם מזמינים את אנה? = Ladet ihr Anna ein? | Lädt ihr Anna ein? | Einladet ihr Anna? | Ladet ein ihr Anna? # einladen
האוטובוס יוצא עכשיו = Der Bus fährt jetzt ab | Der Bus abfährt jetzt | Der Bus jetzt abfährt | Der Bus fahrt jetzt ab # abfahren
אנחנו יוצאים לדרך מחר = Wir fahren morgen ab | Wir abfahren morgen | Wir fahren ab morgen | Wir fährt morgen ab # abfahren || אנחנו יוצאות לדרך מחר =
מתי הרכבת יוצאת? = Wann fährt der Zug ab? | Wann abfährt der Zug? | Wann fährt ab der Zug? | Wann fahrt der Zug ab? # abfahren
// --- במשפט, עם nicht ---
היא קמה מוקדם = Sie steht früh auf | Sie aufsteht früh | Sie steht auf früh | Sie steht früh an # aufstehen
מתי אתם קמים? = Wann steht ihr auf? | Wann aufsteht ihr? | Wann steht auf ihr? | Wann stehen ihr auf? # aufstehen
אני מתקשר אליך = Ich rufe dich an | Ich rufe dir an | Ich anrufe dich | Ich rufe an dich # anrufen || אני מתקשרת אליך =
היא מתקשרת אלינו = Sie ruft uns an | Sie ruft wir an | Sie anruft uns | Sie ruft an uns # anrufen
אתם מתקשרים אליה? = Ruft ihr sie an? | Ruft ihr ihr an? | Anruft ihr sie? | Rufen ihr sie an? # anrufen
אני לא בא איתכם = Ich komme nicht mit | Ich komme mit nicht | Ich mitkomme nicht | Ich nicht komme mit # mitkommen || אני לא באה איתכם =
הוא לא רואה טלוויזיה = Er sieht nicht fern | Er sieht fern nicht | Er fernsieht nicht | Er seht nicht fern # fernsehen
היום אנחנו לא עושים קניות = Heute kaufen wir nicht ein | Heute wir kaufen nicht ein | Heute einkaufen wir nicht | Heute kaufen wir ein nicht # einkaufen || היום אנחנו לא עושות קניות =
בבוקר הוא קם מוקדם = Am Morgen steht er früh auf | Am Morgen er steht früh auf | Am Morgen steht er auf früh | Am Morgen aufsteht er früh # aufstehen
מחר אתם עושים קניות = Morgen kauft ihr ein | Morgen ihr kauft ein | Morgen einkauft ihr | Morgen kaufen ihr ein # einkaufen
בערב הם רואים טלוויזיה = Am Abend sehen sie fern | Am Abend sie sehen fern | Am Abend fernsehen sie | Am Abend siehen sie fern # fernsehen
// --- עם פועל מודאלי: הכול ביחד בסוף ---
אתה צריך לקום מוקדם = Du musst früh aufstehen | Du musst früh stehen auf | Du musst früh aufstehst | Du musst aufstehen früh # müssen
הוא לא רוצה לקום = Er will nicht aufstehen | Er will nicht stehen auf | Er will nicht aufsteht | Er will aufstehen nicht # wollen
אנחנו רוצים לבוא איתכם = Wir wollen mitkommen | Wir wollen kommen mit | Wir mitkommen wollen | Wir wollt mitkommen # wollen || אנחנו רוצות לבוא איתכם =
את יכולה לבוא איתנו? = Kannst du mitkommen? | Kannst du kommen mit? | Kannst du mitkommst? | Kann du mitkommen?
אני צריך לעשות קניות = Ich muss einkaufen | Ich muss kaufen ein | Ich muss einkaufe | Ich einkaufen muss # müssen || אני צריכה לעשות קניות =
הם רוצים לראות טלוויזיה = Sie wollen fernsehen | Sie wollen sehen fern | Sie wollen fernsieht | Sie will fernsehen # wollen
אני צריך להתקשר לאמא שלי = Ich muss meine Mutter anrufen | Ich muss meine Mutter rufen an | Ich muss anrufen meine Mutter | Ich muss mein Mutter anrufen # müssen || אני צריכה להתקשר לאמא שלי =
אתם יכולים לסגור את החלון? = Könnt ihr das Fenster zumachen? | Könnt ihr das Fenster machen zu? | Könnt ihr zumachen das Fenster? | Könnt ihr das Fenster aufmachen?
הסרט אמור להתחיל עכשיו = Der Film soll jetzt anfangen | Der Film soll jetzt fangen an | Der Film soll anfangen jetzt | Der Film sollt jetzt anfangen
אנחנו רוצים להזמין אותך = Wir möchten dich einladen | Wir möchten dich laden ein | Wir möchten dir einladen | Wir möchten einladen dich # möchten || אנחנו רוצות להזמין אותך =
מתי אתה צריך לקום? = Wann musst du aufstehen? | Wann musst du stehen auf? | Wann du musst aufstehen? | Wann musst du aufstehst? # müssen
// --- לא מתפצלים: verstehen, besuchen, bekommen ---
אתה מבין = du verstehst | du stehst ver | du versteht | du verstehen # verstehen
הוא מבין = er versteht | er steht ver | er verstehst | er verstehen # verstehen
אתם מבינים = ihr versteht | ihr steht ver | ihr verstehen | ihr verstehst # verstehen
הם מבינים = sie verstehen | sie stehen ver | sie versteht | sie verstehst # verstehen
אני מבקר את החבר שלי = Ich besuche meinen Freund | Ich suche meinen Freund be | Ich besuche mein Freund | Ich besuchst meinen Freund # besuchen || אני מבקרת את החבר שלי =
אתה מבקר את סבא שלך = Du besuchst deinen Opa | Du suchst deinen Opa be | Du besuchst dein Opa | Du besucht deinen Opa # besuchen
אתם מבקרים בווינה = Ihr besucht Wien | Ihr sucht Wien be | Ihr besuchen Wien | Ihr besuchst Wien # besuchen
אני מקבל מכתב = Ich bekomme einen Brief | Ich komme einen Brief be | Ich bekomme ein Brief | Ich bekommst einen Brief # bekommen || אני מקבלת מכתב =
אתם מקבלים מכתב = Ihr bekommt einen Brief | Ihr kommt einen Brief be | Ihr bekommen einen Brief | Ihr bekommt ein Brief # bekommen
הם מקבלים הרבה מכתבים = Sie bekommen viele Briefe | Sie kommen viele Briefe be | Sie bekommt viele Briefe | Sie bekommen viele Brief # bekommen
## level-de-imperative
// --- du ---
בואי מחר! = Komm morgen! | Kommst morgen! | Kommt morgen! | Kommen morgen! # kommen
שתה את המיץ! = Trink den Saft! | Trinkst den Saft! | Trinkt den Saft! | Trink der Saft! # trinken
חכי כאן! = Warte hier! | Wartest hier! | Wartet hier! | Warten hier! # warten
תאכל את העוגה! = Iss den Kuchen! | Ess den Kuchen! | Isst den Kuchen! | Iss der Kuchen! # essen
קח את הספר! = Nimm das Buch! | Nehm das Buch! | Nimmst das Buch! | Nimmt das Buch! # nehmen
קראי את המכתב! = Lies den Brief! | Les den Brief! | Liest den Brief! | Lies der Brief! # lesen
// --- ihr ---
לכו! = Geht! | Geh! | Gehst! | Gehen ihr! # gehen
שתו מים! = Trinkt Wasser! | Trink Wasser! | Trinkst Wasser! | Trinken Wasser! # trinken
תעשו את זה! = Macht das! | Mach das! | Machst das! | Machen das! # machen
תעבדו! = Arbeitet! | Arbeite! | Arbeit! | Arbeitest! # arbeiten
חכו רגע! = Wartet mal! | Warte mal! | Wartest mal! | Warten mal! # warten
תענו! = Antwortet! | Antworte! | Antwortest! | Antworten ihr! # antworten
תרקדו! = Tanzt! | Tanz! | Tanzst! | Tanzen ihr! # tanzen
תשאלו את המורה! = Fragt den Lehrer! | Frag den Lehrer! | Fragst den Lehrer! | Fragt der Lehrer! # fragen
קחו את הספרים! = Nehmt die Bücher! | Nimmt die Bücher! | Nimm die Bücher! | Nehmen die Bücher! # nehmen
תנו את הכדור! = Gebt den Ball! | Gibt den Ball! | Gib den Ball! | Gebt der Ball! # geben
תראו! = Seht mal! | Sieht mal! | Sieh mal! | Sehen mal! # sehen
דברו לאט! = Sprecht langsam! | Spricht langsam! | Sprich langsam! | Sprechen langsam! # sprechen
תעזרו! = Helft! | Hilft! | Hilf! | Helfen ihr! # helfen
סעו לאט! = Fahrt langsam! | Fährt langsam! | Fahr langsam! | Fahren langsam! # fahren
תישנו טוב! = Schlaft gut! | Schläft gut! | Schlaf gut! | Schlafen gut! # schlafen
רוצו! = Lauft! | Läuft! | Lauf! | Laufen ihr! # laufen
תיזהרו! = Seid vorsichtig! | Sei vorsichtig! | Seit vorsichtig! | Sind vorsichtig! # sein
תהיו נחמדים! = Seid nett! | Sei nett! | Seit nett! | Sind nett! # sein
// --- Sie (בנימוס) ---
לך! (בנימוס) = Gehen Sie! | Geh Sie! | Geht Sie! | Gehst Sie! # gehen
בוא מחר! (בנימוס) = Kommen Sie morgen! | Komm Sie morgen! | Kommt Sie morgen! | Kommst Sie morgen! # kommen
שתה מים! (בנימוס) = Trinken Sie Wasser! | Trink Sie Wasser! | Trinkt Sie Wasser! | Trinken Wasser Sie! # trinken
עשה את זה! (בנימוס) = Machen Sie das! | Mach Sie das! | Macht Sie das! | Machst Sie das! # machen
ענה, בבקשה! (בנימוס) = Antworten Sie bitte! | Antworte Sie bitte! | Antwortet Sie bitte! | Antwortest Sie bitte! # antworten
שאל את המורה! (בנימוס) = Fragen Sie den Lehrer! | Frag Sie den Lehrer! | Fragt Sie den Lehrer! | Fragen Sie der Lehrer! # fragen
תאכל משהו! (בנימוס) = Essen Sie etwas! | Iss Sie etwas! | Esst Sie etwas! | Isst Sie etwas! # essen
קרא את הספר! (בנימוס) = Lesen Sie das Buch! | Lies Sie das Buch! | Lest Sie das Buch! | Liest Sie das Buch! # lesen
דבר לאט, בבקשה! (בנימוס) = Sprechen Sie bitte langsam! | Sprich Sie bitte langsam! | Sprecht Sie bitte langsam! | Sprechen bitte langsam Sie! # sprechen
עזור, בבקשה! (בנימוס) = Helfen Sie bitte! | Hilf Sie bitte! | Helft Sie bitte! | Hilft Sie bitte! # helfen
סע לאט! (בנימוס) = Fahren Sie langsam! | Fahr Sie langsam! | Fährt Sie langsam! | Fahrt Sie langsam! # fahren
תישן טוב! (בנימוס) = Schlafen Sie gut! | Schlaf Sie gut! | Schläft Sie gut! | Schlaft Sie gut! # schlafen
תיזהר! (בנימוס) = Seien Sie vorsichtig! | Sind Sie vorsichtig! | Sei Sie vorsichtig! | Seid Sie vorsichtig! # sein
// --- פעלים מתפצלים: du, ihr, Sie ---
קומו! = Steht auf! | Steh auf! | Aufsteht! | Stehst auf! # aufstehen
קום! (בנימוס) = Stehen Sie auf! | Steh Sie auf! | Aufstehen Sie! | Steht Sie auf! # aufstehen
תתקשרי אליו! = Ruf ihn an! | Ruf an ihn! | Anruf ihn! | Rufst ihn an! # anrufen
תתקשרו אליי! = Ruft mich an! | Ruf mich an! | Anruft mich! | Ruft an mich! # anrufen
פתח את הדלת! = Mach die Tür auf! | Aufmach die Tür! | Mach auf die Tür! | Machst die Tür auf! # aufmachen
פתחו את החלון! = Macht das Fenster auf! | Mach das Fenster auf! | Aufmacht das Fenster! | Macht auf das Fenster! # aufmachen
סגרו את הדלת! = Macht die Tür zu! | Mach die Tür zu! | Zumacht die Tür! | Macht zu die Tür! # zumachen
סגור את הדלת! (בנימוס) = Machen Sie die Tür zu! | Mach Sie die Tür zu! | Zumachen Sie die Tür! | Machen Sie zu die Tür! # zumachen
בואו איתנו! = Kommt mit! | Komm mit! | Mitkommt! | Kommst mit! # mitkommen
בוא איתנו! (בנימוס) = Kommen Sie mit! | Komm Sie mit! | Mitkommen Sie! | Kommt Sie mit! # mitkommen
תעשו קניות! = Kauft ein! | Kauf ein! | Einkauft! | Kaufst ein! # einkaufen
תתחילו! = Fangt an! | Fängt an! | Fang an! | Anfangt! # anfangen
התחל, בבקשה! (בנימוס) = Fangen Sie bitte an! | Fang Sie bitte an! | Anfangen Sie bitte! | Fangt Sie bitte an! # anfangen
תזמינו את אנה! = Ladet Anna ein! | Lädt Anna ein! | Lad Anna ein! | Einladet Anna! # einladen
תקשיבו! = Hört zu! | Hör zu! | Zuhört! | Hörst zu! # zuhören
הקשב, בבקשה! (בנימוס) = Hören Sie bitte zu! | Hör Sie bitte zu! | Zuhören Sie bitte! | Hört Sie bitte zu! # zuhören
// --- nicht ---
אל תבוא! = Komm nicht! | Nicht komm! | Kommst nicht! | Komm kein!
אל תלכי! = Geh nicht! | Nicht geh! | Gehst nicht! | Geh kein!
אל תאכל את זה! = Iss das nicht! | Ess das nicht! | Isst das nicht! | Nicht iss das!
אל תיסע מהר! = Fahr nicht schnell! | Fähr nicht schnell! | Fährst nicht schnell! | Nicht fahr schnell!
אל תדברו! = Sprecht nicht! | Spricht nicht! | Nicht sprecht! | Sprich nicht!
אל תרוצו! = Lauft nicht! | Läuft nicht! | Nicht lauft! | Lauf nicht!
אל תחכו! = Wartet nicht! | Warte nicht! | Nicht wartet! | Wartest nicht!
אל תשכחו את הספרים! = Vergesst die Bücher nicht! | Vergisst die Bücher nicht! | Vergiss die Bücher nicht! | Vergessen die Bücher nicht! # vergessen
אל תדבר! (בנימוס) = Sprechen Sie nicht! | Sprich Sie nicht! | Sprecht Sie nicht! | Nicht sprechen Sie!
אל תשכח את הדרכון! (בנימוס) = Vergessen Sie den Pass nicht! | Vergiss Sie den Pass nicht! | Vergesst Sie den Pass nicht! | Vergessen Sie der Pass nicht! # vergessen
אל תקום! = Steh nicht auf! | Aufsteh nicht! | Steh auf nicht! | Stehst nicht auf! # aufstehen
אל תסגרי את הדלת! = Mach die Tür nicht zu! | Zumach die Tür nicht! | Mach nicht zu die Tür! | Machst die Tür nicht zu! # zumachen
אל תתקשרו אליי! = Ruft mich nicht an! | Ruf mich nicht an! | Anruft mich nicht! | Ruft mich an nicht! # anrufen
// --- bitte ---
תעזרי בבקשה! = Hilf bitte! | Helf bitte! | Hilfst bitte! | Hilft bitte! # helfen
בואו בבקשה! = Kommt bitte! | Komm bitte! | Kommst bitte! | Kommen bitte! # kommen
פתח בבקשה את החלון! = Mach bitte das Fenster auf! | Aufmach bitte das Fenster! | Mach bitte auf das Fenster! | Machst bitte das Fenster auf! # aufmachen
// --- Lass uns …! Lasst uns …! ---
בוא נשחה! = Lass uns schwimmen! | Lass wir schwimmen! | Lass uns schwimmst! | Lass uns schwimmt!
בואי נעשה קניות! = Lass uns einkaufen! | Lass uns kaufen ein! | Lass wir einkaufen! | Lass uns einkauft!
בוא נראה טלוויזיה! = Lass uns fernsehen! | Lass uns sehen fern! | Lass wir fernsehen! | Lass uns fernsieht!
בואו נאכל! = Lasst uns essen! | Lasst wir essen! | Lasst uns esst! | Lasst uns isst!
בואו נשחק! = Lasst uns spielen! | Lasst wir spielen! | Lasst uns spielt! | Lasst uns spielst!

## level-de-time
// --- שעות עגולות ---
השעה אחת = Es ist ein Uhr | Es ist eins Uhr | Es ist eine Uhr | Es sind ein Uhr
השעה שבע = Es ist sieben Uhr | Es ist sieben Uhren | Es sind sieben Uhr | Es ist siebzehn Uhr
השעה אחת עשרה = Es ist elf Uhr | Es ist zwölf Uhr | Es ist elf Uhren | Es ist ein Uhr
השעה שש בבוקר = Es ist sechs Uhr morgens | Es ist sechs Uhr abends | Es ist sechzehn Uhr | Es ist Uhr sechs morgens
השעה תשע בערב = Es ist neun Uhr abends | Es ist neun Uhr morgens | Es ist neunzehn Uhr abends | Es ist Abend neun Uhr
השעה שתיים בלילה = Es ist zwei Uhr nachts | Es ist zwei Uhr mittags | Es ist zwölf Uhr nachts | Es ist zwei Uhr abends
// --- halb ---
השעה אחת וחצי = Es ist halb zwei | Es ist halb eins | Es ist eins halb | Es ist halb drei
השעה שלוש וחצי = Es ist halb vier | Es ist halb drei | Es ist drei halb | Es ist halb fünf
השעה שבע וחצי = Es ist halb acht | Es ist halb sieben | Es ist sieben halb | Es ist halb neun
השעה עשר וחצי = Es ist halb elf | Es ist halb zehn | Es ist zehn halb | Es ist halb zwölf
השעה שתים עשרה וחצי = Es ist halb eins | Es ist halb zwölf | Es ist zwölf halb | Es ist halb zwei
// --- Viertel, vor, nach ---
השעה שש ורבע = Es ist Viertel nach sechs | Es ist Viertel vor sechs | Es ist Viertel nach sieben | Es ist sechs nach Viertel
השעה שמונה ורבע = Es ist Viertel nach acht | Es ist Viertel vor acht | Es ist Viertel nach neun | Es ist halb acht
השעה רבע לשבע = Es ist Viertel vor sieben | Es ist Viertel nach sieben | Es ist Viertel vor sechs | Es ist Viertel bis sieben
השעה רבע לאחת עשרה = Es ist Viertel vor elf | Es ist Viertel nach elf | Es ist Viertel vor zehn | Es ist Viertel vor zwölf
השעה עשרים לשלוש = Es ist zwanzig vor drei | Es ist zwanzig nach drei | Es ist zwanzig vor zwei | Es ist drei vor zwanzig
השעה חמישה לשש = Es ist fünf vor sechs | Es ist fünf nach sechs | Es ist fünf vor fünf | Es ist sechs vor fünf
השעה ארבע ועשרים = Es ist zwanzig nach vier | Es ist zwanzig vor vier | Es ist vier nach zwanzig | Es ist zwanzig nach fünf
השעה שבע ועשרה = Es ist zehn nach sieben | Es ist zehn vor sieben | Es ist sieben nach zehn | Es ist zehn nach acht
// --- השעון הרשמי (24 שעות) ---
השעה 14:30 (ברכבת) = Es ist vierzehn Uhr dreißig | Es ist vier Uhr dreißig | Es ist vierzehn Uhr dreizehn | Es ist vierzig Uhr dreißig
השעה 18:45 (ברכבת) = Es ist achtzehn Uhr fünfundvierzig | Es ist acht Uhr fünfundvierzig | Es ist achtzehn Uhr vierundfünfzig | Es ist achtzig Uhr fünfundvierzig
השעה 16:20 (ברכבת) = Es ist sechzehn Uhr zwanzig | Es ist sechs Uhr zwanzig | Es ist sechzig Uhr zwanzig | Es ist zwanzig Uhr sechzehn
השעה 7:10 (ברכבת) = Es ist sieben Uhr zehn | Es ist zehn Uhr sieben | Es ist siebzehn Uhr zehn | Es ist sieben Uhr zwölf
השעה 21:00 (ברכבת) = Es ist einundzwanzig Uhr | Es ist zwanzig Uhr | Es ist zwölf Uhr | Es ist neunzehn Uhr
// --- um … ---
בשעה שלוש = um drei Uhr | am drei Uhr | im drei Uhr | in drei Uhr
בתשע וחצי = um halb zehn | um halb neun | am halb zehn | um neun halb
ברבע לשמונה = um Viertel vor acht | um Viertel nach acht | am Viertel vor acht | um Viertel vor sieben
בחמש ורבע = um Viertel nach fünf | um Viertel vor fünf | am Viertel nach fünf | um Viertel nach sechs
מתי מתחיל השיעור? = Wann fängt der Unterricht an? | Wann anfängt der Unterricht? | Wann fängt der Unterricht? | Wo fängt der Unterricht an?
השיעור מתחיל בשמונה = Der Unterricht fängt um acht an | Der Unterricht fängt am acht an | Der Unterricht anfängt um acht | Der Unterricht fängt um acht
הרכבת יוצאת בעשר = Der Zug fährt um zehn ab | Der Zug fährt am zehn ab | Der Zug abfährt um zehn | Der Zug fahrt um zehn ab
באיזו שעה אתה קם? = Um wie viel Uhr stehst du auf? | Am wie viel Uhr stehst du auf? | Um wie viel Uhr aufstehst du? | Um wie viel Uhr stehst du?
// --- ימים, חודשים, עונות ---
ביום ראשון = am Sonntag | im Sonntag | um Sonntag | in Sonntag
ביום שלישי = am Dienstag | im Dienstag | um Dienstag | am Donnerstag
ביום רביעי = am Mittwoch | im Mittwoch | um Mittwoch | am Montag
ביום חמישי = am Donnerstag | im Donnerstag | um Donnerstag | am Dienstag
בשבת = am Samstag | im Samstag | um Samstag | am Sonntag
היום יום חמישי = Heute ist Donnerstag | Heute ist Dienstag | Heute Donnerstag ist | Heute ist am Donnerstag
מחר יום שבת = Morgen ist Samstag | Morgen ist Sonntag | Morgen Samstag ist | Morgen ist am Samstag
בינואר = im Januar | am Januar | um Januar | in Januar
בדצמבר = im Dezember | am Dezember | um Dezember | in Dezember
באביב = im Frühling | am Frühling | um Frühling | in Frühling
בסתיו = im Herbst | am Herbst | um Herbst | in Herbst
בצהריים = am Mittag | im Mittag | an Mittag | in Mittag
כל בוקר = jeden Morgen | jede Morgen | jeder Morgen | jedem Morgen
כל שבוע = jede Woche | jeden Woche | jedes Woche | jedem Woche
כל שנה = jedes Jahr | jeden Jahr | jede Jahr | jeder Jahr
היום בערב = heute Abend | heute Morgen | gestern Abend | morgen Abend
מחר בערב = morgen Abend | morgen früh | heute Abend | gestern Abend
// --- כמה פעמים? ---
שלוש פעמים בשבוע = dreimal pro Woche | drei pro Woche | dreimal pro Monat | zweimal pro Woche
פעם ביום = einmal am Tag | einmal im Tag | eins am Tag | zweimal am Tag
פעם בשנה = einmal im Jahr | einmal am Jahr | einmal um Jahr | eins im Jahr
הוא תמיד קם בשבע = Er steht immer um sieben auf | Er immer steht um sieben auf | Er steht immer am sieben auf | Er aufsteht immer um sieben
את אף פעם לא שותה קפה = Du trinkst nie Kaffee | Du nie trinkst Kaffee | Du trinkst nie kein Kaffee | Du trinkst immer Kaffee
אנחנו לפעמים מאחרים = Wir kommen manchmal zu spät | Wir manchmal kommen zu spät | Wir kommen manchmal zu früh | Wir kommen nie zu spät || אנחנו לפעמים מאחרות =
הם לעתים רחוקות משחקים טניס = Sie spielen selten Tennis | Sie selten spielen Tennis | Sie spielen oft Tennis | Sie spielt selten Tennis
// --- סדר היום בגופים אחרים ---
היא מתעוררת בשש וחצי = Sie wacht um halb sieben auf | Sie aufwacht um halb sieben | Sie wacht um halb sechs auf | Sie wacht am halb sieben auf # aufwachen
אתה מתעורר מוקדם? = Wachst du früh auf? | Aufwachst du früh? | Wachst du früh? | Wacht du früh auf? # aufwachen
בשבע הוא אוכל ארוחת בוקר = Um sieben frühstückt er | Um sieben er frühstückt | Am sieben frühstückt er | Um sieben frühstückst er
אנחנו אוכלים ארוחת בוקר בשמונה = Wir frühstücken um acht | Wir frühstücken am acht | Wir frühstückt um acht | Wir frühstücken im acht || אנחנו אוכלות ארוחת בוקר בשמונה =
בצהריים הם אוכלים = Am Mittag essen sie | Am Mittag sie essen | Im Mittag essen sie | Am Mittag esst sie
אחר הצהריים היא עושה שיעורי בית = Am Nachmittag macht sie Hausaufgaben | Am Nachmittag sie macht Hausaufgaben | Im Nachmittag macht sie Hausaufgaben | Am Nachmittag machst sie Hausaufgaben
בערב אתם רואים טלוויזיה = Am Abend seht ihr fern | Am Abend ihr seht fern | Am Abend fernseht ihr | Im Abend seht ihr fern
באחת עשרה היא הולכת לישון = Um elf geht sie schlafen | Um elf sie geht schlafen | Am elf geht sie schlafen | Um elf geht sie schläft
מתי אתם הולכים לישון? = Wann geht ihr schlafen? | Wann ihr geht schlafen? | Wann gehen ihr schlafen? | Wann geht ihr schlaft?
הוא מתקלח בערב = Er duscht am Abend | Er duscht im Abend | Er duschen am Abend | Er duscht um Abend
בשבת אנחנו ישנים הרבה = Am Samstag schlafen wir viel | Am Samstag wir schlafen viel | Im Samstag schlafen wir viel | Am Samstag schläft wir viel || בשבת אנחנו ישנות הרבה =
בשבת אני קם בתשע = Am Samstag stehe ich um neun auf | Am Samstag ich stehe um neun auf | Am Samstag stehe ich am neun auf | Im Samstag stehe ich um neun auf || בשבת אני קמה בתשע =
מתי היא קמה? = Wann steht sie auf? | Wann sie steht auf? | Wann steht sie? | Wann aufsteht sie?
מתי אתה (בנימוס) קם? = Wann stehen Sie auf? | Wann Sie stehen auf? | Wann aufstehen Sie? | Wann steht Sie auf?
בקיץ חם מאוד = Im Sommer ist es sehr heiß | Im Sommer es ist sehr heiß | Am Sommer ist es sehr heiß | Im Sommer ist sehr heiß
בסתיו יורד הרבה גשם = Im Herbst regnet es viel | Im Herbst es regnet viel | Am Herbst regnet es viel | Im Herbst regnet viel

## level-de-dative
// --- dem, der, dem, den …n ---
היא עוזרת לאיש = Sie hilft dem Mann | Sie hilft den Mann | Sie hilft der Mann | Sie hilft die Mann
אנחנו עוזרים לאמא = Wir helfen der Mutter | Wir helfen die Mutter | Wir helfen dem Mutter | Wir helfen den Mutter || אנחנו עוזרות לאמא =
הם עוזרים לילד = Sie helfen dem Kind | Sie helfen das Kind | Sie helfen der Kind | Sie helfen den Kind
אני עוזר לתלמידים = Ich helfe den Schülern | Ich helfe den Schüler | Ich helfe dem Schülern | Ich helfe die Schüler || אני עוזרת לתלמידים =
אני עוזר לסבתא = Ich helfe der Oma | Ich helfe die Oma | Ich helfe dem Oma | Ich helfe den Oma || אני עוזרת לסבתא =
הוא מודה לרופאה = Er dankt der Ärztin | Er dankt die Ärztin | Er dankt dem Ärztin | Er dankt den Ärztin
אנחנו מודים למורה = Wir danken dem Lehrer | Wir danken den Lehrer | Wir danken der Lehrer | Wir danken die Lehrer # der Lehrer || אנחנו מודות למורה =
אני מודה להורים = Ich danke den Eltern | Ich danke die Eltern | Ich danke dem Eltern | Ich danke der Eltern
הוא עונה לאמא = Er antwortet der Mutter | Er antwortet die Mutter | Er antwortet dem Mutter | Er antwortet den Mutter
אני עונה למורה = Ich antworte der Lehrerin | Ich antworte die Lehrerin | Ich antworte dem Lehrerin | Ich antworte den Lehrerin # die Lehrerin
הם עונים לילדים = Sie antworten den Kindern | Sie antworten den Kinder | Sie antworten die Kinder | Sie antworten dem Kindern
הכדור שייך לילד = Der Ball gehört dem Kind | Der Ball gehört das Kind | Der Ball gehört den Kind | Der Ball gehört der Kind
הספר שייך למורה = Das Buch gehört dem Lehrer | Das Buch gehört den Lehrer | Das Buch gehört der Lehrer | Das Buch gehört die Lehrer # der Lehrer
התיק שייך לאישה = Die Tasche gehört der Frau | Die Tasche gehört die Frau | Die Tasche gehört dem Frau | Die Tasche gehört den Frau
הבית שייך להורים = Das Haus gehört den Eltern | Das Haus gehört die Eltern | Das Haus gehört dem Eltern | Das Haus gehört der Eltern
הסרט מוצא חן בעיני הילדים = Der Film gefällt den Kindern | Der Film gefällt den Kinder | Der Film gefällt die Kinder | Der Film gefällt dem Kindern
העיר מוצאת חן בעיני האישה = Die Stadt gefällt der Frau | Die Stadt gefällt die Frau | Die Stadt gefällt dem Frau | Die Stadt gefällt den Frau
העוגה טעימה לילד = Der Kuchen schmeckt dem Kind | Der Kuchen schmeckt das Kind | Der Kuchen schmeckt den Kind | Der Kuchen schmeckt der Kind
// --- einem, einer, keinem ---
אני עוזר לחבר = Ich helfe einem Freund | Ich helfe einen Freund | Ich helfe ein Freund | Ich helfe einer Freund # ein || אני עוזרת לחבר =
הוא עוזר לאישה = Er hilft einer Frau | Er hilft eine Frau | Er hilft einem Frau | Er hilft ein Frau # ein
היא עוזרת לילד = Sie hilft einem Kind | Sie hilft ein Kind | Sie hilft einen Kind | Sie hilft einer Kind # ein
אני כותב לחברה = Ich schreibe einer Freundin | Ich schreibe eine Freundin | Ich schreibe einem Freundin | Ich schreibe ein Freundin # ein || אני כותבת לחברה =
הוא לא עונה לאף מורה = Er antwortet keinem Lehrer | Er antwortet keinen Lehrer | Er antwortet kein Lehrer | Er antwortet keiner Lehrer
// --- mir, dir ---
הוא עוזר לי = Er hilft mir | Er hilft mich | Er hilft ich | Er hilft mein
את עוזרת לי? = Hilfst du mir? | Hilfst du mich? | Hilft du mir? | Helfst du mir?
היא עוזרת לך = Sie hilft dir | Sie hilft dich | Sie hilft du | Sie hilft dein
אנחנו מודים לך = Wir danken dir | Wir danken dich | Wir danken du | Wir danken dein || אנחנו מודות לך =
תענה לי! = Antworte mir! | Antworte mich! | Antworte ich! | Antwort mir!
אני עונה לך = Ich antworte dir | Ich antworte dich | Ich antworte du | Ich antworte dein
אתה מאמין לי? = Glaubst du mir? | Glaubst du mich? | Glaubst du ich? | Glaubt du mir?
// --- ihm, ihr ---
אנחנו עוזרים לו = Wir helfen ihm | Wir helfen ihn | Wir helfen er | Wir helfen ihr || אנחנו עוזרות לו =
אני עוזר לה = Ich helfe ihr | Ich helfe sie | Ich helfe ihm | Ich helfe ihnen || אני עוזרת לה =
הוא מודה לה = Er dankt ihr | Er dankt sie | Er dankt ihm | Er dankt ihn
היא מודה לו = Sie dankt ihm | Sie dankt ihn | Sie dankt er | Sie dankt ihr
היא עונה לו = Sie antwortet ihm | Sie antwortet ihn | Sie antwortet er | Sie antwortet ihr
אני מאמין לו = Ich glaube ihm | Ich glaube ihn | Ich glaube er | Ich glaube ihr || אני מאמינה לו =
// --- uns, euch, ihnen, Ihnen ---
הם עוזרים לנו = Sie helfen uns | Sie helfen wir | Sie helfen unser | Sie helfen euch
הוא עוזר לכם = Er hilft euch | Er hilft ihr | Er hilft euer | Er hilft uns
אני עוזר להם = Ich helfe ihnen | Ich helfe sie | Ich helfe ihn | Ich helfe euch || אני עוזרת להם =
אני עוזר לך (בנימוס) = Ich helfe Ihnen | Ich helfe Sie | Ich helfe dir | Ich helfe Ihr || אני עוזרת לך (בנימוס) =
אני מודה לכם = Ich danke euch | Ich danke ihr | Ich danke euer | Ich danke uns
אנחנו מודים להם = Wir danken ihnen | Wir danken sie | Wir danken ihn | Wir danken euch || אנחנו מודות להם =
הם מודים לנו = Sie danken uns | Sie danken wir | Sie danken unser | Sie danken euch
// --- Wie geht es …? Mir ist kalt ---
מה שלומך? = Wie geht es dir? | Wie geht es dich? | Wie geht es du? | Wie geht es ihr?
מה שלומך (בנימוס)? = Wie geht es Ihnen? | Wie geht es Sie? | Wie geht es dir? | Wie geht es Ihr?
קר לך? = Ist dir kalt? | Bist du kalt? | Ist dich kalt? | Ist du kalt?
חם לנו = Uns ist warm | Wir sind warm | Wir ist warm | Unser ist warm
קר לו = Ihm ist kalt | Er ist kalt | Ihn ist kalt | Ihm bin kalt
// --- gefallen ---
הספר מוצא חן בעיניך? = Gefällt dir das Buch? | Gefällt dich das Buch? | Gefällst du das Buch? | Gefallen dir das Buch?
הסרט מוצא חן בעיניו = Der Film gefällt ihm | Der Film gefällt ihn | Der Film gefällt ihr | Der Film gefallt ihm
העיר מוצאת חן בעיניה = Die Stadt gefällt ihr | Die Stadt gefällt sie | Die Stadt gefällt ihm | Die Stadt gefallen ihr
הנעליים מוצאות חן בעיניי = Die Schuhe gefallen mir | Die Schuhe gefällt mir | Die Schuhe gefallen mich | Ich gefalle die Schuhe
הבית מוצא חן בעיניכם? = Gefällt euch das Haus? | Gefällt euer das Haus? | Gefallt euch das Haus? | Gefällt euch dem Haus?
הבית מוצא חן בעיניהם = Das Haus gefällt ihnen | Das Haus gefällt sie | Das Haus gefällt ihn | Das Haus gefallen ihnen
// --- gehören ---
התיק שייך לך? = Gehört dir die Tasche? | Gehört dich die Tasche? | Gehörst du die Tasche? | Gehört du die Tasche?
הכלב שייך לו = Der Hund gehört ihm | Der Hund gehört ihn | Der Hund gehört er | Der Hund gehört ihr
המכונית שייכת לנו = Das Auto gehört uns | Das Auto gehört wir | Das Auto gehört unser | Das Auto gehören uns
הספרים שייכים להם = Die Bücher gehören ihnen | Die Bücher gehören sie | Die Bücher gehört ihnen | Die Bücher gehören ihn
הספר שייך לאחות שלי = Das Buch gehört meiner Schwester | Das Buch gehört meine Schwester | Das Buch gehört meinem Schwester | Das Buch gehört meinen Schwester
הכדור שייך לחברים שלנו = Der Ball gehört unseren Freunden | Der Ball gehört unsere Freunde | Der Ball gehört unseren Freunde | Der Ball gehört unserem Freunden
למי שייך הכלב? = Wem gehört der Hund? | Wer gehört der Hund? | Wen gehört der Hund? | Wem gehört den Hund?
// --- schmecken, passen ---
העוגה טעימה לך? = Schmeckt dir der Kuchen? | Schmeckt dich der Kuchen? | Schmeckst du der Kuchen? | Schmeckt dir den Kuchen?
הפיצה טעימה לנו = Die Pizza schmeckt uns | Die Pizza schmeckt wir | Die Pizza schmeckt unser | Die Pizza schmecken uns
המרק לא טעים לו = Die Suppe schmeckt ihm nicht | Die Suppe schmeckt ihn nicht | Die Suppe schmeckt er nicht | Die Suppe schmeckt ihm kein
הנעליים מתאימות לך? (במידה) = Passen dir die Schuhe? | Passt dir die Schuhe? | Passen dich die Schuhe? | Passen du die Schuhe?
// --- לתת: למי (Dativ) + מה (Akkusativ) ---
הוא נותן לילדה ספר = Er gibt dem Mädchen ein Buch | Er gibt das Mädchen ein Buch | Er gibt der Mädchen ein Buch | Er gibt dem Mädchen einem Buch
אנחנו נותנים לאישה את המפתח = Wir geben der Frau den Schlüssel | Wir geben die Frau den Schlüssel | Wir geben der Frau dem Schlüssel | Wir geben dem Frau den Schlüssel || אנחנו נותנות לאישה את המפתח =
אני קונה לאבא ספר = Ich kaufe dem Vater ein Buch | Ich kaufe den Vater ein Buch | Ich kaufe der Vater ein Buch | Ich kaufe dem Vater einem Buch
היא מראה לילדים את העיר = Sie zeigt den Kindern die Stadt | Sie zeigt den Kinder die Stadt | Sie zeigt die Kinder die Stadt | Sie zeigt den Kindern der Stadt
אמא מסבירה לי את המילה = Mama erklärt mir das Wort | Mama erklärt mich das Wort | Mama erklärt ich das Wort | Mama erklärt mir dem Wort
סבא מספר לנו סיפור = Opa erzählt uns eine Geschichte | Opa erzählt wir eine Geschichte | Opa erzählt unser eine Geschichte | Opa erzählt uns einer Geschichte
תן לו את הספר! = Gib ihm das Buch! | Gib ihn das Buch! | Gib er das Buch! | Gib ihm dem Buch!
תני לנו את הכדור! = Gib uns den Ball! | Gib wir den Ball! | Gib uns dem Ball! | Gib uns der Ball!
הוא כותב לה מכתב = Er schreibt ihr einen Brief | Er schreibt sie einen Brief | Er schreibt ihr einem Brief | Er schreibt ihm einen Brief
אני מראה לכם את הבית = Ich zeige euch das Haus | Ich zeige ihr das Haus | Ich zeige euer das Haus | Ich zeige euch dem Haus
אני נותן לה את זה = Ich gebe es ihr | Ich gebe ihr es | Ich gebe es sie | Ich gebe sie es || אני נותנת לה את זה =
למי אתה נותן את הספר? = Wem gibst du das Buch? | Wen gibst du das Buch? | Wer gibst du das Buch? | Wem gibt du das Buch?

## level-de-dative-preps
// --- mit: זכר, נקבה, סתמי, רבים ---
עם הכלב = mit dem Hund | mit den Hund | mit der Hund | mit das Hund
עם האישה = mit der Frau | mit die Frau | mit dem Frau | mit den Frau
עם הילד = mit dem Kind | mit das Kind | mit den Kind | mit der Kind
עם החברים = mit den Freunden | mit den Freunde | mit die Freunde | mit dem Freunden
עם חבר = mit einem Freund | mit einen Freund | mit ein Freund | mit einer Freund
עם חברה = mit einer Freundin | mit eine Freundin | mit einem Freundin | mit einen Freundin
עם האח שלי = mit meinem Bruder | mit meinen Bruder | mit mein Bruder | mit meiner Bruder
עם האחות שלך = mit deiner Schwester | mit deine Schwester | mit deinem Schwester | mit deinen Schwester
עם ההורים שלי = mit meinen Eltern | mit meine Eltern | mit meinem Eltern | mit meiner Eltern
עם הילדים שלו = mit seinen Kindern | mit seine Kinder | mit seinen Kinder | mit seinem Kindern
// --- mit mir, mit dir … ---
איתי = mit mir | mit mich | mit ich | mit mein
איתך = mit dir | mit dich | mit du | mit dein
איתו = mit ihm | mit ihn | mit er | mit ihr
איתה = mit ihr | mit sie | mit ihm | mit ihnen
איתנו = mit uns | mit wir | mit unser | mit euch
איתכם = mit euch | mit ihr | mit euer | mit uns
איתם = mit ihnen | mit sie | mit ihn | mit euch
איתך (בנימוס) = mit Ihnen | mit Sie | mit dir | mit Ihr
הוא נוסע ברכבת = Er fährt mit dem Zug | Er fährt mit den Zug | Er fährt mit der Zug | Er fährt mit das Zug
היא נוסעת במכונית = Sie fährt mit dem Auto | Sie fährt mit das Auto | Sie fährt mit den Auto | Sie fährt mit der Auto
הם משחקים איתי = Sie spielen mit mir | Sie spielen mit mich | Sie spielen mit ich | Sie spielen mit mein
// --- aus ---
מהחדר = aus dem Zimmer | aus das Zimmer | aus den Zimmer | aus der Zimmer
מהעיר = aus der Stadt | aus die Stadt | aus dem Stadt | aus den Stadt
הוא יוצא מהבית = Er geht aus dem Haus | Er geht aus das Haus | Er geht aus den Haus | Er geht aus der Haus
היא לוקחת את הספר מהתיק = Sie nimmt das Buch aus der Tasche | Sie nimmt das Buch aus die Tasche | Sie nimmt das Buch aus dem Tasche | Sie nimmt das Buch aus den Tasche
הוא מטורקיה = Er kommt aus der Türkei | Er kommt aus die Türkei | Er kommt aus Türkei | Er kommt von der Türkei
// --- von, vom ---
מתנה מאמא = ein Geschenk von Mama | ein Geschenk aus Mama | ein Geschenk zu Mama | ein Geschenk mit Mama
המכתב מהחבר שלי = der Brief von meinem Freund | der Brief von meinen Freund | der Brief von mein Freund | der Brief aus meinem Freund
הספר מהמורה = das Buch vom Lehrer | das Buch von den Lehrer | das Buch zum Lehrer | das Buch von der Lehrer # der Lehrer
מתנה מההורים שלי = ein Geschenk von meinen Eltern | ein Geschenk von meine Eltern | ein Geschenk von meinem Eltern | ein Geschenk aus meinen Eltern
ממני = von mir | von mich | von ich | aus mir
ממך = von dir | von dich | von du | von dein
ממנו = von ihm | von ihn | von er | von ihr
מהם = von ihnen | von sie | von ihn | von euch
היא באה מהרופא = Sie kommt vom Arzt | Sie kommt von den Arzt | Sie kommt zum Arzt | Sie kommt von der Arzt
אני בא מהעבודה = Ich komme von der Arbeit | Ich komme von die Arbeit | Ich komme vom Arbeit | Ich komme zur Arbeit || אני באה מהעבודה =
אנחנו באים מהתחנה = Wir kommen vom Bahnhof | Wir kommen von der Bahnhof | Wir kommen zum Bahnhof | Wir kommen von den Bahnhof || אנחנו באות מהתחנה =
// --- zu, zum, zur ---
הוא הולך לרופא = Er geht zum Arzt | Er geht zur Arzt | Er geht zu den Arzt | Er geht nach dem Arzt
אנחנו הולכים לתחנה = Wir gehen zum Bahnhof | Wir gehen zur Bahnhof | Wir gehen zu Bahnhof | Wir gehen nach Bahnhof || אנחנו הולכות לתחנה =
אני הולך לבית הספר = Ich gehe zur Schule | Ich gehe zum Schule | Ich gehe zu die Schule | Ich gehe nach der Schule || אני הולכת לבית הספר =
הם הולכים לבנק = Sie gehen zur Bank | Sie gehen zum Bank | Sie gehen zu Bank | Sie gehen nach Bank
אני נוסע לסופרמרקט = Ich fahre zum Supermarkt | Ich fahre zur Supermarkt | Ich fahre zu Supermarkt | Ich fahre nach Supermarkt || אני נוסעת לסופרמרקט =
היא הולכת לאופה = Sie geht zum Bäcker | Sie geht zur Bäcker | Sie geht beim Bäcker | Sie geht nach Bäcker
אנחנו הולכים לחברים שלנו = Wir gehen zu unseren Freunden | Wir gehen zu unsere Freunde | Wir gehen zu unseren Freunde | Wir gehen nach unseren Freunden || אנחנו הולכות לחברים שלנו =
הוא נוסע לסבתא שלו = Er fährt zu seiner Oma | Er fährt zu seine Oma | Er fährt zu seinem Oma | Er fährt nach seiner Oma
היא הולכת לאבא שלה = Sie geht zu ihrem Vater | Sie geht zu ihren Vater | Sie geht zu ihr Vater | Sie geht nach ihrem Vater
אני בא אליך = Ich komme zu dir | Ich komme zu dich | Ich komme nach dir | Ich komme bei dir || אני באה אליך =
היא באה אלינו = Sie kommt zu uns | Sie kommt zu wir | Sie kommt nach uns | Sie kommt bei uns
אנחנו באים אליכם = Wir kommen zu euch | Wir kommen zu ihr | Wir kommen nach euch | Wir kommen bei euch || אנחנו באות אליכם =
אני הולך אליו = Ich gehe zu ihm | Ich gehe zu ihn | Ich gehe nach ihm | Ich gehe zu er || אני הולכת אליו =
הוא הולך אליה = Er geht zu ihr | Er geht zu sie | Er geht zu ihm | Er geht nach ihr
// --- nach Hause, zu Hause, nach + עיר/ארץ ---
הוא הולך הביתה = Er geht nach Hause | Er geht zu Hause | Er geht zum Hause | Er geht nach Hausen
הם בבית = Sie sind zu Hause | Sie sind nach Hause | Sie sind zum Haus | Sie sind bei Hause
אני נוסע לווינה = Ich fahre nach Wien | Ich fahre zu Wien | Ich fahre in Wien | Ich fahre zum Wien || אני נוסעת לווינה =
אנחנו טסים לאיטליה = Wir fliegen nach Italien | Wir fliegen zu Italien | Wir fliegen in Italien | Wir fliegen zum Italien || אנחנו טסות לאיטליה =
// --- nach (אחרי) ---
אחרי בית הספר = nach der Schule | nach die Schule | nach dem Schule | seit der Schule
אחרי ארוחת הבוקר = nach dem Frühstück | nach das Frühstück | nach den Frühstück | nach der Frühstück
אחרי שנה = nach einem Jahr | nach ein Jahr | nach einen Jahr | nach einer Jahr
אחריך = nach dir | nach dich | nach du | zu dir
// --- bei, beim ---
הוא גר אצל ההורים שלו = Er wohnt bei seinen Eltern | Er wohnt bei seine Eltern | Er wohnt zu seinen Eltern | Er wohnt bei seinem Eltern
היא גרה אצל סבתא שלה = Sie wohnt bei ihrer Oma | Sie wohnt bei ihre Oma | Sie wohnt bei ihrem Oma | Sie wohnt zu ihrer Oma
אני גר אצל חבר = Ich wohne bei einem Freund | Ich wohne bei einen Freund | Ich wohne bei ein Freund | Ich wohne zu einem Freund || אני גרה אצל חבר =
אני אצל הרופא = Ich bin beim Arzt | Ich bin zum Arzt | Ich bin bei den Arzt | Ich bin bei der Arzt
הוא אצל האופה = Er ist beim Bäcker | Er ist bei Bäcker | Er ist zum Bäcker | Er ist bei den Bäcker
היא אצלי = Sie ist bei mir | Sie ist bei mich | Sie ist zu mir | Sie ist bei ich
הם אצלנו = Sie sind bei uns | Sie sind bei wir | Sie sind zu uns | Sie sind bei unser
אנחנו אצלו = Wir sind bei ihm | Wir sind bei ihn | Wir sind zu ihm | Wir sind bei er
אני אצלה = Ich bin bei ihr | Ich bin bei sie | Ich bin zu ihr | Ich bin bei ihm
// --- seit ---
הוא לומד גרמנית כבר שבוע = Er lernt seit einer Woche Deutsch | Er lernt seit eine Woche Deutsch | Er lernt seit einem Woche Deutsch | Er lernt seit einer Wochen Deutsch
אנחנו גרים כאן מזה שנתיים = Wir wohnen seit zwei Jahren hier | Wir wohnen seit zwei Jahre hier | Wir wohnen seit zwei Jahr hier | Wir wohnen nach zwei Jahren hier || אנחנו גרות כאן מזה שנתיים =
מאז יום ראשון = seit Sonntag | nach Sonntag | von Sonntag | zu Sonntag
מאז הקיץ = seit dem Sommer | seit den Sommer | seit der Sommer | nach dem Sommer
// --- gegenüber ---
מול בית הספר = gegenüber der Schule | gegenüber die Schule | gegenüber dem Schule | gegenüber den Schule
מול התחנה = gegenüber dem Bahnhof | gegenüber den Bahnhof | gegenüber der Bahnhof | gegenüber das Bahnhof
מול הבית = gegenüber dem Haus | gegenüber das Haus | gegenüber den Haus | gegenüber der Haus

## level-de-accusative-preps
// --- für: זכר, נקבה, סתמי, רבים ---
בשביל האיש = für den Mann | für dem Mann | für der Mann | für die Mann
בשביל האישה = für die Frau | für der Frau | für den Frau | für dem Frau
בשביל הילד = für das Kind | für dem Kind | für den Kind | für der Kind
בשביל החברים = für die Freunde | für den Freunden | für die Freunden | für der Freunde
בשביל חבר = für einen Freund | für einem Freund | für ein Freund | für einer Freund
בשביל חברה = für eine Freundin | für einer Freundin | für einen Freundin | für ein Freundin
בשביל אמא שלי = für meine Mutter | für meiner Mutter | für meinen Mutter | für mein Mutter
בשביל האח שלך = für deinen Bruder | für deinem Bruder | für dein Bruder | für deine Bruder
בשביל ההורים שלנו = für unsere Eltern | für unseren Eltern | für unser Eltern | für unserer Eltern
// --- für mich, für dich … ---
בשבילו = für ihn | für ihm | für er | für sein
בשבילה = für sie | für ihr | für ihn | für ihm
בשבילנו = für uns | für wir | für unser | für euch
בשבילכם = für euch | für ihr | für euer | für uns
בשבילם = für sie | für ihnen | für ihn | für euch
בשבילך (בנימוס) = für Sie | für Ihnen | für dich | für Ihr
זה בשבילי? = Ist das für mich? | Ist das für mir? | Ist das für ich? | Ist das für mein?
המתנה בשבילו = Das Geschenk ist für ihn | Das Geschenk ist für ihm | Das Geschenk ist für er | Das Geschenk ist für sie
הפרחים בשבילך = Die Blumen sind für dich | Die Blumen sind für dir | Die Blumen ist für dich | Die Blumen sind für du
הוא קונה מתנה בשביל אמא שלו = Er kauft ein Geschenk für seine Mutter | Er kauft ein Geschenk für seiner Mutter | Er kauft ein Geschenk für seinen Mutter | Er kauft ein Geschenk für ihre Mutter
תודה על המתנה = Danke für das Geschenk | Danke für dem Geschenk | Danke für den Geschenk | Danke mit dem Geschenk
תודה על המכתב = Danke für den Brief | Danke für dem Brief | Danke für der Brief | Danke für das Brief
// --- ohne ---
בלי המעיל = ohne den Mantel | ohne dem Mantel | ohne der Mantel | ohne das Mantel
בלי התיק = ohne die Tasche | ohne der Tasche | ohne den Tasche | ohne dem Tasche
בלי הספר = ohne das Buch | ohne dem Buch | ohne den Buch | ohne der Buch
בלי הילדים = ohne die Kinder | ohne den Kindern | ohne der Kinder | ohne die Kindern
בלי אבא שלי = ohne meinen Vater | ohne meinem Vater | ohne mein Vater | ohne meine Vater
בלי החברים שלו = ohne seine Freunde | ohne seinen Freunden | ohne seinen Freunde | ohne seiner Freunde
בלעדיי = ohne mich | ohne mir | ohne ich | ohne mein
בלעדיו = ohne ihn | ohne ihm | ohne er | ohne sein
בלעדיה = ohne sie | ohne ihr | ohne ihn | ohne ihm
בלעדינו = ohne uns | ohne wir | ohne unser | ohne euch
בלעדיכם = ohne euch | ohne ihr | ohne euer | ohne uns
בלעדיהם = ohne sie | ohne ihnen | ohne ihn | ohne euch
תה בלי סוכר = Tee ohne Zucker | Tee mit Zucker | Tee für Zucker | Tee ohne Zuckers
היא יוצאת בלי התיק שלה = Sie geht ohne ihre Tasche | Sie geht ohne ihrer Tasche | Sie geht ohne ihren Tasche | Sie geht ohne seine Tasche
הם נוסעים בלעדינו = Sie fahren ohne uns | Sie fahren ohne wir | Sie fahren ohne unser | Sie fahren mit uns
// --- mit (Dativ) או ohne (Akkusativ)? ---
הוא בא עם האח שלו = Er kommt mit seinem Bruder | Er kommt mit seinen Bruder | Er kommt mit sein Bruder | Er kommt ohne seinen Bruder
הוא בא בלי האח שלו = Er kommt ohne seinen Bruder | Er kommt ohne seinem Bruder | Er kommt ohne sein Bruder | Er kommt mit seinem Bruder
היא משחקת עם הילדים = Sie spielt mit den Kindern | Sie spielt mit die Kinder | Sie spielt mit den Kinder | Sie spielt ohne die Kinder
// --- durch ---
דרך העיר = durch die Stadt | durch der Stadt | durch den Stadt | durch dem Stadt
דרך היער = durch den Wald | durch dem Wald | durch der Wald | durch das Wald
דרך החלון = durch das Fenster | durch dem Fenster | durch den Fenster | durch der Fenster
דרך הדלת = durch die Tür | durch der Tür | durch den Tür | durch dem Tür
אני הולך דרך הפארק = Ich gehe durch den Park | Ich gehe durch dem Park | Ich gehe durch der Park | Ich gehe durch das Park || אני הולכת דרך הפארק =
הם נוסעים דרך העיר = Sie fahren durch die Stadt | Sie fahren durch der Stadt | Sie fahren durch den Stadt | Sie fahren durch dem Stadt
הכלב רץ דרך הגן = Der Hund läuft durch den Garten | Der Hund läuft durch dem Garten | Der Hund läuft durch der Garten | Der Hund lauft durch den Garten
// --- gegen ---
גרמניה משחקת נגד איטליה = Deutschland spielt gegen Italien | Deutschland spielt mit Italien | Deutschland spielt für Italien | Deutschland spielt gegen Italiens
אנחנו משחקים נגד הכיתה שלכם = Wir spielen gegen eure Klasse | Wir spielen gegen eurer Klasse | Wir spielen gegen euren Klasse | Wir spielen gegen euer Klasse || אנחנו משחקות נגד הכיתה שלכם =
הוא משחק נגד החבר שלו = Er spielt gegen seinen Freund | Er spielt gegen seinem Freund | Er spielt gegen sein Freund | Er spielt mit seinem Freund
נגדי = gegen mich | gegen mir | gegen ich | gegen mein
נגדנו = gegen uns | gegen wir | gegen unser | gegen euch
הם משחקים נגדכם = Sie spielen gegen euch | Sie spielen gegen ihr | Sie spielen gegen euer | Sie spielen gegen uns
את נגד הרעיון? = Bist du gegen die Idee? | Bist du gegen der Idee? | Bist du gegen den Idee? | Bist du für die Idee?
אנחנו מגיעים בסביבות שש = Wir kommen gegen sechs Uhr | Wir kommen gegen sechs Uhren | Wir kommen für sechs Uhr | Wir kommen seit sechs Uhr || אנחנו מגיעות בסביבות שש =
// --- um (מסביב ל) ---
מסביב לבית = um das Haus | um dem Haus | um den Haus | um der Haus
מסביב לעיר = um die Stadt | um der Stadt | um den Stadt | um dem Stadt
מסביב לפארק = um den Park | um dem Park | um der Park | um das Park
הילדים רצים מסביב לשולחן = Die Kinder laufen um den Tisch | Die Kinder laufen um dem Tisch | Die Kinder laufen um der Tisch | Die Kinder läuft um den Tisch
// --- bis ---
עד יום שני = bis Montag | seit Montag | um Montag | am Montag
עד יולי = bis Juli | seit Juli | im Juli | um Juli
עד היום בערב = bis heute Abend | seit heute Abend | bis gestern Abend | um heute Abend
היא עובדת עד שש = Sie arbeitet bis sechs | Sie arbeitet seit sechs | Sie arbeitet um sechs | Sie arbeitet bis sechsten
משמונה עד ארבע = von acht bis vier | von acht um vier | aus acht bis vier | seit acht bis vier
מיום ראשון עד יום חמישי = von Sonntag bis Donnerstag | seit Sonntag bis Donnerstag | von Sonntag um Donnerstag | aus Sonntag bis Donnerstag
הסרט נמשך עד עשר = Der Film dauert bis zehn | Der Film dauert seit zehn | Der Film dauert um zehn | Der Film dauert durch zehn
אנחנו נוסעים עד וינה = Wir fahren bis Wien | Wir fahren seit Wien | Wir fahren bis Wiens | Wir fahren bis zu Wien || אנחנו נוסעות עד וינה =
עד מתי אתם נשארים? = Bis wann bleibt ihr? | Seit wann bleibt ihr? | Bis wenn bleibt ihr? | Bis wann bleiben ihr?
// --- entlang (אחרי שם העצם) ---
לאורך הרחוב = die Straße entlang | der Straße entlang | den Straße entlang | die Straße entlangen
הוא הולך לאורך הנהר = Er geht den Fluss entlang | Er geht der Fluss entlang | Er geht entlang den Fluss | Er geht den Fluss entlangen
הם רצים לאורך החוף = Sie laufen den Strand entlang | Sie laufen der Strand entlang | Sie laufen das Strand entlang | Sie laufen entlang den Strand

## level-de-two-way-preps
// --- in: Wo? im, in der, in den (Plural) / Wohin? ins, in den, in die ---
החתולה בארון = Die Katze ist im Schrank | Die Katze ist in den Schrank | Die Katze ist ins Schrank | Die Katze ist in der Schrank
החתולה קופצת לארון = Die Katze springt in den Schrank | Die Katze springt im Schrank | Die Katze springt ins Schrank | Die Katze springt in dem Schrank
אמא במטבח = Mama ist in der Küche | Mama ist in die Küche | Mama ist im Küche | Mama ist in den Küche
אמא הולכת למטבח = Mama geht in die Küche | Mama geht in der Küche | Mama geht ins Küche | Mama geht im Küche
הילדים בבית הספר = Die Kinder sind in der Schule | Die Kinder sind in die Schule | Die Kinder sind im Schule | Die Kinder sind in den Schule
הילדים הולכים לבית הספר = Die Kinder gehen in die Schule | Die Kinder gehen in der Schule | Die Kinder gehen ins Schule | Die Kinder gehen im Schule
הם משחקים בחדר = Sie spielen im Zimmer | Sie spielen ins Zimmer | Sie spielen in das Zimmer | Sie spielen in den Zimmer
הם רצים לחדר = Sie laufen ins Zimmer | Sie laufen im Zimmer | Sie laufen in dem Zimmer | Sie laufen in den Zimmer
הספרים בתיקים = Die Bücher sind in den Taschen | Die Bücher sind in die Taschen | Die Bücher sind in der Taschen | Die Bücher sind im Taschen
אנחנו שמים את הספרים בתיקים = Wir legen die Bücher in die Taschen | Wir legen die Bücher in den Taschen | Wir legen die Bücher in der Taschen | Wir liegen die Bücher in die Taschen || אנחנו שמות את הספרים בתיקים =
הם גרים בהרים = Sie wohnen in den Bergen | Sie wohnen in die Berge | Sie wohnen in den Berge | Sie wohnen im Bergen
אני שם את הבקבוק במקרר = Ich stelle die Flasche in den Kühlschrank | Ich stelle die Flasche im Kühlschrank | Ich stelle die Flasche ins Kühlschrank | Ich stehe die Flasche in den Kühlschrank # stellen || אני שמה את הבקבוק במקרר =
אתה (בנימוס) גר בעיר? = Wohnen Sie in der Stadt? | Wohnen Sie in die Stadt? | Wohnen Sie im Stadt? | Wohnt Sie in der Stadt?
אתה (בנימוס) נוסע לעיר? = Fahren Sie in die Stadt? | Fahren Sie in der Stadt? | Fahren Sie ins Stadt? | Fährt Sie in die Stadt?
// --- an: an der, am / an die, ans, an den ---
המנורה תלויה על הקיר = Die Lampe hängt an der Wand | Die Lampe hängt an die Wand | Die Lampe hängt auf der Wand | Die Lampe hängt am Wand
הוא תולה את המנורה על הקיר = Er hängt die Lampe an die Wand | Er hängt die Lampe an der Wand | Er hängt die Lampe auf die Wand | Er hängt die Lampe an den Wand
המעילים תלויים על הקיר = Die Mäntel hängen an der Wand | Die Mäntel hängen an die Wand | Die Mäntel hängen am Wand | Die Mäntel hängt an der Wand
אני יושב ליד החלון = Ich sitze am Fenster | Ich sitze ans Fenster | Ich sitze an den Fenster | Ich sitze auf dem Fenster || אני יושבת ליד החלון =
אנחנו יושבים ליד השולחן = Wir sitzen am Tisch | Wir sitzen an den Tisch | Wir sitzen ans Tisch | Wir sitzen auf dem Tisch || אנחנו יושבות ליד השולחן =
בואו לשולחן! = Kommt an den Tisch! | Kommt am Tisch! | Kommt ans Tisch! | Kommt an dem Tisch!
הוא עומד ליד הדלת = Er steht an der Tür | Er steht an die Tür | Er steht am Tür | Er steht an den Tür
הוא ניגש לדלת = Er geht an die Tür | Er geht an der Tür | Er geht ans Tür | Er geht am Tür
הם נוסעים לים = Sie fahren ans Meer | Sie fahren am Meer | Sie fahren an dem Meer | Sie fahren an den Meer
// --- auf: liegen / legen, stehen / stellen, sitzen / setzen ---
הכוסות עומדות על השולחן = Die Gläser stehen auf dem Tisch | Die Gläser stehen auf den Tisch | Die Gläser stehen auf der Tisch | Die Gläser stellen auf dem Tisch # stehen
היא מעמידה את הכוסות על השולחן = Sie stellt die Gläser auf den Tisch | Sie stellt die Gläser auf dem Tisch | Sie stellt die Gläser auf der Tisch | Sie steht die Gläser auf den Tisch # stellen
הטלפון על המיטה = Das Handy liegt auf dem Bett | Das Handy liegt auf das Bett | Das Handy liegt auf den Bett | Das Handy legt auf dem Bett # liegen
הוא שם את הטלפון על המיטה = Er legt das Handy auf das Bett | Er legt das Handy auf dem Bett | Er legt das Handy auf den Bett | Er liegt das Handy auf das Bett # legen
הספרים מונחים על הכיסאות = Die Bücher liegen auf den Stühlen | Die Bücher liegen auf die Stühle | Die Bücher liegen auf den Stühle | Die Bücher liegen auf der Stühlen
שימו את הספרים על הכיסאות! = Legt die Bücher auf die Stühle! | Legt die Bücher auf den Stühlen! | Legt die Bücher auf der Stühle! | Liegt die Bücher auf die Stühle!
התינוק יושב על הכיסא = Das Baby sitzt auf dem Stuhl | Das Baby sitzt auf den Stuhl | Das Baby sitzt auf der Stuhl | Das Baby setzt auf dem Stuhl # sitzen
אמא מושיבה את התינוק על הכיסא = Mama setzt das Baby auf den Stuhl | Mama setzt das Baby auf dem Stuhl | Mama setzt das Baby auf der Stuhl | Mama sitzt das Baby auf den Stuhl # setzen
החתולה קופצת על הספה = Die Katze springt auf das Sofa | Die Katze springt auf dem Sofa | Die Katze springt auf den Sofa | Die Katze springt auf der Sofa
התיק עומד על הרצפה = Die Tasche steht auf dem Boden | Die Tasche steht auf den Boden | Die Tasche steht auf der Boden | Die Tasche stellt auf dem Boden
הכוס נופלת על הרצפה = Das Glas fällt auf den Boden | Das Glas fällt auf dem Boden | Das Glas fällt auf der Boden | Das Glas fällt auf das Boden
את שוכבת במיטה = Du liegst im Bett | Du liegst ins Bett | Du legst im Bett | Du liegst in den Bett # liegen
אתה שם את המעיל על המיטה = Du legst den Mantel auf das Bett | Du legst den Mantel auf dem Bett | Du liegst den Mantel auf das Bett | Du legst den Mantel auf den Bett # legen
// --- unter, über ---
החתולה יושבת מתחת לשולחן = Die Katze sitzt unter dem Tisch | Die Katze sitzt unter den Tisch | Die Katze sitzt unter der Tisch | Die Katze setzt unter dem Tisch
החתולה רצה אל מתחת לשולחן = Die Katze läuft unter den Tisch | Die Katze läuft unter dem Tisch | Die Katze läuft unter der Tisch | Die Katze läuft unter das Tisch
הנעליים עומדות מתחת לכיסא = Die Schuhe stehen unter dem Stuhl | Die Schuhe stehen unter den Stuhl | Die Schuhe stehen unter der Stuhl | Die Schuhe stellen unter dem Stuhl
הכדור נופל אל מתחת לספה = Der Ball fällt unter das Sofa | Der Ball fällt unter dem Sofa | Der Ball fällt unter den Sofa | Der Ball fällt unter der Sofa
הכלבים ישנים מתחת לעצים = Die Hunde schlafen unter den Bäumen | Die Hunde schlafen unter die Bäume | Die Hunde schlafen unter den Bäume | Die Hunde schlafen unter der Bäumen
התמונה תלויה מעל הספה = Das Bild hängt über dem Sofa | Das Bild hängt über das Sofa | Das Bild hängt über den Sofa | Das Bild hängt auf dem Sofa
הוא תולה את התמונה מעל הספה = Er hängt das Bild über das Sofa | Er hängt das Bild über dem Sofa | Er hängt das Bild über den Sofa | Er hängt das Bild über der Sofa
השעון תלוי מעל הדלת = Die Uhr hängt über der Tür | Die Uhr hängt über die Tür | Die Uhr hängt über dem Tür | Die Uhr hängt über den Tür
אני תולה את השעון מעל הדלת = Ich hänge die Uhr über die Tür | Ich hänge die Uhr über der Tür | Ich hänge die Uhr über den Tür | Ich hänge die Uhr über dem Tür
// --- vor, hinter ---
האוטובוס עומד לפני בית הספר = Der Bus steht vor der Schule | Der Bus steht vor die Schule | Der Bus steht vor dem Schule | Der Bus stellt vor der Schule
הוא מעמיד את האופניים לפני הבית = Er stellt das Fahrrad vor das Haus | Er stellt das Fahrrad vor dem Haus | Er stellt das Fahrrad vor den Haus | Er steht das Fahrrad vor das Haus
האופניים עומדים מאחורי הבית = Das Fahrrad steht hinter dem Haus | Das Fahrrad steht hinter das Haus | Das Fahrrad steht hinter den Haus | Das Fahrrad steht vor dem Haus
הילד עומד מאחורי הדלת = Das Kind steht hinter der Tür | Das Kind steht hinter die Tür | Das Kind steht hinter dem Tür | Das Kind steht hinter den Tür
הילד רץ אל מאחורי הדלת = Das Kind läuft hinter die Tür | Das Kind läuft hinter der Tür | Das Kind läuft hinter den Tür | Das Kind läuft hinter dem Tür
החתולה יושבת מאחורי הארון = Die Katze sitzt hinter dem Schrank | Die Katze sitzt hinter den Schrank | Die Katze sitzt hinter der Schrank | Die Katze sitzt hinter das Schrank
הכדור נופל אל מאחורי הארון = Der Ball fällt hinter den Schrank | Der Ball fällt hinter dem Schrank | Der Ball fällt hinter der Schrank | Der Ball fällt hinter das Schrank
הילדים מחכים לפני הקולנוע = Die Kinder warten vor dem Kino | Die Kinder warten vor das Kino | Die Kinder warten vor den Kino | Die Kinder warten vor der Kino
הם עומדים לפני הבתים = Sie stehen vor den Häusern | Sie stehen vor die Häuser | Sie stehen vor den Häuser | Sie stehen vor der Häusern
אתם עומדים לפני הדלת = Ihr steht vor der Tür | Ihr steht vor die Tür | Ihr stellt vor der Tür | Ihr steht vor dem Tür
// --- neben, zwischen ---
הכיסא עומד ליד המיטה = Der Stuhl steht neben dem Bett | Der Stuhl steht neben das Bett | Der Stuhl steht neben den Bett | Der Stuhl stellt neben dem Bett
אני מעמיד את הכיסא ליד המיטה = Ich stelle den Stuhl neben das Bett | Ich stelle den Stuhl neben dem Bett | Ich stelle den Stuhl neben den Bett | Ich stehe den Stuhl neben das Bett || אני מעמידה את הכיסא ליד המיטה =
התיק עומד ליד הדלת = Die Tasche steht neben der Tür | Die Tasche steht neben die Tür | Die Tasche steht neben dem Tür | Die Tasche steht neben den Tür # neben
שים את התיק ליד הדלת! = Stell die Tasche neben die Tür! | Stell die Tasche neben der Tür! | Stell die Tasche neben den Tür! | Steh die Tasche neben die Tür! # neben
הילדה יושבת בין ההורים = Das Mädchen sitzt zwischen den Eltern | Das Mädchen sitzt zwischen die Eltern | Das Mädchen sitzt zwischen der Eltern | Das Mädchen sitzt zwischen dem Eltern
המפתח מונח בין הספרים = Der Schlüssel liegt zwischen den Büchern | Der Schlüssel liegt zwischen die Bücher | Der Schlüssel liegt zwischen den Bücher | Der Schlüssel legt zwischen den Büchern
הוא שם את הכדור בין הספרים = Er legt den Ball zwischen die Bücher | Er legt den Ball zwischen den Büchern | Er legt den Ball zwischen der Bücher | Er liegt den Ball zwischen die Bücher
הספה עומדת בין הדלת לחלון = Das Sofa steht zwischen der Tür und dem Fenster | Das Sofa steht zwischen die Tür und das Fenster | Das Sofa steht zwischen der Tür und den Fenster | Das Sofa steht zwischen dem Tür und dem Fenster
הכלב שוכב בין הכיסא לשולחן = Der Hund liegt zwischen dem Stuhl und dem Tisch | Der Hund liegt zwischen den Stuhl und den Tisch | Der Hund liegt zwischen der Stuhl und der Tisch | Der Hund legt zwischen dem Stuhl und dem Tisch
// --- Wo? Wohin? ---
איפה מונח המפתח? = Wo liegt der Schlüssel? | Wohin liegt der Schlüssel? | Woher liegt der Schlüssel? | Wo legt der Schlüssel?
לאן אתה שם את המפתח? = Wohin legst du den Schlüssel? | Wo legst du den Schlüssel? | Wohin liegst du den Schlüssel? | Woher legst du den Schlüssel?
לאן אתם הולכים? = Wohin geht ihr? | Wo geht ihr? | Woher geht ihr? | Wohin gehen ihr?
איפה אתם גרים? = Wo wohnt ihr? | Wohin wohnt ihr? | Woher wohnt ihr? | Wo wohnen ihr?
אתם מעמידים את הכיסאות בגינה = Ihr stellt die Stühle in den Garten | Ihr stellt die Stühle im Garten | Ihr stellt die Stühle ins Garten | Ihr steht die Stühle in den Garten # stellen
הכיסאות עומדים בגינה = Die Stühle stehen im Garten | Die Stühle stehen in den Garten | Die Stühle stellen im Garten | Die Stühle stehen in der Garten # stehen

## level-de-perfekt-haben
// --- das Partizip ---
אכל (צורת עבר) = gegessen | geessen | gegesst | geesst # essen
שתה (צורת עבר) = getrunken | getrinkt | getranken | getrunkt # trinken
ראה (צורת עבר) = gesehen | gesieht | gesahen | geseht # sehen
כתב (צורת עבר) = geschrieben | geschreibt | geschreiben | geschriebt # schreiben
קרא (צורת עבר) = gelesen | gelest | geliesen | gelasen # lesen
דיבר (צורת עבר) = gesprochen | gesprecht | gesprachen | gesprochet # sprechen
לקח (צורת עבר) = genommen | genehmt | genommt | genehmen # nehmen
נתן (צורת עבר) = gegeben | gegebt | gegiben | gegaben # geben
ידע (צורת עבר) = gewusst | gewisst | gewissen | geweißt # wissen
חשב (צורת עבר) = gedacht | gedenkt | gedachen | gedenken # denken
הביא (צורת עבר) = gebracht | gebringt | gebrungen | gebrachen # bringen
למד באוניברסיטה (צורת עבר) = studiert | gestudiert | studieren | studiertet # studieren
// --- spielen: alle Personen ---
שיחקת = du hast gespielt | du bist gespielt | du hast gespielen | du habst gespielt # spielen
היא שיחקה = sie hat gespielt | sie ist gespielt | sie hat gespielen | sie haben gespielt # spielen
שיחקנו = wir haben gespielt | wir sind gespielt | wir habt gespielt | wir haben gespielen # spielen
שיחקתם = ihr habt gespielt | ihr hast gespielt | ihr seid gespielt | ihr haben gespielt # spielen
הם שיחקו = sie haben gespielt | sie hat gespielt | sie sind gespielt | sie haben gespielen # spielen
שיחקת (בנימוס) = Sie haben gespielt | Sie habt gespielt | Sie hast gespielt | Sie sind gespielt # spielen
// --- essen: alle Personen ---
אכלת = du hast gegessen | du bist gegessen | du hast geessen | du hat gegessen # essen
הוא אכל = er hat gegessen | er ist gegessen | er hat gegesst | er hast gegessen # essen
אכלנו = wir haben gegessen | wir sind gegessen | wir haben geesst | wir habt gegessen # essen
אכלתם = ihr habt gegessen | ihr hast gegessen | ihr seid gegessen | ihr habt geessen # essen
הם אכלו = sie haben gegessen | sie hat gegessen | sie sind gegessen | sie haben gegesst # essen
אכלת (בנימוס) = Sie haben gegessen | Sie hast gegessen | Sie habt gegessen | Sie sind gegessen # essen
// --- ge…t: andere Personen ---
הוא קנה מכונית = Er hat ein Auto gekauft | Er ist ein Auto gekauft | Er hat ein Auto gekaufen | Er hast ein Auto gekauft
קניתם כרטיסים? = Habt ihr Karten gekauft? | Hast ihr Karten gekauft? | Seid ihr Karten gekauft? | Habt ihr Karten gekaufen?
למדנו גרמנית = Wir haben Deutsch gelernt | Wir sind Deutsch gelernt | Wir haben Deutsch gelernen | Wir habt Deutsch gelernt
עשינו את שיעורי הבית = Wir haben die Hausaufgaben gemacht | Wir sind die Hausaufgaben gemacht | Wir haben die Hausaufgaben gemachen | Wir haben gemacht die Hausaufgaben
מה עשיתם אתמול? = Was habt ihr gestern gemacht? | Was hast ihr gestern gemacht? | Was seid ihr gestern gemacht? | Was habt ihr gestern machen?
היא רקדה = Sie hat getanzt | Sie ist getanzt | Sie hat getanzen | Sie haben getanzt
שאלת את המורה? = Hast du den Lehrer gefragt? | Bist du den Lehrer gefragt? | Hast du den Lehrer gefragen? | Hast du der Lehrer gefragt?
הם שאלו אותי = Sie haben mich gefragt | Sie haben mir gefragt | Sie sind mich gefragt | Sie haben mich gefragen
איפה גרתם? = Wo habt ihr gewohnt? | Wo seid ihr gewohnt? | Wo hast ihr gewohnt? | Wo habt ihr gewohnen?
חיכינו שעה = Wir haben eine Stunde gewartet | Wir sind eine Stunde gewartet | Wir haben eine Stunde gewarten | Wir haben gewartet eine Stunde
שמעת את זה? = Hast du das gehört? | Bist du das gehört? | Hast du das gehören? | Hast du gehört das?
היא בישלה ארוחת ערב = Sie hat das Abendessen gekocht | Sie ist das Abendessen gekocht | Sie hat das Abendessen gekochen | Sie hat gekocht das Abendessen
מה הוא אמר? = Was hat er gesagt? | Was ist er gesagt? | Was hat er gesagen? | Was hat gesagt er?
צחקנו הרבה = Wir haben viel gelacht | Wir sind viel gelacht | Wir haben viel gelachen | Wir haben gelacht viel
הוא שלח לי מכתב = Er hat mir einen Brief geschickt | Er hat mich einen Brief geschickt | Er ist mir einen Brief geschickt | Er hat mir einen Brief geschicken
הם בנו בית = Sie haben ein Haus gebaut | Sie sind ein Haus gebaut | Sie haben ein Haus gebauen | Sie haben gebaut ein Haus
// --- ge…en: andere Personen ---
הוא שתה מים = Er hat Wasser getrunken | Er ist Wasser getrunken | Er hat Wasser getrinkt | Er hat Wasser getranken
שתיתם מיץ = Ihr habt Saft getrunken | Ihr hast Saft getrunken | Ihr seid Saft getrunken | Ihr habt Saft getrinkt
ראינו את הסרט = Wir haben den Film gesehen | Wir sind den Film gesehen | Wir haben den Film gesieht | Wir haben der Film gesehen
ראיתם את אנה? = Habt ihr Anna gesehen? | Hast ihr Anna gesehen? | Seid ihr Anna gesehen? | Habt ihr Anna gesieht?
כתבת את המכתב? = Hast du den Brief geschrieben? | Hast du den Brief geschreibt? | Bist du den Brief geschrieben? | Hast du der Brief geschrieben?
הם כתבו לנו = Sie haben uns geschrieben | Sie haben uns geschreibt | Sie sind uns geschrieben | Sie haben uns geschriebt
קראת את הספר? = Hast du das Buch gelesen? | Hast du das Buch gelest? | Bist du das Buch gelesen? | Hast du gelesen das Buch?
הוא דיבר עם המורה = Er hat mit dem Lehrer gesprochen | Er hat mit dem Lehrer gesprecht | Er ist mit dem Lehrer gesprochen | Er hat mit den Lehrer gesprochen
דיברתם גרמנית? = Habt ihr Deutsch gesprochen? | Hast ihr Deutsch gesprochen? | Habt ihr Deutsch gesprecht? | Seid ihr Deutsch gesprochen?
הם לקחו את האוטובוס = Sie haben den Bus genommen | Sie haben der Bus genommen | Sie sind den Bus genommen | Sie haben den Bus genehmt
נתת לה את הספר? = Hast du ihr das Buch gegeben? | Hast du sie das Buch gegeben? | Hast du ihr das Buch gegebt? | Bist du ihr das Buch gegeben?
ישנת טוב? = Hast du gut geschlafen? | Bist du gut geschlafen? | Hast du gut geschlaft? | Hast du geschlafen gut?
הילדים ישנו = Die Kinder haben geschlafen | Die Kinder sind geschlafen | Die Kinder hat geschlafen | Die Kinder haben geschlaft
עזרנו לו = Wir haben ihm geholfen | Wir haben ihn geholfen | Wir sind ihm geholfen | Wir haben ihm gehelft
מצאת את המפתח? = Hast du den Schlüssel gefunden? | Hast du den Schlüssel gefindet? | Bist du den Schlüssel gefunden? | Hast du der Schlüssel gefunden?
שרנו שיר = Wir haben ein Lied gesungen | Wir haben ein Lied gesingt | Wir haben ein Lied gesangen | Wir sind ein Lied gesungen
ניצחתם? = Habt ihr gewonnen? | Seid ihr gewonnen? | Hast ihr gewonnen? | Habt ihr gewinnt?
לא ידענו את זה = Wir haben das nicht gewusst | Wir haben das nicht gewisst | Wir sind das nicht gewusst | Wir haben das nicht gewissen
מה חשבת? = Was hast du gedacht? | Was hast du gedenkt? | Was bist du gedacht? | Was hast du denken?
הבאתם את הספרים? = Habt ihr die Bücher gebracht? | Habt ihr die Bücher gebringt? | Hast ihr die Bücher gebracht? | Seid ihr die Bücher gebracht?
הספר מצא חן בעיניי = Das Buch hat mir gefallen | Das Buch hat mich gefallen | Das Buch hat mir gefallt | Das Buch hat mir gefällt
// --- ohne ge-: andere Personen ---
היא למדה באוניברסיטה בברלין = Sie hat in Berlin studiert | Sie hat in Berlin gestudiert | Sie ist in Berlin studiert | Sie hat in Berlin studieren
דיברנו בטלפון = Wir haben telefoniert | Wir haben getelefoniert | Wir sind telefoniert | Wir haben telefonieren
תיקנת את האופניים? = Hast du das Fahrrad repariert? | Hast du das Fahrrad gerepariert? | Bist du das Fahrrad repariert? | Hast du das Fahrrad reparieren?
הם צילמו את הילדים = Sie haben die Kinder fotografiert | Sie haben die Kinder gefotografiert | Sie sind die Kinder fotografiert | Sie haben die Kinder fotografieren
ביקרתם את סבא? = Habt ihr Opa besucht? | Habt ihr Opa gebesucht? | Seid ihr Opa besucht? | Hast ihr Opa besucht?
הבנת את השאלה? = Hast du die Frage verstanden? | Hast du die Frage geverstanden? | Hast du die Frage verstehen? | Bist du die Frage verstanden?
הם לא הבינו אותי = Sie haben mich nicht verstanden | Sie haben mir nicht verstanden | Sie sind mich nicht verstanden | Sie haben mich nicht geverstanden
קיבלת את ההודעה שלי? = Hast du meine Nachricht bekommen? | Hast du meine Nachricht gebekommen? | Bist du meine Nachricht bekommen? | Hast du meine Nachricht bekommt?
שכחנו את הכרטיסים = Wir haben die Karten vergessen | Wir haben die Karten gevergessen | Wir sind die Karten vergessen | Wir haben die Karten vergesst
מה סיפרת לו? = Was hast du ihm erzählt? | Was hast du ihn erzählt? | Was hast du ihm geerzählt? | Was bist du ihm erzählt?
שילמתם? = Habt ihr bezahlt? | Habt ihr gebezahlt? | Seid ihr bezahlt? | Hast ihr bezahlt?
מי פתח את החלון? = Wer hat das Fenster geöffnet? | Wer ist das Fenster geöffnet? | Wer hat das Fenster geöffnen? | Wen hat das Fenster geöffnet?
// --- Sie, nicht ---
ראית (בנימוס) את הסרט? = Haben Sie den Film gesehen? | Hat Sie den Film gesehen? | Habt Sie den Film gesehen? | Sind Sie den Film gesehen?
מה אמרת (בנימוס)? = Was haben Sie gesagt? | Was habt Sie gesagt? | Was hast Sie gesagt? | Was sind Sie gesagt?
הבנת (בנימוס) אותי? = Haben Sie mich verstanden? | Haben Sie mir verstanden? | Hast Sie mich verstanden? | Sind Sie mich verstanden?
הוא לא עבד אתמול = Er hat gestern nicht gearbeitet | Er ist gestern nicht gearbeitet | Er hat gestern nicht gearbeiten | Er hat gestern nicht arbeitet
לא שמענו כלום = Wir haben nichts gehört | Wir sind nichts gehört | Wir haben nichts gehören | Wir haben kein gehört
עוד לא אכלתם? = Habt ihr noch nicht gegessen? | Hast ihr noch nicht gegessen? | Seid ihr noch nicht gegessen? | Habt ihr noch nicht geessen?

## level-de-perfekt-sein
// --- das Partizip ---
הלך (צורת עבר) = gegangen | gegeht | gegangt | gegehen # gehen
בא (צורת עבר) = gekommen | gekommt | gekamen | kommen # kommen
נסע (צורת עבר) = gefahren | gefahrt | gefährt | gefuhren # fahren
טס (צורת עבר) = geflogen | gefliegt | geflogt | gefliegen # fliegen
נשאר (צורת עבר) = geblieben | gebleibt | gebliebt | gebleiben # bleiben
רץ (צורת עבר) = gelaufen | gelauft | geläuft | gelofen # laufen
הגיע (צורת עבר) = angekommen | geankommen | angekommt | ankommen # ankommen
קם (צורת עבר) = aufgestanden | geaufstanden | aufgesteht | aufgestehen # aufstehen
נרדם (צורת עבר) = eingeschlafen | geeinschlafen | eingeschlaft | einschlafen # einschlafen
התעורר (צורת עבר) = aufgewacht | geaufwacht | aufgewachen | aufwacht # aufwachen
נפל (צורת עבר) = gefallen | gefallt | gefällt | gefielen # fallen
עבר דירה (צורת עבר) = umgezogen | geumzogen | umgezieht | umgeziehen # umziehen
היה (צורת עבר) = gewesen | gewest | geseid | gesein # sein
נהיה (צורת עבר) = geworden | gewerdet | gewordet | gewerden # werden
התקשר (צורת עבר) = angerufen | geanrufen | angeruft | anrufen # anrufen
התחיל (צורת עבר) = angefangen | geanfangen | angefangt | anfangen # anfangen
// --- gehen: alle Personen ---
הלכת = du bist gegangen | du hast gegangen | du bist gegeht | du bist gegangt # gehen
הוא הלך = er ist gegangen | er hat gegangen | er ist gegeht | er bist gegangen # gehen
הלכנו = wir sind gegangen | wir haben gegangen | wir seid gegangen | wir sind gegeht # gehen
הלכתם = ihr seid gegangen | ihr habt gegangen | ihr sind gegangen | ihr seid gegangt # gehen
הם הלכו = sie sind gegangen | sie haben gegangen | sie ist gegangen | sie sind gegeht # gehen
הלכת (בנימוס) = Sie sind gegangen | Sie haben gegangen | Sie seid gegangen | Sie bist gegangen # gehen
// --- kommen, fahren ---
באתי = ich bin gekommen | ich habe gekommen | ich bin gekommt | ich bist gekommen # kommen
הוא בא = er ist gekommen | er hat gekommen | er ist gekommt | er bist gekommen # kommen
באנו = wir sind gekommen | wir haben gekommen | wir seid gekommen | wir sind gekommt # kommen
באתם = ihr seid gekommen | ihr habt gekommen | ihr sind gekommen | ihr seid gekommt # kommen
הם באו = sie sind gekommen | sie haben gekommen | sie ist gekommen | sie sind gekommt # kommen
נסעתי = ich bin gefahren | ich habe gefahren | ich bin gefahrt | ich bist gefahren # fahren
נסעת = du bist gefahren | du hast gefahren | du bist gefahrt | du bin gefahren # fahren
נסענו = wir sind gefahren | wir haben gefahren | wir sind gefahrt | wir seid gefahren # fahren
הם נסעו = sie sind gefahren | sie haben gefahren | sie ist gefahren | sie sind gefährt # fahren
// --- fliegen, bleiben, laufen ---
טסתי = ich bin geflogen | ich habe geflogen | ich bin gefliegt | ich bin geflogt # fliegen
טסת = du bist geflogen | du hast geflogen | du bist gefliegt | du bin geflogen # fliegen
הוא טס = er ist geflogen | er hat geflogen | er ist gefliegt | er bist geflogen # fliegen
הם טסו = sie sind geflogen | sie haben geflogen | sie ist geflogen | sie sind geflogt # fliegen
נשארת = du bist geblieben | du hast geblieben | du bist gebleibt | du bist gebliebt # bleiben
היא נשארה = sie ist geblieben | sie hat geblieben | sie ist gebleibt | sie sind geblieben # bleiben
נשארתם = ihr seid geblieben | ihr habt geblieben | ihr sind geblieben | ihr seid gebleibt # bleiben
הם נשארו = sie sind geblieben | sie haben geblieben | sie ist geblieben | sie sind gebliebt # bleiben
רצתי = ich bin gelaufen | ich habe gelaufen | ich bin gelauft | ich bin geläuft # laufen
הוא רץ = er ist gelaufen | er hat gelaufen | er ist gelauft | er bist gelaufen # laufen
רצנו = wir sind gelaufen | wir haben gelaufen | wir seid gelaufen | wir sind geläuft # laufen
// --- trennbare Verben mit sein ---
הגעת = du bist angekommen | du hast angekommen | du bist geankommen | du bist angekommt # ankommen
היא הגיעה = sie ist angekommen | sie hat angekommen | sie ist geankommen | sie ist angekommt # ankommen
הגענו = wir sind angekommen | wir haben angekommen | wir sind geankommen | wir seid angekommen # ankommen
הוא קם = er ist aufgestanden | er hat aufgestanden | er ist geaufstanden | er ist aufgesteht # aufstehen
קמנו = wir sind aufgestanden | wir haben aufgestanden | wir sind aufgesteht | wir seid aufgestanden # aufstehen
קמתם = ihr seid aufgestanden | ihr habt aufgestanden | ihr sind aufgestanden | ihr seid geaufstanden # aufstehen
הוא נרדם = er ist eingeschlafen | er hat eingeschlafen | er ist geeinschlafen | er ist eingeschlaft # einschlafen
הילדים נרדמו = Die Kinder sind eingeschlafen | Die Kinder haben eingeschlafen | Die Kinder ist eingeschlafen | Die Kinder sind geeinschlafen # einschlafen
התעוררתי = ich bin aufgewacht | ich habe aufgewacht | ich bin geaufwacht | ich bin aufgewachen # aufwachen
התעוררנו = wir sind aufgewacht | wir haben aufgewacht | wir sind geaufwacht | wir seid aufgewacht # aufwachen
נפלתי = ich bin gefallen | ich habe gefallen | ich bin gefallt | ich bin gefällt # fallen
הם נפלו = sie sind gefallen | sie haben gefallen | sie ist gefallen | sie sind gefallt # fallen
הם עברו דירה = sie sind umgezogen | sie haben umgezogen | sie sind geumzogen | sie sind umgezieht # umziehen
עליתי לאוטובוס = Ich bin in den Bus eingestiegen | Ich habe in den Bus eingestiegen | Ich bin in den Bus geeinstiegen | Ich bin in den Bus eingesteigt
ירדנו מהאוטובוס = Wir sind aus dem Bus ausgestiegen | Wir haben aus dem Bus ausgestiegen | Wir sind aus dem Bus ausgesteigt | Wir sind aus den Bus ausgestiegen
האוטובוס יצא לדרך = Der Bus ist abgefahren | Der Bus hat abgefahren | Der Bus ist geabfahren | Der Bus ist abgefahrt # abfahren
גדלתי בחיפה = Ich bin in Haifa aufgewachsen | Ich habe in Haifa aufgewachsen | Ich bin in Haifa aufgewachst | Ich bin in Haifa geaufwachsen # aufwachsen
// --- sein, werden, wachsen, passieren ---
הייתי בבית = Ich bin zu Hause gewesen | Ich habe zu Hause gewesen | Ich bin zu Hause gewest | Ich bin zu Hause geseid # sein, Perfekt
היינו בפארק = Wir sind im Park gewesen | Wir haben im Park gewesen | Wir sind im Park gewest | Wir seid im Park gewesen # sein, Perfekt
היית בברלין? = Bist du in Berlin gewesen? | Hast du in Berlin gewesen? | Bist du in Berlin gewest? | Bist du in Berlin geseid? # sein, Perfekt
נהייתי חולה = Ich bin krank geworden | Ich habe krank geworden | Ich bin krank gewordet | Ich bin krank gewerdet # werden
היא נהייתה רופאה = Sie ist Ärztin geworden | Sie hat Ärztin geworden | Sie ist Ärztin gewordet | Sie ist Ärztin gewerdet # werden
הילדים גדלו = Die Kinder sind gewachsen | Die Kinder haben gewachsen | Die Kinder sind gewachst | Die Kinder ist gewachsen # wachsen, Perfekt
לא קרה כלום = Es ist nichts passiert | Es hat nichts passiert | Es ist nichts gepassiert | Es ist nichts passieren # passieren
// --- Fragen, nicht, Sie ---
מתי באתם? = Wann seid ihr gekommen? | Wann habt ihr gekommen? | Wann ihr seid gekommen? | Wann seid ihr gekommt?
לאן נסעת? = Wohin bist du gefahren? | Wohin hast du gefahren? | Wohin du bist gefahren? | Wohin bist du gefahrt?
למה נשארתם בבית? = Warum seid ihr zu Hause geblieben? | Warum habt ihr zu Hause geblieben? | Warum ihr seid zu Hause geblieben? | Warum seid ihr zu Hause gebleibt?
הוא לא נסע = Er ist nicht gefahren | Er hat nicht gefahren | Er ist gefahren nicht | Er nicht ist gefahren
לא נשארנו = Wir sind nicht geblieben | Wir haben nicht geblieben | Wir sind geblieben nicht | Wir sind nicht gebleibt
נסעת (בנימוס) ברכבת? = Sind Sie mit dem Zug gefahren? | Haben Sie mit dem Zug gefahren? | Seid Sie mit dem Zug gefahren? | Sind Sie mit dem Zug gefahrt?
מתי הגעת (בנימוס)? = Wann sind Sie angekommen? | Wann haben Sie angekommen? | Wann seid Sie angekommen? | Wann sind Sie geankommen?
// --- trennbare Verben mit haben ---
עשינו קניות = Wir haben eingekauft | Wir sind eingekauft | Wir haben geeinkauft | Wir haben einkauft # einkaufen
הוא התקשר אליי = Er hat mich angerufen | Er ist mich angerufen | Er hat mir angerufen | Er hat mich geanrufen # anrufen
צפיתם בטלוויזיה? = Habt ihr ferngesehen? | Seid ihr ferngesehen? | Habt ihr gefernsehen? | Habt ihr ferngeseht? # fernsehen
הזמנתי את החברים שלי = Ich habe meine Freunde eingeladen | Ich bin meine Freunde eingeladen | Ich habe meine Freunde geeinladen | Ich habe meine Freunde eingeladet # einladen
מה הבאתם? = Was habt ihr mitgebracht? | Was seid ihr mitgebracht? | Was habt ihr gemitbracht? | Was habt ihr mitgebringt? # mitbringen

## level-de-reflexive
// --- sich waschen: alle Personen ---
אתה מתרחץ = du wäschst dich | du wäschst dir | du wäschst sich | du waschst dich # sich waschen
הוא מתרחץ = er wäscht sich | er wäscht ihn | er wäscht ihm | er wascht sich # sich waschen
אנחנו מתרחצים = wir waschen uns | wir waschen sich | wir waschen euch | wir waschen unser # sich waschen || אנחנו מתרחצות =
אתם מתרחצים עכשיו = Ihr wascht euch jetzt | Ihr wascht sich jetzt | Ihr wascht uns jetzt | Ihr wäscht euch jetzt # sich waschen
הם מתרחצים = sie waschen sich | sie waschen ihnen | sie waschen euch | sie wäscht sich # sich waschen
אתה (בנימוס) מתרחץ = Sie waschen sich | Sie waschen Ihnen | Sie waschen Sie | Sie wäscht sich # sich waschen
// --- sich anziehen, sich umziehen ---
אני מתלבש = ich ziehe mich an | ich ziehe mir an | ich anziehe mich | ich ziehe sich an # sich anziehen || אני מתלבשת =
היא מתלבשת = sie zieht sich an | sie zieht ihr an | sie anzieht sich | sie zieht sie an # sich anziehen
אתם מתלבשים = ihr zieht euch an | ihr zieht sich an | ihr anzieht euch | ihr zieht uns an # sich anziehen
הם מתלבשים = sie ziehen sich an | sie ziehen ihnen an | sie anziehen sich | sie ziehen euch an # sich anziehen
אני מחליף בגדים = ich ziehe mich um | ich ziehe mir um | ich umziehe mich | ich ziehe sich um # sich umziehen || אני מחליפה בגדים =
היא מחליפה בגדים = sie zieht sich um | sie zieht ihr um | sie umzieht sich | sie zieht sie um # sich umziehen
// --- sich setzen, sich beeilen ---
אני מתיישב = ich setze mich | ich setze mir | ich sitze mich | ich setze sich # sich setzen || אני מתיישבת =
אתה מתיישב = du setzt dich | du setzt sich | du sitzt dich | du setzt dir # sich setzen
אנחנו מתיישבים = wir setzen uns | wir setzen sich | wir sitzen uns | wir setzen euch # sich setzen || אנחנו מתיישבות =
הם מתיישבים = sie setzen sich | sie setzen ihnen | sie sitzen sich | sie setzt sich # sich setzen
אני ממהר = ich beeile mich | ich beeile mir | ich beeile sich | ich beeilt mich # sich beeilen || אני ממהרת =
אתה ממהר = du beeilst dich | du beeilst sich | du beeilst dir | du beeilt dich # sich beeilen
אנחנו ממהרים = wir beeilen uns | wir beeilen sich | wir beeilen euch | wir beeilt uns # sich beeilen || אנחנו ממהרות =
אתם ממהרים = ihr beeilt euch | ihr beeilt sich | ihr beeilt uns | ihr beeilen euch # sich beeilen
הם ממהרים = sie beeilen sich | sie beeilen ihnen | sie beeilen euch | sie beeilt sich # sich beeilen
// --- sich freuen, sich erinnern, sich fühlen ---
אני שמח = ich freue mich | ich freue mir | ich freue sich | ich freut mich # sich freuen || אני שמחה =
אתה שמח? = Freust du dich? | Freust du sich? | Freust du dir? | Freut du dich? # sich freuen
הוא שמח = er freut sich | er freut ihn | er freut ihm | er freut mich # sich freuen
אתם שמחים = ihr freut euch | ihr freut sich | ihr freut uns | ihr freuen euch # sich freuen
הם שמחים = sie freuen sich | sie freuen ihnen | sie freut sich | sie freuen euch # sich freuen
אני זוכר = ich erinnere mich | ich erinnere mir | ich erinnere sich | ich erinnert mich # sich erinnern || אני זוכרת =
הוא זוכר = er erinnert sich | er erinnert ihn | er erinnert ihm | er erinnere sich # sich erinnern
אנחנו זוכרים = wir erinnern uns | wir erinnern sich | wir erinnern euch | wir erinnert uns # sich erinnern || אנחנו זוכרות =
הם זוכרים = sie erinnern sich | sie erinnern ihnen | sie erinnert sich | sie erinnern euch # sich erinnern
הוא מרגיש רע = Er fühlt sich schlecht | Er fühlt ihn schlecht | Er fühlt ihm schlecht | Er fühlt mich schlecht # sich fühlen
אנחנו מרגישים טוב = Wir fühlen uns gut | Wir fühlen sich gut | Wir fühlen euch gut | Wir fühlt uns gut # sich fühlen || אנחנו מרגישות טוב =
איך אתם מרגישים? = Wie fühlt ihr euch? | Wie fühlt ihr sich? | Wie fühlen ihr euch? | Wie fühlt euch ihr?
איך אתה (בנימוס) מרגיש? = Wie fühlen Sie sich? | Wie fühlen Sie Ihnen? | Wie fühlt Sie sich? | Wie fühlen sich Sie?
// --- sich entschuldigen, sich langweilen, sich ärgern, sich ausruhen ---
אתה מתנצל = du entschuldigst dich | du entschuldigst sich | du entschuldigst dir | du entschuldigt dich # sich entschuldigen
אנחנו מתנצלים = wir entschuldigen uns | wir entschuldigen sich | wir entschuldigen euch | wir entschuldigt uns # sich entschuldigen || אנחנו מתנצלות =
הם מתנצלים = sie entschuldigen sich | sie entschuldigen ihnen | sie entschuldigt sich | sie entschuldigen euch # sich entschuldigen
אתה משתעמם? = Langweilst du dich? | Langweilst du sich? | Langweilst du dir? | Langweilt du dich? # sich langweilen
הוא משתעמם = er langweilt sich | er langweilt ihn | er langweilt ihm | er langweile sich # sich langweilen
אנחנו משתעממים = wir langweilen uns | wir langweilen sich | wir langweilen euch | wir langweilt uns # sich langweilen || אנחנו משתעממות =
אני כועס = ich ärgere mich | ich ärgere mir | ich ärgere sich | ich ärgert mich # sich ärgern || אני כועסת =
היא כועסת = sie ärgert sich | sie ärgert ihr | sie ärgern sich | sie ärgert euch # sich ärgern
אני נח = ich ruhe mich aus | ich ruhe mir aus | ich ausruhe mich | ich ruhe sich aus # sich ausruhen || אני נחה =
אתה נח = du ruhst dich aus | du ruhst sich aus | du ausruhst dich | du ruhst dir aus # sich ausruhen
הם נחים = sie ruhen sich aus | sie ruhen ihnen aus | sie ausruhen sich | sie ruhen euch aus # sich ausruhen
// --- sich duschen, sich vorstellen, sich kämmen, sich treffen, sich interessieren ---
אני מתקלח = ich dusche mich | ich dusche mir | ich dusche sich | ich duscht mich # sich duschen || אני מתקלחת =
הוא מתקלח = er duscht sich | er duscht ihn | er duscht ihm | er dusche sich # sich duschen
אני מציג את עצמי = ich stelle mich vor | ich stelle sich vor | ich vorstelle mich | ich stelle dich vor # sich vorstellen || אני מציגה את עצמי =
אנחנו מציגים את עצמנו = wir stellen uns vor | wir stellen sich vor | wir vorstellen uns | wir stellen unser vor # sich vorstellen || אנחנו מציגות את עצמנו =
אני מסתרק = ich kämme mich | ich kämme sich | ich kämme dich | ich kämmt mich # sich kämmen || אני מסתרקת =
אני נפגש עם חברים = Ich treffe mich mit Freunden | Ich treffe mir mit Freunden | Ich treffe mich mit Freunde | Ich treffe sich mit Freunden # sich treffen || אני נפגשת עם חברים =
הם נפגשים בפארק = Sie treffen sich im Park | Sie treffen ihnen im Park | Sie treffen sich in den Park | Sie treffen euch im Park # sich treffen
אתה מתעניין בספורט? = Interessierst du dich für Sport? | Interessierst du dir für Sport? | Interessierst du dich an Sport? | Interessierst du sich für Sport?
הם מתעניינים במוזיקה = Sie interessieren sich für Musik | Sie interessieren ihnen für Musik | Sie interessieren sich an Musik | Sie interessieren euch für Musik
// --- Dativ: mir, dir, sich, uns, euch ---
אתה רוחץ ידיים = Du wäschst dir die Hände | Du wäschst dich die Hände | Du wäschst sich die Hände | Du waschst dir die Hände
היא רוחצת ידיים = Sie wäscht sich die Hände | Sie wäscht sie die Hände | Sie wascht sich die Hände | Sie wäscht sich der Hände
אנחנו רוחצים ידיים = Wir waschen uns die Hände | Wir waschen sich die Hände | Wir waschen unser die Hände | Wir waschen uns der Hände || אנחנו רוחצות ידיים =
אני מצחצח שיניים = Ich putze mir die Zähne | Ich putze mich die Zähne | Ich putze sich die Zähne | Ich putze mir der Zähne || אני מצחצחת שיניים =
אנחנו מצחצחים שיניים = Wir putzen uns die Zähne | Wir putzen sich die Zähne | Wir putzen uns der Zähne | Wir putzt uns die Zähne || אנחנו מצחצחות שיניים =
אתם מצחצחים שיניים = Ihr putzt euch die Zähne | Ihr putzt sich die Zähne | Ihr putzen euch die Zähne | Ihr putzt euch der Zähne
הילדים מצחצחים שיניים = Die Kinder putzen sich die Zähne | Die Kinder putzen ihnen die Zähne | Die Kinder putzt sich die Zähne | Die Kinder putzen sich der Zähne
אתה מוריד את המעיל = Du ziehst dir den Mantel aus | Du ziehst dich den Mantel aus | Du ziehst sich den Mantel aus | Du ausziehst dir den Mantel
היא מסרקת את השיער = Sie kämmt sich die Haare | Sie kämmt sie die Haare | Sie kämmt sich der Haare | Sie kämmen sich die Haare
// --- Perfekt: immer haben ---
התרחצתי = ich habe mich gewaschen | ich bin mich gewaschen | ich habe mir gewaschen | ich habe mich gewascht # sich waschen
התלבשת? = Hast du dich angezogen? | Bist du dich angezogen? | Hast du dir angezogen? | Hast du dich angeziehen? # sich anziehen
הוא התלבש = er hat sich angezogen | er ist sich angezogen | er hat ihn angezogen | er hat sich geanzogen # sich anziehen
התיישבתי = ich habe mich gesetzt | ich bin mich gesetzt | ich habe mir gesetzt | ich habe mich gesessen # sich setzen
מיהרנו = wir haben uns beeilt | wir sind uns beeilt | wir haben sich beeilt | wir haben uns gebeeilt # sich beeilen
מיהרתם = ihr habt euch beeilt | ihr seid euch beeilt | ihr habt sich beeilt | ihr habt euch gebeeilt # sich beeilen
הם שמחו = sie haben sich gefreut | sie sind sich gefreut | sie haben ihnen gefreut | sie haben sich gefreuen # sich freuen
התנצלתי = ich habe mich entschuldigt | ich bin mich entschuldigt | ich habe mir entschuldigt | ich habe mich geentschuldigt # sich entschuldigen
השתעממתי = ich habe mich gelangweilt | ich bin mich gelangweilt | ich habe mir gelangweilt | ich habe mich langgeweilt # sich langweilen
הוא התקלח = er hat sich geduscht | er ist sich geduscht | er hat ihn geduscht | er hat sich geduschen # sich duschen
נפגשתם? = Habt ihr euch getroffen? | Seid ihr euch getroffen? | Habt ihr sich getroffen? | Habt ihr euch getrefft? # sich treffen
הם נפגשו = sie haben sich getroffen | sie sind sich getroffen | sie haben ihnen getroffen | sie haben sich getrefft # sich treffen
נחנו = wir haben uns ausgeruht | wir sind uns ausgeruht | wir haben sich ausgeruht | wir haben uns geausruht # sich ausruhen
הוא כעס = er hat sich geärgert | er ist sich geärgert | er hat ihn geärgert | er hat sich geärgern # sich ärgern
צחצחת שיניים? = Hast du dir die Zähne geputzt? | Hast du dich die Zähne geputzt? | Bist du dir die Zähne geputzt? | Hast du dir die Zähne geputzen?
היא רחצה ידיים = Sie hat sich die Hände gewaschen | Sie hat sie die Hände gewaschen | Sie ist sich die Hände gewaschen | Sie hat sich die Hände gewascht

## level-de-subordinate
// --- weil: andere Personen ---
כי אתה עייף = weil du müde bist | weil du bist müde | weil bist du müde | weil du müde sein # weil
כי היא חולה = weil sie krank ist | weil sie ist krank | weil ist sie krank | weil sie krank sein # weil
כי אנחנו רעבים = weil wir Hunger haben | weil wir haben Hunger | weil haben wir Hunger | weil wir Hunger hat # weil || כי אנחנו רעבות =
כי אתם מאחרים = weil ihr zu spät kommt | weil ihr kommt zu spät | weil kommt ihr zu spät | weil ihr zu spät kommen # weil
כי אין להם זמן = weil sie keine Zeit haben | weil sie haben keine Zeit | weil haben sie keine Zeit | weil sie keine Zeit hat # weil
// --- weil + Modalverb, trennbare Verben ---
כי הוא רוצה לישון = weil er schlafen will | weil er will schlafen | weil will er schlafen | weil er schlafen wollen # weil
כי אנחנו צריכים ללמוד = weil wir lernen müssen | weil wir müssen lernen | weil müssen wir lernen | weil wir lernen muss # weil || כי אנחנו צריכות ללמוד =
כי את לא יכולה לבוא = weil du nicht kommen kannst | weil du kannst nicht kommen | weil du nicht kannst kommen | weil du nicht kommen können # weil
כי אסור לו לצאת = weil er nicht ausgehen darf | weil er darf nicht ausgehen | weil er nicht darf ausgehen | weil er nicht ausgehen dürfen # weil
כי הוא קם מאוחר = weil er spät aufsteht | weil er steht spät auf | weil er spät steht auf | weil er spät aufstehen # weil
כי היא מתקשרת אליי = weil sie mich anruft | weil sie ruft mich an | weil sie mich ruft an | weil sie mich anrufen # weil
// --- weil + Perfekt ---
כי כבר אכלתי = weil ich schon gegessen habe | weil ich habe schon gegessen | weil ich schon habe gegessen | weil ich schon gegessen bin # weil
כי לא ישנת טוב = weil du nicht gut geschlafen hast | weil du hast nicht gut geschlafen | weil du nicht gut hast geschlafen | weil du nicht gut geschlafen bist # weil
כי הם הגיעו מאוחר = weil sie spät angekommen sind | weil sie sind spät angekommen | weil sie spät angekommen haben | weil sie spät sind angekommen # weil
כי נשארנו בבית = weil wir zu Hause geblieben sind | weil wir sind zu Hause geblieben | weil wir zu Hause geblieben haben | weil wir zu Hause sind geblieben # weil
הוא לומד הרבה כי הוא רוצה להיות רופא = Er lernt viel, weil er Arzt werden will | Er lernt viel, weil er will Arzt werden | Er lernt viel, weil will er Arzt werden | Er lernt viel, weil er Arzt werden wollen # weil
אנחנו נשארים בבית כי יורד גשם = Wir bleiben zu Hause, weil es regnet | Wir bleiben zu Hause, weil regnet es | Wir bleiben zu Hause, weil es regnen | Wir bleiben zu Hause, ob es regnet # weil || אנחנו נשארות בבית כי יורד גשם =
היא שמחה כי יש לה חופש = Sie freut sich, weil sie Ferien hat | Sie freut sich, weil sie hat Ferien | Sie freut sich, weil hat sie Ferien | Sie freut sich, weil sie Ferien haben # weil
// --- dass ---
אני יודע שאתה צודק = Ich weiß, dass du recht hast | Ich weiß, dass du hast recht | Ich weiß, dass hast du recht | Ich weiß, dass du recht haben # dass || אני יודעת שאתה צודק =
הם אומרים שהם רעבים = Sie sagen, dass sie Hunger haben | Sie sagen, dass sie haben Hunger | Sie sagen, dass haben sie Hunger | Sie sagen, dass sie Hunger hat # dass
אני חושב שאתם צודקים = Ich glaube, dass ihr recht habt | Ich glaube, dass ihr habt recht | Ich glaube, dass habt ihr recht | Ich glaube, dass ihr recht haben # glauben || אני חושבת שאתם צודקים =
אני מקווה שאתם באים = Ich hoffe, dass ihr kommt | Ich hoffe, dass kommt ihr | Ich hoffe, dass ihr kommen | Ich hoffe, ob ihr kommt # dass
היא יודעת שאנחנו מחכים = Sie weiß, dass wir warten | Sie weiß, dass warten wir | Sie weiß, dass wir wartet | Sie weiß, dass wir warte # dass || היא יודעת שאנחנו מחכות =
אני שמח שבאת = Ich freue mich, dass du gekommen bist | Ich freue mich, dass du bist gekommen | Ich freue mich, dass du gekommen hast | Ich freue mich, dass bist du gekommen # dass || אני שמחה שבאת =
הוא אומר שהוא שכח את הספר = Er sagt, dass er das Buch vergessen hat | Er sagt, dass er hat das Buch vergessen | Er sagt, dass er das Buch vergessen ist | Er sagt, dass er das Buch hat vergessen # dass
אני יודע שאני חייב ללמוד = Ich weiß, dass ich lernen muss | Ich weiß, dass ich muss lernen | Ich weiß, dass muss ich lernen | Ich weiß, dass ich lernen müssen # dass || אני יודעת שאני חייבת ללמוד =
אמא אומרת שמותר לנו לשחק = Mama sagt, dass wir spielen dürfen | Mama sagt, dass wir dürfen spielen | Mama sagt, dass dürfen wir spielen | Mama sagt, dass wir spielen darf # dass
חבל שאתה לא יכול לבוא = Schade, dass du nicht kommen kannst | Schade, dass du kannst nicht kommen | Schade, dass du nicht kannst kommen | Schade, dass du nicht kommen können # dass
זה טוב שהם כאן = Es ist gut, dass sie hier sind | Es ist gut, dass sie sind hier | Es ist gut, dass sind sie hier | Es ist gut, dass sie hier seid # dass
// --- wenn ---
אם אתה רוצה = wenn du willst | wenn willst du | wenn du wollen | wenn du wollst
אם יש לכם זמן = wenn ihr Zeit habt | wenn ihr habt Zeit | wenn habt ihr Zeit | wenn ihr Zeit haben
כשהוא בא, אנחנו אוכלים = Wenn er kommt, essen wir | Wenn er kommt, wir essen | Wenn kommt er, essen wir | Wenn er kommen, essen wir || כשהוא בא, אנחנו אוכלות =
אם את עייפה, לכי לישון! = Wenn du müde bist, geh schlafen! | Wenn du bist müde, geh schlafen! | Wenn bist du müde, geh schlafen! | Ob du müde bist, geh schlafen!
כשהם משחקים, הם שמחים = Wenn sie spielen, sind sie froh | Wenn sie spielen, sie sind froh | Wenn spielen sie, sind sie froh | Wenn sie spielt, sind sie froh
אם אנחנו יכולים, אנחנו עוזרים = Wenn wir können, helfen wir | Wenn wir können, wir helfen | Wenn können wir, helfen wir | Wenn wir kann, helfen wir || אם אנחנו יכולות, אנחנו עוזרות =
אם אתה רוצה לבוא, תתקשר! = Wenn du kommen willst, ruf an! | Wenn du willst kommen, ruf an! | Wenn willst du kommen, ruf an! | Ob du kommen willst, ruf an!
כשיש שמש, אנחנו הולכים לפארק = Wenn die Sonne scheint, gehen wir in den Park | Wenn die Sonne scheint, wir gehen in den Park | Wenn scheint die Sonne, gehen wir in den Park | Wenn die Sonne scheint, gehen wir im Park || כשיש שמש, אנחנו הולכות לפארק =
// --- ob ---
אני לא יודע אם היא בבית = Ich weiß nicht, ob sie zu Hause ist | Ich weiß nicht, wenn sie zu Hause ist | Ich weiß nicht, ob sie ist zu Hause | Ich weiß nicht, ob ist sie zu Hause # ob || אני לא יודעת אם היא בבית =
הוא שואל אם אתה בא = Er fragt, ob du kommst | Er fragt, wenn du kommst | Er fragt, ob kommst du | Er fragt, ob du kommen # ob
אתה יודע אם הם באים? = Weißt du, ob sie kommen? | Weißt du, wenn sie kommen? | Weißt du, ob kommen sie? | Weißt du, ob sie kommst? # ob
אני שואל אם מותר לי לשחק = Ich frage, ob ich spielen darf | Ich frage, ob ich darf spielen | Ich frage, wenn ich spielen darf | Ich frage, ob darf ich spielen # ob || אני שואלת אם מותר לי לשחק =
אני לא יודע אם הוא התקשר = Ich weiß nicht, ob er angerufen hat | Ich weiß nicht, ob er hat angerufen | Ich weiß nicht, ob er angerufen ist | Ich weiß nicht, wenn er angerufen hat # ob || אני לא יודעת אם הוא התקשר =
היא שואלת אם אכלתם = Sie fragt, ob ihr gegessen habt | Sie fragt, ob ihr habt gegessen | Sie fragt, ob ihr gegessen seid | Sie fragt, wenn ihr gegessen habt # ob
אתה יודע אם הרכבת כבר הגיעה? = Weißt du, ob der Zug schon angekommen ist? | Weißt du, ob der Zug ist schon angekommen? | Weißt du, ob der Zug schon angekommen hat? | Weißt du, wenn der Zug schon angekommen ist? # ob
// --- obwohl ---
למרות שיורד גשם, הם משחקים = Obwohl es regnet, spielen sie | Obwohl es regnet, sie spielen | Obwohl regnet es, spielen sie | Weil es regnet, spielen sie
היא באה למרות שאין לה זמן = Sie kommt, obwohl sie keine Zeit hat | Sie kommt, obwohl sie hat keine Zeit | Sie kommt, weil sie keine Zeit hat | Sie kommt, obwohl hat sie keine Zeit
אנחנו שוחים למרות שהמים קרים = Wir schwimmen, obwohl das Wasser kalt ist | Wir schwimmen, obwohl das Wasser ist kalt | Wir schwimmen, weil das Wasser kalt ist | Wir schwimmen, obwohl ist das Wasser kalt || אנחנו שוחות למרות שהמים קרים =
למרות שאני עייף, אני לומד = Obwohl ich müde bin, lerne ich | Obwohl ich müde bin, ich lerne | Obwohl ich bin müde, lerne ich | Weil ich müde bin, lerne ich || למרות שאני עייפה, אני לומדת =
למרות שהוא חייב ללמוד, הוא משחק = Obwohl er lernen muss, spielt er | Obwohl er muss lernen, spielt er | Obwohl er lernen muss, er spielt | Obwohl er lernen müssen, spielt er
למרות שאכלנו, אנחנו רעבים = Obwohl wir gegessen haben, haben wir Hunger | Obwohl wir haben gegessen, haben wir Hunger | Obwohl wir gegessen haben, wir haben Hunger | Obwohl wir gegessen sind, haben wir Hunger || למרות שאכלנו, אנחנו רעבות =
// --- als, damit ---
כשבאת, אכלנו = Als du gekommen bist, haben wir gegessen | Wenn du gekommen bist, haben wir gegessen | Als du bist gekommen, haben wir gegessen | Als du gekommen bist, wir haben gegessen # einmal
אני נותן לך כסף כדי שתקנה לחם = Ich gebe dir Geld, damit du Brot kaufst | Ich gebe dir Geld, damit du kaufst Brot | Ich gebe dir Geld, damit kaufst du Brot | Ich gebe dir Geld, damit du Brot kaufen || אני נותנת לך כסף כדי שתקנה לחם =
// --- wo, wann, was, warum, wie ---
אתה יודע איפה הם גרים? = Weißt du, wo sie wohnen? | Weißt du, wo wohnen sie? | Weißt du, wohin sie wohnen? | Weißt du, wo sie wohnst?
אני לא יודע מתי היא באה = Ich weiß nicht, wann sie kommt | Ich weiß nicht, wann kommt sie | Ich weiß nicht, wenn sie kommt | Ich weiß nicht, wann sie kommst || אני לא יודעת מתי היא באה =
תגיד לי מה אתם רוצים = Sag mir, was ihr wollt | Sag mir, was wollt ihr | Sag mir, was ihr wollen | Sag mir, wo ihr wollt
הוא שואל למה אנחנו צוחקים = Er fragt, warum wir lachen | Er fragt, warum lachen wir | Er fragt, weil wir lachen | Er fragt, warum wir lacht || הוא שואל למה אנחנו צוחקות =
אני לא יודע מה היא אמרה = Ich weiß nicht, was sie gesagt hat | Ich weiß nicht, was sie hat gesagt | Ich weiß nicht, was hat sie gesagt | Ich weiß nicht, was sie gesagt ist || אני לא יודעת מה היא אמרה =
אתה יודע איך קוראים לו? = Weißt du, wie er heißt? | Weißt du, wie heißt er? | Weißt du, was er heißt? | Weißt du, wie er heißen?

## level-de-adj-definite
// --- Nominativ: der/die/das …e, Plural …en ---
האיש הזקן = der alte Mann | der alter Mann | der alten Mann | die alte Mann
המעיל החם = der warme Mantel | der warmer Mantel | der warmen Mantel | das warme Mantel
היום הארוך = der lange Tag | der langer Tag | der langen Tag | die lange Tag
השמלה האדומה = das rote Kleid | das rotes Kleid | das roten Kleid | die rote Kleid
התיק הכבד = die schwere Tasche | die schweren Tasche | die schwerer Tasche | der schwere Tasche
השאלה הטובה = die gute Frage | die guten Frage | die guter Frage | das gute Frage
הרחוב הארוך = die lange Straße | die langen Straße | die langer Straße | der lange Straße
החדר הגדול = das große Zimmer | das großes Zimmer | das großen Zimmer | der große Zimmer
המשחק החדש = das neue Spiel | das neues Spiel | das neuen Spiel | der neue Spiel
הספרים הישנים = die alten Bücher | die alte Bücher | die alter Bücher | der alten Bücher
הכלבים הגדולים = die großen Hunde | die große Hunde | die großer Hunde | der großen Hunde
הבתים היפים = die schönen Häuser | die schöne Häuser | die schönes Häuser | das schönen Häuser
האיש הזקן ישן = Der alte Mann schläft | Der alter Mann schläft | Der alten Mann schläft | Der Mann alte schläft
השמלה האדומה יקרה = Das rote Kleid ist teuer | Das rotes Kleid ist teuer | Das rote Kleid ist teure | Die rote Kleid ist teuer
המורה החדשה נחמדה = Die neue Lehrerin ist nett | Die neuen Lehrerin ist nett | Die neue Lehrerin ist nette | Die neuer Lehrerin ist nett
הנעליים החדשות יפות = Die neuen Schuhe sind schön | Die neue Schuhe sind schön | Die neuen Schuhe sind schöne | Die neuen Schuhe ist schön
איפה הכדור האדום? = Wo ist der rote Ball? | Wo ist der roter Ball? | Wo ist den roten Ball? | Wo ist das rote Ball?
הדירה הקטנה זולה = Die kleine Wohnung ist billig | Die kleinen Wohnung ist billig | Die kleine Wohnung ist billige | Der kleine Wohnung ist billig
// --- Akkusativ: den …en, die …e, das …e, die …en ---
את האיש הזקן = den alten Mann | den alte Mann | der alte Mann | dem alten Mann
את המעיל החם = den warmen Mantel | den warme Mantel | der warme Mantel | dem warmen Mantel
את השולחן הישן = den alten Tisch | den alte Tisch | der alte Tisch | das alte Tisch
את התפוח הירוק = den grünen Apfel | den grüne Apfel | der grüne Apfel | dem grünen Apfel
את האישה הצעירה = die junge Frau | die jungen Frau | den jungen Frau | der jungen Frau
את התיק הכבד = die schwere Tasche | die schweren Tasche | den schweren Tasche | der schweren Tasche
את הבית הקטן = das kleine Haus | den kleinen Haus | das kleinen Haus | dem kleinen Haus
את הספר המעניין = das interessante Buch | den interessanten Buch | das interessanten Buch | das interessantes Buch
את הפרחים האדומים = die roten Blumen | die rote Blumen | den roten Blumen | der roten Blumen
את הכלבים הגדולים = die großen Hunde | die große Hunde | den großen Hunden | den großen Hunde
אני לובש את המעיל החם = Ich trage den warmen Mantel | Ich trage den warme Mantel | Ich trage der warme Mantel | Ich trage dem warmen Mantel || אני לובשת את המעיל החם =
היא קוראת את הספר הישן = Sie liest das alte Buch | Sie liest das alten Buch | Sie liest den alten Buch | Sie liest das altes Buch
אנחנו מבקרים את הסבתא הנחמדה = Wir besuchen die nette Oma | Wir besuchen die netten Oma | Wir besuchen der netten Oma | Wir besuchen den netten Oma || אנחנו מבקרות את הסבתא הנחמדה =
הוא פותח את הדלת הגדולה = Er öffnet die große Tür | Er öffnet die großen Tür | Er öffnet der großen Tür | Er öffnet den großen Tür
אתה רואה את הבתים היפים? = Siehst du die schönen Häuser? | Siehst du die schöne Häuser? | Siehst du den schönen Häuser? | Siehst du die schönen Häusern?
הם אוכלים את העוגה הטעימה = Sie essen den leckeren Kuchen | Sie essen den leckere Kuchen | Sie essen der leckere Kuchen | Sie essen dem leckeren Kuchen
את מכירה את המורה החדש? = Kennst du den neuen Lehrer? | Kennst du den neue Lehrer? | Kennst du der neue Lehrer? | Kennst du dem neuen Lehrer?
אני קונה את החולצה הכחולה = Ich kaufe das blaue Hemd | Ich kaufe das blauen Hemd | Ich kaufe den blauen Hemd | Ich kaufe die blaue Hemd # das Hemd
// --- Dativ: dem/der/den …en ---
עם האיש הזקן = mit dem alten Mann | mit dem alte Mann | mit den alten Mann | mit dem altem Mann
עם החבר הטוב = mit dem guten Freund | mit dem gute Freund | mit den guten Freund | mit dem gutem Freund
אצל האישה הזקנה = bei der alten Frau | bei der alte Frau | bei die alte Frau | bei dem alten Frau
בעיר היפה = in der schönen Stadt | in der schöne Stadt | in die schöne Stadt | in dem schönen Stadt
בחדר הגדול = im großen Zimmer | im große Zimmer | im großem Zimmer | im großes Zimmer
עם המכונית החדשה = mit dem neuen Auto | mit dem neue Auto | mit das neue Auto | mit der neuen Auto
עם החברים הטובים = mit den guten Freunden | mit den guten Freunde | mit die guten Freunde | mit den gute Freunden
אחרי היום הארוך = nach dem langen Tag | nach dem lange Tag | nach den langen Tag | nach der langen Tag
מהעיר הגדולה = aus der großen Stadt | aus der große Stadt | aus die große Stadt | aus dem großen Stadt
עם הנעליים החדשות = mit den neuen Schuhen | mit den neuen Schuhe | mit die neuen Schuhe | mit den neue Schuhen
על השולחן הקטן (איפה?) = auf dem kleinen Tisch | auf den kleinen Tisch | auf dem kleine Tisch | auf dem kleinem Tisch
על השולחן הקטן (לאן?) = auf den kleinen Tisch | auf dem kleinen Tisch | auf den kleine Tisch | auf der kleinen Tisch
אני משחק עם הכלב הקטן = Ich spiele mit dem kleinen Hund | Ich spiele mit dem kleine Hund | Ich spiele mit den kleinen Hund | Ich spiele mit dem kleinem Hund || אני משחקת עם הכלב הקטן =
היא עוזרת לילדים הקטנים = Sie hilft den kleinen Kindern | Sie hilft den kleinen Kinder | Sie hilft die kleinen Kinder | Sie hilft den kleine Kindern
הוא נותן לאישה הזקנה את הספר = Er gibt der alten Frau das Buch | Er gibt der alte Frau das Buch | Er gibt die alte Frau das Buch | Er gibt dem alten Frau das Buch
אנחנו גרים בבית הישן = Wir wohnen im alten Haus | Wir wohnen im alte Haus | Wir wohnen im altem Haus | Wir wohnen in das alte Haus || אנחנו גרות בבית הישן =
החתולה ישנה בארון הגדול = Die Katze schläft im großen Schrank | Die Katze schläft im große Schrank | Die Katze schläft in den großen Schrank | Die Katze schläft im großem Schrank
המכונית שייכת לאיש הצעיר = Das Auto gehört dem jungen Mann | Das Auto gehört den jungen Mann | Das Auto gehört dem junge Mann | Das Auto gehört der junge Mann
אני נוסע עם האוטובוס הישן = Ich fahre mit dem alten Bus | Ich fahre mit dem alte Bus | Ich fahre mit den alten Bus | Ich fahre mit dem altem Bus || אני נוסעת עם האוטובוס הישן =
הספרים מונחים על השולחן הקטן = Die Bücher liegen auf dem kleinen Tisch | Die Bücher liegen auf den kleinen Tisch | Die Bücher liegen auf dem kleine Tisch | Die Bücher liegen auf dem kleinem Tisch

## level-de-adj-indefinite
// --- ein + Adjektiv (Nominativ) ---
איש זקן = ein alter Mann | ein alte Mann | ein alten Mann | ein altes Mann
שולחן גדול = ein großer Tisch | ein große Tisch | ein großes Tisch | ein großen Tisch
אישה צעירה = eine junge Frau | eine junger Frau | ein junge Frau | eine jungen Frau
עיר יפה = eine schöne Stadt | eine schöner Stadt | ein schöne Stadt | eine schönen Stadt
מכונית חדשה = ein neues Auto | ein neue Auto | ein neuer Auto | eine neue Auto
ילדה קטנה = ein kleines Mädchen | eine kleine Mädchen | ein kleine Mädchen | ein kleiner Mädchen
חתול שחור = eine schwarze Katze | eine schwarzer Katze | ein schwarze Katze | eine schwarzen Katze
חדר קטן = ein kleines Zimmer | ein kleiner Zimmer | ein kleine Zimmer | ein kleinen Zimmer
חברים טובים = gute Freunde | guten Freunde | guter Freunde | gutes Freunde
ספרים ישנים = alte Bücher | alten Bücher | alter Bücher | altes Bücher
// --- Akkusativ ---
יש לי אח קטן = Ich habe einen kleinen Bruder | Ich habe einen kleiner Bruder | Ich habe ein kleinen Bruder | Ich habe einen kleine Bruder
יש לי אחות קטנה = Ich habe eine kleine Schwester | Ich habe eine kleinen Schwester | Ich habe einen kleinen Schwester | Ich habe eine kleiner Schwester
יש לנו בית גדול = Wir haben ein großes Haus | Wir haben ein großer Haus | Wir haben einen großen Haus | Wir haben ein große Haus
יש להם ילדים קטנים = Sie haben kleine Kinder | Sie haben kleinen Kinder | Sie haben kleiner Kinder | Sie haben kleines Kinder
אני מחפש תיק שחור = Ich suche eine schwarze Tasche | Ich suche eine schwarzen Tasche | Ich suche einen schwarzen Tasche | Ich suche ein schwarze Tasche || אני מחפשת תיק שחור =
הוא קורא ספר טוב = Er liest ein gutes Buch | Er liest ein guter Buch | Er liest einen guten Buch | Er liest ein gute Buch
היא אוכלת תפוח אדום = Sie isst einen roten Apfel | Sie isst einen roter Apfel | Sie isst ein roten Apfel | Sie isst einen rote Apfel
אנחנו רואים סרט מעניין = Wir sehen einen interessanten Film | Wir sehen einen interessanter Film | Wir sehen ein interessanten Film | Wir sehen einen interessante Film || אנחנו רואות סרט מעניין =
אתה צריך מעיל חדש? = Brauchst du einen neuen Mantel? | Brauchst du einen neuer Mantel? | Brauchst du ein neuen Mantel? | Brauchst du einen neue Mantel?
היא כותבת מכתב ארוך = Sie schreibt einen langen Brief | Sie schreibt einen langer Brief | Sie schreibt ein langen Brief | Sie schreibt einen lange Brief
אני קונה נעליים חדשות = Ich kaufe neue Schuhe | Ich kaufe neuen Schuhe | Ich kaufe neuer Schuhe | Ich kaufe neues Schuhe
// --- kein + Adjektiv ---
אין לי אח גדול = Ich habe keinen großen Bruder | Ich habe kein großer Bruder | Ich habe keinen großer Bruder | Ich habe keine großen Bruder
אין לה שמלה אדומה = Sie hat kein rotes Kleid | Sie hat kein roter Kleid | Sie hat keinen roten Kleid | Sie hat kein rote Kleid
זה לא רעיון טוב = Das ist keine gute Idee | Das ist kein gute Idee | Das ist keine guten Idee | Das ist keine guter Idee
זה לא סרט טוב = Das ist kein guter Film | Das ist kein gute Film | Das ist keinen guten Film | Das ist kein gutes Film
אין לנו ילדים קטנים = Wir haben keine kleinen Kinder | Wir haben keine kleine Kinder | Wir haben kein kleinen Kinder | Wir haben keine kleiner Kinder
הוא לא ילד קטן = Er ist kein kleines Kind | Er ist kein kleiner Kind | Er ist keine kleine Kind | Er ist kein kleine Kind
// --- mein, dein, sein, ihr, unser, euer + Adjektiv ---
הכלב הקטן שלי = mein kleiner Hund | mein kleine Hund | meiner kleiner Hund | mein kleinen Hund
האח הגדול שלך = dein großer Bruder | dein große Bruder | deiner großer Bruder | dein großen Bruder
האחות הגדולה שלו = seine große Schwester | seine großer Schwester | sein große Schwester | seine großen Schwester
הספר החדש שלה = ihr neues Buch | ihr neue Buch | ihre neues Buch | ihr neuer Buch
הדירה החדשה שלנו = unsere neue Wohnung | unsere neuen Wohnung | unser neue Wohnung | unsere neuer Wohnung
החברים הטובים שלי = meine guten Freunde | meine gute Freunde | mein guten Freunde | meine guter Freunde
המורה החדש שלכם = euer neuer Lehrer | euer neue Lehrer | eure neuer Lehrer | euer neuen Lehrer
הילדים הקטנים שלהם = ihre kleinen Kinder | ihre kleine Kinder | ihr kleinen Kinder | ihre kleiner Kinder
אני אוהב את הכלב הקטן שלי = Ich liebe meinen kleinen Hund | Ich liebe mein kleiner Hund | Ich liebe meinen kleiner Hund | Ich liebe meinem kleinen Hund || אני אוהבת את הכלב הקטן שלי =
היא מחפשת את התיק החדש שלה = Sie sucht ihre neue Tasche | Sie sucht ihre neuen Tasche | Sie sucht ihren neuen Tasche | Sie sucht ihr neue Tasche
אתה רואה את הבית החדש שלנו? = Siehst du unser neues Haus? | Siehst du unser neue Haus? | Siehst du unseren neuen Haus? | Siehst du unser neuer Haus?
// --- Dativ ---
עם כלב גדול = mit einem großen Hund | mit einem großer Hund | mit einen großen Hund | mit einem großem Hund
בעיר קטנה = in einer kleinen Stadt | in einer kleine Stadt | in eine kleine Stadt | in einem kleinen Stadt
עם ילד קטן = mit einem kleinen Kind | mit einem kleines Kind | mit einen kleinen Kind | mit einem kleinem Kind
עם חברים טובים = mit guten Freunden | mit gute Freunden | mit guten Freunde | mit guter Freunden
עם אחותי הקטנה = mit meiner kleinen Schwester | mit meiner kleine Schwester | mit meine kleine Schwester | mit meinem kleinen Schwester
בבית החדש שלנו = in unserem neuen Haus | in unserem neues Haus | in unser neues Haus | in unserem neuem Haus
מחבר ותיק = von einem alten Freund | von einem alter Freund | von einen alten Freund | von einem altem Freund
הוא גר בבית גדול = Er wohnt in einem großen Haus | Er wohnt in einem großes Haus | Er wohnt in ein großes Haus | Er wohnt in einem großem Haus
אני נוסע עם חברה טובה = Ich fahre mit einer guten Freundin | Ich fahre mit einer gute Freundin | Ich fahre mit eine gute Freundin | Ich fahre mit einem guten Freundin || אני נוסעת עם חברה טובה =
היא עוזרת לאיש זקן = Sie hilft einem alten Mann | Sie hilft einen alten Mann | Sie hilft einem alter Mann | Sie hilft einem altem Mann
הוא משחק עם הילדים הקטנים שלו = Er spielt mit seinen kleinen Kindern | Er spielt mit seinen kleinen Kinder | Er spielt mit seine kleinen Kinder | Er spielt mit seinen kleine Kindern
// --- ohne Artikel ---
תה חם = heißer Tee | heiße Tee | heißes Tee | heißen Tee
מיץ קר = kalter Saft | kalte Saft | kaltes Saft | kalten Saft
מרק חם = heiße Suppe | heißer Suppe | heißes Suppe | heißen Suppe
אוכל טוב = gutes Essen | gute Essen | guter Essen | guten Essen
תפוחים אדומים = rote Äpfel | roten Äpfel | roter Äpfel | rotes Äpfel
מזג אוויר יפה = schönes Wetter | schöne Wetter | schöner Wetter | schönen Wetter
עם מים קרים = mit kaltem Wasser | mit kaltes Wasser | mit kalter Wasser | mit kalten Wasser
אני שותה מיץ קר = Ich trinke kalten Saft | Ich trinke kalter Saft | Ich trinke kalte Saft | Ich trinke kaltes Saft
היא קונה לחם טרי = Sie kauft frisches Brot | Sie kauft frische Brot | Sie kauft frischer Brot | Sie kauft frischen Brot
אנחנו אוכלים מרק חם = Wir essen heiße Suppe | Wir essen heißer Suppe | Wir essen heißes Suppe | Wir essen heißen Suppe || אנחנו אוכלות מרק חם =

## level-de-comparison
// --- Komparativ: -er ---
קר יותר = kälter | kalter | mehr kalt | am kältesten
יפה יותר = schöner | schönerer | mehr schön | am schönsten
קצר יותר = kürzer | kurzer | mehr kurz | am kürzesten
חזק יותר = stärker | starker | mehr stark | am stärksten
חדש יותר = neuer | neuerer | mehr neu | am neuesten
קשה יותר = schwerer | schwererer | mehr schwer | am schwersten
קל יותר = leichter | leichterer | mehr leicht | am leichtesten
מעניין יותר = interessanter | mehr interessant | interessanterer | am interessantesten
לאט יותר = langsamer | langsamerer | mehr langsam | am langsamsten
מאוחר יותר = später | spater | mehr spät | am spätesten
מוקדם יותר = früher | fruher | mehr früh | am frühesten
פחות = weniger | wenigerer | wenig | am wenigsten
יותר (כמות) = mehr | vieler | mehrer | am meisten
// --- Superlativ: am …sten ---
הכי גדול = am größten | am großten | am größesten | am meisten groß
הכי מהיר = am schnellsten | am schnellesten | am schnellste | schneller
הכי צעיר = am jüngsten | am jungsten | am jüngesten | am jüngste
הכי ארוך = am längsten | am langsten | am längesten | länger
(הר) הכי גבוה = am höchsten | am hochsten | am höhesten | am höhsten
הכי קרוב = am nächsten | am nähesten | am nahsten | am nächste
הכי יקר = am teuersten | am teuresten | am teuerste | teurer
הכי זול = am billigsten | am billigesten | am billigste | billiger
הכי קר = am kältesten | am kaltesten | am kältsten | kälter
הכי יפה = am schönsten | am schönesten | am schönste | schöner
הכי קצר = am kürzesten | am kurzesten | am kürzsten | kürzer
הכי חדש = am neuesten | am neueste | am meisten neu | neuer
הכי קל = am leichtesten | am leichtsten | am leichteste | leichter
הכי מעניין = am interessantesten | am interessantsten | am meisten interessant | interessanter
הכי חזק = am stärksten | am starksten | am stärkesten | stärker
// --- als: andere Personen ---
אתה מהיר יותר ממני = Du bist schneller als ich | Du bist schneller wie ich | Du bist mehr schnell als ich | Du bist schneller als mich
היא מבוגרת יותר ממך = Sie ist älter als du | Sie ist alter als du | Sie ist älter wie du | Sie ist älter als dich
אנחנו צעירים יותר מכם = Wir sind jünger als ihr | Wir sind junger als ihr | Wir sind jünger wie ihr | Wir sind jünger als euch || אנחנו צעירות יותר מכם =
הם גבוהים יותר מאיתנו = Sie sind größer als wir | Sie sind großer als wir | Sie sind größer wie wir | Sie sind größer als uns
הכלב מהיר יותר מהחתול = Der Hund ist schneller als die Katze | Der Hund ist schneller als der Katze | Der Hund ist schneller wie die Katze | Der Hund ist mehr schnell als die Katze
העוגה טובה יותר מהלחם = Der Kuchen ist besser als das Brot | Der Kuchen ist guter als das Brot | Der Kuchen ist besser wie das Brot | Der Kuchen ist mehr gut als das Brot
הספר מעניין יותר מהסרט = Das Buch ist interessanter als der Film | Das Buch ist mehr interessant als der Film | Das Buch ist interessanter wie der Film | Das Buch ist interessanter als den Film
המכונית יקרה יותר מהאופניים = Das Auto ist teurer als das Fahrrad | Das Auto ist mehr teuer als das Fahrrad | Das Auto ist teurer wie das Fahrrad | Das Auto ist am teuersten als das Fahrrad
בקיץ חם יותר מאשר בחורף = Im Sommer ist es wärmer als im Winter | Im Sommer ist es warmer als im Winter | Im Sommer ist es wärmer wie im Winter | Im Sommer es ist wärmer als im Winter
// --- so … wie ---
היום חם כמו אתמול = Heute ist es so warm wie gestern | Heute ist es so warm als gestern | Heute ist es so wärmer wie gestern | Heute es ist so warm wie gestern
אתה גבוה כמוני = Du bist so groß wie ich | Du bist so groß als ich | Du bist so größer wie ich | Du bist so groß wie mich
הוא רץ מהר כמו אחיו = Er läuft so schnell wie sein Bruder | Er läuft so schnell als sein Bruder | Er läuft so schneller wie sein Bruder | Er läuft so schnell wie seinen Bruder
הסרט לא טוב כמו הספר = Der Film ist nicht so gut wie das Buch | Der Film ist nicht so gut als das Buch | Der Film ist nicht so besser wie das Buch | Der Film ist nicht so gut wie dem Buch
אנחנו מבוגרים כמוכם = Wir sind so alt wie ihr | Wir sind so alt als ihr | Wir sind so älter wie ihr | Wir sind so alt wie euch || אנחנו מבוגרות כמוכם =
// --- am …sten im Satz, gern / lieber / am liebsten ---
מי הכי מהיר? = Wer ist am schnellsten? | Wer ist am schnellste? | Wer ist schneller? | Wer ist am meisten schnell?
הוא רץ הכי מהר = Er läuft am schnellsten | Er läuft am schnellste | Er läuft schnellsten | Er läuft mehr schnell
בחורף הכי קר = Im Winter ist es am kältesten | Im Winter ist es am kaltesten | Im Winter ist es am kälteste | Im Winter es ist am kältesten
איזו עיר הכי יפה? = Welche Stadt ist am schönsten? | Welche Stadt ist am schönste? | Welche Stadt ist schöner? | Welche Stadt ist am meisten schön?
הוא מעדיף לשחק כדורגל = Er spielt lieber Fußball | Er spielt gerner Fußball | Er spielt mehr gern Fußball | Er spielt am lieber Fußball
היא הכי אוהבת לשתות מיץ = Sie trinkt am liebsten Saft | Sie trinkt am gernsten Saft | Sie trinkt am liebste Saft | Sie trinkt lieber Saft
הם הכי אוהבים לשחק בחוץ = Sie spielen am liebsten draußen | Sie spielen am gernsten draußen | Sie spielen am liebste draußen | Sie spielen lieber draußen
// --- der größte: Superlativ vor dem Nomen ---
הכלב הכי גדול = der größte Hund | der größeste Hund | der am größten Hund | der größere Hund
האחות הכי צעירה = die jüngste Schwester | die jungste Schwester | die jüngere Schwester | die am jüngsten Schwester
הבית הכי ישן = das älteste Haus | das altste Haus | das ältere Haus | das am ältesten Haus
המכונית הכי מהירה = das schnellste Auto | das schnelleste Auto | das schnellere Auto | das am schnellsten Auto
היום הכי יפה = der schönste Tag | der schöneste Tag | der schönere Tag | der am schönsten Tag
החברה הכי טובה שלי = meine beste Freundin | meine besten Freundin | meine gutste Freundin | meine bessere Freundin
הספרים הכי טובים = die besten Bücher | die beste Bücher | die gutesten Bücher | die besseren Bücher
השיעור הכי מעניין = der interessanteste Unterricht | der interessantste Unterricht | der interessantere Unterricht | der am interessantesten Unterricht
זה ההר הכי גבוה בארץ = Das ist der höchste Berg im Land | Das ist der hochste Berg im Land | Das ist der höhere Berg im Land | Das ist der höchsten Berg im Land
// --- Komparativ vor dem Nomen ---
אח צעיר יותר = ein jüngerer Bruder | ein jünger Bruder | ein jungerer Bruder | ein mehr junger Bruder
אחות מבוגרת יותר = eine ältere Schwester | eine älter Schwester | eine altere Schwester | eine mehr alte Schwester
בית גדול יותר = ein größeres Haus | ein größer Haus | ein großeres Haus | ein mehr großes Haus
ספר טוב יותר = ein besseres Buch | ein besser Buch | ein guteres Buch | ein mehr gutes Buch
יום יפה יותר = ein schönerer Tag | ein schöner Tag | ein schöneres Tag | ein mehr schöner Tag
אני רוצה מכונית זולה יותר = Ich will ein billigeres Auto | Ich will ein billiger Auto | Ich will ein billigere Auto | Ich will ein mehr billiges Auto
יש לך תיק קטן יותר? = Hast du eine kleinere Tasche? | Hast du eine kleiner Tasche? | Hast du einen kleineren Tasche? | Hast du eine mehr kleine Tasche?
אנחנו מחפשים דירה זולה יותר = Wir suchen eine billigere Wohnung | Wir suchen eine billiger Wohnung | Wir suchen einen billigeren Wohnung | Wir suchen eine mehr billige Wohnung || אנחנו מחפשות דירה זולה יותר =

## level-de-praeteritum
// --- war: alle Personen ---
היא הייתה = sie war | sie wart | sie warst | sie waren # sein, Präteritum
הם היו = sie waren | sie war | sie wart | sie wären # sein, Präteritum
היית (בנימוס) = Sie waren | Sie wart | Sie warst | Sie war # sein, Präteritum
היינו בבית = Wir waren zu Hause | Wir war zu Hause | Wir wart zu Hause | Wir wären zu Hause # Präteritum
איפה הייתם? = Wo wart ihr? | Wo waren ihr? | Wo warst ihr? | Wo seid ihr? # Präteritum
הם היו עייפים = Sie waren müde | Sie wart müde | Sie wären müde | Sie warten müde # Präteritum
// --- hatte: alle Personen ---
היה לו = er hatte | er hattet | er hat | er hätte # haben, Präteritum
היה לכם = ihr hattet | ihr hatten | ihr hattest | ihr hättet # haben, Präteritum
היה להם = sie hatten | sie hatte | sie hattet | sie hätten # haben, Präteritum
היה לך (בנימוס) = Sie hatten | Sie hattet | Sie hattest | Sie hätten # haben, Präteritum
היה לך זמן? = Hattest du Zeit? | Hattet du Zeit? | Hast du Zeit? | Hättest du Zeit? # Präteritum
היה להם כלב = Sie hatten einen Hund | Sie hattet einen Hund | Sie hätten einen Hund | Sie hatten ein Hund # Präteritum
// --- können, müssen ---
יכולת = du konntest | du könntest | du konntet | du kanntest # können, Präteritum
היא לא יכלה לבוא = Sie konnte nicht kommen | Sie könnte nicht kommen | Sie kann nicht kommen | Sie konntet nicht kommen # Präteritum
יכולנו = wir konnten | wir könnten | wir konnte | wir kannten # können, Präteritum
הם יכלו = sie konnten | sie könnten | sie konnte | sie kannten # können, Präteritum
היית צריך לחכות = Du musstest warten | Du müsstest warten | Du musstet warten | Du musst warten # Präteritum
היא הייתה צריכה ללכת = Sie musste gehen | Sie müsste gehen | Sie musst gehen | Sie mussten gehen # Präteritum
היינו צריכים לחכות = Wir mussten warten | Wir müssten warten | Wir musste warten | Wir musstet warten # Präteritum || היינו צריכות לחכות =
הייתם צריכים לעבוד? = Musstet ihr arbeiten? | Müsstet ihr arbeiten? | Musstest ihr arbeiten? | Mussten ihr arbeiten? # Präteritum
הם היו צריכים ללמוד = Sie mussten lernen | Sie müssten lernen | Sie musste lernen | Sie musstet lernen # Präteritum
// --- wollen, dürfen, sollen ---
רציתי = ich wollte | ich will | ich wolltet | ich wöllte # wollen, Präteritum
הוא רצה לשחק = Er wollte spielen | Er will spielen | Er wolltet spielen | Er wollte gespielt # Präteritum
רציתם לבוא? = Wolltet ihr kommen? | Wolltest ihr kommen? | Wollt ihr kommen? | Wollten ihr kommen? # Präteritum
הם רצו לאכול = Sie wollten essen | Sie wollen essen | Sie wollte essen | Sie wolltet essen # Präteritum
היה מותר לי = ich durfte | ich dürfte | ich darf | ich durftet # dürfen, Präteritum
היה מותר לך לשחק? = Durftest du spielen? | Dürftest du spielen? | Darfst du spielen? | Durftet du spielen? # Präteritum
היה מותר לנו להישאר = Wir durften bleiben | Wir dürften bleiben | Wir dürfen bleiben | Wir durfte bleiben # Präteritum
לא היה מותר להם לצאת = Sie durften nicht ausgehen | Sie dürften nicht ausgehen | Sie dürfen nicht ausgehen | Sie durfte nicht ausgehen # Präteritum
הייתי אמור לחכות = Ich sollte warten | Ich soll warten | Ich solltet warten | Ich sollte gewartet # sollen, Präteritum || הייתי אמורה לחכות =
היית אמור להתקשר = Du solltest anrufen | Du sollst anrufen | Du solltet anrufen | Du solltest anruft # sollen, Präteritum
הם היו אמורים לבוא = Sie sollten kommen | Sie sollen kommen | Sie sollte kommen | Sie solltet kommen # sollen, Präteritum
// --- regelmäßige Verben: -te ---
אמרתי = ich sagte | ich sagt | ich sagten | ich sage # sagen, Präteritum
אמרת = du sagtest | du sagst | du sagtet | du sagte # sagen, Präteritum
עשית = du machtest | du machst | du machtet | du machte # machen, Präteritum
הם עשו = sie machten | sie machen | sie machte | sie machtet # machen, Präteritum
שיחקנו = wir spielten | wir spielen | wir spielte | wir spieltet # spielen, Präteritum
שיחקתם = ihr spieltet | ihr spielt | ihr spielten | ihr spieltest # spielen, Präteritum
עבדתי = ich arbeitete | ich arbeite | ich arbeitte | ich arbeiteten # arbeiten, Präteritum
הם עבדו = sie arbeiteten | sie arbeiten | sie arbeitete | sie arbeitten # arbeiten, Präteritum
הוא גר = er wohnte | er wohnt | er wohntet | er wohnten # wohnen, Präteritum
קנינו = wir kauften | wir kaufen | wir kaufte | wir kauftet # kaufen, Präteritum
// --- gehen, kommen, sehen, geben ---
הלכת = du gingst | du gehtest | du ging | du gangst # gehen, Präteritum
הוא הלך = er ging | er gehte | er gingt | er gang # gehen, Präteritum
הם הלכו = sie gingen | sie gehten | sie ging | sie gangen # gehen, Präteritum
באתי = ich kam | ich kommte | ich kamte | ich kame # kommen, Präteritum
באת = du kamst | du kommtest | du kam | du kamt # kommen, Präteritum
באנו = wir kamen | wir kommten | wir kam | wir kamt # kommen, Präteritum
ראית = du sahst | du sehtest | du sah | du siehst # sehen, Präteritum
הוא ראה = er sah | er sehte | er saht | er sieht # sehen, Präteritum
ראינו = wir sahen | wir sehten | wir sah | wir sehen # sehen, Präteritum
נתתי = ich gab | ich gebte | ich gabte | ich gebe # geben, Präteritum
הם נתנו = sie gaben | sie gebten | sie gab | sie geben # geben, Präteritum
// --- fahren, finden, nehmen, wissen, stehen, sitzen, laufen ---
נסעתי = ich fuhr | ich fahrte | ich fuhrte | ich fahre # fahren, Präteritum
נסענו = wir fuhren | wir fahrten | wir fuhr | wir fahren # fahren, Präteritum
מצאתי = ich fand | ich findete | ich fandte | ich finde # finden, Präteritum
לקחתי = ich nahm | ich nehmte | ich nahmte | ich nehme # nehmen, Präteritum
הם לקחו = sie nahmen | sie nehmten | sie nahm | sie nehmen # nehmen, Präteritum
ידעתי = ich wusste | ich wisste | ich weißte | ich wüsste # wissen, Präteritum
הוא ידע = er wusste | er wusstet | er weißte | er wüsste # wissen, Präteritum
עמדתי = ich stand | ich stehte | ich standte | ich stande # stehen, Präteritum
הוא ישב = er saß | er sitzte | er saßt | er sitzt # sitzen, Präteritum
רצתי = ich lief | ich laufte | ich liefte | ich laufe # laufen, Präteritum
// --- essen, trinken, schreiben, lesen, sprechen, denken ---
אכלנו = wir aßen | wir essten | wir aß | wir essen # essen, Präteritum
שתיתי = ich trank | ich trinkte | ich trankte | ich trinke # trinken, Präteritum
כתבתי = ich schrieb | ich schreibte | ich schriebte | ich schreibe # schreiben, Präteritum
קראתי = ich las | ich leste | ich laste | ich lese # lesen, Präteritum
הוא דיבר = er sprach | er sprechte | er spracht | er spricht # sprechen, Präteritum
חשבתי = ich dachte | ich denkte | ich dachtete | ich dächte # denken, Präteritum
// --- trennbare Verben ---
הוא התחיל = er fing an | er anfing | er fangte an | er fängt an # anfangen, Präteritum
קמתי = ich stand auf | ich aufstand | ich stehte auf | ich stehe auf # aufstehen, Präteritum
היא התקשרה = sie rief an | sie anrief | sie rufte an | sie ruft an # anrufen, Präteritum
הגענו בשמונה = Wir kamen um acht an | Wir ankamen um acht | Wir kommten um acht an | Wir kamen an um acht # ankommen, Präteritum

## level-de-future-zu
// --- werden + Infinitiv: alle Personen ---
אני אלמד = ich werde lernen | ich wird lernen | ich werde lerne | ich werde gelernt # werden
אתה תלמד = du wirst lernen | du werdest lernen | du wirst lernst | du wird lernen # werden
הוא ילמד = er wird lernen | er werdet lernen | er wird lernt | er wirst lernen # werden
אנחנו נלמד = wir werden lernen | wir wird lernen | wir werdet lernen | wir werden lernt # werden
אתם תלמדו = ihr werdet lernen | ihr werden lernen | ihr wird lernen | ihr werdet lernt # werden
הם ילמדו = sie werden lernen | sie wird lernen | sie werdet lernen | sie werden gelernt # werden
אתה (בנימוס) תלמד = Sie werden lernen | Sie wird lernen | Sie werdet lernen | Sie wirst lernen # werden
אני אסע לברלין = Ich werde nach Berlin fahren | Ich wird nach Berlin fahren | Ich werde nach Berlin fahre | Ich werde fahren nach Berlin # werden
אתה תיסע ברכבת = Du wirst mit dem Zug fahren | Du wird mit dem Zug fahren | Du wirst mit dem Zug fährst | Du werdest mit dem Zug fahren # werden
היא תיסע מחר = Sie wird morgen fahren | Sie werdet morgen fahren | Sie wird morgen fährt | Sie wirst morgen fahren # werden
אנחנו ניסע לים = Wir werden ans Meer fahren | Wir wird ans Meer fahren | Wir werden ans Meer fahrt | Wir werden am Meer fahren # werden
אתם תיסעו? = Werdet ihr fahren? | Werden ihr fahren? | Wird ihr fahren? | Werdet ihr fahrt? # werden
הם ייסעו הביתה = Sie werden nach Hause fahren | Sie wird nach Hause fahren | Sie werdet nach Hause fahren | Sie werden nach Hause gefahren # werden
הוא יעזור לנו = Er wird uns helfen | Er wird uns hilft | Er werdet uns helfen | Er wird uns geholfen # werden
יהיה קר = Es wird kalt sein | Es wird kalt ist | Es werdet kalt sein | Es wird sein kalt # werden
אתם תהיו עייפים = Ihr werdet müde sein | Ihr werden müde sein | Ihr werdet müde seid | Ihr wird müde sein # werden
יהיה לנו זמן = Wir werden Zeit haben | Wir wird Zeit haben | Wir werden Zeit hat | Wir werden haben Zeit # werden
מתי תבואו? = Wann werdet ihr kommen? | Wann werden ihr kommen? | Wann werdet ihr kommt? | Wann ihr werdet kommen? # werden
מה הם יגידו? = Was werden sie sagen? | Was werdet sie sagen? | Was werden sie sagt? | Was sie werden sagen? # werden
היא לא תבוא = Sie wird nicht kommen | Sie wird kommen nicht | Sie werdet nicht kommen | Sie wird nicht kommt # werden
מחר נקום מוקדם = Morgen werden wir früh aufstehen | Morgen wir werden früh aufstehen | Morgen werden wir früh aufzustehen | Morgen werden wir früh stehen auf # werden
הוא יתקשר הערב = Er wird heute Abend anrufen | Er wird heute Abend anzurufen | Er wird heute Abend ruft an | Er werdet heute Abend anrufen # werden
אתה (בנימוס) תעשה את זה? = Werden Sie das machen? | Wird Sie das machen? | Werdet Sie das machen? | Wirst Sie das machen? # werden
// --- zu + Infinitiv ---
קשה למצוא עבודה = Es ist schwer, Arbeit zu finden | Es ist schwer, Arbeit finden | Es ist schwer, zu Arbeit finden | Es ist schwer, Arbeit zu findet
קל לבשל מרק = Es ist leicht, Suppe zu kochen | Es ist leicht, Suppe kochen | Es ist leicht, zu Suppe kochen | Es ist leicht, Suppe zu kocht
אין לנו זמן לשחק = Wir haben keine Zeit zu spielen | Wir haben keine Zeit spielen | Wir haben keine Zeit zu spielt | Wir haben keine Zeit um spielen
יש לי חשק לרקוד = Ich habe Lust zu tanzen | Ich habe Lust tanzen | Ich habe Lust zu tanze | Ich habe Lust um tanzen
יש לך חשק ללכת לקולנוע? = Hast du Lust, ins Kino zu gehen? | Hast du Lust, ins Kino gehen? | Hast du Lust, zu ins Kino gehen? | Hast du Lust, ins Kino zu gehst?
הוא מתחיל לבכות = Er fängt an zu weinen | Er fängt an weinen | Er anfängt zu weinen | Er fängt an zu weint
אנחנו מתחילים לאכול = Wir fangen an zu essen | Wir fangen an essen | Wir anfangen zu essen | Wir fangen an zu esst || אנחנו מתחילות לאכול =
הם מנסים לעזור = Sie versuchen zu helfen | Sie versuchen helfen | Sie versuchen zu hilft | Sie zu versuchen helfen
אני מנסה ללמוד = Ich versuche zu lernen | Ich versuche lernen | Ich versuche zu lerne | Ich zu versuche lernen
שכחת לקנות חלב? = Hast du vergessen, Milch zu kaufen? | Hast du vergessen, Milch kaufen? | Hast du vergessen, zu Milch kaufen? | Bist du vergessen, Milch zu kaufen? # Perfekt
הוא שכח לעשות שיעורי בית = Er hat vergessen, Hausaufgaben zu machen | Er hat vergessen, Hausaufgaben machen | Er hat vergessen, zu Hausaufgaben machen | Er hat vergessen, Hausaufgaben zu gemacht # Perfekt
אני מקווה לבוא = Ich hoffe zu kommen | Ich hoffe kommen | Ich hoffe zu komme | Ich hoffe um kommen
תפסיק לצחוק! = Hör auf zu lachen! | Hör auf lachen! | Aufhör zu lachen! | Hör zu auf lachen!
הפסיק לרדת גשם = Es hat aufgehört zu regnen | Es hat aufgehört regnen | Es ist aufgehört zu regnen | Es hat aufgehört zu regnet # Perfekt
כיף לשחק כדורגל = Es macht Spaß, Fußball zu spielen | Es macht Spaß, Fußball spielen | Es macht Spaß, zu Fußball spielen | Es macht Spaß, Fußball zu spielt
חשוב לשתות מים = Es ist wichtig, Wasser zu trinken | Es ist wichtig, Wasser trinken | Es ist wichtig, zu Wasser trinken | Es ist wichtig, Wasser zu trinkt
זה נחמד לראות אותך = Es ist schön, dich zu sehen | Es ist schön, dich sehen | Es ist schön, zu dich sehen | Es ist schön, dir zu sehen
// --- trennbare Verben: an-zu-kommen ---
להגיע = anzukommen | zu ankommen | ankommenzu | anzukommt # zu + ankommen
לפתוח = aufzumachen | zu aufmachen | aufmachenzu | aufzumacht # zu + aufmachen
לסגור = zuzumachen | zu zumachen | zumachenzu | zuzumacht # zu + zumachen
להתחיל = anzufangen | zu anfangen | anfangenzu | anzufangt # zu + anfangen
להירדם = einzuschlafen | zu einschlafen | einschlafenzu | einzuschlaft # zu + einschlafen
לצפות בטלוויזיה = fernzusehen | zu fernsehen | fernsehenzu | fernzuseht # zu + fernsehen
להביא איתך = mitzubringen | zu mitbringen | mitbringenzu | mitzubringt # zu + mitbringen
להזמין חברים = einzuladen | zu einladen | einladenzu | einzuladet # zu + einladen
להתעורר = aufzuwachen | zu aufwachen | aufwachenzu | aufzuwacht # zu + aufwachen
להבין = zu verstehen | verzustehen | zu verstanden | verstehenzu # zu + verstehen
לבקר = zu besuchen | bezusuchen | zu besucht | besuchenzu # zu + besuchen
שכחתי לסגור את החלון = Ich habe vergessen, das Fenster zuzumachen | Ich habe vergessen, das Fenster zu zumachen | Ich habe vergessen, das Fenster zumachen | Ich bin vergessen, das Fenster zuzumachen # Perfekt
אין לי חשק לקום = Ich habe keine Lust aufzustehen | Ich habe keine Lust zu aufstehen | Ich habe keine Lust aufstehen | Ich habe keine Lust aufzusteht
הוא מנסה להתקשר אליך = Er versucht, dich anzurufen | Er versucht, dich zu anrufen | Er versucht, dich anrufen | Er versucht, dir anzurufen
אל תשכח להביא את הכדור! = Vergiss nicht, den Ball mitzubringen! | Vergiss nicht, den Ball zu mitbringen! | Vergiss nicht, den Ball mitbringen! | Vergiss nicht, der Ball mitzubringen!
זה כיף לצפות בטלוויזיה = Es macht Spaß fernzusehen | Es macht Spaß zu fernsehen | Es macht Spaß fernsehen | Es macht Spaß fernzuseht
// --- um … zu ---
אני הולך לסופר כדי לקנות לחם = Ich gehe zum Supermarkt, um Brot zu kaufen | Ich gehe zum Supermarkt, um Brot kaufen | Ich gehe zum Supermarkt, für Brot zu kaufen | Ich gehe zum Supermarkt, um zu Brot kaufen || אני הולכת לסופר כדי לקנות לחם =
אנחנו נוסעים לברלין כדי לבקר את סבתא = Wir fahren nach Berlin, um Oma zu besuchen | Wir fahren nach Berlin, um Oma besuchen | Wir fahren nach Berlin, für Oma zu besuchen | Wir fahren nach Berlin, um Oma bezusuchen || אנחנו נוסעות לברלין כדי לבקר את סבתא =
הם באים כדי לשחק = Sie kommen, um zu spielen | Sie kommen, um spielen | Sie kommen, für zu spielen | Sie kommen, zu um spielen
אתה צריך כסף כדי לקנות את זה = Du brauchst Geld, um das zu kaufen | Du brauchst Geld, um das kaufen | Du brauchst Geld, für das zu kaufen | Du brauchst Geld, um zu das kaufen
הוא קם מוקדם כדי להגיע בזמן = Er steht früh auf, um pünktlich anzukommen | Er steht früh auf, um pünktlich zu ankommen | Er steht früh auf, um pünktlich ankommen | Er steht früh auf, für pünktlich anzukommen # Präsens
אני מתקשר כדי להזמין אותך = Ich rufe an, um dich einzuladen | Ich rufe an, um dich zu einladen | Ich rufe an, um dich einladen | Ich rufe an, um dir einzuladen || אני מתקשרת כדי להזמין אותך =
היא לומדת הרבה כדי לקבל ציון טוב = Sie lernt viel, um eine gute Note zu bekommen | Sie lernt viel, um eine gute Note bekommen | Sie lernt viel, für eine gute Note zu bekommen | Sie lernt viel, um zu eine gute Note bekommen
// --- ohne … zu ---
הוא יוצא בלי לסגור את החלון = Er geht, ohne das Fenster zuzumachen | Er geht, ohne das Fenster zu zumachen | Er geht, ohne das Fenster zumachen | Er geht, ohne zu das Fenster zumachen # Präsens
הם משחקים בלי לדבר = Sie spielen, ohne zu sprechen | Sie spielen, ohne sprechen | Sie spielen, ohne zu sprecht | Sie spielen, zu ohne sprechen

## level-de-konjunktiv
// --- würde + Infinitiv: alle Personen ---
היית בא = du würdest kommen | du wurdest kommen | du würdet kommen | du würdest kommst # würde
הוא היה בא = er würde kommen | er wurde kommen | er würdet kommen | er würde kommt # würde
היינו באים = wir würden kommen | wir wurden kommen | wir würdet kommen | wir würden kommt # würde || היינו באות =
הייתם באים = ihr würdet kommen | ihr würden kommen | ihr wurdet kommen | ihr würdest kommen # würde
הם היו באים = sie würden kommen | sie wurden kommen | sie würde kommen | sie würdet kommen # würde
היית (בנימוס) בא? = Würden Sie kommen? | Wurden Sie kommen? | Würdet Sie kommen? | Würdest Sie kommen? # würde
// --- wäre: alle Personen ---
(אילו) הייתי = ich wäre | ich war | ich würde | ich wärst # Konjunktiv
(אילו) היית = du wärst | du warst | du wäre | du würdest # Konjunktiv
(אילו) היא הייתה = sie wäre | sie war | sie wärt | sie würde # Konjunktiv
(אילו) הייתם = ihr wärt | ihr wart | ihr wären | ihr wärst # Konjunktiv
(אילו) הם היו = sie wären | sie waren | sie wäre | sie wärt # Konjunktiv
// --- hätte: alle Personen ---
(אילו) היה לי = ich hätte | ich hatte | ich habe | ich hättest # Konjunktiv
(אילו) היה לו = er hätte | er hatte | er hättet | er hat # Konjunktiv
(אילו) היה לנו = wir hätten | wir hatten | wir hättet | wir haben # Konjunktiv
(אילו) היה לכם = ihr hättet | ihr hattet | ihr hätten | ihr hättest # Konjunktiv
(אילו) היה להם = sie hätten | sie hatten | sie hätte | sie hättet # Konjunktiv
// --- könnte, müsste ---
היית יכול = du könntest | du konntest | du könntet | du kannst # Konjunktiv (לא עבר)
הוא היה יכול = er könnte | er konnte | er könntet | er kann # Konjunktiv (לא עבר)
היינו יכולים = wir könnten | wir konnten | wir könntet | wir können # Konjunktiv (לא עבר) || היינו יכולות =
הייתם יכולים = ihr könntet | ihr konntet | ihr könnten | ihr könntest # Konjunktiv (לא עבר)
הייתי צריך = ich müsste | ich musste | ich muss | ich müsstet # Konjunktiv (עכשיו, לא בעבר) || הייתי צריכה =
הוא היה צריך לנוח = Er müsste sich ausruhen | Er musste sich ausruhen | Er müsste sich ausruht | Er müsstet sich ausruhen # Konjunktiv (עכשיו, לא בעבר)
היינו צריכים ללכת = Wir müssten gehen | Wir mussten gehen | Wir müsstet gehen | Wir müssten geht # Konjunktiv (עכשיו, לא בעבר) || היינו צריכות ללכת =
הם היו צריכים לעזור = Sie müssten helfen | Sie mussten helfen | Sie müsste helfen | Sie müsstet helfen # Konjunktiv (עכשיו, לא בעבר)
// --- möchte: alle Personen ---
הייתי רוצה לשתות משהו = Ich möchte etwas trinken | Ich mochte etwas trinken | Ich möchte etwas trinke | Ich möchtet etwas trinken # möchte
היית רוצה לבוא? = Möchtest du kommen? | Mochtest du kommen? | Möchtet du kommen? | Möchtest du kommst? # möchte
הוא היה רוצה לישון = Er möchte schlafen | Er mochte schlafen | Er möchtet schlafen | Er möchte schläft # möchte
היינו רוצים לשלם = Wir möchten bezahlen | Wir mochten bezahlen | Wir möchtet bezahlen | Wir möchten bezahlt # möchte || היינו רוצות לשלם =
הייתם רוצים לאכול משהו? = Möchtet ihr etwas essen? | Möchten ihr etwas essen? | Mochtet ihr etwas essen? | Möchtet ihr etwas esst? # möchte
הם היו רוצים לבוא = Sie möchten kommen | Sie mochten kommen | Sie möchtest kommen | Sie möchtet kommen # möchte
היית (בנימוס) רוצה קפה? = Möchten Sie einen Kaffee? | Mochten Sie einen Kaffee? | Möchtet Sie einen Kaffee? | Möchten Sie ein Kaffee? # möchte
// --- sollte ---
כדאי לי ללכת = Ich sollte gehen | Ich solltet gehen | Ich sollte gehe | Ich solltest gehen
כדאי לו לבוא = Er sollte kommen | Er solltet kommen | Er sollte kommt | Er solltest kommen
כדאי להם ללמוד = Sie sollten lernen | Sie solltet lernen | Sie sollten lernt | Sie solltest lernen
// --- wenn …: das Verb am Ende ---
אילו היה לך זמן = Wenn du Zeit hättest | Wenn du Zeit hattest | Wenn du hättest Zeit | Wenn du Zeit hast
אילו היית כאן = Wenn du hier wärst | Wenn du hier warst | Wenn du wärst hier | Wenn du hier bist
אילו היינו עשירים = Wenn wir reich wären | Wenn wir reich waren | Wenn wir wären reich | Wenn wir reich sind || אילו היינו עשירות =
אילו היה להם כסף = Wenn sie Geld hätten | Wenn sie Geld hatten | Wenn sie hätten Geld | Wenn sie Geld haben
אילו יכולתי = Wenn ich könnte | Wenn ich konnte | Wenn ich kann | Wenn könnte ich
אילו יכולת לבוא = Wenn du kommen könntest | Wenn du könntest kommen | Wenn du kommen konntest | Wenn du kommen kannst
// --- wenn …, würde … ---
אילו היית עוזר לי, הייתי שמח = Wenn du mir helfen würdest, wäre ich froh | Wenn du mir helfen würdest, ich wäre froh | Wenn du mir helfen wurdest, wäre ich froh | Wenn du würdest mir helfen, wäre ich froh || אילו היית עוזר לי, הייתי שמחה =
אילו היה לי כלב, הייתי שמח = Wenn ich einen Hund hätte, wäre ich froh | Wenn ich einen Hund hätte, ich wäre froh | Wenn ich einen Hund hatte, wäre ich froh | Wenn ich hätte einen Hund, wäre ich froh || אילו היה לי כלב, הייתי שמחה =
אילו היית כאן, היינו משחקים = Wenn du hier wärst, würden wir spielen | Wenn du hier wärst, wir würden spielen | Wenn du hier warst, würden wir spielen | Wenn du hier wärst, wurden wir spielen || אילו היית כאן, היינו משחקות =
אילו היה לכם זמן, הייתם באים? = Wenn ihr Zeit hättet, würdet ihr kommen? | Wenn ihr Zeit hättet, würdest ihr kommen? | Wenn ihr Zeit hattet, würdet ihr kommen? | Wenn ihr hättet Zeit, würdet ihr kommen?
אילו הם היו כאן, הם היו עוזרים = Wenn sie hier wären, würden sie helfen | Wenn sie hier wären, sie würden helfen | Wenn sie hier waren, würden sie helfen | Wenn sie wären hier, würden sie helfen
אילו הייתי יכול, הייתי בא = Wenn ich könnte, würde ich kommen | Wenn ich könnte, ich würde kommen | Wenn ich konnte, würde ich kommen | Wenn ich könnte, wurde ich kommen || אילו הייתי יכולה, הייתי באה =
אילו היה חם, היינו שוחים = Wenn es warm wäre, würden wir schwimmen | Wenn es warm wäre, wir würden schwimmen | Wenn es warm war, würden wir schwimmen | Wenn es warm wäre, wurden wir schwimmen || אילו היה חם, היינו שוחות =
אילו היה לה אוטו, היא הייתה נוסעת = Wenn sie ein Auto hätte, würde sie fahren | Wenn sie ein Auto hätte, sie würde fahren | Wenn sie ein Auto hatte, würde sie fahren | Wenn sie hätte ein Auto, würde sie fahren
אילו היה לו זמן, הוא היה משחק = Wenn er Zeit hätte, würde er spielen | Wenn er Zeit hätte, er würde spielen | Wenn er Zeit hatte, würde er spielen | Wenn er hätte Zeit, würde er spielen
// --- höfliche Bitten, Wünsche ---
הייתם יכולים לעזור לנו? = Könntet ihr uns helfen? | Konntet ihr uns helfen? | Könnten ihr uns helfen? | Könntet ihr uns helft? # Konjunktiv
היית (בנימוס) יכול לעזור לי? = Könnten Sie mir helfen? | Konnten Sie mir helfen? | Könntet Sie mir helfen? | Könnten Sie mich helfen? # Konjunktiv
היינו רוצים שני כרטיסים = Wir hätten gern zwei Karten | Wir hatten gern zwei Karten | Wir hättet gern zwei Karten | Wir hätten gern zwei Karte # haben || היינו רוצות שני כרטיסים =
זה היה יפה = Das wäre schön | Das war schön | Das würde schön | Das hätte schön # Konjunktiv
היינו שמחים = Wir wären froh | Wir waren froh | Wir würden froh | Wir hätten froh # Konjunktiv || היינו שמחות =
הוא היה שמח מאוד = Er wäre sehr froh | Er war sehr froh | Er würde sehr froh | Er hätte sehr froh # Konjunktiv
הלוואי שהיית כאן = Ich wünschte, du wärst hier | Ich wünschte, du warst hier | Ich wünschte, du bist hier | Ich wünschte, du hättest hier
הלוואי שהיה לנו כלב = Ich wünschte, wir hätten einen Hund | Ich wünschte, wir hatten einen Hund | Ich wünschte, wir haben einen Hund | Ich wünschte, wir hätten ein Hund
הלוואי שהיה לי אח = Ich wünschte, ich hätte einen Bruder | Ich wünschte, ich hatte einen Bruder | Ich wünschte, ich habe einen Bruder | Ich wünschte, ich wäre einen Bruder
הלוואי שהם יכלו לבוא = Ich wünschte, sie könnten kommen | Ich wünschte, sie konnten kommen | Ich wünschte, sie können kommen | Ich wünschte, sie könnten kommt
הלוואי שהיינו בבית = Ich wünschte, wir wären zu Hause | Ich wünschte, wir waren zu Hause | Ich wünschte, wir sind zu Hause | Ich wünschte, wir hätten zu Hause

## level-de-relative
// --- Nominativ: der, die, das, die ---
החבר שגר בברלין = der Freund, der in Berlin wohnt | der Freund, den in Berlin wohnt | der Freund, die in Berlin wohnt | der Freund, der wohnt in Berlin
הרכבת שנוסעת לווינה = der Zug, der nach Wien fährt | der Zug, den nach Wien fährt | der Zug, die nach Wien fährt | der Zug, der fährt nach Wien
האוטובוס שמגיע עכשיו = der Bus, der jetzt ankommt | der Bus, den jetzt ankommt | der Bus, das jetzt ankommt | der Bus, der jetzt kommt an
המורה שמלמדת גרמנית = die Lehrerin, die Deutsch unterrichtet | die Lehrerin, der Deutsch unterrichtet | die Lehrerin, das Deutsch unterrichtet | die Lehrerin, die unterrichtet Deutsch
החברה ששרה יפה = die Freundin, die schön singt | die Freundin, der schön singt | die Freundin, das schön singt | die Freundin, die singt schön
המנורה שתלויה שם = die Lampe, die dort hängt | die Lampe, der dort hängt | die Lampe, das dort hängt | die Lampe, die hängt dort
הילדה שצוחקת = das Mädchen, das lacht | das Mädchen, die lacht | das Mädchen, der lacht | das Mädchen, dass lacht
הספר שמונח על השולחן = das Buch, das auf dem Tisch liegt | das Buch, der auf dem Tisch liegt | das Buch, dass auf dem Tisch liegt | das Buch, das liegt auf dem Tisch
המכונית שעומדת שם = das Auto, das dort steht | das Auto, die dort steht | das Auto, dass dort steht | das Auto, das steht dort
התלמידים שלומדים גרמנית = die Schüler, die Deutsch lernen | die Schüler, der Deutsch lernen | die Schüler, denen Deutsch lernen | die Schüler, die lernen Deutsch
הספרים שמונחים שם = die Bücher, die dort liegen | die Bücher, das dort liegen | die Bücher, denen dort liegen | die Bücher, die liegen dort
החברים שבאים היום = die Freunde, die heute kommen | die Freunde, der heute kommen | die Freunde, denen heute kommen | die Freunde, die kommen heute
// --- Akkusativ: den, die, das, die ---
החבר שאני מבקר = der Freund, den ich besuche | der Freund, der ich besuche | der Freund, dem ich besuche | der Freund, den besuche ich || החבר שאני מבקרת =
המעיל שאתה לובש = der Mantel, den du trägst | der Mantel, der du trägst | der Mantel, dem du trägst | der Mantel, den trägst du
המכתב שהיא כותבת = der Brief, den sie schreibt | der Brief, der sie schreibt | der Brief, das sie schreibt | der Brief, den schreibt sie
האוטובוס שאנחנו לוקחים = der Bus, den wir nehmen | der Bus, der wir nehmen | der Bus, dem wir nehmen | der Bus, den nehmen wir || האוטובוס שאנחנו לוקחות =
האישה שאני מכיר = die Frau, die ich kenne | die Frau, der ich kenne | die Frau, den ich kenne | die Frau, die kenne ich || האישה שאני מכירה =
המוזיקה שאתם שומעים = die Musik, die ihr hört | die Musik, der ihr hört | die Musik, das ihr hört | die Musik, die hört ihr
המרק שבישלת = die Suppe, die du gekocht hast | die Suppe, der du gekocht hast | die Suppe, den du gekocht hast | die Suppe, die du hast gekocht
הילדה שאני רואה = das Mädchen, das ich sehe | das Mädchen, die ich sehe | das Mädchen, den ich sehe | das Mädchen, das sehe ich
הבית שהם קונים = das Haus, das sie kaufen | das Haus, den sie kaufen | das Haus, dass sie kaufen | das Haus, das kaufen sie
המשחק ששיחקנו = das Spiel, das wir gespielt haben | das Spiel, den wir gespielt haben | das Spiel, das wir haben gespielt | das Spiel, dass wir gespielt haben
הנעליים שקניתי = die Schuhe, die ich gekauft habe | die Schuhe, den ich gekauft habe | die Schuhe, denen ich gekauft habe | die Schuhe, die ich habe gekauft
הילדים שאנחנו מכירים = die Kinder, die wir kennen | die Kinder, denen wir kennen | die Kinder, das wir kennen | die Kinder, die kennen wir || הילדים שאנחנו מכירות =
התמונות שצילמת = die Fotos, die du gemacht hast | die Fotos, denen du gemacht hast | die Fotos, das du gemacht hast | die Fotos, die du hast gemacht
// --- Dativ: dem, der, dem, denen ---
האיש שהמכונית שייכת לו = der Mann, dem das Auto gehört | der Mann, den das Auto gehört | der Mann, der das Auto gehört | der Mann, dem gehört das Auto
המורה שאני עונה לו = der Lehrer, dem ich antworte | der Lehrer, den ich antworte | der Lehrer, der ich antworte | der Lehrer, dem antworte ich
האישה שאני עוזר לה = die Frau, der ich helfe | die Frau, die ich helfe | die Frau, dem ich helfe | die Frau, der helfe ich || האישה שאני עוזרת לה =
החברה שנתתי לה את הספר = die Freundin, der ich das Buch gegeben habe | die Freundin, die ich das Buch gegeben habe | die Freundin, dem ich das Buch gegeben habe | die Freundin, der ich das Buch habe gegeben
הילדה שאני עוזר לה = das Mädchen, dem ich helfe | das Mädchen, das ich helfe | das Mädchen, der ich helfe | das Mädchen, dem helfe ich || הילדה שאני עוזרת לה =
הילד שהסרט מוצא חן בעיניו = das Kind, dem der Film gefällt | das Kind, das der Film gefällt | das Kind, den der Film gefällt | das Kind, dem gefällt der Film
האנשים שהבית שייך להם = die Leute, denen das Haus gehört | die Leute, den das Haus gehört | die Leute, die das Haus gehört | die Leute, denen gehört das Haus
התלמידים שהמורה עוזר להם = die Schüler, denen der Lehrer hilft | die Schüler, den der Lehrer hilft | die Schüler, die der Lehrer hilft | die Schüler, denen hilft der Lehrer
// --- mit Präposition ---
האיש שאני מדבר איתו = der Mann, mit dem ich spreche | der Mann, mit den ich spreche | der Mann, mit der ich spreche | der Mann, mit dem spreche ich || האיש שאני מדברת איתו =
החברה שאני גר אצלה = die Freundin, bei der ich wohne | die Freundin, bei die ich wohne | die Freundin, bei dem ich wohne | die Freundin, bei der wohne ich || החברה שאני גרה אצלה =
הילדה שאני משחק איתה = das Mädchen, mit dem ich spiele | das Mädchen, mit das ich spiele | das Mädchen, mit der ich spiele | das Mädchen, mit dem spiele ich || הילדה שאני משחקת איתה =
הילדים שאני משחק איתם = die Kinder, mit denen ich spiele | die Kinder, mit den ich spiele | die Kinder, mit die ich spiele | die Kinder, mit denen spiele ich || הילדים שאני משחקת איתם =
הרכבת שאנחנו נוסעים בה = der Zug, mit dem wir fahren | der Zug, mit den wir fahren | der Zug, mit der wir fahren | der Zug, mit dem fahren wir || הרכבת שאנחנו נוסעות בה =
הבית שאנחנו גרים בו = das Haus, in dem wir wohnen | das Haus, in das wir wohnen | das Haus, in der wir wohnen | das Haus, in dem wohnen wir || הבית שאנחנו גרות בו =
העיר שהוא גר בה = die Stadt, in der er wohnt | die Stadt, in die er wohnt | die Stadt, in dem er wohnt | die Stadt, in der wohnt er
המיטה שאני ישן בה = das Bett, in dem ich schlafe | das Bett, in das ich schlafe | das Bett, in der ich schlafe | das Bett, in dem schlafe ich || המיטה שאני ישנה בה =
האוטובוס שאנחנו מחכים לו = der Bus, auf den wir warten | der Bus, auf dem wir warten | der Bus, auf der wir warten | der Bus, auf den warten wir || האוטובוס שאנחנו מחכות לו =
החברה שאני חושב עליה = die Freundin, an die ich denke | die Freundin, an der ich denke | die Freundin, an den ich denke | die Freundin, an die denke ich || החברה שאני חושבת עליה =
החברים שאני מחכה להם = die Freunde, auf die ich warte | die Freunde, auf denen ich warte | die Freunde, auf den ich warte | die Freunde, auf die warte ich
// --- im Satz ---
האישה שגרה שם היא המורה שלי = Die Frau, die dort wohnt, ist meine Lehrerin | Die Frau, der dort wohnt, ist meine Lehrerin | Die Frau, die dort wohnt, meine Lehrerin ist | Die Frau, die wohnt dort, ist meine Lehrerin
הכלב שנובח שייך לחבר שלי = Der Hund, der bellt, gehört meinem Freund | Der Hund, den bellt, gehört meinem Freund | Der Hund, die bellt, gehört meinem Freund | Der Hund, der bellt, meinem Freund gehört
הסרט שראינו היה ארוך = Der Film, den wir gesehen haben, war lang | Der Film, der wir gesehen haben, war lang | Der Film, den wir haben gesehen, war lang | Der Film, den wir gesehen haben, lang war
הילדים שמשחקים שם הם האחים שלי = Die Kinder, die dort spielen, sind meine Brüder | Die Kinder, denen dort spielen, sind meine Brüder | Die Kinder, die spielen dort, sind meine Brüder | Die Kinder, die dort spielen, meine Brüder sind
איפה הספר שנתתי לך? = Wo ist das Buch, das ich dir gegeben habe? | Wo ist das Buch, den ich dir gegeben habe? | Wo ist das Buch, das ich dich gegeben habe? | Wo ist das Buch, das ich dir habe gegeben?
זה החבר שסיפרתי לך עליו = Das ist der Freund, von dem ich dir erzählt habe | Das ist der Freund, von den ich dir erzählt habe | Das ist der Freund, von der ich dir erzählt habe | Das ist der Freund, von dem ich dir habe erzählt
יש לי אחות שגרה בחיפה = Ich habe eine Schwester, die in Haifa wohnt | Ich habe eine Schwester, der in Haifa wohnt | Ich habe eine Schwester, das in Haifa wohnt | Ich habe eine Schwester, die wohnt in Haifa
אני מחפש את המפתחות שהיו כאן = Ich suche die Schlüssel, die hier waren | Ich suche die Schlüssel, denen hier waren | Ich suche die Schlüssel, der hier waren | Ich suche die Schlüssel, die waren hier || אני מחפשת את המפתחות שהיו כאן =
זאת האישה שעזרנו לה = Das ist die Frau, der wir geholfen haben | Das ist die Frau, die wir geholfen haben | Das ist die Frau, dem wir geholfen haben | Das ist die Frau, der wir haben geholfen
אלה הילדים שעזרנו להם = Das sind die Kinder, denen wir geholfen haben | Das sind die Kinder, die wir geholfen haben | Das sind die Kinder, den wir geholfen haben | Das sind die Kinder, denen wir haben geholfen

## level-de-passive
// --- Präsens: werden + Partizip, alle Personen ---
שואלים אותי = ich werde gefragt | ich wird gefragt | ich werde gefragen | ich werde fragen # Passiv
שואלים אותך = du wirst gefragt | du wird gefragt | du werdest gefragt | du wirst gefragen # Passiv
שואלים אותו = er wird gefragt | er werdet gefragt | er wirst gefragt | er wird fragen # Passiv
שואלים אותנו = wir werden gefragt | wir wird gefragt | wir werdet gefragt | wir werden gefragen # Passiv
שואלים אתכם = ihr werdet gefragt | ihr werden gefragt | ihr wird gefragt | ihr werdet fragen # Passiv
שואלים אותם = sie werden gefragt | sie wird gefragt | sie werdet gefragt | sie werden gefragen # Passiv
שואלים אותך (בנימוס) = Sie werden gefragt | Sie wird gefragt | Sie werdet gefragt | Sie wirst gefragt # Passiv
מזמינים אותי למסיבה = Ich werde zur Party eingeladen | Ich wird zur Party eingeladen | Ich werde zur Party geeinladen | Ich werde zur Party einladen # Passiv
מזמינים אותך? = Wirst du eingeladen? | Wird du eingeladen? | Werdest du eingeladen? | Wirst du einladen? # Passiv
מזמינים אותנו = Wir werden eingeladen | Wir wird eingeladen | Wir werdet eingeladen | Wir werden geeinladen # Passiv
מזמינים אתכם = Ihr werdet eingeladen | Ihr werden eingeladen | Ihr wird eingeladen | Ihr werdet einladen # Passiv
אוכלים כאן הרבה לחם = Hier wird viel Brot gegessen | Hier wird viel Brot geesst | Hier wird viel Brot essen | Hier werden viel Brot gegessen # Passiv
המכתבים נכתבים = Die Briefe werden geschrieben | Die Briefe wird geschrieben | Die Briefe werden geschreibt | Die Briefe werden schreiben # Passiv
הדלת נסגרת בשמונה = Die Tür wird um acht geschlossen | Die Tür werden um acht geschlossen | Die Tür wird um acht geschließt | Die Tür wird um acht schließen # Passiv
החנויות נפתחות בתשע = Die Geschäfte werden um neun geöffnet | Die Geschäfte wird um neun geöffnet | Die Geschäfte werden um neun geöffnen | Die Geschäfte werden um neun öffnen # Passiv
מוכרים כאן פרחים = Hier werden Blumen verkauft | Hier wird Blumen verkauft | Hier werden Blumen geverkauft | Hier werden Blumen verkaufen # Passiv
מנקים את החדר = Das Zimmer wird geputzt | Das Zimmer werden geputzt | Das Zimmer wird geputzen | Das Zimmer wird putzen # Passiv
שרים שיר = Ein Lied wird gesungen | Ein Lied werden gesungen | Ein Lied wird gesingt | Ein Lied wird singen # Passiv
מתקנים את המכוניות = Die Autos werden repariert | Die Autos wird repariert | Die Autos werden gerepariert | Die Autos werden reparieren # Passiv
// --- Präteritum: wurde + Partizip, alle Personen ---
נשאלת = du wurdest gefragt | du würdest gefragt | du wurde gefragt | du wurdest gefragen # Präteritum
הוא נשאל אתמול = Er wurde gestern gefragt | Er würde gestern gefragt | Er wurden gestern gefragt | Er wird gestern gefragt # Präteritum
נשאלנו = wir wurden gefragt | wir würden gefragt | wir wurde gefragt | wir wurdet gefragt # Präteritum
נשאלתם = ihr wurdet gefragt | ihr würdet gefragt | ihr wurden gefragt | ihr wurdest gefragt # Präteritum
הם נשאלו = sie wurden gefragt | sie würden gefragt | sie wurde gefragt | sie wurdet gefragt # Präteritum
הוזמנתי = ich wurde eingeladen | ich würde eingeladen | ich wurde geeinladen | ich werde eingeladen # Präteritum
הוזמנת? = Wurdest du eingeladen? | Würdest du eingeladen? | Wurde du eingeladen? | Wurdest du einladen? # Präteritum
היא הוזמנה = sie wurde eingeladen | sie würde eingeladen | sie wurden eingeladen | sie wurde geeinladen # Präteritum
הוזמנתם? = Wurdet ihr eingeladen? | Würdet ihr eingeladen? | Wurden ihr eingeladen? | Wurdest ihr eingeladen? # Präteritum
הספר נכתב ב־1950 = Das Buch wurde 1950 geschrieben | Das Buch wird 1950 geschrieben | Das Buch wurde 1950 geschreibt | Das Buch wurden 1950 geschrieben # Präteritum
המכתבים נשלחו אתמול = Die Briefe wurden gestern geschickt | Die Briefe wurde gestern geschickt | Die Briefe würden gestern geschickt | Die Briefe wurden gestern geschicken # Präteritum
העוגה נאכלה = Der Kuchen wurde gegessen | Der Kuchen wurden gegessen | Der Kuchen wurde geesst | Der Kuchen wurde essen # Präteritum
המפתח נמצא = Der Schlüssel wurde gefunden | Der Schlüssel wurden gefunden | Der Schlüssel wurde gefindet | Der Schlüssel wurde finden # Präteritum
הבית נמכר = Das Haus wurde verkauft | Das Haus wurden verkauft | Das Haus wurde geverkauft | Das Haus wurde verkaufen # Präteritum
האופניים נגנבו = Das Fahrrad wurde gestohlen | Das Fahrrad wurden gestohlen | Das Fahrrad wurde gestehlt | Das Fahrrad würde gestohlen # Präteritum
// --- von + Dativ ---
המכתב נכתב על ידי הילד = Der Brief wurde von dem Kind geschrieben | Der Brief wurde von das Kind geschrieben | Der Brief wurde mit dem Kind geschrieben | Der Brief wurde von dem Kind schreiben # Präteritum
השיר מושר על ידי הילדים = Das Lied wird von den Kindern gesungen | Das Lied wird von die Kinder gesungen | Das Lied wird von den Kinder gesungen | Das Lied wird mit den Kindern gesungen # Passiv
המרק מבושל על ידי אבא = Die Suppe wird von Papa gekocht | Die Suppe wird mit Papa gekocht | Die Suppe wird von Papa kochen | Die Suppe werden von Papa gekocht # Passiv
הבית נבנה על ידי סבא שלי = Das Haus wurde von meinem Opa gebaut | Das Haus wurde von meinen Opa gebaut | Das Haus wurde von mein Opa gebaut | Das Haus wurde mit meinem Opa gebaut # Präteritum
הילדים נשאלים על ידי המורה = Die Kinder werden von der Lehrerin gefragt | Die Kinder werden von die Lehrerin gefragt | Die Kinder werden von dem Lehrerin gefragt | Die Kinder wird von der Lehrerin gefragt # Passiv
// --- Perfekt, Modalverb ---
המכונית תוקנה = Das Auto ist repariert worden | Das Auto ist repariert geworden | Das Auto hat repariert worden | Das Auto ist worden repariert # Perfekt
הדלת נפתחה = Die Tür ist geöffnet worden | Die Tür ist geöffnet geworden | Die Tür hat geöffnet worden | Die Tür ist worden geöffnet # Perfekt
אפשר לעשות את זה = Das kann gemacht werden | Das kann gemacht worden | Das kann machen werden | Das kann werden gemacht
צריך לכתוב את המכתב = Der Brief muss geschrieben werden | Der Brief muss geschrieben worden | Der Brief muss schreiben werden | Der Brief muss werden geschrieben
אסור לפתוח את החלון = Das Fenster darf nicht geöffnet werden | Das Fenster darf nicht geöffnet worden | Das Fenster darf nicht öffnen werden | Das Fenster darf nicht geöffnet wird
// --- Genitiv: des …s, der ---
הכלב של האיש = der Hund des Mannes | der Hund der Mannes | der Hund des Mann | der Hund dem Mannes
התיק של האישה = die Tasche der Frau | die Tasche des Frau | die Tasche die Frau | die Tasche der Fraus
הספרים של הילדים = die Bücher der Kinder | die Bücher des Kinder | die Bücher den Kindern | die Bücher der Kindern
המכונית של המורה = das Auto des Lehrers | das Auto der Lehrers | das Auto des Lehrer | das Auto dem Lehrers
הדלת של הבית = die Tür des Hauses | die Tür der Hauses | die Tür des Haus | die Tür dem Hauses
החלון של החדר = das Fenster des Zimmers | das Fenster der Zimmers | das Fenster des Zimmer | das Fenster dem Zimmers
השם של העיר = der Name der Stadt | der Name des Stadt | der Name die Stadt | der Name der Stadts
הצבע של התיק = die Farbe der Tasche | die Farbe des Tasche | die Farbe die Tasche | die Farbe der Tasches
הסוף של הספר = das Ende des Buches | das Ende der Buches | das Ende des Buch | das Ende dem Buches
ההתחלה של השנה = der Anfang des Jahres | der Anfang der Jahres | der Anfang des Jahr | der Anfang dem Jahres
// --- Genitiv: meines, meiner, eines, einer ---
הכלב של אחותי = der Hund meiner Schwester | der Hund meines Schwester | der Hund meine Schwester | der Hund meiner Schwesters
הבית של סבא שלי = das Haus meines Opas | das Haus meiner Opas | das Haus meines Opa | das Haus meinem Opas
המכונית של אמא שלי = das Auto meiner Mutter | das Auto meines Mutter | das Auto meine Mutter | das Auto meiner Mutters
הכדור של אחיך = der Ball deines Bruders | der Ball deiner Bruders | der Ball deines Bruder | der Ball deinem Bruders
השם של החבר שלה = der Name ihres Freundes | der Name ihrer Freundes | der Name ihres Freund | der Name ihrem Freundes
המורה של הילדים שלנו = der Lehrer unserer Kinder | der Lehrer unseres Kinder | der Lehrer unsere Kinder | der Lehrer unserer Kindern
הבית של חבר = das Haus eines Freundes | das Haus einer Freundes | das Haus eines Freund | das Haus einem Freundes
השם של ילדה = der Name eines Mädchens | der Name einer Mädchens | der Name eines Mädchen | der Name einem Mädchens
המכונית של חברה = das Auto einer Freundin | das Auto eines Freundin | das Auto eine Freundin | das Auto einer Freundins
החתול של מריה = Marias Katze | Maria Katze | Marias Katzes | Marias die Katze
// --- wegen, trotz, während ---
בגלל מזג האוויר = wegen des Wetters | wegen der Wetters | wegen des Wetter | wegen die Wetter
למרות הגשם = trotz des Regens | trotz der Regens | trotz des Regen | trotz die Regen
במהלך היום = während des Tages | während der Tages | während des Tag | während dem Tages
במהלך הארוחה = während des Essens | während der Essens | während des Essen | während dem Essens
בגלל הילדים = wegen der Kinder | wegen des Kinder | wegen den Kinder | wegen der Kindern
למרות השלג = trotz des Schnees | trotz der Schnees | trotz des Schnee | trotz die Schnee
במהלך השבוע = während der Woche | während des Woche | während die Woche | während der Woches

`;

// The C lists by level id: { "level-de-sein": [questions…], … }. words.js makes the C levels from it.
const LEVEL_C_DE = linesBySection(C_LINES_DE, "levels-c-de.js");

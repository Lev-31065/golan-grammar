// market-people-de.js — Market Traders: the people of Germany (Berlin + Rügen) (written by Claude, 2026-12-22)
MK_PEOPLE.de = {
  stall: { t: "Mein kleiner Stand", n: "הדוכן הקטן שלי" },

  traders: [
    // ───────────── market: Flohmarkt am Mauerpark ─────────────
    { id: "rocks", name: ["Heike", "הייקה"], stall: ["Heikes Steinreich", "ממלכת האבנים של הייקה"],
      look: { g: "f", age: "old", skin: "s1", hair: "short", hairColor: "gray", beard: "none", hat: "sunhat", glasses: true, shirt: "#3d6b4f", apron: "#c9b28a", extra: "necklace" },
      awning: ["#3d6b4f", "#efe6d2"],
      style: "friendly",
      markup: 1.3, floor: 0.85, give: 0.5, patience: 5, touchy: 0.5,
      buys: ["stone", "crystal", "fossil", "shell"], buyPay: 0.55, swap: true,
      lines: {
        hello: [
          ["Moin! Ich bin {name}, von der Insel Rügen.", "מוין! אני {name}, מהאי רוגן."],
          ["Na, Steinfreund? Komm ruhig näher!", "נו, חובב אבנים? אפשר להתקרב!"],
          ["Hallo! Alles hier hat das Meer geschliffen.", "שלום! את כל מה שכאן ליטש הים."],
        ],
        price: [
          ["Ah, {item}! Das kostet {price}.", "אה, {item}! זה עולה {price}."],
          ["Schau mal, wie schön! {price}, ein fairer Preis.", "תראה כמה יפה! {price}, מחיר הוגן."],
          ["Dieses Stück? {price}. Selbst gefunden!", "החתיכה הזאת? {price}. מצאתי בעצמי!"],
        ],
        counter: [
          ["{offer}? Hm, nee. Sagen wir {price}.", "{offer}? הממ, לא. נגיד {price}."],
          ["{offer} ist zu wenig, mein Schatz. {price}?", "{offer} זה מעט מדי, מותק. {price}?"],
          ["{offer}? Das Meer hat Jahre gearbeitet! {price}.", "{offer}? הים עבד על זה שנים! {price}."],
        ],
        accept: [
          ["{offer}? Na gut, weil du so nett fragst.", "{offer}? טוב, כי ביקשת כל כך יפה."],
          ["Einverstanden! {offer}, und es gehört dir.", "מסכימה! {offer}, וזה שלך."],
          ["Abgemacht! {offer}. Pass gut darauf auf.", "סגרנו! {offer}. תשמור על זה טוב."],
        ],
        final: [
          ["{price}, und das ist mein letztes Wort.", "{price}, וזו המילה האחרונה שלי."],
          ["Tiefer geht's nicht: {price}.", "יותר נמוך אי אפשר: {price}."],
        ],
        refuse: [
          ["Nee, so wird das nichts. Vielleicht ein andermal.", "לא, ככה זה לא ילך. אולי בפעם אחרת."],
          ["Dann behalte ich es lieber selbst.", "אז אני מעדיפה לשמור את זה לעצמי."],
        ],
        insult: [
          ["So wenig? Dafür bück ich mich nicht mal am Strand!", "כל כך מעט? בשביל זה אני אפילו לא מתכופפת בחוף!"],
          ["Ha! Das ist doch kein Kieselstein!", "הא! זה בכלל לא סתם חלוק אבן!"],
        ],
        confused: [
          ["Wie bitte? Das hab ich nicht verstanden.", "סליחה? לא הבנתי את זה."],
          ["Hä? Sag das noch mal, bitte.", "מה? תגיד את זה שוב, בבקשה."],
        ],
        thanks: [
          ["Danke! Viel Freude mit deinem Schatz!", "תודה! תהנה מהאוצר שלך!"],
          ["Danke schön! Das bringt dir Glück.", "תודה רבה! זה יביא לך מזל."],
          ["Danke! Und erzähl allen von {name}!", "תודה! ותספר לכולם על {name}!"],
        ],
        bye: [
          ["Tschüss! Komm bald wieder!", "ביי! תחזור בקרוב!"],
          ["Mach's gut, und guck immer auf den Boden!", "שיהיה לך טוב, ותמיד תסתכל על האדמה!"],
          ["Bis Sonntag! Dann hab ich neue Steine.", "נתראה ביום ראשון! אז יהיו לי אבנים חדשות."],
        ],
        chat: [
          ["Ein Stein mit Loch heißt Hühnergott. Der bringt Glück!", "אבן עם חור נקראת הינרגוט. היא מביאה מזל!"],
          ["Donnerkeile sind Fossilien von uralten Tintenfischen.", "דונרקייל הם מאובנים של דיונונים עתיקים."],
          ["Bernstein ist kein Stein. Das ist altes Harz!", "ענבר הוא לא אבן. זה שרף עתיק!"],
          ["Mit Feuerstein hat man früher Feuer gemacht.", "פעם הדליקו אש בעזרת אבן צור."],
          ["Die Kreidefelsen auf Rügen sind voller Fossilien.", "צוקי הגיר ברוגן מלאים במאובנים."],
          ["Bernstein schwimmt in Salzwasser. Echt wahr!", "ענבר צף במים מלוחים. באמת!"],
        ],
        buy: [
          ["Oh, {item}! Dafür gebe ich dir {price}.", "או, {item}! בשביל זה אני אתן לך {price}."],
          ["Wo hast du das gefunden? Ich zahle {price}.", "איפה מצאת את זה? אני משלמת {price}."],
          ["Schönes Stück! {price}, einverstanden?", "חתיכה יפה! {price}, מסכים?"],
        ],
        swap: [
          ["Lust zu tauschen? Dein Stück: {item}. Mein Stück: {offer}.", "רוצה להחליף? שלך: {item}. שלי: {offer}."],
          ["Tausch? Du: {item}. Ich: {offer}. Na?", "החלפה? אתה: {item}. אני: {offer}. נו?"],
        ],
        nobuy: [
          ["Danke, so was hab ich schon genug.", "תודה, יש לי כבר מספיק מזה."],
          ["Nee, das kauf ich nicht. Sorry!", "לא, את זה אני לא קונה. סליחה!"],
        ],
      } },

    { id: "antiques", name: ["Klaus", "קלאוס"], stall: ["Klaus' Kram & Kostbarkeiten", "הגרוטאות והאוצרות של קלאוס"],
      look: { g: "m", age: "old", skin: "s2", hair: "bald", hairColor: "gray", beard: "mustache", hat: "flatcap", glasses: false, shirt: "#5a4a3a", apron: null, extra: "none" },
      awning: ["#7a2e2e", "#e8dcc0"],
      style: "grumpy",
      markup: 1.6, floor: 0.9, give: 0.3, patience: 3, touchy: 0.6,
      buys: ["coin", "antique"], buyPay: 0.45, swap: true,
      lines: {
        hello: [
          ["Na? Gucken kostet nix. Anfassen auch nicht.", "נו? להסתכל זה בחינם. גם לגעת."],
          ["Was willst du? Ach, nur gucken. Na jut.", "מה אתה רוצה? אה, רק להסתכל. נו, טוב."],
          ["Ick bin {name}. Hier gibt's echte Geschichte.", "אני {name}. כאן יש היסטוריה אמיתית."],
        ],
        price: [
          ["Ach, {item}. {price}. Original, kein Nachbau!", "אה, {item}. {price}. מקורי, לא חיקוי!"],
          ["Das? {price}. Und das ist schon billig.", "זה? {price}. וזה כבר זול."],
          ["Na, {item}… sagen wir {price}.", "נו, {item}... נגיד {price}."],
        ],
        counter: [
          ["{offer}? Willst du mich veräppeln? {price}!", "{offer}? אתה צוחק עליי? {price}!"],
          ["{offer}? Nee. {price}, weil heute Sonntag ist.", "{offer}? לא. {price}, כי היום יום ראשון."],
          ["{offer}? Ach, Quatsch. {price}. Weniger ist nicht drin.", "{offer}? אוי, שטויות. {price}. פחות מזה אין."],
        ],
        accept: [
          ["Na gut, {offer}. Aber nur, weil du's bist.", "נו טוב, {offer}. אבל רק בגללך."],
          ["{offer}… Mensch, ich bin zu weich. Nimm's mit.", "{offer}... בנאדם, אני רך מדי. קח את זה."],
          ["Is gut, {offer}. Erzähl's aber keinem!", "בסדר, {offer}. אבל אל תספר לאף אחד!"],
        ],
        final: [
          ["{price}. Letztes Wort. Ich hab auch Hunger.", "{price}. מילה אחרונה. גם אני רעב."],
          ["{price}, sonst bleibt es hier. Basta.", "{price}, אחרת זה נשאר פה. וזהו."],
        ],
        refuse: [
          ["Nee, lass mal. Das bleibt bei mir.", "לא, עזוב. זה נשאר אצלי."],
          ["Schluss jetzt. Komm wieder, wenn du Geld hast.", "די עכשיו. תחזור כשיהיה לך כסף."],
        ],
        insult: [
          ["Wat?! Für das Geld kriegst du nicht mal 'ne Schrippe!", "מה?! בכסף הזה לא תקבל אפילו לחמנייה!"],
          ["Junge, Junge. Das ist eine Antiquität, kein Kaugummi!", "אוי ואבוי. זה פריט עתיק, לא מסטיק!"],
        ],
        confused: [
          ["Hä? Sprich mal deutlich.", "מה? תדבר ברור."],
          ["Versteh ich nicht. Noch mal, langsam.", "לא מבין. עוד פעם, לאט."],
        ],
        thanks: [
          ["Danke. Und pass gut drauf auf, ja?", "תודה. ותשמור על זה טוב, כן?"],
          ["Na also. War doch nicht so schwer.", "נו, הנה. זה לא היה כל כך קשה."],
          ["Danke dir. Du hast ein gutes Auge.", "תודה לך. יש לך עין טובה."],
        ],
        bye: [
          ["Tschüss. Und lass die Finger von Fälschungen!", "ביי. ותתרחק מזיופים!"],
          ["Jo, bis nächsten Sonntag.", "כן, נתראה ביום ראשון הבא."],
          ["Mach's gut. Grüß deine Oma.", "שיהיה לך טוב. תמסור דרישת שלום לסבתא."],
        ],
        chat: [
          ["Hier stand früher die Mauer. Genau hier!", "פעם עמדה כאן החומה. בדיוק כאן!"],
          ["Ich bin im Osten aufgewachsen. In der DDR.", "גדלתי במזרח. בגרמניה המזרחית."],
          ["Das Ampelmännchen kommt aus dem Osten. Unser Held!", "האיש הקטן ברמזור בא מהמזרח. הגיבור שלנו!"],
          ["Früher hatten wir die Ostmark. Heute sammeln die Leute sie.", "פעם היה לנו המארק המזרחי. היום אנשים אוספים אותו."],
          ["Ich mecker viel, aber ich mein's nicht so.", "אני מתלונן הרבה, אבל אני לא מתכוון לזה."],
          ["Die Leute denken, alter Kram ist Müll. Falsch!", "אנשים חושבים שדברים ישנים הם זבל. טעות!"],
        ],
        buy: [
          ["Zeig mal… {item}. Ich gebe dir {price}.", "תראה... {item}. אני אתן לך {price}."],
          ["Hm, nicht schlecht. {price}, mehr nicht.", "הממ, לא רע. {price}, לא יותר."],
          ["Ach, {item}! {price}, bar auf die Hand.", "אה, {item}! {price}, מזומן ביד."],
        ],
        swap: [
          ["Tauschen? Von dir: {item}. Von mir: {offer}.", "להחליף? ממך: {item}. ממני: {offer}."],
          ["Ich hab 'ne Idee: {item} für mich, {offer} für dich.", "יש לי רעיון: {item} בשבילי, {offer} בשבילך."],
        ],
        nobuy: [
          ["Nee, so was hab ich schon kistenweise.", "לא, יש לי ארגזים מזה."],
          ["Das will keiner. Tut mir leid.", "אף אחד לא רוצה את זה. מצטער."],
        ],
      } },

    { id: "vinyl", name: ["Jonas", "יונס"], stall: ["Jonas' Plattenkiste", "ארגז התקליטים של יונס"],
      look: { g: "m", age: "adult", skin: "s2", hair: "long", hairColor: "brown", beard: "full", hat: "beanie", glasses: true, shirt: "#222831", apron: null, extra: "none" },
      awning: ["#222831", "#f2a65a"],
      style: "friendly",
      markup: 1.4, floor: 0.85, give: 0.55, patience: 6, touchy: 0.45,
      lines: {
        hello: [
          ["Hey! Hörst du das? Original-Pressung von 1977!", "היי! שומע את זה? הדפסה מקורית מ־1977!"],
          ["Hi, ich bin {name}! Magst du Musik?", "היי, אני {name}! אתה אוהב מוזיקה?"],
          ["Na, du siehst aus wie jemand mit gutem Geschmack!", "נו, אתה נראה כמו מישהו עם טעם טוב!"],
        ],
        price: [
          ["Oh, {item}! Super Wahl. {price}.", "או, {item}! בחירה מעולה. {price}."],
          ["Das hier? {price}. Hör mal, wie das klingt!", "זה? {price}. תקשיב איך זה נשמע!"],
          ["Für {price} gehört es dir. Ein Klassiker!", "ב־{price} זה שלך. קלאסיקה!"],
        ],
        counter: [
          ["{offer}? Hm… Das ist echt selten. {price}?", "{offer}? הממ... זה ממש נדיר. {price}?"],
          ["Ach komm, {offer}? Sagen wir {price}, okay?", "נו באמת, {offer}? נגיד {price}, בסדר?"],
          ["{offer} ist knapp. Ich mach dir {price}.", "{offer} זה קצת מעט. אני אעשה לך {price}."],
        ],
        accept: [
          ["{offer}? Okay, für einen echten Fan!", "{offer}? אוקיי, בשביל מעריץ אמיתי!"],
          ["Deal! {offer}. Musik gehört zu Leuten, die sie lieben.", "סגרנו! {offer}. מוזיקה שייכת לאנשים שאוהבים אותה."],
          ["Na gut, {offer}. Du hast mich überredet.", "טוב, {offer}. שכנעת אותי."],
        ],
        final: [
          ["{price}. Tiefer geht echt nicht, sorry.", "{price}. יותר נמוך באמת אי אפשר, סליחה."],
          ["Mein letztes Angebot: {price}.", "ההצעה האחרונה שלי: {price}."],
        ],
        refuse: [
          ["Schade. Dann hör ich sie eben selbst.", "חבל. אז אני אקשיב לזה בעצמי."],
          ["Nee, sorry. Das ist mir zu wenig.", "לא, סליחה. זה מעט מדי בשבילי."],
        ],
        insult: [
          ["Autsch! Das tut meinen Ohren weh.", "אאוץ'! זה כואב לי באוזניים."],
          ["So wenig? Das ist ja wie ein Kratzer auf der Platte!", "כל כך מעט? זה כמו שריטה על התקליט!"],
        ],
        confused: [
          ["Sorry, die Musik ist zu laut. Was?", "סליחה, המוזיקה חזקה מדי. מה?"],
          ["Hä? Das versteh ich nicht ganz.", "מה? אני לא ממש מבין."],
        ],
        thanks: [
          ["Danke! Viel Spaß beim Hören!", "תודה! תהנה מההאזנה!"],
          ["Super! Und immer schön abstauben!", "מעולה! ותמיד לנקות מאבק!"],
          ["Danke dir! Gute Musik macht glücklich.", "תודה לך! מוזיקה טובה משמחת."],
        ],
        bye: [
          ["Ciao! Und hör mal Kraftwerk!", "צ'או! ותקשיב פעם לקראפטוורק!"],
          ["Tschüss! Komm wieder, ich krieg ständig neue Platten.", "ביי! תחזור, כל הזמן מגיעים אליי תקליטים חדשים."],
          ["Bis bald! Rock on!", "נתראה! רוק און!"],
        ],
        chat: [
          ["Berlin ist die Stadt der Techno-Musik. Wusstest du das?", "ברלין היא עיר מוזיקת הטכנו. ידעת?"],
          ["David Bowie hat in Berlin gewohnt. In Schöneberg!", "דייוויד בואי גר בברלין. בשנברג!"],
          ["Eine Platte dreht sich dreiunddreißig Mal pro Minute.", "תקליט מסתובב שלושים ושלוש פעמים בדקה."],
          ["Kassetten? Die kommen wieder. Glaub mir!", "קלטות? הן חוזרות. תאמין לי!"],
          ["Ich hab zu Hause dreitausend Platten. Meine Mutter sagt: zu viele.", "יש לי בבית שלושת אלפים תקליטים. אמא שלי אומרת: יותר מדי."],
          ["Diese alte Kamera funktioniert noch! Mit echtem Film.", "המצלמה הישנה הזאת עוד עובדת! עם פילם אמיתי."],
        ],
      } },

    { id: "clothes", name: ["Mia", "מיה"], stall: ["Mias Vintage-Schatzkiste", "תיבת האוצר הווינטג' של מיה"],
      look: { g: "f", age: "adult", skin: "s5", hair: "braids", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#b5179e", apron: null, extra: "earrings" },
      awning: ["#b5179e", "#fde2f3"],
      style: "flatterer",
      markup: 1.7, floor: 0.8, give: 0.6, patience: 4, touchy: 0.4,
      lines: {
        hello: [
          ["Hey, du Stilikone! Komm, schau dich um!", "היי, אייקון סטייל! בוא, תסתכל מסביב!"],
          ["Wow, dein Look ist toll! Ich bin {name}.", "וואו, הלוק שלך מעולה! אני {name}."],
          ["Hallo! Alles hier ist Vintage. Alles Unikate!", "שלום! הכול כאן וינטג'. הכול יחיד במינו!"],
        ],
        price: [
          ["Oh, {item}! Perfekt für dich. {price}.", "או, {item}! מושלם בשבילך. {price}."],
          ["Das steht dir so gut! Nur {price}.", "זה כל כך מתאים לך! רק {price}."],
          ["Echt aus den Achtzigern! {price}, Schatz.", "באמת משנות השמונים! {price}, מותק."],
        ],
        counter: [
          ["{offer}? Ach, du bist süß. {price}.", "{offer}? אוי, אתה חמוד. {price}."],
          ["{offer}? Für dich, nur für dich: {price}.", "{offer}? בשבילך, רק בשבילך: {price}."],
          ["{offer}? Hm. Du hast so schöne Augen… {price}.", "{offer}? הממ. יש לך עיניים כל כך יפות... {price}."],
        ],
        accept: [
          ["{offer}? Na gut, weil es dir so gut steht!", "{offer}? טוב, כי זה כל כך הולם אותך!"],
          ["Okay, {offer}! Du wirst toll aussehen.", "אוקיי, {offer}! אתה תיראה מדהים."],
          ["Deal, {offer}! Die ganze Stadt wird gucken.", "סגרנו, {offer}! כל העיר תסתכל."],
        ],
        final: [
          ["{price}, Liebling. Weniger geht nicht.", "{price}, מותק. פחות מזה אי אפשר."],
          ["Letzter Preis: {price}. Und nur, weil ich dich mag.", "מחיר אחרון: {price}. ורק כי אני מחבבת אותך."],
        ],
        refuse: [
          ["Schade! Aber du kommst wieder, ich weiß es.", "חבל! אבל אתה תחזור, אני יודעת."],
          ["Nee, Liebling. So billig kann ich nicht.", "לא, מותק. כל כך זול אני לא יכולה."],
        ],
        insult: [
          ["Oh! Das tut weh, Schatz. Mitten ins Herz!", "או! זה כואב, מותק. ממש ללב!"],
          ["So wenig? Für echtes Vintage? Nie im Leben!", "כל כך מעט? על וינטג' אמיתי? בחיים לא!"],
        ],
        confused: [
          ["Wie bitte, Schatz? Noch mal?", "סליחה, מותק? עוד פעם?"],
          ["Hä? Das hab ich nicht gecheckt.", "מה? לא קלטתי."],
        ],
        thanks: [
          ["Danke! Du siehst fantastisch aus!", "תודה! אתה נראה פנטסטי!"],
          ["Danke dir! Trag es mit Stolz!", "תודה לך! תלבש את זה בגאווה!"],
          ["Super! Schick mir ein Foto, ja?", "מעולה! תשלח לי תמונה, כן?"],
        ],
        bye: [
          ["Tschüssi! Bleib so stylisch!", "ביי ביי! תישאר כזה מסוגנן!"],
          ["Ciao, Liebling! Bis bald!", "צ'או, מותק! נתראה!"],
          ["Bye! Und vergiss nicht: Second-Hand ist cool!", "ביי! ואל תשכח: יד שנייה זה מגניב!"],
        ],
        chat: [
          ["Second-Hand ist gut für die Umwelt. Und für dein Konto!", "יד שנייה טוב לסביבה. וגם לחשבון הבנק שלך!"],
          ["In Kreuzberg tragen alle Schwarz. Ich nicht!", "בקרויצברג כולם לובשים שחור. אני לא!"],
          ["Diese Jacke hat schon drei Leben gelebt.", "הז'קט הזה כבר חי שלושה גלגולים."],
          ["Meine Oma hat mir das Nähen beigebracht.", "סבתא שלי לימדה אותי לתפור."],
          ["Am Sonntag kommen Leute aus der ganzen Welt hierher.", "ביום ראשון מגיעים לכאן אנשים מכל העולם."],
          ["Du hast so einen guten Geschmack. Echt jetzt!", "יש לך טעם כל כך טוב. באמת!"],
        ],
      } },

    { id: "toys", name: ["Werner", "ורנר"], stall: ["Opa Werners Spielzeugkiste", "ארגז הצעצועים של סבא ורנר"],
      look: { g: "m", age: "old", skin: "s1", hair: "short", hairColor: "white", beard: "full", hat: "straw", glasses: true, shirt: "#c44536", apron: null, extra: "none" },
      awning: ["#f4c542", "#2a6f97"],
      style: "sleepy",
      markup: 1.15, floor: 0.75, give: 0.7, patience: 5, touchy: 0.35,
      lines: {
        hello: [
          ["Hm? Oh! Ich hab nur kurz die Augen zugemacht.", "הממ? או! רק עצמתי עיניים לרגע."],
          ["Guten Tag! Ich bin Opa {name}. Gähn…", "שלום! אני סבא {name}. (מפהק)..."],
          ["Na, mein Kind? Willst du spielen?", "נו, ילד יקר? רוצה לשחק?"],
        ],
        price: [
          ["Ach, {item}… das kostet {price}. Glaub ich.", "אה, {item}... זה עולה {price}. אני חושב."],
          ["Das war mal meins, als ich klein war. {price}.", "זה היה שלי כשהייתי קטן. {price}."],
          ["Hm… {price}? Ja, {price}.", "הממ... {price}? כן, {price}."],
        ],
        counter: [
          ["{offer}? Ach… na, sagen wir {price}.", "{offer}? אה... נו, נגיד {price}."],
          ["Hm, {offer}… Ich bin so müde. {price}?", "הממ, {offer}... אני כל כך עייף. {price}?"],
          ["{offer}? Zu meiner Zeit… ach, egal. {price}.", "{offer}? בזמני... אה, לא משנה. {price}."],
        ],
        accept: [
          ["{offer}? Ja, ja, nimm's. Viel Spaß!", "{offer}? כן, כן, קח. תהנה!"],
          ["Na gut, {offer}. Hauptsache, jemand spielt damit.", "טוב, {offer}. העיקר שמישהו ישחק בזה."],
          ["{offer}… okay. Jetzt mach ich ein Nickerchen.", "{offer}... אוקיי. עכשיו אני הולך לנמנם."],
        ],
        final: [
          ["{price}, mein Kind. Das ist mein letzter Preis.", "{price}, ילד יקר. זה המחיר האחרון שלי."],
          ["{price}. Und dann schlafe ich weiter.", "{price}. ואז אני ממשיך לישון."],
        ],
        refuse: [
          ["Ach nee. Dann spiele ich eben selbst damit.", "אה, לא. אז אני אשחק בזה בעצמי."],
          ["Hm… nein. Ich bin zu müde zum Handeln.", "הממ... לא. אני עייף מדי בשביל להתמקח."],
        ],
        insult: [
          ["Was? So wenig? Jetzt bin ich wach!", "מה? כל כך מעט? עכשיו התעוררתי!"],
          ["Hoho! Dafür gibt's nicht mal eine Murmel.", "הוהו! בשביל זה לא מקבלים אפילו גולה."],
        ],
        confused: [
          ["Hä? Ich hab geträumt. Was hast du gesagt?", "מה? חלמתי. מה אמרת?"],
          ["Wie bitte? Sprich lauter, mein Kind.", "סליחה? תדבר חזק יותר, ילד יקר."],
        ],
        thanks: [
          ["Danke! Pass gut darauf auf.", "תודה! תשמור על זה טוב."],
          ["Schön, schön. Viel Spaß beim Spielen!", "יופי, יופי. תהנה מהמשחק!"],
          ["Danke, mein Kind. Das freut einen alten Mann.", "תודה, ילד יקר. זה משמח איש זקן."],
        ],
        bye: [
          ["Tschüss! Ich mach jetzt ein Nickerchen.", "ביי! אני הולך לנמנם עכשיו."],
          ["Auf Wiedersehen! Grüß deine Eltern.", "להתראות! תמסור דרישת שלום להורים."],
          ["Bis bald… zzz…", "נתראה... זזז..."],
        ],
        chat: [
          ["Als Kind hatte ich nur Murmeln. Und ich war glücklich!", "כשהייתי ילד היו לי רק גולות. והייתי מאושר!"],
          ["Kennst du „Mensch ärgere Dich nicht“? Ein deutsches Brettspiel.", "מכיר את „בנאדם, אל תתעצבן“? משחק לוח גרמני."],
          ["Der Teddybär kommt aus Deutschland. Von Steiff!", "הדובון בא מגרמניה. מחברת שטייף!"],
          ["Die Sonne hier macht so müde. Herrlich.", "השמש כאן כל כך מעייפת. נפלא."],
          ["Mein Enkel sagt, Spielzeug braucht heute Batterien. Pff!", "הנכד שלי אומר שהיום צעצועים צריכים סוללות. פף!"],
          ["Holzspielzeug aus dem Erzgebirge hält hundert Jahre.", "צעצועי עץ מהרי ארצגבירגה מחזיקים מאה שנה."],
        ],
      } },

    { id: "books", name: ["Margarete", "מרגרטה"], stall: ["Margaretes Bücherwelt", "עולם הספרים של מרגרטה"],
      look: { g: "f", age: "old", skin: "s2", hair: "bun", hairColor: "gray", beard: "none", hat: "none", glasses: true, shirt: "#6a4c93", apron: null, extra: "scarf" },
      awning: ["#6a4c93", "#f1e3c6"],
      style: "dramatic",
      markup: 1.35, floor: 0.85, give: 0.45, patience: 5, touchy: 0.5,
      lines: {
        hello: [
          ["Willkommen in meinem Reich der Wörter!", "ברוכים הבאים לממלכת המילים שלי!"],
          ["Ah! Ein Mensch, der liest! Wie wunderbar!", "אה! בן אדם שקורא! כמה נפלא!"],
          ["Ich bin {name}. Ich war Schauspielerin, weißt du?", "אני {name}. הייתי שחקנית, אתה יודע?"],
        ],
        price: [
          ["Ah, {item}! Ein Meisterwerk! {price}.", "אה, {item}! יצירת מופת! {price}."],
          ["Das hier hat mein Leben verändert! {price}.", "הדבר הזה שינה לי את החיים! {price}."],
          ["Für {price} kaufst du eine ganze Welt!", "ב־{price} אתה קונה עולם שלם!"],
        ],
        counter: [
          ["{offer}?! Oh, mein Herz! Nein, {price}.", "{offer}?! הו, ליבי! לא, {price}."],
          ["{offer}? Goethe würde weinen! {price}.", "{offer}? גתה היה בוכה! {price}."],
          ["Sein oder nicht sein… {price}, nicht {offer}.", "להיות או לא להיות... {price}, לא {offer}."],
        ],
        accept: [
          ["{offer}… Na gut! Die Kunst muss leben!", "{offer}... נו טוב! האמנות צריכה לחיות!"],
          ["Ach, {offer}. Ich bin zu weich für dieses Geschäft.", "אוי, {offer}. אני רכה מדי בשביל העסק הזה."],
          ["{offer}! Bravo! Vorhang auf für dich!", "{offer}! בראבו! מרימים את המסך בשבילך!"],
        ],
        final: [
          ["{price}. Das ist mein letzter Akt!", "{price}. זו המערכה האחרונה שלי!"],
          ["{price}, und der Vorhang fällt.", "{price}, והמסך יורד."],
        ],
        refuse: [
          ["Nein! Das bleibt bei mir. Für immer!", "לא! זה נשאר אצלי. לנצח!"],
          ["Die Vorstellung ist vorbei. Adieu!", "ההצגה נגמרה. אדייה!"],
        ],
        insult: [
          ["Wie bitte?! Das ist Literatur, kein Altpapier!", "סליחה?! זאת ספרות, לא נייר למחזור!"],
          ["Oh! Ich falle in Ohnmacht! So wenig!", "או! אני מתעלפת! כל כך מעט!"],
        ],
        confused: [
          ["Wie bitte? Sprich deutlich, wie auf der Bühne!", "סליחה? תדבר ברור, כמו על הבמה!"],
          ["Hm? Das verstehe ich nicht. Noch einmal, bitte.", "הממ? אני לא מבינה. עוד פעם, בבקשה."],
        ],
        thanks: [
          ["Danke! Lies es langsam, mit Gefühl!", "תודה! תקרא את זה לאט, עם רגש!"],
          ["Bravo! Ein Buch ist ein Freund fürs Leben.", "בראבו! ספר הוא חבר לכל החיים."],
          ["Danke! Und vergiss nicht: Lesen macht klug.", "תודה! ואל תשכח: קריאה מחכימה."],
        ],
        bye: [
          ["Adieu! Bis zum nächsten Kapitel!", "אדייה! עד הפרק הבא!"],
          ["Auf Wiedersehen, mein Publikum!", "להתראות, הקהל שלי!"],
          ["Tschüss! Und mach mal den Fernseher aus!", "ביי! ותכבה קצת את הטלוויזיה!"],
        ],
        chat: [
          ["Goethe, Schiller, Kafka… alle sind hier in meiner Kiste!", "גתה, שילר, קפקא... כולם כאן בארגז שלי!"],
          ["Donaudampfschifffahrt! Im Deutschen klebt man Wörter zusammen.", "שיט ספינות קיטור בדנובה, במילה אחת! בגרמנית מדביקים מילים יחד."],
          ["Im Deutschen schreibt man alle Nomen groß. Elegant, oder?", "בגרמנית כותבים כל שם עצם באות גדולה. אלגנטי, לא?"],
          ["Ich habe vierzig Jahre am Theater gespielt.", "שיחקתי ארבעים שנה בתיאטרון."],
          ["Comics sind auch Literatur! Ehrlich.", "גם קומיקס זה ספרות! באמת."],
          ["Die Brüder Grimm haben hier in Berlin gelebt.", "האחים גרים גרו כאן בברלין."],
        ],
      } },

    { id: "imbiss", name: ["Ronny", "רוני"], stall: ["Ronnys Currywurst", "הקרי־וורסט של רוני"],
      look: { g: "m", age: "adult", skin: "s2", hair: "buzz", hairColor: "blond", beard: "stubble", hat: "cap", glasses: false, shirt: "#ffffff", apron: "#d62828", extra: "none" },
      awning: ["#d62828", "#ffd23f"],
      style: "stubborn",
      markup: 1.1, floor: 0.95, give: 0.25, patience: 3, touchy: 0.6,
      lines: {
        hello: [
          ["Na? Currywurst mit oder ohne Darm?", "נו? קרי־וורסט עם קליפה או בלי?"],
          ["Tach! Ich bin {name}. Hunger, wa?", "שלום! אני {name}. רעב, הא?"],
          ["Hier gibt's die beste Wurst von Berlin. Punkt.", "כאן יש את הנקניקייה הכי טובה בברלין. נקודה."],
        ],
        price: [
          ["Ah, {item}. Macht {price}.", "אה, {item}. זה {price}."],
          ["Macht {price}. Frisch vom Grill!", "זה {price}. טרי מהגריל!"],
          ["Für dich? {price}. Wie für alle.", "בשבילך? {price}. כמו לכולם."],
        ],
        counter: [
          ["{offer}? Nee. Wurst ist Wurst. {price}.", "{offer}? לא. נקניקייה היא נקניקייה. {price}."],
          ["{offer}? Da lacht ja die Wurst. {price}.", "{offer}? אפילו הנקניקייה צוחקת. {price}."],
          ["Mensch, {offer}? Ich hab auch Miete. {price}.", "בנאדם, {offer}? גם לי יש שכר דירה. {price}."],
        ],
        accept: [
          ["Na gut, {offer}. Aber nur heute.", "טוב, {offer}. אבל רק היום."],
          ["{offer}… Mann, du bist hartnäckig. Okay.", "{offer}... בנאדם, אתה עקשן. אוקיי."],
          ["Jut, {offer}. Guten Appetit!", "טוב, {offer}. בתיאבון!"],
        ],
        final: [
          ["{price}. Und keinen Cent weniger.", "{price}. ולא סנט פחות."],
          ["{price}. Ende der Durchsage.", "{price}. סוף ההודעה."],
        ],
        refuse: [
          ["Nee, dann eben nicht. Der Nächste, bitte!", "לא, אז לא. הבא בתור, בבקשה!"],
          ["Hunger hast du, aber kein Geld, wa?", "רעב יש לך, אבל כסף אין, הא?"],
        ],
        insult: [
          ["Wat?! Dafür gibt's nicht mal Ketchup!", "מה?! בשביל זה אין אפילו קטשופ!"],
          ["Haha! Guter Witz. Der Nächste!", "חחח! בדיחה טובה. הבא!"],
        ],
        confused: [
          ["Hä? Laut hier. Noch mal!", "מה? רועש פה. עוד פעם!"],
          ["Versteh ich nicht. Wurst oder keine Wurst?", "לא מבין. נקניקייה או לא נקניקייה?"],
        ],
        thanks: [
          ["Danke. Lass es dir schmecken!", "תודה. בתיאבון!"],
          ["Bitte schön! Vorsicht, heiß!", "בבקשה! זהירות, חם!"],
          ["Danke! Die Soße ist mein Geheimrezept.", "תודה! הרוטב הוא המתכון הסודי שלי."],
        ],
        bye: [
          ["Tschüss! Bis zum nächsten Hunger!", "ביי! עד הרעב הבא!"],
          ["Mach's gut. Und iss mal was Ordentliches!", "שיהיה לך טוב. ותאכל משהו כמו שצריך!"],
          ["Jo, tschüss.", "כן, ביי."],
        ],
        chat: [
          ["Die Currywurst wurde 1949 in Berlin erfunden. Echt!", "הקרי־וורסט הומצאה ב־1949 בברלין. באמת!"],
          ["Die Berliner essen jedes Jahr Millionen Currywürste.", "תושבי ברלין אוכלים כל שנה מיליוני קרי־וורסט."],
          ["Pommes rot-weiß heißt: mit Ketchup und Mayo.", "צ'יפס אדום־לבן זה: עם קטשופ ומיונז."],
          ["Ich steh hier seit zwanzig Jahren. Bei Regen und Schnee.", "אני עומד פה עשרים שנה. בגשם ובשלג."],
          ["Vegane Currywurst? Hab ich auch. Gar nicht schlecht!", "קרי־וורסט טבעונית? יש לי גם. בכלל לא רעה!"],
        ],
      } },

    { id: "obst", name: ["Ayşe", "עיישה"], stall: ["Ayşes Obst & Gemüse", "הפירות והירקות של עיישה"],
      look: { g: "f", age: "adult", skin: "s3", hair: "ponytail", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#2a9d8f", apron: "#f4a261", extra: "earrings" },
      awning: ["#2a9d8f", "#ffe8a3"],
      style: "dramatic",
      markup: 1.25, floor: 0.85, give: 0.4, patience: 4, touchy: 0.55,
      lines: {
        hello: [
          ["Komm, komm! Frisches Obst, frisches Gemüse!", "בוא, בוא! פירות טריים, ירקות טריים!"],
          ["Hallo, Schatz! Ich bin {name}. Probier mal!", "שלום, מותק! אני {name}. תטעם!"],
          ["Alles frisch von heute Morgen! Was brauchst du?", "הכול טרי מהבוקר! מה אתה צריך?"],
        ],
        price: [
          ["Ah, {item}! {price}. Super Qualität!", "אה, {item}! {price}. איכות מעולה!"],
          ["Schau, wie schön! {price}, Schatz.", "תראה כמה יפה! {price}, מותק."],
          ["Heute nur {price}! Greif zu!", "היום רק {price}! קדימה, לקחת!"],
        ],
        counter: [
          ["{offer}? Nee, nee! {price}. Letzte Woche war's teurer!", "{offer}? לא, לא! {price}. בשבוע שעבר זה היה יותר יקר!"],
          ["{offer}?! Willst du mich ruinieren? {price}!", "{offer}?! אתה רוצה להרוס אותי? {price}!"],
          ["Hör mal, Schatz: {price}. Nicht {offer}.", "תקשיב, מותק: {price}. לא {offer}."],
        ],
        accept: [
          ["Na gut, {offer}! Weil du so lieb guckst.", "טוב, {offer}! כי אתה מסתכל כל כך מתוק."],
          ["{offer}. Okay! Aber erzähl's nicht meinem Mann!", "{offer}. אוקיי! אבל אל תספר לבעלי!"],
          ["Abgemacht, {offer}! Hier, noch eine Mandarine dazu.", "סגרנו, {offer}! הנה, עוד קלמנטינה בתוספת."],
        ],
        final: [
          ["{price}. Billiger findest du nirgends!", "{price}. יותר זול לא תמצא בשום מקום!"],
          ["Letzter Preis: {price}. Ehrenwort!", "מחיר אחרון: {price}. מילה של כבוד!"],
        ],
        refuse: [
          ["Dann geh doch zum Supermarkt! Tschüss!", "אז לך לסופרמרקט! ביי!"],
          ["Nee, so nicht. Der Nächste, bitte!", "לא, לא ככה. הבא בתור, בבקשה!"],
        ],
        insult: [
          ["Was?! Soll ich mein Obst verschenken?", "מה?! שאני אחלק את הפירות שלי בחינם?"],
          ["Oh, mein Herz! Meine armen Kinder! Nein!", "אוי, הלב שלי! הילדים המסכנים שלי! לא!"],
        ],
        confused: [
          ["Wie? Sag noch mal, hier ist es laut!", "מה? תגיד שוב, רועש פה!"],
          ["Hä? Was willst du denn jetzt?", "מה? מה אתה רוצה עכשיו?"],
        ],
        thanks: [
          ["Danke, Schatz! Guten Appetit!", "תודה, מותק! בתיאבון!"],
          ["Danke! Gesund und lecker!", "תודה! בריא וטעים!"],
          ["Bitte schön! Und komm wieder, ja?", "בבקשה! ותחזור, כן?"],
        ],
        bye: [
          ["Tschüss! Grüß die Familie!", "ביי! דרישת שלום למשפחה!"],
          ["Bis bald, Schatz!", "נתראה, מותק!"],
          ["Tschüssi! Morgen hab ich Kirschen!", "ביי! מחר יהיו לי דובדבנים!"],
        ],
        chat: [
          ["Meine Eltern kamen aus der Türkei. Ich bin echte Berlinerin!", "ההורים שלי באו מטורקיה. אני ברלינאית אמיתית!"],
          ["Im Sommer sind die Erdbeeren aus Brandenburg die besten.", "בקיץ התותים מברנדנבורג הם הכי טובים."],
          ["Spargel! Im Frühling sind die Deutschen verrückt danach.", "אספרגוס! באביב הגרמנים משתגעים עליו."],
          ["Ich stehe jeden Tag um fünf Uhr auf.", "אני קמה כל יום בחמש בבוקר."],
          ["Ein Apfel am Tag, und du brauchst keinen Arzt!", "תפוח ביום, ולא צריך רופא!"],
          ["Am Maybachufer gibt es einen großen Markt. Kennst du den?", "ליד מייבאכאופר יש שוק גדול. מכיר?"],
        ],
      } },

    // ───────────── town: Kreuzberg ─────────────
    { id: "spaeti", name: ["Kemal", "כמאל"], stall: ["Kemals Späti", "הספטי של כמאל"],
      look: { g: "m", age: "adult", skin: "s4", hair: "curly", hairColor: "black", beard: "short", hat: "none", glasses: false, shirt: "#3a3a5c", apron: null, extra: "necklace" },
      awning: ["#3a3a5c", "#ffcf56"],
      style: "sleepy",
      markup: 1.2, floor: 0.9, give: 0.5, patience: 3, touchy: 0.45,
      lines: {
        hello: [
          ["Na? Ich hab die ganze Nacht gearbeitet.", "נו? עבדתי כל הלילה."],
          ["Hey… willkommen im Späti. Ich bin {name}.", "היי... ברוך הבא לספטי. אני {name}."],
          ["Guten Morgen… oder Abend? Egal.", "בוקר טוב... או ערב? לא משנה."],
        ],
        price: [
          ["Ah, {item}… {price}.", "אה, {item}... {price}."],
          ["Das? {price}. Kalt aus dem Kühlschrank.", "זה? {price}. קר מהמקרר."],
          ["Macht {price}. Gähn… sorry.", "זה {price}. (מפהק)... סליחה."],
        ],
        counter: [
          ["{offer}? Hm… zu müde zum Streiten. {price}.", "{offer}? הממ... עייף מדי בשביל להתווכח. {price}."],
          ["{offer}? Nee, nee… {price}.", "{offer}? לא, לא... {price}."],
          ["{offer}, ja? Nachts kostet's mehr. {price}.", "{offer}, כן? בלילה זה עולה יותר. {price}."],
        ],
        accept: [
          ["{offer}… okay, okay. Nimm's.", "{offer}... אוקיי, אוקיי. קח."],
          ["Na gut, {offer}. Ich will nur noch schlafen.", "טוב, {offer}. אני רק רוצה לישון."],
          ["{offer}. Passt. Schönen Tag noch.", "{offer}. מתאים. המשך יום טוב."],
        ],
        final: [
          ["{price}. Mehr geht nicht… gähn.", "{price}. יותר מזה אי אפשר... (מפהק)."],
          ["Letztes Wort: {price}. Dann Kaffee.", "מילה אחרונה: {price}. ואז קפה."],
        ],
        refuse: [
          ["Nee… lass mal. Ich mach jetzt Pause.", "לא... עזוב. אני עושה עכשיו הפסקה."],
          ["Sorry, so nicht. Komm heute Nacht wieder.", "סליחה, לא ככה. תחזור הלילה."],
        ],
        insult: [
          ["Hä? So wenig? Jetzt bin ich wach, danke.", "מה? כל כך מעט? עכשיו התעוררתי, תודה."],
          ["Haha. Nee. Das reicht nicht mal fürs Pfand.", "חחח. לא. זה לא מספיק אפילו לפיקדון על בקבוק."],
        ],
        confused: [
          ["Was? Ich hab nur halb zugehört…", "מה? הקשבתי רק בחצי אוזן..."],
          ["Hä? Noch mal. Langsam, bitte.", "מה? עוד פעם. לאט, בבקשה."],
        ],
        thanks: [
          ["Danke. Schönen Abend noch.", "תודה. ערב נעים."],
          ["Danke dir. Pfandflaschen kannst du hier abgeben.", "תודה לך. בקבוקי פיקדון אפשר להחזיר כאן."],
          ["Merci. Bis später.", "מרסי. נתראה אחר כך."],
        ],
        bye: [
          ["Tschau. Ich bin immer hier. Immer.", "צ'או. אני תמיד כאן. תמיד."],
          ["Bis später… oder morgen… oder heute Nacht.", "נתראה אחר כך... או מחר... או הלילה."],
          ["Tschüss. Pass auf dich auf.", "ביי. תשמור על עצמך."],
        ],
        chat: [
          ["Späti heißt Spätkauf. Offen, wenn alles zu ist.", "ספטי זה קיצור של קנייה מאוחרת. פתוח כשהכול סגור."],
          ["Sonntags sind in Deutschland fast alle Läden zu. Aber ich nicht!", "בימי ראשון בגרמניה כמעט כל החנויות סגורות. אבל אני לא!"],
          ["Pfand! Für eine Plastikflasche kriegst du fünfundzwanzig Cent zurück.", "פיקדון! על בקבוק פלסטיק מקבלים בחזרה עשרים וחמישה סנט."],
          ["Die Leute sitzen hier draußen und trinken Club-Mate. Berlin eben.", "אנשים יושבים פה בחוץ ושותים קלוב־מאטה. ככה זה בברלין."],
          ["Ich schlafe am Tag und arbeite in der Nacht. Wie eine Eule.", "אני ישן ביום ועובד בלילה. כמו ינשוף."],
          ["Kreuzberg schläft nie. Ich leider auch nicht.", "קרויצברג אף פעם לא ישנה. גם אני לא, לצערי."],
        ],
      } },

    { id: "baeckerei", name: ["Frau Schulze", "גברת שולצה"], stall: ["Bäckerei Schulze – seit 1958", "מאפיית שולצה – מאז 1958"],
      look: { g: "f", age: "adult", skin: "s1", hair: "short", hairColor: "red", beard: "none", hat: "none", glasses: false, shirt: "#f6e7cb", apron: "#8c5a3c", extra: "none" },
      awning: ["#8c5a3c", "#fff4e0"],
      style: "fixed",
      markup: 1.0, floor: 1.0, give: 0.2, patience: 2, touchy: 0.7,
      lines: {
        hello: [
          ["Guten Morgen! Was darf's sein?", "בוקר טוב! מה תרצה?"],
          ["Der Nächste, bitte!", "הבא בתור, בבקשה!"],
          ["Morgen! Die Schrippen sind noch warm.", "בוקר! הלחמניות עוד חמות."],
        ],
        price: [
          ["Gern. Das macht {price}.", "בשמחה. זה {price}."],
          ["{price}. Steht auf dem Schild.", "{price}. כתוב על השלט."],
          ["Ah, {item}. Das macht {price}, bitte.", "אה, {item}. זה {price}, בבקשה."],
        ],
        counter: [
          ["Wir handeln hier nicht. {price}, bitte.", "אנחנו לא מתמקחים כאן. {price}, בבקשה."],
          ["Das ist eine Bäckerei, kein Flohmarkt. {price}.", "זאת מאפייה, לא שוק פשפשים. {price}."],
          ["{offer}? Nein. Der Preis ist {price}. Wie immer.", "{offer}? לא. המחיר הוא {price}. כמו תמיד."],
        ],
        accept: [
          ["Gut. Das passt so.", "טוב. זה מתאים ככה."],
          ["Stimmt so? Danke schön!", "ככה בסדר? תודה רבה!"],
          ["Na bitte. Geht doch.", "נו, הנה. אפשר ככה."],
        ],
        final: [
          ["{price}. Das ist der Preis.", "{price}. זה המחיר."],
          ["Preis ist Preis: {price}.", "מחיר זה מחיר: {price}."],
        ],
        refuse: [
          ["Dann eben nicht. Der Nächste, bitte!", "אז לא. הבא בתור, בבקשה!"],
          ["Tut mir leid, hier wird nicht gehandelt.", "מצטערת, כאן לא מתמקחים."],
        ],
        insult: [
          ["Junge, Junge. Hier wird nicht gefeilscht!", "אוי ואבוי. כאן לא מתמקחים!"],
          ["Wie bitte? Unsere Preise sind fest. Wie Brot von gestern!", "סליחה? המחירים שלנו קבועים. קשים כמו לחם של אתמול!"],
        ],
        confused: [
          ["Wie bitte? Was möchtest du?", "סליחה? מה תרצה?"],
          ["Das hab ich nicht verstanden. Brot oder Brötchen?", "לא הבנתי. לחם או לחמנייה?"],
        ],
        thanks: [
          ["Danke schön! Schönen Tag noch!", "תודה רבה! המשך יום נעים!"],
          ["Danke! Und guten Appetit.", "תודה! ובתיאבון."],
          ["Danke! Brauchst du eine Tüte?", "תודה! צריך שקית?"],
        ],
        bye: [
          ["Auf Wiedersehen!", "להתראות!"],
          ["Tschüss, bis morgen!", "ביי, עד מחר!"],
          ["Wiedersehen! Morgen gibt's Mohnschnecken.", "להתראות! מחר יש שבלולי פרג."],
        ],
        chat: [
          ["In Berlin sagt man nicht Berliner. Man sagt Pfannkuchen!", "בברלין לא אומרים Berliner. אומרים Pfannkuchen!"],
          ["Ein Brötchen heißt in Berlin Schrippe.", "לחמנייה נקראת בברלין Schrippe."],
          ["Ich stehe jeden Tag um drei Uhr auf. Zum Backen.", "אני קמה כל יום בשלוש לפנות בוקר. כדי לאפות."],
          ["Deutschland hat über dreitausend Brotsorten.", "בגרמניה יש יותר משלושת אלפים סוגי לחם."],
          ["Franzbrötchen kommen aus Hamburg. Aber die Berliner lieben sie auch.", "פרנצברטכן באים מהמבורג. אבל גם הברלינאים אוהבים אותם."],
          ["Kaffee und Kuchen um drei Uhr. Das ist heilig!", "קפה ועוגה בשלוש. זה קדוש!"],
        ],
      } },

    { id: "doener", name: ["Mehmet", "מהמט"], stall: ["Mehmets Döner", "הדונר של מהמט"],
      look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "black", beard: "mustache", hat: "none", glasses: false, shirt: "#ffffff", apron: "#1d3557", extra: "none" },
      awning: ["#e63946", "#f1faee"],
      style: "flatterer",
      markup: 1.15, floor: 0.9, give: 0.4, patience: 3, touchy: 0.5,
      lines: {
        hello: [
          ["Hallo, mein Freund! Ich bin {name}!", "שלום, חבר שלי! אני {name}!"],
          ["Willkommen, Chef! Heute siehst du super aus!", "ברוך הבא, בוס! היום אתה נראה מעולה!"],
          ["Ah, da ist ja mein Lieblingsmensch!", "אה, הנה הבן אדם האהוב עליי!"],
        ],
        price: [
          ["Ah, {item}! Für dich nur {price}.", "אה, {item}! בשבילך רק {price}."],
          ["{price}, mein Freund. Mit allem und scharf?", "{price}, חבר שלי. עם הכול וחריף?"],
          ["Für so einen netten Menschen? {price}!", "לבן אדם כל כך נחמד? {price}!"],
        ],
        counter: [
          ["{offer}? Ach, mein Freund… {price}, okay?", "{offer}? אוי, חבר שלי... {price}, בסדר?"],
          ["Du bist so sympathisch! Aber {offer}? {price}.", "אתה כל כך נחמד! אבל {offer}? {price}."],
          ["{offer}… nee, Chef. {price}, mit extra Soße!", "{offer}... לא, בוס. {price}, עם תוספת רוטב!"],
        ],
        accept: [
          ["{offer}! Für dich mach ich alles, Chef!", "{offer}! בשבילך אני עושה הכול, בוס!"],
          ["Okay, {offer}. Weil du so ein gutes Herz hast.", "אוקיי, {offer}. כי יש לך לב טוב."],
          ["{offer}, abgemacht! Du bist super!", "{offer}, סגרנו! אתה מעולה!"],
        ],
        final: [
          ["{price}, mein Freund. Billiger geht nicht.", "{price}, חבר שלי. יותר זול אי אפשר."],
          ["Ehrlich, Chef: {price}. Mein letztes Wort.", "באמת, בוס: {price}. המילה האחרונה שלי."],
        ],
        refuse: [
          ["Ach, schade! Aber du bist trotzdem mein Freund.", "אוי, חבל! אבל אתה עדיין חבר שלי."],
          ["Nee, sorry, Chef. So geht's nicht.", "לא, סליחה, בוס. ככה זה לא הולך."],
        ],
        insult: [
          ["Oh! Mein Herz! Und mein Fleisch!", "או! הלב שלי! והבשר שלי!"],
          ["Haha, du Spaßvogel! Dafür gibt's nur Zwiebeln.", "חחח, ליצן! בשביל זה יש רק בצל."],
        ],
        confused: [
          ["Wie, mein Freund? Mit Zwiebeln oder ohne?", "מה, חבר שלי? עם בצל או בלי?"],
          ["Sorry, Chef, was? Der Grill ist so laut.", "סליחה, בוס, מה? הגריל כל כך רועש."],
        ],
        thanks: [
          ["Danke, Chef! Guten Appetit!", "תודה, בוס! בתיאבון!"],
          ["Afiyet olsun! Das heißt: Guten Appetit!", "אפייט אולסון! זה אומר: בתיאבון!"],
          ["Danke! Bis morgen, ja? Ich warte!", "תודה! נתראה מחר, כן? אני מחכה!"],
        ],
        bye: [
          ["Tschüss, mein Freund! Komm bald wieder!", "ביי, חבר שלי! תחזור בקרוב!"],
          ["Ciao, Chef! Schönen Tag!", "צ'או, בוס! יום טוב!"],
          ["Bis bald! Du bist der Sonnenschein von Kreuzberg!", "נתראה! אתה קרן השמש של קרויצברג!"],
        ],
        chat: [
          ["Der Döner im Brot wurde in Berlin erfunden. In den Siebzigern!", "הדונר בלחם הומצא בברלין. בשנות השבעים!"],
          ["„Mit allem und scharf“: So bestellt man in Berlin!", "„עם הכול וחריף“: ככה מזמינים בברלין!"],
          ["Mein Vater hatte diesen Laden. Jetzt ich!", "לאבא שלי היה הדוכן הזה. עכשיו לי!"],
          ["Ayran ist Joghurt zum Trinken. Mit Salz! Probier mal.", "איירן זה יוגורט לשתייה. עם מלח! תטעם."],
          ["In Berlin gibt es mehr Döner als in Istanbul. Sagt man.", "בברלין יש יותר דונר מאשר באיסטנבול. ככה אומרים."],
          ["Du hast so ein schönes Lächeln, weißt du das?", "יש לך חיוך כל כך יפה, אתה יודע?"],
        ],
      } },

    // ───────────── nature: Grunewald ─────────────
    { id: "kiosk", name: ["Gisela", "גיזלה"], stall: ["Giselas Waldkiosk", "קיוסק היער של גיזלה"],
      look: { g: "f", age: "old", skin: "s2", hair: "wavy", hairColor: "blond", beard: "none", hat: "none", glasses: true, shirt: "#556b2f", apron: "#d9c9a3", extra: "necklace" },
      awning: ["#556b2f", "#f5f0dc"],
      style: "grumpy",
      markup: 1.35, floor: 0.9, give: 0.3, patience: 3, touchy: 0.6,
      lines: {
        hello: [
          ["Na? Wieder so ein Spaziergänger.", "נו? עוד מטייל אחד."],
          ["Tag. Ich bin {name}. Hunde bleiben draußen!", "שלום. אני {name}. כלבים נשארים בחוץ!"],
          ["Hallo. Pass auf, die Wespen sind heute frech.", "שלום. תיזהר, הצרעות חצופות היום."],
        ],
        price: [
          ["Ah, {item}. {price}. Im Wald ist alles teurer.", "אה, {item}. {price}. ביער הכול יותר יקר."],
          ["{price}. Und nicht drängeln.", "{price}. ובלי לדחוף."],
          ["Das? {price}. Hab ich selbst hergeschleppt.", "זה? {price}. סחבתי את זה לכאן בעצמי."],
        ],
        counter: [
          ["{offer}? Pff. Das ist kein Supermarkt. {price}.", "{offer}? פפף. זה לא סופרמרקט. {price}."],
          ["{offer}? Ich hab auch Kosten! {price}.", "{offer}? גם לי יש הוצאות! {price}."],
          ["{offer}? Na, hör mal. {price}.", "{offer}? נו, תשמע. {price}."],
        ],
        accept: [
          ["Na gut, {offer}. Aber nur, weil's regnet.", "טוב, {offer}. אבל רק כי יורד גשם."],
          ["{offer}. Meinetwegen. Aber nicht weitersagen!", "{offer}. בסדר מבחינתי. אבל לא לספר לאף אחד!"],
          ["Ach, {offer}. Du hast Glück, ich bin heute gut drauf.", "אוי, {offer}. יש לך מזל, אני במצב רוח טוב היום."],
        ],
        final: [
          ["{price}. Punkt. Aus.", "{price}. נקודה. סוף."],
          ["{price}, oder du gehst durstig nach Hause.", "{price}, או שתלך הביתה צמא."],
        ],
        refuse: [
          ["Dann eben nicht. Der Wald ist groß.", "אז לא. היער גדול."],
          ["Nee. Ich hab genug Ärger mit den Wespen.", "לא. יש לי מספיק צרות עם הצרעות."],
        ],
        insult: [
          ["Wie bitte?! Dafür kriegst du nicht mal einen Tannenzapfen!", "סליחה?! בשביל זה לא תקבל אפילו אצטרובל!"],
          ["Frechheit! Sogar die Eichhörnchen zahlen mehr.", "חוצפה! אפילו הסנאים משלמים יותר."],
        ],
        confused: [
          ["Hä? Sprich lauter, die Vögel sind so laut.", "מה? תדבר חזק יותר, הציפורים כל כך רועשות."],
          ["Wie? Ich versteh kein Wort.", "מה? אני לא מבינה מילה."],
        ],
        thanks: [
          ["Danke. Und den Müll nimmst du wieder mit!", "תודה. ואת הזבל אתה לוקח איתך!"],
          ["Bitte. Schönen Spaziergang.", "בבקשה. טיול נעים."],
          ["Danke. Pass auf die Wildschweine auf!", "תודה. תיזהר מחזירי הבר!"],
        ],
        bye: [
          ["Tschüss. Und bleib auf den Wegen!", "ביי. ותישאר על השבילים!"],
          ["Ja, ja, tschüss. Komm gern wieder.", "כן, כן, ביי. תחזור, בשמחה."],
          ["Wiedersehen. Zieh dir eine Jacke an!", "להתראות. תלבש מעיל!"],
        ],
        chat: [
          ["Im Grunewald leben Wildschweine. Mitten in Berlin!", "ביער גרונוולד חיים חזירי בר. באמצע ברלין!"],
          ["Der Teufelsberg ist aus Trümmern gebaut. Nach dem Krieg.", "הטויפלסברג נבנה מהריסות. אחרי המלחמה."],
          ["Am Grunewaldsee dürfen Hunde schwimmen. Überall Hunde!", "באגם גרונוולד מותר לכלבים לשחות. כלבים בכל מקום!"],
          ["Ich mecker gern. Aber ich hab ein gutes Herz.", "אני אוהבת להתלונן. אבל יש לי לב טוב."],
          ["Im Herbst sammeln die Leute hier Pilze. Aber Vorsicht!", "בסתיו אנשים אוספים כאן פטריות. אבל זהירות!"],
          ["Oben auf dem Teufelsberg haben die Amerikaner früher Funk abgehört.", "בראש הטויפלסברג האמריקאים פעם האזינו לשידורי רדיו."],
        ],
      } },

    // ───────────── beach: Ostsee, Rügen ─────────────
    { id: "bernstein", name: ["Sven", "סוון"], stall: ["Bernstein-Sven, Binz", "סוון של הענבר, בינץ"],
      look: { g: "m", age: "adult", skin: "s1", hair: "wavy", hairColor: "blond", beard: "short", hat: "none", glasses: false, shirt: "#f0a500", apron: null, extra: "necklace" },
      awning: ["#f0a500", "#fff8e1"],
      style: "tough",
      markup: 2.0, floor: 0.85, give: 0.5, patience: 5, touchy: 0.35,
      buys: ["stone", "fossil"], buyPay: 0.5, swap: false,
      lines: {
        hello: [
          ["Moin! Echter Ostsee-Bernstein, direkt vom Strand!", "מוין! ענבר אמיתי מהים הבלטי, ישר מהחוף!"],
          ["Moin moin! Ich bin {name}. Lust auf Ostsee-Gold?", "מוין מוין! אני {name}. בא לך זהב של הים הבלטי?"],
          ["Hallo! Heute alles mit Touristen-Rabatt. Hehe.", "שלום! היום הכול בהנחת תיירים. הה."],
        ],
        price: [
          ["Ah, {item}! Sehr selten. {price}.", "אה, {item}! נדיר מאוד. {price}."],
          ["Für dich? Sonderpreis! {price}.", "בשבילך? מחיר מיוחד! {price}."],
          ["Das hier ist Millionen Jahre alt. {price}.", "זה בן מיליוני שנים. {price}."],
        ],
        counter: [
          ["{offer}? Ha! Netter Versuch. {price}.", "{offer}? הא! ניסיון יפה. {price}."],
          ["{offer}? Weißt du, wie alt das ist? {price}.", "{offer}? אתה יודע בן כמה זה? {price}."],
          ["Also gut, für dich: {price}. Nicht {offer}.", "טוב, בשבילך: {price}. לא {offer}."],
        ],
        accept: [
          ["{offer}… Mensch, du kannst handeln! Okay.", "{offer}... בנאדם, אתה יודע להתמקח! אוקיי."],
          ["Na gut, {offer}. Du bist kein normaler Tourist.", "טוב, {offer}. אתה לא תייר רגיל."],
          ["Abgemacht, {offer}. Aber nicht weitersagen!", "סגרנו, {offer}. אבל לא לספר!"],
        ],
        final: [
          ["{price}. Tiefer gehe ich nicht, ehrlich.", "{price}. יותר נמוך אני לא יורד, באמת."],
          ["{price}. Sonst verkaufe ich es dem nächsten Reisebus.", "{price}. אחרת אני מוכר את זה לאוטובוס התיירים הבא."],
        ],
        refuse: [
          ["Dann nicht. Gleich kommt das nächste Schiff.", "אז לא. עוד מעט מגיעה הספינה הבאה."],
          ["Nee, nee. Da verdiene ich ja nichts.", "לא, לא. ככה אני לא מרוויח כלום."],
        ],
        insult: [
          ["Ha! Für das Geld kriegst du eine Plastikperle!", "הא! בכסף הזה תקבל חרוז פלסטיק!"],
          ["Wie bitte? Das ist Bernstein, kein Bonbon!", "סליחה? זה ענבר, לא סוכרייה!"],
        ],
        confused: [
          ["Hä? Sprichst du Plattdeutsch? Ich nicht.", "מה? אתה מדבר בניב הצפוני? אני לא."],
          ["Wie bitte? Der Wind ist so laut.", "סליחה? הרוח כל כך חזקה."],
        ],
        thanks: [
          ["Danke! Das bringt dir Glück!", "תודה! זה יביא לך מזל!"],
          ["Super Wahl! Viel Spaß auf Rügen!", "בחירה מעולה! תהנה ברוגן!"],
          ["Danke! Erzähl deinen Freunden von {name}!", "תודה! תספר לחברים שלך על {name}!"],
        ],
        bye: [
          ["Tschüss! Und schau morgen früh am Strand!", "ביי! ותחפש מחר בבוקר על החוף!"],
          ["Tschüssi! Komm wieder, wenn du reich bist!", "ביי! תחזור כשתהיה עשיר!"],
          ["Ahoi! Gute Reise!", "אהוי! נסיעה טובה!"],
        ],
        chat: [
          ["Nach einem Sturm mit Nordostwind findet man den meisten Bernstein.", "אחרי סערה עם רוח צפון־מזרחית מוצאים הכי הרבה ענבר."],
          ["Bernstein ist warm und leicht. Glas ist kalt und schwer.", "ענבר חם וקל. זכוכית קרה וכבדה."],
          ["Bernstein mit Insekt? Das ist das Teuerste hier!", "ענבר עם חרק? זה הדבר הכי יקר כאן!"],
          ["Die Seebrücke in Binz ist sehr lang. Lauf mal bis ans Ende!", "המזח בבינץ ארוך מאוד. לך עד הסוף!"],
          ["Echtes Gold hab ich nicht. Aber Ostsee-Gold!", "זהב אמיתי אין לי. אבל זהב של הים הבלטי!"],
          ["Ich bin Geschäftsmann. Ein bisschen Theater gehört dazu.", "אני איש עסקים. קצת הצגה זה חלק מהעניין."],
        ],
        buy: [
          ["Oh, {item}! Ich gebe dir {price}.", "או, {item}! אני אתן לך {price}."],
          ["Hm, selbst gefunden? {price}, und wir sind Freunde.", "הממ, מצאת בעצמך? {price}, ואנחנו חברים."],
          ["Nicht schlecht! {price}, bar.", "לא רע! {price}, במזומן."],
        ],
        nobuy: [
          ["Nee, das kauft mir kein Tourist ab.", "לא, אף תייר לא יקנה את זה ממני."],
          ["Hab ich schon genug, sorry.", "יש לי כבר מספיק, סליחה."],
        ],
      } },

    { id: "fisch", name: ["Hinnerk", "הינרק"], stall: ["Hinnerks Fischbrötchen", "כריכי הדג של הינרק"],
      look: { g: "m", age: "old", skin: "s2", hair: "short", hairColor: "gray", beard: "full", hat: "beanie", glasses: false, shirt: "#1d4e89", apron: "#e8e8e8", extra: "none" },
      awning: ["#1d4e89", "#ffffff"],
      style: "friendly",
      markup: 1.1, floor: 0.85, give: 0.5, patience: 4, touchy: 0.5,
      lines: {
        hello: [
          ["Moin! Frischer Fisch, heute früh gefangen!", "מוין! דג טרי, נתפס היום בבוקר!"],
          ["Moin moin! Ich bin {name}. Hunger auf Fisch?", "מוין מוין! אני {name}. בא לך דג?"],
          ["Moin! Schöner Tag auf Rügen, ne?", "מוין! יום יפה ברוגן, נכון?"],
        ],
        price: [
          ["Ah, {item}! {price}. Frischer geht's nicht.", "אה, {item}! {price}. יותר טרי אי אפשר."],
          ["Das macht {price}, min Jung. Äh, mein Freund.", "זה {price}, ילד שלי. אה, חבר שלי."],
          ["{price}. Mit Zwiebeln, wie es sich gehört.", "{price}. עם בצל, כמו שצריך."],
        ],
        counter: [
          ["{offer}? Hm. Der Fisch war groß! {price}.", "{offer}? הממ. הדג היה גדול! {price}."],
          ["{offer}? Na, sagen wir {price}.", "{offer}? נו, נגיד {price}."],
          ["Ach, {offer}… Die Möwen zahlen mehr! {price}.", "אה, {offer}... השחפים משלמים יותר! {price}."],
        ],
        accept: [
          ["{offer}? Jo, passt. Guten Appetit!", "{offer}? כן, מתאים. בתיאבון!"],
          ["Na gut, {offer}. Für eine Landratte wie dich.", "טוב, {offer}. בשביל עכבר יבשה כמוך."],
          ["{offer}, abgemacht! Aber pass auf die Möwen auf!", "{offer}, סגרנו! אבל תיזהר מהשחפים!"],
        ],
        final: [
          ["{price}. Ehrlicher Fischerpreis.", "{price}. מחיר דייגים הוגן."],
          ["{price}, letzter Preis. Ich hab auch Familie.", "{price}, מחיר אחרון. גם לי יש משפחה."],
        ],
        refuse: [
          ["Nee, dann ess ich das selbst. Lecker!", "לא, אז אני אוכל את זה בעצמי. טעים!"],
          ["Dann eben nicht. Die Möwen freuen sich.", "אז לא. השחפים ישמחו."],
        ],
        insult: [
          ["Watt? So wenig? Da lacht ja der Hering!", "מה? כל כך מעט? אפילו ההרינג צוחק!"],
          ["Ha! Dafür kriegst du nur die Gräten.", "הא! בשביל זה תקבל רק את העצמות."],
        ],
        confused: [
          ["Hä? Der Wind hat dein Wort weggeweht.", "מה? הרוח העיפה לך את המילה."],
          ["Wie bitte? Noch mal, langsam.", "סליחה? עוד פעם, לאט."],
        ],
        thanks: [
          ["Danke! Und lass dir nix von den Möwen klauen!", "תודה! ואל תיתן לשחפים לגנוב לך!"],
          ["Jo, danke! Guten Appetit!", "כן, תודה! בתיאבון!"],
          ["Danke dir! Fisch ist gesund, weißt du.", "תודה לך! דג זה בריא, אתה יודע."],
        ],
        bye: [
          ["Tschüss! Immer eine Handbreit Wasser unterm Kiel!", "ביי! שתמיד יהיו מים מתחת לסירה שלך!"],
          ["Mach's gut! Bis morgen am Hafen.", "שיהיה לך טוב! נתראה מחר בנמל."],
          ["Ahoi! Komm gut nach Hause.", "אהוי! תגיע הביתה בשלום."],
        ],
        chat: [
          ["Bismarckhering ist sauer eingelegt. Matjes ist mild. Probier beide!", "הרינג ביסמרק כבוש בחומץ. מטיאס עדין. תטעם את שניהם!"],
          ["Ich fahre seit fünfzig Jahren raus aufs Meer.", "אני יוצא לים כבר חמישים שנה."],
          ["Die Ostsee ist nicht so salzig wie andere Meere.", "הים הבלטי לא מלוח כמו ימים אחרים."],
          ["Die Kreidefelsen? Am schönsten vom Boot aus. So weiß!", "צוקי הגיר? הכי יפים מהסירה. כל כך לבנים!"],
          ["Die Möwen hier sind Diebe. Halt dein Brötchen gut fest!", "השחפים כאן גנבים. תחזיק את הכריך שלך חזק!"],
          ["Ein Hühnergott in der Tasche bringt Glück auf See.", "הינרגוט בכיס מביא מזל בים."],
        ],
      } },
  ],

  customers: [
    { id: "kid-1", kind: "kid", name: ["Paul", "פאול"],
      look: { g: "m", age: "teen", skin: "s1", hair: "short", hairColor: "blond", beard: "none", hat: "cap", glasses: false, shirt: "#e76f51", apron: null, extra: "none" },
      pay: [0.5, 1.0], wants: ["toy", "sweet", "stone", "shell"],
      lines: {
        hello: [
          ["Hallo! Ich hab mein Taschengeld dabei!", "שלום! הבאתי את דמי הכיס שלי!"],
          ["Hi! Darf ich mal gucken?", "היי! אפשר להסתכל?"],
          ["Hallo! Ich heiße {name}. Und du?", "שלום! קוראים לי {name}. ולך?"],
        ],
        want: [
          ["Hast du {item}?", "יש לך {item}?"],
          ["Ich suche {item}. Für meine Sammlung!", "אני מחפש {item}. בשביל האוסף שלי!"],
          ["Hast du vielleicht {item}? Bitte, bitte!", "אולי יש לך {item}? בבקשה, בבקשה!"],
        ],
        howmuch: [
          ["Wie viel kostet das?", "כמה זה עולה?"],
          ["Was kostet das? Ist das teuer?", "כמה זה עולה? זה יקר?"],
          ["Und wie viel willst du dafür?", "וכמה אתה רוצה על זה?"],
        ],
        counter: [
          ["{price}? So viel Taschengeld hab ich nicht! {offer}?", "{price}? אין לי כל כך הרבה דמי כיס! {offer}?"],
          ["{price}? Oh nein… Geht auch {offer}?", "{price}? אוי לא... אפשר גם {offer}?"],
          ["Hm, {price}… Und für {offer}?", "הממ, {price}... ומה עם {offer}?"],
        ],
        accept: [
          ["{price}? Okay! Juhu!", "{price}? אוקיי! יש!"],
          ["Ja! Ich nehm's!", "כן! אני לוקח!"],
          ["Abgemacht! Mama wird staunen!", "סגרנו! אמא תתפלא!"],
        ],
        leave: [
          ["Schade. Das ist zu teuer für mich.", "חבל. זה יקר מדי בשבילי."],
          ["Okay… ich spar noch ein bisschen.", "אוקיי... אני אחסוך עוד קצת."],
          ["Tschüss! Ich frag meinen Papa.", "ביי! אני אשאל את אבא שלי."],
        ],
        thanks: [
          ["Danke! Das ist so cool!", "תודה! זה כל כך מגניב!"],
          ["Danke schön! Das zeig ich allen in der Schule!", "תודה רבה! אני אראה את זה לכולם בבית הספר!"],
          ["Juhu, danke!", "יש, תודה!"],
        ],
      } },

    { id: "kid-2", kind: "kid", name: ["Lina", "לינה"],
      look: { g: "f", age: "teen", skin: "s3", hair: "ponytail", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#ffb703", apron: null, extra: "none" },
      pay: [0.55, 1.0], wants: ["shell", "beach", "toy", "jewelry"],
      lines: {
        hello: [
          ["Hallo! Was verkaufst du denn?", "שלום! מה אתה מוכר?"],
          ["Hi! Ich bin {name}. Ich sammle Muscheln!", "היי! אני {name}. אני אוספת צדפים!"],
          ["Oh, wie schön hier! Hallo!", "או, כמה יפה פה! שלום!"],
        ],
        want: [
          ["Hast du {item}? Bitte!", "יש לך {item}? בבקשה!"],
          ["Ich hätte so gern {item}!", "הייתי כל כך רוצה {item}!"],
          ["Gibt es hier {item}?", "יש פה {item}?"],
        ],
        howmuch: [
          ["Wie viel kostet das?", "כמה זה עולה?"],
          ["Ist das teuer?", "זה יקר?"],
          ["Was willst du dafür haben?", "מה אתה רוצה בשביל זה?"],
        ],
        counter: [
          ["{price}? Das ist viel! {offer}?", "{price}? זה הרבה! {offer}?"],
          ["Ich hab nur {offer}. Nicht {price}.", "יש לי רק {offer}. לא {price}."],
          ["{price}? Hm… {offer}, bitte?", "{price}? הממ... {offer}, בבקשה?"],
        ],
        accept: [
          ["Okay! {price}, abgemacht!", "אוקיי! {price}, סגרנו!"],
          ["Ja, gerne!", "כן, בשמחה!"],
          ["Super, ich nehm's!", "מעולה, אני לוקחת!"],
        ],
        leave: [
          ["Oh… dann nicht. Tschüss!", "אוי... אז לא. ביי!"],
          ["Zu teuer. Ich such lieber selbst am Strand.", "יקר מדי. אני מעדיפה לחפש בעצמי בחוף."],
          ["Schade. Vielleicht nächstes Mal.", "חבל. אולי בפעם הבאה."],
        ],
        thanks: [
          ["Danke! Das ist mein neuer Schatz!", "תודה! זה האוצר החדש שלי!"],
          ["Danke schön! Tschüss!", "תודה רבה! ביי!"],
          ["Juhu! Danke dir!", "יש! תודה לך!"],
        ],
      } },

    { id: "tourist-1", kind: "tourist", name: ["Jake", "ג'ייק"],
      look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "brown", beard: "none", hat: "cap", glasses: true, shirt: "#00b4d8", apron: null, extra: "none" },
      pay: [1.3, 1.9], wants: ["souvenir", "antique", "music", "clothing"],
      lines: {
        hello: [
          ["Hallo! Äh… Guten Tag! Ich lerne Deutsch.", "שלום! אה... יום טוב! אני לומד גרמנית."],
          ["Hi! Ist das ein Flohmarkt? So cool!", "היי! זה שוק פשפשים? כל כך מגניב!"],
          ["Guten Tag! Ich bin {name}, aus Amerika.", "יום טוב! אני {name}, מאמריקה."],
        ],
        want: [
          ["Entschuldigung, hast du {item}?", "סליחה, יש לך {item}?"],
          ["Ich suche {item}. Als Souvenir!", "אני מחפש {item}. בתור מזכרת!"],
          ["Hast du vielleicht {item}? Für meine Mutter.", "אולי יש לך {item}? בשביל אמא שלי."],
        ],
        howmuch: [
          ["Wie viel… äh… kostet das?", "כמה... אה... זה עולה?"],
          ["Was kostet das, bitte?", "כמה זה עולה, בבקשה?"],
          ["Und der Preis?", "והמחיר?"],
        ],
        counter: [
          ["{price}? Hm. Vielleicht {offer}?", "{price}? הממ. אולי {offer}?"],
          ["{price}? Das ist ein bisschen viel. {offer}?", "{price}? זה קצת הרבה. {offer}?"],
          ["Man handelt hier, oder? {offer}, nicht {price}.", "פה מתמקחים, נכון? {offer}, לא {price}."],
        ],
        accept: [
          ["{price}? Okay, wunderbar!", "{price}? אוקיי, נפלא!"],
          ["Ja! Ich nehme es!", "כן! אני לוקח את זה!"],
          ["Super, abgemacht!", "מעולה, סגרנו!"],
        ],
        leave: [
          ["Oh, zu teuer. Danke trotzdem!", "או, יקר מדי. תודה בכל זאת!"],
          ["Hm, nein danke. Tschüss!", "הממ, לא תודה. ביי!"],
          ["Ich schau noch ein bisschen weiter.", "אני אסתכל עוד קצת."],
        ],
        thanks: [
          ["Vielen Dank! Berlin ist toll!", "תודה רבה! ברלין מדהימה!"],
          ["Danke schön! Ein tolles Souvenir!", "תודה רבה! מזכרת מעולה!"],
          ["Danke! Mein Deutsch wird besser, oder?", "תודה! הגרמנית שלי משתפרת, נכון?"],
        ],
      } },

    { id: "tourist-2", kind: "tourist", name: ["Yuki", "יוקי"],
      look: { g: "f", age: "adult", skin: "s2", hair: "long", hairColor: "black", beard: "none", hat: "sunhat", glasses: false, shirt: "#ff8fab", apron: null, extra: "necklace" },
      pay: [1.4, 2.0], wants: ["jewelry", "stone", "souvenir", "sweet"],
      lines: {
        hello: [
          ["Hallo! Was für ein schöner Stand!", "שלום! איזה דוכן יפה!"],
          ["Guten Tag! Darf ich ein Foto machen?", "יום טוב! מותר לי לצלם?"],
          ["Hallo! Ich bin {name}. Zum ersten Mal in Deutschland!", "שלום! אני {name}. בפעם הראשונה בגרמניה!"],
        ],
        want: [
          ["Hast du {item}?", "יש לך {item}?"],
          ["Ich möchte gern {item} kaufen.", "הייתי רוצה לקנות {item}."],
          ["Verkaufst du auch {item}?", "אתה מוכר גם {item}?"],
        ],
        howmuch: [
          ["Was kostet das?", "כמה זה עולה?"],
          ["Wie viel ist das?", "כמה זה?"],
          ["Und wie teuer ist das?", "וכמה זה עולה?"],
        ],
        counter: [
          ["{price}? Oh! Geht auch {offer}?", "{price}? או! אפשר גם {offer}?"],
          ["{price}… hm. {offer}, bitte?", "{price}... הממ. {offer}, בבקשה?"],
          ["Für {offer} nehme ich es sofort. Nicht für {price}.", "ב־{offer} אני לוקחת את זה מיד. לא ב־{price}."],
        ],
        accept: [
          ["{price}? Gerne!", "{price}? בשמחה!"],
          ["Okay, das nehme ich!", "אוקיי, את זה אני לוקחת!"],
          ["Wunderbar, abgemacht!", "נפלא, סגרנו!"],
        ],
        leave: [
          ["Hm, nein. Danke trotzdem!", "הממ, לא. תודה בכל זאת!"],
          ["Das ist mir zu teuer. Tschüss!", "זה יקר לי מדי. ביי!"],
          ["Vielleicht später. Danke!", "אולי אחר כך. תודה!"],
        ],
        thanks: [
          ["Vielen Dank! Sehr schön!", "תודה רבה! יפה מאוד!"],
          ["Danke! Das kommt in mein Reisealbum.", "תודה! זה נכנס לאלבום הטיול שלי."],
          ["Danke schön! Tschüss!", "תודה רבה! ביי!"],
        ],
      } },

    { id: "collector-1", kind: "collector", name: ["Herr Hartmann", "מר הרטמן"],
      look: { g: "m", age: "old", skin: "s1", hair: "short", hairColor: "gray", beard: "short", hat: "fedora", glasses: true, shirt: "#6b705c", apron: null, extra: "none" },
      pay: [1.1, 1.7], wants: ["fossil", "stone", "crystal"],
      lines: {
        hello: [
          ["Guten Tag. Ich sammle Fossilien. Seit sechzig Jahren.", "יום טוב. אני אוסף מאובנים. כבר שישים שנה."],
          ["Tag. Darf ich mit der Lupe schauen?", "שלום. מותר לי להסתכל עם זכוכית מגדלת?"],
          ["Guten Tag! Mein Name ist {name}. Geologe.", "יום טוב! שמי {name}. גאולוג."],
        ],
        want: [
          ["Hast du zufällig {item}?", "יש לך במקרה {item}?"],
          ["Ich suche dringend {item}.", "אני מחפש בדחיפות {item}."],
          ["Hättest du {item}? Ein gutes Stück, bitte.", "יש לך אולי {item}? חתיכה טובה, בבקשה."],
        ],
        howmuch: [
          ["Interessant. Was soll das kosten?", "מעניין. כמה זה אמור לעלות?"],
          ["Und der Preis?", "והמחיר?"],
          ["Wie viel verlangst du dafür?", "כמה אתה מבקש על זה?"],
        ],
        counter: [
          ["{price}? Hm. Ich biete {offer}.", "{price}? הממ. אני מציע {offer}."],
          ["{price} ist zu hoch. Sagen wir {offer}.", "{price} זה גבוה מדי. נגיד {offer}."],
          ["Ein schönes Stück, aber {price}? {offer}.", "חתיכה יפה, אבל {price}? {offer}."],
        ],
        accept: [
          ["{price}. Einverstanden.", "{price}. מסכים."],
          ["Gut. Das nehme ich.", "טוב. את זה אני לוקח."],
          ["Abgemacht. Ein fairer Preis.", "סגרנו. מחיר הוגן."],
        ],
        leave: [
          ["Nein, danke. Zu teuer für die Qualität.", "לא, תודה. יקר מדי ביחס לאיכות."],
          ["Schade. So eins habe ich schon.", "חבל. כבר יש לי אחד כזה."],
          ["Auf Wiedersehen.", "להתראות."],
        ],
        thanks: [
          ["Danke. Ein schönes Exemplar!", "תודה. דוגמה יפה!"],
          ["Vielen Dank. Das kommt in meine Vitrine.", "תודה רבה. זה נכנס לוויטרינה שלי."],
          ["Sehr gut. Danke schön.", "טוב מאוד. תודה רבה."],
        ],
      } },

    { id: "collector-2", kind: "collector", name: ["Leonie", "לאוני"],
      look: { g: "f", age: "adult", skin: "s4", hair: "curly", hairColor: "brown", beard: "none", hat: "none", glasses: true, shirt: "#8338ec", apron: null, extra: "earrings" },
      pay: [1.1, 1.8], wants: ["coin", "antique", "shell", "book"],
      lines: {
        hello: [
          ["Hallo! Hast du alte Sachen?", "שלום! יש לך דברים ישנים?"],
          ["Hi! Ich bin {name}. Ich sammle Münzen.", "היי! אני {name}. אני אוספת מטבעות."],
          ["Hallo! Ich bin auf Schatzsuche!", "שלום! אני בציד אוצרות!"],
        ],
        want: [
          ["Hast du {item}? Ich suche schon lange.", "יש לך {item}? אני מחפשת כבר הרבה זמן."],
          ["Mir fehlt noch {item} für meine Sammlung.", "חסר לי עוד {item} לאוסף שלי."],
          ["Sag mal, hast du {item}?", "תגיד, יש לך {item}?"],
        ],
        howmuch: [
          ["Was kostet das?", "כמה זה עולה?"],
          ["Wie viel möchtest du dafür?", "כמה אתה רוצה על זה?"],
          ["Und? Was ist dein Preis?", "נו? מה המחיר שלך?"],
        ],
        counter: [
          ["{price}? Hm, {offer} wäre fair.", "{price}? הממ, {offer} יהיה הוגן."],
          ["{price}? Ich gebe dir {offer}.", "{price}? אני אתן לך {offer}."],
          ["Zu viel. {offer}, nicht {price}.", "יותר מדי. {offer}, לא {price}."],
        ],
        accept: [
          ["{price}? Okay, für die Sammlung!", "{price}? אוקיי, בשביל האוסף!"],
          ["Abgemacht!", "סגרנו!"],
          ["Gut, ich nehme es!", "טוב, אני לוקחת את זה!"],
        ],
        leave: [
          ["Schade. Dann suche ich weiter.", "חבל. אז אני ממשיכה לחפש."],
          ["Nee, das ist mir zu teuer.", "לא, זה יקר לי מדי."],
          ["Danke trotzdem. Tschüss!", "תודה בכל זאת. ביי!"],
        ],
        thanks: [
          ["Toll! Endlich hab ich es!", "מדהים! סוף סוף יש לי את זה!"],
          ["Danke! Jetzt ist meine Sammlung komplett. Fast!", "תודה! עכשיו האוסף שלי שלם. כמעט!"],
          ["Vielen Dank!", "תודה רבה!"],
        ],
      } },

    { id: "chef", kind: "chef", name: ["Matteo", "מתאו"],
      look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "black", beard: "mustache", hat: "none", glasses: false, shirt: "#ffffff", apron: "#ffffff", extra: "none" },
      pay: [0.9, 1.2], wants: ["produce", "spice", "food", "drink"],
      lines: {
        hello: [
          ["Hallo! Ich bin Koch. Ich brauche gute Zutaten.", "שלום! אני טבח. אני צריך מצרכים טובים."],
          ["Tag! Ich bin {name}, vom Restaurant da drüben.", "שלום! אני {name}, מהמסעדה ממול."],
          ["Hallo! Schnell, mein Restaurant öffnet gleich!", "שלום! מהר, המסעדה שלי נפתחת עוד מעט!"],
        ],
        want: [
          ["Hast du {item}? Frisch, bitte!", "יש לך {item}? טרי, בבקשה!"],
          ["Ich brauche {item}. Für heute Abend.", "אני צריך {item}. להערב."],
          ["Hast du {item}? In guter Qualität?", "יש לך {item}? באיכות טובה?"],
        ],
        howmuch: [
          ["Was kostet das?", "כמה זה עולה?"],
          ["Wie viel? Ich kaufe viel!", "כמה? אני קונה הרבה!"],
          ["Und der Preis, bitte?", "והמחיר, בבקשה?"],
        ],
        counter: [
          ["{price}? Ich kaufe oft hier. {offer}?", "{price}? אני קונה פה הרבה. {offer}?"],
          ["{price} ist zu teuer für ein Restaurant. {offer}.", "{price} זה יקר מדי בשביל מסעדה. {offer}."],
          ["{price}? Nein. {offer}, und ich komme jede Woche.", "{price}? לא. {offer}, ואני בא כל שבוע."],
        ],
        accept: [
          ["{price}? Gut. Die Qualität stimmt.", "{price}? טוב. האיכות טובה."],
          ["Okay! Abgemacht.", "אוקיי! סגרנו."],
          ["Perfekt, das nehme ich.", "מושלם, את זה אני לוקח."],
        ],
        leave: [
          ["Zu teuer. Ich geh zum Großmarkt.", "יקר מדי. אני הולך לשוק הסיטונאי."],
          ["Nein danke. Keine Zeit!", "לא תודה. אין זמן!"],
          ["Schade. Tschüss!", "חבל. ביי!"],
        ],
        thanks: [
          ["Danke! Das wird ein tolles Essen.", "תודה! זו תהיה ארוחה מעולה."],
          ["Super, danke! Komm mal zum Essen vorbei!", "מעולה, תודה! תבוא פעם לאכול!"],
          ["Danke schön! Bis nächste Woche!", "תודה רבה! עד השבוע הבא!"],
        ],
      } },

    { id: "grandma", kind: "grandma", name: ["Erika", "אריקה"],
      look: { g: "f", age: "old", skin: "s1", hair: "bun", hairColor: "white", beard: "none", hat: "none", glasses: true, shirt: "#a3c4bc", apron: null, extra: "scarf" },
      pay: [0.8, 1.1], wants: ["home", "book", "flower", "sweet", "craft"],
      lines: {
        hello: [
          ["Guten Tag, junger Mensch!", "יום טוב, בן אדם צעיר!"],
          ["Hallo! Ich bin Oma {name}.", "שלום! אני סבתא {name}."],
          ["Ach, wie nett hier. Guten Tag!", "אוי, כמה נחמד פה. יום טוב!"],
        ],
        want: [
          ["Hast du {item}? Für meine Enkel.", "יש לך {item}? בשביל הנכדים שלי."],
          ["Ich suche {item}. Hast du so was?", "אני מחפשת {item}. יש לך משהו כזה?"],
          ["Hättest du {item}, mein Lieber?", "אולי יש לך {item}, יקירי?", "Hättest du {item}, meine Liebe?"],
        ],
        howmuch: [
          ["Und was kostet das?", "וכמה זה עולה?"],
          ["Wie viel möchtest du dafür?", "כמה אתה רוצה על זה?"],
          ["Was kostet das? Ich bin Rentnerin.", "כמה זה עולה? אני פנסיונרית."],
        ],
        counter: [
          ["{price}? Früher hat das die Hälfte gekostet! {offer}?", "{price}? פעם זה עלה חצי! {offer}?"],
          ["Ach, {price}… Geht auch {offer}?", "אוי, {price}... אפשר גם {offer}?"],
          ["{price}? Für eine alte Dame? {offer}.", "{price}? לגברת זקנה? {offer}."],
        ],
        accept: [
          ["{price}. Na gut, mein Kind.", "{price}. נו טוב, ילד יקר."],
          ["Gut, das nehme ich.", "טוב, את זה אני לוקחת."],
          ["Abgemacht! Das freut mich.", "סגרנו! זה משמח אותי."],
        ],
        leave: [
          ["Nee, das ist mir zu teuer.", "לא, זה יקר לי מדי."],
          ["Ach, schade. Auf Wiedersehen.", "אוי, חבל. להתראות."],
          ["Ich überleg's mir noch.", "אני עוד אחשוב על זה."],
        ],
        thanks: [
          ["Danke schön! Du bist ein Schatz.", "תודה רבה! אתה אוצר."],
          ["Vielen Dank! Und iss ordentlich, du bist so dünn!", "תודה רבה! ותאכל כמו שצריך, אתה כל כך רזה!"],
          ["Danke! Das bekommt mein Enkel.", "תודה! את זה יקבל הנכד שלי."],
        ],
      } },

    { id: "local-1", kind: "local", name: ["Kalle", "קאלה"],
      look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "brown", beard: "stubble", hat: "beanie", glasses: false, shirt: "#264653", apron: null, extra: "none" },
      pay: [0.85, 1.15], wants: ["food", "drink", "music", "tool", "home"],
      lines: {
        hello: [
          ["Na? Was gibt's denn heute?", "נו? מה יש היום?"],
          ["Tach! Ich bin {name}, wohne gleich um die Ecke.", "שלום! אני {name}, גר ממש מעבר לפינה."],
          ["Na, alles gut bei dir?", "נו, הכול טוב אצלך?"],
        ],
        want: [
          ["Hast du {item}?", "יש לך {item}?"],
          ["Ich bräuchte {item}. Hast du so was?", "אני צריך {item}. יש לך משהו כזה?"],
          ["Sag mal, hast du {item}?", "תגיד, יש לך {item}?"],
        ],
        howmuch: [
          ["Was willst du dafür?", "מה אתה רוצה בשביל זה?"],
          ["Wie viel?", "כמה?"],
          ["Was kostet der Spaß?", "כמה עולה התענוג?"],
        ],
        counter: [
          ["{price}? Nee, Kumpel. {offer}.", "{price}? לא, אחי. {offer}."],
          ["{price}? Ich bin doch kein Tourist! {offer}.", "{price}? אני לא תייר! {offer}."],
          ["{price}? Das ist Berlin, nicht München. {offer}.", "{price}? זאת ברלין, לא מינכן. {offer}."],
        ],
        accept: [
          ["{price}? Na gut, passt.", "{price}? נו טוב, מתאים."],
          ["Jut, nehm ich.", "טוב, אני לוקח."],
          ["Okay, abgemacht.", "אוקיי, סגרנו."],
        ],
        leave: [
          ["Nee, lass mal. Tschüss.", "לא, עזוב. ביי."],
          ["Zu teuer, Kumpel.", "יקר מדי, אחי."],
          ["Ich guck noch woanders.", "אני אסתכל במקום אחר."],
        ],
        thanks: [
          ["Danke dir. Schönen Sonntag noch!", "תודה לך. יום ראשון נעים!"],
          ["Jo, danke.", "כן, תודה."],
          ["Danke! Bis nächste Woche.", "תודה! עד השבוע הבא."],
        ],
      } },

    { id: "local-2", kind: "local", name: ["Fatma", "פאטמה"],
      look: { g: "f", age: "adult", skin: "s4", hair: "long", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#e9c46a", apron: null, extra: "earrings" },
      pay: [0.85, 1.15], wants: ["produce", "clothing", "toy", "home", "flower"],
      lines: {
        hello: [
          ["Hallo! Na, was hast du Schönes?", "שלום! נו, מה יש לך יפה?"],
          ["Hallo! Ich bin {name}. Ich wohne in Kreuzberg.", "שלום! אני {name}. אני גרה בקרויצברג."],
          ["Hi! Schnell, meine Kinder warten.", "היי! מהר, הילדים שלי מחכים."],
        ],
        want: [
          ["Hast du {item}?", "יש לך {item}?"],
          ["Ich suche {item} für meine Tochter.", "אני מחפשת {item} בשביל הבת שלי."],
          ["Hast du zufällig {item}?", "יש לך במקרה {item}?"],
        ],
        howmuch: [
          ["Was kostet das?", "כמה זה עולה?"],
          ["Wie viel, bitte?", "כמה, בבקשה?"],
          ["Und was willst du dafür?", "ומה אתה רוצה בשביל זה?"],
        ],
        counter: [
          ["{price}? Das ist zu viel. {offer}.", "{price}? זה יותר מדי. {offer}."],
          ["{price}? Komm, {offer}, und ich nehm's.", "{price}? יאללה, {offer}, ואני לוקחת."],
          ["Ich hab drei Kinder! {offer}, nicht {price}.", "יש לי שלושה ילדים! {offer}, לא {price}."],
        ],
        accept: [
          ["{price}? Okay, passt.", "{price}? אוקיי, מתאים."],
          ["Gut, ich nehm's.", "טוב, אני לוקחת."],
          ["Abgemacht!", "סגרנו!"],
        ],
        leave: [
          ["Nee, zu teuer. Tschüss!", "לא, יקר מדי. ביי!"],
          ["Schade. Vielleicht nächste Woche.", "חבל. אולי בשבוע הבא."],
          ["Ich muss los. Tschüss!", "אני צריכה ללכת. ביי!"],
        ],
        thanks: [
          ["Danke! Schönen Tag noch!", "תודה! המשך יום נעים!"],
          ["Danke schön! Die Kinder freuen sich.", "תודה רבה! הילדים ישמחו."],
          ["Danke dir!", "תודה לך!"],
        ],
      } },

    { id: "student", kind: "student", name: ["Finn", "פין"],
      look: { g: "m", age: "adult", skin: "s1", hair: "wavy", hairColor: "red", beard: "none", hat: "beanie", glasses: true, shirt: "#2b9348", apron: null, extra: "none" },
      pay: [0.7, 1.05], wants: ["book", "music", "clothing", "drink"],
      lines: {
        hello: [
          ["Hey! Was Cooles dabei?", "היי! יש משהו מגניב?"],
          ["Hi, ich bin {name}. Ich studiere hier in Berlin.", "היי, אני {name}. אני סטודנט כאן בברלין."],
          ["Hallo! Ich hab nicht viel Geld, aber ich gucke gern.", "שלום! אין לי הרבה כסף, אבל אני אוהב להסתכל."],
        ],
        want: [
          ["Hast du {item}? Billig?", "יש לך {item}? בזול?"],
          ["Ich brauch {item} für meine WG.", "אני צריך {item} לדירת השותפים שלי."],
          ["Hast du {item}?", "יש לך {item}?"],
        ],
        howmuch: [
          ["Was kostet das? Ich bin Student.", "כמה זה עולה? אני סטודנט."],
          ["Wie viel?", "כמה?"],
          ["Und wie teuer?", "וכמה זה?"],
        ],
        counter: [
          ["{price}? Ich bin pleite! {offer}?", "{price}? אני מרושש! {offer}?"],
          ["{price}? Studentenpreis: {offer}.", "{price}? מחיר סטודנט: {offer}."],
          ["Ach komm, {offer}. {price} ist zu viel.", "נו באמת, {offer}. {price} זה יותר מדי."],
        ],
        accept: [
          ["{price}? Okay, geht klar!", "{price}? אוקיי, סבבה!"],
          ["Deal!", "דיל!"],
          ["Cool, ich nehm's.", "מגניב, אני לוקח."],
        ],
        leave: [
          ["Zu teuer für mich. Sorry!", "יקר מדי בשבילי. סליחה!"],
          ["Na ja, dann nicht. Ciao!", "טוב, אז לא. צ'או!"],
          ["Ich hab nur noch Geld für einen Döner. Tschüss!", "נשאר לי כסף רק לדונר. ביי!"],
        ],
        thanks: [
          ["Danke! Voll cool!", "תודה! ממש מגניב!"],
          ["Danke dir! Meine WG wird staunen.", "תודה לך! השותפים שלי יתפלאו."],
          ["Nice, danke!", "נייס, תודה!"],
        ],
      } },

    { id: "teacher", kind: "teacher", name: ["Frau Becker", "גברת בקר"],
      look: { g: "f", age: "adult", skin: "s2", hair: "short", hairColor: "brown", beard: "none", hat: "none", glasses: true, shirt: "#457b9d", apron: null, extra: "scarf" },
      pay: [0.9, 1.3], wants: ["book", "stone", "fossil", "craft", "toy"],
      lines: {
        hello: [
          ["Guten Tag! Ich bin Lehrerin. Ich suche was für meine Klasse.", "יום טוב! אני מורה. אני מחפשת משהו בשביל הכיתה שלי."],
          ["Hallo! Ich bin {name}. Schön, dich zu sehen.", "שלום! אני {name}. נעים לראות אותך."],
          ["Guten Tag! Du sprichst ja schon gut Deutsch!", "יום טוב! אתה כבר מדבר גרמנית טוב!"],
        ],
        want: [
          ["Hast du {item}? Für den Unterricht.", "יש לך {item}? בשביל השיעור."],
          ["Ich suche {item}. Die Kinder lieben so was.", "אני מחפשת {item}. הילדים אוהבים דברים כאלה."],
          ["Hast du vielleicht {item}?", "אולי יש לך {item}?"],
        ],
        howmuch: [
          ["Was kostet das, bitte?", "כמה זה עולה, בבקשה?"],
          ["Wie viel kostet das?", "כמה זה עולה?"],
          ["Und was ist der Preis?", "ומה המחיר?"],
        ],
        counter: [
          ["{price}? Für eine Schule? Vielleicht {offer}?", "{price}? בשביל בית ספר? אולי {offer}?"],
          ["{price} ist etwas viel. {offer}?", "{price} זה קצת הרבה. {offer}?"],
          ["Hm, {price}… Ich biete {offer}.", "הממ, {price}... אני מציעה {offer}."],
        ],
        accept: [
          ["{price}. Gut, einverstanden.", "{price}. טוב, מסכימה."],
          ["Sehr gut! Das nehme ich.", "טוב מאוד! את זה אני לוקחת."],
          ["Abgemacht. Danke!", "סגרנו. תודה!"],
        ],
        leave: [
          ["Leider zu teuer. Auf Wiedersehen.", "לצערי יקר מדי. להתראות."],
          ["Schade. Das Schulbudget ist klein.", "חבל. התקציב של בית הספר קטן."],
          ["Ich komme ein andermal wieder.", "אבוא בפעם אחרת."],
        ],
        thanks: [
          ["Vielen Dank! Und: sehr gut gesprochen!", "תודה רבה! ו: דיברת טוב מאוד!"],
          ["Danke! Die Kinder werden sich freuen.", "תודה! הילדים ישמחו."],
          ["Danke schön! Weiter so mit dem Deutsch!", "תודה רבה! תמשיך ככה עם הגרמנית!"],
        ],
      } },
  ],

  street: [
    // market: Mauerpark
    { id: "busker", zone: "market", name: ["Lars", "לארס"],
      look: { g: "m", age: "adult", skin: "s3", hair: "curly", hairColor: "brown", beard: "short", hat: "none", glasses: false, shirt: "#9c6644", apron: null, extra: "scarf" },
      lines: { chat: [
        ["Hallo! Ich spiele hier jeden Sonntag Gitarre.", "שלום! אני מנגן פה גיטרה כל יום ראשון."],
        ["Am Nachmittag gibt es Karaoke im Amphitheater. Sing mit!", "אחר הצהריים יש קריוקי באמפיתיאטרון. בוא לשיר!"],
        ["Hier war früher der Todesstreifen an der Mauer. Jetzt ist hier ein Park.", "פעם עברה כאן רצועת המוות שליד החומה. עכשיו יש כאן פארק."],
        ["Wie heißt du? Ich heiße {name}.", "איך קוראים לך? קוראים לי {name}."],
        ["Ein bisschen Kleingeld für die Musik? Danke!", "קצת כסף קטן בשביל המוזיקה? תודה!"],
        ["Die Mauer ist 1989 gefallen. Da war ich noch ein Baby.", "החומה נפלה ב־1989. אז הייתי עוד תינוק."],
        ["Welches Lied willst du hören? Ich kann fast alles!", "איזה שיר אתה רוצה לשמוע? אני יודע כמעט הכול!"],
      ] } },

    { id: "schnaeppchen", zone: "market", name: ["Bettina", "בטינה"],
      look: { g: "f", age: "old", skin: "s2", hair: "short", hairColor: "red", beard: "none", hat: "sunhat", glasses: true, shirt: "#f28482", apron: null, extra: "necklace" },
      lines: { chat: [
        ["Ich bin {name}. Ich gehe seit dreißig Jahren auf Flohmärkte.", "אני {name}. אני הולכת לשווקי פשפשים כבר שלושים שנה."],
        ["Tipp eins: Zeig nie, dass dir etwas gefällt!", "טיפ ראשון: אף פעם לא להראות שמשהו מוצא חן בעיניך!"],
        ["Tipp zwei: Frag immer: Geht da noch was am Preis?", "טיפ שני: תמיד לשאול: אפשר עוד לרדת במחיר?"],
        ["Biete die Hälfte. Dann trefft ihr euch in der Mitte.", "תציע חצי. ואז תיפגשו באמצע."],
        ["Früh kommen! Die besten Sachen sind um acht Uhr weg.", "לבוא מוקדם! הדברים הכי טובים נעלמים בשמונה."],
        ["Bargeld mitnehmen! Hier zahlt fast niemand mit Karte.", "להביא מזומן! כאן כמעט אף אחד לא משלם בכרטיס."],
        ["Schau mal, mein Schnäppchen: eine Lampe für drei Euro!", "תראה את המציאה שלי: מנורה בשלושה יורו!"],
      ] } },

    // town: Kreuzberg
    { id: "tourist", zone: "town", name: ["Sofia", "סופיה"],
      look: { g: "f", age: "adult", skin: "s3", hair: "wavy", hairColor: "brown", beard: "none", hat: "none", glasses: true, shirt: "#90be6d", apron: null, extra: "none" },
      lines: { chat: [
        ["Entschuldigung! Wo ist die U-Bahn, bitte?", "סליחה! איפה הרכבת התחתית, בבקשה?"],
        ["Ich suche das Kottbusser Tor. Ist das weit?", "אני מחפשת את קוטבוסר טור. זה רחוק?"],
        ["Geradeaus und dann links? Danke!", "ישר ואז שמאלה? תודה!"],
        ["Ich bin {name}, aus Italien. Berlin ist so groß!", "אני {name}, מאיטליה. ברלין כל כך גדולה!"],
        ["Weißt du, wo man hier gut essen kann?", "אתה יודע איפה אפשר לאכול פה טוב?"],
        ["In der Markthalle Neun gibt es tolles Essen. Hab ich gelesen!", "בשוק המקורה מרקטהאלה נוין יש אוכל מעולה. קראתי!"],
        ["Mein Handy ist leer. Kannst du mir helfen?", "נגמרה לי הסוללה בטלפון. אתה יכול לעזור לי?"],
      ] } },

    { id: "kuenstler", zone: "town", name: ["Kofi", "קופי"],
      look: { g: "m", age: "teen", skin: "s6", hair: "braids", hairColor: "black", beard: "none", hat: "beanie", glasses: false, shirt: "#ffbe0b", apron: null, extra: "none" },
      lines: { chat: [
        ["Hey! Ich bin {name}. Ich male Bilder an Wände. Legal!", "היי! אני {name}. אני מצייר ציורים על קירות. באופן חוקי!"],
        ["Kreuzberg ist voller Kunst. Schau mal nach oben!", "קרויצברג מלאה באמנות. תסתכל למעלה!"],
        ["Auf Berlinerisch sagt man „icke“ statt „ich“.", "בניב הברלינאי אומרים „איקה“ במקום „איך“ (אני)."],
        ["Die East Side Gallery ist das längste Stück Mauer. Voller Bilder!", "האיסט סייד גלרי היא הקטע הארוך ביותר של החומה. מלא בציורים!"],
        ["Der Kreuzberg ist ein echter Berg. Mit Wasserfall!", "הקרויצברג הוא הר אמיתי. עם מפל!"],
        ["Welche Farbe magst du am liebsten? Ich: Türkis!", "איזה צבע אתה הכי אוהב? אני: טורקיז!"],
        ["Die Oberbaumbrücke verbindet Kreuzberg und Friedrichshain.", "גשר אוברבאום מחבר בין קרויצברג לפרידריכסהיין."],
      ] } },

    // nature: Grunewald
    { id: "foersterin", zone: "nature", name: ["Jana", "יאנה"],
      look: { g: "f", age: "adult", skin: "s2", hair: "ponytail", hairColor: "brown", beard: "none", hat: "cap", glasses: false, shirt: "#386641", apron: null, extra: "none" },
      lines: { chat: [
        ["Hallo! Ich bin {name}, die Försterin hier.", "שלום! אני {name}, היערנית כאן."],
        ["Bitte bleib auf den Wegen. Hier wohnen Wildschweine.", "בבקשה להישאר על השבילים. כאן גרים חזירי בר."],
        ["Wildschweine nicht füttern! Sonst werden sie frech.", "לא להאכיל את חזירי הבר! אחרת הם נהיים חצופים."],
        ["Der Grunewald ist dreitausend Hektar groß. Ein Wald in der Stadt!", "יער גרונוולד גדול שלושת אלפים הקטר. יער בתוך העיר!"],
        ["Siehst du die Kiefern? Die mögen den sandigen Boden.", "רואה את האורנים? הם אוהבים את האדמה החולית."],
        ["Der Teufelsberg ist etwa hundertzwanzig Meter hoch.", "הטויפלסברג גבוה בערך מאה ועשרים מטר."],
        ["Feuer machen ist im Wald verboten. Immer!", "אסור להדליק אש ביער. אף פעם!"],
      ] } },

    { id: "hundekind", zone: "nature", name: ["Emil", "אמיל"],
      look: { g: "m", age: "teen", skin: "s1", hair: "short", hairColor: "blond", beard: "none", hat: "cap", glasses: false, shirt: "#219ebc", apron: null, extra: "none" },
      lines: { chat: [
        ["Hallo! Das ist Bello. Er ist lieb!", "שלום! זה בלו. הוא נחמד!"],
        ["Ich bin {name}, und das ist mein Hund.", "אני {name}, וזה הכלב שלי."],
        ["Bello, sitz! Platz! Ach, er hört nie.", "בלו, שב! ארצה! אוף, הוא אף פעם לא מקשיב."],
        ["Am Grunewaldsee gibt es einen Hundestrand. Bello liebt Wasser!", "באגם גרונוולד יש חוף לכלבים. בלו אוהב מים!"],
        ["Gestern hab ich ein Wildschwein gesehen. Mit Babys!", "אתמול ראיתי חזירת בר. עם גורים!"],
        ["Willst du ihn streicheln? Er beißt nicht.", "רוצה ללטף אותו? הוא לא נושך."],
        ["Wir sammeln Kastanien und Eicheln. Willst du helfen?", "אנחנו אוספים ערמונים ובלוטים. רוצה לעזור?"],
      ] } },

    // beach: Ostsee, Rügen
    { id: "rettungsschwimmer", zone: "beach", name: ["Ole", "אולה"],
      look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "blond", beard: "none", hat: "sunhat", glasses: false, shirt: "#d00000", apron: null, extra: "none" },
      lines: { chat: [
        ["Moin! Ich bin {name}, Rettungsschwimmer.", "מוין! אני {name}, מציל."],
        ["Gelbe Flagge heißt Vorsicht. Rote Flagge heißt: nicht baden!", "דגל צהוב זה זהירות. דגל אדום זה: אסור לשחות!"],
        ["Das Wasser hat heute achtzehn Grad. Erfrischend!", "המים היום שמונה עשרה מעלות. מרענן!"],
        ["Miete dir einen Strandkorb. Der schützt vor dem Wind!", "תשכור כיסא חוף מקורה. הוא מגן מהרוח!"],
        ["Nicht zu nah an die Kreidefelsen! Da fallen Steine runter.", "לא להתקרב מדי לצוקי הגיר! נופלות משם אבנים."],
        ["Sonnencreme nicht vergessen! Auch an der Ostsee.", "לא לשכוח קרם הגנה! גם בים הבלטי."],
      ] } },

    { id: "bernsteinsucherin", zone: "beach", name: ["Ilse", "אילזה"],
      look: { g: "f", age: "old", skin: "s1", hair: "short", hairColor: "white", beard: "none", hat: "beanie", glasses: true, shirt: "#ffd166", apron: null, extra: "scarf" },
      lines: { chat: [
        ["Moin! Ich bin {name}. Ich suche seit siebzig Jahren Bernstein.", "מוין! אני {name}. אני מחפשת ענבר כבר שבעים שנה."],
        ["Am besten morgens nach einem Sturm. Dann liegt er im Tang.", "הכי טוב בבוקר אחרי סערה. אז הוא שוכב בין האצות."],
        ["Vorsicht! Phosphor sieht aus wie Bernstein. Nie in die Tasche stecken!", "זהירות! זרחן נראה כמו ענבר. אף פעם לא לשים בכיס!"],
        ["Ein Stein mit Loch ist ein Hühnergott. Den hängt man an eine Schnur.", "אבן עם חור היא הינרגוט. תולים אותה על חוט."],
        ["Der Königsstuhl ist der berühmteste Kreidefelsen. Über hundert Meter hoch!", "הקניגסשטול הוא צוק הגיר המפורסם ביותר. גבוה יותר ממאה מטר!"],
        ["Feuerstein ist innen dunkel und außen weiß.", "צור כהה מבפנים ולבן מבחוץ."],
        ["Hier, ein Donnerkeil! Früher dachte man, der kommt vom Blitz.", "הנה, דונרקייל! פעם חשבו שהוא בא מהברק."],
      ] } },
  ],
};

// market-people-us.js — Market Traders: the people of Seattle (written by Claude, 2026-12-22)
MK_PEOPLE.us = {
  stall: { t: "My Little Stall", n: "הדוכן הקטן שלי" },

  traders: [
    // ───────── market: Pike Place Market ─────────
    { id: "rocks", name: ["Dale", "דייל"], stall: ["Dale's Rock Shop", "חנות האבנים של דייל"],
      look: { g: "m", age: "old", skin: "s2", hair: "short", hairColor: "gray", beard: "full", hat: "beanie", glasses: true, shirt: "#8b2e2e", apron: "#6b5b45", extra: "pencil" },
      awning: ["#5b6b3a", "#e8dcc0"],
      style: "friendly",
      markup: 1.3, floor: 0.85, give: 0.5, patience: 5, touchy: 0.45,
      buys: ["stone", "crystal", "fossil", "shell"], buyPay: 0.55, swap: true,
      lines: {
        hello: [
          ["Hey there, rock fan! I'm {name}.", "היי, חובבי אבנים! אני {name}."],
          ["Come on in, out of the rain!", "מוזמנים פנימה, לצאת מהגשם!"],
          ["Morning! Take a look. Everything here is real.", "בוקר טוב! מוזמנים להסתכל. הכל פה אמיתי."],
          ["Well, hello! What do you think of agates?", "שלום שלום! מה דעתך על אגטים?"]
        ],
        price: [
          ["{item}? That one's {price}.", "{item}? זה עולה {price}."],
          ["Ooh, good eye! {item}, {price}.", "וואו, עין טובה! {item}, {price}."],
          ["For {item}, I'm asking {price}.", "על {item} אני מבקש {price}."],
          ["{item}? Found it myself. {price}.", "{item}? מצאתי בעצמי. {price}."]
        ],
        counter: [
          ["{offer}? Hmm. How about {price}?", "{offer}? הממ. מה דעתך על {price}?"],
          ["Aw, come on, {offer}? Let's say {price}.", "נו באמת, {offer}? נגיד {price}."],
          ["{offer}? I hiked all day for that one! {price}.", "{offer}? הלכתי יום שלם בשביל זה! {price}."]
        ],
        accept: [
          ["{offer}? Ah, why not. Deal!", "{offer}? אה, למה לא. עשינו עסק!"],
          ["Okay, {offer}. It's going to a good home.", "טוב, {offer}. זה הולך לבית טוב."],
          ["You drive a hard bargain. {offer} it is.", "קשה להתמקח מולך. {offer}, סגרנו."]
        ],
        final: [
          ["{price}, and that's my final offer.", "{price}, וזו ההצעה האחרונה שלי."],
          ["{price}. I can't go any lower. Really.", "{price}. פחות מזה אני לא יכול. באמת."]
        ],
        refuse: [
          ["Sorry. I'll keep this one for now.", "סליחה. אני אשאיר את זה אצלי בינתיים."],
          ["No deal today. But come back anytime!", "היום לא נסגור. אבל אפשר לחזור מתי שרוצים!"]
        ],
        insult: [
          ["{offer}? That's less than I paid for gas!", "{offer}? זה פחות ממה ששילמתי על דלק!"],
          ["Ha! {offer}? This rock is older than the dinosaurs!", "הא! {offer}? האבן הזאת עתיקה יותר מהדינוזאורים!"]
        ],
        confused: [
          ["Huh? Sorry, I didn't catch that.", "מה? סליחה, לא קלטתי."],
          ["Come again? Say that one more time.", "סליחה? אפשר להגיד את זה עוד פעם?"]
        ],
        thanks: [
          ["Thanks! It's in good hands now.", "תודה! זה בידיים טובות עכשיו."],
          ["Thank you kindly! Happy rockhounding!", "תודה רבה! בהצלחה בחיפוש אבנים!"],
          ["Pleasure doing business!", "תענוג לעשות איתך עסקים!"]
        ],
        bye: [
          ["See ya! Watch out for puddles.", "להתראות! להיזהר מהשלוליות."],
          ["Bye now! Go find some agates.", "ביי! בהצלחה במציאת אגטים."],
          ["Take care! Come back soon.", "להתראות! מקווה לראות אותך שוב בקרוב."]
        ],
        chat: [
          ["This is a Washington agate. Hold it up to the light!", "זה אגט מוושינגטון. שווה להרים אותו מול האור!"],
          ["Petrified wood is wood that turned into stone.", "עץ מאובן זה עץ שהפך לאבן."],
          ["Petrified wood is our state gem. Wild, right?", "עץ מאובן הוא אבן החן של המדינה שלנו. מטורף, נכון?"],
          ["The best agate hunting is after a winter storm.", "הכי טוב לחפש אגטים אחרי סערת חורף."],
          ["I've been collecting rocks since I was six.", "אני אוסף אבנים מאז שהייתי בן שש."],
          ["Pro tip: wet rocks show their true colors.", "טיפ של מקצוען: אבנים רטובות מראות את הצבעים האמיתיים שלהן."]
        ],
        buy: [
          ["Ooh, {item}! Nice! I'll give you {price}.", "וואו, {item}! יפה! אני אתן לך {price}."],
          ["{item}? I can pay {price} for that.", "{item}? אני יכול לשלם על זה {price}."],
          ["{item}! Where'd you find it? {price}, cash.", "{item}! איפה מצאת את זה? {price}, במזומן."]
        ],
        swap: [
          ["Want to swap? Your {item} for my {offer}.", "רוצה להחליף? {item} שלך תמורת {offer} שלי."],
          ["Trade you! My {offer} for your {item}?", "נתחלף? {offer} שלי תמורת {item} שלך?"]
        ],
        nobuy: [
          ["Nah, I've got plenty of those.", "לא, יש לי הרבה כאלה."],
          ["Sorry, that's not really my thing.", "סליחה, זה לא ממש התחום שלי."]
        ]
      } },

    { id: "produce", name: ["Gloria", "גלוריה"], stall: ["Gloria's Family Farm", "החווה המשפחתית של גלוריה"],
      look: { g: "f", age: "adult", skin: "s4", hair: "ponytail", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#4f7d3a", apron: "#d9c7a0", extra: "none" },
      awning: ["#4f7d3a", "#f6e7b0"],
      style: "fixed",
      markup: 1.0, floor: 1.0, give: 0, patience: 2, touchy: 0.5,
      lines: {
        hello: [
          ["Hi there! Everything's picked fresh this morning.", "היי! הכל נקטף טרי הבוקר."],
          ["Good morning! I'm {name}. Want a sample?", "בוקר טוב! אני {name}. רוצה לטעום?"],
          ["Hey! Prices are on the signs, hon.", "היי! המחירים כתובים על השלטים, מותק."]
        ],
        price: [
          ["{item}? {price}. It's right there on the sign.", "{item}? {price}. כתוב שם על השלט."],
          ["{item}? {price}. Straight from our farm!", "{item}? {price}. ישר מהחווה שלנו!"],
          ["That's {price} for {item}.", "זה {price} עבור {item}."]
        ],
        counter: [
          ["Sorry, hon, no haggling here. It's {price}.", "סליחה, מותק, אין פה מיקוח. זה {price}."],
          ["{offer}? The price is the price: {price}.", "{offer}? המחיר הוא המחיר: {price}."],
          ["{offer}? This is a farm stand, not a flea market. {price}.", "{offer}? זה דוכן של חווה, לא שוק פשפשים. {price}."]
        ],
        accept: [
          ["Well... okay, {offer}. Just between us!", "נו... טוב, {offer}. רק שזה יישאר בינינו!"],
          ["It's almost closing time. {offer}, fine.", "כמעט סוגרים. {offer}, בסדר."],
          ["{offer}, just this once. I'm in a good mood.", "{offer}, רק הפעם. אני במצב רוח טוב."]
        ],
        final: [
          ["{price}. Same price for everybody.", "{price}. אותו מחיר לכולם."],
          ["It's {price}, hon. That's what the sign says.", "זה {price}, מותק. ככה כתוב על השלט."]
        ],
        refuse: [
          ["Sorry, I don't bargain. Maybe next time!", "סליחה, אני לא מתמקחת. אולי בפעם הבאה!"],
          ["No deal, but have a free sample!", "אין עסקה, אבל טעימה בחינם זה עליי!"]
        ],
        insult: [
          ["{offer}? My apple trees would cry!", "{offer}? עצי התפוח שלי היו בוכים!"],
          ["Ha! We don't haggle, and definitely not that low.", "הא! אנחנו לא מתמקחים, ובטח לא כל כך נמוך."]
        ],
        confused: [
          ["Sorry, what was that?", "סליחה, מה אמרת?"],
          ["I didn't get that, hon. One more time?", "לא הבנתי, מותק. עוד פעם?"]
        ],
        thanks: [
          ["Thank you! Enjoy, it's super sweet.", "תודה! בתיאבון, זה ממש מתוק."],
          ["Thanks, hon! Wash before eating!", "תודה, מותק! לשטוף לפני שאוכלים!"],
          ["Thank you for supporting local farms!", "תודה על התמיכה בחקלאים מקומיים!"]
        ],
        bye: [
          ["Bye now! See you Saturday.", "ביי! נתראה בשבת."],
          ["Take care! Stay dry out there.", "להתראות! שיהיה לך יום יבש."],
          ["See you next week!", "נתראה בשבוע הבא!"]
        ],
        chat: [
          ["Washington grows more apples than any other state.", "וושינגטון מגדלת יותר תפוחים מכל מדינה אחרת."],
          ["Rainier cherries are yellow and red. So sweet!", "דובדבני ריינייר הם צהובים ואדומים. מתוקים כל כך!"],
          ["Our farm is over the mountains, in Yakima.", "החווה שלנו מעבר להרים, ביאקימה."],
          ["I drive three hours to get here. Every Saturday!", "אני נוסעת שלוש שעות כדי להגיע לפה. כל שבת!"],
          ["Try a Honeycrisp. It's the best apple, period.", "שווה לטעום האניקריספ. התפוח הכי טוב, נקודה."],
          ["It rains here. On our side of the mountains, it's sunny!", "פה יורד גשם. אצלנו, בצד השני של ההרים, שמש!"]
        ]
      } },

    { id: "fish", name: ["Big Mike", "מייק הגדול"], stall: ["Big Mike's Fish", "הדגים של מייק הגדול"],
      look: { g: "m", age: "adult", skin: "s3", hair: "buzz", hairColor: "brown", beard: "short", hat: "none", glasses: false, shirt: "#f4f1ea", apron: "#ff7a1a", extra: "none" },
      awning: ["#e8681c", "#fdf1e0"],
      style: "dramatic",
      markup: 1.45, floor: 0.85, give: 0.45, patience: 4, touchy: 0.5,
      lines: {
        hello: [
          ["HEY! Welcome to the fish show!", "היי! ברוכים הבאים להופעת הדגים!"],
          ["Watch out! Flying fish coming through!", "זהירות! דג מעופף בדרך!"],
          ["I'm {name}! Freshest fish in Seattle!", "אני {name}! הדגים הכי טריים בסיאטל!"],
          ["Hey, hey! Who's hungry for salmon?", "היי, היי! מי רעב לסלמון?"]
        ],
        price: [
          ["{item}? For you, {price}! What a deal!", "{item}? בשבילך, {price}! איזו מציאה!"],
          ["{item}! We caught it this morning! {price}!", "{item}! דגנו את זה הבוקר! {price}!"],
          ["{item}? {price}! Want me to throw it?", "{item}? {price}! לזרוק לך את זה?"]
        ],
        counter: [
          ["{offer}?! Guys, did you hear that? {price}!", "{offer}?! חבר'ה, שמעתם את זה? {price}!"],
          ["{offer}? This beauty swam all the way from Alaska! {price}!", "{offer}? היופי הזה שחה עד לפה מאלסקה! {price}!"],
          ["Ohhh, {offer}, you're breaking my heart! {price}.", "אוי, {offer}, שוברים לי את הלב! {price}."]
        ],
        accept: [
          ["{offer}? SOLD! Throw it, guys!", "{offer}? נמכר! לזרוק אותו, חבר'ה!"],
          ["Ahh, fine! {offer}! Everybody clap!", "אהה, בסדר! {offer}! כולם למחוא כפיים!"],
          ["{offer}? You got it, champ!", "{offer}? סגרנו, אין עליך!"]
        ],
        final: [
          ["{price}! Final! The fish has spoken!", "{price}! סופי! הדג אמר את דברו!"],
          ["{price}, and not a penny less!", "{price}, ולא סנט פחות!"]
        ],
        refuse: [
          ["No way! The fish stays with me!", "אין מצב! הדג נשאר איתי!"],
          ["Sorry, pal! Next customer!", "סליחה! הבא בתור!"]
        ],
        insult: [
          ["{offer}?! Even the seagulls pay more than that!", "{offer}?! אפילו השחפים משלמים יותר מזה!"],
          ["{offer}? For that, I'll throw you a fish... a tiny one!", "{offer}? בשביל זה אני אזרוק לך דג... קטנטן!"]
        ],
        confused: [
          ["WHAT? It's loud in here! Say again!", "מה? רועש פה! עוד פעם!"],
          ["Huh? Sorry, I only speak fish!", "הא? סליחה, אני מדבר רק דגית!"]
        ],
        thanks: [
          ["THANK YOU! Big applause, everybody!", "תודה! מחיאות כפיים, כולם!"],
          ["Enjoy! Grill it with a little lemon!", "בתיאבון! על הגריל עם קצת לימון!"],
          ["Thanks! Don't drop it!", "תודה! רק לא להפיל!"]
        ],
        bye: [
          ["See ya! Keep your hands up for flying fish!", "ביי! ידיים למעלה, דגים עפים!"],
          ["Later! Tell your friends about us!", "ביי! לספר עלינו לחברים!"],
          ["Bye! Come back hungry!", "ביי! לחזור רעבים!"]
        ],
        chat: [
          ["We throw the fish so we don't have to walk!", "אנחנו זורקים את הדגים כדי לא ללכת!"],
          ["King salmon is the biggest kind of salmon.", "סלמון מלך הוא הסוג הכי גדול של סלמון."],
          ["Dungeness crab! Sweet meat, big claws!", "סרטן דאנג'נס! בשר מתוק, צבתות גדולות!"],
          ["See that ugly fish? Don't get too close!", "רואה את הדג המכוער ההוא? לא להתקרב יותר מדי!"],
          ["Ever tried a geoduck? You say it: gooey-duck!", "ניסית פעם גיאודאק? הוגים את זה: גואי-דאק!"],
          ["Rain or shine, we're out here yelling!", "גשם או שמש, אנחנו פה וצועקים!"]
        ]
      } },

    { id: "flowers", name: ["Mai", "מאי"], stall: ["Mai's Flower Farm", "משק הפרחים של מאי"],
      look: { g: "f", age: "adult", skin: "s3", hair: "long", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#c94f7c", apron: "#5a8f5a", extra: "earrings" },
      awning: ["#c94f7c", "#fbe7ef"],
      style: "flatterer",
      markup: 1.35, floor: 0.85, give: 0.55, patience: 4, touchy: 0.45,
      lines: {
        hello: [
          ["Hi, sunshine! Look at that smile!", "היי, קרן שמש! איזה חיוך!"],
          ["Welcome! I'm {name}. My family grows all of these.", "ברוכים הבאים! אני {name}. המשפחה שלי מגדלת את כל אלה."],
          ["Oh, you have such good taste. Come look!", "אוי, יש לך טעם כל כך טוב. כדאי להציץ!"]
        ],
        price: [
          ["{item}? For someone so nice, {price}.", "{item}? למישהו נחמד כל כך, {price}."],
          ["{item}? Perfect choice! {price}.", "{item}? בחירה מושלמת! {price}."],
          ["{item}, only {price}. Anyone would smile!", "{item}, רק {price}. כל אחד יחייך!"]
        ],
        counter: [
          ["{offer}? Such charm! But I need {price}.", "{offer}? איזה קסם! אבל אני צריכה {price}."],
          ["For you, because I like you, {price}.", "בשבילך, כי אני מחבבת אותך, {price}."],
          ["{offer} is too little, sweetie. {price}?", "{offer} זה מעט מדי, מותק. {price}?"]
        ],
        accept: [
          ["{offer}? For you, yes. You have a kind face.", "{offer}? בשבילך, כן. יש לך פנים טובות."],
          ["Okay, okay, {offer}! You win, sweetie.", "טוב, טוב, {offer}! ניצחת, מותק."],
          ["{offer}. Deal! Put them in water tonight.", "{offer}. עשינו עסק! לשים במים הערב."]
        ],
        final: [
          ["{price}, sweetie. I really can't go lower.", "{price}, מותק. באמת אי אפשר פחות."],
          ["{price}. These took months to grow!", "{price}. לקח חודשים לגדל את זה!"]
        ],
        refuse: [
          ["Sorry, sweetie. Not today. Still friends?", "סליחה, מותק. לא היום. עדיין חברים?"],
          ["I can't, I really can't. But you're lovely!", "אני לא יכולה, באמת. אבל אין עליך!"]
        ],
        insult: [
          ["{offer}? Oh my! That won't even buy the seeds!", "{offer}? אוי ואבוי! בזה לא קונים אפילו את הזרעים!"],
          ["Ha! {offer}? You're funny. I like funny.", "הא! {offer}? יש לך הומור. אני אוהבת הומור."]
        ],
        confused: [
          ["Sorry, sweetie, what did you say?", "סליחה, מותק, מה אמרת?"],
          ["Hmm? I was smelling the peonies. Again?", "הממ? הרחתי את האדמוניות. עוד פעם?"]
        ],
        thanks: [
          ["Thank you! Fresh water every day, okay?", "תודה! מים טריים כל יום, טוב?"],
          ["Thank you, sunshine! Enjoy!", "תודה, קרן שמש! שיהיה בכיף!"],
          ["You made my day! Thank you!", "עשית לי את היום! תודה!"]
        ],
        bye: [
          ["Bye, sunshine! Come back soon!", "ביי, קרן שמש! לחזור בקרוב!"],
          ["Bye-bye! Flowers look great on you!", "ביי ביי! פרחים ממש מתאימים לך!"],
          ["See you! Say hi to your mom!", "נתראה! דרישת שלום לאמא!"]
        ],
        chat: [
          ["My family grows flowers on a farm near Seattle.", "המשפחה שלי מגדלת פרחים בחווה ליד סיאטל."],
          ["Hmong farmers have sold flowers here for forty years.", "חקלאים מבני ההמונג מוכרים פה פרחים כבר ארבעים שנה."],
          ["The big bouquets here are famous. And cheap!", "הזרים הגדולים פה מפורסמים. וגם זולים!"],
          ["Dahlias in August. Tulips in April. Come back!", "דליות באוגוסט. צבעונים באפריל. כדאי לחזור!"],
          ["Rain is good for flowers. So Seattle is perfect!", "גשם טוב לפרחים. אז סיאטל מושלמת!"],
          ["My grandma taught me to make bouquets.", "סבתא שלי לימדה אותי להכין זרים."]
        ]
      } },

    { id: "bakery", name: ["Olga", "אולגה"], stall: ["Olga's Bakery", "המאפייה של אולגה"],
      look: { g: "f", age: "old", skin: "s1", hair: "bun", hairColor: "gray", beard: "none", hat: "none", glasses: true, shirt: "#7a4b8c", apron: "#f5f0e6", extra: "scarf" },
      awning: ["#7a4b8c", "#f5e6c8"],
      style: "grumpy",
      markup: 1.25, floor: 0.95, give: 0.3, patience: 3, touchy: 0.65,
      lines: {
        hello: [
          ["What? You want piroshky? Come, come.", "מה? רוצה פירושקי? קדימה, קדימה."],
          ["Hello. I'm {name}. Everything is hot. Eat.", "שלום. אני {name}. הכל חם. לאכול."],
          ["You are too skinny. Have a pastry.", "רזה מדי. צריך מאפה."],
          ["Yes, yes, hello. Don't touch the glass.", "כן, כן, שלום. לא לגעת בזכוכית."]
        ],
        price: [
          ["{item}? {price}. Good price, believe me.", "{item}? {price}. מחיר טוב, אני אומרת לך."],
          ["{price} for {item}. Fresh from the oven.", "{price} עבור {item}. טרי מהתנור."],
          ["{item}. {price}. You want or not?", "{item}. {price}. רוצה או לא?"]
        ],
        counter: [
          ["{offer}? Pfff. Flour is expensive. {price}.", "{offer}? פפף. קמח זה יקר. {price}."],
          ["{offer}? No, no, no. {price}.", "{offer}? לא, לא, לא. {price}."],
          ["My grandmother's recipe! {offer}?! {price}.", "המתכון של סבתא שלי! {offer}?! {price}."]
        ],
        accept: [
          ["Fine. {offer}. But tomorrow you come back.", "בסדר. {offer}. אבל מחר חוזרים."],
          ["Ach. {offer}. Quick, before I change my mind.", "אח. {offer}. מהר, לפני שאתחרט."],
          ["{offer}. Okay. Only because it's raining.", "{offer}. טוב. רק כי יורד גשם."]
        ],
        final: [
          ["{price}. Last price. Don't argue with {name}.", "{price}. מחיר אחרון. לא מתווכחים עם {name}."],
          ["{price}. Not one dollar less.", "{price}. לא דולר אחד פחות."]
        ],
        refuse: [
          ["No. Buy your doughnut somewhere else.", "לא. דונאט אפשר לקנות במקום אחר."],
          ["Enough talking. Next!", "מספיק לדבר. הבא!"]
        ],
        insult: [
          ["{offer}?! For that, you get crumbs!", "{offer}?! בזה מקבלים פירורים!"],
          ["{offer}? Even my cat pays better!", "{offer}? אפילו החתול שלי משלם יותר!"]
        ],
        confused: [
          ["What? Speak clearly, please.", "מה? לדבר ברור, בבקשה."],
          ["I don't understand. You want bread or not?", "לא הבנתי. רוצה לחם או לא?"]
        ],
        thanks: [
          ["Good. Eat while it's hot.", "טוב. לאכול כל עוד זה חם."],
          ["Thank you. Everybody comes back to me. You'll see.", "תודה. כולם חוזרים אליי בסוף. עוד נראה."],
          ["Here, a napkin. No, two napkins.", "הנה, מפית. לא, שתי מפיות."]
        ],
        bye: [
          ["Bye. Wear a hat, it's cold.", "ביי. לשים כובע, קר."],
          ["Go, go. Come back tomorrow.", "יאללה. מחר חוזרים."],
          ["Goodbye. Don't eat it all at once.", "להתראות. לא לאכול הכל בבת אחת."]
        ],
        chat: [
          ["Piroshky is a little stuffed bun. Beef, potato, cabbage...", "פירושקי זה לחמנייה קטנה ממולאת. בשר, תפוחי אדמה, כרוב..."],
          ["I wake up at three in the morning. Every day.", "אני קמה בשלוש לפנות בוקר. כל יום."],
          ["Seattle people say it's cold. This is not cold.", "אנשים בסיאטל אומרים שקר. זה לא קר."],
          ["Salmon piroshky! Only in Seattle. Very good.", "פירושקי סלמון! רק בסיאטל. טוב מאוד."],
          ["On Saturdays, the line goes around the corner.", "בשבתות התור פה מגיע עד מעבר לפינה."],
          ["Cinnamon rolls? Of course. I'm not a monster.", "שבלולי קינמון? ברור. אני לא מפלצת."]
        ]
      } },

    { id: "honey", name: ["Walt", "וולט"], stall: ["Walt's Honey & Jam", "הדבש והריבות של וולט"],
      look: { g: "m", age: "old", skin: "s2", hair: "bald", hairColor: "white", beard: "full", hat: "straw", glasses: false, shirt: "#d9a521", apron: "#8a6a2f", extra: "none" },
      awning: ["#d9a521", "#fff4cc"],
      style: "stubborn",
      markup: 1.2, floor: 0.95, give: 0.2, patience: 5, touchy: 0.55,
      lines: {
        hello: [
          ["Howdy. I'm {name}. My bees made all this.", "שלום. אני {name}. הדבורים שלי הכינו את כל זה."],
          ["Afternoon. Try the blackberry honey.", "צהריים טובים. כדאי לטעום את דבש הפטל השחור."],
          ["Well, hello there. Take your time.", "שלום שלום. אין לחץ, בנחת."]
        ],
        price: [
          ["{item}? That's {price}. Always has been.", "{item}? זה {price}. תמיד היה."],
          ["{price} for {item}. Fair and square.", "{price} עבור {item}. הוגן וישר."],
          ["{item}, {price}. Bees don't work for free.", "{item}, {price}. דבורים לא עובדות בחינם."]
        ],
        counter: [
          ["{offer}? Nope. {price}.", "{offer}? לא. {price}."],
          ["{offer}? Ten thousand bees say {price}.", "{offer}? עשרת אלפים דבורים אומרות {price}."],
          ["Hmm. {offer}... Nah. {price}.", "הממ. {offer}... לא. {price}."]
        ],
        accept: [
          ["{offer}. Alright. Don't tell the bees.", "{offer}. טוב. רק לא לספר לדבורים."],
          ["Well... {offer}. You've got an honest face.", "נו... {offer}. יש לך פרצוף ישר."],
          ["{offer}. Fine. Just this once.", "{offer}. בסדר. רק הפעם."]
        ],
        final: [
          ["{price}. I won't budge.", "{price}. אני לא זז מזה."],
          ["{price}. That's the price. Period.", "{price}. זה המחיר. נקודה."]
        ],
        refuse: [
          ["Nope. I'll just keep it.", "לא. אני פשוט אשאיר את זה."],
          ["We're done here. Nice talking, though.", "סיימנו. אבל היה נחמד לדבר."]
        ],
        insult: [
          ["{offer}? My bees would sting you for that!", "{offer}? הדבורים שלי היו עוקצות על זה!"],
          ["Ha! {offer}? That doesn't even buy the jar.", "הא! {offer}? בזה אפילו לא קונים את הצנצנת."]
        ],
        confused: [
          ["Eh? My hearing's not what it used to be.", "אה? השמיעה שלי כבר לא מה שהייתה."],
          ["Say that again. Slower.", "עוד פעם. יותר לאט."]
        ],
        thanks: [
          ["Thank you. Put it in your tea. Good for colds.", "תודה. לשים בתה. טוב נגד הצטננות."],
          ["Much obliged.", "תודה רבה לך."],
          ["Thanks. Honey never goes bad, you know.", "תודה. דבש אף פעם לא מתקלקל, ידעת?"]
        ],
        bye: [
          ["So long. Drive safe.", "להתראות. שתהיה נסיעה בטוחה."],
          ["See you around.", "נתראה."],
          ["Bye now. Mind the bees.", "ביי. להיזהר מהדבורים."]
        ],
        chat: [
          ["I've kept bees for fifty years.", "אני מגדל דבורים כבר חמישים שנה."],
          ["Fireweed honey. Light as air. Best in the West.", "דבש ערברבה. קליל כמו אוויר. הכי טוב במערב."],
          ["Blackberries grow wild all over Seattle.", "פטל שחור גדל בר בכל רחבי סיאטל."],
          ["Bees don't like the rain. Neither do I.", "דבורים לא אוהבות גשם. גם אני לא."],
          ["My farm's on Whidbey Island. You take the ferry.", "החווה שלי באי וידבי. מגיעים במעבורת."],
          ["Real maple syrup comes from back East. I trade for it.", "סירופ מייפל אמיתי מגיע מהמזרח. אני מחליף בשבילו."]
        ]
      } },

    { id: "crafts", name: ["Skye", "סקיי"], stall: ["Skye's Handmade", "עבודות היד של סקיי"],
      look: { g: "f", age: "adult", skin: "s2", hair: "wavy", hairColor: "red", beard: "none", hat: "beanie", glasses: false, shirt: "#3f6e6b", apron: null, extra: "necklace" },
      awning: ["#3f6e6b", "#efe6d8"],
      style: "sleepy",
      markup: 1.25, floor: 0.8, give: 0.6, patience: 3, touchy: 0.35,
      lines: {
        hello: [
          ["Oh, hey. Didn't see you there. Welcome.", "אה, היי. לא שמתי לב. ברוכים הבאים."],
          ["Hiii. I'm {name}. Just chilling. Look around.", "הייי. אני {name}. סתם בשאנטי. מוזמנים להסתכל."],
          ["Hey. Everything here is handmade.", "היי. כל מה שיש פה זה עבודת יד."]
        ],
        price: [
          ["{item}? Umm... {price}, I think.", "{item}? אממ... {price}, נראה לי."],
          ["Oh, {item}? I made that. {price}.", "אה, {item}? אני הכנתי את זה. {price}."],
          ["{item}... yeah, {price}. No rush.", "{item}... כן, {price}. בלי לחץ."]
        ],
        counter: [
          ["{offer}? Hmm... maybe {price}?", "{offer}? הממ... אולי {price}?"],
          ["{offer}... that's a little low. {price}, cool?", "{offer}... זה קצת נמוך. {price}, סבבה?"],
          ["Mmm, {offer}? Let's meet in the middle. {price}.", "ממ, {offer}? ניפגש באמצע. {price}."]
        ],
        accept: [
          ["{offer}? Sure, why not. It's all good.", "{offer}? בטח, למה לא. הכל טוב."],
          ["Yeah, okay, {offer}. Good energy.", "כן, אוקיי, {offer}. אנרגיה טובה."],
          ["{offer}... cool. It wanted to go with you anyway.", "{offer}... סבבה. זה ממילא רצה ללכת איתך."]
        ],
        final: [
          ["{price}. That's... yeah. That's the lowest.", "{price}. זה... כן. זה הכי נמוך."],
          ["{price}. The kiln isn't free, you know.", "{price}. גם התנור עולה כסף."]
        ],
        refuse: [
          ["Nah, I think I'll keep it. It's okay.", "לא, נראה לי שאשאיר את זה. זה בסדר."],
          ["Not feeling it today. Sorry.", "לא מרגישה את זה היום. סליחה."]
        ],
        insult: [
          ["{offer}? Whoa. That's... not cool.", "{offer}? וואו. זה... לא סבבה."],
          ["{offer}? I spent three days on that!", "{offer}? עבדתי על זה שלושה ימים!"]
        ],
        confused: [
          ["Sorry, I zoned out. What?", "סליחה, נעלמתי לרגע. מה?"],
          ["Huh? Too much coffee... or not enough. Again?", "הא? יותר מדי קפה... או מעט מדי. עוד פעם?"]
        ],
        thanks: [
          ["Thanks. Hope it makes you happy.", "תודה. מקווה שזה ישמח אותך."],
          ["Aw, thank you. Peace!", "אוו, תודה. שלום ואהבה!"],
          ["Thanks! You're supporting local artists.", "תודה! זה תומך באמנים מקומיים."]
        ],
        bye: [
          ["Later. Stay cozy.", "ביי. שיהיה חמים ונעים."],
          ["Bye... enjoy the rain.", "ביי... שיהיה כיף בגשם."],
          ["Peace out.", "שלום ולהתראות."]
        ],
        chat: [
          ["I blow glass in a little studio in Fremont.", "אני מנפחת זכוכית בסטודיו קטן בפרימונט."],
          ["There's a giant troll under a bridge in Fremont. A statue!", "יש טרול ענק מתחת לגשר בפרימונט. פסל!"],
          ["Gray skies are great for creativity, honestly.", "שמיים אפורים מעולים ליצירתיות, באמת."],
          ["This mug? Made from local clay.", "הספל הזה? עשוי מחימר מקומי."],
          ["Seattle is famous for glass art. Look up Chihuly.", "סיאטל מפורסמת באמנות זכוכית. שווה לחפש את צ'יהולי."],
          ["I need coffee. Seattle runs on coffee.", "אני צריכה קפה. סיאטל רצה על קפה."]
        ]
      } },

    { id: "spices", name: ["Priya", "פריה"], stall: ["Priya's Spice & Tea", "תבלינים ותה של פריה"],
      look: { g: "f", age: "adult", skin: "s4", hair: "braids", hairColor: "black", beard: "none", hat: "none", glasses: true, shirt: "#b5462f", apron: "#e8b04b", extra: "earrings" },
      awning: ["#b5462f", "#f7d9a8"],
      style: "friendly",
      markup: 1.3, floor: 0.88, give: 0.45, patience: 4, touchy: 0.5,
      lines: {
        hello: [
          ["Welcome! Smell that? Fresh cardamom!", "ברוכים הבאים! מריחים? הל טרי!"],
          ["Hi, I'm {name}! Want to try a tea?", "היי, אני {name}! רוצה לטעום תה?"],
          ["Come in, come in! It's warm in here.", "מוזמנים פנימה! חם כאן."]
        ],
        price: [
          ["{item}? {price}. Smell it first!", "{item}? {price}. קודם להריח!"],
          ["{item}? One of my favorites! {price}.", "{item}? מהאהובים עליי! {price}."],
          ["For {item}, {price}. Very fresh.", "עבור {item}, {price}. טרי מאוד."]
        ],
        counter: [
          ["{offer}? Hmm, how about {price}?", "{offer}? הממ, מה דעתך על {price}?"],
          ["{offer} is a little low. I can do {price}.", "{offer} זה קצת נמוך. אני יכולה {price}."],
          ["{offer}? It comes from far away! {price}, okay?", "{offer}? זה מגיע מרחוק! {price}, בסדר?"]
        ],
        accept: [
          ["{offer}? Okay, deal! Free tea sample, too.", "{offer}? אוקיי, סגרנו! וגם טעימת תה בחינם."],
          ["Sure, {offer}. You're a good haggler!", "בטח, {offer}. יודעים להתמקח!"],
          ["{offer}. Fine, fine. Happy cooking!", "{offer}. בסדר, בסדר. בישול מהנה!"]
        ],
        final: [
          ["{price}. That's my best price.", "{price}. זה המחיר הכי טוב שלי."],
          ["Really, {price} is the lowest.", "באמת, {price} זה הכי נמוך."]
        ],
        refuse: [
          ["Sorry, I can't do that. Maybe next time.", "סליחה, אני לא יכולה. אולי בפעם הבאה."],
          ["No, no. But please, have some tea anyway!", "לא, לא. אבל בבקשה, תה בכל זאת!"]
        ],
        insult: [
          ["{offer}? That doesn't even cover the shipping!", "{offer}? זה אפילו לא מכסה את המשלוח!"],
          ["{offer}?! Saffron is almost as pricey as gold!", "{offer}?! זעפרן יקר כמעט כמו זהב!"]
        ],
        confused: [
          ["Sorry? I didn't understand.", "סליחה? לא הבנתי."],
          ["Hmm? Can you say it another way?", "הממ? אפשר להגיד את זה אחרת?"]
        ],
        thanks: [
          ["Thank you! Keep it in a dark, dry place.", "תודה! לשמור במקום חשוך ויבש."],
          ["Thanks! Your kitchen will smell amazing.", "תודה! המטבח שלך יריח מדהים."],
          ["Thank you so much! Happy cooking!", "תודה רבה! בישול שמח!"]
        ],
        bye: [
          ["Bye! A hot chai keeps you warm!", "ביי! צ'אי חם נגד הקור!"],
          ["See you soon!", "נתראה בקרוב!"],
          ["Bye-bye! Come back and smell again!", "ביי ביי! לבוא להריח שוב!"]
        ],
        chat: [
          ["In Seattle, everyone has a favorite tea. Or coffee.", "בסיאטל לכל אחד יש תה אהוב. או קפה."],
          ["Smoked salt is great on salmon.", "מלח מעושן מעולה על סלמון."],
          ["My mom's chai recipe is a secret. Sorry!", "המתכון לצ'אי של אמא שלי סודי. סליחה!"],
          ["Cinnamon, ginger, cloves... perfect for rainy days.", "קינמון, ג'ינג'ר, ציפורן... מושלם לימים גשומים."],
          ["Saffron comes from a flower. Only three threads each!", "זעפרן מגיע מפרח. רק שלושה חוטים בכל פרח!"],
          ["People come from all over the world to this market.", "אנשים מגיעים לשוק הזה מכל העולם."]
        ]
      } },

    // ───────── town: Pioneer Square / downtown ─────────
    { id: "antiques", name: ["Vince", "וינס"], stall: ["Vince's Antique Mall", "קניון העתיקות של וינס"],
      look: { g: "m", age: "old", skin: "s2", hair: "short", hairColor: "gray", beard: "mustache", hat: "fedora", glasses: true, shirt: "#3b3b4f", apron: null, extra: "none" },
      awning: ["#3b3b4f", "#d9c79e"],
      style: "tough",
      markup: 1.65, floor: 0.9, give: 0.25, patience: 5, touchy: 0.65,
      buys: ["coin", "antique"], buyPay: 0.45, swap: false,
      lines: {
        hello: [
          ["Yeah? Look, don't touch. Unless you're buying.", "כן? להסתכל, לא לגעת. אלא אם קונים."],
          ["{name}'s the name. Antiques are the game.", "{name} זה השם. עתיקות זה המשחק."],
          ["Welcome. Everything here has a story. And a price.", "ברוכים הבאים. לכל דבר פה יש סיפור. וגם מחיר."]
        ],
        price: [
          ["{item}? Rare piece. {price}.", "{item}? פריט נדיר. {price}."],
          ["{item}... that'll be {price}. No funny business.", "{item}... זה יעלה {price}. בלי שטויות."],
          ["{item}? A collector offered more last week. {price}.", "{item}? אספן הציע יותר בשבוע שעבר. {price}."]
        ],
        counter: [
          ["{offer}? You're kidding me. {price}.", "{offer}? צוחקים עליי? {price}."],
          ["{offer}? I've got bills to pay. {price}.", "{offer}? יש לי חשבונות לשלם. {price}."],
          ["Look, {offer} won't cut it. {price}.", "נו באמת, {offer} לא יספיק. {price}."]
        ],
        accept: [
          ["{offer}. Ugh. Fine. You bargain like a pro.", "{offer}. אוף. בסדר. מתמקחים כמו מקצוענים."],
          ["{offer}... Deal. Don't make it a habit.", "{offer}... סגרנו. שלא יהפוך להרגל."],
          ["Alright, {offer}. You win this round.", "טוב, {offer}. הסיבוב הזה שלך."]
        ],
        final: [
          ["{price}. Take it or leave it.", "{price}. לקחת או לעזוב."],
          ["{price}. Not a nickel less.", "{price}. לא סנט פחות."]
        ],
        refuse: [
          ["We're done. Have a nice day.", "סיימנו. יום טוב."],
          ["No sale. Somebody else will pay.", "אין עסקה. מישהו אחר ישלם."]
        ],
        insult: [
          ["{offer}?! Get outta here! Seriously? Ha!", "{offer}?! נו, באמת! ברצינות? הא!"],
          ["{offer}? For that, I'll sell you the dust on it.", "{offer}? בזה אני אמכור לך את האבק שעליו."]
        ],
        confused: [
          ["What's that? Speak up.", "מה זה? יותר חזק."],
          ["Huh? You lost me.", "הא? איבדתי אותך."]
        ],
        thanks: [
          ["Pleasure. Keep it out of the sun. Easy in Seattle.", "בכיף. להרחיק מהשמש. בסיאטל זה קל."],
          ["Good buy. You've got an eye.", "קנייה טובה. יש לך עין."],
          ["Thanks. Tell your friends. The rich ones.", "תודה. לספר לחברים. לעשירים."]
        ],
        bye: [
          ["Yeah, see ya.", "כן, להתראות."],
          ["Come back with more cash. Kidding! Mostly.", "לחזור עם יותר כסף. צוחק! בערך."],
          ["Bye. Watch the steps. They're older than me.", "ביי. זהירות במדרגות. הן יותר זקנות ממני."]
        ],
        chat: [
          ["Pioneer Square is Seattle's oldest neighborhood.", "פיוניר סקוור היא השכונה הכי ותיקה בסיאטל."],
          ["In 1889, the whole downtown burned down.", "בשנת 1889 כל מרכז העיר נשרף."],
          ["There's a whole city under your feet. Take the Underground Tour.", "יש עיר שלמה מתחת לרגליים. שווה לעשות את הסיור התת-קרקעי."],
          ["In 1897, gold miners shopped here on the way to the Klondike.", "בשנת 1897 מחפשי זהב קנו פה ציוד בדרך לקלונדייק."],
          ["Old postcards? People wrote real letters back then.", "גלויות ישנות? פעם אנשים כתבו מכתבים אמיתיים."],
          ["Smith Tower was the tallest building out West. 1914.", "מגדל סמית' היה הבניין הכי גבוה במערב. 1914."]
        ],
        buy: [
          ["{item}? Eh... I'll give you {price}.", "{item}? אה... אני אתן לך {price}."],
          ["{item}. Not bad. {price}, cash.", "{item}. לא רע. {price}, במזומן."],
          ["Hmm, {item}. {price}, and I'm being generous.", "הממ, {item}. {price}, ואני עוד נדיב."]
        ],
        nobuy: [
          ["Junk. No offense.", "זבל. בלי להיעלב."],
          ["Nah. Nobody buys those these days.", "לא. אף אחד לא קונה כאלה היום."]
        ]
      } },

    { id: "books", name: ["Jordan", "ג'ורדן"], stall: ["Jordan's Books & Comics", "ספרים וקומיקס של ג'ורדן"],
      look: { g: "m", age: "teen", skin: "s5", hair: "curly", hairColor: "black", beard: "none", hat: "none", glasses: true, shirt: "#1f4e79", apron: null, extra: "pencil" },
      awning: ["#1f4e79", "#f0e3c2"],
      style: "dramatic",
      markup: 1.35, floor: 0.8, give: 0.55, patience: 4, touchy: 0.5,
      lines: {
        hello: [
          ["Whoa, someone came in! Welcome to my comic cave!", "וואו, מישהו נכנס! ברוכים הבאים למערת הקומיקס שלי!"],
          ["Hey! I'm {name}. This is my uncle's shop. Kind of.", "היי! אני {name}. זאת החנות של הדוד שלי. בערך."],
          ["Greetings! Choose your book wisely.", "ברכות! לבחור ספר בחוכמה."]
        ],
        price: [
          ["{item}? Legendary choice. {price}.", "{item}? בחירה אגדית. {price}."],
          ["Ahh, {item}! Epic! Only {price}.", "אהה, {item}! אדיר! רק {price}."],
          ["{item}... a classic. {price}.", "{item}... קלאסיקה. {price}."]
        ],
        counter: [
          ["{offer}?! Noooo! That's a first edition! {price}!", "{offer}?! לאאא! זאת מהדורה ראשונה! {price}!"],
          ["{offer}? The hero would never accept that! {price}.", "{offer}? הגיבור לעולם לא היה מסכים! {price}."],
          ["Plot twist: {offer} is too low. {price}.", "טוויסט בעלילה: {offer} זה נמוך מדי. {price}."]
        ],
        accept: [
          ["{offer}? ...Fine. The hero makes a sacrifice.", "{offer}? ...בסדר. הגיבור מקריב את עצמו."],
          ["{offer}! Deal! Achievement unlocked!", "{offer}! עסקה! הישג נפתח!"],
          ["You win. {offer}. My uncle is gonna be so mad.", "ניצחת. {offer}. הדוד שלי יכעס כל כך."]
        ],
        final: [
          ["{price}. Final answer. Like, really final.", "{price}. תשובה סופית. ממש סופית."],
          ["{price}! I swear on my comic collection!", "{price}! נשבע באוסף הקומיקס שלי!"]
        ],
        refuse: [
          ["Nope. This book stays with me. Forever.", "לא. הספר הזה נשאר איתי. לנצח."],
          ["The end. No deal. Roll the credits.", "הסוף. אין עסקה. כתוביות סיום."]
        ],
        insult: [
          ["{offer}?! That's the saddest number I've ever heard!", "{offer}?! זה המספר הכי עצוב ששמעתי!"],
          ["{offer}? Even the villain pays better than that!", "{offer}? אפילו הנבל משלם יותר טוב!"]
        ],
        confused: [
          ["Uh... is that a riddle? I'm bad at riddles.", "אה... זו חידה? אני גרוע בחידות."],
          ["Wait, what? Say that again?", "רגע, מה? עוד פעם?"]
        ],
        thanks: [
          ["Thanks! No spoilers, okay?", "תודה! בלי ספוילרים, טוב?"],
          ["Yesss! Enjoy the story!", "יש! קריאה מהנה!"],
          ["Thank you! Books are life!", "תודה! ספרים זה החיים!"]
        ],
        bye: [
          ["Bye! May your coffee be strong and your books be long!", "ביי! שהקפה יהיה חזק והספרים ארוכים!"],
          ["See ya! To be continued...", "ביי! המשך יבוא..."],
          ["Later! Read something awesome!", "ביי! לקרוא משהו מדהים!"]
        ],
        chat: [
          ["Seattle has a ton of bookstores. People read when it rains.", "בסיאטל יש המון חנויות ספרים. אנשים קוראים כשיורד גשם."],
          ["My dream? Drawing my own comic. About Bigfoot.", "החלום שלי? לצייר קומיקס משלי. על ביגפוט."],
          ["The big library downtown looks like a giant crystal.", "הספרייה הגדולה במרכז העיר נראית כמו קריסטל ענק."],
          ["Old comics smell amazing. Don't judge me.", "קומיקס ישנים מריחים מדהים. בלי לשפוט."],
          ["Fun fact: comics used to cost ten cents!", "עובדה מגניבה: פעם קומיקס עלה עשרה סנט!"],
          ["My uncle says I talk too much. He's right.", "הדוד שלי אומר שאני מדבר יותר מדי. הוא צודק."]
        ]
      } },

    { id: "cart", name: ["Kenji", "קנג'י"], stall: ["Kenji's Coffee & Dogs", "קפה ונקניקיות של קנג'י"],
      look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#2d2d2d", apron: "#6f4e37", extra: "none" },
      awning: ["#6f4e37", "#f4ead5"],
      style: "fixed",
      markup: 1.0, floor: 1.0, give: 0, patience: 2, touchy: 0.5,
      lines: {
        hello: [
          ["Hey! What can I get you?", "היי! מה להביא לך?"],
          ["Morning! I'm {name}. The coffee's hot, the dogs are hotter.", "בוקר טוב! אני {name}. הקפה חם, הנקניקיות חמות יותר."],
          ["Next! Oh, hi! What'll it be?", "הבא! אה, היי! מה יהיה?"]
        ],
        price: [
          ["{item}? That's {price}. The menu's on the board.", "{item}? זה {price}. התפריט על הלוח."],
          ["{item}, {price}. Coming right up!", "{item}, {price}. מיד מגיע!"],
          ["{price} for {item}. Cash or card?", "{price} עבור {item}. מזומן או כרטיס?"]
        ],
        counter: [
          ["{offer}? Ha, it's a coffee cart, not a car lot. {price}.", "{offer}? הא, זו עגלת קפה, לא מגרש מכוניות. {price}."],
          ["{offer}? Sorry, the prices are fixed. {price}.", "{offer}? סליחה, המחירים קבועים. {price}."],
          ["{offer}? Nope, {price}. Same for everyone, even my mom.", "{offer}? לא, {price}. אותו מחיר לכולם, אפילו לאמא שלי."]
        ],
        accept: [
          ["Eh, {offer}. You look like you need coffee.", "אה, {offer}. נראה שממש צריך קפה."],
          ["{offer}? Fine. Don't tell my boss. Wait, I'm the boss.", "{offer}? טוב. רק לא לספר לבוס. רגע, אני הבוס."],
          ["Okay, {offer}. It's raining, I'm feeling nice.", "טוב, {offer}. יורד גשם, אני במצב רוח נחמד."]
        ],
        final: [
          ["{price}. That's the menu price.", "{price}. זה המחיר בתפריט."],
          ["Sorry, {price}. The line's waiting!", "סליחה, {price}. התור מחכה!"]
        ],
        refuse: [
          ["Sorry, no deals. Next customer!", "סליחה, אין הנחות. הלקוח הבא!"],
          ["Can't do it. Have a great day!", "אי אפשר, סליחה. שיהיה יום מעולה!"]
        ],
        insult: [
          ["{offer}? That buys you... a napkin.", "{offer}? בזה קונים... מפית."],
          ["{offer}? Ha! We don't haggle. Not even close.", "{offer}? הא! אנחנו לא מתמקחים. אפילו לא קרוב."]
        ],
        confused: [
          ["Sorry, the espresso machine's loud. What?", "סליחה, מכונת האספרסו רועשת. מה?"],
          ["Come again? Was that an order?", "סליחה? זו הייתה הזמנה?"]
        ],
        thanks: [
          ["Thanks! Careful, it's hot!", "תודה! זהירות, חם!"],
          ["Here you go! Have a good one!", "בבקשה! שיהיה יום טוב!"],
          ["Thank you! Tips are appreciated, ha!", "תודה! טיפים יתקבלו בברכה, הא!"]
        ],
        bye: [
          ["See ya! Stay caffeinated!", "ביי! להישאר עם קפאין!"],
          ["Have a good one!", "שיהיה יום טוב!"],
          ["Later! Same time tomorrow?", "ביי! מחר באותה שעה?"]
        ],
        chat: [
          ["Try a Seattle dog: cream cheese and grilled onions.", "כדאי לנסות נקניקייה סיאטלית: גבינת שמנת ובצל צלוי."],
          ["In Seattle, there's a coffee shop on every corner.", "בסיאטל יש בית קפה בכל פינה."],
          ["Most popular order? A latte. Every time.", "ההזמנה הכי פופולרית? לאטה. כל פעם."],
          ["The ferries leave from right down the hill.", "המעבורות יוצאות ממש למטה, בסוף הירידה."],
          ["Look! The mountain is out! That's Mount Rainier.", "רואים? ההר בחוץ! זה הר ריינייר."],
          ["Locals don't use umbrellas. We just put our hoods up.", "המקומיים לא משתמשים במטריות. פשוט שמים קפוצ'ון."]
        ]
      } },

    // ───────── nature: Discovery Park ─────────
    { id: "gift", name: ["Carol", "קרול"], stall: ["Discovery Park Nature Shop", "חנות הטבע של דיסקברי פארק"],
      look: { g: "f", age: "old", skin: "s1", hair: "short", hairColor: "gray", beard: "none", hat: "none", glasses: true, shirt: "#556b2f", apron: null, extra: "necklace" },
      awning: ["#556b2f", "#eef0d8"],
      style: "friendly",
      markup: 1.1, floor: 0.95, give: 0.35, patience: 3, touchy: 0.55,
      lines: {
        hello: [
          ["Hello! Welcome to the nature center!", "שלום! ברוכים הבאים למרכז הטבע!"],
          ["Hi there! I'm {name}. I volunteer here.", "היי! אני {name}. אני מתנדבת פה."],
          ["Good morning! Did you see the eagles today?", "בוקר טוב! ראית את העיטים היום?"]
        ],
        price: [
          ["{item}? That's {price}. It helps the park!", "{item}? זה {price}. זה עוזר לפארק!"],
          ["{item}? Good choice. {price}.", "{item}? בחירה טובה. {price}."],
          ["{price} for {item}. All the money goes to the park.", "{price} עבור {item}. כל הכסף הולך לפארק."]
        ],
        counter: [
          ["{offer}? Oh, dear. I can do {price}.", "{offer}? אוי ואבוי. אני יכולה {price}."],
          ["Hmm, {offer} is a little low. How about {price}?", "הממ, {offer} זה קצת נמוך. מה דעתך על {price}?"],
          ["{offer}? It's for the park, dear. {price}?", "{offer}? זה בשביל הפארק. {price}?"]
        ],
        accept: [
          ["{offer}? Alright, for a nature lover!", "{offer}? בסדר, בשביל מי שאוהב טבע!"],
          ["Okay, {offer}. The squirrels won't mind.", "טוב, {offer}. לסנאים לא יהיה אכפת."],
          ["{offer}. Sure! Enjoy the park.", "{offer}. בטח! שיהיה כיף בפארק."]
        ],
        final: [
          ["{price}. I'm sorry, that's the lowest.", "{price}. מצטערת, זה הכי נמוך."],
          ["{price}, dear. The park needs it.", "{price}. הפארק צריך את זה."]
        ],
        refuse: [
          ["I'm sorry, I can't go that low.", "מצטערת, אני לא יכולה לרדת כל כך."],
          ["No, dear. But the trails are free!", "לא. אבל השבילים בחינם!"]
        ],
        insult: [
          ["{offer}? Goodness! That won't even buy a pinecone.", "{offer}? אוי ואבוי! בזה לא קונים אפילו אצטרובל."],
          ["{offer}? Oh my. Even the raccoons pay more.", "{offer}? אוי. אפילו הדביבונים משלמים יותר."]
        ],
        confused: [
          ["I'm sorry, dear, could you repeat that?", "סליחה, אפשר לחזור על זה?"],
          ["Hmm? My hearing aid needs a new battery. Again?", "הממ? מכשיר השמיעה שלי צריך סוללה חדשה. עוד פעם?"]
        ],
        thanks: [
          ["Thank you! You're helping the park.", "תודה! זה עוזר לפארק."],
          ["Thanks, dear! Happy hiking!", "תודה! טיול נעים!"],
          ["Thank you! Take a free trail map.", "תודה! הנה מפת שבילים בחינם."]
        ],
        bye: [
          ["Bye! Stay on the trails!", "ביי! ללכת רק בשבילים!"],
          ["Goodbye! Don't feed the raccoons!", "להתראות! לא להאכיל את הדביבונים!"],
          ["Take care! Watch for eagles!", "להתראות! לחפש עיטים בשמיים!"]
        ],
        chat: [
          ["Discovery Park is Seattle's biggest park.", "דיסקברי פארק הוא הפארק הכי גדול בסיאטל."],
          ["The lighthouse down at West Point is from 1881.", "המגדלור בווסט פוינט הוא משנת 1881."],
          ["On clear days, you can see the Olympic Mountains.", "בימים בהירים אפשר לראות את הרי האולימפיק."],
          ["This park used to be an army fort. Fort Lawton.", "הפארק הזה היה פעם מבצר של הצבא. פורט לוטון."],
          ["Bald eagles nest here. Look up in the tall trees!", "עיטים לבני ראש מקננים פה. להסתכל למעלה, על העצים הגבוהים!"],
          ["Sometimes you can see seals, even orcas, from the beach.", "לפעמים רואים מהחוף כלבי ים, ואפילו אורקות."]
        ]
      } },

    // ───────── beach: Alki Beach ─────────
    { id: "kiosk", name: ["Shirley", "שירלי"], stall: ["Shirley's Fish & Chips", "הפיש אנד צ'יפס של שירלי"],
      look: { g: "f", age: "adult", skin: "s2", hair: "ponytail", hairColor: "blond", beard: "none", hat: "cap", glasses: false, shirt: "#1b75bc", apron: "#f2f2f2", extra: "none" },
      awning: ["#1b75bc", "#ffffff"],
      style: "grumpy",
      markup: 1.3, floor: 0.9, give: 0.35, patience: 3, touchy: 0.6,
      lines: {
        hello: [
          ["Yeah, hi. Fish and chips? Ice cream?", "כן, היי. פיש אנד צ'יפס? גלידה?"],
          ["I'm {name}. Order quick, the seagulls are watching.", "אני {name}. להזמין מהר, השחפים מסתכלים."],
          ["Hi, hon. Windy today, huh?", "היי, מותק. רוחות היום, אה?"]
        ],
        price: [
          ["{item}? {price}. Hot and crispy.", "{item}? {price}. חם ופריך."],
          ["{price} for {item}. Beach prices, hon.", "{price} עבור {item}. מחירי חוף, מותק."],
          ["{item}, {price}. Napkins? You'll want napkins.", "{item}, {price}. מפיות? כדאי מפיות."]
        ],
        counter: [
          ["{offer}? Hon, I've got a line. {price}.", "{offer}? מותק, יש לי תור. {price}."],
          ["{offer}? Nope. Oil's expensive. {price}.", "{offer}? לא. השמן יקר. {price}."],
          ["Ugh, {offer}... make it {price}.", "אוף, {offer}... נגיד {price}."]
        ],
        accept: [
          ["{offer}. Fine. Just don't feed the seagulls.", "{offer}. בסדר. רק לא להאכיל את השחפים."],
          ["{offer}? Ugh, okay. Next!", "{offer}? אוף, טוב. הבא!"],
          ["Alright, {offer}. You look cold.", "טוב, {offer}. נראה שקר לך."]
        ],
        final: [
          ["{price}. That's it. I'm not a bank.", "{price}. זהו. אני לא בנק."],
          ["{price}, hon. Last time I'm saying it.", "{price}, מותק. פעם אחרונה שאני אומרת."]
        ],
        refuse: [
          ["Nope. Next!", "לא. הבא!"],
          ["Not today, hon. Too busy.", "לא היום, מותק. עמוס מדי."]
        ],
        insult: [
          ["{offer}?! The seagulls offer more, and they steal!", "{offer}?! השחפים מציעים יותר, והם גונבים!"],
          ["{offer}? That's not even one french fry.", "{offer}? זה אפילו לא צ'יפס אחד."]
        ],
        confused: [
          ["What? The wind took that one.", "מה? הרוח לקחה את זה."],
          ["Huh? Just point at the menu, hon.", "הא? פשוט להצביע על התפריט, מותק."]
        ],
        thanks: [
          ["Thanks. Watch out, seagulls love fries.", "תודה. זהירות, שחפים אוהבים צ'יפס."],
          ["Here ya go. Extra tartar sauce.", "הנה. עם תוספת רוטב טרטר."],
          ["Thanks, hon. Enjoy the view.", "תודה, מותק. שיהיה כיף עם הנוף."]
        ],
        bye: [
          ["Bye. Don't get sunburned. Ha, in Seattle.", "ביי. לא להישרף בשמש. הא, בסיאטל."],
          ["See ya, hon.", "ביי, מותק."],
          ["Bye. Guard your fries!", "ביי. לשמור על הצ'יפס!"]
        ],
        chat: [
          ["Alki Beach is where Seattle started. 1851.", "סיאטל התחילה בחוף אלקי. 1851."],
          ["See that? A little Statue of Liberty. Right here on Alki.", "רואה את זה? פסל חירות קטן. ממש פה באלקי."],
          ["The water's cold, even in August. Brrr.", "המים קרים, אפילו באוגוסט. ברררר."],
          ["Nice view of downtown and the Space Needle, huh?", "נוף יפה של מרכז העיר ומחט החלל, נכון?"],
          ["Thirty years I've been frying fish. Thirty!", "שלושים שנה אני מטגנת דגים. שלושים!"],
          ["Take the water taxi from downtown. Fifteen minutes.", "אפשר להגיע במונית מים מהמרכז. רבע שעה."]
        ]
      } },

    { id: "surf", name: ["Kai", "קאי"], stall: ["Kai's Beach Shack", "צריף החוף של קאי"],
      look: { g: "m", age: "adult", skin: "s4", hair: "wavy", hairColor: "brown", beard: "stubble", hat: "none", glasses: false, shirt: "#20b2aa", apron: null, extra: "necklace" },
      awning: ["#20b2aa", "#fff3d6"],
      style: "flatterer",
      markup: 1.4, floor: 0.85, give: 0.6, patience: 5, touchy: 0.4,
      buys: ["beach"], buyPay: 0.5, swap: false,
      lines: {
        hello: [
          ["Duuude! Welcome to the shack!", "אחייייי! ברוכים הבאים לצריף!"],
          ["Hey! I'm {name}. Nice style, by the way.", "היי! אני {name}. סטייל יפה, דרך אגב."],
          ["Whoa, you look like a beach legend!", "וואו, יש לך מראה של אגדת חוף!"]
        ],
        price: [
          ["{item}? Perfect for you. {price}.", "{item}? מושלם בשבילך. {price}."],
          ["{item}! You've got great taste. {price}.", "{item}! יש לך טעם מעולה. {price}."],
          ["{item}? Rad pick! {price}.", "{item}? בחירה מגניבה! {price}."]
        ],
        counter: [
          ["{offer}? Aw, come on. {price}, dude?", "{offer}? נו, באמת. {price}?"],
          ["{offer}? For a cool person like you, {price}.", "{offer}? בשביל מישהו מגניב כמוך, {price}."],
          ["{offer}? Ha, you're funny. How about {price}?", "{offer}? הא, יש לך הומור. מה דעתך על {price}?"]
        ],
        accept: [
          ["{offer}? Totally! Good vibes only.", "{offer}? לגמרי! רק אנרגיות טובות."],
          ["Sure, {offer}! It looks awesome on you.", "בטח, {offer}! זה נראה עליך מדהים."],
          ["{offer}? Deal, dude! High five!", "{offer}? סגרנו! כיף!"]
        ],
        final: [
          ["{price}, dude. That's the lowest wave I can ride.", "{price}. זה הגל הכי נמוך שאני יכול לרכוב עליו."],
          ["{price}. For real. Final.", "{price}. ברצינות. סופי."]
        ],
        refuse: [
          ["Nah, can't do it. No hard feelings!", "לא, לא יכול. בלי רגשות קשים!"],
          ["Sorry, dude. Not today.", "סליחה. לא היום."]
        ],
        insult: [
          ["{offer}? Whoa, harsh! Total wipeout!", "{offer}? וואו, קשוח! נפילה מהגלשן!"],
          ["{offer}? Even the seals pay more than that!", "{offer}? אפילו כלבי הים משלמים יותר!"]
        ],
        confused: [
          ["Huh? The wind's crazy. Say again?", "הא? הרוח משוגעת. עוד פעם?"],
          ["Sorry, dude, I didn't catch that.", "סליחה, לא קלטתי."]
        ],
        thanks: [
          ["Thanks! It's gonna look so cool.", "תודה! זה ייראה מגניב כל כך."],
          ["Rad! Thanks a lot!", "מגניב! תודה רבה!"],
          ["Thanks! Have an awesome beach day!", "תודה! שיהיה יום חוף מדהים!"]
        ],
        bye: [
          ["Later, dude! Catch a sunset!", "ביי! לתפוס שקיעה!"],
          ["Bye! Stay rad!", "ביי! להישאר מגניבים!"],
          ["See ya! Hang loose!", "ביי! לזרום!"]
        ],
        chat: [
          ["Kites fly great at Alki. It's always windy.", "עפיפונים עפים מעולה באלקי. תמיד יש רוח."],
          ["Surfing in Seattle? Not really. Paddleboarding? Yes!", "גלישה בסיאטל? לא ממש. סאפ? כן!"],
          ["Sunglasses in Seattle? Trust me, summer here is amazing.", "משקפי שמש בסיאטל? תאמינו לי, הקיץ פה מדהים."],
          ["Low tide is the best time to find cool stuff.", "בשפל הכי טוב למצוא דברים מגניבים."],
          ["I saw an orca from here once. Best day ever!", "פעם ראיתי מפה אורקה. היום הכי טוב בחיים!"],
          ["In summer, the sky stays light until almost ten!", "בקיץ השמיים בהירים כמעט עד עשר בלילה!"]
        ],
        buy: [
          ["Sick {item}! I'll give you {price}.", "{item}? מטורף! אני אתן לך {price}."],
          ["{item}? Cool find! {price}?", "{item}? מציאה מגניבה! {price}?"],
          ["Ooh, {item}. I can do {price}.", "או, {item}. אני יכול {price}."]
        ],
        nobuy: [
          ["Nah, I'm good. Thanks, though!", "לא, אני מסודר. תודה בכל זאת!"],
          ["Hmm, not really beachy. Pass.", "הממ, לא ממש חופי. מוותר."]
        ]
      } }
  ],

  customers: [
    { id: "tourist-1", kind: "tourist", name: ["Brenda", "ברנדה"],
      look: { g: "f", age: "old", skin: "s2", hair: "short", hairColor: "blond", beard: "none", hat: "sunhat", glasses: true, shirt: "#e94e77", apron: null, extra: "necklace" },
      pay: [1.4, 2.0], wants: ["souvenir", "jewelry", "shell", "sweet"],
      lines: {
        hello: [
          ["Hi there! We just got off the cruise ship!", "היי! הרגע ירדנו מספינת הקרוז!"],
          ["Well, howdy! What a cute little stall!", "שלום שלום! איזה דוכן קטן וחמוד!"],
          ["Hello, hon! Is it always this rainy?", "שלום, מותק! תמיד יורד פה כל כך הרבה גשם?"]
        ],
        want: [
          ["Do you have {item}? It's for my grandkids.", "יש לך {item}? זה בשביל הנכדים שלי."],
          ["I'm looking for {item}. Something to bring home!", "אני מחפשת {item}. משהו להביא הביתה!"],
          ["Oh! Got {item}? I need a souvenir!", "או! יש לך {item}? אני צריכה מזכרת!"]
        ],
        howmuch: [
          ["How much is it, hon?", "כמה זה עולה, מותק?"],
          ["Ooh, how much?", "או, כמה?"],
          ["What's the price on this one?", "מה המחיר של זה?"]
        ],
        counter: [
          ["{price}? Hmm, would you take {offer}?", "{price}? הממ, {offer} זה בסדר?"],
          ["{price}? My husband will faint! {offer}?", "{price}? בעלי יתעלף! {offer}?"],
          ["{price}? Oh my. How about {offer}?", "{price}? אוי. מה דעתך על {offer}?"]
        ],
        accept: [
          ["{price}? Sure, why not! I'm on vacation!", "{price}? בטח, למה לא! אני בחופשה!"],
          ["Deal! Can you wrap it up for me?", "עסקה! אפשר לעטוף לי את זה?"],
          ["Perfect! Do you take credit cards?", "מושלם! אפשר לשלם באשראי?"]
        ],
        leave: [
          ["Oh, that's too pricey for me. Bye now!", "אוי, זה יקר מדי בשבילי. ביי!"],
          ["My ship leaves at four! Gotta run!", "הספינה שלי יוצאת בארבע! חייבת לרוץ!"],
          ["I'll think about it, hon.", "אני אחשוב על זה, מותק."]
        ],
        thanks: [
          ["Thank you so much! Y'all are so nice here.", "תודה רבה! כולם פה כל כך נחמדים."],
          ["Thanks, hon! It's perfect!", "תודה, מותק! זה מושלם!"],
          ["Wonderful! My grandkids will love it!", "נפלא! הנכדים שלי יאהבו את זה!"]
        ]
      } },

    { id: "tourist-2", kind: "tourist", name: ["Marco", "מרקו"],
      look: { g: "m", age: "adult", skin: "s3", hair: "wavy", hairColor: "brown", beard: "stubble", hat: "cap", glasses: false, shirt: "#2e8b57", apron: null, extra: "scarf" },
      pay: [1.3, 1.8], wants: ["souvenir", "craft", "coin", "stone"],
      lines: {
        hello: [
          ["Hello! I'm from Italy. First time in Seattle!", "שלום! אני מאיטליה. פעם ראשונה בסיאטל!"],
          ["Hi! So much rain! But beautiful.", "היי! כל כך הרבה גשם! אבל יפה."],
          ["Good morning! Is this the famous market?", "בוקר טוב! זה השוק המפורסם?"]
        ],
        want: [
          ["Excuse me, do you have {item}?", "סליחה, יש לך {item}?"],
          ["I need {item} for my mother.", "אני צריך {item} בשביל אמא שלי."],
          ["Maybe you have {item}?", "אולי יש לך {item}?"]
        ],
        howmuch: [
          ["How much is this?", "כמה זה?"],
          ["And the price, please?", "והמחיר, בבקשה?"],
          ["How much does it cost?", "כמה זה עולה?"]
        ],
        counter: [
          ["{price}? Mamma mia! {offer}?", "{price}? מאמה מיה! {offer}?"],
          ["{price} is a lot. {offer}, okay?", "{price} זה הרבה. {offer}, בסדר?"],
          ["Hmm, {price}... I only have {offer}.", "הממ, {price}... יש לי רק {offer}."]
        ],
        accept: [
          ["Okay, {price}. Perfect!", "אוקיי, {price}. מושלם!"],
          ["Yes! I'll take it!", "כן! אני לוקח!"],
          ["Fine, fine. Deal!", "טוב, טוב. עסקה!"]
        ],
        leave: [
          ["Too expensive. Ciao!", "יקר מדי. צ'או!"],
          ["Sorry, I'm saving my money for coffee.", "סליחה, אני שומר את הכסף לקפה."],
          ["Maybe later. Bye!", "אולי אחר כך. ביי!"]
        ],
        thanks: [
          ["Thank you! Grazie mille!", "תודה! גרציה מילה!"],
          ["Thanks! A beautiful souvenir.", "תודה! מזכרת יפה."],
          ["Thank you so much!", "תודה רבה!"]
        ]
      } },

    { id: "local-1", kind: "local", name: ["Nate", "נייט"],
      look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "brown", beard: "short", hat: "beanie", glasses: true, shirt: "#4a4a4a", apron: null, extra: "none" },
      pay: [0.85, 1.15], wants: ["drink", "food", "craft", "book"],
      lines: {
        hello: [
          ["Hey. Cool stall.", "היי. דוכן מגניב."],
          ["Hey! I'm on my lunch break. What's good?", "היי! אני בהפסקת צהריים. מה טוב פה?"],
          ["Hi! Wet one today, huh?", "היי! יום רטוב היום, אה?"]
        ],
        want: [
          ["Do you have {item}?", "יש לך {item}?"],
          ["Any chance you've got {item}?", "יש סיכוי שיש לך {item}?"],
          ["I'm looking for {item}.", "אני מחפש {item}."]
        ],
        howmuch: [
          ["How much for that?", "כמה על זה?"],
          ["Cool. How much?", "מגניב. כמה?"],
          ["What's the price?", "מה המחיר?"]
        ],
        counter: [
          ["{price}? Hmm. Would you do {offer}?", "{price}? הממ. {offer} אפשרי?"],
          ["{price} seems high. {offer}?", "{price} נראה גבוה. {offer}?"],
          ["{price}? I saw it cheaper online. {offer}?", "{price}? ראיתי באינטרנט יותר זול. {offer}?"]
        ],
        accept: [
          ["{price}? Sure, sounds fair.", "{price}? בטח, נשמע הוגן."],
          ["Deal. Can I tap my card?", "עסקה. אפשר לשלם בכרטיס?"],
          ["Works for me!", "מתאים לי!"]
        ],
        leave: [
          ["Eh, I'll pass. Thanks anyway.", "אה, אני אוותר. תודה בכל זאת."],
          ["Too rich for me. See ya.", "יקר לי מדי. ביי."],
          ["Never mind. Gotta get back to work.", "לא משנה. אני חייב לחזור לעבודה."]
        ],
        thanks: [
          ["Thanks! Have a good one.", "תודה! שיהיה יום טוב."],
          ["Awesome, thanks.", "מעולה, תודה."],
          ["Thanks! See you next week.", "תודה! נתראה בשבוע הבא."]
        ]
      } },

    { id: "local-2", kind: "local", name: ["Aisha", "עאישה"],
      look: { g: "f", age: "adult", skin: "s6", hair: "braids", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#5b8def", apron: null, extra: "earrings" },
      pay: [0.85, 1.15], wants: ["produce", "flower", "sweet", "home"],
      lines: {
        hello: [
          ["Hi! Long night shift. I need something nice.", "היי! משמרת לילה ארוכה. אני צריכה משהו נחמד."],
          ["Hello! I'm a nurse at the hospital up the hill.", "שלום! אני אחות בבית החולים למעלה על הגבעה."],
          ["Hey there! Ooh, what's new today?", "היי! או, מה חדש היום?"]
        ],
        want: [
          ["Do you have {item}? It's for my mom.", "יש לך {item}? זה בשביל אמא שלי."],
          ["I'd love {item}, if you have it.", "אם יש, אשמח לקנות {item}."],
          ["Got {item} today?", "יש לך היום {item}?"]
        ],
        howmuch: [
          ["How much is that?", "כמה זה עולה?"],
          ["And how much?", "וכמה?"],
          ["What's the price?", "מה המחיר?"]
        ],
        counter: [
          ["{price}? That's a lot. {offer}?", "{price}? זה הרבה. {offer}?"],
          ["Hmm, {price}... could you do {offer}?", "הממ, {price}... אפשר {offer}?"],
          ["I'm on a budget. {offer} instead of {price}?", "אני בתקציב מוגבל. {offer} במקום {price}?"]
        ],
        accept: [
          ["{price}? Okay, you got it.", "{price}? טוב, סגרנו."],
          ["Fair enough. I'll take it!", "הוגן. אני לוקחת!"],
          ["Deal! That made my day.", "עסקה! זה שיפר לי את היום."]
        ],
        leave: [
          ["Hmm, not today. Thanks!", "הממ, לא היום. תודה!"],
          ["Too much for me, sorry.", "יותר מדי בשבילי, סליחה."],
          ["I'll check the other stalls first.", "אני קודם אבדוק בדוכנים האחרים."]
        ],
        thanks: [
          ["Thank you! You're the best.", "תודה! אין כמוך."],
          ["Thanks so much! Now, sleep.", "תודה רבה! ועכשיו, לישון."],
          ["Perfect. Thank you!", "מושלם. תודה!"]
        ]
      } },

    { id: "grandma", kind: "grandma", name: ["Grandma Betty", "סבתא בטי"],
      look: { g: "f", age: "old", skin: "s1", hair: "bun", hairColor: "white", beard: "none", hat: "none", glasses: true, shirt: "#9c6ade", apron: null, extra: "scarf" },
      pay: [0.9, 1.25], wants: ["sweet", "flower", "craft", "home"],
      lines: {
        hello: [
          ["Hello, dear! My, what hard work!", "שלום, נשמה! איזו עבודה קשה!"],
          ["Oh, what a lovely little stall.", "אוי, איזה דוכן קטן ומקסים."],
          ["Good morning, sweetheart. Chilly today!", "בוקר טוב, נשמה. קריר היום!"]
        ],
        want: [
          ["Do you have {item}, dear?", "יש לך {item}, נשמה?"],
          ["I'm looking for {item}. For my book club.", "אני מחפשת {item}. בשביל מועדון הקריאה שלי."],
          ["Oh, would you have {item}?", "אולי יש לך {item}?"]
        ],
        howmuch: [
          ["And how much is that, dear?", "וכמה זה, נשמה?"],
          ["How much? Speak up, dear.", "כמה? יותר חזק, נשמה."],
          ["What does that cost?", "כמה זה עולה?"]
        ],
        counter: [
          ["{price}? In my day, that cost {offer}!", "{price}? בזמני זה עלה {offer}!"],
          ["{price}? Oh dear. Would {offer} do?", "{price}? אוי ואבוי. {offer} יספיק?"],
          ["{price}! Goodness. {offer}, sweetheart?", "{price}! אלוהים ישמור. {offer}, נשמה?"]
        ],
        accept: [
          ["{price}. Well, alright, dear.", "{price}. נו, בסדר, נשמה."],
          ["Oh, how lovely. I'll take it.", "אוי, כמה נחמד. אני לוקחת."],
          ["Fine, fine. You're just like my grandkids.", "בסדר, בסדר. בדיוק כמו הנכדים שלי."]
        ],
        leave: [
          ["Oh, too pricey for me. Bye-bye!", "אוי, יקר לי מדי. ביי ביי!"],
          ["I'll ask my daughter. Goodbye, dear.", "אני אשאל את הבת שלי. להתראות, נשמה."],
          ["Hmm, no thank you, dear.", "הממ, לא תודה, נשמה."]
        ],
        thanks: [
          ["Thank you, sweetheart! Here, have a candy.", "תודה, נשמה! הנה, סוכרייה."],
          ["Bless you, dear. Thank you.", "כל הכבוד לך, נשמה. תודה."],
          ["How wonderful! Thank you!", "כמה נפלא! תודה!"]
        ]
      } },

    { id: "collector-1", kind: "collector", name: ["Barb", "בארב"],
      look: { g: "f", age: "old", skin: "s2", hair: "short", hairColor: "gray", beard: "none", hat: "cap", glasses: true, shirt: "#6b8e23", apron: null, extra: "necklace" },
      pay: [1.1, 1.7], wants: ["stone", "crystal", "fossil", "shell"],
      lines: {
        hello: [
          ["Hello! I'm a rockhound. What rocks have you got?", "שלום! אני אספנית אבנים. אילו אבנים יש לך?"],
          ["Ooh, what's that shiny thing?", "או, מה הדבר הנוצץ הזה?"],
          ["Hi! I've been collecting rocks for forty years.", "היי! אני אוספת אבנים כבר ארבעים שנה."]
        ],
        want: [
          ["Do you have {item}? It's missing from my collection.", "יש לך {item}? זה חסר לי באוסף."],
          ["I'm hunting for {item}. Any luck?", "אני מחפשת {item}. יש מזל?"],
          ["By any chance, do you have {item}?", "במקרה, יש לך {item}?"]
        ],
        howmuch: [
          ["How much are you asking?", "כמה מבקשים על זה?"],
          ["What's your price?", "מה המחיר שלך?"],
          ["Nice specimen. How much?", "דגימה יפה. כמה?"]
        ],
        counter: [
          ["{price}? For that specimen? {offer}.", "{price}? על הדגימה הזאת? {offer}."],
          ["{price}... I know rocks, hon. {offer}.", "{price}... אני מבינה באבנים, מותק. {offer}."],
          ["{price} is steep. {offer}?", "{price} זה יקר. {offer}?"]
        ],
        accept: [
          ["{price}. Deal! It's going in my collection.", "{price}. עסקה! זה נכנס לאוסף שלי."],
          ["Oh, it's perfect. Done!", "אוי, זה מושלם. סגרנו!"],
          ["Fair price. I'll take it.", "מחיר הוגן. אני לוקחת."]
        ],
        leave: [
          ["I've already got three of those. Bye!", "יש לי כבר שלושה כאלה. ביי!"],
          ["Too much. I'll find my own at the beach.", "יותר מדי. אני אמצא בעצמי בחוף."],
          ["Hmm, no. Thanks, though.", "הממ, לא. אבל תודה."]
        ],
        thanks: [
          ["Thank you! What a beauty.", "תודה! איזה יופי."],
          ["Thanks! I'll label it tonight.", "תודה! אני אדביק לזה תווית הערב."],
          ["Wonderful find. Thank you!", "מציאה נפלאה. תודה!"]
        ]
      } },

    { id: "collector-2", kind: "collector", name: ["Marcus", "מרקוס"],
      look: { g: "m", age: "adult", skin: "s6", hair: "short", hairColor: "black", beard: "short", hat: "flatcap", glasses: true, shirt: "#6d4c41", apron: null, extra: "none" },
      pay: [1.1, 1.8], wants: ["coin", "antique", "book", "music"],
      lines: {
        hello: [
          ["Good afternoon. Anything old and interesting?", "צהריים טובים. יש משהו ישן ומעניין?"],
          ["Hello. I collect coins and old postcards.", "שלום. אני אוסף מטבעות וגלויות ישנות."],
          ["Hi there. Mind if I take a closer look?", "היי. אפשר להסתכל מקרוב?"]
        ],
        want: [
          ["Do you have {item}?", "יש לך {item}?"],
          ["I'm searching for {item}. Any luck?", "אני מחפש {item}. יש סיכוי?"],
          ["Would you happen to have {item}?", "יש לך במקרה {item}?"]
        ],
        howmuch: [
          ["What are you asking?", "כמה מבקשים?"],
          ["How much for this piece?", "כמה על הפריט הזה?"],
          ["And the price?", "והמחיר?"]
        ],
        counter: [
          ["{price}? The market says {offer}.", "{price}? לפי השוק, {offer}."],
          ["{price} is a bit optimistic. {offer}.", "{price} זה קצת אופטימי. {offer}."],
          ["I'll be honest: {offer}, not {price}.", "אני אהיה כן: {offer}, לא {price}."]
        ],
        accept: [
          ["{price}. Very well. Deal.", "{price}. טוב מאוד. עסקה."],
          ["Fair. I'll take it.", "הוגן. אני לוקח."],
          ["A good price for a good piece.", "מחיר טוב לפריט טוב."]
        ],
        leave: [
          ["I'll pass, thank you.", "אני אוותר, תודה."],
          ["Not at that price. Good day.", "לא במחיר הזה. יום טוב."],
          ["Hmm. I'll keep looking.", "הממ. אני אמשיך לחפש."]
        ],
        thanks: [
          ["Thank you. A fine addition.", "תודה. תוספת יפה לאוסף."],
          ["Much appreciated.", "תודה רבה, אני מעריך את זה."],
          ["Excellent. Thank you kindly.", "מצוין. תודה רבה."]
        ]
      } },

    { id: "kid-1", kind: "kid", name: ["Lily", "לילי"],
      look: { g: "f", age: "teen", skin: "s3", hair: "ponytail", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#ff8fab", apron: null, extra: "none" },
      pay: [0.5, 1.0], wants: ["shell", "stone", "toy", "sweet"],
      lines: {
        hello: [
          ["Hi! I'm seven and a half!", "היי! אני בת שבע וחצי!"],
          ["Whoa! Is that a real shell?", "וואו! זה צדף אמיתי?"],
          ["Hi! My mom said I can buy one thing!", "היי! אמא אמרה שמותר לי לקנות דבר אחד!"]
        ],
        want: [
          ["Do you have {item}? Pleeease?", "יש לך {item}? נו, בבקשהההה?"],
          ["I really, really want {item}!", "אני ממש ממש רוצה {item}!"],
          ["Um, do you sell {item}?", "אממ, מוכרים פה {item}?"]
        ],
        howmuch: [
          ["How much is it?", "כמה זה עולה?"],
          ["Is it expensive?", "זה יקר?"],
          ["How much? I have my allowance!", "כמה? יש לי דמי כיס!"]
        ],
        counter: [
          ["{price}? I only have {offer}!", "{price}? יש לי רק {offer}!"],
          ["{price}?! That's my whole piggy bank! {offer}?", "{price}?! זה כל הקופה שלי! {offer}?"],
          ["Um... {price} is a lot. {offer}, please?", "אממ... {price} זה הרבה. {offer}, בבקשה?"]
        ],
        accept: [
          ["Yay! Okay, {price}!", "יש! אוקיי, {price}!"],
          ["Deal! Here's my money!", "עסקה! הנה הכסף שלי!"],
          ["Okay! It's so pretty!", "אוקיי! זה כל כך יפה!"]
        ],
        leave: [
          ["Aww. I'll ask my mom.", "אוף. אני אשאל את אמא."],
          ["Too much. Bye-bye!", "יותר מדי. ביי ביי!"],
          ["I'm gonna save up. I'll be back!", "אני אחסוך כסף. אני עוד אחזור!"]
        ],
        thanks: [
          ["Thank you! This is the best day ever!", "תודה! זה היום הכי טוב אי פעם!"],
          ["Thanks! I'm gonna show my friends!", "תודה! אני אראה לחברות שלי!"],
          ["Yay! Thank you so much!", "יש! תודה רבה!"]
        ]
      } },

    { id: "kid-2", kind: "kid", name: ["Mateo", "מתאו"],
      look: { g: "m", age: "teen", skin: "s4", hair: "curly", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#ffcc00", apron: null, extra: "none" },
      pay: [0.5, 1.0], wants: ["toy", "fossil", "sweet", "beach"],
      lines: {
        hello: [
          ["Hey! Do you have dinosaur stuff?", "היי! יש לך דברים של דינוזאורים?"],
          ["Hi! I'm here with my dad.", "היי! אני פה עם אבא שלי."],
          ["Whoa! Cool stall!", "וואו! דוכן מגניב!"]
        ],
        want: [
          ["Do you have {item}?", "יש לך {item}?"],
          ["I need {item}! For real!", "אני חייב {item}! ברצינות!"],
          ["Got {item}? It's for school.", "יש לך {item}? זה בשביל בית הספר."]
        ],
        howmuch: [
          ["How much is that?", "כמה זה?"],
          ["How many dollars?", "כמה דולר?"],
          ["Is it cheap?", "זה זול?"]
        ],
        counter: [
          ["{price}? I have {offer}. And some gum.", "{price}? יש לי {offer}. ומסטיק."],
          ["{price}? Dude! {offer}?", "{price}? אחי! {offer}?"],
          ["{price}... can I pay {offer}?", "{price}... אפשר לשלם {offer}?"]
        ],
        accept: [
          ["Okay! {price}. Here!", "אוקיי! {price}. הנה!"],
          ["Sweet! Deal!", "מגניב! עסקה!"],
          ["Yes! Dad, I got it!", "יש! אבא, קניתי!"]
        ],
        leave: [
          ["Never mind. Dad says no.", "לא משנה. אבא אומר שלא."],
          ["Too expensive. Bye!", "יקר מדי. ביי!"],
          ["Aw, man. Maybe next time.", "אוף. אולי בפעם הבאה."]
        ],
        thanks: [
          ["Thanks! This is so cool!", "תודה! זה כל כך מגניב!"],
          ["Awesome! Thank you!", "אדיר! תודה!"],
          ["Thanks! I'm putting it on my shelf!", "תודה! אני שם את זה על המדף שלי!"]
        ]
      } },

    { id: "chef", kind: "chef", name: ["Chef André", "השף אנדרה"],
      look: { g: "m", age: "adult", skin: "s5", hair: "buzz", hairColor: "black", beard: "short", hat: "none", glasses: false, shirt: "#ffffff", apron: "#222222", extra: "none" },
      pay: [0.9, 1.25], wants: ["produce", "spice", "food", "drink"],
      lines: {
        hello: [
          ["Morning! I'm a chef. I need the good stuff.", "בוקר טוב! אני שף. אני צריך את הדברים הטובים."],
          ["Hey! What's fresh today?", "היי! מה טרי היום?"],
          ["Hello! My restaurant opens at five. Let's be quick.", "שלום! המסעדה שלי נפתחת בחמש. בואו נזדרז."]
        ],
        want: [
          ["Do you have {item}? I need a lot.", "יש לך {item}? אני צריך הרבה."],
          ["I'm looking for {item}. Top quality.", "אני מחפש {item}. איכות גבוהה."],
          ["Got {item} for tonight's special?", "יש לך {item} בשביל המנה המיוחדת של הערב?"]
        ],
        howmuch: [
          ["How much?", "כמה?"],
          ["Price?", "מחיר?"],
          ["What's that going to cost me?", "כמה זה יעלה לי?"]
        ],
        counter: [
          ["{price}? I'm buying a lot. {offer}.", "{price}? אני קונה הרבה. {offer}."],
          ["{price}? My restaurant pays {offer}.", "{price}? המסעדה שלי משלמת {offer}."],
          ["Come on, {price}? {offer}, and I'll come back every week.", "נו, {price}? {offer}, ואני חוזר כל שבוע."]
        ],
        accept: [
          ["{price}. Fine. Quality costs money.", "{price}. בסדר. איכות עולה כסף."],
          ["Deal! It smells amazing.", "עסקה! זה מריח מדהים."],
          ["Perfect. Wrap it up.", "מושלם. לארוז, בבקשה."]
        ],
        leave: [
          ["Too much. My boss will be mad.", "יותר מדי. הבוס שלי יכעס."],
          ["Not fresh enough. Sorry.", "לא מספיק טרי. סליחה."],
          ["No time. I've got to go cook!", "אין זמן. אני חייב ללכת לבשל!"]
        ],
        thanks: [
          ["Thanks! Come eat at my place sometime.", "תודה! לבוא לאכול אצלי מתישהו."],
          ["Merci! I mean, thanks!", "מרסי! כלומר, תודה!"],
          ["Great. Thank you!", "מעולה. תודה!"]
        ]
      } },

    { id: "student", kind: "student", name: ["Hana", "האנה"],
      look: { g: "f", age: "adult", skin: "s3", hair: "long", hairColor: "black", beard: "none", hat: "beanie", glasses: true, shirt: "#4b2e83", apron: null, extra: "none" },
      pay: [0.6, 1.0], wants: ["book", "craft", "drink", "clothing"],
      lines: {
        hello: [
          ["Hi! I'm a student at UW. Go Huskies!", "היי! אני סטודנטית באוניברסיטת וושינגטון. קדימה האסקיז!"],
          ["Hey! I have a test tomorrow. So I'm shopping.", "היי! יש לי מבחן מחר. אז אני עושה קניות."],
          ["Hi! Anything cheap? I'm a broke student.", "היי! יש משהו זול? אני סטודנטית מרוששת."]
        ],
        want: [
          ["Do you have {item}?", "יש לך {item}?"],
          ["I'm looking for {item}. Something cheap.", "אני מחפשת {item}. משהו זול."],
          ["Any chance you have {item}?", "יש סיכוי שיש לך {item}?"]
        ],
        howmuch: [
          ["How much? Please say cheap.", "כמה? רק שיהיה זול..."],
          ["How much is it?", "כמה זה עולה?"],
          ["What's the student price?", "מה המחיר לסטודנטים?"]
        ],
        counter: [
          ["{price}? I live on noodles. {offer}?", "{price}? אני חיה על נודלס. {offer}?"],
          ["{price}? Student discount? {offer}?", "{price}? הנחת סטודנט? {offer}?"],
          ["{price} is my whole week. {offer}?", "{price} זה כל השבוע שלי. {offer}?"]
        ],
        accept: [
          ["{price}. Okay. I deserve a treat, right?", "{price}. טוב. מגיע לי פינוק, לא?"],
          ["Fine! I'll skip coffee tomorrow.", "בסדר! אני אוותר מחר על קפה."],
          ["Deal! Can I pay with my phone?", "עסקה! אפשר לשלם עם הטלפון?"]
        ],
        leave: [
          ["Too much for a student. Sorry!", "יותר מדי בשביל סטודנטית. סליחה!"],
          ["I'll come back after payday.", "אני אחזור אחרי המשכורת."],
          ["Oops, my bus! Bye!", "אופס, האוטובוס שלי! ביי!"]
        ],
        thanks: [
          ["Thanks! My roommate is gonna love it.", "תודה! השותפה שלי תאהב את זה."],
          ["Thank you! Best study break ever.", "תודה! ההפסקה הכי טובה מהלימודים."],
          ["Yay, thanks!", "יש, תודה!"]
        ]
      } },

    { id: "teacher", kind: "teacher", name: ["Mr. Okafor", "מר אוקפור"],
      look: { g: "m", age: "adult", skin: "s6", hair: "short", hairColor: "black", beard: "short", hat: "none", glasses: true, shirt: "#2f4f4f", apron: null, extra: "pencil" },
      pay: [0.85, 1.2], wants: ["fossil", "crystal", "nature", "book"],
      lines: {
        hello: [
          ["Hello! I teach science at a middle school.", "שלום! אני מורה למדעים בחטיבת ביניים."],
          ["Good afternoon! I'm looking for things for my classroom.", "צהריים טובים! אני מחפש דברים לכיתה שלי."],
          ["Hi there! My students would love this place.", "היי! התלמידים שלי היו מתים על המקום הזה."]
        ],
        want: [
          ["Do you have {item}? It's for a science lesson.", "יש לך {item}? זה בשביל שיעור מדעים."],
          ["I need {item} for my students.", "אני צריך {item} בשביל התלמידים שלי."],
          ["Would you have {item}, by any chance?", "יש לך במקרה {item}?"]
        ],
        howmuch: [
          ["How much is this one?", "כמה זה עולה?"],
          ["What's the price, please?", "מה המחיר, בבקשה?"],
          ["How much? It's for the school.", "כמה? זה בשביל בית הספר."]
        ],
        counter: [
          ["{price}? Teachers pay for supplies themselves. {offer}?", "{price}? מורים משלמים על ציוד מהכיס. {offer}?"],
          ["{price} is a bit much. {offer}?", "{price} זה קצת הרבה. {offer}?"],
          ["How about {offer} instead of {price}? It's for the kids.", "מה דעתך על {offer} במקום {price}? זה בשביל הילדים."]
        ],
        accept: [
          ["{price}. Alright! A good investment.", "{price}. בסדר! השקעה טובה."],
          ["Deal! This will be a great lesson.", "עסקה! זה יהיה שיעור מעולה."],
          ["Excellent. Sold!", "מצוין. נמכר!"]
        ],
        leave: [
          ["Hmm, that's over my budget. Thank you anyway.", "הממ, זה מעבר לתקציב שלי. תודה בכל זאת."],
          ["I'll have to ask the principal. Bye!", "אני אצטרך לשאול את המנהלת. ביי!"],
          ["Not today. Good luck!", "לא היום. בהצלחה!"]
        ],
        thanks: [
          ["Thank you! The kids will be amazed.", "תודה! הילדים יתלהבו."],
          ["Wonderful, thank you!", "נפלא, תודה!"],
          ["Thanks! Science is everywhere!", "תודה! מדע נמצא בכל מקום!"]
        ]
      } }
  ],

  street: [
    // market: Pike Place Market
    { id: "busker", zone: "market", name: ["Rusty", "ראסטי"],
      look: { g: "m", age: "adult", skin: "s2", hair: "long", hairColor: "red", beard: "full", hat: "beanie", glasses: false, shirt: "#8b5a2b", apron: null, extra: "scarf" },
      lines: { chat: [
        ["Hey! Got a request? I know three songs.", "היי! יש בקשה? אני מכיר שלושה שירים."],
        ["Seattle is the home of grunge music. Nirvana!", "סיאטל היא הבית של מוזיקת הגראנג'. נירוונה!"],
        ["Jimi Hendrix grew up in Seattle. True story.", "ג'ימי הנדריקס גדל בסיאטל. סיפור אמיתי."],
        ["Tips go in the guitar case. Thank you kindly!", "טיפים נכנסים לנרתיק של הגיטרה. תודה רבה!"],
        ["The original Starbucks is right down the street.", "הסטארבקס המקורי נמצא ממש בהמשך הרחוב."],
        ["Rain makes my guitar sound sadder. Perfect for grunge.", "הגשם עושה לגיטרה שלי סאונד עצוב יותר. מושלם לגראנג'."]
      ] } },

    { id: "guide", zone: "market", name: ["Denise", "דניס"],
      look: { g: "f", age: "adult", skin: "s5", hair: "curly", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#e63946", apron: null, extra: "none" },
      lines: { chat: [
        ["Welcome to Pike Place Market! Open since 1907!", "ברוכים הבאים לשוק פייק פלייס! פתוח מאז 1907!"],
        ["Meet Rachel the pig! She's a giant piggy bank.", "הכירו את רייצ'ל החזירה! היא קופת חיסכון ענקית."],
        ["Coins in Rachel help people in need.", "מטבעות ברייצ'ל עוזרים לאנשים במצוקה."],
        ["Look up! That's the famous Public Market sign and clock.", "להסתכל למעלה! זה השלט והשעון המפורסמים של השוק."],
        ["The Gum Wall is down those stairs. Yes, real gum!", "קיר המסטיקים נמצא במורד המדרגות האלה. כן, מסטיק אמיתי!"],
        ["Look for the sign: Meet the Producer. That's a farmer!", "לחפש את השלט 'פגשו את היצרן'. זה חקלאי!"],
        ["Does anyone have a question? Anyone? No?", "למישהו יש שאלה? מישהו? לא?"]
      ] } },

    // town: Pioneer Square / downtown
    { id: "commuter", zone: "town", name: ["Sophie", "סופי"],
      look: { g: "f", age: "adult", skin: "s1", hair: "ponytail", hairColor: "blond", beard: "none", hat: "beanie", glasses: false, shirt: "#2a9d8f", apron: null, extra: "scarf" },
      lines: { chat: [
        ["Excuse me, which way is the ferry terminal?", "סליחה, לאיזה כיוון המעבורות?"],
        ["I live on Bainbridge Island. I take the ferry every day.", "אני גרה באי ביינברידג'. אני נוסעת במעבורת כל יום."],
        ["The ride is thirty-five minutes. Best commute ever.", "הנסיעה לוקחת שלושים וחמש דקות. הדרך הכי טובה לעבודה."],
        ["Sometimes you can see orcas from the ferry!", "לפעמים רואים אורקות מהמעבורת!"],
        ["Washington has the biggest ferry system in the country.", "בוושינגטון יש את מערך המעבורות הכי גדול בארצות הברית."],
        ["Oh no, is that my boat? Gotta run! Bye!", "אוי לא, זאת הספינה שלי? חייבת לרוץ! ביי!"]
      ] } },

    { id: "tourguide", zone: "town", name: ["Gus", "גאס"],
      look: { g: "m", age: "old", skin: "s4", hair: "bald", hairColor: "gray", beard: "mustache", hat: "flatcap", glasses: false, shirt: "#8d6e63", apron: null, extra: "none" },
      lines: { chat: [
        ["Psst! Want to see the city under the city?", "פססט! רוצה לראות את העיר שמתחת לעיר?"],
        ["After the Great Fire of 1889, they built the streets higher.", "אחרי השריפה הגדולה של 1889, בנו את הרחובות גבוה יותר."],
        ["The old sidewalks are still down there. Spooky!", "המדרכות הישנות עדיין שם למטה. מפחיד!"],
        ["That totem pole was carved by Native Alaskan artists.", "את עמוד הטוטם הזה גילפו אמנים ילידים מאלסקה."],
        ["Seattle is named after Chief Seattle, a Native leader.", "סיאטל נקראת על שם צ'יף סיאטל, מנהיג ילידי."],
        ["Tours leave every hour. Bring a flashlight! Just kidding.", "סיורים יוצאים כל שעה. להביא פנס! סתם, צוחק."]
      ] } },

    // nature: Discovery Park
    { id: "ranger", zone: "nature", name: ["Ranger Tess", "הפקחית טס"],
      look: { g: "f", age: "adult", skin: "s4", hair: "ponytail", hairColor: "brown", beard: "none", hat: "sunhat", glasses: false, shirt: "#6b705c", apron: null, extra: "none" },
      lines: { chat: [
        ["Hi! Please stay on the trail. Thanks!", "היי! להישאר על השביל, בבקשה. תודה!"],
        ["Hear that? It's a woodpecker. Knock, knock, knock!", "שומעים? זה נקר. טוק, טוק, טוק!"],
        ["The trail down to the lighthouse is steep. Take it slow.", "השביל למטה למגדלור תלול. לאט לאט."],
        ["These big trees are Douglas firs. Some are very old.", "העצים הגדולים האלה הם אשוחי דאגלס. חלקם עתיקים מאוד."],
        ["At low tide, look in the tide pools. Gently!", "בשפל, להציץ בבריכות הגאות. בעדינות!"],
        ["The bluff has the best view in Seattle.", "מהמצוק יש את הנוף הכי יפה בסיאטל."],
        ["If you see a coyote, just give it space.", "אם רואים זאב ערבות, פשוט לתת לו מרחב."]
      ] } },

    { id: "birder", zone: "nature", name: ["Mr. Lee", "מר לי"],
      look: { g: "m", age: "old", skin: "s3", hair: "short", hairColor: "white", beard: "none", hat: "cap", glasses: true, shirt: "#a3b18a", apron: null, extra: "scarf" },
      lines: { chat: [
        ["Shh! There's a bald eagle in that tree!", "ששש! יש עיט לבן ראש על העץ ההוא!"],
        ["I come here every morning with my binoculars.", "אני בא לפה כל בוקר עם המשקפת שלי."],
        ["The bald eagle is America's national bird.", "העיט הלבן ראש הוא הציפור הלאומית של אמריקה."],
        ["Great blue herons fish down by the water.", "אנפות כחולות גדולות דגות למטה ליד המים."],
        ["I've seen over two hundred kinds of birds here.", "ראיתי פה יותר ממאתיים סוגים של ציפורים."],
        ["Want to look? Careful, the binoculars are heavy.", "רוצה להסתכל? זהירות, המשקפת כבדה."]
      ] } },

    // beach: Alki Beach
    { id: "lifeguard", zone: "beach", name: ["Jamal", "ג'מאל"],
      look: { g: "m", age: "adult", skin: "s6", hair: "buzz", hairColor: "black", beard: "none", hat: "cap", glasses: false, shirt: "#d62828", apron: null, extra: "necklace" },
      lines: { chat: [
        ["Hey! The water's about fifty-five degrees. Still want to swim?", "היי! המים בערך 13 מעלות צלזיוס. עדיין רוצה לשחות?"],
        ["We use Fahrenheit here. Fifty-five is cold!", "פה משתמשים בפרנהייט. חמישים וחמש זה קר!"],
        ["Swim near the lifeguard stand, okay?", "לשחות ליד סוכת המציל, טוב?"],
        ["Look! A seal! Over there, by the rocks!", "תראו! כלב ים! שם, ליד הסלעים!"],
        ["Don't forget sunscreen. Yes, even in Seattle.", "לא לשכוח קרם הגנה. כן, אפילו בסיאטל."],
        ["Beach volleyball at five. Want to play?", "כדורעף חופים בחמש. רוצה לשחק?"]
      ] } },

    { id: "dogkid", zone: "beach", name: ["Zoe", "זואי"],
      look: { g: "f", age: "teen", skin: "s2", hair: "braids", hairColor: "red", beard: "none", hat: "none", glasses: false, shirt: "#ffb703", apron: null, extra: "none" },
      lines: { chat: [
        ["This is Biscuit! He loves the beach!", "זה ביסקוויט! הוא אוהב את החוף!"],
        ["Biscuit found a crab yesterday. He was so scared!", "ביסקוויט מצא אתמול סרטן. הוא כל כך פחד!"],
        ["Do you want to pet him? He's really nice.", "רוצה ללטף אותו? הוא ממש נחמד."],
        ["I found a sand dollar here once! A whole one!", "פעם מצאתי פה דולר חול! שלם!"],
        ["My dad says the first settlers landed right here.", "אבא שלי אומר שהמתיישבים הראשונים נחתו ממש פה."],
        ["Biscuit, no! Don't eat that seaweed! Sorry!", "ביסקוויט, לא! לא לאכול את האצה! סליחה!"]
      ] } }
  ]
};

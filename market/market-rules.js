// market-rules.js — MARKET TRADERS (סוֹחֲרֵי הַשּׁוּק): settings, countries, the words for prices, and the
// phrases you say while trading (Daniel 2026-12-22: "a combination of the shuk and the rpg … the most real
// life as possible … for all languages with the currency matching the country").
//
// Each language course has its own country, money and real prices:
//   Hebrew  → Israel  (₪): Machane Yehuda, the Old City, the Dead Sea, Jaffa beach
//   Spanish → Mexico  ($ pesos): Mercado de Coyoacán, Centro Histórico, Teotihuacán, Puerto Escondido
//   English → Seattle ($): Pike Place Market, Pioneer Square, Discovery Park, Alki Beach
//   German  → Berlin  (€): Flohmarkt am Mauerpark, Kreuzberg, Grunewald, Rügen (the Baltic Sea)
// The math courses play in Israel (Hebrew) or Seattle (English): prices and change are good math.
//
// The items (with their real prices) are in market-items-XX.js; the traders, customers and people
// in market-people-XX.js. Everything they SAY is a line: ["learning language", "native language",
// learning language for a female player (optional), native language for a female player (optional)].

const MK = {
  tile: 48,              // one map square, in map units
  walkSpeed: 3.6,        // map squares a second
  // The camera (Market Traders 4, step 1; Daniel: "The map needs to be bigger/zoomed in where you can drag around to search it")
  squaresAcross: 6.5,    // map squares across the SHORT side of the screen at zoom 1 (was 9)
  squarePx: [52, 88],    // …but a square is never smaller / bigger than this (screen pixels)
  zoomMin: 0.55,         // pinch / mouse wheel: how far out…
  zoomMax: 1.7,          // …and in
  dragStart: 10,         // a finger that moves more than this (screen pixels) drags the map instead of tapping
  lookBack: 2.5,         // how fast the camera floats back to me while I walk (bigger = faster)
  findSpots: 3,          // things to find lying on the ground in a place at once (was 7; Daniel 2026-12-23: "make less items")
  findAgain: [45, 90],   // seconds until a picked-up find is replaced by a new one somewhere else
  crowd: 9,              // people walking around in the market (fewer in the other zones)
  customerWait: [2.5, 5],  // seconds between customers at my stall
  stallSlots: 10,        // how many of my things show on my stall's counter at once
  moodStep: 0.04,        // each friendly sale makes a trader's price this much lower (up to 5 steps)
  rareQuestions: [1, 1, 2, 3], // right answers needed to pick up a find: common, uncommon, rare, legendary
  rareOdds: [62, 27, 9, 2],    // how often a sparkle is common / uncommon / rare / legendary (out of 100)
  translateFirst: 10,    // the first 10 times, translations show by themselves (then: tap the bubble)
  // Market Traders 2 (2026-12-22)
  bagSize: 20,           // how many different things fit in my bag (a bigger bag holds more; a dog carries 8 more)
  fixtureSlots: { table: 4, shelf: 6, crate: 3, basket: 3, case: 3, rack: 4, barrel: 2 }, // my stall's furniture: places for things
  dayStart: 8 * 60,      // the clock starts at 8:00 in the morning
  dayMinutes: 12,        // one day in the game = 12 real minutes
  quizHold: 1100, // after a right answer the question stays, in green, this long (milliseconds); then the next one or the reward
  regrow: { pine: 25, oak: 30, carob: 30, almond: 30, olive: 40, /* (trees: a stump for a long while, 2026-12-24f) */ branch: 3, mud: 2, salt: 2 }, // real minutes until a gather spot is back
  hearts: 100,           // friendship points per heart (10 hearts = best friends)
  heartDiscount: 0.015,  // each heart makes a trader's prices this much lower
  petHungry: 40,         // real minutes after eating that a pet gets hungry
  petGiftEvery: [180, 320], // seconds between a happy pet's little presents
  petTrust: 1,           // how many times to feed a street animal before it comes home with me (it was 3: Daniel 2026-12-29 "only one thing")
  maxPets: 50,           // how many pets I can have (it was 8; 2026-12-29, Daniel: "maybe a limit of 50")
  strayBack: 30,         // minutes until another street animal comes where I adopted one
  petsNoHome: 50,        // if I lose my home: this many walk with me at most, the others wait until I have a home again
  petsWithMe: 50,        // how many can walk with me at once (it was 4; Daniel 2026-12-31: "bring all your pets with you at once")
  petsNew: 2,            // how many visiting animals of other kinds (fox, duck, goat…) wait in each place, others every day
  requestsPerDay: 3,     // traders who have a favor to ask each day
  // Market Traders 4 (2026-12-23): needs, fruit trees, shops and houses for sale (market-needs.js, market-own.js)
  hungerMinutes: 45,     // real minutes of playing from full to empty (only while playing)
  hungry: 30,            // below this: hungry (walk slower, the shop closes after a few customers)
  starving: 12,          // below this: very hungry (walk slowly, can't run a shop)
  dirtyPerMin: 0.4,      // clothes get this much dirtier each real minute (0–100 clean)
  hairDays: 30,          // game days until a haircut grows out (messy again)
  requestsNoShop: 6,     // favors / orders a day while I have no shop yet (the way to earn money at the start)
};

// Trees you can gather from (tall: the tap can hit their crown; drawn with a sway)
const MK_TALL_RES = ["pine", "oak", "carob", "almond", "olive", "fig", "pomegranate", "lemon", "orange", "mango", "apple", "cherry"];
const MK_FRUIT_RES = ["fig", "pomegranate", "lemon", "orange", "mango", "apple", "cherry"]; // (fruit trees: you pick their fruit, no axe: market-needs.js)

// The 4 countries. zones: the names of the 4 places (learning language, native language).
// travel: how you get there from the market and what a round trip costs (whole units, 2026 prices).
const MK_COUNTRIES = {
  il: {
    lang: "he", money: 150, symbol: "₪", before: true, unit: "kg",
    coins: [1, 2, 5, 10], notes: [20, 50, 100, 200],
    zones: {
      market: ["שׁוּק מַחֲנֵה יְהוּדָה", "Machane Yehuda Market"],
      streets: ["אַגְרִיפָּס וְנַחְלָאוֹת", "Agripas St. & Nachlaot"],
      town: ["הָעִיר הָעַתִּיקָה", "The Old City"],
      hills: ["יַעַר יְרוּשָׁלַיִם", "The Jerusalem Forest"],
      nature: ["יַם הַמֶּלַח", "The Dead Sea"],
      beach: ["חוֹף יָפוֹ", "Jaffa Beach"],
    },
    travel: { streets: { by: "walk", fare: 0, icon: "🚶" }, town: { by: "walk", fare: 0, icon: "🚶" }, hills: { by: "bus", fare: 12, icon: "🚌" }, nature: { by: "bus", fare: 70, icon: "🚌" }, beach: { by: "bus", fare: 32, icon: "🚌" } },
  },
  mx: {
    lang: "es", money: 600, symbol: "$", before: true, unit: "kg",
    coins: [1, 2, 5, 10], notes: [20, 50, 100, 200, 500, 1000],
    zones: {
      market: ["Mercado de Coyoacán", "Coyoacán Market"],
      town: ["Centro Histórico", "The Historic Center"],
      nature: ["Teotihuacán", "Teotihuacán"],
      beach: ["Puerto Escondido", "Puerto Escondido"],
    },
    travel: { town: { by: "walk", fare: 0, icon: "🚶" }, nature: { by: "bus", fare: 130, icon: "🚌" }, beach: { by: "bus", fare: 1600, icon: "🚌" } },
  },
  us: {
    lang: "en", money: 40, symbol: "$", before: true, unit: "lb",
    coins: [], notes: [1, 5, 10, 20, 50, 100],
    zones: {
      market: ["Pike Place Market", "שוק פייק פלייס"],
      town: ["Pioneer Square", "כיכר פיוניר"],
      nature: ["Discovery Park", "פארק דיסקברי"],
      beach: ["Alki Beach", "חוף אלקי"],
    },
    travel: { town: { by: "walk", fare: 0, icon: "🚶" }, nature: { by: "bus", fare: 6, icon: "🚌" }, beach: { by: "boat", fare: 12, icon: "⛴️" } },
  },
  de: {
    lang: "de", money: 35, symbol: "€", before: false, unit: "kg",
    coins: [1, 2], notes: [5, 10, 20, 50, 100, 200],
    zones: {
      market: ["Flohmarkt am Mauerpark", "שוק הפשפשים במאוארפארק"],
      town: ["Kreuzberg", "קרויצברג"],
      nature: ["Grunewald", "יער גרונוולד"],
      beach: ["Ostsee – Rügen", "הים הבלטי – רוגן"],
    },
    travel: { town: { by: "walk", fare: 0, icon: "🚶" }, nature: { by: "train", fare: 8, icon: "🚆" }, beach: { by: "train", fare: 80, icon: "🚆" } },
  },
};

// The content files add to these (market-items-XX.js, market-people-XX.js).
const MK_ITEMS = {};
const MK_PEOPLE = {};
// Market Traders 2 (2026-12-22): what the craftsmen make (named after the material: market-items-il-more.js), their recipes,
// and pet names per language (market-people-il-more.js, market-say-more.js).
const MK_PRODUCTS = {};
const MK_RECIPES = {};
const MK_PET_NAMES = {};

// Which country this course plays in.
function mkCountryId() {
  return { he: "il", es: "mx", en: "us", de: "de", mh: "il", me: "us" }[COURSE.id] || "il";
}

// ---------- Prices as words (with the money's name) ----------

// A price as digits for the native line: "₪30", "$300", "30 €".
function mkDigits(n, country = mkCountryId()) {
  const c = MK_COUNTRIES[country];
  const num = Math.round(n).toLocaleString("en-US");
  if (country === "mx") return `$${num} pesos`;
  return c.before ? `${c.symbol}${num}` : `${num} ${c.symbol}`;
}

// Hebrew numbers (masculine, for שֶׁקֶל) WITH nikud.
const MK_HE_UNITS = ["", "אֶחָד", "שְׁנַיִם", "שְׁלוֹשָׁה", "אַרְבָּעָה", "חֲמִשָּׁה", "שִׁשָּׁה", "שִׁבְעָה", "שְׁמוֹנָה", "תִּשְׁעָה"];
const MK_HE_TEENS = ["עֲשָׂרָה", "אַחַד עָשָׂר", "שְׁנֵים עָשָׂר", "שְׁלוֹשָׁה עָשָׂר", "אַרְבָּעָה עָשָׂר", "חֲמִשָּׁה עָשָׂר", "שִׁשָּׁה עָשָׂר", "שִׁבְעָה עָשָׂר", "שְׁמוֹנָה עָשָׂר", "תִּשְׁעָה עָשָׂר"];
const MK_HE_TENS = ["", "", "עֶשְׂרִים", "שְׁלוֹשִׁים", "אַרְבָּעִים", "חֲמִשִּׁים", "שִׁשִּׁים", "שִׁבְעִים", "שְׁמוֹנִים", "תִּשְׁעִים"];
const MK_HE_HUNDREDS = ["", "מֵאָה", "מָאתַיִם", "שְׁלוֹשׁ מֵאוֹת", "אַרְבַּע מֵאוֹת", "חֲמֵשׁ מֵאוֹת", "שֵׁשׁ מֵאוֹת", "שְׁבַע מֵאוֹת", "שְׁמוֹנֶה מֵאוֹת", "תְּשַׁע מֵאוֹת"];
const MK_HE_THOUSANDS = ["", "אֶלֶף", "אַלְפַּיִם", "שְׁלוֹשֶׁת אֲלָפִים", "אַרְבַּעַת אֲלָפִים", "חֲמֵשֶׁת אֲלָפִים", "שֵׁשֶׁת אֲלָפִים", "שִׁבְעַת אֲלָפִים", "שְׁמוֹנַת אֲלָפִים", "תִּשְׁעַת אֲלָפִים"];

// "and" (ו) before the last part of a Hebrew number, with the right vowel:
// וּ before ב ו מ פ and before a shva (וּשְׁלוֹשָׁה); וַ before a hataf patah (וַחֲמִשָּׁה); else וְ (וְאַרְבָּעָה).
// A ת / ב / כ / פ / ג / ד after ו loses its dagesh (וְתִשְׁעָה).
function mkHeAnd(word) {
  const first = word[0];
  let marks = "";
  for (let i = 1; i < word.length && /[\u0591-\u05C7]/.test(word[i]); i++) marks += word[i];
  let rest = word;
  if ("בגדכפת".includes(first)) rest = first + word.slice(1).replace(/^([\u0591-\u05C7]*?)\u05BC/, "$1");
  if ("במפו".includes(first) || marks.includes("\u05B0")) return "וּ" + rest;
  if (marks.includes("\u05B2")) return "וַ" + rest;
  if (marks.includes("\u05B1")) return "וֶ" + rest;
  return "וְ" + rest;
}

// The parts of a number under 1000 ("מֵאָה", "עֶשְׂרִים", "חֲמִשָּׁה").
function mkHeParts(n) {
  const parts = [];
  if (n >= 100) { parts.push(MK_HE_HUNDREDS[Math.floor(n / 100)]); n %= 100; }
  if (n >= 20) { parts.push(MK_HE_TENS[Math.floor(n / 10)]); n %= 10; if (n) parts.push(MK_HE_UNITS[n]); }
  else if (n >= 10) parts.push(MK_HE_TEENS[n - 10]);
  else if (n > 0) parts.push(MK_HE_UNITS[n]);
  return parts;
}

function mkHeNumber(n) {
  const parts = [];
  const th = Math.floor(n / 1000), rest = n % 1000;
  if (th) {
    if (th < 10) parts.push(MK_HE_THOUSANDS[th]);
    else if (th === 10) parts.push("עֲשֶׂרֶת אֲלָפִים");
    else { const p = mkHeParts(th); if (p.length > 1) p[p.length - 1] = mkHeAnd(p[p.length - 1]); parts.push(p.join(" ") + " אֶלֶף"); }
  }
  parts.push(...mkHeParts(rest));
  if (parts.length > 1) parts[parts.length - 1] = mkHeAnd(parts[parts.length - 1]);
  return parts.join(" ");
}

function mkHePrice(n) {
  if (n === 1) return "שֶׁקֶל אֶחָד";
  if (n === 2) return "שְׁנֵי שְׁקָלִים";
  if (n <= 10) return mkHeNumber(n) + " שְׁקָלִים";
  if (n === 10000) return "עֲשֶׂרֶת אֲלָפִים שֶׁקֶל";
  return mkHeNumber(n) + " שֶׁקֶל"; // (after 11 and up, the shuk says שֶׁקֶל: "עֶשְׂרִים שֶׁקֶל")
}

// Spanish (pesos are masculine: "un peso", "veintiún pesos").
const MK_ES_UNITS = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
const MK_ES_TENS = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const MK_ES_HUNDREDS = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
function mkEsUnder1000(n) {
  if (n === 100) return "cien";
  const parts = [];
  if (n >= 100) { parts.push(MK_ES_HUNDREDS[Math.floor(n / 100)]); n %= 100; }
  if (n >= 30) parts.push(MK_ES_TENS[Math.floor(n / 10)] + (n % 10 ? " y " + MK_ES_UNITS[n % 10] : ""));
  else if (n > 0) parts.push(MK_ES_UNITS[n]);
  return parts.join(" ");
}
function mkEsNumber(n) {
  const th = Math.floor(n / 1000), rest = n % 1000;
  let words = "";
  if (th) words = (th === 1 ? "mil" : mkEsUnder1000(th).replace(/veintiuno$/, "veintiún").replace(/ uno$/, " un") + " mil");
  if (rest) words += (words ? " " : "") + mkEsUnder1000(rest);
  return words;
}
function mkEsPrice(n) {
  if (n === 1) return "un peso";
  // "uno" becomes "un" before a noun: "veintiún pesos", "treinta y un pesos".
  const words = mkEsNumber(n).replace(/veintiuno$/, "veintiún").replace(/ uno$/, " un");
  return words + " pesos";
}

// German (Euro never changes: "ein Euro", "zwei Euro").
const MK_DE_UNITS = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
const MK_DE_TENS = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
function mkDeUnder100(n) {
  if (n < 20) return MK_DE_UNITS[n];
  const one = n % 10;
  return (one ? (one === 1 ? "ein" : MK_DE_UNITS[one]) + "und" : "") + MK_DE_TENS[Math.floor(n / 10)];
}
function mkDeUnder1000(n) {
  const h = Math.floor(n / 100), rest = n % 100;
  return (h ? (h === 1 ? "hundert" : MK_DE_UNITS[h] + "hundert") : "") + (rest ? mkDeUnder100(rest) : "");
}
function mkDePrice(n) {
  if (n === 1) return "ein Euro";
  const th = Math.floor(n / 1000), rest = n % 1000;
  let words = th ? (th === 1 ? "tausend" : mkDeUnder1000(th).replace(/eins$/, "ein") + "tausend") : "";
  words += rest ? mkDeUnder1000(rest) : "";
  return words + " Euro";
}

// English (American: "one hundred twenty dollars").
const MK_EN_UNITS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const MK_EN_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function mkEnUnder1000(n) {
  const parts = [];
  if (n >= 100) { parts.push(MK_EN_UNITS[Math.floor(n / 100)] + " hundred"); n %= 100; }
  if (n >= 20) parts.push(MK_EN_TENS[Math.floor(n / 10)] + (n % 10 ? "-" + MK_EN_UNITS[n % 10] : ""));
  else if (n > 0) parts.push(MK_EN_UNITS[n]);
  return parts.join(" ");
}
function mkEnPrice(n) {
  if (n === 1) return "one dollar";
  const th = Math.floor(n / 1000), rest = n % 1000;
  const words = [th ? mkEnUnder1000(th) + " thousand" : "", rest ? mkEnUnder1000(rest) : ""].filter(Boolean).join(" ");
  return words + " dollars";
}

// A price in the country's language, as words: "שְׁלוֹשִׁים שֶׁקֶל", "treinta pesos", "thirty dollars", "dreißig Euro".
function mkWords(n, country = mkCountryId()) {
  n = Math.max(1, Math.round(n));
  const lang = MK_COUNTRIES[country].lang;
  if (lang === "he") return mkHePrice(n);
  if (lang === "es") return mkEsPrice(n);
  if (lang === "de") return mkDePrice(n);
  return mkEnPrice(n);
}

// A "nice" price, the way a trader would say it (no ₪ 37: ₪ 35 or ₪ 40).
function mkNice(n) {
  n = Math.max(1, n);
  const step = n < 12 ? 1 : n < 40 ? 2 : n < 100 ? 5 : n < 400 ? 10 : n < 1500 ? 50 : n < 5000 ? 100 : 500;
  return Math.max(1, Math.round(n / step) * step);
}

// ---------- What you say (and the customers' simple questions) ----------
// Lines: [learning, native, learning for a female player, native for a female player].
const MK_SAY = {
  he: {
    askPrice: [["כַּמָּה זֶה עוֹלֶה?", "How much does this cost?"], ["כַּמָּה זֶה?", "How much is this?"], ["מָה הַמְּחִיר?", "What's the price?"]],
    take: [["אֲנִי לוֹקֵחַ!", "I'll take it!", "אֲנִי לוֹקַחַת!"], ["סָגַרְנוּ!", "Deal!"], ["בְּסֵדֶר, אֲנִי קוֹנֶה.", "OK, I'll buy it.", "בְּסֵדֶר, אֲנִי קוֹנָה."]],
    offer: [["יָקָר מִדַּי! {offer}?", "Too expensive! {offer}?"], ["אוּלַי {offer}?", "Maybe {offer}?"], ["אֲנִי נוֹתֵן {offer}.", "I'll give {offer}.", "אֲנִי נוֹתֶנֶת {offer}."], ["{offer} וְסָגַרְנוּ?", "{offer} and it's a deal?"]],
    noThanks: [["לֹא, תּוֹדָה.", "No, thanks."], ["אוּלַי בְּפַעַם אַחֶרֶת.", "Maybe another time."]],
    myPrice: [["זֶה עוֹלֶה {price}.", "It costs {price}."], ["{price}.", "{price}."], ["הַמְּחִיר {price}.", "The price is {price}."]],
    final: [["{price}, זֶה הַמְּחִיר הָאַחֲרוֹן.", "{price}, that's the last price."], ["{price}, פָּחוֹת אִי אֶפְשָׁר.", "{price}, I can't go lower."]],
    dontHave: [["סְלִיחָה, אֵין לִי.", "Sorry, I don't have it."], ["אֵין לִי, מִצְטַעֵר.", "I don't have it, sorry.", "אֵין לִי, מִצְטַעֶרֶת."]],
    // a customer, when I (rightly) say I don't have it / after I showed them the wrong thing twice (2026-12-23c)
    noneBye: [["אוֹקֵי, תּוֹדָה בְּכָל זֹאת! בַּיי!", "Okay, thanks anyway! Bye!"], ["חֲבָל. אוּלַי בְּפַעַם אַחֶרֶת. לְהִתְרָאוֹת!", "Too bad. Maybe another time. See you!"], ["אֵין דָּבָר, אֲחַפֵּשׂ בְּדוּכָן אַחֵר. יוֹם טוֹב!", "No problem, I'll look at another stall. Have a good day!"]],
    wrongBye: [["לֹא מְשַׁנֶּה, אֲחַפֵּשׂ בְּמָקוֹם אַחֵר.", "Never mind, I'll look somewhere else."], ["זֶה לֹא מָה שֶׁבִּקַּשְׁתִּי... בַּיי.", "That's not what I asked for... bye."]],
    here: [["הִנֵּה!", "Here you go!"], ["בְּבַקָּשָׁה!", "Here you are!"]],
    sell: [["אֲנִי רוֹצֶה לִמְכֹּר אֶת זֶה.", "I want to sell this.", "אֲנִי רוֹצָה לִמְכֹּר אֶת זֶה."]],
    swap: [["אֶפְשָׁר לְהַחְלִיף?", "Can we swap?"]],
    askMore: [["מְעַט מִדַּי! {offer}.", "Too little! {offer}."], ["זֶה שָׁוֶה יוֹתֵר. {offer}.", "It's worth more. {offer}."]],
    deal: [["טוֹב, סָגַרְנוּ.", "OK, deal."], ["יַאלְלָה, בְּסֵדֶר.", "Yalla, fine."]],
    card: [["אֶפְשָׁר בְּכַרְטִיס?", "Can I pay by card?"]],
    wantColor: [["יֵשׁ לְךָ {color}?", "Do you have {color}?", "יֵשׁ לָךְ {color}?"]],
    wantCat: [["יֵשׁ לְךָ {cat}?", "Do you have {cat}?", "יֵשׁ לָךְ {cat}?"]],
    noAsked: [["לֹא, בִּקַּשְׁתִּי {item}.", "No, I asked for {item}."]],
    missing: [["חָסֵר עוֹד {price}.", "You're {price} short."]],
    change: [["הִנֵּה הָעֹדֶף: {price}.", "Here's your change: {price}."]],
    exact: [["בְּדִיּוּק! תּוֹדָה.", "Exactly right! Thanks."]],
    trip: [["נְסִיעָה טוֹבָה!", "Have a good trip!"]],
    found: [["מָצָאתִי {item}!", "I found {item}!"]],
    distract: [
      ["אֵיפֹה הַתַּחֲנָה?", "Where is the station?"], ["מָה הַשָּׁעָה?", "What time is it?"], ["אֲנִי רָעֵב.", "I'm hungry.", "אֲנִי רְעֵבָה."],
      ["יֵשׁ לִי כֶּלֶב.", "I have a dog."], ["לַיְלָה טוֹב!", "Good night!"], ["אֵיפֹה הַשֵּׁרוּתִים?", "Where are the restrooms?"],
      ["אֲנִי לֹא אוֹהֵב גֶּשֶׁם.", "I don't like rain.", "אֲנִי לֹא אוֹהֶבֶת גֶּשֶׁם."], ["כַּמָּה זְמַן זֶה לוֹקֵחַ?", "How long does it take?"],
      ["כַּמָּה אֲנָשִׁים יֵשׁ פֹּה?", "How many people are here?"], ["זֶה רָחוֹק?", "Is it far?"], ["אֲנִי גָּר בָּעִיר.", "I live in the city.", "אֲנִי גָּרָה בָּעִיר."],
      ["הַיּוֹם חַם מְאֹד.", "It's very hot today."], ["אֵיפֹה הַיָּם?", "Where is the sea?"], ["מָה זֶה?", "What is this?"], ["מֵאֵיפֹה זֶה?", "Where is this from?"],
    ],
    colors: {
      red: ["מַשֶּׁהוּ אָדֹם", "something red"], orange: ["מַשֶּׁהוּ כָּתֹם", "something orange"], yellow: ["מַשֶּׁהוּ צָהֹב", "something yellow"],
      green: ["מַשֶּׁהוּ יָרֹק", "something green"], blue: ["מַשֶּׁהוּ כָּחֹל", "something blue"], purple: ["מַשֶּׁהוּ סָגֹל", "something purple"],
      pink: ["מַשֶּׁהוּ וָרֹד", "something pink"], brown: ["מַשֶּׁהוּ חוּם", "something brown"], black: ["מַשֶּׁהוּ שָׁחֹר", "something black"],
      white: ["מַשֶּׁהוּ לָבָן", "something white"], gray: ["מַשֶּׁהוּ אָפֹר", "something gray"], gold: ["מַשֶּׁהוּ זָהֹב", "something gold"],
      silver: ["מַשֶּׁהוּ כָּסוּף", "something silver"], clear: ["מַשֶּׁהוּ שָׁקוּף", "something see-through"], multi: ["מַשֶּׁהוּ צִבְעוֹנִי", "something colorful"],
    },
    cats: {
      stone: ["אֲבָנִים", "stones"], crystal: ["גְּבִישִׁים", "crystals"], fossil: ["מְאֻבָּנִים", "fossils"], shell: ["צְדָפִים", "shells"],
      beach: ["דְּבָרִים מֵהַחוֹף", "things from the beach"], nature: ["דְּבָרִים מֵהַטֶּבַע", "things from nature"], coin: ["מַטְבְּעוֹת", "coins"],
      antique: ["עַתִּיקוֹת", "antiques"], jewelry: ["תַּכְשִׁיטִים", "jewelry"], craft: ["עֲבוֹדוֹת יָד", "handmade things"], clothing: ["בְּגָדִים", "clothes"],
      toy: ["צַעֲצוּעִים", "toys"], book: ["סְפָרִים", "books"], music: ["תַּקְלִיטִים", "records"], souvenir: ["מַזְכָּרוֹת", "souvenirs"],
      beauty: ["מוּצְרֵי טִפּוּחַ", "beauty products"], home: ["כְּלֵי בַּיִת", "things for the home"], tool: ["כֵּלִים", "tools"],
      produce: ["פֵּרוֹת וִירָקוֹת", "fruit and vegetables"], spice: ["תַּבְלִינִים", "spices"], sweet: ["מַמְתַּקִּים", "sweets"], food: ["אֹכֶל", "food"],
      drink: ["מַשְׁקָאוֹת", "drinks"], flower: ["פְּרָחִים", "flowers"],
    },
  },
  es: {
    askPrice: [["¿Cuánto cuesta?", "How much does it cost?"], ["¿Cuánto es?", "How much is it?"], ["¿A cómo está?", "What's the price?"]],
    take: [["¡Me lo llevo!", "I'll take it!"], ["¡Trato hecho!", "Deal!"], ["Está bien, lo compro.", "OK, I'll buy it."]],
    offer: [["¡Está muy caro! ¿{offer}?", "It's too expensive! {offer}?"], ["¿Me lo deja en {offer}?", "Will you let me have it for {offer}?"], ["Le doy {offer}.", "I'll give you {offer}."], ["¿Qué tal {offer}?", "How about {offer}?"]],
    noThanks: [["No, gracias.", "No, thanks."], ["Mejor otro día.", "Maybe another day."]],
    myPrice: [["Son {price}.", "That's {price}."], ["Cuesta {price}.", "It costs {price}."], ["Para ti, {price}.", "For you, {price}."]],
    final: [["{price}, es lo menos.", "{price}, that's my lowest."], ["{price}, último precio.", "{price}, final price."]],
    dontHave: [["Lo siento, no tengo.", "Sorry, I don't have it."], ["No, no me queda.", "No, I don't have any left."]],
    noneBye: [["Ah, bueno. ¡Gracias de todos modos!", "Oh, okay. Thanks anyway!"], ["¡Qué lástima! Otro día será. ¡Adiós!", "Too bad! Another day. Bye!"], ["No pasa nada, busco en otro puesto.", "No problem, I'll look at another stall."]],
    wrongBye: [["No importa, busco en otro lado.", "Never mind, I'll look somewhere else."], ["Eso no es lo que pedí... adiós.", "That's not what I asked for... bye."]],
    here: [["¡Aquí tiene!", "Here you go!"], ["¡Mire, aquí está!", "Look, here it is!"]],
    sell: [["Quiero vender esto.", "I want to sell this."]],
    swap: [["¿Cambiamos?", "Shall we swap?"]],
    askMore: [["¡Es muy poco! {offer}.", "That's too little! {offer}."], ["Vale más. {offer}.", "It's worth more. {offer}."]],
    deal: [["Bueno, trato hecho.", "OK, deal."], ["Va, está bien.", "Alright, fine."]],
    card: [["¿Acepta tarjeta?", "Do you take cards?"]],
    wantColor: [["¿Tienes {color}?", "Do you have {color}?"]],
    wantCat: [["¿Tienes {cat}?", "Do you have {cat}?"]],
    noAsked: [["No, te pedí {item}.", "No, I asked you for {item}."]],
    missing: [["Te faltan {price}.", "You're {price} short."]],
    change: [["Aquí está tu cambio: {price}.", "Here's your change: {price}."]],
    exact: [["¡Justo! Gracias.", "Exactly right! Thanks."]],
    trip: [["¡Buen viaje!", "Have a good trip!"]],
    found: [["¡Encontré {item}!", "I found {item}!"]],
    distract: [
      ["¿Dónde está la estación?", "Where is the station?"], ["¿Qué hora es?", "What time is it?"], ["Tengo hambre.", "I'm hungry."],
      ["Tengo un perro.", "I have a dog."], ["¡Buenas noches!", "Good night!"], ["¿Dónde está el baño?", "Where is the bathroom?"],
      ["No me gusta la lluvia.", "I don't like rain."], ["¿Cuánto tiempo tarda?", "How long does it take?"], ["¿Cuántas personas hay aquí?", "How many people are here?"],
      ["¿Está lejos?", "Is it far?"], ["Vivo en la ciudad.", "I live in the city."], ["Hoy hace mucho calor.", "It's very hot today."],
      ["¿Dónde está el mar?", "Where is the sea?"], ["¿Qué es esto?", "What is this?"], ["¿De dónde es esto?", "Where is this from?"],
    ],
    colors: {
      red: ["algo rojo", "something red"], orange: ["algo naranja", "something orange"], yellow: ["algo amarillo", "something yellow"],
      green: ["algo verde", "something green"], blue: ["algo azul", "something blue"], purple: ["algo morado", "something purple"],
      pink: ["algo rosa", "something pink"], brown: ["algo café", "something brown"], black: ["algo negro", "something black"],
      white: ["algo blanco", "something white"], gray: ["algo gris", "something gray"], gold: ["algo dorado", "something gold"],
      silver: ["algo plateado", "something silver"], clear: ["algo transparente", "something see-through"], multi: ["algo de colores", "something colorful"],
    },
    cats: {
      stone: ["piedras", "stones"], crystal: ["cristales", "crystals"], fossil: ["fósiles", "fossils"], shell: ["conchas", "shells"],
      beach: ["cosas de la playa", "things from the beach"], nature: ["cosas de la naturaleza", "things from nature"], coin: ["monedas", "coins"],
      antique: ["antigüedades", "antiques"], jewelry: ["joyas", "jewelry"], craft: ["artesanías", "handicrafts"], clothing: ["ropa", "clothes"],
      toy: ["juguetes", "toys"], book: ["libros", "books"], music: ["discos", "records"], souvenir: ["recuerdos", "souvenirs"],
      beauty: ["productos de belleza", "beauty products"], home: ["cosas para la casa", "things for the home"], tool: ["herramientas", "tools"],
      produce: ["frutas y verduras", "fruit and vegetables"], spice: ["especias", "spices"], sweet: ["dulces", "sweets"], food: ["comida", "food"],
      drink: ["bebidas", "drinks"], flower: ["flores", "flowers"],
    },
  },
  de: {
    askPrice: [["Wie viel kostet das?", "כמה זה עולה?"], ["Was kostet das?", "מה המחיר של זה?"], ["Wie teuer ist das?", "כמה זה עולה?"]],
    take: [["Ich nehme es!", "אני לוקח את זה!", null, "אני לוקחת את זה!"], ["Abgemacht!", "סגרנו!"], ["Okay, ich kaufe es.", "בסדר, אני קונה את זה."]],
    offer: [["Zu teuer! {offer}?", "יקר מדי! {offer}?"], ["Wie wäre es mit {offer}?", "מה דעתך על {offer}?"], ["Ich gebe dir {offer}.", "אני נותן לך {offer}.", null, "אני נותנת לך {offer}."], ["Geht auch {offer}?", "אפשר גם {offer}?"]],
    noThanks: [["Nein, danke.", "לא, תודה."], ["Vielleicht ein anderes Mal.", "אולי בפעם אחרת."]],
    myPrice: [["Das kostet {price}.", "זה עולה {price}."], ["{price}, bitte.", "{price}, בבקשה."], ["Für dich: {price}.", "בשבילך: {price}."]],
    final: [["{price}, letztes Angebot.", "{price}, הצעה אחרונה."], ["{price}, weniger geht nicht.", "{price}, פחות אי אפשר."]],
    dontHave: [["Tut mir leid, das habe ich nicht.", "סליחה, אין לי את זה."], ["Leider nicht.", "לצערי לא."]],
    noneBye: [["Ach so. Trotzdem danke! Tschüss!", "אה, טוב. תודה בכל זאת! ביי!"], ["Schade. Vielleicht ein anderes Mal!", "חבל. אולי בפעם אחרת!"], ["Kein Problem, ich schaue woanders.", "אין בעיה, אחפש במקום אחר."]],
    wrongBye: [["Egal, ich suche woanders.", "לא משנה, אחפש במקום אחר."], ["Das wollte ich nicht... tschüss.", "זה לא מה שרציתי... ביי."]],
    here: [["Bitte schön!", "בבקשה!"], ["Hier, bitte!", "הנה, בבקשה!"]],
    sell: [["Ich möchte das verkaufen.", "אני רוצה למכור את זה."]],
    swap: [["Wollen wir tauschen?", "נחליף?"]],
    askMore: [["Das ist zu wenig! {offer}.", "זה מעט מדי! {offer}."], ["Das ist mehr wert. {offer}.", "זה שווה יותר. {offer}."]],
    deal: [["Gut, abgemacht.", "טוב, סגרנו."], ["Na gut, einverstanden.", "נו טוב, מסכים.", null, "נו טוב, מסכימה."]],
    card: [["Kann ich mit Karte zahlen?", "אפשר לשלם בכרטיס?"]],
    wantColor: [["Hast du {color}?", "יש לך {color}?"]],
    wantCat: [["Hast du {cat}?", "יש לך {cat}?"]],
    noAsked: [["Nein, ich wollte {item}.", "לא, רציתי {item}."]],
    missing: [["Es fehlen noch {price}.", "חסרים עוד {price}."]],
    change: [["Hier ist dein Wechselgeld: {price}.", "הנה העודף שלך: {price}."]],
    exact: [["Passt genau! Danke.", "בדיוק! תודה."]],
    trip: [["Gute Reise!", "נסיעה טובה!"]],
    found: [["Ich habe {item} gefunden!", "מצאתי {item}!"]],
    distract: [
      ["Wo ist der Bahnhof?", "איפה התחנה?"], ["Wie spät ist es?", "מה השעה?"], ["Ich habe Hunger.", "אני רעב.", null, "אני רעבה."],
      ["Ich habe einen Hund.", "יש לי כלב."], ["Gute Nacht!", "לילה טוב!"], ["Wo ist die Toilette?", "איפה השירותים?"],
      ["Ich mag keinen Regen.", "אני לא אוהב גשם.", null, "אני לא אוהבת גשם."], ["Wie lange dauert das?", "כמה זמן זה לוקח?"],
      ["Wie viele Leute sind hier?", "כמה אנשים יש פה?"], ["Ist es weit?", "זה רחוק?"], ["Ich wohne in der Stadt.", "אני גר בעיר.", null, "אני גרה בעיר."],
      ["Heute ist es sehr heiß.", "היום חם מאוד."], ["Wo ist das Meer?", "איפה הים?"], ["Was ist das?", "מה זה?"], ["Woher kommt das?", "מאיפה זה?"],
    ],
    colors: {
      red: ["etwas in Rot", "משהו אדום"], orange: ["etwas in Orange", "משהו כתום"], yellow: ["etwas in Gelb", "משהו צהוב"],
      green: ["etwas in Grün", "משהו ירוק"], blue: ["etwas in Blau", "משהו כחול"], purple: ["etwas in Lila", "משהו סגול"],
      pink: ["etwas in Rosa", "משהו ורוד"], brown: ["etwas in Braun", "משהו חום"], black: ["etwas in Schwarz", "משהו שחור"],
      white: ["etwas in Weiß", "משהו לבן"], gray: ["etwas in Grau", "משהו אפור"], gold: ["etwas in Gold", "משהו זהוב"],
      silver: ["etwas in Silber", "משהו כסוף"], clear: ["etwas Durchsichtiges", "משהו שקוף"], multi: ["etwas Buntes", "משהו צבעוני"],
    },
    cats: {
      stone: ["Steine", "אבנים"], crystal: ["Kristalle", "גבישים"], fossil: ["Fossilien", "מאובנים"], shell: ["Muscheln", "צדפים"],
      beach: ["Strandfunde", "דברים מהחוף"], nature: ["Naturfunde", "דברים מהטבע"], coin: ["Münzen", "מטבעות"],
      antique: ["Antiquitäten", "עתיקות"], jewelry: ["Schmuck", "תכשיטים"], craft: ["Kunsthandwerk", "עבודות יד"], clothing: ["Kleidung", "בגדים"],
      toy: ["Spielzeug", "צעצועים"], book: ["Bücher", "ספרים"], music: ["Schallplatten", "תקליטים"], souvenir: ["Souvenirs", "מזכרות"],
      beauty: ["Kosmetik", "מוצרי טיפוח"], home: ["Haushaltssachen", "כלי בית"], tool: ["Werkzeug", "כלים"],
      produce: ["Obst und Gemüse", "פירות וירקות"], spice: ["Gewürze", "תבלינים"], sweet: ["Süßigkeiten", "ממתקים"], food: ["etwas zu essen", "אוכל"],
      drink: ["Getränke", "משקאות"], flower: ["Blumen", "פרחים"],
    },
  },
  en: {
    askPrice: [["How much is this?", "כמה זה עולה?"], ["How much does it cost?", "כמה זה עולה?"], ["What's the price?", "מה המחיר?"]],
    take: [["I'll take it!", "אני לוקח את זה!", null, "אני לוקחת את זה!"], ["Deal!", "סגרנו!"], ["OK, I'll buy it.", "בסדר, אני קונה את זה."]],
    offer: [["Too expensive! {offer}?", "יקר מדי! {offer}?"], ["How about {offer}?", "מה דעתך על {offer}?"], ["I'll give you {offer}.", "אני אתן לך {offer}."], ["Can you do {offer}?", "אפשר ב{offer}?"]],
    noThanks: [["No, thanks.", "לא, תודה."], ["Maybe another time.", "אולי בפעם אחרת."]],
    myPrice: [["It's {price}.", "זה {price}."], ["That's {price}.", "זה עולה {price}."], ["For you, {price}.", "בשבילך, {price}."]],
    final: [["{price}, final offer.", "{price}, הצעה אחרונה."], ["{price}, that's as low as I go.", "{price}, פחות מזה אני לא יורד.", null, "{price}, פחות מזה אני לא יורדת."]],
    dontHave: [["Sorry, I don't have that.", "סליחה, אין לי את זה."], ["I'm all out, sorry.", "נגמר לי, סליחה."]],
    noneBye: [["Oh, okay. Thanks anyway! Bye!", "אה, טוב. תודה בכל זאת! ביי!"], ["Too bad. Maybe another time!", "חבל. אולי בפעם אחרת!"], ["No problem, I'll try another stall.", "אין בעיה, אנסה בדוכן אחר."]],
    wrongBye: [["Never mind, I'll look somewhere else.", "לא משנה, אחפש במקום אחר."], ["That's not what I asked for... bye.", "זה לא מה שביקשתי... ביי."]],
    here: [["Here you go!", "הנה, בבקשה!"], ["Here it is!", "הנה זה!"]],
    sell: [["I'd like to sell this.", "אני רוצה למכור את זה."]],
    swap: [["Want to trade?", "רוצה להחליף?"]],
    askMore: [["That's too low! {offer}.", "זה נמוך מדי! {offer}."], ["It's worth more. {offer}.", "זה שווה יותר. {offer}."]],
    deal: [["OK, deal.", "בסדר, סגרנו."], ["Fine, you've got a deal.", "טוב, עשינו עסק."]],
    card: [["Can I pay by card?", "אפשר לשלם בכרטיס?"]],
    wantColor: [["Do you have {color}?", "יש לך {color}?"]],
    wantCat: [["Do you have any {cat}?", "יש לך {cat}?"]],
    noAsked: [["No, I asked for {item}.", "לא, ביקשתי {item}."]],
    missing: [["You're {price} short.", "חסרים לך {price}."]],
    change: [["Here's your change: {price}.", "הנה העודף שלך: {price}."]],
    exact: [["Exact change, thanks!", "בדיוק, תודה!"]],
    trip: [["Have a nice trip!", "נסיעה טובה!"]],
    found: [["I found {item}!", "מצאתי {item}!"]],
    distract: [
      ["Where is the station?", "איפה התחנה?"], ["What time is it?", "מה השעה?"], ["I'm hungry.", "אני רעב.", null, "אני רעבה."],
      ["I have a dog.", "יש לי כלב."], ["Good night!", "לילה טוב!"], ["Where is the restroom?", "איפה השירותים?"],
      ["I don't like rain.", "אני לא אוהב גשם.", null, "אני לא אוהבת גשם."], ["How long does it take?", "כמה זמן זה לוקח?"],
      ["How many people are here?", "כמה אנשים יש פה?"], ["Is it far?", "זה רחוק?"], ["I live in the city.", "אני גר בעיר.", null, "אני גרה בעיר."],
      ["It's really hot today.", "היום ממש חם."], ["Where is the ocean?", "איפה הים?"], ["What is this?", "מה זה?"], ["Where is this from?", "מאיפה זה?"],
    ],
    colors: {
      red: ["something red", "משהו אדום"], orange: ["something orange", "משהו כתום"], yellow: ["something yellow", "משהו צהוב"],
      green: ["something green", "משהו ירוק"], blue: ["something blue", "משהו כחול"], purple: ["something purple", "משהו סגול"],
      pink: ["something pink", "משהו ורוד"], brown: ["something brown", "משהו חום"], black: ["something black", "משהו שחור"],
      white: ["something white", "משהו לבן"], gray: ["something gray", "משהו אפור"], gold: ["something gold", "משהו זהוב"],
      silver: ["something silver", "משהו כסוף"], clear: ["something see-through", "משהו שקוף"], multi: ["something colorful", "משהו צבעוני"],
    },
    cats: {
      stone: ["stones", "אבנים"], crystal: ["crystals", "גבישים"], fossil: ["fossils", "מאובנים"], shell: ["shells", "צדפים"],
      beach: ["beach finds", "דברים מהחוף"], nature: ["nature finds", "דברים מהטבע"], coin: ["coins", "מטבעות"],
      antique: ["antiques", "עתיקות"], jewelry: ["jewelry", "תכשיטים"], craft: ["handmade stuff", "עבודות יד"], clothing: ["clothes", "בגדים"],
      toy: ["toys", "צעצועים"], book: ["books", "ספרים"], music: ["records", "תקליטים"], souvenir: ["souvenirs", "מזכרות"],
      beauty: ["beauty products", "מוצרי טיפוח"], home: ["stuff for the home", "כלי בית"], tool: ["tools", "כלים"],
      produce: ["fruit and vegetables", "פירות וירקות"], spice: ["spices", "תבלינים"], sweet: ["sweets", "ממתקים"], food: ["food", "אוכל"],
      drink: ["drinks", "משקאות"], flower: ["flowers", "פרחים"],
    },
  },
};

// The album's pages (in this order) and the icons of the zones (where a find comes from).
const MK_ALBUM_PAGES = [
  { cats: ["stone"], icon: "🪨", english: "Stones", hebrew: "אֲבָנִים" },
  { cats: ["crystal"], icon: "💎", english: "Crystals", hebrew: "גְּבִישִׁים" },
  { cats: ["fossil"], icon: "🐚", english: "Fossils", hebrew: "מְאֻבָּנִים" },
  { cats: ["shell"], icon: "🐚", english: "Shells", hebrew: "צְדָפִים" },
  { cats: ["beach", "nature"], icon: "🪶", english: "Beach and nature", hebrew: "חוֹף וְטֶבַע" },
  { cats: ["coin", "antique"], icon: "🪙", english: "Coins and old things", hebrew: "מַטְבְּעוֹת וְעַתִּיקוֹת" },
  { cats: null, icon: "✨", english: "More treasures", hebrew: "עוֹד אוֹצָרוֹת" },
];
const MK_ZONE_ICONS = { market: "🏪", streets: "🏘️", town: "🏛️", hills: "🌲", nature: "🏜️", beach: "🏖️" };

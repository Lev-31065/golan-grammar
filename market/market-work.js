// market-work.js — MARKET TRADERS: WORKING IN A RESTAURANT (2026-12-24i, step 1 of the jobs plan). Written by Claude.
// Daniel 2026-12-24: "players should be able to work in the resturant, and this should be a big thing with different
// jobs. Plan it and code it well."
//
// The plan (NEXT_SESSION.md "Restaurant jobs plan"): step 1 = this file: a 💼 Work tab in every restaurant, a job
// interview in the language you learn, 3 jobs that are each a little game in that language, a career ladder with ⭐
// levels and raises, pay at the end of a shift, a free staff meal on the first shift of the day. Later steps: 💵 cashier
// + 🛵 delivery (step 2), working seen on the map and by other players + 🎩 shift manager (step 3), renting and running
// your own restaurant (step 4). 26a: 🛵 delivery = market-deliver.js; 💵 cashier + 🎩 shift manager = market-cash.js.
//
// • 🧽 Dishwasher (anyone, even in dirty clothes): the chef calls "I need two plates and a spoon, quick!"; you tap the
//   dirty dishes in the sink to wash them (tap twice = two), then hand them over. Words: kitchen things + counting.
// • 🍽️ Waiter (2 dishwasher shifts, and you must look neat): pick the right greeting of 3, the customer orders out loud,
//   tap what they ordered on the menu, send it, serve it, get a tip. Words: the menu + sentences.
// • 👨‍🍳 Cook (3 waiter shifts): the waiter calls an order, the recipe hangs on the wall in the language you learn, tap
//   the right ingredients into the pan (from ⭐2 the cards are pictures only), ring the bell. Words: ingredients.
// • Shifts: MK_WORK.rounds rounds; pay = the job's wage × the level's raise (+ tips, + a bonus with no mistakes); work
//   makes you hungry (MK_WORK.hunger); "🛑 Stop working" (or leaving) pays for what you did.
// • Save: s.work = { xp: { job: shifts done }, hired: { "country:place": time }, today: { day, shifts, meal }, earned,
//   shifts }. Scene: mk.scene.kind = "work" (drawn by mkDrawWorkScene through the mkDrawScene2 chain).

const MK_WORK = {
  rounds: { deliver: 3, dish: 5, wait: 4, cook: 4, cash: 4, boss: 5 }, // rounds in a shift
  levels: [0, 3, 6, 10, 15],             // shifts done in a job → ⭐ 1 … 5
  raise: 0.12,                           // + 12% pay for every ⭐ after the first
  perfect: 0.2,                          // + 20% for a shift with no mistakes
  tip: 6,                                // a waiter's tip per customer (shekels; half after a mistake)
  hunger: 8,                             // 🍎 a shift costs
  kitchen: 2.2,                          // seconds the kitchen takes (waiter) / the pan sizzles (cook)
};

// The jobs. name = [masculine, feminine] in each language; need = shifts in other jobs first; neat = must look neat.
const MK_JOBS = [
  { id: "deliver", icon: "🛵", wage: 45, name: { he: ["שָׁלִיחַ", "שְׁלִיחָה"], es: ["repartidor", "repartidora"], en: ["delivery rider", "delivery rider"], de: ["Lieferfahrer", "Lieferfahrerin"] } },
  { id: "dish", icon: "🧽", wage: 30, name: { he: ["שׁוֹטֵף כֵּלִים", "שׁוֹטֶפֶת כֵּלִים"], es: ["lavaplatos", "lavaplatos"], en: ["dishwasher", "dishwasher"], de: ["Tellerwäscher", "Tellerwäscherin"] } },
  { id: "wait", icon: "🍽️", wage: 36, need: { dish: 2 }, neat: true, name: { he: ["מֶלְצַר", "מֶלְצָרִית"], es: ["mesero", "mesera"], en: ["waiter", "waitress"], de: ["Kellner", "Kellnerin"] } },
  { id: "cook", icon: "👨‍🍳", wage: 55, need: { wait: 3 }, name: { he: ["טַבָּח", "טַבָּחִית"], es: ["cocinero", "cocinera"], en: ["cook", "cook"], de: ["Koch", "Köchin"] } },
  { id: "cash", icon: "💵", wage: 48, need: { deliver: 2 }, name: { he: ["קוּפַּאי", "קוּפָּאִית"], es: ["cajero", "cajera"], en: ["cashier", "cashier"], de: ["Kassierer", "Kassiererin"] } },
  { id: "boss", icon: "🎩", wage: 85, need: { cook: 3, cash: 2 }, neat: true, name: { he: ["אַחְרַאי מִשְׁמֶרֶת", "אַחְרָאִית מִשְׁמֶרֶת"], es: ["encargado", "encargada"], en: ["shift manager", "shift manager"], de: ["Schichtleiter", "Schichtleiterin"] } },
];
function mkJob(id) { return MK_JOBS.find((j) => j.id === id) || null; }
function mkJobName(job, lang, fem) { const n = job.name[lang] || job.name.en; return n[fem ? 1 : 0]; }
// For narrow cards: where a long name may break (a soft hyphen: only shows when it breaks there).
function mkJobCardName(job, lang, fem) { return mkJobName(job, lang, fem).replace(/^(Schicht|Teller|Liefer|Kell|Kassie|Reparti|reparti|dish)(?=leiter|wäscher|fahrer|ner|rer|dor|washer)/i, "$1\u00ad"); }

// ---------- The words ----------

// Kitchen things (the dishwasher). [singular, plural, gender]; German singular = the word after "einen / eine / ein".
const MK_WARE = [
  { id: "plate", he: ["צַלַּחַת", "צַלָּחוֹת", "f"], es: ["plato", "platos", "m"], en: ["plate", "plates"], de: ["Teller", "Teller", "m"] },
  { id: "bowl", he: ["קְעָרָה", "קְעָרוֹת", "f"], es: ["tazón", "tazones", "m"], en: ["bowl", "bowls"], de: ["Schüssel", "Schüsseln", "f"] },
  { id: "glass", he: ["כּוֹס", "כּוֹסוֹת", "f"], es: ["vaso", "vasos", "m"], en: ["glass", "glasses"], de: ["Glas", "Gläser", "n"] },
  { id: "mug", he: ["סֵפֶל", "סְפָלִים", "m"], es: ["taza", "tazas", "f"], en: ["mug", "mugs"], de: ["Tasse", "Tassen", "f"] },
  { id: "fork", he: ["מַזְלֵג", "מַזְלְגוֹת", "m"], es: ["tenedor", "tenedores", "m"], en: ["fork", "forks"], de: ["Gabel", "Gabeln", "f"] },
  { id: "spoon", he: ["כַּף", "כַּפּוֹת", "f"], es: ["cuchara", "cucharas", "f"], en: ["spoon", "spoons"], de: ["Löffel", "Löffel", "m"] },
  { id: "knife", he: ["סַכִּין", "סַכִּינִים", "f"], es: ["cuchillo", "cuchillos", "m"], en: ["knife", "knives"], de: ["Messer", "Messer", "n"] },
  { id: "pot", he: ["סִיר", "סִירִים", "m"], es: ["olla", "ollas", "f"], en: ["pot", "pots"], de: ["Topf", "Töpfe", "m"] },
  { id: "pan", he: ["מַחֲבַת", "מַחֲבַתּוֹת", "f"], es: ["sartén", "sartenes", "f"], en: ["pan", "pans"], de: ["Pfanne", "Pfannen", "f"] },
];
// "two plates" in a language (n = 1 … 4).
function mkWareCount(w, lang, n) {
  const [one, many, g] = w[lang] || w.en;
  if (lang === "he") {
    const f = g === "f";
    if (n === 1) return `${one} ${f ? "אַחַת" : "אֶחָד"}`;
    return `${[null, null, f ? "שְׁתֵּי" : "שְׁנֵי", f ? "שָׁלוֹשׁ" : "שְׁלוֹשָׁה", f ? "אַרְבַּע" : "אַרְבָּעָה"][n]} ${many}`;
  }
  if (lang === "es") return n === 1 ? `${g === "f" ? "una" : "un"} ${one}` : `${["", "", "dos", "tres", "cuatro"][n]} ${many}`;
  if (lang === "de") return n === 1 ? `${{ m: "einen", f: "eine", n: "ein" }[g]} ${one}` : `${["", "", "zwei", "drei", "vier"][n]} ${many}`;
  return n === 1 ? `a ${one}` : `${["", "", "two", "three", "four"][n]} ${many}`;
}
// "a, b and c" in a language.
function mkWorkList(lang, parts) {
  if (parts.length < 2) return parts[0] || "";
  const last = parts[parts.length - 1], head = parts.slice(0, -1).join(", ");
  if (lang === "he") return `${head} ${mkHeAnd(last)}`;
  return `${head} ${{ es: "y", de: "und" }[lang] || "and"} ${last}`;
}

// Ingredients (the cook). g = a group of things that look alike: never two of one group on the board (or the pictures
// would be a guess). art = how the item pictures draw it (market-art-a.js).
const MK_INGR = {
  chickpeas: { g: "beans", art: { art: "pile", container: "bowl", grain: "beans", c: ["#dcb877", "#c49a52"] }, he: "גַּרְגְּרֵי חוּמוּס", en: "chickpeas", es: "garbanzos", de: "Kichererbsen" },
  lentils: { g: "beans", art: { art: "pile", container: "bowl", grain: "beans", c: ["#b3562b", "#8a3f1d"] }, he: "עֲדָשִׁים", en: "lentils", es: "lentejas", de: "Linsen" },
  tahini: { g: "jar", art: { art: "jar", shape: "jar", c: ["#cfa66b"] }, he: "טְחִינָה", en: "tahini", es: "tahini", de: "Tahini" },
  lemon: { g: "lemon", art: { art: "produce", shape: "citrus", c: ["#f5d327"] }, he: "לִימוֹן", en: "lemon", es: "limón", de: "Zitrone" },
  garlic: { g: "garlic", art: { art: "produce", shape: "garlic" }, he: "שׁוּם", en: "garlic", es: "ajo", de: "Knoblauch" },
  oil: { g: "bottle", art: { art: "jar", shape: "oil" }, he: "שֶׁמֶן זַיִת", en: "olive oil", es: "aceite de oliva", de: "Olivenöl" },
  parsley: { g: "herbs", art: { art: "produce", shape: "herbs" }, he: "פֶּטְרוֹזִילְיָה", en: "parsley", es: "perejil", de: "Petersilie" },
  mint: { g: "herbs", art: { art: "produce", shape: "herbs", c: ["#58b368"] }, he: "נַעְנַע", en: "mint", es: "hierbabuena", de: "Minze" },
  cilantro: { g: "herbs", art: { art: "produce", shape: "herbs", c: ["#3f8f3a"] }, he: "כּוּסְבָּרָה", en: "cilantro", es: "cilantro", de: "Koriander" },
  onion: { g: "onion", art: { art: "produce", shape: "onion" }, he: "בָּצָל", en: "onion", es: "cebolla", de: "Zwiebeln" },
  meat: { g: "meat", art: { art: "meat", shape: "steak" }, he: "בָּשָׂר", en: "meat", es: "carne", de: "Fleisch" },
  salt: { g: "powder", art: { art: "pile", container: "jar", grain: "powder", c: ["#f6f6f6", "#dcdcdc"] }, he: "מֶלַח", en: "salt", es: "sal", de: "Salz" },
  sugar: { g: "powder", art: { art: "pile", container: "bowl", grain: "powder", c: ["#fbf8f0", "#e8e0cc"] }, he: "סוּכָּר", en: "sugar", es: "azúcar", de: "Zucker" },
  flour: { g: "powder", art: { art: "pile", container: "sack", grain: "powder", c: ["#f3ece0", "#e0d4bb"] }, he: "קֶמַח", en: "flour", es: "harina", de: "Mehl" },
  tomato: { g: "tomato", art: { art: "produce", shape: "tomato", n: 3 }, he: "עַגְבָנִיּוֹת", en: "tomatoes", es: "jitomates", de: "Tomaten" },
  cucumber: { g: "cucumber", art: { art: "produce", shape: "long", c: ["#3f8a3a"] }, he: "מְלָפְפוֹן", en: "cucumber", es: "pepino", de: "Gurke" },
  water: { g: "water", art: { art: "drink", shape: "glass", c: ["#cfeaf7"] }, he: "מַיִם", en: "water", es: "agua", de: "Wasser" },
  soda: { g: "water", art: { art: "drink", shape: "bottle", c: ["#bfe6f2"] }, he: "מֵי סוֹדָה", en: "sparkling water", es: "agua mineral", de: "Mineralwasser" },
  eggs: { g: "eggs", art: { art: "dairy", shape: "eggs" }, he: "בֵּיצִים", en: "eggs", es: "huevos", de: "Eier" },
  pepper: { g: "pepper", art: { art: "produce", shape: "pepper" }, he: "פִּלְפֵּל", en: "pepper", es: "pimiento", de: "Paprika" },
  chili: { g: "pepper", art: { art: "produce", shape: "chili" }, he: "פִּלְפֵּל חָרִיף", en: "chili", es: "chile", de: "Chili" },
  rice: { g: "powder", art: { art: "pile", container: "sack", grain: "rice" }, he: "אוֹרֶז", en: "rice", es: "arroz", de: "Reis" },
  chicken: { g: "bird", art: { art: "meat", shape: "chicken" }, he: "עוֹף", en: "chicken", es: "pollo", de: "Hähnchen" },
  turkey: { g: "bird", art: { art: "meat", shape: "chicken", c: ["#c98b4f"] }, he: "הוֹדוּ", en: "turkey", es: "pavo", de: "Truthahn" },
  carrot: { g: "carrot", art: { art: "produce", shape: "carrot" }, he: "גֶּזֶר", en: "carrots", es: "zanahoria", de: "Karotten" },
  celery: { g: "leafy", art: { art: "produce", shape: "leafy", c: ["#9ccc65"] }, he: "סֶלֶרִי", en: "celery", es: "apio", de: "Sellerie" },
  lettuce: { g: "leafy", art: { art: "produce", shape: "leafy" }, he: "חַסָּה", en: "lettuce", es: "lechuga", de: "Kopfsalat" },
  milk: { g: "milk", art: { art: "dairy", shape: "bottle" }, he: "חָלָב", en: "milk", es: "leche", de: "Milch" },
  rosewater: { g: "bottle", art: { art: "jar", shape: "bottle", c: ["#f4a7bb"] }, he: "מֵי וְרָדִים", en: "rose water", es: "agua de rosas", de: "Rosenwasser" },
  coffee: { g: "coffee", art: { art: "pile", container: "bag", grain: "coffee" }, he: "קָפֶה", en: "coffee", es: "café", de: "Kaffee" },
  corn: { g: "corn", art: { art: "produce", shape: "corn" }, he: "תִּירָס", en: "corn", es: "maíz", de: "Mais" },
  tortilla: { g: "bread", art: { art: "bread", shape: "tortilla" }, he: "טוֹרְטִיּוֹת", en: "tortillas", es: "tortillas", de: "Tortillas" },
  bread: { g: "bread", art: { art: "bread", shape: "loaf" }, he: "לֶחֶם", en: "bread", es: "pan", de: "Brot" },
  pineapple: { g: "pineapple", art: { art: "produce", shape: "pineapple" }, he: "אָנָנָס", en: "pineapple", es: "piña", de: "Ananas" },
  hibiscus: { g: "flower", art: { art: "plant", shape: "dried", c: ["#b0173a"] }, he: "פִּרְחֵי הִיבִּיסְקוּס", en: "hibiscus flowers", es: "flor de jamaica", de: "Hibiskusblüten" },
  cheese: { g: "cheese", art: { art: "dairy", shape: "wedge" }, he: "גְּבִינָה", en: "cheese", es: "queso", de: "Käse" },
  butter: { g: "butter", art: { art: "dairy", shape: "block", c: ["#f7e08a"] }, he: "חֶמְאָה", en: "butter", es: "mantequilla", de: "Butter" },
  potato: { g: "potato", art: { art: "produce", shape: "potato", n: 3 }, he: "תַּפּוּחֵי אֲדָמָה", en: "potatoes", es: "papas", de: "Kartoffeln" },
  sausage: { g: "sausage", art: { art: "meat", shape: "sausage" }, he: "נַקְנִיקִיּוֹת", en: "sausages", es: "salchichas", de: "Würstchen" },
  applejuice: { g: "juice", art: { art: "drink", shape: "juice", c: ["#e8a33a"] }, he: "מִיץ תַּפּוּחִים", en: "apple juice", es: "jugo de manzana", de: "Apfelsaft" },
  syrup: { g: "bottle", art: { art: "jar", shape: "honey", c: ["#b8691e"] }, he: "סִירוֹפּ מֵייפְּל", en: "maple syrup", es: "miel de maple", de: "Ahornsirup" },
  // (2026-12-26c, for the new restaurants)
  pita: { g: "bread", art: { art: "bread", shape: "pita" }, he: "פִּיתוֹת", en: "pita bread", es: "pan pita", de: "Fladenbrot" },
  eggplant: { g: "eggplant", art: { art: "produce", shape: "eggplant" }, he: "חָצִיל", en: "eggplant", es: "berenjena", de: "Aubergine" },
  avocado: { g: "avocado", art: { art: "produce", shape: "avocado" }, he: "אָבוֹקָדוֹ", en: "avocado", es: "aguacate", de: "Avocado" },
  apple: { g: "apple", art: { art: "produce", shape: "apple" }, he: "תַּפּוּחִים", en: "apples", es: "manzanas", de: "Äpfel" },
  strawberry: { g: "strawberry", emoji: "🍓", he: "תּוּתִים", en: "strawberries", es: "fresas", de: "Erdbeeren" },
  fish: { g: "fish", emoji: "🐟", he: "דָּג", en: "fish", es: "pescado", de: "Fisch" },
};
// What goes into each dish (the dish ids of MK_FOOD_PLACES, market-food.js), per country.
const MK_FOOD_RECIPES = {
  il: { hummus: ["chickpeas", "tahini", "lemon", "garlic"], falafel: ["chickpeas", "parsley", "onion", "garlic"], skewers: ["meat", "onion", "salt"], salad: ["tomato", "cucumber", "onion", "lemon"], lemonana: ["lemon", "mint", "sugar", "water"],
    shakshuka: ["eggs", "tomato", "pepper", "onion"], mujadara: ["rice", "lentils", "onion"], soup: ["chicken", "carrot", "celery", "onion"], malabi: ["milk", "sugar", "rosewater"], coffee: ["coffee", "milk"],
    sabich: ["pita", "eggplant", "eggs", "tahini"], shawarma: ["pita", "turkey", "onion", "tahini"], chips: ["potato", "oil", "salt"], minttea: ["mint", "sugar", "water"],
    slice: ["flour", "tomato", "cheese", "oil"], pasta: ["flour", "eggs", "tomato", "garlic"], omelette: ["eggs", "milk", "butter"], icecream: ["milk", "sugar", "eggs"], juice: ["apple", "water"] },
  mx: { tacos: ["tortilla", "meat", "pineapple", "cilantro"], pozole: ["corn", "meat", "chili", "onion"], arroz: ["rice", "chicken", "tomato", "garlic"], agua: ["hibiscus", "sugar", "water"],
    quesadilla: ["tortilla", "cheese", "chili"], guacamole: ["avocado", "onion", "cilantro", "lemon"], torta: ["bread", "meat", "avocado", "tomato"], horchata: ["rice", "milk", "water"],
    tacosfish: ["tortilla", "fish", "lettuce", "lemon"], ceviche: ["fish", "lemon", "onion", "cilantro"], caldo: ["fish", "tomato", "carrot", "onion"], limonada: ["lemon", "sugar", "soda"] },
  us: { sandwich: ["bread", "turkey", "lettuce", "cheese"], soup: ["tomato", "onion", "garlic", "butter"], pizza: ["flour", "tomato", "cheese", "oil"], pancakes: ["flour", "eggs", "milk", "syrup"], coffee: ["coffee", "milk"],
    cheeseburger: ["bread", "meat", "cheese", "lettuce"], fries: ["potato", "oil", "salt"], hotdog: ["bread", "sausage", "onion"], milkshake: ["strawberry", "milk", "sugar"],
    noodlesoup: ["flour", "eggs", "chicken", "carrot"], friedrice: ["rice", "eggs", "carrot", "onion"], sushi: ["rice", "fish", "cucumber"], lemonade: ["lemon", "sugar", "water"] },
  de: { soup: ["potato", "carrot", "onion", "sausage"], schnitzel: ["meat", "eggs", "flour", "lemon"], spaetzle: ["flour", "eggs", "cheese", "onion"], salat: ["lettuce", "tomato", "cucumber", "oil"], schorle: ["applejuice", "soda"],
    doener: ["bread", "meat", "lettuce", "onion"], currywurst: ["sausage", "tomato", "onion"], pommes: ["potato", "oil", "salt"], limonade: ["lemon", "sugar", "soda"],
    apfelkuchen: ["apple", "flour", "butter", "eggs"], omelett: ["eggs", "milk", "butter"], kaesebrot: ["bread", "butter", "cheese"], kaffee: ["coffee", "milk"] },
};
// As things with a picture (mkItemPic draws them): a kitchen thing (dirty or clean) and an ingredient.
function mkWareItem(w, dirty) {
  const L = mkLang(), G = mkGlossLang() || L;
  return { id: `ware-${w.id}${dirty ? "-d" : ""}`, ware: w.id, art: { art: "ware", shape: w.id, dirty: Boolean(dirty) }, t: (w[L] || w.en)[0], n: (w[G] || w.en)[0] };
}
function mkIngrItem(id) {
  const g = MK_INGR[id], L = mkLang(), G = mkGlossLang() || L;
  return { id: `ingr-${id}`, ingr: id, art: g.art, emoji: g.emoji, t: g[L] || g.en, n: g[G] || g.en };
}

// ---------- What people say ----------
// [the learned language, its translation, the learned language for / by a girl] (like MK_FOOD_SAY).
const MK_WORK_SAY = {
  jobLocked: { he: ["קוֹדֶם אַתָּה צָרִיךְ לַעֲבֹד {count} מִשְׁמָרוֹת בְּתוֹר {job}.", "First you need to work {count} shifts as a {job}.", "קוֹדֶם אַתְּ צְרִיכָה לַעֲבֹד {count} מִשְׁמָרוֹת בְּתוֹר {job}."], es: ["Primero tienes que trabajar {count} turnos de {job}.", "First you need to work {count} shifts as a {job}."], en: ["First you need to work {count} shifts as a {job}.", "קודם צריך לעבוד {count} משמרות בתור {job}."], de: ["Zuerst musst du {count} Schichten als {job} arbeiten.", "קודם צריך לעבוד {count} משמרות בתור {job}."] },
  jobsHello: { he: ["מְחַפֵּשׂ עֲבוֹדָה? תָּמִיד צָרִיךְ כָּאן עוֹד יָדַיִם!", "Looking for work? We can always use another pair of hands!", "מְחַפֶּשֶׂת עֲבוֹדָה? תָּמִיד צָרִיךְ כָּאן עוֹד יָדַיִם!"], es: ["¿Buscas trabajo? ¡Aquí siempre hace falta ayuda!", "Looking for work? We always need help here!"], en: ["Looking for work? We can always use another pair of hands!", "מחפשים עבודה? תמיד צריך כאן עוד ידיים!"], de: ["Suchst du Arbeit? Wir können immer Hilfe gebrauchen!", "מחפשים עבודה? תמיד צריך כאן עוד ידיים!"] },
  welcomeBack: { he: ["אַהֲלָן! טוֹב לִרְאוֹת אוֹתְךָ. מוּכָן לְמִשְׁמֶרֶת?", "Hi! Good to see you. Ready for a shift?", "אַהֲלָן! טוֹב לִרְאוֹת אוֹתָךְ. מוּכָנָה לְמִשְׁמֶרֶת?"], es: ["¡Hola! Qué gusto verte. ¿Listo para un turno?", "Hi! Good to see you. Ready for a shift?", "¡Hola! Qué gusto verte. ¿Lista para un turno?"], en: ["Hi! Good to see you. Ready for a shift?", "היי! טוב לראות אותך. מוכנים למשמרת?"], de: ["Hallo! Schön, dich zu sehen. Bereit für eine Schicht?", "היי! טוב לראות אותך. מוכנים למשמרת?"] },
  askName: { he: ["נָעִים מְאוֹד! אֵיךְ קוֹרְאִים לְךָ?", "Nice to meet you! What's your name?", "נָעִים מְאוֹד! אֵיךְ קוֹרְאִים לָךְ?"], es: ["¡Mucho gusto! ¿Cómo te llamas?", "Nice to meet you! What's your name?"], en: ["Nice to meet you! What's your name?", "נעים מאוד! איך קוראים לך?"], de: ["Freut mich! Wie heißt du?", "נעים מאוד! איך קוראים לך?"] },
  myName: { he: ["קוֹרְאִים לִי {name}.", "My name is {name}."], es: ["Me llamo {name}.", "My name is {name}."], en: ["My name is {name}.", "קוראים לי {name}."], de: ["Ich heiße {name}.", "קוראים לי {name}."] },
  q_today: { he: ["אַתָּה יָכוֹל לְהַתְחִיל הַיּוֹם?", "Can you start today?", "אַתְּ יְכוֹלָה לְהַתְחִיל הַיּוֹם?"], es: ["¿Puedes empezar hoy?", "Can you start today?"], en: ["Can you start today?", "אפשר להתחיל היום?"], de: ["Kannst du heute anfangen?", "אפשר להתחיל היום?"] },
  a_today: { he: ["כֵּן, אֲפִלּוּ עַכְשָׁו!", "Yes, even right now!"], es: ["¡Sí, ahora mismo!", "Yes, right now!"], en: ["Yes, right now!", "כן, אפילו עכשיו!"], de: ["Ja, sofort!", "כן, מיד!"] },
  q_people: { he: ["אַתָּה אוֹהֵב לַעֲבוֹד עִם אֲנָשִׁים?", "Do you like working with people?", "אַתְּ אוֹהֶבֶת לַעֲבוֹד עִם אֲנָשִׁים?"], es: ["¿Te gusta trabajar con gente?", "Do you like working with people?"], en: ["Do you like working with people?", "אוהבים לעבוד עם אנשים?"], de: ["Arbeitest du gern mit Menschen?", "אוהבים לעבוד עם אנשים?"] },
  a_people: { he: ["כֵּן, מְאוֹד!", "Yes, very much!"], es: ["¡Sí, mucho!", "Yes, a lot!"], en: ["Yes, very much!", "כן, מאוד!"], de: ["Ja, sehr gern!", "כן, מאוד!"] },
  q_hard: { he: ["אַתָּה עוֹבֵד קָשֶׁה?", "Are you a hard worker?", "אַתְּ עוֹבֶדֶת קָשֶׁה?"], es: ["¿Eres trabajador?", "Are you a hard worker?", "¿Eres trabajadora?"], en: ["Are you a hard worker?", "עובדים קשה?"], de: ["Bist du fleißig?", "עובדים קשה?"] },
  a_hard: { he: ["כֵּן, אֲנִי עוֹבֵד מְאוֹד קָשֶׁה!", "Yes, I work very hard!", "כֵּן, אֲנִי עוֹבֶדֶת מְאוֹד קָשֶׁה!"], es: ["¡Sí, trabajo muy duro!", "Yes, I work very hard!"], en: ["Yes, I work very hard!", "כן, אני עובד מאוד קשה!"], de: ["Ja, ich bin sehr fleißig!", "כן, אני מאוד חרוץ!"] },
  // wrong answers (said by me): for the interview and the waiter's greeting
  w_bus: { he: ["אֵיפֹה הַתַּחֲנָה שֶׁל הָאוֹטוֹבּוּס?", "Where is the bus stop?"], es: ["¿Dónde está la parada del autobús?", "Where is the bus stop?"], en: ["Where is the bus stop?", "איפה תחנת האוטובוס?"], de: ["Wo ist die Bushaltestelle?", "איפה תחנת האוטובוס?"] },
  w_hot: { he: ["הַיּוֹם חַם מְאוֹד.", "It's very hot today."], es: ["Hoy hace mucho calor.", "It's very hot today."], en: ["It's very hot today.", "היום חם מאוד."], de: ["Heute ist es sehr heiß.", "היום חם מאוד."] },
  w_cost: { he: ["כַּמָּה זֶה עוֹלֶה?", "How much does it cost?"], es: ["¿Cuánto cuesta?", "How much does it cost?"], en: ["How much does it cost?", "כמה זה עולה?"], de: ["Was kostet das?", "כמה זה עולה?"] },
  w_cat: { he: ["יֵשׁ לִי חָתוּל לָבָן.", "I have a white cat."], es: ["Tengo un gato blanco.", "I have a white cat."], en: ["I have a white cat.", "יש לי חתול לבן."], de: ["Ich habe eine weiße Katze.", "יש לי חתולה לבנה."] },
  w_bye: { he: ["לְהִתְרָאוֹת, נִתְרָאֶה מָחָר!", "Bye, see you tomorrow!"], es: ["¡Adiós, nos vemos mañana!", "Bye, see you tomorrow!"], en: ["Bye, see you tomorrow!", "ביי, נתראה מחר!"], de: ["Tschüss, bis morgen!", "ביי, נתראה מחר!"] },
  confused: { he: ["הַמְמ… לֹא הֵבַנְתִּי. עוֹד פַּעַם?", "Hmm… I didn't understand. Once more?"], es: ["Mmm… no entendí. ¿Otra vez?", "Hmm… I didn't understand. Once more?"], en: ["Hmm… I didn't get that. Once more?", "הממ… לא הבנתי. עוד פעם?"], de: ["Hm… das habe ich nicht verstanden. Noch mal?", "הממ… לא הבנתי. עוד פעם?"] },
  hired: { he: ["מְצוּיָּן! הִתְקַבַּלְתָּ לָעֲבוֹדָה. הִנֵּה הַסִּנָּר שֶׁלְּךָ!", "Excellent! You're hired. Here's your apron!", "מְצוּיָּן! הִתְקַבַּלְתְּ לָעֲבוֹדָה. הִנֵּה הַסִּנָּר שֶׁלָּךְ!"], es: ["¡Excelente! Estás contratado. ¡Aquí tienes tu delantal!", "Excellent! You're hired. Here's your apron!", "¡Excelente! Estás contratada. ¡Aquí tienes tu delantal!"], en: ["Excellent! You're hired. Here's your apron!", "מצוין! התקבלת לעבודה. הנה הסינר שלך!"], de: ["Super! Du bist eingestellt. Hier ist deine Schürze!", "מצוין! התקבלת לעבודה. הנה הסינר שלך!"] },
  tooHungry: { he: ["אַתָּה נִרְאֶה רָעֵב! קוֹדֶם תֹּאכַל מַשֶּׁהוּ, אַחַר כָּךְ תַּעֲבוֹד.", "You look hungry! Eat something first, then work.", "אַתְּ נִרְאֵית רְעֵבָה! קוֹדֶם תֹּאכְלִי מַשֶּׁהוּ, אַחַר כָּךְ תַּעַבְדִי."], es: ["¡Te ves con hambre! Primero come algo y luego trabajas.", "You look hungry! Eat something first, then work."], en: ["You look hungry! Eat something first, then work.", "אתם נראים רעבים! קודם אוכלים משהו, אחר כך עובדים."], de: ["Du siehst hungrig aus! Iss erst etwas, dann arbeitest du.", "אתם נראים רעבים! קודם אוכלים משהו, אחר כך עובדים."] },
  notNeat: { he: ["מוּל הַלָּקוֹחוֹת צָרִיךְ לְהֵרָאוֹת מְסוּדָּר: תִּסְפּוֹרֶת וּבְגָדִים נְקִיִּים.", "With customers you need to look neat: a haircut and clean clothes."], es: ["Con los clientes hay que verse arreglado: un corte de pelo y ropa limpia.", "With customers you need to look neat: a haircut and clean clothes."], en: ["With customers you need to look neat: a haircut and clean clothes.", "מול הלקוחות צריך להיראות מסודר: תספורת ובגדים נקיים."], de: ["Bei den Gästen musst du ordentlich aussehen: Haare geschnitten und saubere Kleidung.", "מול הלקוחות צריך להיראות מסודר: תספורת ובגדים נקיים."] },
  shiftStart: { he: ["יַאלְלָה, לַעֲבוֹדָה!", "Let's get to work!"], es: ["¡A trabajar!", "Let's get to work!"], en: ["Let's get to work!", "יאללה, לעבודה!"], de: ["An die Arbeit!", "יאללה, לעבודה!"] },
  // 🧽 dishwasher
  dishNeed: { he: ["צָרִיךְ {items}, מַהֵר!", "I need {items}, quick!"], es: ["¡Necesito {items}, rápido!", "I need {items}, quick!"], en: ["I need {items}, quick!", "צריך {items}, מהר!"], de: ["Ich brauche {items}, schnell!", "צריך {items}, מהר!"] },
  dishHere: { he: ["הִנֵּה, נְקִיִּים וּמַבְרִיקִים!", "Here you go, clean and shiny!"], es: ["¡Aquí tienes, limpios y brillantes!", "Here you go, clean and shiny!"], en: ["Here you go, clean and shiny!", "הנה, נקיים ומבריקים!"], de: ["Bitte schön, sauber und glänzend!", "הנה, נקיים ומבריקים!"] },
  dishThanks: { he: ["תּוֹדָה, אַלּוּף!", "Thanks, champ!", "תּוֹדָה, אַלּוּפָה!"], es: ["¡Gracias, campeón!", "Thanks, champ!", "¡Gracias, campeona!"], en: ["Thanks, champ!", "תודה, אלוף!"], de: ["Danke, super!", "תודה, אלוף!"] },
  dishWrong: { he: ["לֹא, לֹא! בִּקַּשְׁתִּי {items}.", "No, no! I asked for {items}."], es: ["¡No, no! Te pedí {items}.", "No, no! I asked for {items}."], en: ["No, no! I asked for {items}.", "לא, לא! ביקשתי {items}."], de: ["Nein, nein! Ich wollte {items}.", "לא, לא! ביקשתי {items}."] },
  // 🍽️ waiter (custOrder / custWrong: fem = the customer is a woman)
  custHi: { he: ["שָׁלוֹם!", "Hello!"], es: ["¡Buenas!", "Hello!"], en: ["Hi there!", "שלום!"], de: ["Guten Tag!", "שלום!"] },
  waitGreet: { he: ["שָׁלוֹם! מָה תִּרְצֶה לְהַזְמִין?", "Hello! What would you like to order?", "שָׁלוֹם! מָה תִּרְצִי לְהַזְמִין?"], es: ["¡Buenas! ¿Qué le sirvo?", "Hello! What can I get you?"], en: ["Hi! What would you like to order?", "שלום! מה להביא לך?"], de: ["Hallo! Was darf es sein?", "שלום! מה להביא לך?"] },
  custHuh: { he: ["סְלִיחָה? מָה?", "Excuse me? What?"], es: ["¿Perdón? ¿Cómo?", "Sorry? What?"], en: ["Sorry? What was that?", "סליחה? מה?"], de: ["Wie bitte?", "סליחה? מה?"] },
  custOrder: { he: ["אֲנִי רוֹצֶה {items}, בְּבַקָּשָׁה.", "I'd like {items}, please.", "אֲנִי רוֹצָה {items}, בְּבַקָּשָׁה."], es: ["Quiero {items}, por favor.", "I'd like {items}, please."], en: ["I'd like {items}, please.", "אני רוצה {items}, בבקשה."], de: ["Ich hätte gern {items}, bitte.", "אני רוצה {items}, בבקשה."] },
  custWrong: { he: ["לֹא, הִזְמַנְתִּי {items}.", "No, I ordered {items}."], es: ["No, pedí {items}.", "No, I ordered {items}."], en: ["No, I ordered {items}.", "לא, הזמנתי {items}."], de: ["Nein, ich habe {items} bestellt.", "לא, הזמנתי {items}."] },
  waitServe: { he: ["בְּבַקָּשָׁה, בְּתֵאָבוֹן!", "Here you are, enjoy your meal!"], es: ["¡Aquí tiene, buen provecho!", "Here you are, enjoy your meal!"], en: ["Here you are, enjoy your meal!", "בבקשה, בתיאבון!"], de: ["Bitte schön, guten Appetit!", "בבקשה, בתיאבון!"] },
  custTip: { he: ["תּוֹדָה רַבָּה! זֶה בִּשְׁבִילְךָ: {price}.", "Thank you! This is for you: {price}.", "תּוֹדָה רַבָּה! זֶה בִּשְׁבִילֵךְ: {price}."], es: ["¡Muchas gracias! Esto es para ti: {price}.", "Thank you! This is for you: {price}."], en: ["Thank you so much! This is for you: {price}.", "תודה רבה! זה בשבילך: {price}."], de: ["Vielen Dank! Das ist für dich: {price}.", "תודה רבה! זה בשבילך: {price}."] },
  // 👨‍🍳 cook
  cookOrder: { he: ["הַזְמָנָה חֲדָשָׁה: {dish}!", "New order: {dish}!"], es: ["¡Nueva orden: {dish}!", "New order: {dish}!"], en: ["New order: {dish}!", "הזמנה חדשה: {dish}!"], de: ["Neue Bestellung: {dish}!", "הזמנה חדשה: {dish}!"] },
  cookWrong: { he: ["אוּפְּס! זֶה לֹא נִכְנָס לַמָּנָה הַזֹּאת.", "Oops! That doesn't go in this dish."], es: ["¡Ups! Eso no va en este platillo.", "Oops! That doesn't go in this dish."], en: ["Oops! That doesn't go in this dish.", "אופס! זה לא נכנס למנה הזאת."], de: ["Hoppla! Das gehört nicht in dieses Gericht.", "אופס! זה לא נכנס למנה הזאת."] },
  cookReady: { he: ["הַהַזְמָנָה מוּכָנָה!", "The order is ready!"], es: ["¡La orden está lista!", "The order is ready!"], en: ["Order up!", "ההזמנה מוכנה!"], de: ["Bestellung ist fertig!", "ההזמנה מוכנה!"] },
  cookThanks: { he: ["יוֹפִי, זֶה נִרְאֶה מְעוּלֶּה!", "Great, it looks amazing!"], es: ["¡Qué bien, se ve buenísimo!", "Great, it looks amazing!"], en: ["Great, it looks amazing!", "יופי, זה נראה מעולה!"], de: ["Super, das sieht toll aus!", "יופי, זה נראה מעולה!"] },
  // the end of a shift (askWages / wagesHi: the waiter walks to the owner, market-waiter.js)
  wagesHi: { he: ["אָז אֵיךְ הָיְתָה הַמִּשְׁמֶרֶת?", "So, how was the shift?"], es: ["¿Qué tal estuvo el turno?", "So, how was the shift?"], en: ["So, how was the shift?", "אז איך הייתה המשמרת?"], de: ["Na, wie war die Schicht?", "אז איך הייתה המשמרת?"] },
  askWages: { he: ["סִיַּמְתִּי. אֶפְשָׁר לְקַבֵּל אֶת הַמַּשְׂכּוֹרֶת, בְּבַקָּשָׁה?", "I'm finished. Can I have my wages, please?"], es: ["Ya terminé. ¿Me puede dar mi pago, por favor?", "I'm finished. Can I have my wages, please?"], en: ["I'm finished. Can I have my wages, please?", "סיימתי. אפשר לקבל את המשכורת, בבקשה?"], de: ["Ich bin fertig. Kann ich bitte meinen Lohn bekommen?", "סיימתי. אפשר לקבל את המשכורת, בבקשה?"] },
  payday: { he: ["עָבַדְתָּ מְצוּיָּן! הִנֵּה הַמַּשְׂכּוֹרֶת שֶׁלְּךָ: {price}.", "Great work! Here's your pay: {price}.", "עָבַדְתְּ מְצוּיָּן! הִנֵּה הַמַּשְׂכּוֹרֶת שֶׁלָּךְ: {price}."], es: ["¡Buen trabajo! Aquí está tu pago: {price}.", "Great work! Here's your pay: {price}."], en: ["Great work! Here's your pay: {price}.", "עבודה מצוינת! הנה המשכורת: {price}."], de: ["Gute Arbeit! Hier ist dein Lohn: {price}.", "עבודה מצוינת! הנה המשכורת: {price}."] },
  payShort: { he: ["בְּסֵדֶר, הִנֵּה {price} עַל מָה שֶׁעָבַדְתָּ.", "OK, here's {price} for the work you did.", "בְּסֵדֶר, הִנֵּה {price} עַל מָה שֶׁעָבַדְתְּ."], es: ["Está bien, aquí tienes {price} por lo que trabajaste.", "OK, here's {price} for the work you did."], en: ["OK, here's {price} for the work you did.", "בסדר, הנה {price} על מה שעבדת."], de: ["Okay, hier sind {price} für deine Arbeit.", "בסדר, הנה {price} על מה שעבדת."] },
  seeYou: { he: ["בְּסֵדֶר, נִתְרָאֶה!", "OK, see you!"], es: ["Está bien, ¡nos vemos!", "OK, see you!"], en: ["OK, see you!", "בסדר, נתראה!"], de: ["Okay, bis dann!", "בסדר, נתראה!"] },
  staffMeal: { he: ["וְעַכְשָׁו תֹּאכַל מַשֶּׁהוּ, עַל חֶשְׁבּוֹן הַבַּיִת!", "And now eat something, it's on the house!", "וְעַכְשָׁו תֹּאכְלִי מַשֶּׁהוּ, עַל חֶשְׁבּוֹן הַבַּיִת!"], es: ["¡Y ahora come algo, invita la casa!", "And now eat something, it's on the house!"], en: ["And now have something to eat, it's on the house!", "ועכשיו אוכלים משהו, על חשבון הבית!"], de: ["Und jetzt iss was, das geht aufs Haus!", "ועכשיו אוכלים משהו, על חשבון הבית!"] },
  promote: { he: ["אַתָּה עוֹבֵד מְצוּיָּן. רוֹצֶה לְנַסּוֹת לִהְיוֹת {job}?", "You work great. Want to try being a {job}?", "אַתְּ עוֹבֶדֶת מְצוּיָּן. רוֹצָה לְנַסּוֹת לִהְיוֹת {job}?"], es: ["Trabajas muy bien. ¿Quieres probar como {job}?", "You work great. Want to try being a {job}?"], en: ["You're doing great. Want to try being a {job}?", "אתם עובדים מצוין. רוצים לנסות להיות {job}?"], de: ["Du arbeitest super. Willst du es mal als {job} versuchen?", "אתם עובדים מצוין. רוצים לנסות להיות {job}?"] },
};
// A line: { t, n }. v.items = [{ t, n }] (already in each language), v.dish, v.price, v.name, v.job, v.fem.
function mkWorkLine(key, v = {}) {
  const rows = MK_WORK_SAY[key], L = mkLang();
  let row = rows[L] || rows.en;
  if (rows[L]) row = mkTalkPick("work", key, row, v.items ? key + v.items.map((x) => x.t).join() : undefined); // (more ways to say it: market-talk.js)
  const fem = v.fem !== undefined ? v.fem : typeof myGender !== "undefined" && myGender === "f";
  let t = fem && row[2] ? row[2] : row[0], n = row[1] || "";
  const G = mkGlossLang() || L;
  const put = (k, a, b) => { t = t.split(`{${k}}`).join(a); n = n.split(`{${k}}`).join(b); };
  if (v.items) put("items", mkWorkList(L, v.items.map((x) => x.t)), mkWorkList(G, v.items.map((x) => x.n)));
  if (v.dish) put("dish", v.dish.t, v.dish.n);
  if (v.price !== undefined) put("price", mkWords(v.price, mk.country), mkDigits(v.price));
  if (v.count !== undefined) put("count", String(v.count), String(v.count));
  if (v.name !== undefined) put("name", v.name, v.name);
  if (v.no !== undefined) { put("no", MK_NO_WORDS[L][v.no] || String(v.no), String(v.no)); } // (a house number: market-deliver.js)
  if (v.job) put("job", mkJobName(v.job, L, fem), mkJobName(v.job, G, fem));
  return { t, n };
}

// ---------- My work (saved) ----------

function mkWork() {
  const s = mkSave();
  if (!s.work || typeof s.work !== "object") s.work = {};
  const w = s.work;
  for (const k of ["xp", "hired"]) if (!w[k] || typeof w[k] !== "object") w[k] = {};
  if (!w.today || w.today.day !== mkDay()) w.today = { day: mkDay(), shifts: 0, meal: false };
  if (typeof w.earned !== "number") w.earned = 0;
  if (typeof w.shifts !== "number") w.shifts = 0;
  return w;
}
function mkJobLevel(id) {
  const done = mkWork().xp[id] || 0;
  let lvl = 0;
  for (const need of MK_WORK.levels) if (done >= need) lvl++;
  return lvl;
}
function mkJobNextLevel(id) { const done = mkWork().xp[id] || 0; return MK_WORK.levels.find((n) => n > done) ?? null; }
function mkJobPay(job, lvl = mkJobLevel(job.id)) { return mkLocal(job.wage * (1 + MK_WORK.raise * (Math.max(1, lvl) - 1))); }
// Why I can't do a job yet: { en, he } or null. (Looking neat is checked when the shift starts.)
function mkJobLock(job) {
  for (const [jid, n] of Object.entries(job.need || {})) {
    const have = mkWork().xp[jid] || 0;
    if (have < n) {
      const other = mkJob(jid), fem = typeof myGender !== "undefined" && myGender === "f";
      return { en: `🔒 Work ${n} shifts as a ${mkJobName(other, "en", fem)} first (${have}/${n}).`, he: `🔒 קוֹדֶם עוֹבְדִים ${n} מִשְׁמָרוֹת בְּתוֹר ${mkJobName(other, "he", fem)} (${have}/${n}).` };
    }
  }
  return null;
}
function mkWorkHiredKey(P) { return `${mk.country}:${P.id}`; }

// ---------- 💼 The Work tab in a restaurant ----------

// The restaurant's tabs: 🍽️ Menu and 💼 Work.
function mkFoodTabs(sc) {
  const tabs = document.getElementById("mk-tabs");
  tabs.replaceChildren();
  const add = (mode, en, he) => {
    const b = mkNode("button", "mk-tab" + (mode === (sc.tab || "menu") ? " on" : ""));
    b.type = "button"; b.dataset.mode = mode;
    setBilingual(b, en, he);
    b.addEventListener("click", () => {
      if (mk.scene !== sc || ["cooking", "eating", "interview"].includes(sc.step)) return;
      sc.tab = mode;
      for (const o of tabs.children) o.classList.toggle("on", o === b);
      playSound("tick", 0.5);
      if (mode === "menu") { document.getElementById("mk-goods").classList.remove("mk-tight"); mkSay(mkFoodLine("hello"), "happy"); mkFoodMenu(sc); } else mkWorkBoard(sc);
    });
    tabs.append(b);
  };
  add("menu", "🍽️ Menu", "🍽️ תַּפְרִיט");
  add("work", "💼 Work here", "💼 עוֹבְדִים כָּאן");
}
if (typeof mkOpenFoodPlace === "function") {
  const mkOpenFoodPlaceBeforeWork = mkOpenFoodPlace;
  mkOpenFoodPlace = function (id, opts = {}) {
    mkOpenFoodPlaceBeforeWork(id, opts);
    const sc = mk.scene;
    if (!sc || sc.kind !== "food") return;
    sc.tab = opts.tab || "menu";
    mkFoodTabs(sc);
    if (sc.tab === "work") mkWorkBoard(sc, opts.said);
  };
}

// The jobs board: a card per job (⭐ level, 🔒 locked).
function mkWorkBoard(sc, said) {
  sc.step = "jobs"; sc.pick = null; sc.job = null;
  const P = sc.place, hired = Boolean(mkWork().hired[mkWorkHiredKey(P)]);
  if (!said) mkSay(mkWorkLine(hired ? "welcomeBack" : "jobsHello"), "happy");
  const box = document.getElementById("mk-goods");
  box.replaceChildren();
  box.classList.add("mk-tight");
  const fem = typeof myGender !== "undefined" && myGender === "f", G = mkGlossLang() || mkLang();
  for (const job of MK_JOBS) {
    const card = mkNode("button", "mk-good mk-job-card"); card.type = "button"; card.dataset.id = job.id;
    card.append(mkItemPic({ id: `job-${job.id}`, emoji: job.icon, n: job.name.en[0] }));
    card.append(mkTwo(mkNode("span", "mk-good-name"), { t: mkJobCardName(job, mkLang(), fem), n: mkJobCardName(job, G, fem) }));
    const lock = mkJobLock(job);
    card.append(mkNode("span", "mk-tag", lock ? `🔒${mkJobNeeds(job).reduce((a, x) => a + x.have, 0)}/${mkJobNeeds(job).reduce((a, x) => a + x.n, 0)}` : `⭐${mkJobLevel(job.id)}`));
    if (lock) card.classList.add("mk-off");
    card.addEventListener("click", () => mkWorkPickJob(sc, job));
    box.append(card);
  }
  const w = mkWork();
  mkHintIn(`💼 Pick a job. You get paid at the end of each shift${w.today.meal ? "" : ", and your first shift today comes with a free meal"}.`,
    `💼 בּוֹחֲרִים עֲבוֹדָה. מְקַבְּלִים כֶּסֶף בְּסוֹף כָּל מִשְׁמֶרֶת${w.today.meal ? "" : ", וּבַמִּשְׁמֶרֶת הָרִאשׁוֹנָה הַיּוֹם יֵשׁ גַּם אֲרוּחָה חִינָם"}.`);
  mkFoodBye(sc);
}
// What each job is (the hint when its card is tapped).
function mkJobAbout(job) {
  const pay = mkDigits(mkJobPay(job));
  return ({
    deliver: [`🛵 Ride a scooter and bring food to people's houses. ${pay} a shift + tips. No experience needed!`, `🛵 נוֹסְעִים עַל קַטְנוֹעַ וּמְבִיאִים אֹכֶל לַבָּתִּים. ${pay} לְמִשְׁמֶרֶת + טִיפִּים. לֹא צָרִיךְ נִסָּיוֹן!`],
    cash: [`💵 Tell the customers how much it costs and give them the right change. ${pay} a shift + tips.`, `💵 אוֹמְרִים לַלָּקוֹחוֹת כַּמָּה זֶה עוֹלֶה וְנוֹתְנִים עֹדֶף נָכוֹן. ${pay} לְמִשְׁמֶרֶת + טִיפִּים.`],
    boss: [`🎩 You run the shift: something happens, and you tell the right worker what to do. ${pay} a shift.`, `🎩 אַתֶּם מְנַהֲלִים אֶת הַמִּשְׁמֶרֶת: מַשֶּׁהוּ קוֹרֶה, וְאוֹמְרִים לָעוֹבֵד הַנָּכוֹן מָה לַעֲשׂוֹת. ${pay} לְמִשְׁמֶרֶת.`],
    dish: [`🧽 The chef calls out what's needed; you wash it and hand it over. ${pay} a shift.`, `🧽 הַשֶּׁף קוֹרֵא מָה צָרִיךְ, וְאַתֶּם שׁוֹטְפִים וּמוֹסְרִים. ${pay} לְמִשְׁמֶרֶת.`],
    wait: [`🍽️ Greet the customers, write down what they order and serve it. ${pay} a shift + tips.`, `🍽️ מְבָרְכִים אֶת הַלָּקוֹחוֹת, רוֹשְׁמִים מָה הֵם מַזְמִינִים וּמַגִּישִׁים. ${pay} לְמִשְׁמֶרֶת + טִיפִּים.`],
    cook: [`👨‍🍳 Read the recipe on the wall and put the right things in the pan. ${pay} a shift.`, `👨‍🍳 קוֹרְאִים אֶת הַמַּתְכּוֹן עַל הַקִּיר וְשָׂמִים בַּמַּחֲבַת אֶת הַדְּבָרִים הַנְּכוֹנִים. ${pay} לְמִשְׁמֶרֶת.`],
  })[job.id];
}
// A locked job: how many shifts it takes first, how many I did, and a button to the job that gets me there (2026-12-27).
function mkJobNeeds(job) { return Object.entries(job.need || {}).map(([id, n]) => ({ job: mkJob(id), n, have: Math.min(n, mkWork().xp[id] || 0) })); }
function mkJobFirst(job) { const miss = mkJobNeeds(job).find((x) => x.have < x.n); return miss ? mkJobFirst(miss.job) : job; }
function mkWorkLocked(sc, job) {
  const fem = typeof myGender !== "undefined" && myGender === "f", needs = mkJobNeeds(job), miss = needs.find((x) => x.have < x.n), first = mkJobFirst(job);
  mkSay(mkWorkLine("jobLocked", { count: miss.n, job: miss.job }), "calm");
  mkHintIn("🔒 This job is still locked. First you need:", "🔒 הָעֲבוֹדָה הַזֹּאת עוֹד נְעוּלָה. קוֹדֶם צָרִיךְ:");
  mkActions([
    { english: `${first.icon} Work as a ${mkJobName(first, "en", fem)} now`, hebrew: `${first.icon} לַעֲבוֹד עַכְשָׁיו בְּתוֹר ${mkJobName(first, "he", fem)}`, cls: "mk-good-act", go: () => { mkWorkPickJob(sc, first); const c = document.querySelector(`#mk-goods [data-id="${first.id}"]`); if (c) c.scrollIntoView({ inline: "center", block: "nearest" }); } },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
  const box = mkNode("div", "mk-lock-box");
  for (const x of needs) {
    const row = mkNode("div", "mk-lock-row" + (x.have >= x.n ? " done" : "")), text = mkNode("span");
    setBilingual(text, `${x.job.icon} ${x.n} shifts as a ${mkJobName(x.job, "en", fem)}: ${x.have} of ${x.n} done`, `${x.job.icon} ${x.n} מִשְׁמָרוֹת בְּתוֹר ${mkJobName(x.job, "he", fem)}: ${x.have} מִתּוֹךְ ${x.n}`);
    row.append(text, mkNode("b", "", "✅".repeat(x.have) + "⬜".repeat(x.n - x.have)));
    box.append(row);
  }
  document.getElementById("mk-actions").prepend(box);
}
function mkWorkPickJob(sc, job) {
  if (mk.scene !== sc || sc.step !== "jobs") return;
  sc.pick = job.id;
  mkMarkCard({ id: job.id });
  playSound("tick", 0.4);
  const lock = mkJobLock(job);
  if (lock) {
    mkWorkLocked(sc, job);
    return;
  }
  const [en, he] = mkJobAbout(job), lvl = mkJobLevel(job.id), next = mkJobNextLevel(job.id), done = mkWork().xp[job.id] || 0;
  const more = next !== null ? [`⭐${lvl}: ${next - done} more shifts to ⭐${lvl + 1}.`, `⭐${lvl}: עוֹד ${next - done} מִשְׁמָרוֹת לְ-⭐${lvl + 1}.`] : [`⭐${lvl}: the top!`, `⭐${lvl}: הֲכִי גָּבוֹהַּ!`];
  mkWorkHintParts([en, more[0]], [he, more[1]]);
  const hired = Boolean(mkWork().hired[mkWorkHiredKey(sc.place)]);
  mkActions([
    hired ? { english: "▶️ Start a shift", hebrew: "▶️ מַתְחִילִים מִשְׁמֶרֶת", cls: "mk-good-act", go: () => mkWorkStart(sc, job) }
      : { english: "🤝 Ask for the job", hebrew: "🤝 מְבַקְּשִׁים אֶת הָעֲבוֹדָה", cls: "mk-good-act", go: () => mkWorkInterview(sc, job) },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
}

// The interview (once per restaurant): the boss asks my name and one more question; I pick the right answer of 3.
function mkWorkInterview(sc, job) {
  if (mk.scene !== sc) return;
  sc.step = "interview";
  const qs = ["name", mkPick(["today", "people", "hard"])];
  let i = 0;
  const ask = () => {
    if (mk.scene !== sc) return;
    const q = qs[i];
    mkSay(mkWorkLine(q === "name" ? "askName" : `q_${q}`), "happy");
    const right = q === "name" ? mkWorkLine("myName", { name: (mkMe().name || "…") }) : mkWorkLine(`a_${q}`);
    const wrong = shuffle(["w_bus", "w_hot", "w_cat", "w_cost"]).slice(0, 2).map((k) => mkWorkLine(k));
    const opts = shuffle([{ line: right, ok: true }, ...wrong.map((line) => ({ line }))]);
    mkActions(opts.map((o) => ({ line: o.line, go: () => {
      mkActions([]);
      mkISay(o.line);
      mkLater(1.2, () => {
        if (mk.scene !== sc) return;
        if (!o.ok) { playSound("wrong", 0.5); mkSay(mkWorkLine("confused"), "think"); mkLater(1.8, ask); return; }
        playSound("correct", 0.5);
        i++;
        if (i < qs.length) ask(); else mkWorkHired(sc, job);
      });
    } })));
    mkHintIn(`🤝 Job interview (${i + 1}/${qs.length}): pick the right answer.`, `🤝 רֵאָיוֹן עֲבוֹדָה (${i + 1}/${qs.length}): בּוֹחֲרִים אֶת הַתְּשׁוּבָה הַנְּכוֹנָה.`);
  };
  ask();
}
function mkWorkHired(sc, job) {
  mkWork().hired[mkWorkHiredKey(sc.place)] = Date.now();
  mkStore();
  playSound("win", 0.7);
  mkFloat("🤝 ✨");
  mkSay(mkWorkLine("hired"), "laugh");
  sc.step = "jobs";
  mkHintIn("🎉 You got the job! Start your first shift.", "🎉 קִבַּלְתֶּם אֶת הָעֲבוֹדָה! מַתְחִילִים אֶת הַמִּשְׁמֶרֶת הָרִאשׁוֹנָה.");
  mkActions([
    { english: "▶️ Start a shift", hebrew: "▶️ מַתְחִילִים מִשְׁמֶרֶת", cls: "mk-good-act", go: () => mkWorkStart(sc, job) },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
}

// ---------- A shift ----------

function mkWorkStart(from, job) {
  if (mk.scene !== from) return;
  const P = from.place, owner = mkFoodPerson(P);
  if (mkBody().food < MK.starving) {
    mkSay(mkWorkLine("tooHungry"), "calm");
    mkHintIn("🍎 Too hungry to work: eat first (the 🍽️ Menu tab).", "🍎 רְעֵבִים מִדַּי בִּשְׁבִיל לַעֲבוֹד: קוֹדֶם אוֹכְלִים (בַּלַּשׁוֹנִית 🍽️ תַּפְרִיט).");
    mkFoodBye(from);
    return;
  }
  if (job.neat && !mkPresentable()) {
    // (24j: say MY problem; just dirty clothes = wash them right here and start)
    mkSay(typeof mkNeatSay === "function" ? mkNeatSay() : mkWorkLine("notNeat"), "calm");
    if (typeof mkNeatWhat !== "function") { mkFoodBye(from); return; }
    const what = mkNeatWhat();
    mkWorkHintParts(["💈 You must look neat for this job.", what.en], ["💈 בָּעֲבוֹדָה הַזֹּאת צָרִיךְ לְהֵרָאוֹת מְסוּדָּרִים.", what.he]);
    const fixes = mkNeatFixes(() => { if (mk.scene === from) mkWorkStart(from, job); })
      .map((a) => (a.english.startsWith("🧺") ? a : { ...a, go: () => { mkCloseScene(true); a.go(); } }));
    mkActions([...fixes, { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) }]);
    return;
  }
  mk.scene = { kind: "work", place: P, owner, person: owner, job: job.id, level: Math.max(1, mkJobLevel(job.id)), round: 0, rounds: MK_WORK.rounds[job.id] || 4,
    done: 0, mistakes: 0, tips: 0, step: "start", mood: "happy", enterAt: performance.now(), talkUntil: 0 };
  const sc = mk.scene;
  mkWorkBar(sc);
  document.getElementById("mk-goods").replaceChildren();
  mkActions([]);
  mkSay(mkWorkLine("shiftStart"), "laugh");
  mkHintIn(`${job.icon} Your shift starts!`, `${job.icon} הַמִּשְׁמֶרֶת מַתְחִילָה!`);
  mkLater(1.4, () => mkWorkNext(sc));
}
// The shift's progress on top: a dot per round, the tips so far.
function mkWorkBar(sc) {
  const tabs = document.getElementById("mk-tabs");
  tabs.replaceChildren();
  const bar = mkNode("div", "mk-work-bar");
  bar.append(mkNode("span", "mk-work-job", mkJob(sc.job).icon));
  for (let i = 1; i <= sc.rounds; i++) bar.append(mkNode("span", "mk-work-dot" + (i <= sc.done ? " done" : i === sc.round ? " now" : "")));
  if (sc.tips) bar.append(mkNode("span", "mk-work-tips", `+${mkDigits(sc.tips)}`));
  tabs.append(bar);
}
function mkWorkStopAct(sc) {
  return { english: "🛑 Stop working", hebrew: "🛑 מַפְסִיקִים לַעֲבוֹד", cls: "mk-quiet", go: () => mkWorkEnd(sc, true) };
}
function mkWorkNext(sc) {
  if (mk.scene !== sc) return;
  if (sc.done >= sc.rounds) { mkWorkEnd(sc, false); return; }
  sc.round = sc.done + 1; sc.roundOops = 0;
  mkWorkBar(sc);
  ({ dish: mkDishRound, wait: mkWaitRound, cook: mkCookRound, deliver: mkDeliverRound, cash: mkCashRound, boss: mkBossRound })[sc.job](sc);
}
// A round went well: the next one comes.
function mkWorkRoundDone(sc, wait = 1.6) {
  sc.done++;
  mkWorkBar(sc);
  mkLater(wait, () => mkWorkNext(sc));
}
function mkWorkOops(sc) { sc.mistakes++; sc.roundOops++; playSound("wrong", 0.5); }

// Cards on the counter (my own, so a card can hide its name): [{ id, item, name: {t, n} | null, tag }].
function mkWorkCards(list, tap) {
  const box = document.getElementById("mk-goods");
  box.replaceChildren();
  box.classList.toggle("mk-tight", list.length > 5);
  for (const e of list) {
    const card = mkNode("button", "mk-good"); card.type = "button"; card.dataset.id = e.id;
    card.append(mkItemPic(e.item));
    if (e.name) card.append(mkTwo(mkNode("span", "mk-good-name"), e.name));
    if (e.tag) card.append(mkNode("span", "mk-tag", e.tag));
    card.addEventListener("click", () => { if (mk.scene && mk.scene.kind === "work") { try { tap(e, card); } catch (error) { reportProblem(error, "market work card"); } } });
    box.append(card);
  }
}
// A hint made of several sentences: each one is translated on its own, then they are joined with " · ".
// (Translating the joined line would only half-match, like "{} pay = {}." eating the next sentence.)
function mkWorkHintParts(en, he) {
  if (typeof uiPair !== "function" || typeof UI_SWAP === "undefined" || !UI_SWAP) { mkHintIn(en.join(" · "), he.join(" · ")); return; }
  const pairs = en.map((e, i) => uiPair(e, he[i]));
  const el = document.getElementById("mk-scene-hint");
  el.dataset.bi = "";
  const tops = pairs.map((p) => p[0]).filter(Boolean), bottoms = pairs.map((p) => p[2]).filter(Boolean);
  setTwoLines(el, tops.join(" · "), pairs[0][1], bottoms.join(" · "), pairs[0][3]);
}
function mkWorkTag(card, text) {
  let tag = card.querySelector(".mk-tag");
  if (!text) { if (tag) tag.remove(); return; }
  if (!tag) { tag = mkNode("span", "mk-tag"); card.append(tag); }
  tag.textContent = text;
}
function mkWorkShake(card) { card.classList.remove("mk-shake"); void card.offsetWidth; card.classList.add("mk-shake"); }

// ---------- 🧽 Dishwasher ----------

function mkDishRound(sc) {
  const lvl = sc.level;
  const sink = shuffle(MK_WARE.slice()).slice(0, lvl >= 2 ? 7 : 5);
  const kinds = lvl >= 3 && Math.random() < 0.6 ? 2 : 1;
  const maxN = lvl >= 2 ? 3 : 2;
  sc.want = shuffle(sink.slice()).slice(0, kinds).map((w) => ({ w, n: 1 + Math.floor(Math.random() * maxN) }));
  sc.given = {}; sc.step = "dish"; sc.sink = sink;
  sc.person = sc.owner;
  sc.wantLine = mkWorkLine("dishNeed", { items: mkDishItems(sc.want) });
  mkSay(sc.wantLine, "calm");
  mkWorkCards(sink.map((w) => ({ id: w.id, item: mkWareItem(w, true), name: { t: (w[mkLang()] || w.en)[0], n: (w[mkGlossLang() || mkLang()] || w.en)[0] } })), (e, card) => mkDishScrub(sc, e.id, card));
  mkDishActs(sc);
  mkHintIn("🧽 What does the chef need? Tap a dirty dish to wash it (tap twice for two), then hand them over.", "🧽 מָה הַשֶּׁף צָרִיךְ? לוֹחֲצִים עַל כְּלִי מְלוּכְלָךְ כְּדֵי לִשְׁטוֹף אוֹתוֹ (פַּעֲמַיִם = שְׁנַיִם), וְאָז מוֹסְרִים.");
}
function mkDishItems(want) {
  const L = mkLang(), G = mkGlossLang() || L;
  return want.map(({ w, n }) => ({ t: mkWareCount(w, L, n), n: mkWareCount(w, G, n) }));
}
function mkDishActs(sc) {
  mkActions([
    { line: mkWorkLine("dishHere"), cls: "mk-good-act", go: () => mkDishGive(sc) },
    { english: "🔁 Say it again", hebrew: "🔁 עוֹד פַּעַם", cls: "mk-quiet", go: () => { mkSay(sc.wantLine, "calm"); mkLater(0.3, () => mkDishActs(sc)); } },
    { english: "↩️ Start over", hebrew: "↩️ מֵהַהַתְחָלָה", cls: "mk-quiet", go: () => { sc.given = {}; for (const c of document.querySelectorAll("#mk-goods .mk-good")) mkWorkTag(c, null); mkLater(0.2, () => mkDishActs(sc)); } },
    mkWorkStopAct(sc),
  ]);
}
function mkDishScrub(sc, id, card) {
  if (sc.step !== "dish") return;
  const n = Math.min(4, (sc.given[id] || 0) + 1);
  sc.given[id] = n;
  sc.scrubAt = performance.now(); sc.scrubbed = id;
  mkWorkTag(card, `✨×${n}`);
  card.classList.add("on");
  playSound("swish", 0.45);
}
function mkDishGive(sc) {
  if (mk.scene !== sc || sc.step !== "dish") return;
  const ok = sc.want.every(({ w, n }) => sc.given[w.id] === n) && Object.keys(sc.given).every((id) => sc.want.some(({ w }) => w.id === id));
  const items = MK_WARE.filter((w) => sc.given[w.id]).map((w) => ({ w, n: sc.given[w.id] }));
  if (!items.length) { mkHintIn("🧽 Wash something first: tap the dirty dishes.", "🧽 קוֹדֶם שׁוֹטְפִים מַשֶּׁהוּ: לוֹחֲצִים עַל הַכֵּלִים הַמְּלוּכְלָכִים."); mkLater(0.2, () => mkDishActs(sc)); return; }
  mkISay(mkWorkLine("dishHere"));
  sc.step = "handing";
  mkActions([]);
  mkLater(1.1, () => {
    if (mk.scene !== sc) return;
    if (ok) {
      sc.handed = items; sc.handedAt = performance.now();
      playSound("correct", 0.6);
      mkSay(mkWorkLine("dishThanks"), "laugh");
      mkFloat("🧽 ✓");
      mkWorkRoundDone(sc, 1.8);
      return;
    }
    mkWorkOops(sc);
    sc.given = {}; sc.step = "dish";
    for (const c of document.querySelectorAll("#mk-goods .mk-good")) { mkWorkTag(c, null); c.classList.remove("on"); }
    sc.wantLine = mkWorkLine("dishWrong", { items: mkDishItems(sc.want) });
    mkSay(sc.wantLine, "angry");
    mkHintIn("❌ Not what the chef asked for. Listen again and wash the right ones.", "❌ זֶה לֹא מָה שֶׁהַשֶּׁף בִּקֵּשׁ. מַקְשִׁיבִים שׁוּב וְשׁוֹטְפִים אֶת הַנְּכוֹנִים.");
    mkDishActs(sc);
  });
}

// ---------- 🍽️ Waiter ----------

function mkWaitRound(sc) {
  const P = sc.place, lvl = sc.level;
  const pool = (mkPeople().customers || []).filter((p) => p && p.look && (!sc.person || p.id !== sc.person.id));
  const c = mkPick(pool) || { id: "guest", look: MK_FOOD_WAITER_LOOK, name: ["…", "…"] };
  sc.person = { id: `guest-${c.id}`, look: c.look, name: c.name };
  sc.guestAt = performance.now(); sc.served = null;
  // what they'll order: food (+ a drink)
  const dishes = P.menu.map((d) => mkFoodDish(P, d));
  const foods = shuffle(dishes.filter((d) => d.fill >= 10)), drinks = shuffle(dishes.filter((d) => d.fill < 10));
  const count = lvl >= 3 ? 3 : lvl >= 2 ? 2 : Math.random() < 0.45 ? 2 : 1;
  const order = [foods[0]];
  if (count >= 2) order.push(drinks.length && Math.random() < 0.65 ? drinks[0] : foods[1] || drinks[0]);
  if (count >= 3) order.push(order.includes(drinks[0]) ? foods[1] || foods[2] : drinks[0] || foods[1]);
  sc.order = order.filter(Boolean).filter((d, i, a) => a.indexOf(d) === i);
  sc.picked = new Set();
  mkSay(mkWorkLine("custHi"), "happy");
  mkWaitGreet(sc);
}
function mkWaitGreet(sc) {
  sc.step = "greet";
  document.getElementById("mk-goods").replaceChildren();
  const right = mkWorkLine("waitGreet", { fem: Boolean(sc.person && sc.person.look && sc.person.look.g === "f") });
  const wrong = shuffle(["w_bus", "w_cost", "w_bye", "w_hot"]).slice(0, 2).map((k) => mkWorkLine(k));
  const opts = shuffle([{ line: right, ok: true }, ...wrong.map((line) => ({ line }))]);
  mkActions([...opts.map((o) => ({ line: o.line, go: () => {
    mkActions([]);
    mkISay(o.line);
    mkLater(1.2, () => {
      if (mk.scene !== sc) return;
      if (!o.ok) { mkWorkOops(sc); mkSay(mkWorkLine("custHuh"), "think"); mkLater(1.4, () => mkWaitGreet(sc)); return; }
      mkWaitTake(sc);
    });
  } })), mkWorkStopAct(sc)]);
  mkHintIn("🍽️ A customer sat down. Greet them and ask what they'd like.", "🍽️ לָקוֹחַ הִתְיַישֵּׁב. מְבָרְכִים וְשׁוֹאֲלִים מָה הוּא רוֹצֶה.");
}
function mkWaitOrderLine(sc, key) {
  return mkWorkLine(key, { items: sc.order.map((d) => ({ t: d.ask || d.t, n: d.n })), fem: sc.person.look && sc.person.look.g === "f" });
}
function mkWaitTake(sc) {
  sc.step = "order";
  sc.orderLine = mkWaitOrderLine(sc, "custOrder");
  mkSay(sc.orderLine, "happy");
  mkWaitPad(sc);
}
function mkWaitPad(sc) {
  const P = sc.place;
  mkWorkCards(P.menu.map((m) => { const d = mkFoodDish(P, m); return { id: d.id, item: d, name: { t: d.t, n: d.n }, tag: sc.picked.has(d.id) ? "✓" : null }; }), (e, card) => {
    if (sc.step !== "order") return;
    if (sc.picked.has(e.id)) { sc.picked.delete(e.id); mkWorkTag(card, null); card.classList.remove("on"); }
    else { sc.picked.add(e.id); mkWorkTag(card, "✓"); card.classList.add("on"); }
    playSound("tick", 0.4);
  });
  for (const c of document.querySelectorAll("#mk-goods .mk-good")) c.classList.toggle("on", sc.picked.has(c.dataset.id));
  mkActions([
    { english: "📝 Send the order to the kitchen", hebrew: "📝 שׁוֹלְחִים אֶת הַהַזְמָנָה לַמִּטְבָּח", cls: "mk-good-act", go: () => mkWaitSend(sc) },
    { english: "🔁 Say it again", hebrew: "🔁 עוֹד פַּעַם", cls: "mk-quiet", go: () => { mkSay(sc.orderLine, "happy"); mkLater(0.3, () => mkWaitPad(sc)); } },
    mkWorkStopAct(sc),
  ]);
  mkHintIn("📝 What did they order? Tap it on the menu, then send it to the kitchen.", "📝 מָה הֵם הִזְמִינוּ? לוֹחֲצִים עַל זֶה בַּתַּפְרִיט, וְשׁוֹלְחִים לַמִּטְבָּח.");
}
function mkWaitSend(sc) {
  if (mk.scene !== sc || sc.step !== "order") return;
  if (!sc.picked.size) { mkHintIn("📝 Tap what they ordered first.", "📝 קוֹדֶם לוֹחֲצִים עַל מָה שֶׁהִזְמִינוּ."); mkLater(0.2, () => mkWaitPad(sc)); return; }
  const want = new Set(sc.order.map((d) => d.id));
  const ok = want.size === sc.picked.size && [...want].every((id) => sc.picked.has(id));
  if (!ok) {
    mkWorkOops(sc);
    sc.picked = new Set();
    sc.orderLine = mkWaitOrderLine(sc, "custWrong");
    mkSay(sc.orderLine, "angry");
    mkWaitPad(sc);
    mkHintIn("❌ That's not what they ordered. Listen again (🔁) and fix the order.", "❌ זֶה לֹא מָה שֶׁהֵם הִזְמִינוּ. מַקְשִׁיבִים שׁוּב (🔁) וּמְתַקְּנִים.");
    return;
  }
  sc.step = "kitchen"; sc.kitchenAt = performance.now();
  playSound("correct", 0.5);
  document.getElementById("mk-goods").replaceChildren();
  mkActions([]);
  mkHintIn("🍳 The kitchen is making it…", "🍳 הַמִּטְבָּח מֵכִין…");
  mkLater(MK_WORK.kitchen, () => {
    if (mk.scene !== sc) return;
    sc.step = "serve";
    playSound("tick", 0.7);
    const serve = mkWorkLine("waitServe");
    mkHintIn("🔔 The food is ready: serve it!", "🔔 הָאוֹכֶל מוּכָן: מַגִּישִׁים!");
    mkActions([{ line: serve, cls: "mk-good-act", go: () => {
      mkActions([]);
      mkISay(serve);
      sc.served = sc.order; sc.servedAt = performance.now();
      playSound("item", 0.6);
      mkLater(1.4, () => {
        if (mk.scene !== sc) return;
        const tip = Math.max(1, Math.round(mkLocal(MK_WORK.tip) * (sc.roundOops ? 0.5 : 1)));
        sc.tips += tip;
        mkSay(mkWorkLine("custTip", { price: tip }), "laugh");
        mkFloat(`💵 +${mkDigits(tip)}`);
        mkHintIn(sc.roundOops ? `💵 A tip: ${mkDigits(tip)} (half, because of the mistake).` : `💵 A tip: ${mkDigits(tip)}!`, sc.roundOops ? `💵 טִיפּ: ${mkDigits(tip)} (חֲצִי, בִּגְלַל הַטָּעוּת).` : `💵 טִיפּ: ${mkDigits(tip)}!`);
        playSound("score", 0.6);
        mkWorkRoundDone(sc, 2.6);
      });
    } }, mkWorkStopAct(sc)]);
  });
}

// ---------- 👨‍🍳 Cook ----------

function mkCookRound(sc) {
  const P = sc.place;
  const book = MK_FOOD_RECIPES[mk.country] || {};
  const dishes = P.menu.filter((m) => book[m.id]).map((m) => mkFoodDish(P, m));
  const d = mkPick(dishes.filter((x) => !sc.dish || x.id !== sc.dish.id)) || dishes[0];
  if (!d) { mkWorkEnd(sc, true); return; }
  mkCookDish(sc, d);
}
// Cook one dish: the recipe on the wall, the cards to choose from (also in my own restaurant: market-myrest.js).
function mkCookDish(sc, d) {
  const book = MK_FOOD_RECIPES[mk.country] || {}, lvl = sc.level;
  sc.person = { id: "food-waiter", look: MK_FOOD_WAITER_LOOK, name: ["…", "…"] };
  sc.dish = d; sc.recipe = book[d.dish].slice(); sc.inPan = []; sc.step = "cook"; sc.peek = false;
  // the board: the recipe + other things that don't look like any of them
  const groups = new Set(sc.recipe.map((id) => MK_INGR[id].g));
  const others = shuffle(Object.keys(MK_INGR).filter((id) => !sc.recipe.includes(id)));
  const board = sc.recipe.slice();
  for (const id of others) {
    if (board.length >= (lvl >= 2 ? 8 : 6)) break;
    if (groups.has(MK_INGR[id].g)) continue;
    groups.add(MK_INGR[id].g); board.push(id);
  }
  sc.board = shuffle(board);
  sc.names = lvl < 2; // (⭐1: the cards have their names; from ⭐2 pictures only)
  mkSay(mkWorkLine("cookOrder", { dish: d }), "happy");
  mkCookCards(sc);
  mkCookActs(sc);
  mkHintIn(sc.names ? "👨‍🍳 Read the recipe on the wall and tap what goes in the pan." : "👨‍🍳 Read the recipe on the wall and find each thing by its picture.",
    sc.names ? "👨‍🍳 קוֹרְאִים אֶת הַמַּתְכּוֹן עַל הַקִּיר וְלוֹחֲצִים עַל מָה שֶׁנִּכְנָס לַמַּחֲבַת." : "👨‍🍳 קוֹרְאִים אֶת הַמַּתְכּוֹן עַל הַקִּיר וּמוֹצְאִים כָּל דָּבָר לְפִי הַתְּמוּנָה.");
}
function mkCookCards(sc) {
  mkWorkCards(sc.board.map((id) => { const it = mkIngrItem(id); const inPan = sc.inPan.includes(id); return { id, item: it, name: sc.names || inPan ? { t: it.t, n: it.n } : null, tag: inPan ? "✓" : null }; }), (e, card) => mkCookAdd(sc, e.id, card));
  for (const c of document.querySelectorAll("#mk-goods .mk-good")) c.classList.toggle("on", sc.inPan.includes(c.dataset.id));
}
function mkCookActs(sc) {
  mkActions([
    { english: "📖 What does the recipe say?", hebrew: "📖 מָה כָּתוּב בַּמַּתְכּוֹן?", cls: "mk-quiet", go: () => {
      sc.peek = true;
      const items = sc.recipe.map(mkIngrItem);
      // (the English line: the dish's English name where the course has one; the Hebrew line: its Hebrew name where it has one)
      const enDish = mkGlossLang() === "en" ? sc.dish.n : sc.dish.t, heDish = mkLang() === "he" ? sc.dish.t : mkGlossLang() === "he" ? sc.dish.n : sc.dish.t;
      mkHintIn(`📖 ${enDish}: ${items.map((x) => MK_INGR[x.ingr].en).join(", ")}`, `📖 ${heDish}: ${items.map((x) => MK_INGR[x.ingr].he).join(", ")}`);
      // (Spanish and German courses: the recipe in the learned language on top, its meaning underneath)
      const L = mkLang(), G = mkGlossLang();
      if ((L === "es" || L === "de") && G && typeof setTwoLines === "function") {
        const el = document.getElementById("mk-scene-hint");
        el.dataset.bi = "";
        setTwoLines(el, `📖 ${sc.dish.t}: ${items.map((x) => MK_INGR[x.ingr][L]).join(", ")}`, L, `📖 ${sc.dish.n}: ${items.map((x) => MK_INGR[x.ingr][G]).join(", ")}`, G);
      }
      mkLater(0.2, () => mkCookActs(sc));
    } },
    mkWorkStopAct(sc),
  ]);
}
function mkCookAdd(sc, id, card) {
  if (sc.step !== "cook" || sc.inPan.includes(id)) return;
  if (!sc.recipe.includes(id)) {
    mkWorkOops(sc);
    mkWorkShake(card);
    mkSay(mkWorkLine("cookWrong"), "think");
    return;
  }
  sc.inPan.push(id); sc.addAt = performance.now(); playSound("clack", 0.5);

  mkCookCards(sc);
  if (sc.inPan.length < sc.recipe.length) return;
  // everything's in: it sizzles, then the bell
  sc.step = "frying"; sc.fryAt = performance.now();
  mkActions([]);
  mkHintIn("🔥 Sizzling…", "🔥 מִתְבַּשֵּׁל…");
  mkLater(MK_WORK.kitchen, () => {
    if (mk.scene !== sc) return;
    sc.step = "plated";
    playSound("tick", 0.7);
    const ready = mkWorkLine("cookReady");
    mkHintIn("🔔 It's done: ring the bell!", "🔔 זֶה מוּכָן: מְצַלְצְלִים בַּפַּעֲמוֹן!");
    mkActions([{ line: ready, cls: "mk-good-act", go: () => {
      mkActions([]);
      mkISay(ready);
      playSound("correct", 0.6);
      mkLater(1.1, () => {
        if (mk.scene !== sc) return;
        mkSay(mkWorkLine("cookThanks"), "laugh");
        mkFloat("👨‍🍳 ✓");
        mkWorkRoundDone(sc, 1.8);
      });
    } }, mkWorkStopAct(sc)]);
  });
}

// ---------- The end of a shift ----------

// The pay for a shift (early = stopped before the end: only the rounds done, no bonus, no ⭐ shift).
function mkWorkPayout(sc, early) {
  const job = mkJob(sc.job), w = mkWork(), b = mkBody(), s = mkSave();
  const part = early ? sc.done / sc.rounds : 1;
  const wage = Math.round(mkJobPay(job, sc.level) * part);
  const bonus = !early && sc.mistakes === 0 ? Math.round(wage * MK_WORK.perfect) : 0;
  const total = wage + bonus + sc.tips;
  const r = { wage, bonus, tips: sc.tips, total, meal: false, levelUp: 0, unlocked: [] };
  const lockedBefore = MK_JOBS.filter((j) => mkJobLock(j)).map((j) => j.id);
  const lvlBefore = mkJobLevel(job.id);
  if (total > 0) { mkMoney(total); s.stats.earned = (s.stats.earned || 0) + total; w.earned += total; }
  b.food = Math.max(0, b.food - MK_WORK.hunger * part);
  if (!early) {
    w.xp[job.id] = (w.xp[job.id] || 0) + 1; w.shifts++; w.today.shifts++;
    s.stats.shifts = (s.stats.shifts || 0) + 1;
    if (!w.today.meal) { w.today.meal = true; w.meal = sc.place.id; r.meal = true; } // (I choose and eat it myself: mkFoodFree, market-food.js)
    if (mkJobLevel(job.id) > lvlBefore) r.levelUp = mkJobLevel(job.id);
    r.unlocked = MK_JOBS.filter((j) => lockedBefore.includes(j.id) && !mkJobLock(j));
  }
  sc.paid = true;
  mkStore();
  if (typeof mkShowNeeds === "function") mkShowNeeds();
  return r;
}
function mkWorkEnd(sc, early) {
  if (mk.scene !== sc || sc.paid) return;
  mkActions([]);
  const job = mkJob(sc.job), r = mkWorkPayout(sc, early);
  sc.step = "end"; sc.person = sc.owner; sc.endAt = performance.now();
  document.getElementById("mk-goods").replaceChildren();
  mkWorkBar(sc);
  if (r.total > 0) { playSound(early ? "score" : "win", 0.7); mkFloat(`💵 +${mkDigits(r.total)}`); }
  mkSay(r.total > 0 ? mkWorkLine(early ? "payShort" : "payday", { price: r.total }) : mkWorkLine("seeYou"), "laugh");
  if (r.meal) mkLater(0.2, () => { if (mk.scene === sc) mkSay(mkWorkLine("staffMeal"), "happy"); });
  if (r.unlocked.length) mkLater(0.4, () => { if (mk.scene === sc) mkSay(mkWorkLine("promote", { job: r.unlocked[0] }), "happy"); });
  // the summary
  const en = [], he = [];
  if (r.total > 0) {
    en.push(`💵 ${mkDigits(r.wage)} pay${r.tips ? ` + ${mkDigits(r.tips)} tips` : ""}${r.bonus ? ` + ${mkDigits(r.bonus)} for no mistakes` : ""} = ${mkDigits(r.total)}.`);
    he.push(`💵 ${mkDigits(r.wage)} מַשְׂכּוֹרֶת${r.tips ? ` + ${mkDigits(r.tips)} טִיפִּים` : ""}${r.bonus ? ` + ${mkDigits(r.bonus)} עַל אֶפֶס טָעוּיּוֹת` : ""} = ${mkDigits(r.total)}.`);
  }
  if (r.meal) { en.push("🎁 You earned a free meal: tap the green button and pick a dish!"); he.push("🎁 מַגִּיעָה לָכֶם אֲרוּחָה חִינָם: לוֹחֲצִים עַל הַכַּפְתּוֹר הַיָּרוֹק וּבוֹחֲרִים מָנָה!"); }
  if (r.levelUp) { en.push(`⭐ Level up: ⭐${r.levelUp}! More pay, harder work.`); he.push(`⭐ עַכְשָׁו אַתֶּם ⭐${r.levelUp}: יוֹתֵר כֶּסֶף, עֲבוֹדָה קָשָׁה יוֹתֵר!`); }
  for (const j of r.unlocked) { en.push(`🔓 New job: ${j.icon} ${j.name.en[0]}!`); he.push(`🔓 עֲבוֹדָה חֲדָשָׁה: ${j.icon} ${j.name.he[0]}!`); }
  if (early && !r.total) { en.push("👋 You stopped before doing any work."); he.push("👋 הִפְסַקְתֶּם לִפְנֵי שֶׁעֲבַדְתֶּם."); }
  mkWorkHintParts(en, he);
  const P = sc.place;
  const owed = mkWork().meal === P.id;
  mkActions([
    ...(owed ? [{ english: "🎁 Eat my free meal", hebrew: "🎁 לֶאֱכוֹל אֲרוּחָה חִינָם", cls: "mk-good-act", go: () => { mkCloseScene(true); mkOpenFoodPlace(P.id, { quiet: true }); } }] : []),
    { english: `▶️ Another shift (${job.icon})`, hebrew: `▶️ עוֹד מִשְׁמֶרֶת (${job.icon})`, cls: owed ? "" : "mk-good-act", go: () => mkWorkStart(sc, job) },
    { english: "💼 Other jobs", hebrew: "💼 עֲבוֹדוֹת אֲחֵרוֹת", go: () => { mkCloseScene(true); mkOpenFoodPlace(P.id, { quiet: true, tab: "work" }); } },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
}
// Leaving in the middle of a shift (the map button): pay for what was done.
if (typeof mkCloseScene === "function") {
  const mkCloseSceneBeforeWork = mkCloseScene;
  mkCloseScene = function (quiet) {
    const sc = mk.scene;
    document.getElementById("mk-goods").classList.remove("mk-tight");
    if (sc && sc.kind === "work" && !sc.paid && sc.done > 0) { try { const r = mkWorkPayout(sc, true); if (r.total) mkHint(`💵 +${mkDigits(r.total)} for your work.`, `💵 +${mkDigits(r.total)} עַל הָעֲבוֹדָה.`); } catch (error) { reportProblem(error, "market work leave"); } }
    return mkCloseSceneBeforeWork(quiet);
  };
}

// ---------- The pictures ----------

// Kitchen things, drawn in code (a 100 × 100 box around (0, 0)); dirty = smudges and crumbs.
const MK_WARE_DIRT = { plate: [0, 8, 26, 9], bowl: [0, -6, 26, 5], glass: [0, 2, 11, 24], mug: [-6, 2, 14, 18], fork: [0, -30, 6, 8], spoon: [0, -26, 6, 9], knife: [0, -18, 3, 14], pot: [0, 8, 24, 16], pan: [-8, 6, 18, 16] };
MK_ART.ware = function (ctx, size, art, rand) {
  ctx.scale(size / 100, size / 100);
  const steel = (x0, x1) => { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, "#9ea6ae"); g.addColorStop(0.35, "#eef1f4"); g.addColorStop(0.6, "#c3c9cf"); g.addColorStop(1, "#8c949c"); return g; };
  ctx.fillStyle = "rgba(40,30,20,0.16)"; mkEllipse(ctx, 0, 40, 34, 6); ctx.fill();
  ctx.strokeStyle = "rgba(60,60,70,0.55)"; ctx.lineWidth = 1.6;
  const s = art.shape;
  if (s === "plate") {
    ctx.fillStyle = "#fbfaf6"; mkEllipse(ctx, 0, 10, 44, 20); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#7aa6d6"; ctx.lineWidth = 2; mkEllipse(ctx, 0, 10, 39, 17); ctx.stroke();
    ctx.fillStyle = "#efebe2"; mkEllipse(ctx, 0, 10, 27, 11); ctx.fill();
  } else if (s === "bowl") {
    const g = ctx.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, "#d9cfbf"); g.addColorStop(0.4, "#fffdf8"); g.addColorStop(1, "#cfc4b2");
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-40, -6); ctx.quadraticCurveTo(-38, 34, 0, 36); ctx.quadraticCurveTo(38, 34, 40, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#e07a5f"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-36, 8); ctx.quadraticCurveTo(0, 18, 36, 8); ctx.stroke();
    ctx.fillStyle = "#e8e1d4"; mkEllipse(ctx, 0, -6, 40, 10); ctx.fill(); ctx.strokeStyle = "rgba(60,60,70,0.55)"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#d6cdbd"; mkEllipse(ctx, 0, -5, 33, 7); ctx.fill();
  } else if (s === "glass") {
    ctx.fillStyle = "rgba(200,232,246,0.6)"; ctx.beginPath(); ctx.moveTo(-22, -38); ctx.lineTo(22, -38); ctx.lineTo(17, 36); ctx.lineTo(-17, 36); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#7fb0c6"; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.fillStyle = "rgba(170,215,235,0.9)"; mkEllipse(ctx, 0, 34, 17, 4); ctx.fill();
    ctx.strokeStyle = "#7fb0c6"; mkEllipse(ctx, 0, -38, 22, 5); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-13, -30); ctx.lineTo(-10, 24); ctx.stroke();
  } else if (s === "mug") {
    ctx.strokeStyle = "#2f6fb5"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(24, 4, 14, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    const g = ctx.createLinearGradient(-30, 0, 24, 0); g.addColorStop(0, "#2f6fb5"); g.addColorStop(0.45, "#5b97dd"); g.addColorStop(1, "#245a96");
    ctx.fillStyle = g; mkRoundRect(ctx, -30, -24, 54, 58, 8); ctx.fill(); ctx.strokeStyle = "rgba(20,40,70,0.6)"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#1d3f66"; mkEllipse(ctx, -3, -24, 27, 6); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.beginPath(); ctx.arc(-3, 6, 8, 0, Math.PI * 2); ctx.fill();
  } else if (s === "fork" || s === "spoon" || s === "knife") {
    ctx.rotate(0.55);
    if (s === "knife") {
      ctx.fillStyle = "#6b4426"; mkRoundRect(ctx, -6, 6, 12, 38, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d9b48a"; ctx.beginPath(); ctx.arc(0, 18, 1.8, 0, Math.PI * 2); ctx.arc(0, 32, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = steel(-6, 7); ctx.beginPath(); ctx.moveTo(-5, 6); ctx.lineTo(-5, -40); ctx.quadraticCurveTo(-4, -46, 2, -46); ctx.quadraticCurveTo(9, -20, 6, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = steel(-5, 5); mkRoundRect(ctx, -4.5, -10, 9, 54, 4.5); ctx.fill(); ctx.stroke();
      if (s === "spoon") { ctx.fillStyle = steel(-13, 13); mkEllipse(ctx, 0, -26, 13, 19); ctx.fill(); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,0.6)"; mkEllipse(ctx, -4, -30, 4, 8); ctx.fill(); }
      else {
        ctx.fillStyle = steel(-12, 12); ctx.beginPath(); ctx.moveTo(-4.5, -8); ctx.quadraticCurveTo(-12, -14, -12, -26); ctx.lineTo(12, -26); ctx.quadraticCurveTo(12, -14, 4.5, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
        for (const x of [-10, -3.5, 3.5, 10]) { ctx.fillStyle = steel(x - 2, x + 2); mkRoundRect(ctx, x - 1.8, -46, 3.6, 22, 1.8); ctx.fill(); ctx.stroke(); }
      }
    }
  } else if (s === "pot") {
    ctx.fillStyle = "#596169"; mkRoundRect(ctx, -46, -12, 12, 8, 3); ctx.fill(); mkRoundRect(ctx, 34, -12, 12, 8, 3); ctx.fill();
    ctx.fillStyle = steel(-36, 36); mkRoundRect(ctx, -36, -16, 72, 52, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3f464c"; mkEllipse(ctx, 0, -16, 36, 8); ctx.fill();
    ctx.fillStyle = steel(-36, 36); ctx.fillRect(-36, -14, 72, 4);
  } else if (s === "pan") {
    ctx.strokeStyle = "#1f2225"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(18, -4); ctx.lineTo(46, -28); ctx.stroke();
    ctx.fillStyle = "#2c3034"; mkEllipse(ctx, -8, 6, 36, 30); ctx.fill();
    ctx.fillStyle = "#454b51"; mkEllipse(ctx, -8, 4, 29, 23); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.15)"; mkEllipse(ctx, -16, -4, 10, 6); ctx.fill();
  }
  if (art.dirty) {
    const [cx, cy, rx, ry] = MK_WARE_DIRT[s] || [0, 0, 20, 20];
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? "rgba(150,90,30,0.55)" : "rgba(190,120,40,0.5)";
      mkEllipse(ctx, cx + (rand() - 0.5) * 2 * rx, cy + (rand() - 0.5) * 2 * ry, 2 + rand() * Math.max(2, rx * 0.25), 1.5 + rand() * Math.max(1.5, ry * 0.25)); ctx.fill();
    }
    ctx.fillStyle = "rgba(80,55,25,0.7)";
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(cx + (rand() - 0.5) * 2 * rx, cy + (rand() - 0.5) * 2 * ry, 1 + rand() * 1.2, 0, Math.PI * 2); ctx.fill(); }
  }
};

const mkWorkImgs = new Map();
function mkWorkImg(item) {
  let img = mkWorkImgs.get(item.id);
  if (!img) { img = new Image(); img.src = mkItemPicture(item, 128); mkWorkImgs.set(item.id, img); }
  return img;
}
function mkWorkDrawImg(ctx, item, x, y, size) {
  const img = mkWorkImg(item);
  if (img.complete && img.naturalWidth) ctx.drawImage(img, x - size / 2, y - size / 2, size, size);
}
// The person facing me (the chef, the waiter or the customer).
function mkWorkPortrait(ctx, W, H, now, x, y, k = 1) {
  const sc = mk.scene, s = Math.min(W * 0.17, H * 0.2) * k;
  const enter = sc.enterAt ? Math.min(1, (now - sc.enterAt) / 450) : 1;
  const talk = now < (sc.talkUntil || 0) ? (Math.sin(now / 70) * 0.5 + 0.5) : 0;
  try { mkDrawPortrait(ctx, x + (1 - enter) * W * 0.5, y + Math.sin(now / 700) * s * 0.02, s, sc.person.look, sc.mood || "happy", talk, (Math.floor(now / 100) % 45) === 0); } catch {}
  return s;
}
// The kitchen: white tiles, a stripe in the restaurant's color, a shelf with pots (not behind the cook's hatch).
function mkDrawKitchenBack(ctx, W, H, P, shelf) {
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, "#f5f7f8"); wall.addColorStop(1, "#dde3e6");
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(160,175,185,0.45)"; ctx.lineWidth = 1;
  const ts = Math.max(16, W / 20);
  for (let x = 0; x < W; x += ts) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H * 0.74); ctx.stroke(); }
  for (let y = 0; y < H * 0.74; y += ts) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = P.color; ctx.fillRect(0, H * 0.66, W, H * 0.025);
  if (!shelf) return;
  ctx.fillStyle = "#8a5a32"; ctx.fillRect(W * 0.7, H * 0.25, W * 0.28, H * 0.02);
  const sz = Math.min(W * 0.08, H * 0.1);
  mkDrawArt(ctx, W * 0.76, H * 0.25 - sz * 0.45, sz, { art: "ware", shape: "pot" }, "shelf-pot");
  mkDrawArt(ctx, W * 0.86, H * 0.25 - sz * 0.42, sz * 0.9, { art: "ware", shape: "bowl" }, "shelf-bowl");
  mkDrawArt(ctx, W * 0.94, H * 0.25 - sz * 0.45, sz * 0.8, { art: "ware", shape: "mug" }, "shelf-mug");
}
// The steel counter along the bottom (drawn after the person, so it stands in front of them).
function mkDrawKitchenCounter(ctx, W, H) {
  const c = ctx.createLinearGradient(0, H * 0.74, 0, H);
  c.addColorStop(0, "#d3d9de"); c.addColorStop(1, "#9aa3ab");
  ctx.fillStyle = c; ctx.fillRect(0, H * 0.74, W, H * 0.26);
  ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.fillRect(0, H * 0.74, W, 3);
}
function mkDrawWorkScene(ctx, W, H, now) {
  const sc = mk.scene, P = sc.place;
  if (sc.job === "wait") { mkDrawWaitScene(ctx, W, H, now); return; }
  if (sc.job === "deliver") { mkDrawDeliverScene(ctx, W, H, now); return; } // market-deliver.js
  if (sc.job === "cash") { mkDrawCashScene(ctx, W, H, now); return; }       // market-cash.js
  if (sc.job === "boss") { mkDrawBossScene(ctx, W, H, now); return; }
  mkDrawKitchenBack(ctx, W, H, P, sc.job !== "cook");
  if (sc.job === "cook") { mkDrawCookScene(ctx, W, H, now); return; }
  // 🧽 the chef behind the counter, the sink (left, bubbles) and the drying rack (right) with what I washed
  mkWorkPortrait(ctx, W, H, now, W * 0.5, H * 0.45);
  mkDrawKitchenCounter(ctx, W, H);
  const sx = W * 0.03, sw = W * 0.4, sy = H * 0.76;
  ctx.fillStyle = "#7d868e"; mkRoundRect(ctx, sx, sy, sw, H * 0.2, 10); ctx.fill();
  ctx.fillStyle = "#9fd3ea"; mkRoundRect(ctx, sx + 8, sy + 8, sw - 16, H * 0.2 - 16, 8); ctx.fill();
  const sz = Math.min(W * 0.11, H * 0.15);
  ["plate", "pot", "bowl"].forEach((k, i) => mkDrawArt(ctx, sx + sw * (0.25 + i * 0.25), sy + H * 0.09, sz * (k === "pot" ? 0.9 : 1), { art: "ware", shape: k, dirty: true }, "sink" + k));
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  for (let i = 0; i < 14; i++) { const bx = sx + 12 + ((i * 53) % (sw - 24)), by = sy + 10 + ((i * 37) % (H * 0.14)) + Math.sin(now / 400 + i) * 3; ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 3) * 2, 0, Math.PI * 2); ctx.fill(); }
  // the tap
  ctx.strokeStyle = "#b9c0c7"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sx + sw * 0.5, sy); ctx.lineTo(sx + sw * 0.5, sy - H * 0.08); ctx.quadraticCurveTo(sx + sw * 0.5, sy - H * 0.11, sx + sw * 0.62, sy - H * 0.11); ctx.lineTo(sx + sw * 0.62, sy - H * 0.06); ctx.stroke();
  const since = (now - (sc.scrubAt || 0)) / 1000;
  if (since < 0.7 && sc.scrubbed) {
    const w = MK_WARE.find((x) => x.id === sc.scrubbed);
    if (w) mkDrawArt(ctx, sx + sw * 0.5, sy - H * 0.02 - since * 20, sz, { art: "ware", shape: w.id }, "scrub");
    ctx.font = `${Math.round(sz * 0.4)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center";
    ctx.globalAlpha = 1 - since / 0.7; ctx.fillText("✨", sx + sw * 0.72, sy - H * 0.06); ctx.fillText("🫧", sx + sw * 0.3, sy - H * 0.03); ctx.globalAlpha = 1; ctx.textAlign = "start";
  }
  // the rack: what I washed (or what I just handed over)
  const rx = W * 0.6, rw = W * 0.37, ry = H * 0.8;
  ctx.strokeStyle = "#8c949c"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + rw, ry); ctx.stroke();
  for (let i = 0; i <= 8; i++) { const x = rx + (rw * i) / 8; ctx.beginPath(); ctx.moveTo(x, ry); ctx.lineTo(x, ry - H * 0.06); ctx.stroke(); }
  const rackList = sc.step === "handing" || (sc.handed && now - (sc.handedAt || 0) < 1500) ? [] : MK_WARE.filter((w) => sc.given && sc.given[w.id]).flatMap((w) => Array(sc.given[w.id]).fill(w));
  rackList.slice(0, 8).forEach((w, i) => mkDrawArt(ctx, rx + rw * (i + 0.5) / 8, ry - sz * 0.35, sz * 0.7, { art: "ware", shape: w.id }, "rack" + w.id + i));
}
function mkDrawCookScene(ctx, W, H, now) {
  const sc = mk.scene;
  // the waiter in the hatch to the dining room (right): only what the hatch shows of them
  const hx = W * 0.6, hy = H * 0.12, hw = W * 0.34, hh = H * 0.46;
  ctx.fillStyle = "#6b4a2e"; ctx.fillRect(hx - W * 0.02, hy - H * 0.02, hw + W * 0.04, hh + H * 0.04);
  const room = ctx.createLinearGradient(0, hy, 0, hy + hh); room.addColorStop(0, "#f6e9cf"); room.addColorStop(1, "#e3caa0");
  ctx.fillStyle = room; ctx.fillRect(hx, hy, hw, hh);
  ctx.save(); ctx.beginPath(); ctx.rect(hx, hy, hw, hh); ctx.clip();
  mkWorkPortrait(ctx, W, H, now, hx + hw / 2, hy + hh * 0.55, 0.62);
  ctx.restore();
  ctx.fillStyle = "#c9ced4"; ctx.fillRect(W * 0.57, H * 0.58, W * 0.4, H * 0.04);
  mkDrawKitchenCounter(ctx, W, H);
  // the bell on the pass
  ctx.fillStyle = "#d9b23a"; ctx.beginPath(); ctx.arc(W * 0.66, H * 0.58, W * 0.025, Math.PI, 0); ctx.fill(); ctx.fillRect(W * 0.633, H * 0.575, W * 0.054, 4);
  // the recipe on the wall (left): the dish and what goes in it, in the language I learn
  if (sc.dish) {
    const bx = W * 0.04, by = H * 0.17, bw = W * 0.34, bh = H * 0.47;
    ctx.save(); ctx.translate(bx + bw / 2, by + bh / 2); ctx.rotate(-0.02); ctx.translate(-bx - bw / 2, -by - bh / 2);
    ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(bx + 4, by + 5, bw, bh);
    ctx.fillStyle = "#fffaf0"; ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = "#d0342c"; ctx.beginPath(); ctx.arc(bx + bw / 2, by + 8, 6, 0, Math.PI * 2); ctx.fill();
    const rows = sc.recipe.length + 1.6, fs = Math.max(10, Math.min(bh / (rows * 1.55), bw / 10));
    ctx.textBaseline = "middle"; ctx.direction = mkRtl() ? "rtl" : "ltr"; ctx.textAlign = "center";
    ctx.fillStyle = "#3a2a20"; ctx.font = `800 ${Math.round(fs * 1.1)}px Rubik, "Segoe UI", sans-serif`;
    const title = sc.dish.t.length > 20 ? sc.dish.t.slice(0, 19) + "…" : sc.dish.t;
    ctx.fillText(title, bx + bw / 2, by + bh * 0.15);
    ctx.strokeStyle = "rgba(58,42,32,0.3)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx + bw * 0.1, by + bh * 0.25); ctx.lineTo(bx + bw * 0.9, by + bh * 0.25); ctx.stroke();
    ctx.font = `500 ${Math.round(fs)}px Rubik, "Segoe UI", sans-serif`;
    sc.recipe.forEach((id, i) => {
      const done = sc.inPan.includes(id), y = by + bh * 0.25 + (bh * 0.72) * (i + 0.6) / sc.recipe.length;
      const it = mkIngrItem(id);
      ctx.fillStyle = done ? "#2f7d4f" : "#3a2a20";
      ctx.textAlign = mkRtl() ? "right" : "left";
      ctx.fillText(`${done ? "✓" : "•"} ${it.t}`, mkRtl() ? bx + bw * 0.92 : bx + bw * 0.08, y);
    });
    ctx.direction = "ltr"; ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
    ctx.restore();
  }
  // the stove and the pan (bottom middle), with what's in it
  const px = W * 0.4, py = H * 0.86, pr = Math.min(W * 0.14, H * 0.13);
  const frying = sc.step === "frying";
  if (frying || sc.step === "plated") {
    for (let i = -2; i <= 2; i++) { ctx.fillStyle = i % 2 ? "rgba(255,140,30,0.85)" : "rgba(60,120,255,0.8)"; const fh = pr * (0.25 + 0.1 * Math.sin(now / 90 + i)); ctx.beginPath(); ctx.moveTo(px + i * pr * 0.3 - 5, py + pr * 0.75); ctx.quadraticCurveTo(px + i * pr * 0.3, py + pr * 0.75 - fh * 2, px + i * pr * 0.3 + 5, py + pr * 0.75); ctx.fill(); }
  }
  ctx.strokeStyle = "#1f2225"; ctx.lineWidth = Math.max(6, pr * 0.16); ctx.beginPath(); ctx.moveTo(px + pr * 0.9, py - pr * 0.1); ctx.lineTo(px + pr * 1.9, py - pr * 0.5); ctx.stroke();
  ctx.fillStyle = "#2c3034"; mkEllipse(ctx, px, py, pr, pr * 0.62); ctx.fill();
  ctx.fillStyle = "#454b51"; mkEllipse(ctx, px, py - 2, pr * 0.84, pr * 0.5); ctx.fill();
  const isz = pr * 0.75;
  sc.inPan.forEach((id, i) => {
    const a = (i / Math.max(1, sc.inPan.length)) * Math.PI * 2 + 0.6, r = sc.inPan.length > 1 ? pr * 0.38 : 0;
    const drop = sc.inPan.length - 1 === i ? Math.max(0, 1 - (now - (sc.addAt || 0)) / 300) : 0;
    const wob = frying ? Math.sin(now / 80 + i) * 2 : 0;
    mkWorkDrawImg(ctx, mkIngrItem(id), px + Math.cos(a) * r + wob, py - 4 + Math.sin(a) * r * 0.55 - drop * pr * 1.2, isz);
  });
  if (frying) {
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) { const sx = px + i * pr * 0.35, t0 = now / 350 + i; ctx.beginPath(); ctx.moveTo(sx, py - pr * 0.4); ctx.quadraticCurveTo(sx + Math.sin(t0) * 8, py - pr * 0.8, sx, py - pr * 1.2); ctx.stroke(); }
  }
  if (sc.step === "plated") { ctx.font = `${Math.round(pr * 0.5)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("✨", px - pr, py - pr * 0.6); ctx.fillText("✨", px + pr * 0.6, py - pr * 0.9); ctx.textAlign = "start"; }
}
function mkDrawWaitScene(ctx, W, H, now) {
  const sc = mk.scene, P = sc.place;
  // the dining room: the restaurant's wall, a window, a picture
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, P.wall[0]); wall.addColorStop(1, P.wall[1]);
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = mkmMix(P.tile, "#ffffff", 0.45); ctx.fillRect(0, H * 0.56, W, H * 0.25);
  ctx.fillStyle = mkmMix(P.tile, "#000000", 0.15); ctx.fillRect(0, H * 0.56, W, 4);
  const wx = W * 0.72, wy = H * 0.12, ww = W * 0.22, wh = H * 0.3;
  ctx.fillStyle = "#6b4a2e"; ctx.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
  const sky = ctx.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, "#8fd0f5"); sky.addColorStop(1, "#dff3fb");
  ctx.fillStyle = sky; ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = "#6b4a2e"; ctx.fillRect(wx + ww / 2 - 2, wy, 4, wh); ctx.fillRect(wx, wy + wh / 2 - 2, ww, 4);
  // the customer at the table
  mkWorkPortrait(ctx, W, H, now, W * 0.55, H * 0.47);
  if (sc.step === "kitchen") { ctx.font = `${Math.round(Math.min(W, H) * 0.07)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("⏳", W * 0.78, H * 0.55 + Math.sin(now / 200) * 3); ctx.textAlign = "start"; }
  // the tablecloth
  const tY = H * 0.78;
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, tY, W, H - tY);
  const cs = Math.max(12, W / 26);
  ctx.fillStyle = mkmMix(P.awning[0], "#ffffff", 0.15);
  for (let yy = tY, j = 0; yy < H; yy += cs, j++) for (let xx = 0, i = 0; xx < W; xx += cs, i++) if ((i + j) % 2 === 0) ctx.fillRect(xx, yy, cs, cs);
  ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(0, tY, W, 3);
  // the food I served
  if (sc.served) {
    const n = sc.served.length, ps = Math.min(W * 0.16, (H - tY) * 1.6);
    sc.served.forEach((d, i) => { const x = W * 0.55 + (i - (n - 1) / 2) * ps * 1.05, rise = Math.max(0, 1 - (now - (sc.servedAt || 0)) / 400); mkWorkDrawImg(ctx, d, x, tY + (H - tY) * 0.35 - rise * 20, ps); });
  }
  // my order pad (left): what I wrote down, in the language I learn
  if (sc.step === "order" || sc.step === "kitchen" || sc.step === "serve") {
    const bx = W * 0.04, by = H * 0.18, bw = W * 0.28, bh = H * 0.42;
    ctx.save(); ctx.translate(bx + bw / 2, by + bh / 2); ctx.rotate(-0.04); ctx.translate(-bx - bw / 2, -by - bh / 2);
    ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(bx + 4, by + 5, bw, bh);
    ctx.fillStyle = "#fffef6"; ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = "rgba(80,140,200,0.35)"; ctx.lineWidth = 1;
    for (let y = by + bh * 0.22; y < by + bh; y += bh * 0.13) { ctx.beginPath(); ctx.moveTo(bx + 4, y); ctx.lineTo(bx + bw - 4, y); ctx.stroke(); }
    ctx.fillStyle = "#c0392b"; ctx.fillRect(bx, by, bw, bh * 0.08);
    const fs = Math.max(10, Math.min(bh / 9, bw / 9));
    ctx.textBaseline = "middle"; ctx.direction = mkRtl() ? "rtl" : "ltr"; ctx.textAlign = mkRtl() ? "right" : "left";
    ctx.font = `600 ${Math.round(fs)}px Rubik, "Segoe UI", sans-serif`; ctx.fillStyle = "#1f3b70";
    const names = P.menu.map((m) => mkFoodDish(P, m)).filter((d) => sc.picked && sc.picked.has(d.id)).map((d) => d.t);
    names.forEach((t, i) => ctx.fillText(`✓ ${t.length > 16 ? t.slice(0, 15) + "…" : t}`, mkRtl() ? bx + bw * 0.93 : bx + bw * 0.07, by + bh * (0.2 + 0.13 * i) - bh * 0.065 + bh * 0.13));
    ctx.direction = "ltr"; ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
    ctx.restore();
  }
}
if (typeof mkDrawScene2 === "function") {
  const mkDrawScene2BeforeWork = mkDrawScene2;
  mkDrawScene2 = function (ctx, W, H, now) {
    if (mk.scene && mk.scene.kind === "work") { mkDrawWorkScene(ctx, W, H, now); return true; }
    return mkDrawScene2BeforeWork(ctx, W, H, now);
  };
}

// ---------- 👤 Me: my jobs ----------

MK_ME_PARTS.push((body) => {
  if (!mkFoodPlaces().length) return;
  const w = mkWork();
  const sec = mkNode("div", "mk-me-sec");
  const h = mkNode("h3"); setBilingual(h, "💼 My jobs", "💼 הָעֲבוֹדוֹת שֶׁלִּי"); sec.append(h);
  if (!w.shifts) {
    const p = mkNode("p", "mk-row-sub");
    setBilingual(p, "Restaurants are hiring! Tap 💼 Work here inside a restaurant: deliver food, wash dishes, wait tables, cook.", "מִסְעָדוֹת מְחַפְּשׂוֹת עוֹבְדִים! לוֹחֲצִים עַל 💼 עוֹבְדִים כָּאן בְּתוֹךְ מִסְעָדָה: עוֹשִׂים מִשְׁלוֹחִים, שׁוֹטְפִים כֵּלִים, מֶלְצָרִים, מְבַשְּׁלִים.");
    sec.append(p);
    if (typeof mkGuideZoneOf === "function" && mkGuideZoneOf("food")) {
      const go = mkNode("button", "mk-chipbtn small"); go.type = "button";
      setBilingual(go, "🧭 Show me a restaurant", "🧭 הַרְאוּ לִי מִסְעָדָה");
      go.addEventListener("click", () => { mkClosePanel(); mkGuideGo(mkGuideZoneOf("food"), "@food"); });
      sec.append(go);
    }
    body.append(sec);
    return;
  }
  const fem = typeof myGender !== "undefined" && myGender === "f";
  for (const job of MK_JOBS) {
    const line = mkNode("div", "mk-own-line");
    const name = mkNode("span", "mk-own-name");
    name.append(mkTwo(mkNode("b"), { t: `${job.icon} ${mkJobName(job, mkLang(), fem)}`, n: mkJobName(job, mkGlossLang() || mkLang(), fem) }));
    const st = mkNode("small"), lock = mkJobLock(job), done = w.xp[job.id] || 0;
    if (lock) setBilingual(st, lock.en, lock.he);
    else if (done === 1) setBilingual(st, `⭐${mkJobLevel(job.id)} · 1 shift · ${mkDigits(mkJobPay(job))} a shift`, `⭐${mkJobLevel(job.id)} · מִשְׁמֶרֶת אַחַת · ${mkDigits(mkJobPay(job))} לְמִשְׁמֶרֶת`);
    else setBilingual(st, `⭐${mkJobLevel(job.id)} · ${done} shifts · ${mkDigits(mkJobPay(job))} a shift`, `⭐${mkJobLevel(job.id)} · ${done} מִשְׁמָרוֹת · ${mkDigits(mkJobPay(job))} לְמִשְׁמֶרֶת`);
    name.append(st);
    line.append(name);
    sec.append(line);
  }
  const tot = mkNode("p", "mk-row-sub");
  setBilingual(tot, `💵 Earned from work: ${mkDigits(w.earned)}`, `💵 הִרְוַחְתֶּם מֵעֲבוֹדָה: ${mkDigits(w.earned)}`);
  sec.append(tot);
  body.append(sec);
});

// ---------- 🧭 The guide: short on money → a job ----------

if (typeof mkGuideIdeas === "function") {
  const mkGuideIdeasBeforeWork = mkGuideIdeas;
  mkGuideIdeas = function () {
    const ideas = mkGuideIdeasBeforeWork();
    try {
      const zid = mkFoodPlaces().length && mkGuideZoneOf("food");
      // (right after the urgent ones: hungry, rent due, an order ready)
      if (zid && mkSave().money < mkLocal(120)) {
        const at = ideas.filter((i) => ["🍽️", "🌳", "⏰", "📦"].includes(i.icon)).length;
        ideas.splice(at, 0, { icon: "💼", en: "Short on money? Get a job at a restaurant: deliver food, wash dishes, wait tables!", he: "חָסֵר כֶּסֶף? עוֹבְדִים בְּמִסְעָדָה: עוֹשִׂים מִשְׁלוֹחִים, שׁוֹטְפִים כֵּלִים, מֶלְצָרִים!", go: () => mkGuideGo(zid, "@food") });
      }
    } catch (error) { reportProblem(error, "market work guide"); }
    return ideas.slice(0, 4);
  };
}

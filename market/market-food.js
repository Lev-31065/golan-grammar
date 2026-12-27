// market-food.js — MARKET TRADERS: RESTAURANTS (2026-12-24h). Written by Claude.
// Daniel 2026-12-24: "You need to get rid of all of the alley shops underneath mahane yehuda and there you can do
// courtyard and resturants." (and before: restaurants with tables outside, a cook or a waiter, a menu, a place to eat
// when you're hungry)
//
// • Jerusalem: two restaurants in the stone courtyard below the shuk (market-map.js MKM_FOOD): Shlomi's hummus place
//   🧆 and Yael's café ☕, shop fronts drawn in code (a stone house, the sign, an awning, tables in the window, the
//   cook in the open door), and a terrace in front: tables with umbrellas, people eating, a waiter walking around.
//   Other countries: one restaurant on a street in town (a sign over a house door, like the barber there).
//   2026-12-26c: 2 more in every country, with shop fronts of their own (market-map.js MKM_FOOD_ROW), between them
//   places for sale (market-myrest.js).
// • Inside (mk.scene.kind = "food", like the barber's scene): the waiter greets you, the menu is cards with the
//   dishes' pictures and prices, you order in the language you learn ("I'd like a plate of hummus, please"), they say
//   the price, ✅ deal pays (mkPayService), the plate comes, you eat it right there (+🍎, much more than a fruit).
// • Hunger: the 🍎 panel (market-needs.js mkOpenFood) and the 🧭 guide show the way to a restaurant.

// The restaurants of each country. price = shekels (other countries: mkLocal), fill = how much 🍎 a dish gives.
// Dishes: t = their name in the language you learn, n = in the other language, ask = how you ask for it,
// art = its picture (the cooked food of market-art-a.js) or emoji.
const MK_FOOD_PLACES = {
  il: [
    { id: "hummus", icon: "🧆", name: ["הַחוּמוּסִיָּה שֶׁל שְׁלוֹמִי", "Shlomi's Hummus"], sign: "חוּמוּס", color: "#b5651d", awning: ["#e9a23b", "#fff8e6"], wall: ["#f6e7c8", "#e6c98f"], tile: "#2f6fb5",
      person: { name: ["שְׁלוֹמִי", "Shlomi"], look: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "black", beard: "short", hat: "none", glasses: false, shirt: "#ffffff", apron: "#e9a23b", extra: "none" } },
      menu: [
        { id: "hummus", t: "צַלַּחַת חוּמוּס", n: "a plate of hummus", ask: "צַלַּחַת חוּמוּס", art: { art: "dish", shape: "hummus" }, price: 32, fill: 60 },
        { id: "falafel", t: "מָנַת פָלָאפֶל", n: "a falafel plate", ask: "מָנַת פָלָאפֶל", art: { art: "dish", shape: "falafel" }, price: 24, fill: 45 },
        { id: "skewers", t: "שִׁיפּוּדִים", n: "grilled skewers", ask: "שִׁיפּוּדִים", art: { art: "dish", shape: "skewers" }, price: 58, fill: 85 },
        { id: "salad", t: "סָלָט יְרָקוֹת", n: "a vegetable salad", ask: "סָלָט יְרָקוֹת", art: { art: "dish", shape: "salad" }, price: 18, fill: 25 },
        { id: "lemonana", t: "לִימוֹנָעַנָע", n: "lemonade with mint", ask: "לִימוֹנָעַנָע", emoji: "🍹", price: 12, fill: 5 },
      ] },
    { id: "cafe", icon: "☕", name: ["הַקָּפֶה שֶׁל יָעֵל", "Yael's Café"], sign: "בֵּית קָפֶה", color: "#2a7d6f", awning: ["#2a9d8f", "#ffffff"], wall: ["#eef5f0", "#c9dfd3"], tile: "#8a5a32",
      person: { name: ["יָעֵל", "Yael"], look: { g: "f", age: "adult", skin: "s2", hair: "ponytail", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#2a9d8f", apron: "#3b2f2a", extra: "none" } },
      menu: [
        { id: "shakshuka", t: "שַׁקְשׁוּקָה", n: "shakshuka (eggs in tomato sauce)", ask: "שַׁקְשׁוּקָה", art: { art: "dish", shape: "shakshuka" }, price: 46, fill: 70 },
        { id: "mujadara", t: "מְגַ׳דְּרָה", n: "mujadara (rice and lentils)", ask: "מְגַ׳דְּרָה", art: { art: "dish", shape: "rice" }, price: 34, fill: 55 },
        { id: "soup", t: "מְרַק עוֹף", n: "chicken soup", ask: "מְרַק עוֹף", art: { art: "dish", shape: "soup" }, price: 30, fill: 50 },
        { id: "malabi", t: "מַלַבִּי", n: "malabi (rose pudding)", ask: "מַלַבִּי", emoji: "🍮", price: 16, fill: 15 },
        { id: "coffee", t: "קָפֶה הָפוּךְ", n: "a latte (café hafuch)", ask: "קָפֶה הָפוּךְ", emoji: "☕", price: 14, fill: 6 },
      ] },
    { id: "sabich", icon: "🥙", name: ["הַסַּבִּיחַ שֶׁל רָמִי", "Rami's Sabich"], sign: "סַבִּיחַ", color: "#6a3d8f", awning: ["#8e5bb5", "#fff8e6"], wall: ["#efe6f5", "#d3c1e0"], tile: "#6a3d8f",
      person: { name: ["רָמִי", "Rami"], look: { g: "m", age: "adult", skin: "s4", hair: "curly", hairColor: "black", beard: "none", hat: "none", glasses: true, shirt: "#8e5bb5", apron: "#ffffff", extra: "none" } },
      menu: [
        { id: "sabich", t: "סַבִּיחַ", n: "sabich (pita with eggplant and egg)", ask: "סַבִּיחַ", emoji: "🥙", price: 28, fill: 55 },
        { id: "shawarma", t: "שָׁוַארְמָה בְּפִיתָה", n: "shawarma in a pita", ask: "שָׁוַארְמָה בְּפִיתָה", emoji: "🌯", price: 44, fill: 75 },
        { id: "chips", t: "צִ׳יפְּס", n: "french fries", ask: "צִ׳יפְּס", emoji: "🍟", price: 18, fill: 30 },
        { id: "minttea", t: "תֵּה עִם נַעְנַע", n: "mint tea", ask: "תֵּה עִם נַעְנַע", emoji: "🍵", price: 10, fill: 5 },
      ] },
    { id: "pizza", icon: "🍕", name: ["הַפִּיצָה שֶׁל סִיגָל", "Sigal's Pizza"], sign: "פִּיצָה", color: "#b3262a", awning: ["#d0342c", "#ffffff"], wall: ["#fbeede", "#ecd2ad"], tile: "#3f7d3a",
      person: { name: ["סִיגָל", "Sigal"], look: { g: "f", age: "adult", skin: "s3", hair: "curly", hairColor: "red", beard: "none", hat: "none", glasses: false, shirt: "#3f7d3a", apron: "#ffffff", extra: "none" } },
      menu: [
        { id: "slice", t: "מְשׁוּלַּשׁ פִּיצָה", n: "a slice of pizza", ask: "מְשׁוּלַּשׁ פִּיצָה", art: { art: "dish", shape: "pizza" }, price: 20, fill: 40 },
        { id: "pasta", t: "פַּסְטָה בְּרוֹטֶב עַגְבָנִיּוֹת", n: "pasta in tomato sauce", ask: "פַּסְטָה בְּרוֹטֶב עַגְבָנִיּוֹת", art: { art: "dish", shape: "noodles" }, price: 42, fill: 70 },
        { id: "omelette", t: "חֲבִיתָה", n: "an omelette", ask: "חֲבִיתָה", emoji: "🍳", price: 26, fill: 45 },
        { id: "icecream", t: "גְּלִידָה", n: "ice cream", ask: "גְּלִידָה", emoji: "🍨", price: 16, fill: 15 },
        { id: "juice", t: "מִיץ תַּפּוּחִים", n: "apple juice", ask: "מִיץ תַּפּוּחִים", emoji: "🧃", price: 10, fill: 5 },
      ] },
  ],
  mx: [
    { id: "fonda", icon: "🍲", name: ["Fonda Doña Rosa", "Doña Rosa's Kitchen"], sign: "Fonda", color: "#c2410c", awning: ["#e76f51", "#ffd166"], wall: ["#fbe3c4", "#f0b98a"], tile: "#2f6fb5",
      person: { name: ["Doña Rosa", "Doña Rosa"], look: { g: "f", age: "old", skin: "s4", hair: "bun", hairColor: "gray", beard: "none", hat: "none", glasses: true, shirt: "#e76f51", apron: "#ffffff", extra: "necklace" } },
      menu: [
        { id: "tacos", t: "los tacos al pastor", n: "tacos al pastor", ask: "unos tacos al pastor", art: { art: "dish", shape: "taco" }, price: 40, fill: 60 },
        { id: "pozole", t: "el pozole", n: "pozole (hominy soup)", ask: "un pozole", art: { art: "dish", shape: "soup" }, price: 42, fill: 65 },
        { id: "arroz", t: "el arroz con pollo", n: "rice with chicken", ask: "un arroz con pollo", art: { art: "dish", shape: "rice" }, price: 38, fill: 60 },
        { id: "agua", t: "el agua de jamaica", n: "hibiscus water", ask: "un agua de jamaica", emoji: "🥤", price: 10, fill: 5 },
      ] },
    { id: "taqueria", icon: "🌮", name: ["Taquería El Güero", "El Güero's Taco Shop"], sign: "Taquería", color: "#2f7d4f", awning: ["#3a9d5f", "#ffffff"], wall: ["#e9f3dc", "#c4dba6"], tile: "#c2410c",
      person: { name: ["El Güero", "El Güero"], look: { g: "m", age: "adult", skin: "s2", hair: "short", hairColor: "blond", beard: "mustache", hat: "none", glasses: false, shirt: "#ffffff", apron: "#2f7d4f", extra: "none" } },
      menu: [
        { id: "quesadilla", t: "la quesadilla", n: "a quesadilla", ask: "una quesadilla", emoji: "🫓", price: 24, fill: 45 },
        { id: "guacamole", t: "el guacamole", n: "guacamole", ask: "un guacamole", emoji: "🥑", price: 26, fill: 35 },
        { id: "torta", t: "la torta de carne", n: "a meat sandwich (torta)", ask: "una torta de carne", art: { art: "dish", shape: "sandwich" }, price: 36, fill: 65 },
        { id: "horchata", t: "el agua de horchata", n: "horchata (rice drink)", ask: "un agua de horchata", emoji: "🥛", price: 10, fill: 6 },
      ] },
    { id: "mariscos", icon: "🐟", name: ["Mariscos La Ola", "The Wave Seafood"], sign: "Mariscos", color: "#1f6f9a", awning: ["#2f8fc0", "#ffffff"], wall: ["#e2f1f7", "#b5d8e8"], tile: "#1f6f9a",
      person: { name: ["Marisol", "Marisol"], look: { g: "f", age: "adult", skin: "s4", hair: "ponytail", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#2f8fc0", apron: "#ffffff", extra: "none" } },
      menu: [
        { id: "tacosfish", t: "los tacos de pescado", n: "fish tacos", ask: "unos tacos de pescado", art: { art: "dish", shape: "taco" }, price: 38, fill: 60 },
        { id: "ceviche", t: "el ceviche", n: "ceviche (fish in lime juice)", ask: "un ceviche", art: { art: "dish", shape: "salad" }, price: 46, fill: 55 },
        { id: "caldo", t: "el caldo de pescado", n: "fish soup", ask: "un caldo de pescado", art: { art: "dish", shape: "soup" }, price: 40, fill: 65 },
        { id: "limonada", t: "la limonada", n: "lemonade", ask: "una limonada", emoji: "🍹", price: 10, fill: 5 },
      ] },
  ],
  us: [
    { id: "diner", icon: "🥪", name: ["Rosie's Diner", "הַדַּיְנֶר שֶׁל רוֹזִי"], sign: "Diner", color: "#c1121f", awning: ["#e63946", "#ffffff"], wall: ["#fdf0e0", "#f1d2b0"], tile: "#2b2b2b",
      person: { name: ["Rosie", "רוֹזִי"], look: { g: "f", age: "adult", skin: "s1", hair: "curly", hairColor: "red", beard: "none", hat: "none", glasses: false, shirt: "#e63946", apron: "#ffffff", extra: "none" } },
      menu: [
        { id: "sandwich", t: "a turkey sandwich", n: "כָּרִיךְ הוֹדוּ", ask: "a turkey sandwich", art: { art: "dish", shape: "sandwich" }, price: 34, fill: 55 },
        { id: "soup", t: "tomato soup", n: "מְרַק עַגְבָנִיּוֹת", ask: "the tomato soup", art: { art: "dish", shape: "soup" }, price: 28, fill: 45 },
        { id: "pizza", t: "a slice of pizza", n: "מְשֻׁלַּשׁ פִּיצָה", ask: "a slice of pizza", art: { art: "dish", shape: "pizza" }, price: 22, fill: 40 },
        { id: "pancakes", t: "pancakes", n: "פַּנְקֵייקְס", ask: "the pancakes", emoji: "🥞", price: 30, fill: 50 },
        { id: "coffee", t: "coffee", n: "קָפֶה", ask: "a coffee", emoji: "☕", price: 12, fill: 6 },
      ] },
    { id: "burger", icon: "🍔", name: ["Big Al's Burgers", "הַהַמְבּוּרְגֶּר שֶׁל אַל"], sign: "Burgers", color: "#d9822b", awning: ["#f2a33a", "#ffffff"], wall: ["#fff1d9", "#f3d3a0"], tile: "#7a2e2e",
      person: { name: ["Big Al", "בִּיג אַל"], look: { g: "m", age: "adult", skin: "s5", hair: "bald", hairColor: "black", beard: "short", hat: "none", glasses: false, shirt: "#7a2e2e", apron: "#ffffff", extra: "none" } },
      menu: [
        { id: "cheeseburger", t: "a cheeseburger", n: "צִ׳יזְבּוּרְגֶּר", ask: "a cheeseburger", emoji: "🍔", price: 38, fill: 65 },
        { id: "fries", t: "french fries", n: "צִ׳יפְּס", ask: "some french fries", emoji: "🍟", price: 16, fill: 30 },
        { id: "hotdog", t: "a hot dog", n: "נַקְנִיקִיָּה בְּלַחְמָנִיָּה", ask: "a hot dog", art: { art: "dish", shape: "hotdog" }, price: 22, fill: 40 },
        { id: "milkshake", t: "a strawberry milkshake", n: "מִילְקְשֵׁייק תּוּת", ask: "a strawberry milkshake", emoji: "🥤", price: 18, fill: 15 },
      ] },
    { id: "noodle", icon: "🍜", name: ["Pike Street Noodles", "הָאִטְרִיּוֹת שֶׁל פַּייק סְטְרִיט"], sign: "Noodles", color: "#2a6f6f", awning: ["#2f8f8a", "#ffe9c9"], wall: ["#e6f2ee", "#bcd9d0"], tile: "#c1121f",
      person: { name: ["Mei", "מֵיי"], look: { g: "f", age: "adult", skin: "s2", hair: "bun", hairColor: "black", beard: "none", hat: "none", glasses: true, shirt: "#c1121f", apron: "#2b2b2b", extra: "none" } },
      menu: [
        { id: "noodlesoup", t: "chicken noodle soup", n: "מְרַק עוֹף עִם אִטְרִיּוֹת", ask: "the chicken noodle soup", emoji: "🍜", price: 36, fill: 65 },
        { id: "friedrice", t: "fried rice", n: "אוֹרֶז מְטוּגָּן", ask: "the fried rice", art: { art: "dish", shape: "rice" }, price: 32, fill: 55 },
        { id: "sushi", t: "sushi", n: "סוּשִׁי", ask: "the sushi", emoji: "🍣", price: 48, fill: 60 },
        { id: "lemonade", t: "lemonade", n: "לִימוֹנָדָה", ask: "a lemonade", emoji: "🍋", price: 10, fill: 5 },
      ] },
  ],
  de: [
    { id: "gasthaus", icon: "🍽️", name: ["Gasthaus zur Linde", "פּוּנְדַק הַתִּרְזָה"], sign: "Gasthaus", color: "#3f5d3a", awning: ["#4a7c59", "#f4efe6"], wall: ["#f3ead8", "#d9c7a2"], tile: "#6b4a2e",
      person: { name: ["Klaus", "קְלָאוּס"], look: { g: "m", age: "adult", skin: "s1", hair: "short", hairColor: "blond", beard: "mustache", hat: "none", glasses: false, shirt: "#ffffff", apron: "#2b2b2b", extra: "none" } },
      menu: [
        { id: "soup", t: "die Kartoffelsuppe", n: "מְרַק תַּפּוּחֵי אֲדָמָה", ask: "eine Kartoffelsuppe", art: { art: "dish", shape: "soup" }, price: 30, fill: 50 },
        { id: "schnitzel", t: "das Schnitzel", n: "שְׁנִיצֶל", ask: "ein Schnitzel", art: { art: "dish", shape: "plate" }, price: 56, fill: 85 },
        { id: "spaetzle", t: "die Käsespätzle", n: "שְׁפֶּצְלֶה בִּגְבִינָה (אִטְרִיּוֹת)", ask: "Käsespätzle", art: { art: "dish", shape: "noodles" }, price: 40, fill: 65 },
        { id: "salat", t: "der Salat", n: "סָלָט", ask: "einen Salat", art: { art: "dish", shape: "salad" }, price: 20, fill: 25 },
        { id: "schorle", t: "die Apfelschorle", n: "מִיץ תַּפּוּחִים עִם סוֹדָה", ask: "eine Apfelschorle", emoji: "🧃", price: 10, fill: 5 },
      ] },
    { id: "imbiss", icon: "🥙", name: ["Aylas Imbiss", "דּוּכַן הָאוֹכֶל שֶׁל אַיְלָה"], sign: "Imbiss", color: "#b3262a", awning: ["#d0342c", "#ffe066"], wall: ["#fbeede", "#ecd2ad"], tile: "#b3262a",
      person: { name: ["Ayla", "אַיְלָה"], look: { g: "f", age: "adult", skin: "s3", hair: "long", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#d0342c", apron: "#2b2b2b", extra: "none" } },
      menu: [
        { id: "doener", t: "der Döner", n: "דּוֹנֶר (בָּשָׂר בְּלֶחֶם)", ask: "einen Döner", emoji: "🥙", price: 32, fill: 65 },
        { id: "currywurst", t: "die Currywurst", n: "נַקְנִיקִיָּה בְּקָארִי", ask: "eine Currywurst", art: { art: "dish", shape: "hotdog" }, price: 24, fill: 45 },
        { id: "pommes", t: "die Pommes", n: "צִ׳יפְּס", ask: "Pommes", emoji: "🍟", price: 16, fill: 30 },
        { id: "limonade", t: "die Limonade", n: "לִימוֹנָדָה", ask: "eine Limonade", emoji: "🍋", price: 10, fill: 5 },
      ] },
    { id: "konditorei", icon: "🍰", name: ["Café Morgenrot", "קָפֶה מוֹרְגֶּנְרוֹט"], sign: "Café", color: "#8a5a7a", awning: ["#b57a9e", "#ffffff"], wall: ["#f8eaf1", "#e3c3d3"], tile: "#8a5a32",
      person: { name: ["Matthias", "מַתִּיאַס"], look: { g: "m", age: "old", skin: "s1", hair: "short", hairColor: "gray", beard: "short", hat: "none", glasses: true, shirt: "#b57a9e", apron: "#ffffff", extra: "none" } },
      menu: [
        { id: "apfelkuchen", t: "der Apfelkuchen", n: "עוּגַת תַּפּוּחִים", ask: "ein Stück Apfelkuchen", emoji: "🥧", price: 18, fill: 30 },
        { id: "omelett", t: "das Omelett", n: "חֲבִיתָה", ask: "ein Omelett", emoji: "🍳", price: 30, fill: 50 },
        { id: "kaesebrot", t: "das Käsebrot", n: "לֶחֶם עִם גְּבִינָה", ask: "ein Käsebrot", art: { art: "dish", shape: "sandwich" }, price: 20, fill: 40 },
        { id: "kaffee", t: "der Kaffee", n: "קָפֶה", ask: "einen Kaffee", emoji: "☕", price: 12, fill: 6 },
      ] },
  ],
};
const MK_FOOD = { eat: 2.8, full: 95 }; // eat = seconds to eat a dish; full = 🍎 from which they say you're full

function mkFoodPlaces() { return MK_FOOD_PLACES[mk.country] || []; }
function mkFoodPlace(id) { return mkFoodPlaces().find((p) => p.id === id) || null; }
function mkFoodPerson(P) { return { id: `food-${P.id}`, lines: {}, name: P.person.name, stall: P.name, look: P.person.look }; }
// A dish as a thing with a picture (like an item: mkItemPic draws it), its price in this country's money.
const mkFoodDishes = new Map();
function mkFoodDish(P, d) {
  const key = `${mk.country}:${P.id}:${d.id}`;
  if (!mkFoodDishes.has(key)) mkFoodDishes.set(key, { ...d, id: `dish-${mk.country}-${P.id}-${d.id}`, dish: d.id, price: mkLocal(d.price), cat: "food" });
  return mkFoodDishes.get(key);
}
function mkFoodCheapest() { let low = Infinity; for (const P of mkFoodPlaces()) for (const d of P.menu) if (d.fill >= 25) low = Math.min(low, mkFoodDish(P, d).price); return low; }

// [the learned language, its translation, the learned language said by / to a girl]
const MK_FOOD_SAY = {
  hello: { he: ["בָּרוּךְ הַבָּא! הִנֵּה הַתַּפְרִיט. מָה תִּרְצֶה?", "Welcome! Here's the menu. What would you like?", "בְּרוּכָה הַבָּאָה! הִנֵּה הַתַּפְרִיט. מָה תִּרְצִי?"], es: ["¡Bienvenido! Aquí está el menú. ¿Qué vas a querer?", "Welcome! Here's the menu. What would you like?", "¡Bienvenida! Aquí está el menú. ¿Qué vas a querer?"], en: ["Welcome! Here's the menu. What would you like?", "בְּרוּכִים הַבָּאִים! הִנֵּה הַתַּפְרִיט. מָה תִּרְצוּ?"], de: ["Willkommen! Hier ist die Speisekarte. Was möchtest du?", "בְּרוּכִים הַבָּאִים! הִנֵּה הַתַּפְרִיט. מָה תִּרְצוּ?"] },
  served: { he: ["בְּתֵאָבוֹן!", "Enjoy your meal!"], es: ["¡Buen provecho!", "Enjoy your meal!"], en: ["Enjoy your meal!", "בְּתֵאָבוֹן!"], de: ["Guten Appetit!", "בְּתֵאָבוֹן!"] },
  more: { he: ["טָעִים? רוֹצֶה עוֹד מַשֶּׁהוּ?", "Was it good? Anything else?", "טָעִים? רוֹצָה עוֹד מַשֶּׁהוּ?"], es: ["¿Qué tal? ¿Algo más?", "How was it? Anything else?"], en: ["How was it? Anything else?", "טָעִים? עוֹד מַשֶּׁהוּ?"], de: ["Hat's geschmeckt? Noch etwas?", "טָעִים? עוֹד מַשֶּׁהוּ?"] },
  full: { he: ["אַתָּה כְּבָר שָׂבֵעַ! תָּבוֹא שׁוּב כְּשֶׁתִּהְיֶה רָעֵב.", "You're already full! Come back when you're hungry.", "אַתְּ כְּבָר שְׂבֵעָה! תָּבוֹאִי שׁוּב כְּשֶׁתִּהְיִי רְעֵבָה."], es: ["¡Ya estás lleno! Vuelve cuando tengas hambre.", "You're already full! Come back when you're hungry.", "¡Ya estás llena! Vuelve cuando tengas hambre."], en: ["You're already full! Come back when you're hungry.", "אַתֶּם כְּבָר שְׂבֵעִים! תַּחְזְרוּ כְּשֶׁתִּהְיוּ רְעֵבִים."], de: ["Du bist ja schon satt! Komm wieder, wenn du Hunger hast.", "אַתֶּם כְּבָר שְׂבֵעִים! תַּחְזְרוּ כְּשֶׁתִּהְיוּ רְעֵבִים."] },
};
function mkFoodLine(key) {
  const L = mkTalkPick("food", key, MK_FOOD_SAY[key][mkLang()] || MK_FOOD_SAY[key].en);
  const fem = typeof myGender !== "undefined" && myGender === "f";
  return { t: fem && L[2] ? L[2] : L[0], n: L[1] };
}
function mkFoodBye(sc, thanks) {
  mkActions([{ english: thanks ? "👋 Thanks, bye!" : "👋 Bye", hebrew: thanks ? "👋 תּוֹדָה, לְהִתְרָאוֹת!" : "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) }]);
  void sc;
}

// ---------- 🍽️ The restaurant's scene ----------

// opts.quiet = coming back from a shift (market-work.js: no hello, not counted as a visit); opts.tab = "work" there.
function mkOpenFoodPlace(id, opts = {}) {
  const P = mkFoodPlace(id);
  if (!P || mk.busy) return;
  const person = mkFoodPerson(P);
  mk.scene = { kind: "food", place: P, person, mood: "happy", enterAt: performance.now(), talkUntil: 0, step: "menu", pick: null, dish: null };
  const sc = mk.scene;
  mkOpenSceneShell(P.name[0], P.name[1]);
  if (!opts.quiet) mkSay(mkFoodLine("hello"), "happy");
  mkFoodMenu(sc);
  if (!opts.quiet) { const s = mkSave(); s.stats.restaurants = (s.stats.restaurants || 0) + 1; }
}
// The menu on the counter (also when the 🍽️ Menu tab is tapped again: market-work.js).
function mkFoodMenu(sc) {
  sc.step = "menu"; sc.pick = null; sc.dish = null;
  const P = sc.place;
  const free = mkFoodFree(sc);
  mkGoods(P.menu.map((d) => mkFoodDish(P, d)), (d) => mkFoodPick(sc, d), { tag: (d) => (free ? "🎁" : mkDigits(d.price)) });
  const f = Math.round(mkBody().food);
  if (free) mkHintIn(`🎁 Your free meal! Pick any dish, on the house. (You're ${f}% full.)`, `🎁 אֲרוּחַת חִינָם! בּוֹחֲרִים מָנָה, עַל חֶשְׁבּוֹן הַבַּיִת. (אַתֶּם שְׂבֵעִים ${f}%.)`);
  else mkHintIn(`🍽️ Tap a dish on the menu. You eat it right here. (You're ${f}% full.)`, `🍽️ לוֹחֲצִים עַל מָנָה בַּתַּפְרִיט. אוֹכְלִים אוֹתָהּ כָּאן. (אַתֶּם שְׂבֵעִים ${f}%.)`);
  mkFoodBye(sc);
}
// The free meal after a shift (market-work.js: w.meal = the restaurant that owes me one).
function mkFoodFree(sc) { return typeof mkWork === "function" && !sc.place.player && mkWork().meal === sc.place.id; }
function mkFoodPick(sc, d) {
  if (mk.scene !== sc || !["menu", "ask", "ate"].includes(sc.step)) return;
  sc.pick = d; sc.step = "ask"; sc.dish = null;
  mkMarkCard(d);
  playSound("click", 0.4);
  const ask = mkSalonLine("ask", { style: { t: d.ask, n: d.n } });
  mkActions([
    { line: ask, cls: "mk-good-act", go: () => mkFoodOrder(sc, d, ask) },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
  if (mkFoodFree(sc)) mkHintIn(`🎁 +${d.fill} 🍎, free!`, `🎁 +${d.fill} 🍎, חִינָם!`);
  else mkHintIn(`🍽️ +${d.fill} 🍎 for ${mkDigits(d.price)}. Like it? Order it!`, `🍽️ +${d.fill} 🍎 בְּ-${mkDigits(d.price)}. רוֹצִים? מַזְמִינִים!`);
}
function mkFoodOrder(sc, d, ask) {
  if (mk.scene !== sc || sc.step !== "ask") return;
  mkActions([]);
  mkISay(ask);
  mkLater(1.1, () => {
    if (mk.scene !== sc) return;
    if (mkBody().food >= MK_FOOD.full) {
      mkSay(mkFoodLine("full"), "laugh");
      sc.step = "menu";
      mkHintIn("😊 You're full! Come back when you're hungry.", "😊 אַתֶּם שְׂבֵעִים! חוֹזְרִים כְּשֶׁרְעֵבִים.");
      mkFoodBye(sc);
      return;
    }
    if (mkFoodFree(sc)) { mkWork().meal = null; mkFoodServe(sc, d); return; }
    mkSay(mkSalonLine("price", { price: d.price }), "happy");
    const deal = mkPhrase("deal");
    mkActions([
      { line: deal, cls: "mk-good-act", go: () => mkFoodBuy(sc, d, deal) },
      { line: mkPhrase("noThanks"), cls: "mk-quiet", go: () => { mkISay(mkPhrase("noThanks")); sc.step = "menu"; mkFoodBye(sc); } },
    ]);
  });
}
function mkFoodBuy(sc, d, deal) {
  if (mk.scene !== sc || sc.step !== "ask") return;
  mkActions([]);
  mkISay(deal);
  if (mkSave().money < d.price) {
    mkLater(1, () => { if (mk.scene === sc) { mkSay(mkSalonLine("poor"), "calm"); sc.step = "menu"; mkFoodBye(sc); } });
    mkHintIn(`Not enough money: it costs ${mkDigits(d.price)}.`, `אֵין מַסְפִּיק כֶּסֶף: זֶה עוֹלֶה ${mkDigits(d.price)}.`);
    return;
  }
  sc.step = "cooking";
  mkLater(1, () => {
    if (mk.scene !== sc) return;
    if (!mkPayService(d.price, "food")) { sc.step = "menu"; mkFoodBye(sc); return; }
    mkFloat(`🍽️ −${mkDigits(d.price)}`);
    mkFoodServe(sc, d);
  });
}
// The dish arrives. It fills me at once (2026-12-27: it used to count only after the eating, so closing the talk early
// meant paying for nothing); the bar at the top of the talk goes up while I eat.
function mkFoodServe(sc, d) {
    const b = mkBody(), s = mkSave();
    b.food = Math.min(100, b.food + d.fill); b.warned = 0;
    s.stats.ate = (s.stats.ate || 0) + 1; s.stats.meals = (s.stats.meals || 0) + 1;
    mkStore(); mkShowNeeds();
    playSound("item");
    sc.dish = d; sc.servedAt = performance.now(); sc.step = "eating";
    mkSay(mkFoodLine("served"), "laugh");
    mkHintIn("😋 Eating…", "😋 אוֹכְלִים…");
    for (const k of [0.8, 1.5, 2.2]) mkLater(k, () => { if (mk.scene === sc) playSound("click", 0.35); });
    mkLater(MK_FOOD.eat, () => {
      if (mk.scene !== sc) return;
      sc.step = "ate"; sc.ateAt = performance.now();
      playSound("win", 0.6);
      mkFloat(`😋 +${d.fill} 🍎`);
      mkSay(mkFoodLine("more"), "happy");
      mkHintIn(`😋 Yum! You're ${Math.round(b.food)}% full now.`, `😋 טָעִים! עַכְשָׁו אַתֶּם שְׂבֵעִים ${Math.round(b.food)}%.`);
      mkFoodBye(sc, true);
    });
}

// The scene's picture: the restaurant inside (a wall, tiles, lamps, a chalkboard menu), the waiter, my table.
const mkFoodImgs = new Map();
function mkFoodImg(d) {
  let img = mkFoodImgs.get(d.id);
  if (!img) { img = new Image(); img.src = mkItemPicture(d, 192); mkFoodImgs.set(d.id, img); }
  return img;
}
function mkDrawFoodScene(ctx, W, H, now) {
  const sc = mk.scene, P = sc.place;
  // the wall, and tiles along its bottom
  const wall = ctx.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, P.wall[0]); wall.addColorStop(1, P.wall[1]);
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H);
  const ty = H * 0.56, ts = Math.max(14, W / 24);
  for (let x = 0, i = 0; x < W; x += ts, i++) for (let y = ty, j = 0; y < H * 0.8; y += ts, j++) {
    ctx.fillStyle = (i + j) % 2 ? "#f7f3ea" : mkmMix(P.tile, "#ffffff", 0.55); ctx.fillRect(x, y, ts - 1, ts - 1);
    ctx.fillStyle = P.tile; ctx.beginPath(); ctx.arc(x + ts / 2, y + ts / 2, ts * 0.16, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = mkmMix(P.tile, "#000000", 0.2); ctx.fillRect(0, ty - 4, W, 4);
  // lamps hanging from the ceiling
  for (const fx of [0.22, 0.5, 0.78]) {
    const lx = W * fx, ly = H * 0.1;
    ctx.strokeStyle = "#3a2a20"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, ly); ctx.stroke();
    mkmSpot(ctx, lx, ly + 10, W * 0.08, H * 0.09, "#ffe2a0", 0.4);
    ctx.fillStyle = P.color; ctx.beginPath(); ctx.moveTo(lx - 14, ly + 9); ctx.lineTo(lx + 14, ly + 9); ctx.lineTo(lx + 6, ly); ctx.lineTo(lx - 6, ly); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff3c4"; mkEllipse(ctx, lx, ly + 10, 5, 3); ctx.fill();
  }
  // the chalkboard menu (left), below the speech bubble
  const bx = W * 0.04, by = H * 0.2, bw = W * 0.3, bh = H * 0.42;
  ctx.fillStyle = "#8a5a32"; mkRoundRect(ctx, bx - 6, by - 6, bw + 12, bh + 12, 8); ctx.fill();
  ctx.fillStyle = "#26352c"; mkRoundRect(ctx, bx, by, bw, bh, 5); ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.05)"; ctx.fillRect(bx + bw * 0.1, by + bh * 0.1, bw * 0.5, bh * 0.4);
  const rows = P.menu.length + 1, fs = Math.max(9, Math.min(bh / (rows * 1.7), bw / 11));
  ctx.textBaseline = "middle"; ctx.direction = mkRtl() ? "rtl" : "ltr";
  ctx.fillStyle = "#fdf6d8"; ctx.font = `700 ${Math.round(fs * 1.1)}px Rubik, "Segoe UI", sans-serif`; ctx.textAlign = "center";
  ctx.fillText(`${P.icon} ${P.sign}`, bx + bw / 2, by + bh / (rows + 0.5) * 0.7);
  ctx.font = `500 ${Math.round(fs)}px Rubik, "Segoe UI", sans-serif`;
  P.menu.forEach((m, i) => {
    const d = mkFoodDish(P, m), y = by + bh / (rows + 0.5) * (i + 1.55);
    ctx.fillStyle = sc.pick && sc.pick.id === d.id ? "#ffd166" : "#f4f1e6";
    const name = d.t.length > 18 ? d.t.slice(0, 17) + "…" : d.t;
    ctx.textAlign = mkRtl() ? "right" : "left"; ctx.fillText(name, mkRtl() ? bx + bw * 0.94 : bx + bw * 0.06, y);
    ctx.textAlign = mkRtl() ? "left" : "right"; ctx.fillText(mkDigits(d.price), mkRtl() ? bx + bw * 0.06 : bx + bw * 0.94, y);
  });
  ctx.direction = "ltr"; ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
  // the waiter
  const s = Math.min(W * 0.17, H * 0.2);
  const enter = sc.enterAt ? Math.min(1, (now - sc.enterAt) / 450) : 1;
  const x = W * 0.62 + (1 - enter) * W * 0.5;
  const talk = now < (sc.talkUntil || 0) ? (Math.sin(now / 70) * 0.5 + 0.5) : 0;
  try { mkDrawPortrait(ctx, x, H * 0.47 + Math.sin(now / 700) * s * 0.02, s, sc.person.look, sc.mood || "happy", talk, (Math.floor(now / 100) % 45) === 0); } catch {}
  if (sc.step === "cooking") { ctx.font = `${Math.round(s * 0.45)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("🍳", x + s * 1.2, H * 0.4 + Math.sin(now / 120) * 4); ctx.textAlign = "start"; }
  // my table: a checked tablecloth along the bottom, my plate on it
  const tY = H * 0.8;
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, tY, W, H - tY);
  const cs = Math.max(12, W / 26);
  ctx.fillStyle = mkmMix(P.awning[0], "#ffffff", 0.15);
  for (let yy = tY, j = 0; yy < H; yy += cs, j++) for (let xx = 0, i = 0; xx < W; xx += cs, i++) if ((i + j) % 2 === 0) ctx.fillRect(xx, yy, cs, cs);
  ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(0, tY, W, 3);
  const px = W * 0.4, py = tY + (H - tY) * 0.45, ps = Math.min(W * 0.2, (H - tY) * 1.9);
  // a fork and a knife
  ctx.fillStyle = "#b9bec6"; ctx.fillRect(px - ps * 0.68, py - ps * 0.22, ps * 0.05, ps * 0.42); ctx.fillRect(px + ps * 0.62, py - ps * 0.22, ps * 0.05, ps * 0.42);
  if (sc.dish && (sc.step === "eating" || sc.step === "ate")) {
    const p = sc.step === "ate" ? 1 : Math.min(1, (now - sc.servedAt) / (MK_FOOD.eat * 1000));
    const img = mkFoodImg(sc.dish);
    if (p < 1 && img.complete && img.naturalWidth) {
      const k = 1 - p * 0.55;
      ctx.save(); ctx.globalAlpha = 1 - p * 0.6;
      ctx.drawImage(img, px - ps * 0.6 * k, py - ps * 0.75 * k, ps * 1.2 * k, ps * 1.2 * k);
      ctx.restore();
      // steam
      ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2;
      for (let i = -1; i <= 1; i++) { const sx = px + i * ps * 0.18, t0 = now / 400 + i; ctx.beginPath(); ctx.moveTo(sx, py - ps * 0.5); ctx.quadraticCurveTo(sx + Math.sin(t0) * 8, py - ps * 0.7, sx, py - ps * 0.9); ctx.stroke(); }
    } else {
      // the empty plate
      ctx.fillStyle = "rgba(0,0,0,0.12)"; mkEllipse(ctx, px, py + 4, ps * 0.45, ps * 0.14); ctx.fill();
      ctx.fillStyle = "#f6f2ea"; mkEllipse(ctx, px, py, ps * 0.45, ps * 0.15); ctx.fill();
      ctx.strokeStyle = "#d8d0c0"; ctx.lineWidth = 1.5; mkEllipse(ctx, px, py, ps * 0.3, ps * 0.09); ctx.stroke();
      const since = (now - (sc.ateAt || now)) / 1000;
      if (since < 2) { ctx.globalAlpha = Math.max(0, 1 - since / 2); ctx.font = `${Math.round(s * 0.5)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("😋", px, py - ps * 0.3 - since * 20); ctx.textAlign = "start"; ctx.globalAlpha = 1; }
    }
  } else {
    // an empty plate waiting, with a napkin
    ctx.fillStyle = "rgba(0,0,0,0.1)"; mkEllipse(ctx, px, py + 4, ps * 0.45, ps * 0.14); ctx.fill();
    ctx.fillStyle = "#f6f2ea"; mkEllipse(ctx, px, py, ps * 0.45, ps * 0.15); ctx.fill();
    ctx.fillStyle = P.awning[0]; ctx.beginPath(); ctx.moveTo(px - ps * 0.1, py - ps * 0.06); ctx.lineTo(px + ps * 0.12, py - ps * 0.04); ctx.lineTo(px, py + ps * 0.07); ctx.closePath(); ctx.fill();
  }
}
if (typeof mkDrawScene2 === "function") {
  const mkDrawScene2BeforeFood = mkDrawScene2;
  mkDrawScene2 = function (ctx, W, H, now) {
    if (mk.scene && mk.scene.kind === "food") { mkDrawFoodScene(ctx, W, H, now); return true; }
    return mkDrawScene2BeforeFood(ctx, W, H, now);
  };
}

// ---------- On the map: where the restaurants are ----------

MK_ZONE_EXTRAS.push((z) => {
  const list = MK_FOOD_PLACES[z.country];
  if (!list) return;
  const row = z.id === (z.country === "il" ? "market" : "town") && (z.country !== "il" || z.areas) ? MKM_FOOD_ROW[z.country] : [];
  const front = ([key, x, y]) => {
    if (!list.some((P) => P.id === key)) return; // (a place for sale: market-myrest.js)
    z.points.push({ kind: "food", place: key, x: x + 2, y: y + 3, box: [x, y, 5, 3], front: true });
    mkNoFindAt(z, x + 2, y + 3);
  };
  if (z.country === "il") {
    if (z.id !== "market" || !z.areas || typeof MKM_FOOD === "undefined") return;
    for (const P of list) {
      const at = MKM_FOOD.places[P.id];
      if (!at) continue;
      const [x, y] = at;
      z.points.push({ kind: "food", place: P.id, x: x + 2, y: y + 3, box: [x, y, 5, 3], front: true });
      mkNoFindAt(z, x + 2, y + 3);
    }
    row.forEach(front);
    return;
  }
  if (z.id !== "town") return;
  // other countries: a door in a house wall in town, away from the barber and the clothes shop
  // (the strictest rule first: far from other doors, room in front; then less strict, so there is always one)
  const tries = [[4, true], [3, true], [3, false], [2, false], [1, false]];
  for (const P of list) {
    if (row.some((q) => q[0] === P.id)) continue;
    let at = null;
    for (const [near, room] of tries) {
      for (const th of z.things) {
        if (at || th.kind !== "bld" || th.w < 3) continue;
        const y = th.y + th.h;
        for (let x = th.x + 1; x < th.x + th.w - 1 && !at; x++) {
          if ([x - 1, x, x + 1].every((a) => mkFree(z, a, y) && (!room || mkFree(z, a, y + 1))) && !mkNearPoint(z, x, y, near)) at = [x, y];
        }
      }
      if (at) break;
    }
    if (!at) continue;
    z.points.push({ kind: "food", place: P.id, x: at[0], y: at[1], box: [at[0] - 1, at[1] - 2, 3, 2] });
    mkNoFindAt(z, at[0], at[1]);
  }
  row.forEach(front); // (after the one on the square, so 🧭 goes to that one first)
});

// Tapping a restaurant (its front, its sign or the square at its door): walk there and go in.
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  for (const p of mk.zone.points) {
    if (p.kind !== "food") continue;
    const [bx, by, bw, bh] = p.box;
    const hit = (tx >= bx && tx < bx + bw && ty >= by - (p.front ? 2 : 0) && ty < by + bh) || (tx === p.x && ty === p.y);
    if (!hit) continue;
    if (typeof mkIndoorGo === "function") mkIndoorGo(p, p.place); // (2026-12-24k: walk in; the owner is inside)
    else mkWalkTo(p.x, p.y, () => { mk.me.dir = "up"; mkOpenFoodPlace(p.place); });
    return true;
  }
  return false;
});

// The front of a restaurant (Jerusalem): two floors of stone, the sign, arched windows with awnings, the open door in
// the middle (2026-12-24k: walk in through it; the owner is inside, market-inside.js mkDrawShopFront).
function mkDrawFoodFront(ctx, p, P) {
  if (typeof mkDrawShopFront === "function") mkDrawShopFront(ctx, p, { kind: "food", text: `${P.icon} ${P.sign}`, color: P.color, awning: P.awning, wall: ["#f2e8d2", "#e3d3b0"], P });
}

// The tables outside (Jerusalem's terrace): a round table, two chairs, plates, some with an umbrella, people eating.
const mkFoodDiners = new Map();
function mkFoodDinersAt(i) {
  const day = typeof mkDay === "function" ? mkDay() : 0;
  const key = `${mk.country}:${day}:${i}`;
  if (mkFoodDiners.has(key)) return mkFoodDiners.get(key);
  const rand = mkRand(`diners${key}`);
  const pool = [...(mkPeople().customers || []), ...(mkPeople().street || [])].filter((p) => p && p.look);
  const pick = () => (pool.length ? { ...pool[Math.floor(rand() * pool.length)].look } : null);
  const r = { n: rand() < 0.7 ? pick() : null, s: rand() < 0.45 ? pick() : null, umbrella: i % 2 === 0, food: [rand(), rand()] };
  if (mkFoodDiners.size > 60) mkFoodDiners.clear();
  mkFoodDiners.set(key, r);
  return r;
}
function mkDrawDiner(ctx, look, x, y, dir) {
  if (!look || typeof mknPic !== "function") return;
  const pic = mknPic(look, dir, 0, "stool");
  ctx.drawImage(pic.cv, x - pic.ox, y - pic.oy, pic.w, pic.h);
}
// (2026-12-24k: P0 = the restaurant (inside one), indoor = no umbrella; a waiter's shift says who sits where: market-waiter.js)
function mkDrawFoodTable(ctx, tx, ty, i, P0, indoor) {
  const t = MK.tile, cx = (tx + 0.5) * t, cy = (ty + 0.5) * t;
  const D0 = (typeof mkWaiterDiners === "function" && mkWaiterDiners(i, indoor)) || mkFoodDinersAt(i);
  const D = indoor ? { ...D0, umbrella: false } : D0;
  const P = P0 || mkFoodPlaces()[tx >= 92 ? 1 : 0] || mkFoodPlaces()[0]; // (the umbrellas in the colors of the restaurant nearer)
  const chair = (x, y, back) => {
    ctx.fillStyle = "rgba(30,20,10,0.18)"; mkEllipse(ctx, x, y + t * 0.12, t * 0.17, t * 0.06); ctx.fill();
    ctx.fillStyle = "#7a5230"; ctx.fillRect(x - t * 0.14, y - t * 0.04, 2.5, t * 0.16); ctx.fillRect(x + t * 0.14 - 2.5, y - t * 0.04, 2.5, t * 0.16);
    ctx.fillStyle = "#9a6a3e"; mkRoundRect(ctx, x - t * 0.16, y - t * 0.08, t * 0.32, t * 0.08, 2); ctx.fill();
    if (back) { ctx.fillStyle = "#8a5d35"; mkRoundRect(ctx, x - t * 0.16, y - t * 0.4, t * 0.32, t * 0.1, 2); ctx.fill(); ctx.fillRect(x - t * 0.15, y - t * 0.36, 2.5, t * 0.3); ctx.fillRect(x + t * 0.15 - 2.5, y - t * 0.36, 2.5, t * 0.3); }
  };
  // the chair behind the table, the umbrella's pole, and whoever sits there (facing me: the table hides their legs)
  chair(cx, cy - t * 0.36, true);
  const uy = cy - t * 1.45;
  if (D.umbrella) { ctx.fillStyle = "#6b5a4a"; ctx.fillRect(cx - 1.5, uy, 3, t * 1.35); }
  mkDrawDiner(ctx, D.n, cx, cy - t * 0.04, "down");
  // the table
  ctx.fillStyle = "rgba(30,20,10,0.22)"; mkEllipse(ctx, cx, cy + t * 0.32, t * 0.4, t * 0.11); ctx.fill();
  ctx.fillStyle = "#5a4a3a"; ctx.fillRect(cx - 2, cy - t * 0.05, 4, t * 0.36); ctx.fillRect(cx - t * 0.15, cy + t * 0.29, t * 0.3, 3);
  ctx.fillStyle = mkmMix(P.awning[0], "#000000", 0.25); mkEllipse(ctx, cx, cy - t * 0.04, t * 0.46, t * 0.19); ctx.fill();
  ctx.fillStyle = "#ffffff"; mkEllipse(ctx, cx, cy - t * 0.08, t * 0.46, t * 0.18); ctx.fill();
  ctx.fillStyle = P.awning[0]; ctx.globalAlpha = 0.35; mkEllipse(ctx, cx, cy - t * 0.08, t * 0.32, t * 0.11); ctx.fill(); ctx.globalAlpha = 1;
  // plates (with food) in front of the people sitting there, a glass, a little pot of za'atar
  const plate = (x, y, f) => {
    ctx.fillStyle = "#f6f2ea"; mkEllipse(ctx, x, y, t * 0.1, t * 0.045); ctx.fill();
    ctx.strokeStyle = "#d8d0c0"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = ["#e0c890", "#c8503a", "#8aa84a", "#d8a040"][Math.floor(f * 4)]; mkEllipse(ctx, x, y - 1, t * 0.055, t * 0.025); ctx.fill();
  };
  if (D.n && D.served !== false) plate(cx - t * 0.05, cy - t * 0.15, D.food[0]);
  if (D.s) plate(cx + t * 0.06, cy - t * 0.03, D.food[1]);
  ctx.fillStyle = "rgba(200,230,240,0.85)"; ctx.fillRect(cx + t * 0.2, cy - t * 0.17, t * 0.05, t * 0.08);
  ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.fillRect(cx + t * 0.2, cy - t * 0.17, t * 0.05, 1.5);
  // the chair in front, and whoever sits on it (their back to me)
  chair(cx, cy + t * 0.42, false);
  mkDrawDiner(ctx, D.s, cx, cy + t * 0.5, "up");
  // the umbrella's top
  if (D.umbrella) {
    const r = t * 0.72, n = 8;
    for (let k = 0; k < n; k++) {
      const a0 = Math.PI + (k / n) * Math.PI, a1 = Math.PI + ((k + 1) / n) * Math.PI;
      ctx.fillStyle = P.awning[k % 2];
      ctx.beginPath(); ctx.moveTo(cx, uy - t * 0.18);
      ctx.lineTo(cx + Math.cos(a0) * r, uy + t * 0.1 + Math.sin(a0) * -t * 0.02);
      ctx.lineTo(cx + Math.cos(a1) * r, uy + t * 0.1 + Math.sin(a1) * -t * 0.02);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - r, uy + t * 0.1); ctx.lineTo(cx, uy - t * 0.18); ctx.lineTo(cx + r, uy + t * 0.1); ctx.stroke();
    ctx.fillStyle = "#6b5a4a"; mkEllipse(ctx, cx, uy - t * 0.19, 3, 3); ctx.fill();
  }
}
// The waiter on the terrace: walks from the door between the tables and back, a tray in hand.
const MK_FOOD_WAITER_LOOK = { g: "m", age: "teen", skin: "s2", hair: "curly", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#ffffff", apron: "#2b2b2b", extra: "none" };
const MK_FOOD_WAITER = [[89.5, 20.4], [92.5, 20.4], [92.5, 22.7], [95.5, 22.7], [95.5, 25.6], [98.5, 25.6]]; // (2026-12-24k: the terrace moved up)
function mkFoodWaiterAt(time) {
  const pts = MK_FOOD_WAITER, legs = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); legs.push(l); total += l; }
  const speed = 1.1, pause = 2, cycle = (total / speed + pause) * 2;
  let u = time % cycle, back = false;
  if (u > cycle / 2) { u -= cycle / 2; back = true; }
  const moving = u < total / speed;
  let d = Math.min(total, u * speed);
  if (back) d = total - d;
  let i = 0;
  while (i < legs.length - 1 && d > legs[i]) { d -= legs[i]; i++; }
  const a = pts[i], b = pts[i + 1], f = legs[i] ? Math.min(1, d / legs[i]) : 0;
  const dx = (b[0] - a[0]) * (back ? -1 : 1), dy = (b[1] - a[1]) * (back ? -1 : 1);
  const dir = !moving ? "down" : Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
  return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, dir, step: moving ? time * 1.8 : null };
}
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  if (!mk.zone) return;
  const t = MK.tile;
  for (const p of mk.zone.points) {
    if (p.kind !== "food" || !p.front) continue;
    const P = mkFoodPlace(p.place);
    if (!P) continue;
    sprites.push({ y: (p.box[1] + p.box[3]) * t - 1, draw: () => { try { mkDrawFoodFront(ctx, p, P); } catch (error) { reportProblem(error, "market food front"); } } });
  }
  const tables = mk.zone.foodTables;
  if (!tables || !mkFoodPlaces().length) return;
  tables.forEach(([tx, ty], i) => sprites.push({ y: (ty + 1) * t + t * 0.05, draw: () => { try { mkDrawFoodTable(ctx, tx, ty, i); } catch (error) { reportProblem(error, "market food table"); } } }));
  if (typeof mkWaiterOn === "function" && mkWaiterOn()) return; // (I am the waiter now: market-waiter.js)
  const w = mkFoodWaiterAt(mk.time || 0);
  sprites.push({ y: w.y * t, draw: () => {
    try {
      mkDrawWalker(ctx, w.x * t, w.y * t, t * 0.95, MK_FOOD_WAITER_LOOK, w.dir, w.step);
      const hx = w.x * t + (w.dir === "left" ? -t * 0.22 : t * 0.22), hy = w.y * t - t * 0.62;
      ctx.fillStyle = "#c9ced6"; mkEllipse(ctx, hx, hy, t * 0.16, t * 0.05); ctx.fill();
      ctx.fillStyle = "#f6f2ea"; mkEllipse(ctx, hx - 2, hy - 3, t * 0.08, t * 0.035); ctx.fill();
      ctx.fillStyle = "#e0c890"; mkEllipse(ctx, hx - 2, hy - 4, t * 0.045, t * 0.02); ctx.fill();
    } catch (error) { reportProblem(error, "market food waiter"); }
  } });
});
// The sign over a restaurant's door in town (other countries), like the barber's there.
MK_OVER_EXTRAS.push((ctx) => {
  if (!mk.zone) return;
  const t = MK.tile;
  for (const p of mk.zone.points) {
    if (p.kind !== "food" || p.front) continue;
    const P = mkFoodPlace(p.place);
    if (!P) continue;
    mkDrawShopSign(ctx, (p.box[0] + p.box[2] / 2) * t, p.box[1] * t + t * 0.15, `${P.icon} ${P.sign}`, P.color);
  }
});

// ---------- Finding a restaurant when hungry ----------

// In the 🍎 panel (market-needs.js mkOpenFood): a row that shows the way to a restaurant.
function mkFoodPlaceRow(body) {
  if (!mkFoodPlaces().length || typeof mkGuideZoneOf !== "function") return;
  const zid = mkGuideZoneOf("food");
  if (!zid) return;
  const p = mkNode("p", "mk-panel-sub");
  setBilingual(p, `🍽️ Or eat a real meal at a restaurant (from ${mkDigits(mkFoodCheapest())}): it fills you up much more!`, `🍽️ אוֹ אוֹכְלִים אֲרוּחָה אֲמִתִּית בְּמִסְעָדָה (מ-${mkDigits(mkFoodCheapest())}): הִיא מְמַלֵּאת הַרְבֵּה יוֹתֵר!`);
  const go = mkNode("button", "mk-btn"); go.type = "button";
  setBilingual(go, "🧭 Show me a restaurant", "🧭 הַרְאוּ לִי מִסְעָדָה");
  go.addEventListener("click", () => { playSound("tick", 0.6); mkGuideGo(zid, "@food"); });
  body.append(p, go);
}

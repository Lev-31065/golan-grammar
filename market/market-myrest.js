// market-myrest.js — MARKET TRADERS: MY OWN RESTAURANT (2026-12-26c). Written by Claude.
// Daniel 2026-12-26: "your own restaurant, where you buy ingredients, set the prices and hire workers" + "I should also
// have to buy a place."
//
// • Two empty places for sale in every country (market-map.js MKM_FOOD_ROW: my1 small, my2 big), a 🏷️ sign on them.
//   Walk in = the seller offers it (a talk in the language you learn). You pay ONCE (no rent) and it's yours; one
//   restaurant per country. You can sell it back (MK_REST.back of the price).
// • Inside: the row at the bottom has 🚪 Exit, 📋 My restaurant (the panel: menu and prices, ingredients, workers, name
//   and color, sell) and ▶️ Open (serve customers myself).
// • Ingredients: a supplier brings boxes (MK_REST.box portions each), you ask for them in the language you learn. A dish
//   uses one portion of each thing in its recipe (MK_FOOD_RECIPES). Nothing left = the dish is off the menu.
// • ▶️ Open = MK_REST.guests customers: greet, take the order (like a waiter), cook it (like a cook), serve it, say the
//   price. Each customer pays the menu's prices + a tip. A price that is too high: they leave. Good service = ⭐ stars:
//   customers pay more, give bigger tips. A hired waiter / cook does their part for me.
// • With a cook AND a waiter it also sells while I'm not serving, and while the game is closed (up to MK_REST.away
//   hours); each keeps a share, the rest waits in the till 💰.
// • Saved: s.rest = { id, name, color, menu: { dish: price factor }, pantry: { ingredient: portions }, staff: { cook,
//   wait }, rep, till, sold, earned, at }. Other players visit it through market-players.js.
// • The scenes: kind "rest" (the seller, the supplier) and kind "work" with mine: true (serving; it borrows the waiter's
//   and the cook's games of market-work.js, but never pays wages: paid is true from the start).

const MK_REST = {
  price: { my1: 2000, my2: 4500 }, // buying it, once (shekels: mkLocal)
  dishes: { my1: 4, my2: 7 },      // how many dishes on the menu
  every: { my1: 6, my2: 4 },       // minutes between two customers while the workers run it
  back: 0.6,                       // selling it back: this share of the price
  box: 6, most: 60,                // portions in a box; the kitchen has room for this many of each thing
  guests: 5, hunger: 6, tip: 5,    // ▶️ Open: customers, 🍎 it costs me, a tip (shekels)
  stars: [3, 10, 25, 50, 90],      // happy customers for ⭐ 1 … 5
  step: 0.1, low: 0.5, high: 2,    // the price: × the usual one
  away: 8,                         // hours the workers go on while the game is closed
};
// A box of an ingredient (shekels); everything else costs MK_REST_BOX.
const MK_REST_BOX = 9;
const MK_REST_COST = { water: 2, salt: 3, sugar: 5, flour: 6, onion: 6, potato: 7, carrot: 6, lemon: 7, garlic: 6, tortilla: 7, pita: 8, soda: 5, rice: 8, milk: 8, meat: 34, fish: 32, turkey: 28, chicken: 24, sausage: 22, cheese: 18, butter: 13, coffee: 16, avocado: 16, oil: 14, syrup: 16, strawberry: 14, pineapple: 14 };
const MK_REST_KINDS = { fresh: { icon: "🌱", cut: 0.08, tip: 0.4 }, steady: { icon: "🙂", cut: 0.13, tip: 0.7 }, star: { icon: "⭐", cut: 0.19, tip: 1.2 } };
const MK_REST_SIGN = { he: "לִמְכִירָה", es: "Se vende", en: "For sale", de: "Zu verkaufen" };
// Names to choose from: [learned, its translation].
const MK_REST_NAMES = {
  il: [["הַמִּטְבָּח שֶׁלִּי", "My Kitchen"], ["הַסִּיר הַגָּדוֹל", "The Big Pot"], ["הַפִּינָּה הַטְּעִימָה", "The Tasty Corner"], ["שׁוּלְחָן לִשְׁנַיִם", "Table for Two"], ["הַכַּף וְהַמַּזְלֵג", "Spoon and Fork"]],
  mx: [["Mi Cocina", "My Kitchen"], ["La Olla Grande", "The Big Pot"], ["El Rincón Rico", "The Tasty Corner"], ["Mesa para Dos", "Table for Two"], ["La Cuchara Feliz", "The Happy Spoon"]],
  us: [["My Kitchen", "הַמִּטְבָּח שֶׁלִּי"], ["The Big Pot", "הַסִּיר הַגָּדוֹל"], ["The Tasty Corner", "הַפִּינָּה הַטְּעִימָה"], ["Table for Two", "שׁוּלְחָן לִשְׁנַיִם"], ["The Happy Spoon", "הַכַּף הַשְּׂמֵחָה"]],
  de: [["Meine Küche", "הַמִּטְבָּח שֶׁלִּי"], ["Der große Topf", "הַסִּיר הַגָּדוֹל"], ["Die leckere Ecke", "הַפִּינָּה הַטְּעִימָה"], ["Tisch für zwei", "שׁוּלְחָן לִשְׁנַיִם"], ["Zum frohen Löffel", "הַכַּף הַשְּׂמֵחָה"]],
};
// The colors to choose from: [sign, awning, wall top, wall bottom].
const MK_REST_COLORS = [["#b5502a", "#e07a3f", "#fbe9d6", "#efcba4"], ["#2a6f9a", "#3f93c4", "#e6f1f7", "#bcd7e6"], ["#2f7d4f", "#46a56b", "#e8f4e6", "#c2dfbf"], ["#8a2f5a", "#c2527f", "#f9e8ef", "#e8c0d0"], ["#5b4a9a", "#7d6bc4", "#eeeaf8", "#cdc4e6"], ["#a8841a", "#e0b43c", "#fbf4dc", "#ecdca4"]];
const MK_REST_AGENT = { g: "f", age: "adult", skin: "s3", hair: "bun", hairColor: "brown", beard: "none", hat: "none", glasses: true, shirt: "#264653", apron: "none", extra: "necklace" };
const MK_REST_SUPPLIER = { g: "m", age: "adult", skin: "s4", hair: "short", hairColor: "black", beard: "short", hat: "cap", glasses: false, shirt: "#2a9d8f", apron: "none", extra: "none" };

// What people say: [the learned language, its translation, the learned language said to / by a girl].
const MK_REST_SAY = {
  sellHi: { he: ["שָׁלוֹם! הַמָּקוֹם הַזֶּה לִמְכִירָה. רוֹצֶה לִפְתּוֹחַ מִסְעָדָה?", "Hello! This place is for sale. Do you want to open a restaurant?", "שָׁלוֹם! הַמָּקוֹם הַזֶּה לִמְכִירָה. רוֹצָה לִפְתּוֹחַ מִסְעָדָה?"], es: ["¡Hola! Este local está en venta. ¿Quieres abrir un restaurante?", "Hello! This place is for sale. Do you want to open a restaurant?"], en: ["Hello! This place is for sale. Do you want to open a restaurant?", "שלום! המקום הזה למכירה. בא לך לפתוח מסעדה?"], de: ["Hallo! Dieses Lokal ist zu verkaufen. Möchtest du ein Restaurant eröffnen?", "שלום! המקום הזה למכירה. בא לך לפתוח מסעדה?"] },
  howMuch: { he: ["כַּמָּה עוֹלֶה הַמָּקוֹם?", "How much does the place cost?"], es: ["¿Cuánto cuesta el local?", "How much does the place cost?"], en: ["How much does the place cost?", "כמה עולה המקום?"], de: ["Was kostet das Lokal?", "כמה עולה המקום?"] },
  sellPrice: { he: ["הוּא עוֹלֶה {price}.", "It costs {price}."], es: ["Cuesta {price}.", "It costs {price}."], en: ["It costs {price}.", "הוא עולה {price}."], de: ["Es kostet {price}.", "הוא עולה {price}."] },
  buyIt: { he: ["אֲנִי קוֹנֶה אֶת הַמָּקוֹם!", "I'm buying the place!", "אֲנִי קוֹנָה אֶת הַמָּקוֹם!"], es: ["¡Compro el local!", "I'm buying the place!"], en: ["I'm buying the place!", "אני קונה את המקום!"], de: ["Ich kaufe das Lokal!", "אני קונה את המקום!"] },
  sellPoor: { he: ["אֵין לְךָ עֲדַיִין מַסְפִּיק כֶּסֶף. הַמָּקוֹם יְחַכֶּה לְךָ!", "You don't have enough money yet. The place will wait for you!", "אֵין לָךְ עֲדַיִין מַסְפִּיק כֶּסֶף. הַמָּקוֹם יְחַכֶּה לָךְ!"], es: ["Todavía no te alcanza el dinero. ¡El local te espera!", "You don't have enough money yet. The place will wait for you!"], en: ["You don't have enough money yet. The place will wait for you!", "עוד אין לך מספיק כסף. המקום יחכה לך!"], de: ["Du hast noch nicht genug Geld. Das Lokal wartet auf dich!", "עוד אין לך מספיק כסף. המקום יחכה לך!"] },
  sellOne: { he: ["כְּבָר יֵשׁ לְךָ מִסְעָדָה! קוֹדֶם תִּמְכּוֹר אוֹתָהּ.", "You already have a restaurant! Sell it first.", "כְּבָר יֵשׁ לָךְ מִסְעָדָה! קוֹדֶם תִּמְכְּרִי אוֹתָהּ."], es: ["¡Ya tienes un restaurante! Primero véndelo.", "You already have a restaurant! Sell it first."], en: ["You already have a restaurant! Sell it first.", "כבר יש לך מסעדה! קודם מוכרים אותה."], de: ["Du hast schon ein Restaurant! Verkauf es zuerst.", "כבר יש לך מסעדה! קודם מוכרים אותה."] },
  keys: { he: ["מַזָּל טוֹב! הִנֵּה הַמַּפְתְּחוֹת שֶׁלְּךָ.", "Congratulations! Here are your keys.", "מַזָּל טוֹב! הִנֵּה הַמַּפְתְּחוֹת שֶׁלָּךְ."], es: ["¡Felicidades! Aquí tienes las llaves.", "Congratulations! Here are the keys."], en: ["Congratulations! Here are your keys.", "מזל טוב! הנה המפתחות שלך."], de: ["Herzlichen Glückwunsch! Hier sind deine Schlüssel.", "מזל טוב! הנה המפתחות שלך."] },
  supHi: { he: ["שָׁלוֹם! מָה הַמִּטְבָּח צָרִיךְ הַיּוֹם?", "Hello! What does the kitchen need today?"], es: ["¡Hola! ¿Qué necesita la cocina hoy?", "Hello! What does the kitchen need today?"], en: ["Hello! What does the kitchen need today?", "שלום! מה המטבח צריך היום?"], de: ["Hallo! Was braucht die Küche heute?", "שלום! מה המטבח צריך היום?"] },
  supNeed: { he: ["אֲנִי צָרִיךְ {item}, בְּבַקָּשָׁה.", "I need {item}, please.", "אֲנִי צְרִיכָה {item}, בְּבַקָּשָׁה."], es: ["Necesito {item}, por favor.", "I need {item}, please."], en: ["I need {item}, please.", "אני צריך {item}, בבקשה."], de: ["Ich brauche {item}, bitte.", "אני צריך {item}, בבקשה."] },
  supAll: { he: ["אֲנִי צָרִיךְ אֶת כָּל הָרְשִׁימָה, בְּבַקָּשָׁה.", "I need the whole list, please.", "אֲנִי צְרִיכָה אֶת כָּל הָרְשִׁימָה, בְּבַקָּשָׁה."], es: ["Necesito toda la lista, por favor.", "I need the whole list, please."], en: ["I need the whole list, please.", "אני צריך את כל הרשימה, בבקשה."], de: ["Ich brauche die ganze Liste, bitte.", "אני צריך את כל הרשימה, בבקשה."] },
  supHere: { he: ["הִנֵּה, הַכֹּל טָרִי! זֶה עוֹלֶה {price}.", "Here you go, everything's fresh! That's {price}."], es: ["¡Aquí tienes, todo fresco! Son {price}.", "Here you go, everything's fresh! That's {price}."], en: ["Here you go, nice and fresh! That's {price}.", "הנה, הכול טרי! זה עולה {price}."], de: ["Bitte schön, alles frisch! Das kostet {price}.", "הנה, הכול טרי! זה עולה {price}."] },
  supFull: { he: ["אֵין יוֹתֵר מָקוֹם בַּמִּטְבָּח שֶׁלְּךָ!", "There's no more room in your kitchen!", "אֵין יוֹתֵר מָקוֹם בַּמִּטְבָּח שֶׁלָּךְ!"], es: ["¡Ya no cabe más en tu cocina!", "There's no more room in your kitchen!"], en: ["There's no more room in your kitchen!", "אין יותר מקום במטבח שלך!"], de: ["In deiner Küche ist kein Platz mehr!", "אין יותר מקום במטבח שלך!"] },
  custDear: { he: ["אוֹי, זֶה יָקָר מִדַּי בִּשְׁבִילִי. לְהִתְרָאוֹת!", "Oh, that's too expensive for me. Bye!"], es: ["Ay, es demasiado caro para mí. ¡Adiós!", "Oh, that's too expensive for me. Bye!"], en: ["Oh, that's too expensive for me. Bye!", "אוי, זה יקר מדי בשבילי. ביי!"], de: ["Oh, das ist mir zu teuer. Tschüss!", "אוי, זה יקר מדי בשבילי. ביי!"] },
  custPrice: { he: ["הָיָה טָעִים מְאוֹד! כַּמָּה זֶה עוֹלֶה?", "It was very tasty! How much is it?"], es: ["¡Estuvo muy rico! ¿Cuánto es?", "It was very tasty! How much is it?"], en: ["That was delicious! How much is it?", "היה טעים מאוד! כמה זה עולה?"], de: ["Das war sehr lecker! Was macht das?", "היה טעים מאוד! כמה זה עולה?"] },
  iPrice: { he: ["זֶה {price}, בְּבַקָּשָׁה.", "That's {price}, please."], es: ["Son {price}, por favor.", "That's {price}, please."], en: ["That's {price}, please.", "זה {price}, בבקשה."], de: ["Das macht {price}, bitte.", "זה {price}, בבקשה."] },
  custNo: { he: ["רֶגַע, זֶה לֹא הַמְּחִיר שֶׁבַּתַּפְרִיט.", "Wait, that's not the price on the menu."], es: ["Un momento, ese no es el precio del menú.", "Wait, that's not the price on the menu."], en: ["Wait, that's not the price on the menu.", "רגע, זה לא המחיר שבתפריט."], de: ["Moment, das ist nicht der Preis auf der Karte.", "רגע, זה לא המחיר שבתפריט."] },
  custPay: { he: ["בְּבַקָּשָׁה, וְתוֹדָה רַבָּה!", "Here you are, and thank you very much!"], es: ["Aquí tiene, ¡muchas gracias!", "Here you are, thank you very much!"], en: ["Here you are. Thank you so much!", "בבקשה, ותודה רבה!"], de: ["Bitte schön, und vielen Dank!", "בבקשה, ותודה רבה!"] },
  // someone who wants to work for me
  cook: { he: ["אֲנִי מְבַשֵּׁל כְּבָר עֶשֶׂר שָׁנִים.", "I've been cooking for ten years.", "אֲנִי מְבַשֶּׁלֶת כְּבָר עֶשֶׂר שָׁנִים."], es: ["Llevo diez años cocinando.", "I've been cooking for ten years."], en: ["I've been cooking for ten years.", "אני מבשל כבר עשר שנים.", null, "אני מבשלת כבר עשר שנים."], de: ["Ich koche seit zehn Jahren.", "אני מבשל כבר עשר שנים.", null, "אני מבשלת כבר עשר שנים."] },
  cookStar: { he: ["כּוּלָּם אוֹהֲבִים אֶת הָאוֹכֶל שֶׁלִּי!", "Everyone loves my food!"], es: ["¡A todos les encanta mi comida!", "Everyone loves my food!"], en: ["Everyone loves my food!", "כולם אוהבים את האוכל שלי!"], de: ["Alle lieben mein Essen!", "כולם אוהבים את האוכל שלי!"] },
  wait: { he: ["אֲנִי אוֹהֵב לַעֲבוֹד עִם אֲנָשִׁים.", "I like working with people.", "אֲנִי אוֹהֶבֶת לַעֲבוֹד עִם אֲנָשִׁים."], es: ["Me gusta trabajar con la gente.", "I like working with people."], en: ["I like working with people.", "אני אוהב לעבוד עם אנשים.", null, "אני אוהבת לעבוד עם אנשים."], de: ["Ich arbeite gern mit Menschen.", "אני אוהב לעבוד עם אנשים.", null, "אני אוהבת לעבוד עם אנשים."] },
  waitStar: { he: ["הַלָּקוֹחוֹת תָּמִיד חוֹזְרִים אֵלַי!", "The customers always come back to me!"], es: ["¡Los clientes siempre vuelven conmigo!", "The customers always come back to me!"], en: ["The customers always come back to me!", "הלקוחות תמיד חוזרים אליי!"], de: ["Die Gäste kommen immer wieder zu mir!", "הלקוחות תמיד חוזרים אליי!"] },
  hiredOk: { he: ["תּוֹדָה! אֲנִי מַתְחִיל עַכְשָׁיו.", "Thank you! I'm starting now.", "תּוֹדָה! אֲנִי מַתְחִילָה עַכְשָׁיו."], es: ["¡Gracias! Empiezo ahora mismo.", "Thank you! I'm starting right now."], en: ["Thank you! I'm starting right now.", "תודה! אני מתחיל עכשיו."], de: ["Danke! Ich fange sofort an.", "תודה! אני מתחיל עכשיו."] },
};
function mkRestLine(key, v = {}) {
  const row = MK_REST_SAY[key][mkLang()] || MK_REST_SAY[key].en;
  const fem = v.fem !== undefined ? v.fem : typeof myGender !== "undefined" && myGender === "f";
  let t = fem && row[2] ? row[2] : row[0], n = fem && row[3] ? row[3] : row[1];
  if (v.price !== undefined) { t = t.split("{price}").join(mkWords(v.price, mk.country)); n = n.split("{price}").join(mkDigits(v.price)); }
  if (v.item) { t = t.split("{item}").join(v.item.t); n = n.split("{item}").join(v.item.n); }
  return { t, n };
}

// ---------- My restaurant (saved) ----------

function mkRest() {
  const r = mkSave().rest;
  if (!r || typeof r !== "object" || !MK_REST.price[r.id]) return null;
  for (const k of ["menu", "pantry", "staff"]) if (!r[k] || typeof r[k] !== "object") r[k] = {};
  for (const k of ["rep", "till", "sold", "earned"]) if (typeof r[k] !== "number") r[k] = 0;
  if (typeof r.at !== "number") r.at = Date.now();
  return r;
}
function mkRestHas(role) { const r = mkRest(); return Boolean(r && r.staff[role]); }
function mkRestRuns() { return mkRestHas("cook") && mkRestHas("wait"); }
function mkRestStars() { const r = mkRest(); return r ? MK_REST.stars.filter((n) => r.rep >= n).length : 0; }
function mkRestCost(id) { return mkLocal(MK_REST.price[id]); }
// Every dish of this country's restaurants that I can cook: id → the dish (market-food.js).
function mkRestDishes() {
  const book = MK_FOOD_RECIPES[mk.country] || {}, out = new Map();
  for (const P of mkFoodPlaces()) for (const d of P.menu) if (book[d.id] && !out.has(d.id)) out.set(d.id, d);
  return out;
}
function mkRestUsual(id) { const d = mkRestDishes().get(id); return d ? mkLocal(d.price) : 1; }
function mkRestPrice(id) { const r = mkRest(); return Math.max(1, Math.round(mkRestUsual(id) * ((r && r.menu[id]) || 1))); }
function mkRestBox(id) { return mkLocal((MK_REST_COST[id] || MK_REST_BOX) * 1.7); }
function mkRestRecipe(id) { return MK_FOOD_RECIPES[mk.country][id] || []; }
// What a dish costs me to make (one portion of each thing).
function mkRestMakes(id) { return Math.max(1, Math.round(mkRestRecipe(id).reduce((a, i) => a + mkRestBox(i), 0) / MK_REST.box)); }
// How many of a dish the kitchen can still make.
function mkRestLeft(id) { const r = mkRest(); return r ? Math.min(...mkRestRecipe(id).map((i) => r.pantry[i] || 0)) : 0; }
function mkRestReady() { const r = mkRest(); return r ? Object.keys(r.menu).filter((id) => mkRestDishes().has(id) && mkRestLeft(id) > 0) : []; }
function mkRestUse(id) { const r = mkRest(); for (const i of mkRestRecipe(id)) r.pantry[i] = Math.max(0, (r.pantry[i] || 0) - 1); }
// Everything the menu needs, what is running out first.
function mkRestNeeds() {
  const r = mkRest(), set = new Set();
  for (const id of Object.keys(r.menu)) for (const i of mkRestRecipe(id)) set.add(i);
  return [...set].sort((a, b) => (r.pantry[a] || 0) - (r.pantry[b] || 0));
}
function mkRestShort() { const r = mkRest(); return mkRestNeeds().filter((i) => (r.pantry[i] || 0) < MK_REST.box); }

// The restaurant as a place, like the ones of MK_FOOD_PLACES (one object per place, filled in again when I change it).
const mkRestPlaces = new Map();
function mkRestP(id) {
  if (!MK_REST.price[id]) return null;
  const key = `${mk.country}:${id}`;
  if (!mkRestPlaces.has(key)) mkRestPlaces.set(key, { id, mine: true, icon: "🍽️", tile: "#8a5a32", menu: [] });
  const P = mkRestPlaces.get(key), r = mkRest(), my = r && r.id === id;
  const names = MK_REST_NAMES[mk.country] || MK_REST_NAMES.us, name = names[(my && r.name) || 0] || names[0];
  const [color, awning, w0, w1] = MK_REST_COLORS[(my && r.color) || 0] || MK_REST_COLORS[0];
  const all = mkRestDishes(), who = my ? r.staff.wait || r.staff.cook : null;
  Object.assign(P, { name, sign: name[0], color, awning: [awning, "#ffffff"], wall: [w0, w1], person: who ? { name: who.name, look: who.look } : null,
    menu: my ? Object.keys(r.menu).filter((d) => all.has(d)).map((d) => all.get(d)) : [] });
  return P;
}
// (my prices, not the usual ones; the same card after a change)
{
  const mkFoodDishBeforeRest = mkFoodDish;
  mkFoodDish = function (P, d) {
    if (!P.mine) return mkFoodDishBeforeRest(P, d);
    const x = mkFoodDishBeforeRest({ id: "mine" }, d);
    x.price = mkRestPrice(d.id);
    return x;
  };
  const mkIndoorOfBeforeRest = mkIndoorOf;
  mkIndoorOf = function (zoneId) {
    if (typeof zoneId === "string" && zoneId.startsWith("in-my")) { const key = zoneId.slice(3), P = mkRestP(key); if (P) return { key, kind: "food", place: key, P }; }
    return mkIndoorOfBeforeRest(zoneId);
  };
}
// After a change: the place is filled in again, and the room is painted again (its colors, the menu on its wall).
function mkRestRefresh() {
  const r = mkRest();
  for (const id of Object.keys(MK_REST.price)) { mkRestP(id); if (mk.zone.id !== `in-${id}`) delete mk.zones[`in-${id}`]; }
  mkStore();
  if (!r) return;
  const zid = `in-${r.id}`, here = mk.zone.id === zid;
  delete mk.zones[zid];
  if (here) mk.zone = mkZone(zid);
}

// ---------- On the map: the two fronts ----------

MK_ZONE_EXTRAS.push((z) => {
  if (z.id !== (z.country === "il" ? "market" : "town") || (z.country === "il" && !z.areas)) return;
  for (const [key, x, y] of MKM_FOOD_ROW[z.country] || []) {
    if (!MK_REST.price[key]) continue;
    z.points.push({ kind: "rest", rest: key, x: x + 2, y: y + 3, box: [x, y, 5, 3] });
    mkNoFindAt(z, x + 2, y + 3);
  }
});
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  for (const p of mk.zone.points) {
    if (p.kind !== "rest") continue;
    const [bx, by, bw, bh] = p.box;
    if (!((tx >= bx && tx < bx + bw && ty >= by - 1 && ty < by + bh) || (tx === p.x && ty === p.y))) continue;
    mkIndoorGo(p, p.rest);
    return true;
  }
  return false;
});
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  if (!mk.zone || mk.zone.indoor) return;
  const t = MK.tile, r = mkRest();
  for (const p of mk.zone.points) {
    if (p.kind !== "rest") continue;
    sprites.push({ y: (p.box[1] + p.box[3]) * t - 1, draw: () => {
      try {
        const my = r && r.id === p.rest, P = mkRestP(p.rest), wall = ["#f2e8d2", "#e3d3b0"];
        mkDrawShopFront(ctx, p, my ? { kind: "food", text: `⭐ ${P.sign}`, color: P.color, awning: P.awning, wall, P }
          : { kind: "food", text: `🏷️ ${MK_REST_SIGN[mkLang()] || MK_REST_SIGN.en}`, color: "#6b6f76", awning: ["#b9bcc2", "#eceef0"], wall, P, empty: true });
      } catch (error) { reportProblem(error, "market my restaurant front"); }
    } });
  }
});
MK_OVER_EXTRAS.push((ctx) => {
  if (!mk.zone || mk.zone.indoor) return;
  const t = MK.tile, r = mkRest();
  for (const p of mk.zone.points) {
    if (p.kind !== "rest") continue;
    const cx = (p.x + 0.5) * t, y = (p.box[1] - 0.9) * t;
    if (!r) mkDrawSaleSign(ctx, cx, y, mkRestCost(p.rest), MK_REST_SIGN[mkLang()] || MK_REST_SIGN.en);
    else if (r.id === p.rest && r.till > 0) mkRestTillSign(ctx, cx, y + t * 0.3, r.till);
  }
});
function mkRestTillSign(ctx, x, y, till) {
  const t = MK.tile, text = `💰 ${mkDigits(till)}`;
  ctx.save();
  ctx.font = `800 ${Math.round(t * 0.28)}px Rubik, "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = "ltr";
  const w = ctx.measureText(text).width + 18, h = t * 0.44, yy = y + Math.sin(mk.time * 3) * 2;
  ctx.fillStyle = "#fff8d6"; mkRoundRect(ctx, x - w / 2, yy - h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = "#d9a520"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#5a3e00"; ctx.fillText(text, x, yy + 1);
  ctx.restore();
}
// Nobody hired: a clipboard on the counter instead of a person (tap it = the panel).
function mkRestDrawDesk(ctx, k) {
  if (mk.scene) return;
  const t = MK.tile;
  ctx.save();
  ctx.font = `${Math.round(t * 0.62)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.fillText("📋", k.x * t, k.y * t + t * 0.02 + Math.sin(mk.time * 2.4) * 3);
  ctx.restore();
}
// Empty tables when nobody works there.
{
  let empty = false;
  const mkDrawFoodTableBeforeRest = mkDrawFoodTable;
  mkDrawFoodTable = function (ctx, tx, ty, i, P0, indoor) {
    empty = Boolean(P0 && (P0.player ? !P0.menu.length : P0.mine && !(mkRestRuns() && mkRestReady().length)));
    try { return mkDrawFoodTableBeforeRest(ctx, tx, ty, i, P0, indoor); } finally { empty = false; }
  };
  const mkFoodDinersAtBeforeRest = mkFoodDinersAt;
  mkFoodDinersAt = function (i) { return empty ? { n: null, s: null, umbrella: false, food: [0, 0] } : mkFoodDinersAtBeforeRest(i); };
}

// ---------- Going in: mine, or the seller ----------

{
  const mkIndoorEnterBeforeRest = mkIndoorEnter;
  mkIndoorEnter = function (zoneId) {
    const key = typeof zoneId === "string" && zoneId.startsWith("in-my") ? zoneId.slice(3) : null;
    if (!key || !MK_REST.price[key]) return mkIndoorEnterBeforeRest(zoneId);
    const r = mkRest();
    if (!r || r.id !== key) { mkRestOffer(key); return false; }
    if (!mkIndoorEnterBeforeRest(zoneId)) return false;
    mkRestTake();
    if (!Object.keys(r.pantry).length) mkHint("🧺 First buy ingredients: tap 📋 My restaurant.", "🧺 קוֹדֶם קוֹנִים מִצְרָכִים: לוֹחֲצִים עַל 📋 הַמִּסְעָדָה שֶׁלִּי.");
    return true;
  };
  // the counter = the panel; the kitchen's window = the ingredients
  const mkIndoorTalkHookBeforeRest = mkIndoorTalkHook;
  mkIndoorTalkHook = function (I) {
    if (I.P && I.P.mine) { mkRestPanel(); return true; }
    return mkIndoorTalkHookBeforeRest(I);
  };
  const mkIndoorPassTapBeforeRest = mkIndoorPassTap;
  mkIndoorPassTap = function (I) {
    if (I.P && I.P.mine) { mkRestSupplier(); return; }
    return mkIndoorPassTapBeforeRest(I);
  };
}
function mkRestScene(kind, person, title) {
  const sc = { kind: "rest", what: kind, place: title, person, mood: "happy", enterAt: performance.now(), talkUntil: 0, got: [] };
  mk.scene = sc;
  return sc;
}
// The seller at an empty place. (I stand in its doorway: one step back first.)
function mkRestOffer(id) {
  if (mk.busy || mk.scene) return;
  const p = mk.zone.points.find((q) => q.kind === "rest" && q.rest === id), t = MK.tile;
  if (p) { mk.me.x = (p.x + 0.5) * t; mk.me.y = (p.y + 0.5) * t; mk.me.path = []; mk.me.then = null; mk.me.dir = "up"; }
  mk.goal = null;
  const P = mkRestP(id), price = mkRestCost(id), sc = mkRestScene("sell", { id: "rest-agent", look: MK_REST_AGENT, name: ["…", "…"] }, P);
  const L = mkLang(), G = mkGlossLang() || L;
  mkOpenSceneShell(MK_REST_SIGN[L] || MK_REST_SIGN.en, MK_REST_SIGN[G] || "");
  const bye = { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) };
  if (mkRest()) {
    mkSay(mkRestLine("sellOne"), "calm");
    mkHintIn("🏷️ You can have one restaurant in each country. 📋 My restaurant → Sell.", "🏷️ אֶפְשָׁר מִסְעָדָה אַחַת בְּכָל מְדִינָה. 📋 הַמִּסְעָדָה שֶׁלִּי ← מְכִירָה.");
    mkActions([bye]);
    return;
  }
  mkSay(mkRestLine("sellHi"), "happy");
  mkHintIn(`🏷️ Room for ${MK_REST.dishes[id]} dishes on the menu. You pay once, and it's yours.`, `🏷️ מָקוֹם לְ-${MK_REST.dishes[id]} מָנוֹת בַּתַּפְרִיט. מְשַׁלְּמִים פַּעַם אַחַת, וְזֶה שֶׁלָּכֶם.`);
  const ask = mkRestLine("howMuch");
  mkActions([{ line: ask, cls: "mk-good-act", go: () => {
    mkActions([]);
    mkISay(ask);
    mkLater(1.4, () => {
      if (mk.scene !== sc) return;
      mkSay(mkRestLine("sellPrice", { price }), "happy");
      const have = mkSave().money, buy = mkRestLine("buyIt");
      if (have < price) mkHintIn(`🏷️ It costs ${mkDigits(price)}. You need ${mkDigits(price - have)} more: work in a restaurant or sell at the market.`, `🏷️ זֶה עוֹלֶה ${mkDigits(price)}. חֲסֵרִים עוֹד ${mkDigits(price - have)}: עוֹבְדִים בְּמִסְעָדָה אוֹ מוֹכְרִים בַּשּׁוּק.`);
      else mkHintIn(`🔑 You have ${mkDigits(have)}. Buy it for ${mkDigits(price)}?`, `🔑 יֵשׁ לָכֶם ${mkDigits(have)}. קוֹנִים בְּ-${mkDigits(price)}?`);
      mkActions([{ line: buy, cls: "mk-good-act", go: () => {
        mkActions([]);
        mkISay(buy);
        mkLater(1.3, () => {
          if (mk.scene !== sc) return;
          if (mkSave().money < price) { mkSay(mkRestLine("sellPoor"), "calm"); mkActions([bye]); return; }
          mkRestBuy(id, price);
          mkSay(mkRestLine("keys"), "laugh");
          mkHintIn("🎉 It's yours! Next: buy ingredients, then open.", "🎉 הַמָּקוֹם שֶׁלָּכֶם! עַכְשָׁיו קוֹנִים מִצְרָכִים, וְאָז פּוֹתְחִים.");
          mkActions([{ english: "🔑 Go in", hebrew: "🔑 נִכְנָסִים", cls: "mk-good-act", go: () => { mkCloseScene(true); mkIndoorEnter(`in-${id}`); } }]);
        });
      } }, bye]);
    });
  } }, bye]);
}
function mkRestBuy(id, price) {
  const s = mkSave(), all = [...mkRestDishes().values()];
  mkMoney(-price); s.stats.spent = (s.stats.spent || 0) + price;
  // a first menu: two easy dishes and a drink (change it in the panel)
  const foods = all.filter((d) => d.fill >= 25).sort((a, b) => mkRestMakes(a.id) - mkRestMakes(b.id)), drink = all.find((d) => d.fill < 10);
  const menu = {};
  for (const d of [foods[0], foods[1], drink]) if (d) menu[d.id] = 1;
  s.rest = { id, name: 0, color: 0, menu, pantry: {}, staff: {}, rep: 0, till: 0, sold: 0, earned: 0, at: Date.now(), since: Date.now() };
  playSound("win"); mkFloat(`🔑 −${mkDigits(price)}`);
  mkRestRefresh();
}

// ---------- 📋 The panel ----------

function mkRestHead(body, en, he) { const h = mkNode("h3", "mk-album-head"); setBilingual(h, en, he); body.append(h); return h; }
function mkRestTip(body, en, he, cls = "mk-panel-sub") { const p = mkNode("p", cls); setBilingual(p, en, he); body.append(p); return p; }
function mkRestBtn(box, en, he, go, cls = "mk-act") { const b = mkNode("button", cls); b.type = "button"; setBilingual(b, en, he); b.addEventListener("click", () => { try { go(b); } catch (error) { reportProblem(error, "market my restaurant"); } }); box.append(b); return b; }
function mkRestBack(body) { mkRestBtn(body, "↩️ Back", "↩️ חֲזָרָה", mkRestPanel, "mk-btn"); }
function mkRestInside() { const I = mkIndoorHere(); return Boolean(I && I.P && I.P.mine); }

function mkRestPanel() {
  const r = mkRest();
  if (!r || mk.scene) return;
  mkRestCatchUp();
  mkRestTake();
  const P = mkRestP(r.id), panel = mkPanel("📋", "My restaurant", "הַמִּסְעָדָה שֶׁלִּי"), body = panel.querySelector(".mk-panel-body");
  body.append(mkTwo(mkNode("h3", "mk-estate-name"), { t: P.name[0], n: P.name[1] }));
  const st = mkRestStars(), next = MK_REST.stars[st];
  body.append(mkNode("p", "mk-panel-sub", "⭐".repeat(st) + "☆".repeat(5 - st)));
  if (next) mkRestTip(body, `${next - r.rep} more happy customers for the next star.`, `עוֹד ${next - r.rep} לָקוֹחוֹת מְרוּצִּים לַכּוֹכָב הַבָּא.`);
  if (r.sold) mkRestTip(body, `Customers so far: ${r.sold}. Earned: ${mkDigits(r.earned)}.`, `לָקוֹחוֹת עַד עַכְשָׁיו: ${r.sold}. הִרְוַחְתֶּם: ${mkDigits(r.earned)}.`);
  const box = mkNode("div", "mk-home-menu"); body.append(box);
  const ready = mkRestReady().length, on = Object.keys(r.menu).length, short = mkRestShort().length;
  const add = (en, he, go, cls) => mkRestBtn(box, en, he, () => { mkClosePanel(); go(); }, "mk-act" + (cls ? " " + cls : ""));
  if (mkRestInside()) add(ready ? "▶️ Open for customers" : "▶️ Open (buy ingredients first)", ready ? "▶️ פּוֹתְחִים לַלָּקוֹחוֹת" : "▶️ פּוֹתְחִים (קוֹדֶם קוֹנִים מִצְרָכִים)", ready ? mkRestServe : mkRestSupplier, ready ? "mk-good-act" : "mk-quiet");
  if (mkRestInside() && ready) add("😋 Eat something", "😋 אוֹכְלִים מַשֶּׁהוּ", mkRestEat);
  add(short ? `🧺 Buy ingredients (${short} running out)` : "🧺 Buy ingredients", short ? `🧺 קוֹנִים מִצְרָכִים (${short} נִגְמָרִים)` : "🧺 קוֹנִים מִצְרָכִים", mkRestSupplier, ready ? "" : "mk-good-act");
  add(`🍽️ Menu and prices (${on}/${MK_REST.dishes[r.id]})`, `🍽️ תַּפְרִיט וּמְחִירִים (${on}/${MK_REST.dishes[r.id]})`, mkRestMenu);
  add(`🧑‍🍳 Workers (${Object.keys(r.staff).length}/2)`, `🧑‍🍳 הַצֶּוֶת (${Object.keys(r.staff).length}/2)`, mkRestStaff);
  add("🎨 Name and color", "🎨 שֵׁם וְצֶבַע", mkRestLooks);
  const back = Math.round(mkRestCost(r.id) * MK_REST.back);
  mkRestBtn(box, `🏷️ Sell the restaurant (${mkDigits(back)})`, `🏷️ מְכִירַת הַמִּסְעָדָה (${mkDigits(back)})`, (b) => {
    if (b.dataset.sure !== "1") { b.dataset.sure = "1"; setBilingual(b, "Sure? The menu, the workers and the food go too. Tap again.", "בָּטוּחַ? גַּם הַתַּפְרִיט, הָעוֹבְדִים וְהָאוֹכֶל הוֹלְכִים. לוֹחֲצִים שׁוּב."); return; }
    mkClosePanel();
    if (mkRestInside()) mkGoOut();
    mkMoney(back); mkSave().rest = null;
    mkRestRefresh(); playSound("score");
    mkHint(`🏷️ Sold for ${mkDigits(back)}.`, `🏷️ נִמְכַּר בְּ-${mkDigits(back)}.`);
  }, "mk-act mk-quiet");
  mkRestTip(body, mkRestRuns() ? "✅ Your cook and your waiter also serve customers while you're away, as long as there are ingredients." : "💡 With a cook and a waiter, the restaurant earns money also while you're away.",
    mkRestRuns() ? "✅ הַטַּבָּח וְהַמֶּלְצַר מְשָׁרְתִים לָקוֹחוֹת גַּם כְּשֶׁאַתֶּם לֹא שָׁם, כָּל עוֹד יֵשׁ מִצְרָכִים." : "💡 עִם טַבָּח וּמֶלְצַר, הַמִּסְעָדָה מַרְוִיחָה גַּם כְּשֶׁאַתֶּם לֹא שָׁם.", "mk-panel-tip");
}

// 😋 I eat in my own restaurant: no money, only the ingredients of one dish.
function mkRestEat() {
  const r = mkRest();
  if (!r || mk.scene) return;
  const panel = mkPanel("😋", "Eat something", "אוֹכְלִים מַשֶּׁהוּ"), body = panel.querySelector(".mk-panel-body"), P = mkRestP(r.id), all = mkRestDishes(), ids = mkRestReady();
  body.append(mkNeedBar("🍎", "Full", "שְׂבֵעִים", mkBody().food));
  if (!ids.length) mkRestTip(body, "🧺 The ingredients ran out.", "🧺 נִגְמְרוּ הַמִּצְרָכִים.");
  else {
    mkRestTip(body, "It's your kitchen: you don't pay, it only uses up ingredients.", "זֶה הַמִּטְבָּח שֶׁלָּכֶם: לֹא מְשַׁלְּמִים, רַק הַמִּצְרָכִים יוֹרְדִים.");
    const grid = mkNode("div", "mk-grid"); body.append(grid);
    for (const id of ids) {
      const d = mkFoodDish(P, all.get(id));
      grid.append(mkItemCard(d, `+${d.fill} 🍎`, () => {
        const b = mkBody();
        if (b.food >= MK_FOOD.full) { mkHint("😊 You're full! Come back when you're hungry.", "😊 אַתֶּם שְׂבֵעִים! חוֹזְרִים כְּשֶׁרְעֵבִים."); return; }
        mkRestUse(id);
        b.food = Math.min(100, b.food + d.fill); b.warned = 0;
        const s = mkSave(); s.stats.ate = (s.stats.ate || 0) + 1;
        mkStore(); mkShowNeeds(); playSound("item");
        mkRestEat();
        mkHint(`😋 Yum! You're ${Math.round(b.food)}% full now.`, `😋 טָעִים! עַכְשָׁו אַתֶּם שְׂבֵעִים ${Math.round(b.food)}%.`);
      }));
    }
  }
  mkRestBack(body);
}

// 🍽️ The menu: − price +, off the menu; below, what else I could cook.
function mkRestMenu() {
  const r = mkRest(), all = mkRestDishes(), most = MK_REST.dishes[r.id], P = mkRestP(r.id);
  const panel = mkPanel("🍽️", "Menu and prices", "תַּפְרִיט וּמְחִירִים"), body = panel.querySelector(".mk-panel-body");
  panel.classList.add("mk-wide");
  mkRestTip(body, "A higher price = more money, but some customers will leave. More ⭐ = they agree to pay more.", "מְחִיר גָּבוֹהַּ = יוֹתֵר כֶּסֶף, אֲבָל חֵלֶק מֵהַלָּקוֹחוֹת יֵלְכוּ. יוֹתֵר ⭐ = הֵם מַסְכִּימִים לְשַׁלֵּם יוֹתֵר.");
  const redo = () => { const y = body.scrollTop; mkRestRefresh(); mkRestMenu(); document.querySelector("#mk-panel .mk-panel-body").scrollTop = y; };
  for (const id of Object.keys(r.menu)) {
    const m = all.get(id);
    if (!m) continue;
    const d = mkFoodDish(P, m), row = mkNode("div", "mk-row mk-rest-row"), k = r.menu[id];
    row.append(mkItemPic(d, "mk-row-pic"));
    const mid = mkNode("div", "mk-row-mid");
    mid.append(mkTwo(mkNode("b"), { t: d.t, n: d.n }));
    const sub = mkNode("small", "mk-row-sub");
    const face = k > 1.45 ? "😠" : k > 1.15 ? "😐" : "🙂";
    setBilingual(sub, `${face} · costs ${mkDigits(mkRestMakes(id))} to make · enough for ${mkRestLeft(id)}`, `${face} · עוֹלֶה ${mkDigits(mkRestMakes(id))} לְהָכִין · מַסְפִּיק לְ-${mkRestLeft(id)}`);
    mid.append(sub);
    row.append(mid);
    const btns = mkNode("div", "mk-row-btns");
    const step = (by) => { const to = Math.round((k + by) * 10) / 10; if (to < MK_REST.low - 0.01 || to > MK_REST.high + 0.01) return; r.menu[id] = to; playSound("tick", 0.4); redo(); };
    const b = (text, go, label) => { const x = mkNode("button", "mk-chipbtn", text); x.type = "button"; x.setAttribute("aria-label", label); x.addEventListener("click", go); btns.append(x); };
    b("−", () => step(-MK_REST.step), "cheaper");
    btns.append(mkNode("b", "mk-rest-price", mkDigits(d.price)));
    b("+", () => step(MK_REST.step), "more expensive");
    b("✕", () => { if (Object.keys(r.menu).length < 2) return; delete r.menu[id]; playSound("click", 0.4); redo(); }, "off the menu");
    row.append(btns);
    body.append(row);
  }
  const more = [...all.values()].filter((d) => !r.menu[d.id]);
  if (Object.keys(r.menu).length >= most) mkRestTip(body, `The menu is full (${most} dishes). Take one off (✕) to add another.`, `הַתַּפְרִיט מָלֵא (${most} מָנוֹת). מוֹרִידִים אַחַת (✕) כְּדֵי לְהוֹסִיף.`);
  else if (more.length) {
    mkRestHead(body, "➕ Add a dish", "➕ מוֹסִיפִים מָנָה");
    const grid = mkNode("div", "mk-grid"); body.append(grid);
    for (const m of more) grid.append(mkItemCard(mkFoodDish(P, m), mkDigits(mkRestUsual(m.id)), () => { r.menu[m.id] = 1; playSound("item", 0.5); redo(); }));
  }
  mkRestBack(body);
}

// 🎨 The name and the color.
function mkRestLooks() {
  const r = mkRest(), panel = mkPanel("🎨", "Name and color", "שֵׁם וְצֶבַע"), body = panel.querySelector(".mk-panel-body");
  const set = (k, v) => { r[k] = v; playSound("tick", 0.5); mkRestRefresh(); mkRestLooks(); };
  const names = mkNode("div", "mk-chips"); body.append(names);
  (MK_REST_NAMES[mk.country] || MK_REST_NAMES.us).forEach((n, i) => {
    const b = mkNode("button", "mk-chipbtn" + (i === r.name ? " on" : "")); b.type = "button";
    mkTwo(b, { t: n[0], n: n[1] }); b.addEventListener("click", () => { mkSpeak(n[0]); set("name", i); }); names.append(b);
  });
  const cols = mkNode("div", "mk-chips"); body.append(cols);
  MK_REST_COLORS.forEach((c, i) => {
    const b = mkNode("button", "mk-rest-color" + (i === r.color ? " on" : "")); b.type = "button"; b.style.background = c[1]; b.setAttribute("aria-label", `color ${i + 1}`);
    b.addEventListener("click", () => set("color", i)); cols.append(b);
  });
  mkRestBack(body);
}

// 🧑‍🍳 The workers: a cook and a waiter.
function mkRestApplicants(role) {
  const names = MK_HIRE_NAMES[mk.country] || MK_HIRE_NAMES.us, rand = mkRand(`apply${mk.country}${role}${mkDay()}`), used = new Set();
  return ["fresh", "steady", "star"].map((kind) => {
    const look = mkRandomLook(rand), g = look.g, list = names[g].filter((n) => !used.has(n[0]));
    look.age = kind === "fresh" ? "teen" : "adult";
    if (look.hair === "bald" && kind === "fresh") look.hair = "short";
    if (look.hairColor === "gray") look.hairColor = "brown";
    const name = list[Math.floor(rand() * list.length)] || names[g][0]; used.add(name[0]);
    return { name, g, look, kind };
  });
}
function mkRestJob(role) { return mkJob(role === "cook" ? "cook" : "wait"); }
function mkRestStaff() {
  const r = mkRest(), panel = mkPanel("🧑‍🍳", "Workers", "הַצֶּוֶת"), body = panel.querySelector(".mk-panel-body");
  panel.classList.add("mk-wide");
  mkRestTip(body, "They keep a share of every sale. No other pay.", "הֵם מְקַבְּלִים חֵלֶק מִכָּל מְכִירָה. אֵין תַּשְׁלוּם נוֹסָף.");
  for (const role of ["cook", "wait"]) {
    const job = mkRestJob(role), w = r.staff[role];
    const h = mkNode("h3", "mk-album-head"); mkTwo(h, { t: `${job.icon} ${mkJobName(job, mkLang(), w && w.g === "f")}`, n: mkJobName(job, mkGlossLang() || mkLang(), w && w.g === "f") }); body.append(h);
    for (const a of w ? [w] : mkRestApplicants(role)) {
      const K = MK_REST_KINDS[a.kind], row = mkNode("div", "mk-row mk-hire-row");
      const img = mkNode("img", "mk-row-pic"); img.src = mkPortraitPic(a.look, `rest-${mk.country}${role}${a.name[0]}${a.kind}${JSON.stringify(a.look)}`); row.append(img);
      const mid = mkNode("div", "mk-row-mid");
      mid.append(mkTwo(mkNode("b"), { t: `${K.icon} ${a.name[0]}`, n: a.name[1] }));
      if (!w) {
        const line = a.kind === "fresh" ? mkHireLine("fresh", a.g) : mkRestLine(a.kind === "star" ? role + "Star" : role, { fem: a.g === "f" });
        const say = mkNode("button", "mk-hire-say"); say.type = "button";
        mkTwo(say, { t: `“${line.t}”`, n: line.n });
        say.addEventListener("click", () => mkSpeak(line.t, null, { look: a.look, id: "hire-" + a.name[0] }));
        mid.append(say);
      }
      const sub = mkNode("small", "mk-row-sub"), cut = Math.round(K.cut * 100);
      setBilingual(sub, { fresh: `Slow, small tips · keeps ${cut}%`, steady: `Good, nice tips · keeps ${cut}%`, star: `The best, big tips · keeps ${cut}%` }[a.kind],
        { fresh: `אִטִּי, טִיפִּים קְטַנִּים · הַחֵלֶק שֶׁלָּהֶם: ${cut}%`, steady: `עֲבוֹדָה טוֹבָה, טִיפִּים יָפִים · הַחֵלֶק שֶׁלָּהֶם: ${cut}%`, star: `הֲכִי טוֹב, טִיפִּים גְּדוֹלִים · הַחֵלֶק שֶׁלָּהֶם: ${cut}%` }[a.kind]);
      mid.append(sub);
      row.append(mid);
      const btns = mkNode("div", "mk-row-btns"); row.append(btns);
      if (w) mkRestBtn(btns, "👋 Let go", "👋 מְשַׁחְרְרִים", (b) => {
        if (b.dataset.sure !== "1") { b.dataset.sure = "1"; setBilingual(b, "Sure? Tap again", "בָּטוּחַ? לוֹחֲצִים שׁוּב"); return; }
        mkRestCatchUp(); delete r.staff[role]; mkRestRefresh(); mkRestStaff();
      }, "mk-chipbtn small");
      else mkRestBtn(btns, "🤝 Hire", "🤝 שׂוֹכְרִים", () => {
        r.staff[role] = a; r.at = Date.now();
        playSound("win", 0.6);
        mkSpeak(mkRestLine("hiredOk", { fem: a.g === "f" }).t, null, { look: a.look, id: "hire-" + a.name[0] });
        mkRestRefresh(); mkRestStaff();
      }, "mk-chipbtn on");
      body.append(row);
    }
  }
  mkRestBack(body);
}

// ---------- 🧺 The supplier ----------

function mkRestSupplier() {
  const r = mkRest();
  if (!r || mk.busy || mk.scene) return;
  const sc = mkRestScene("supply", { id: "rest-supplier", look: MK_REST_SUPPLIER, name: ["…", "…"] }, mkRestP(r.id));
  mkOpenSceneShell(sc.place.name[0], sc.place.name[1]);
  mkSay(mkRestLine("supHi"), "happy");
  mkRestSupplyShow(sc);
}
function mkRestSupplyShow(sc, id) {
  const r = mkRest();
  sc.pick = id || null;
  const list = sc.list || (sc.list = mkRestNeeds()); // (the same order while I shop)
  mkGoods(list.map(mkIngrItem), (it) => { if (!sc.wait) { playSound("click", 0.4); mkRestSupplyShow(sc, it.ingr); } }, { tag: (it) => `×${r.pantry[it.ingr] || 0}` });
  document.getElementById("mk-goods").classList.toggle("mk-tight", list.length === 6);
  for (const c of document.querySelectorAll("#mk-goods .mk-good")) c.classList.toggle("on", c.dataset.id === `ingr-${id}`);
  const short = mkRestShort(), acts = [];
  if (id) { const line = mkRestLine("supNeed", { item: mkIngrItem(id) }); acts.push({ line, cls: "mk-good-act", go: () => mkRestAsk(sc, line, [id]) }); }
  if (!id && short.length > 1) { const line = mkRestLine("supAll"); acts.push({ line, cls: "mk-good-act", go: () => mkRestAsk(sc, line, short) }); }
  acts.push({ english: sc.got.length ? "👋 Thanks, bye!" : "👋 Bye", hebrew: sc.got.length ? "👋 תּוֹדָה, לְהִתְרָאוֹת!" : "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) });
  mkActions(acts);
  if (id) mkHintIn(`🧺 A box of ${MK_REST.box}: ${mkDigits(mkRestBox(id))}. In your kitchen: ${r.pantry[id] || 0}.`, `🧺 אַרְגָּז שֶׁל ${MK_REST.box}: ${mkDigits(mkRestBox(id))}. בַּמִּטְבָּח: ${r.pantry[id] || 0}.`);
  else if (short.length) mkHintIn(`🧺 The list: everything that's running out (${short.length} boxes, ${mkDigits(short.reduce((a, i) => a + mkRestBox(i), 0))}). Or tap one thing.`, `🧺 הָרְשִׁימָה: כָּל מָה שֶׁנִּגְמָר (${short.length} אַרְגָּזִים, ${mkDigits(short.reduce((a, i) => a + mkRestBox(i), 0))}). אוֹ לוֹחֲצִים עַל דָּבָר אֶחָד.`);
  else mkHintIn("🧺 You have enough of everything. Tap a thing to buy another box.", "🧺 יֵשׁ מַסְפִּיק מֵהַכֹּל. לוֹחֲצִים עַל דָּבָר כְּדֵי לִקְנוֹת עוֹד אַרְגָּז.");
}
function mkRestAsk(sc, line, ids) {
  if (mk.scene !== sc || sc.wait) return;
  sc.wait = true;
  const r = mkRest(), room = ids.filter((i) => (r.pantry[i] || 0) + MK_REST.box <= MK_REST.most), price = room.reduce((a, i) => a + mkRestBox(i), 0);
  mkActions([]);
  mkISay(line);
  mkLater(1.4, () => {
    if (mk.scene !== sc) return;
    const again = () => { sc.wait = false; mkRestSupplyShow(sc); };
    if (!room.length) { mkSay(mkRestLine("supFull"), "laugh"); again(); return; }
    mkSay(mkRestLine("supHere", { price }), "happy");
    const deal = mkPhrase("deal"), no = mkPhrase("noThanks");
    mkHintIn(`🧺 ${room.length === 1 ? "1 box" : `${room.length} boxes`}: ${mkDigits(price)}. You have ${mkDigits(mkSave().money)}.`, `🧺 ${room.length === 1 ? "אַרְגָּז אֶחָד" : `${room.length} אַרְגָּזִים`}: ${mkDigits(price)}. יֵשׁ לָכֶם ${mkDigits(mkSave().money)}.`);
    mkActions([{ line: deal, cls: "mk-good-act", go: () => {
      mkActions([]);
      mkISay(deal);
      mkLater(0.9, () => {
        if (mk.scene !== sc) return;
        if (mkSave().money < price) { mkSay(mkSalonLine("poor"), "calm"); again(); mkHintIn(`Not enough money: it costs ${mkDigits(price)}.`, `אֵין מַסְפִּיק כֶּסֶף: זֶה עוֹלֶה ${mkDigits(price)}.`); return; }
        mkPayService(price, "ingredients");
        for (const i of room) { r.pantry[i] = (r.pantry[i] || 0) + MK_REST.box; sc.got = [i, ...sc.got.filter((x) => x !== i)].slice(0, 6); }
        r.at = Math.max(r.at, Date.now() - 1000); // (the workers had nothing to cook until now)
        mkStore(); playSound("item"); mkFloat(`🧺 −${mkDigits(price)}`);
        again();
      });
    } }, { line: no, cls: "mk-quiet", go: () => { mkISay(no); again(); } }]);
  });
}

// ---------- ▶️ Open: serving customers myself ----------

function mkRestServe() {
  const r = mkRest();
  if (!r || mk.busy || mk.scene) return;
  if (typeof mkWaiterOn === "function" && (mkWaiterOn() || (typeof mkDeliverOn === "function" && mkDeliverOn()))) { mkHint("💼 Finish the shift you're on first.", "💼 קוֹדֶם מְסַיְּמִים אֶת הַמִּשְׁמֶרֶת."); return; }
  if (!mkRestReady().length) { mkHint("🧺 Nothing to cook with: first buy ingredients (📋 My restaurant).", "🧺 אֵין מִמָּה לְבַשֵּׁל: קוֹדֶם קוֹנִים מִצְרָכִים (📋 הַמִּסְעָדָה שֶׁלִּי)."); return; }
  if (mkBody().food < MK.starving) { mkHint("🍎 You're too hungry to work: eat something first.", "🍎 רְעֵבִים מִדַּי בִּשְׁבִיל לַעֲבוֹד: קוֹדֶם אוֹכְלִים מַשֶּׁהוּ."); return; }
  mkRestCatchUp();
  const P = mkRestP(r.id), who = { id: "guest", look: MK_FOOD_WAITER_LOOK, name: ["…", "…"] };
  const sc = mk.scene = { kind: "work", mine: true, paid: true, place: P, owner: who, person: who, job: "wait", level: 1, round: 0, rounds: MK_REST.guests,
    done: 0, mistakes: 0, tips: 0, sales: 0, lost: 0, spent: 0, step: "start", mood: "happy", enterAt: performance.now(), talkUntil: 0 };
  mkOpenSceneShell(P.name[0], P.name[1]);
  mkRestNext(sc);
}
function mkRestStopAct(sc) { return { english: "🛑 Close the restaurant", hebrew: "🛑 סְגִירַת הַמִּסְעָדָה", cls: "mk-quiet", go: () => mkRestEnd(sc) }; }
function mkRestNext(sc) {
  if (mk.scene !== sc) return;
  const ready = mkRestReady();
  if (sc.done >= sc.rounds || !ready.length) { mkRestEnd(sc, !ready.length); return; }
  sc.round = sc.done + 1; sc.roundOops = 0; sc.job = "wait"; sc.served = null; sc.picked = new Set();
  mkWorkBar(sc);
  const pool = (mkPeople().customers || []).filter((p) => p && p.look && (!sc.guest || `guest-${p.id}` !== sc.guest.id)), c = mkPick(pool) || { id: "guest", look: MK_FOOD_WAITER_LOOK, name: ["…", "…"] };
  sc.guest = sc.person = { id: `guest-${c.id}`, look: c.look, name: c.name };
  sc.enterAt = performance.now();
  // one dish, from ⭐1 sometimes two (that the kitchen can make together)
  const list = shuffle(ready.slice()), two = list.length > 1 && Math.random() < 0.25 + mkRestStars() * 0.12;
  sc.want = [list[0]];
  if (two) {
    const need = {};
    for (const id of [list[0], list[1]]) for (const i of mkRestRecipe(id)) need[i] = (need[i] || 0) + 1;
    if (Object.keys(need).every((i) => (mkRest().pantry[i] || 0) >= need[i])) sc.want.push(list[1]);
  }
  const all = mkRestDishes();
  sc.order = sc.want.map((id) => mkFoodDish(sc.place, all.get(id)));
  mkSay(mkWorkLine("custHi"), "happy");
  if (mkRestHas("wait")) { sc.step = "greeted"; document.getElementById("mk-goods").replaceChildren(); mkActions([mkRestStopAct(sc)]); mkHintIn("🍽️ Your waiter takes the order…", "🍽️ הַמֶּלְצַר שֶׁלָּכֶם לוֹקֵחַ אֶת הַהַזְמָנָה…"); mkLater(1.6, () => { if (mk.scene === sc && sc.step === "greeted") mkWaitTake(sc); }); }
  else mkWaitGreet(sc);
}
{
  // the waiter's and the cook's games, in my own restaurant
  const mkWorkStopActBeforeRest = mkWorkStopAct, mkWaitTakeBeforeRest = mkWaitTake, mkWaitSendBeforeRest = mkWaitSend, mkWorkRoundDoneBeforeRest = mkWorkRoundDone;
  mkWorkStopAct = function (sc) { return sc && sc.mine ? mkRestStopAct(sc) : mkWorkStopActBeforeRest(sc); };
  mkWaitTake = function (sc) {
    if (!sc || !sc.mine) return mkWaitTakeBeforeRest(sc);
    // is a dish too expensive for them?
    const k = 1.1 + mkRestStars() * 0.07 + Math.random() * 0.3, dear = sc.want.find((id) => (mkRest().menu[id] || 1) > k);
    if (dear) {
      sc.step = "gone"; sc.lost++;
      mkSay(mkRestLine("custDear"), "sad");
      mkActions([mkRestStopAct(sc)]);
      const d = mkRestDishes().get(dear), P = mkFoodDish(sc.place, d);
      mkHintIn(`😕 They wanted this: ${mkGlossLang() === "en" ? d.n : d.t}, but ${mkDigits(P.price)} is too much. Lower the price in 📋.`, `😕 הֵם רָצוּ: ${mkGlossLang() === "he" ? d.n : d.t}, אֲבָל ${mkDigits(P.price)} זֶה יוֹתֵר מִדַּי. מוֹרִידִים אֶת הַמְּחִיר בְּ-📋.`);
      sc.done++;
      mkLater(3.4, () => mkRestNext(sc));
      return;
    }
    if (!mkRestHas("wait")) return mkWaitTakeBeforeRest(sc);
    sc.orderLine = mkWaitOrderLine(sc, "custOrder");
    sc.picked = new Set(sc.order.map((d) => d.id));
    mkSay(sc.orderLine, "happy");
    sc.step = "kitchen";
    mkActions([mkRestStopAct(sc)]);
    mkLater(2.4, () => { if (mk.scene === sc && sc.step === "kitchen") mkRestCook(sc); });
  };
  mkWaitSend = function (sc) {
    if (!sc || !sc.mine) return mkWaitSendBeforeRest(sc);
    if (mk.scene !== sc || sc.step !== "order") return;
    if (!sc.picked.size) { mkHintIn("📝 Tap what they ordered first.", "📝 קוֹדֶם לוֹחֲצִים עַל מָה שֶׁהִזְמִינוּ."); mkLater(0.2, () => mkWaitPad(sc)); return; }
    if (sc.picked.size !== sc.order.length || !sc.order.every((d) => sc.picked.has(d.id))) {
      mkWorkOops(sc);
      sc.picked = new Set();
      sc.orderLine = mkWaitOrderLine(sc, "custWrong");
      mkSay(sc.orderLine, "angry");
      mkWaitPad(sc);
      mkHintIn("❌ That's not what they ordered. Listen again (🔁) and fix the order.", "❌ זֶה לֹא מָה שֶׁהֵם הִזְמִינוּ. מַקְשִׁיבִים שׁוּב (🔁) וּמְתַקְּנִים.");
      return;
    }
    playSound("correct", 0.5);
    mkRestCook(sc);
  };
  mkWorkRoundDone = function (sc, wait) {
    if (!sc || !sc.mine) return mkWorkRoundDoneBeforeRest(sc, wait);
    mkLater(1.4, () => { if (mk.scene === sc) mkRestCook(sc); }); // (one dish is cooked: the next one, or serve)
  };
}
// The kitchen: my cook makes it, or I cook dish after dish.
function mkRestCook(sc) {
  document.getElementById("mk-goods").replaceChildren();
  if (sc.step !== "plated") sc.queue = sc.order.slice();
  if (mkRestHas("cook")) {
    sc.job = "wait"; sc.step = "kitchen";
    mkActions([mkRestStopAct(sc)]);
    mkHintIn("🍳 Your cook is making it…", "🍳 הַטַּבָּח שֶׁלָּכֶם מֵכִין…");
    mkLater(MK_WORK.kitchen, () => { if (mk.scene === sc) mkRestDish(sc); });
    return;
  }
  const d = sc.queue.shift();
  if (!d) { mkRestDish(sc); return; }
  sc.job = "cook"; sc.level = Math.min(3, 1 + Math.floor(mkJobLevel("cook") / 2)); // (a trained cook gets pictures only)
  mkCookDish(sc, d);
  mkWorkBar(sc);
}
function mkRestDish(sc) {
  sc.job = "wait"; sc.person = sc.guest; sc.step = "serve";
  mkWorkBar(sc);
  playSound("tick", 0.7);
  const serve = mkWorkLine("waitServe");
  mkHintIn("🔔 The food is ready: serve it!", "🔔 הָאוֹכֶל מוּכָן: מַגִּישִׁים!");
  mkActions([{ line: serve, cls: "mk-good-act", go: () => {
    mkActions([]);
    mkISay(serve);
    sc.served = sc.order; sc.servedAt = performance.now(); sc.step = "eating";
    playSound("item", 0.6);
    for (const id of sc.want) { mkRestUse(id); sc.spent += mkRestMakes(id); }
    mkStore();
    mkLater(2.6, () => { if (mk.scene !== sc) return; mkSay(mkRestLine("custPrice"), "laugh"); mkRestBill(sc); });
  } }, mkRestStopAct(sc)]);
}
// "How much is it?": say the right total.
function mkRestBill(sc) {
  sc.step = "bill";
  const total = sc.order.reduce((a, d) => a + d.price, 0), unit = total < 20 ? 1 : total < 100 ? 5 : total < 400 ? 10 : 50;
  const wrong = shuffle([total + unit, total + 2 * unit, total - unit, total + 10 * unit, total - 2 * unit].filter((n) => n > 0)).slice(0, 2);
  mkActions([...shuffle([total, ...wrong]).map((n) => { const line = mkRestLine("iPrice", { price: n }); return { line, go: () => {
    mkActions([]);
    mkISay(line);
    mkLater(1.3, () => {
      if (mk.scene !== sc) return;
      if (n !== total) { mkWorkOops(sc); mkSay(mkRestLine("custNo"), "think"); mkLater(1.6, () => { if (mk.scene === sc) mkRestBill(sc); }); return; }
      mkRestPaid(sc, total);
    });
  } }; }), mkRestStopAct(sc)]);
  mkHintIn(`💵 The menu says: ${sc.order.map((d) => mkDigits(d.price)).join(" + ")}. Tell them the price.`, `💵 בַּתַּפְרִיט כָּתוּב: ${sc.order.map((d) => mkDigits(d.price)).join(" + ")}. אוֹמְרִים אֶת הַמְּחִיר.`);
}
function mkRestPaid(sc, total) {
  const r = mkRest(), s = mkSave(), st = mkRestStars(), w = r.staff.wait;
  const share = Math.round(total * mkRestCuts(r)), tip = Math.round(mkLocal(MK_REST.tip) * (1 + st * 0.3) * (w ? MK_REST_KINDS[w.kind].tip : 1) * (sc.roundOops ? 0.4 : 1));
  const got = total - share + tip;
  mkMoney(got); sc.sales += got; sc.tips += tip;
  r.sold++; r.earned += got; s.stats.earned = (s.stats.earned || 0) + got;
  if (sc.roundOops < 2) r.rep++;
  sc.step = "paid"; sc.done++;
  mkStore();
  mkSay(mkRestLine("custPay"), "laugh");
  playSound("score", 0.7); mkFloat(`💵 +${mkDigits(got)}`);
  mkWorkBar(sc);
  if (share) mkHintIn(`💵 ${mkDigits(total)} + ${mkDigits(tip)} tip − ${mkDigits(share)} for your workers.`, `💵 ${mkDigits(total)} + ${mkDigits(tip)} טִיפּ − ${mkDigits(share)} לָעוֹבְדִים.`);
  else mkHintIn(`💵 ${mkDigits(total)} + ${mkDigits(tip)} tip!`, `💵 ${mkDigits(total)} + ${mkDigits(tip)} טִיפּ!`);
  if (mkRestStars() > st) showToast(`⭐ Your restaurant has ${mkRestStars()} stars now! Customers agree to pay more.`, `⭐ לַמִּסְעָדָה שֶׁלָּכֶם יֵשׁ עַכְשָׁיו ${mkRestStars()} כּוֹכָבִים! הַלָּקוֹחוֹת מַסְכִּימִים לְשַׁלֵּם יוֹתֵר.`);
  mkActions([]);
  mkLater(2.6, () => mkRestNext(sc));
}
function mkRestCuts(r) { return ["cook", "wait"].reduce((a, k) => a + (r.staff[k] ? MK_REST_KINDS[r.staff[k].kind].cut : 0), 0); }
function mkRestEnd(sc, empty) {
  if (mk.scene !== sc || sc.step === "end") return;
  sc.step = "end"; sc.job = "wait"; sc.person = sc.guest || sc.person;
  document.getElementById("mk-goods").replaceChildren();
  if (sc.done) { const b = mkBody(); b.food = Math.max(0, b.food - MK_REST.hunger * sc.done / sc.rounds); mkStore(); if (typeof mkShowNeeds === "function") mkShowNeeds(); }
  if (sc.sales) playSound("win", 0.6);
  const en = [`💵 You earned ${mkDigits(sc.sales)}. The ingredients cost ${mkDigits(sc.spent)}.`], he = [`💵 הִרְוַחְתֶּם ${mkDigits(sc.sales)}. הַמִּצְרָכִים עָלוּ ${mkDigits(sc.spent)}.`];
  if (sc.lost) { en.push(`😕 ${sc.lost} left: too expensive.`); he.push(`😕 ${sc.lost} הָלְכוּ: יָקָר מִדַּי.`); }
  if (empty) { en.push("🧺 The ingredients ran out."); he.push("🧺 נִגְמְרוּ הַמִּצְרָכִים."); }
  mkWorkHintParts(en, he);
  mkActions([
    empty ? { english: "🧺 Buy ingredients", hebrew: "🧺 קוֹנִים מִצְרָכִים", cls: "mk-good-act", go: () => { mkCloseScene(true); mkRestSupplier(); } }
      : { english: "▶️ More customers", hebrew: "▶️ עוֹד לָקוֹחוֹת", cls: "mk-good-act", go: () => { mkCloseScene(true); mkRestServe(); } },
    ...(mkRestReady().length ? [{ english: "😋 Eat something", hebrew: "😋 אוֹכְלִים מַשֶּׁהוּ", go: () => { mkCloseScene(true); mkRestEat(); } }] : []),
    { english: "📋 My restaurant", hebrew: "📋 הַמִּסְעָדָה שֶׁלִּי", go: () => { mkCloseScene(true); mkRestPanel(); } },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) },
  ]);
}

// ---------- While I'm not serving: the cook and the waiter ----------

// Customers since the last time (also while the game was closed). Returns how many paid.
function mkRestCatchUp() {
  const r = mkRest(), now = Date.now();
  if (!r) return 0;
  if (!mkRestRuns() || (mk.scene && mk.scene.mine)) { r.at = now; return 0; }
  const every = MK_REST.every[r.id] * 60000, all = mkRestDishes(), s = mkSave();
  r.at = Math.min(now, Math.max(r.at, now - MK_REST.away * 3600000));
  let n = 0;
  while (now - r.at >= every) {
    const ready = mkRestReady();
    if (!ready.length) { r.at = now; r.empty = true; break; }
    r.at += every; r.empty = false;
    const id = mkPick(ready), wait = MK_REST_KINDS[r.staff.wait.kind];
    if ((r.menu[id] || 1) > 1.1 + mkRestStars() * 0.07 + Math.random() * 0.3) continue; // (too expensive)
    const price = mkFoodDish(mkRestP(r.id), all.get(id)).price;
    const got = Math.max(1, price - Math.round(price * mkRestCuts(r)) + Math.round(mkLocal(MK_REST.tip) * wait.tip * 0.5));
    mkRestUse(id);
    r.till += got; r.sold++; r.earned += got; s.stats.earned = (s.stats.earned || 0) + got;
    n++;
  }
  if (n) mkStore();
  return n;
}
// 💰 The till: into my pocket when I come in or open the panel.
function mkRestTake() {
  const r = mkRest();
  if (!r || !r.till) return 0;
  const got = r.till;
  r.till = 0; mkMoney(got); mkStore(); playSound("score");
  showToast(`💰 From the till of your restaurant: +${mkDigits(got)}!`, `💰 מֵהַקֻּפָּה שֶׁל הַמִּסְעָדָה: +${mkDigits(got)}!`);
  return got;
}
{
  let wait = 0;
  const mkTickBeforeRest = mkTick;
  mkTick = function (dt) {
    mkTickBeforeRest(dt);
    if ((wait += dt) < 3) return;
    wait = 0;
    try {
      const r = mkRest();
      if (!r) return;
      mkRestCatchUp();
      if (r.empty && !r.told && !mk.busy && !mk.scene) { r.told = true; mkHint("🧺 Your restaurant ran out of ingredients: buy more (📋 there).", "🧺 בַּמִּסְעָדָה שֶׁלָּכֶם נִגְמְרוּ הַמִּצְרָכִים: קוֹנִים עוֹד (📋 שָׁם)."); }
      if (!r.empty) r.told = false;
    } catch (error) { reportProblem(error, "market my restaurant tick"); }
  };
  const mkStartBeforeRest = mkStart;
  mkStart = function (...args) {
    const out = mkStartBeforeRest.apply(this, args);
    try { mkRestWelcomeBack(); } catch (error) { reportProblem(error, "market my restaurant back"); }
    return out;
  };
}
// What the workers sold while the game was closed.
function mkRestWelcomeBack() {
  const n = mkRestCatchUp(), r = mkRest();
  if (n) mkLater(2.4, () => { if (!mk.busy) showToast(`🍽️ While you were away, your restaurant served ${n} customers: ${mkDigits(r.till)} waits in the till.`, `🍽️ כְּשֶׁלֹּא הֱיִיתֶם, הַמִּסְעָדָה שֶׁלָּכֶם שֵׁרְתָה ${n} לָקוֹחוֹת: ${mkDigits(r.till)} מְחַכִּים בַּקֻּפָּה.`); });
}

// ---------- The pictures of the talks ----------

{
  const mkDrawScene2BeforeRest = mkDrawScene2;
  mkDrawScene2 = function (ctx, W, H, now) {
    const sc = mk.scene;
    if (!sc || sc.kind !== "rest") return mkDrawScene2BeforeRest(ctx, W, H, now);
    if (sc.what === "sell") { mkDrawWaitScene(ctx, W, H, now); return true; }
    mkDrawKitchenBack(ctx, W, H, sc.place, true);
    mkWorkPortrait(ctx, W, H, now, W * 0.5, H * 0.45);
    mkDrawKitchenCounter(ctx, W, H);
    // the crate with what I bought
    const cw = W * 0.5, cx = W * 0.25, cy = H * 0.82, size = Math.min(W * 0.11, H * 0.16);
    sc.got.forEach((id, i) => mkWorkDrawImg(ctx, mkIngrItem(id), cx + cw * (i + 0.5) / Math.max(3, sc.got.length), cy - size * 0.15, size));
    ctx.fillStyle = "#a8743e"; ctx.fillRect(cx - 6, cy + size * 0.12, cw + 12, H * 0.11);
    ctx.fillStyle = "#c08a50"; for (let k = 0; k < 2; k++) ctx.fillRect(cx - 6, cy + size * 0.12 + k * H * 0.055 + 2, cw + 12, H * 0.055 - 5);
    ctx.fillStyle = "#7a5230"; for (const x of [cx - 8, cx + cw / 2 - 4, cx + cw]) ctx.fillRect(x, cy + size * 0.12 - 3, 8, H * 0.11 + 5);
    return true;
  };
}

// ---------- 👤 Me, 🧭 the guide ----------

MK_ME_PARTS.push((body) => {
  const r = mkRest(), sec = mkNode("div", "mk-me-sec");
  const h = mkNode("h3"); setBilingual(h, "🍽️ My restaurant", "🍽️ הַמִּסְעָדָה שֶׁלִּי"); sec.append(h);
  const p = mkNode("p", "mk-row-sub"), row = mkNode("div", "mk-own-line");
  if (r) {
    sec.append(mkTwo(mkNode("b", "mk-own-name"), { t: `${"⭐".repeat(mkRestStars())} ${mkRestP(r.id).name[0]}`.trim(), n: mkRestP(r.id).name[1] }));
    setBilingual(p, `Customers so far: ${r.sold}. Earned: ${mkDigits(r.earned)}.`, `לָקוֹחוֹת עַד עַכְשָׁיו: ${r.sold}. הִרְוַחְתֶּם: ${mkDigits(r.earned)}.`);
  } else setBilingual(p, `None yet. An empty place costs ${mkDigits(mkRestCost("my1"))}, once, and then it's yours.`, `עוֹד אֵין. מָקוֹם רֵיק עוֹלֶה ${mkDigits(mkRestCost("my1"))}, פַּעַם אַחַת, וְאָז הוּא שֶׁלָּכֶם.`);
  sec.append(p, row);
  const what = r ? "rest:" + r.id : "rest", zid = mkGuideZoneOf(what);
  if (zid) mkRestBtn(row, "🧭 Show me", "🧭 הַרְאוּ לִי", () => { mkClosePanel(); mkGuideGo(zid, "@" + what); }, "mk-chipbtn small");
  body.append(sec);
});
{
  const mkGuideIdeasBeforeRest = mkGuideIdeas;
  mkGuideIdeas = function () {
    const ideas = mkGuideIdeasBeforeRest();
    try {
      const r = mkRest(), what = r ? "rest:" + r.id : "rest", zid = mkGuideZoneOf(what), go = () => mkGuideGo(zid, "@" + what);
      if (zid && !r && mkSave().money >= mkRestCost("my1")) ideas.splice(1, 0, { icon: "🏷️", en: "You have enough money to buy your own restaurant!", he: "יֵשׁ לָכֶם מַסְפִּיק כֶּסֶף לִקְנוֹת מִסְעָדָה מִשֶּׁלָּכֶם!", go });
      else if (zid && r && r.till) ideas.splice(1, 0, { icon: "💰", en: `Your restaurant's till has ${mkDigits(r.till)}.`, he: `בַּקֻּפָּה שֶׁל הַמִּסְעָדָה שֶׁלָּכֶם יֵשׁ ${mkDigits(r.till)}.`, go });
    } catch (error) { reportProblem(error, "market my restaurant guide"); }
    return ideas.slice(0, 4);
  };
}

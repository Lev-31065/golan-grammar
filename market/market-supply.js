// market-supply.js — MARKET TRADERS 4, step 6: THE SUPPLY NETWORK (Daniel 2026-12-24: "it doesn't make sense to trade
// the materials for the actual thing you are buying with most shops. also get rid of gifts. Instead create a large
// network of materials you can sell to people, and things you can buy from them which may then be materials for someone
// else. Its important that shops need materials and that I could be a large supplier for them. Doing a lot of deals with
// a shop should maybe give me better deals there.")
//
//   • Every shop NEEDS materials (MK_SUPPLY below): the carpenter needs logs, the falafel stand needs pita, chickpeas,
//     tahini and lemons… Each material has a STOCK at that shop (0–MK_SUP.cap). It goes down by itself (they use it)
//     and other suppliers sometimes bring some. When a material runs out, the things made from it are ❌ SOLD OUT.
//   • 💰 SELL (one tab): what they need, how full they are, and what they pay. The emptier they are, the more they pay
//     (1.6× the price when empty … 0.6× when full), and they take as many as they have room for: be a big supplier!
//   • Buying: after you agree on the price, choose HOW MANY (5 or more: 10% off each; 10 or more: 20% off).
//   • Many products are another shop's material (the farm's flour → the makolet's pita → the falafel stand): buy cheap
//     where it's made, sell where it's needed. Fruit trees, chopping trees, the Dead Sea's mud and salt, finds: free.
//   • 🤝 DEALS: every deal with a shop counts (a big one counts more). Partner levels at 5, 15, 35 and 70 deals: each
//     level = 5% better prices there (they pay you more, and charge you less). This replaced the ❤️ discount.
//   • Gone: 🎁 Gift, 🔁 Swap and 🛠️ Make (an old order you still have is picked up in a ✅ Pick up tab).
//   • 📋 The order board shows the shops that are running low ("🔥 Running low").
// Later (step 7, the shared world): the stock lives on the server, so every player supplies the same shops.

// ---------- Who needs what ----------
// "material:products" — the products that need it ("=" = the material itself, they sell it on; "*" = all of them);
// a material with no products is just bought (the price goes up and down with their stock, nothing sells out).
const MK_SUPPLY = {
  il: {
    produce: "tomato:=; cucumber:=; watermelon:=; avocado:=; lemon:=; pomegranate:=; figs:=; fixture-crate",
    spices: "fresh-zaatar:zaatar; almonds:=; dates:=; mint",
    sweets: "flour:rugelach babka sufganiya baklava; pistachios:baklava halva; tahini:halva; honey:baklava; milk:malabi; roses:malabi; dates:=; farm-eggs:babka sufganiya; sugar",
    deli: "olives:= olive-oil; cucumber:pickles; deadsea-salt:pickles; chickpeas:hummus; lemon:hummus; goat-milk:labneh bulgarian-cheese",
    jewelry: "silver-wire:hamsa-necklace silver-ring star-of-david eilat-pendant; eilat-stone:= eilat-pendant; leather-cord:hamsa-necklace star-of-david; glass-beads:hamsa-necklace; roman-glass:=",
    crafts: "terra-rossa:armenian-plate armenian-tile home-vase hamsa-wall; paint:armenian-plate armenian-tile; log-olive:olive-wood-camel; beeswax:havdalah-candle; copper-wire:hanukkiah candlesticks mezuzah",
    flowers: "lavender:=; home-vase:=; fixture-basket:=; branch:fixture-basket; terra-rossa:cactus home-cactus olive-sapling; bucket",
    antiques: "home-frame:home-painting home-flowerpaint; paint:home-flowerpaint",
    souvenirs: "hamsa-wall:=; olive-wood-camel:=; olive-board:=; home-hamsa:=; home-candles:=; finjan:=; kippah:=; thread:red-string",
    kaak: "flour:jerusalem-bagel burekas; zaatar:= jerusalem-bagel; chickpeas:falafel; milk:sachlab; water:=; sugar",
    deadsea: "deadsea-mud:mud-jar mud-ball mud-soap; deadsea-salt:bath-salts salt-crystal salt-ball; mineral-cream:hand-cream; sunscreen:=",
    kiosk: "water:=; sunscreen:=; sugar:artik kartiv; lemon:kartiv; watermelon",
    flea: "old-key:=; marble:=; fishing-float:=; home-frame:home-painting",
    makolet: "flour:bread pita; farm-eggs:eggs; milk:= choco-milk; olive-soap:=; beeswax:shabbat-candles home-candles; hyrax-greens:=; cat-food:=; chickpeas:=",
    fabric: "yarn:= yarn-ball wool-hat home-rug; buttons:=; leather:= bag-medium bag-big; thread:=",
    carpenter: "log-pine:plank-pine fixture-crate fixture-shelf fixture-table home-wallshelf home-bookcase home-toybox; log-oak:plank-oak fixture-barrel home-table home-bed; log-olive:olive-board olive-bowl inlaid-backgammon; log-almond:plank-walnut; branch:wooden-car; paint:decor-sign wooden-car; nails",
    tailor: "cloth-linen:= linen-shirt home-curtains; cloth-denim:= denim-jacket; cloth-embroidered:embroidered-dress; cloth-wool:decor-rug; leather:= bible-sandals; yarn:wool-hat; cloth-cotton:decor-garland; thread",
    silversmith: "silver-scrap:silver-wire silver-chain filigree-earrings kiddush-cup spice-box pomegranate-pendant home-shabbat; copper-wire:copper-bracelet decor-chimes; glass-beads:bead-bracelet; leather-cord:bead-bracelet; eilat-stone:filigree-earrings",
    petshop: "cat-food:=; fish-scraps:pet-treats; dog-bone:=; hyrax-greens:=; garinim:bird-seeds; yarn-ball:= toy-mouse; cloth-cotton:pet-bed home-petbed; plank-pine:scratcher home-cattree",
    falafel: "pita:= falafel-half sabich shawarma; chickpeas:falafel-half hummus-plate; tahini:hummus-plate; lemon:limonana; mint:limonana; farm-eggs:sabich; tomato:shawarma; amba:=",
    lumberjack: "log-pine:= plank-pine; log-oak:= plank-oak; log-carob:=; log-almond:=; log-olive:=; branch:=",
    farmstand: "fixture-basket; fixture-crate; bucket",
    cosmetics: "deadsea-mud:mud-mask mud-soap mineral-cream; deadsea-salt:salt-scrub mineral-cream; olive-oil:mud-mask salt-scrub olive-soap; beeswax:lip-balm scented-candle; lavender:scented-candle; goat-milk:mineral-cream",
  },
  mx: {
    produce: "limes:=; tunas:=; oranges:=; mangos:=",
    chiles: "tomatoes:mole-poblano; table-chocolate:= mole-poblano mole-negro",
    sweets: "coconut:cocada; cinnamon:jamoncillo; table-chocolate:=",
    crafts: "clay:black-clay-pot talavera-plate tree-of-life catrina home-vase; tezontle:molcajete; obsidian-black:obsidian-figure; home-papel:=",
    silver: "silver-peso:silver-ring silver-earrings silver-bracelet silver-necklace",
    toys: "home-papel:= pinata; marble:=; loteria:=",
    juice: "oranges:= orange-juice; mangos:= licuado; nopales:green-juice; limes:green-juice agua-jamaica; cinnamon:horchata",
    antiques: "old-key:=; old-button:=",
    books: "loteria:=; old-banknote:=",
    street: "corn:elote esquites tamal; limes:esquites; table-chocolate:champurrado; cinnamon:cafe-de-olla atole; chile-guajillo:tamal guajolota",
    pyramid: "obsidian-black:= obsidian-figure; obsidian-rainbow:=; obsidian-gold:=; obsidian-snowflake:=; obsidian-green:=",
    playa: "coconut:=; scallop:= shell-necklace; sand-dollar:=; starfish:=",
    fisher: "limes",
  },
  de: {
    antiques: "old-key:=; brick-piece:wall-piece",
    imbiss: "potatoes:fries chips; apples:apple-spritzer; schrippe:bulette bratwurst; club-mate:=",
    obst: "apples:=; cherries:=",
    baeckerei: "flour:*; cherries:pfannkuchen",
    doener: "flour:boerek; potatoes:fries; apples:apple-spritzer",
    kiosk: "club-mate:=; apple-spritzer:=; gummy-bears:=; chocolate:= hot-cocoa; ice-pop:=",
    bernstein: "amber-raw:= amber-necklace; amber-bone:=; amber-chunk:=; amber-insect:=",
    fisch: "schrippe:bismarck matjes backfisch; pickles:bismarck",
    books: "stamp:=; old-postcard:=",
    toys: "marble:=",
    spaeti: "pretzel; apples",
  },
  us: {
    produce: "honeycrisp:=; rainier-cherries:=",
    flowers: "lavender:=",
    bakery: "honeycrisp:apple-fritter; blackberries:marionberry-pie; cinnamon-sticks:cinnamon-roll",
    honey: "lavender:=; blackberries:huckleberry-jam; blueberries:huckleberry-jam",
    crafts: "sea-glass-white:sea-glass-necklace; sea-glass-green:sea-glass-necklace; agate:agate-pendant",
    spices: "wildflower-honey:= spice-tea; maple-syrup:=; lavender:spice-tea",
    cart: "cookie:=; walla-walla-onions:seattle-dog; water:=",
    gift: "agate:=; water:=; bird-guide:=",
    kiosk: "halibut:fish-and-chips; oysters:clam-chowder; water:=",
    surf: "sand-dollar:=; sea-urchin:=",
    books: "vinyl-record:=; worlds-fair-postcard:=",
    antiques: "vinyl-record:=",
  },
};

// New materials (a chain needed them), and shops that now also sell something (the farm sells flour, tomatoes…).
const MK_SUPPLY_NEW_ITEMS = {
  il: [
    { id: "flour", emoji: "🌾", t: "קֶמַח", n: "flour (1 kg)", ask: "קֶמַח", cat: "food", price: 6, color: "white", sold: ["farmstand", "makolet"] },
    { id: "chickpeas", emoji: "🫘", t: "גַּרְגְּרֵי חוּמוּס", n: "dry chickpeas (1 kg)", ask: "גַּרְגְּרֵי חוּמוּס", cat: "food", price: 12, color: "yellow", sold: ["farmstand", "makolet"] },
    { id: "silver-scrap", emoji: "🥄", t: "כֶּסֶף יָשָׁן", n: "old silver bits (to melt)", ask: "כֶּסֶף יָשָׁן", cat: "supply", price: 20, color: "silver", sold: ["flea", "secondhand"] },
  ],
  mx: [
    { id: "corn", emoji: "🌽", t: "el maíz", n: "corn (1 kg)", ask: "maíz", cat: "produce", unit: "kg", price: 20, color: "yellow", sold: ["produce"] },
    { id: "clay", emoji: "🟫", t: "el barro", n: "clay", ask: "barro", cat: "stone", price: 40, color: "brown", sold: ["pyramid"] },
  ],
  de: [
    { id: "flour", emoji: "🌾", t: "das Mehl", n: "קמח", ask: "Mehl", cat: "food", price: 1, color: "white", sold: ["spaeti"] },
  ],
};
const MK_SUPPLY_ALSO_SOLD = {
  il: { farmstand: ["tomato", "cucumber", "watermelon", "avocado", "olives", "milk", "yarn"] },
};
(function mkSupplyAddItems() {
  for (const [c, list] of Object.entries(MK_SUPPLY_NEW_ITEMS)) {
    if (!MK_ITEMS[c]) continue;
    for (const it of list) if (!MK_ITEMS[c].some((x) => x.id === it.id)) MK_ITEMS[c].push(it);
  }
  for (const [c, shops] of Object.entries(MK_SUPPLY_ALSO_SOLD)) {
    for (const [shop, ids] of Object.entries(shops)) for (const id of ids) {
      const it = (MK_ITEMS[c] || []).find((x) => x.id === id);
      if (it && !(it.sold || []).includes(shop)) it.sold = [...(it.sold || []), shop];
    }
  }
  for (const k of Object.keys(mkItemIndex)) delete mkItemIndex[k]; // (look things up again, with the new ones)
})();

// This shop's needs: [{ id, makes: [product ids] (or ["*"]; [] = just bought) }].
const mkSupplyCache = {};
function mkSupplyOf(shopId) {
  const c = mk.country;
  if (!mkSupplyCache[c]) {
    const out = {};
    for (const [shop, text] of Object.entries(MK_SUPPLY[c] || {})) {
      out[shop] = text.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
        const [id, rest] = part.split(":").map((x) => x.trim());
        const makes = (rest || "").split(/\s+/).filter(Boolean).map((w) => (w === "=" ? id : w));
        return { id, makes };
      }).filter((n) => mkItem(n.id));
    }
    mkSupplyCache[c] = out;
  }
  return mkSupplyCache[c][shopId] || [];
}
function mkNeedMakes(need, item) { return need.makes.includes("*") || need.makes.includes(item.id); }
// Does any shop (but this one) need this thing? → [shop ids]
function mkNeededBy(itemId, notShop) {
  return Object.keys(MK_SUPPLY[mk.country] || {}).filter((shop) => shop !== notShop && mkSupplyOf(shop).some((n) => n.id === itemId) && mkWhereIs(shop));
}

// ---------- The stock of each material at each shop ----------
// It goes down by itself (empty in MK_SUP.drainHours from full); every MK_SUP.every minutes another supplier may bring
// some (MK_SUP.chance, MK_SUP.bring of a full stock). Worked out from real time when you look, so it goes on while
// the game is closed. (Each delivery is decided by a hash of the shop, the material and the time: the same for all.)
const MK_SUP = { cap: 20, drainHours: 3, every: 45, chance: 0.5, bring: 0.35, low: 0.3, foundPay: 0.4 };
// Things picked up off the ground (✨ finds: rocks, shells, old coins…) are cheap to sell: anyone can find them
// (Daniel 2026-12-24: "They shouldn't pay so much for random things on the ground"). Fruit, wood, mud and salt are not finds.
function mkFoundK(item) { return item && !item.cash && (item.found || []).length ? MK_SUP.foundPay : 1; }
function mkSupHash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 10000) / 10000;
}
function mkStock(shop, mat) {
  const s = mkSave();
  if (!s.sup || typeof s.sup !== "object") s.sup = {};
  const key = `${shop}:${mat}`, now = Date.now(), cap = MK_SUP.cap;
  let st = s.sup[key];
  if (!st) st = s.sup[key] = { v: Math.round(cap * (0.25 + 0.6 * mkSupHash(`${mk.country}:${key}`))), t: now };
  if (now > st.t) {
    const W = MK_SUP.every * 60000, rate = cap / (MK_SUP.drainHours * 3600000);
    let t = Math.max(st.t, now - 48 * W), v = st.v;
    for (let k = Math.floor(t / W) + 1; k * W <= now; k++) {
      v = Math.max(0, v - rate * (k * W - t)); t = k * W;
      if (mkSupHash(`${mk.country}:${key}:${k}`) < MK_SUP.chance) v = Math.min(cap, v + cap * MK_SUP.bring);
    }
    st.v = Math.max(0, v - rate * (now - t)); st.t = now;
  }
  return st;
}
function mkStockLeft(shop, mat) { return Math.floor(mkStock(shop, mat).v + 1e-9); }

// The material this product is missing at this shop (sold out), or null.
function mkOutOf(person, item) {
  for (const n of mkSupplyOf(person.id)) if (mkNeedMakes(n, item) && mkStockLeft(person.id, n.id) < 1) return mkItem(n.id);
  return null;
}
// How many of this product they can sell me now.
function mkMaxBuy(person, item) {
  let most = Infinity;
  for (const n of mkSupplyOf(person.id)) if (mkNeedMakes(n, item)) most = Math.min(most, mkStockLeft(person.id, n.id));
  return most === Infinity ? (item.album || item.price >= 1000 ? 1 : 20) : most;
}
// Scarce = a material for it is running low: 15% dearer.
function mkScarce(person, item) {
  for (const n of mkSupplyOf(person.id)) if (mkNeedMakes(n, item) && mkStock(person.id, n.id).v < MK_SUP.cap * 0.25) return 1.15;
  return 1;
}
// What they pay me for one of a material they need (more when they're low; my deals with them add more).
function mkSupplyPay(person, item) {
  const fill = Math.min(1, mkStock(person.id, item.id).v / MK_SUP.cap);
  return Math.max(1, mkNice(item.price * (1.6 - fill) * (1 + mkDealBonus(person.id)) * mkFoundK(item)));
}

// ---------- 🤝 Deals: regular partners get better prices ----------

const MK_DEAL_STEPS = [5, 15, 35, 70];
function mkDealCount(id) { const s = mkSave(); return (s.deals && s.deals[id]) || 0; }
function mkDealLevel(id) { const n = mkDealCount(id); return MK_DEAL_STEPS.filter((x) => n >= x).length; }
function mkDealBonus(id) { return mkDealLevel(id) * 0.05; }
function mkAddDeal(person, units = 1) {
  if (!person || person.id === "gate") return;
  const s = mkSave();
  if (!s.deals || typeof s.deals !== "object") s.deals = {};
  const before = mkDealLevel(person.id);
  s.deals[person.id] = mkDealCount(person.id) + 1 + Math.floor(Math.max(0, units - 1) / 5);
  const after = mkDealLevel(person.id);
  if (after > before) {
    const stall = person.stall || person.name || [person.id, person.id];
    mkLater(1.8, () => {
      showToast(`🤝 ${stall[0]}: partner level ${after}! ${after * 5}% better prices there.`, `🤝 ${stall[0]}: שֻׁתָּף רָמָה ${after}! מְחִירִים טוֹבִים בְּ-${after * 5}% שָׁם.`);
      playSound("win", 0.6);
    });
  }
  mkShowDealBadge();
}
function mkDealText(id) {
  const n = mkDealCount(id), lv = mkDealLevel(id), next = MK_DEAL_STEPS[lv];
  return {
    en: `🤝 ${n} deals with them${lv ? ` · partner level ${lv}: ${lv * 5}% better prices` : ""}${next ? ` · ${next - n} more for level ${lv + 1}` : ""}`,
    he: `🤝 ${n} עִסְקָאוֹת אִתָּם${lv ? ` · שֻׁתָּף רָמָה ${lv}: מְחִירִים טוֹבִים בְּ-${lv * 5}%` : ""}${next ? ` · עוֹד ${next - n} לְרָמָה ${lv + 1}` : ""}`,
  };
}
function mkShowDealBadge() {
  const sc = mk.scene;
  const el = document.getElementById("mk-scene-title");
  if (!sc || !el || !sc.person || sc.kind !== "trader" || sc.person.id === "gate") return;
  let b = el.querySelector(".mk-deal");
  if (!b) { b = mkNode("span", "mk-deal"); el.append(b); }
  const lv = mkDealLevel(sc.person.id);
  b.textContent = `🤝${lv ? lv : ""}`;
  b.classList.toggle("on", lv > 0);
  const d = mkDealText(sc.person.id);
  b.title = mkLang() === "he" ? d.en : d.he;
}
if (typeof mkUpdateTitleHearts === "function") {
  const mkUpdateTitleHeartsBefore = mkUpdateTitleHearts;
  mkUpdateTitleHearts = function () { mkUpdateTitleHeartsBefore(); mkShowDealBadge(); };
}

// ---------- Where to get a thing ----------

function mkSourcesOf(item, notShop) {
  const out = [];
  for (const p of mkPeople().traders || []) {
    if (p.id === notShop || p.id === "gate" || !mkWhereIs(p.id)) continue;
    if ((item.sold || []).includes(p.id)) { const st = p.stall || p.name; out.push(`${MK_ZONE_ICONS[mkWhereIs(p.id)] || ""} ${st[0]}`.trim()); }
  }
  const trees = Object.values(MK_GATHER).some((g) => (typeof g.yields === "object" ? g.yields[mk.country] : g.yields) === item.id);
  return { shops: out, tree: trees, find: Boolean(item.found && item.found.length) };
}
function mkSourcesHint(item, notShop) {
  const src = mkSourcesOf(item, notShop);
  const en = [], he = [];
  if (src.shops.length) { en.push(`buy it at ${src.shops.slice(0, 3).join(", ")}`); he.push(`קוֹנִים בְּ${src.shops.slice(0, 3).join(", ")}`); }
  if (src.tree) { en.push("pick or chop it 🌳"); he.push("קוֹטְפִים אוֹ חוֹטְבִים 🌳"); }
  if (src.find) { en.push("find it ✨"); he.push("מוֹצְאִים ✨"); }
  return { en: en.join(", or ") || "ask around", he: he.join(", אוֹ ") || "שׁוֹאֲלִים" };
}

// ---------- How many? (buying and selling) ----------

const MK_QTY_LINES = {
  he: { buy: ["כַּמָּה אַתָּה רוֹצֶה?", "How many do you want?", "כַּמָּה אַתְּ רוֹצָה?"], sell: ["כַּמָּה יֵשׁ לְךָ?", "How many do you have?", "כַּמָּה יֵשׁ לָךְ?"],
    out: ["נִגְמַר לִי! חָסֵר לִי {item}.", "I ran out! I have no {item}."] },
  es: { buy: ["¿Cuántos quieres?", "How many do you want?"], sell: ["¿Cuántos tienes?", "How many do you have?"], out: ["¡Se me acabó! Me falta {item}.", "I ran out! I have no {item}."] },
  de: { buy: ["Wie viele möchtest du?", "כמה אתם רוצים?"], sell: ["Wie viele hast du?", "כמה יש לכם?"], out: ["Ausverkauft! Mir fehlt {item}.", "אזל! חסר לי {item}."] },
  en: { buy: ["How many would you like?", "כמה אתם רוצים?"], sell: ["How many do you have?", "כמה יש לכם?"], out: ["Sold out! I've run out of {item}.", "אזל! נגמר לי {item}."] },
};
function mkQtyLine(key, v) { return mkFill((MK_QTY_LINES[mkLang()] || MK_QTY_LINES.en)[key], v); }
// A shop says what it pays for each one (when the shopkeeper has no line of their own for it). No "I" in Hebrew: the
// shopkeeper can be a man or a woman.
const MK_SUP_SAY = {
  he: { pay: [["מְשַׁלְּמִים כָּאן {price} עַל כָּל אֶחָד.", "Here we pay {price} for each one."], ["{price} לְכָל אֶחָד, מְצֻיָּן!", "{price} for each one, great!"]] },
  es: { pay: [["Te pago {price} por cada uno.", "I'll pay you {price} for each one."], ["¡{price} por cada uno!", "{price} for each one!"]] },
  en: { pay: [["I'll pay {price} for each one.", "משלמים כאן {price} על כל אחד."], ["{price} for each one. Deal?", "{price} לכל אחד. עסקה?"]] },
  de: { pay: [["Ich zahle {price} pro Stück.", "משלמים כאן {price} על כל אחד."], ["{price} pro Stück, super!", "{price} לכל אחד, מצוין!"]] },
};
function mkSupSay(key, v) { const L = MK_SUP_SAY[mkLang()] || MK_SUP_SAY.en; return mkFill(mkPick(L[key]), v); }
// A number of THINGS as words ("שִׁבְעָה", "siete", "seven", "sieben"): not a price (Daniel's game said "seven shekels"
// when you picked 7 things to sell).
function mkCountWords(n) {
  n = Math.max(1, Math.round(n));
  const lang = mkLang();
  if (lang === "he") return mkHeNumber(n);
  if (lang === "es") return mkEsNumber(n);
  if (lang === "de") return n === 1 ? "eins" : mkDePrice(n).replace(/ Euro$/, "");
  return n === 1 ? "one" : mkEnPrice(n).replace(/ dollars$/, "");
}
// Bulk: 5 or more = 10% off each, 10 or more = 20% off each.
function mkBulkOff(n) { return n >= 10 ? 0.2 : n >= 5 ? 0.1 : 0; }

// Ask how many, show the choices (1, 5, 10, all) with their totals, then done(n, total).
function mkQtyStep(o, done, back) {
  const sc = mk.scene;
  let used = false; // (one choice only: a second tap while the next line comes does nothing)
  const total = (n) => (o.sell ? o.unit * n : Math.max(1, Math.round(o.unit * n * (1 - mkBulkOff(n)))));
  const money = mkSave().money;
  let choices = [...new Set([1, 5, 10, o.max])].filter((n) => n >= 1 && n <= o.max).sort((a, b) => a - b);
  if (!o.sell) choices = choices.filter((n) => n === 1 || total(n) <= money);
  if (choices.length <= 1) { done(1, total(1)); return; }
  mkSay(mkQtyLine(o.sell ? "sell" : "buy"), "think");
  if (o.sell) mkHintIn(`How many will you sell them? (${mkDigits(o.unit)} each, up to ${o.max})`, `כַּמָּה תִּמְכְּרוּ? (${mkDigits(o.unit)} כָּל אֶחָד, עַד ${o.max})`);
  else mkHintIn("How many? Buy 5 or more: 10% off each. 10 or more: 20% off!", "כַּמָּה? 5 וָמַעְלָה: 10% הֲנָחָה. 10 וָמַעְלָה: 20% הֲנָחָה!");
  mkActions([
    ...choices.map((n) => {
      const off = o.sell ? 0 : mkBulkOff(n);
      const all = n === o.max && n > 1 && o.sell;
      return { english: `${all ? "All: " : ""}${n} = ${mkDigits(total(n))}${off ? ` (−${off * 100}%)` : ""}`, hebrew: `${all ? "הַכֹּל: " : ""}${n} = ${mkDigits(total(n))}${off ? ` (‎−${off * 100}%)` : ""}`,
        cls: n === choices[choices.length - 1] ? "mk-good-act" : "", go: () => {
          if (mk.scene !== sc || used) return;
          used = true;
          mkISay({ t: mkCountWords(n), n: String(n) });
          playSound("key", 0.8);
          mkLater(0.7, () => mk.scene === sc && done(n, total(n)));
        } };
    }),
    { english: "← Back", hebrew: "← חֲזָרָה", cls: "mk-quiet", go: () => back && back() },
  ]);
}

// Before paying for a thing: how many? True = it asked (and pays later).
function mkBuyQty(price) {
  const sc = mk.scene;
  if (!sc || sc.kind !== "trader" || sc.mode !== "buy" || !sc.item || sc.qty || sc.item.cat === "ticket" || sc.craft) return false;
  const max = Math.max(1, Math.min(mkMaxBuy(sc.person, sc.item), 50));
  if (max <= 1) { sc.qty = 1; return false; }
  mkQtyStep({ unit: price, max, sell: false }, (n, total) => { sc.qty = n; mkPay(total); }, () => mkBuyChoices(true));
  return true;
}

// ---------- 💰 Sell: what they need first ----------

function mkSupplySellMode(person) {
  const sc = mk.scene, s = mkSave();
  const needs = mkSupplyOf(person.id);
  const needIds = new Set(needs.map((n) => n.id));
  const mats = needs.map((n) => mkItem(n.id)).filter(Boolean)
    .sort((a, b) => (mkCount(b.id) > 0) - (mkCount(a.id) > 0) || mkStock(person.id, a.id).v / MK_SUP.cap - mkStock(person.id, b.id).v / MK_SUP.cap);
  const other = Object.keys(s.inv).map(mkItem).filter((it) => it && s.inv[it.id] > 0 && !s.lock[it.id] && !needIds.has(it.id) && (person.buys || []).includes(it.cat));
  const tag = (it) => {
    if (!needIds.has(it.id)) return `×${mkCount(it.id)}`;
    const left = mkStockLeft(person.id, it.id), full = left >= MK_SUP.cap;
    return `${full ? "✓" : mkDigits(mkSupplyPay(person, it))}${left < MK_SUP.cap * MK_SUP.low ? " 🔥" : ""}`;
  };
  mkGoods([...mats, ...other], (it) => (needIds.has(it.id) ? mkOfferSupply(it) : mkOfferToTrader(it)), { tag, empty: ["They don't buy anything.", "הֵם לֹא קוֹנִים כְּלוּם."] });
  for (const card of document.querySelectorAll("#mk-goods .mk-good")) {
    const id = card.dataset.id;
    card.classList.toggle("mk-off", needIds.has(id) && !mkCount(id));
    card.classList.toggle("mk-hot", needIds.has(id) && mkStockLeft(person.id, id) < MK_SUP.cap * MK_SUP.low);
    if (!needIds.has(id)) continue;
    if (mkCount(id)) card.append(mkNode("span", "mk-have", `🎒${mkCount(id)}`));
    // their stock: a little bar under the picture (orange when low)
    const left = mkStockLeft(person.id, id);
    const bar = mkNode("span", "mk-stockbar" + (left < MK_SUP.cap * MK_SUP.low ? " low" : ""));
    const fill = mkNode("i"); fill.style.width = `${Math.round(100 * left / MK_SUP.cap)}%`; bar.append(fill);
    bar.title = `${left}/${MK_SUP.cap}`;
    const pic = card.querySelector(".mk-pic, img, canvas");
    if (pic && pic.nextSibling) card.insertBefore(bar, pic.nextSibling); else card.append(bar);
  }
  mkActions([{ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene() }]);
  const d = mkDealText(person.id);
  if (mats.length) mkHintIn(`📦 What they need (the bar = their stock). Running low 🔥 = they pay more. ${d.en}`, `📦 מָה הֵם צְרִיכִים (הַפַּס = הַמְּלַאי). נִגְמָר 🔥 = מְשַׁלְּמִים יוֹתֵר. ${d.he}`);
  else mkHintIn(`Tap one of your things to offer it. ${d.en}`, `לוֹחֲצִים עַל מַשֶּׁהוּ שֶׁלָּכֶם כְּדֵי לְהַצִּיעַ אוֹתוֹ. ${d.he}`);
  void sc;
}

function mkOfferSupply(item) {
  const sc = mk.scene, person = sc.person;
  mkMarkCard(item);
  const room = Math.floor(MK_SUP.cap - mkStock(person.id, item.id).v);
  if (!mkCount(item.id)) {
    const where = mkSourcesHint(item, person.id);
    mkHintIn(`You have no ${mkEnName(item)}. Where to get it: ${where.en}.`, `אֵין לָכֶם ${item.t}. אֵיפֹה מַשִּׂיגִים: ${where.he}.`);
    playSound("wrong", 0.4);
    return;
  }
  if (room < 1) {
    mkSay(mkTheir(person, "nobuy", { item }, "noThanks"), "calm");
    mkHintIn("They're full of it right now. Come back in a while: they use it up.", "יֵשׁ לָהֶם מַסְפִּיק כָּרֶגַע. חוֹזְרִים עוֹד מְעַט: זֶה נִגְמָר לָהֶם.");
    return;
  }
  sc.item = item;
  sc.supply = { item, max: Math.min(mkCount(item.id), room) };
  sc.bid = mkSupplyPay(person, item);
  sc.maxBid = Math.max(sc.bid + 1, mkNice(sc.bid * 1.15));
  sc.patience = typeof person.patience === "number" ? person.patience : 4;
  mkISay(mkPhrase("sell"));
  mkLater(1.2, () => {
    if (mk.scene !== sc) return;
    const own = person.lines && person.lines.buy && person.lines.buy.length;
    mkSay(own ? mkTheir(person, "buy", { item, price: sc.bid }) : mkSupSay("pay", { item, price: sc.bid }), "think");
    mkSellChoices();
    mkHintIn(`They pay ${mkDigits(sc.bid)} for each one, and can take up to ${room}.`, `מְשַׁלְּמִים ${mkDigits(sc.bid)} עַל כָּל אֶחָד, וְלוֹקְחִים עַד ${room}.`);
  });
}

// Sold: how many (supplies), money, their stock, a deal.
if (typeof mkSoldToTrader === "function") {
  const mkSoldToTraderBefore = mkSoldToTrader;
  mkSoldToTrader = function (price) {
    const sc = mk.scene;
    if (!sc || !sc.supply) { if (sc) mkAddDeal(sc.person, 1); mkSoldToTraderBefore(price); return; }
    const sup = sc.supply, person = sc.person;
    mkQtyStep({ unit: price, max: sup.max, sell: true }, (n, total) => {
      const s = mkSave();
      mkAdd(sup.item.id, -n);
      mkMoney(total);
      const st = mkStock(person.id, sup.item.id); st.v = Math.min(MK_SUP.cap, st.v + n);
      s.stats.sold = (s.stats.sold || 0) + n; s.stats.earned = (s.stats.earned || 0) + total;
      s.stats.supplied = (s.stats.supplied || 0) + n;
      if (typeof mkFriendAdd === "function") mkFriendAdd(person, 8 + 2 * Math.min(n, 10));
      mkAddDeal(person, n);
      sc.supply = null;
      mkStore();
      playSound("score");
      mkSay(mkTheir(person, "thanks", { item: sup.item }), "laugh");
      mkFloat(`+${mkDigits(total)}`);
      mkHintIn(`💰 Sold ${n} × ${mkEnName(sup.item)}: +${mkDigits(total)}`, `💰 מְכַרְתֶּם ${n} × ${sup.item.t}: +${mkDigits(total)}`);
      mkLater(1.4, () => { if (mk.scene === sc) mkTraderMode("sell"); });
    }, () => mkTraderMode("sell"));
  };
}

// Bought: their stock goes down (what it's made of), a deal.
if (typeof mkBought === "function") {
  const mkBoughtBefore = mkBought;
  mkBought = function (person, paid) {
    mkBoughtBefore(person, paid);
    const sc = mk.scene;
    if (!sc || !sc.item || sc.craft || person.id === "gate") return;
    const n = sc.qty || 1;
    for (const need of mkSupplyOf(person.id)) if (mkNeedMakes(need, sc.item)) { const st = mkStock(person.id, need.id); st.v = Math.max(0, st.v - n); }
    mkAddDeal(person, n);
  };
}

// Asking the price of something sold out: they say what they're missing.
if (typeof mkAskPrice === "function") {
  const mkAskPriceBefore = mkAskPrice;
  mkAskPrice = function (item, card) {
    const sc = mk.scene;
    if (sc) sc.qty = 0;
    const missing = sc && sc.person ? mkOutOf(sc.person, item) : null;
    if (!missing) { mkAskPriceBefore(item, card); return; }
    mkMarkCard(item);
    mkSay(mkQtyLine("out", { item: missing, askForm: true }), "think");
    const where = mkSourcesHint(missing, sc.person.id);
    mkHintIn(`❌ Sold out: they need ${mkEnName(missing)}. Bring some (💰 Sell)! Where to get it: ${where.en}.`, `❌ אָזַל: הֵם צְרִיכִים ${missing.t}. מְבִיאִים לָהֶם (💰 מוֹכְרִים)! אֵיפֹה מַשִּׂיגִים: ${where.he}.`);
    playSound("wrong", 0.4);
  };
}
// The tag on a thing in the 🛍️ Buy list: ❌ sold out, 📦 = another shop needs it, the price at a fixed-price stall.
function mkBuyTag(person, item) {
  if (mkOutOf(person, item)) return "❌";
  const parts = [];
  if (mkFixed(person)) parts.push(mkDigits(mkStartPrice(person, item).ask) + mkPerUnit(item));
  if (mkNeededBy(item.id, person.id).length) parts.push("📦");
  return parts.join(" ") || null;
}

// The tabs: 💰 Sell is the supply list; 🛠️ is only for picking up an old order.
if (typeof mkTraderMode2 === "function") {
  const mkTraderMode2Before = mkTraderMode2;
  mkTraderMode2 = function (mode) {
    const sc = mk.scene, person = sc && sc.person;
    if (mode === "make" && person) {
      if (!(mkSave().orders || []).some((o) => o.by === person.id)) { mkTraderMode("buy"); return true; }
      const done = mkTraderMode2Before(mode);
      mkList(null);
      return done;
    }
    if (mode === "sell" && person) { mkSupplySellMode(person); return true; }
    if (mode === "gift" || mode === "swap") { mkTraderMode("buy"); return true; }
    return mkTraderMode2Before(mode);
  };
}

// ---------- 📋 The order board: who's running low ----------

function mkRunningLow(limit = 8) {
  const rows = [];
  for (const p of mkPeople().traders || []) {
    if (p.id === "gate" || !mkWhereIs(p.id)) continue;
    for (const n of mkSupplyOf(p.id)) {
      const st = mkStock(p.id, n.id), item = mkItem(n.id);
      if (item && st.v < MK_SUP.cap * MK_SUP.low) rows.push({ person: p, item, left: Math.floor(st.v), pay: mkSupplyPay(p, item), out: n.makes.length > 0 && st.v < 1 });
    }
  }
  // (things I already have first: Daniel thought the top of the list was "stuff that I have", so now it is)
  const mine = (o) => (mkCount(o.item.id) > 0 ? 1 : 0);
  return rows.sort((a, b) => mine(b) - mine(a) || b.out - a.out || a.left - b.left || b.pay * 1 - a.pay * 1).slice(0, limit);
}
if (typeof mkOpenBoard === "function") {
  const mkOpenBoardSupplyBefore = mkOpenBoard;
  mkOpenBoard = function () {
    mkOpenBoardSupplyBefore();
    const panel = document.getElementById("mk-panel");
    const body = panel && panel.querySelector(".mk-panel-body");
    if (!body) return;
    const box = mkNode("div", "mk-low-box");
    const h = mkNode("h3", "mk-album-head");
    setBilingual(h, "🔥 Running low: shops pay more (✅ = you have it, so go and sell it!)", "🔥 נִגְמָר לָהֶם: מְשַׁלְּמִים יוֹתֵר (✅ = יֵשׁ לָכֶם, אָז הוֹלְכִים לִמְכֹּר!)");
    box.append(h);
    const rows = mkRunningLow();
    if (!rows.length) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, "Every shop has enough right now.", "לְכָל הַחֲנֻיּוֹת יֵשׁ מַסְפִּיק כָּרֶגַע."); box.append(p); }
    for (const o of rows) {
      const r = mkNode("div", "mk-row");
      const img = mkNode("img", "mk-row-pic"); img.src = mkItemPicture(o.item, 96); r.append(img);
      const mid = mkNode("div", "mk-row-mid");
      mid.append(mkTwo(mkNode("b"), { t: o.item.t, n: o.item.n }));
      const stall = o.person.stall || o.person.name;
      const z = mkWhereIs(o.person.id);
      mid.append(mkTwo(mkNode("span", "mk-row-name"), { t: `${MK_ZONE_ICONS[z] || ""} ${stall[0]}`, n: stall[1] || stall[0] }));
      const line = mkNode("small", "mk-row-sub");
      const have = mkCount(o.item.id);
      if (have) r.classList.add("mk-row-have");
      setBilingual(line, `${have ? "✅ " : ""}${o.out ? "❌ Out! " : ""}Pays ${mkDigits(o.pay)} each · they have ${o.left} of ${MK_SUP.cap}${have ? ` · you have ${have}` : ""}`,
        `${have ? "✅ " : ""}${o.out ? "❌ אָזַל! " : ""}מְשַׁלְּמִים ${mkDigits(o.pay)} לְאֶחָד · יֵשׁ לָהֶם ${o.left} מִתּוֹךְ ${MK_SUP.cap}${have ? ` · יֵשׁ לָכֶם ${have}` : ""}`);
      mid.append(line);
      r.append(mid);
      if (z && typeof mkNavTo === "function") {
        const btns = mkNode("div", "mk-row-btns");
        const go = mkNode("button", "mk-shop-nav"); go.type = "button"; go.textContent = "🧭"; go.title = "Show me the way";
        go.addEventListener("click", () => { mkClosePanel(); mkNavTo(z, o.person.id); });
        btns.append(go); r.append(btns);
      }
      box.append(r);
    }
    // (first on the board, under the title line)
    const sub = body.querySelector(".mk-panel-sub");
    if (sub && sub.nextSibling) body.insertBefore(box, sub.nextSibling); else body.append(box);
  };
}

// ---------- 🆕 Telling players about it (once) ----------

const MK_SUPPLY_NEWS = [
  ["📦 Shops need materials now! The 💰 Sell tab shows what each shop needs and what it pays: the emptier their stock, the more.", "📦 חֲנֻיּוֹת צְרִיכוֹת עַכְשָׁו חֳמָרִים! בַּלְּשׁוֹנִית 💰 מוֹכְרִים רוֹאִים מָה כָּל חֲנוּת צְרִיכָה וְכַמָּה הִיא מְשַׁלֶּמֶת: כְּכָל שֶׁהַמְּלַאי רֵיק יוֹתֵר, יוֹתֵר."],
  ["🔗 Buy where it's made, sell where it's needed (buy 5 or 10 at once: cheaper!). Fruit trees, wood and finds are free.", "🔗 קוֹנִים אֵיפֹה שֶׁמְּיַצְּרִים, מוֹכְרִים אֵיפֹה שֶׁצְּרִיכִים (5 אוֹ 10 בְּבַת אַחַת: זוֹל יוֹתֵר!). עֵצֵי פְּרִי, עֵצִים וּמְצִיאוֹת: בְּחִנָּם."],
  ["❌ When a shop runs out of a material, what's made from it is sold out until someone brings more.", "❌ כְּשֶׁנִּגְמָר לַחֲנוּת חֹמֶר, מָה שֶׁעָשׂוּי מִמֶּנּוּ אָזַל עַד שֶׁמִּישֶׁהוּ מֵבִיא עוֹד."],
  ["🤝 The more deals you do with a shop, the better your prices there. 📋 The board shows who's running low 🔥.", "🤝 כְּכָל שֶׁעוֹשִׂים יוֹתֵר עִסְקָאוֹת עִם חֲנוּת, הַמְּחִירִים שָׁם טוֹבִים יוֹתֵר. 📋 בַּלּוּחַ רוֹאִים לְמִי נִגְמָר 🔥."],
];
if (typeof mkStart === "function") {
  const mkStartSupplyBefore = mkStart;
  mkStart = function (...args) {
    const out = mkStartSupplyBefore(...args);
    mkLater(1.5, () => { // (after the welcome or the other news has opened: these lines join it)
    try {
      const s = mkSave();
      if (!s.supNews && mk.on) {
        s.supNews = 1;
        mkStore();
        const open = document.getElementById("mk-panel");
        const body = open && !open.hidden ? open.querySelector(".mk-panel-body") : null;
        const box = body || mkPanel("🆕", "New: shops need supplies!", "חָדָשׁ: חֲנֻיּוֹת צְרִיכוֹת סְחוֹרָה!").querySelector(".mk-panel-body");
        for (const [en, he] of MK_SUPPLY_NEWS) { const p = mkNode("p", "mk-welcome-line"); setBilingual(p, en, he); box.append(p); }
      }
    } catch (error) { reportProblem(error, "market supply news"); }
    });
    return out;
  };
}

// ---------- 📋 Orders that make sense (2026-12-24e) ----------
// Daniel tried an order and the spice seller wanted a SHELF UNIT for ₪298. Now a shop orders mostly a material it
// really uses (flour for the bakery, wood for the carpenter…), several of a cheap one; never stall furniture or home
// things. Handing it over also fills their stock (market-life.js mkDeliver).
if (typeof mkRequestItem === "function") {
  const mkRequestItemSupplyBefore = mkRequestItem;
  mkRequestItem = function (person) {
    const needs = mkSupplyOf(person.id).map((n) => mkItem(n.id)).filter((it) => it && it.price <= 250 && it.cat !== "ticket");
    if (needs.length && Math.random() < 0.85) {
      const it = mkPick(needs);
      const n = it.price < 10 ? 4 + Math.floor(Math.random() * 3) : it.price < 30 ? 2 + Math.floor(Math.random() * 2) : 1;
      return { item: it.id, n, reward: Math.round(it.price * n * 1.5 + 10) };
    }
    const r = mkRequestItemSupplyBefore(person);
    const it = r && mkItem(r.item);
    if (it && ["fixture", "decor", "home"].includes(it.cat)) return null;
    return r;
  };
}

// market-bag.js — MARKET TRADERS 2: my bag (sorted, in groups, favorites ⭐ and "keep" 🔒) and MY STALL (Daniel
// 2026-12-22: "an inventory that can be organized more … shop organization should be needed, like organizing the boxes
// and tables and shelves of your items").
//
// Where my things are:
//   • s.inv   = my bag (what I carry: I can sell it to traders, give it, use it to make things). It has room for
//               MK.bagSize different things (a bigger bag from the shops holds more; a dog carries 8 more).
//   • s.stock = the boxes under my stall (as much as I like, but customers don't see it).
//   • s.stall = my stall's 6 places (3 at the back, 3 in front) with furniture on them (a table, a shelf, crates, a glass
//               case, a clothes rack, a barrel…), each with places for things. Customers only buy what's ON them.
//               Furniture comes from the second-hand shop or the carpenter (items with `fixture`).
//   • A nice stall (full, tidy, things on the right furniture, decorations, my pet) = more customers who pay more.

// ---------- The bag ----------

const MK_BAG_GROUPS = [
  { id: "all", icon: "🎒", english: "All", hebrew: "הַכֹּל" },
  { id: "nature", icon: "🪨", english: "Finds", hebrew: "מְצִיאוֹת", cats: ["stone", "crystal", "fossil", "shell", "beach", "nature", "coin", "antique"] },
  { id: "food", icon: "🍎", english: "Food", hebrew: "אֹכֶל", cats: ["produce", "spice", "sweet", "food", "drink", "petfood", "flower"] },
  { id: "make", icon: "🪵", english: "Materials", hebrew: "חֳמָרִים", cats: ["wood", "cloth", "supply", "mud", "salt", "tool", "ticket"] },
  { id: "made", icon: "💍", english: "Handmade", hebrew: "עֲבוֹדַת יָד", cats: ["jewelry", "clothing", "clothes", "beauty", "craft", "home", "furniture"] },
  { id: "stall", icon: "🪑", english: "For my stall", hebrew: "לַדּוּכָן", cats: ["fixture", "decor"] },
  { id: "other", icon: "🧸", english: "Other", hebrew: "אַחֵר" },
];
const MK_SORTS = [
  { id: "value", english: "💰 Worth", hebrew: "💰 שׁוֹוִי" },
  { id: "new", english: "🕒 Newest", hebrew: "🕒 הֲכִי חָדָשׁ" },
  { id: "rare", english: "★ Rarest", hebrew: "★ הֲכִי נָדִיר" },
  { id: "name", english: "🔤 Name", hebrew: "🔤 שֵׁם" },
  { id: "count", english: "🔢 How many", hebrew: "🔢 כַּמּוּת" },
];

function mkGroupOf(item) {
  for (const g of MK_BAG_GROUPS) if (g.cats && g.cats.includes(item.cat)) return g.id;
  return "other";
}

// How many different things my bag holds, and how many are in it now.
function mkBagSize() {
  const s = mkSave();
  let size = s.bagSize || MK.bagSize;
  if (typeof mkPetsWithMe === "function" && mkPetsWithMe().some((pet) => pet.kind === "dog")) size += 8; // (a dog with me carries 8 more)
  return size;
}
function mkBagUsed() { const s = mkSave(); return Object.keys(s.inv).filter((id) => s.inv[id] > 0).length; }
// Is there room in my bag for this thing? (more of something I already carry always fits)
function mkBagRoom(id) { return mkCount(id) > 0 || mkBagUsed() < mkBagSize(); }
function mkBagFullHint() {
  mkHint("Your bag is full! Sell something, or buy a bigger bag.", "הַתִּיק מָלֵא! מוֹכְרִים מַשֶּׁהוּ, אוֹ קוֹנִים תִּיק גָּדוֹל.");
  playSound("wrong", 0.6);
}

function mkSortItems(list, by, counts) {
  const s = mkSave();
  const key = {
    value: (it) => -(it.price * (counts[it.id] || 1)),
    new: (it) => -(s.got[it.id] || s.album[it.id] || 0),
    rare: (it) => -((it.rare || 0) * 100000 + it.price),
    name: (it) => 0,
    count: (it) => -(counts[it.id] || 0),
  }[by] || ((it) => -it.price);
  const sorted = list.sort((a, b) => key(a) - key(b) || String(a.t).localeCompare(String(b.t), mkLang()));
  // favorites first
  return sorted.sort((a, b) => (s.fav[b.id] ? 1 : 0) - (s.fav[a.id] ? 1 : 0));
}

// One item card (the bag, the stall, the lists): its picture, name, a tag; ⭐ / 🔒 marks.
function mkItemCard(it, tag, onTap, cls = "mk-card") {
  const s = mkSave();
  const card = mkNode("button", cls);
  card.type = "button";
  card.dataset.id = it.id;
  card.append(mkItemPic(it));
  card.append(mkTwo(mkNode("span", "mk-card-name"), { t: it.t, n: it.n }));
  if (tag) card.append(mkNode("span", "mk-card-price", tag));
  if (s.fav[it.id] || s.lock[it.id]) card.append(mkNode("span", "mk-card-marks", (s.fav[it.id] ? "⭐" : "") + (s.lock[it.id] ? "🔒" : "")));
  if (it.rare) card.classList.add("mk-rare" + it.rare);
  card.addEventListener("click", () => { try { onTap(it, card); } catch (error) { reportProblem(error, "market card"); } });
  return card;
}

// The backpack window has 4 tabs (Daniel 2026-12-31: "the backpack button should also have a me section and favors and book
// of items"): my things, me, favors and orders (and pets), and the album. The 👤 📜 📖 buttons open the same window.
const MK_BAG_TABS = [
  ["bag", "🎒", "Bag", "תִּיק", () => mkOpenBag()],
  ["me", "👤", "Me", "אֲנִי", () => mkOpenMe()],
  ["book", "📜", "Favors", "טוֹבוֹת", () => mkOpenBook("tasks")],
  ["album", "📖", "Item book", "סֵפֶר הַפְּרִיטִים", () => mkOpenAlbum()],
];
function mkBagTabs(body, on) {
  const row = mkNode("div", "mk-bagtabs");
  for (const [id, icon, en, he, go] of MK_BAG_TABS) {
    const b = mkNode("button", "mk-bagtab" + (id === on ? " on" : ""));
    b.type = "button"; b.dataset.tab = id;
    const words = mkNode("span", "mk-bagtab-words"); setBilingual(words, en, he);
    b.append(mkNode("span", "mk-bagtab-icon", icon), words);
    b.addEventListener("click", () => { playSound("tick", 0.6); go(); body.scrollTop = 0; });
    row.append(b);
  }
  body.prepend(row);
}

function mkOpenBag(group, sortBy) {
  const s = mkSave();
  mk.bagView = { group: group || (mk.bagView && mk.bagView.group) || "all", sort: sortBy || (mk.bagView && mk.bagView.sort) || "value" };
  const ids = Object.keys(s.inv).filter((id) => mkItem(id) && s.inv[id] > 0);
  const total = ids.reduce((sum, id) => sum + mkItem(id).price * s.inv[id], 0);
  const panel = mkPanel("🎒", `My bag: ${ids.length} of ${mkBagSize()}`, `הַתִּיק שֶׁלִּי: ${ids.length} מִתּוֹךְ ${mkBagSize()}`);
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  mkBagTabs(body, "bag");
  const sum = mkNode("p", "mk-panel-sub");
  setBilingual(sum, `Money: ${mkDigits(s.money)} · Things worth about ${mkDigits(total)}`, `כֶּסֶף: ${mkDigits(s.money)} · דְּבָרִים בְּשׁוֹוִי ${mkDigits(total)} בְּעֵרֶךְ`);
  body.append(sum);
  if (typeof mkLoadLine === "function") { const w = mkNode("p", "mk-panel-tip"); const [en, he] = mkLoadLine(); setBilingual(w, en, he); body.append(w); } // (how heavy: market-needs.js)
  // how full the bag is
  const bar = mkNode("div", "mk-bagbar");
  const fill = mkNode("i");
  fill.style.width = Math.min(100, (ids.length / mkBagSize()) * 100) + "%";
  if (ids.length >= mkBagSize()) bar.classList.add("full");
  bar.append(fill);
  body.append(bar);
  if (!ids.length) { const p = mkNode("p", "mk-panel-sub"); setBilingual(p, "Nothing yet. Find things (✨) or buy some!", "עוֹד אֵין כְּלוּם. מוֹצְאִים (✨) אוֹ קוֹנִים!"); body.append(p); return; }
  // the groups (with how many in each) and the sorting
  const items = ids.map(mkItem);
  const tabs = mkNode("div", "mk-chips");
  for (const g of MK_BAG_GROUPS) {
    const n = g.id === "all" ? items.length : items.filter((it) => mkGroupOf(it) === g.id).length;
    if (!n && g.id !== "all") continue;
    const b = mkNode("button", "mk-chipbtn" + (mk.bagView.group === g.id ? " on" : ""));
    b.type = "button";
    setBilingual(b, `${g.icon} ${g.english} ${n}`, `${g.icon} ${g.hebrew} ${n}`);
    b.addEventListener("click", () => mkOpenBag(g.id));
    tabs.append(b);
  }
  body.append(tabs);
  const sorts = mkNode("div", "mk-chips mk-sorts");
  for (const o of MK_SORTS) {
    const b = mkNode("button", "mk-chipbtn small" + (mk.bagView.sort === o.id ? " on" : ""));
    b.type = "button";
    setBilingual(b, o.english, o.hebrew);
    b.addEventListener("click", () => mkOpenBag(null, o.id));
    sorts.append(b);
  }
  body.append(sorts);
  const shown = mkSortItems(items.filter((it) => mk.bagView.group === "all" || mkGroupOf(it) === mk.bagView.group), mk.bagView.sort, s.inv);
  const grid = mkNode("div", "mk-grid");
  for (const it of shown) grid.append(mkItemCard(it, `×${s.inv[it.id]} · ≈${mkDigits(it.price)}${mkPerUnit(it)}`, () => mkOpenThing(it)));
  body.append(grid);
  const tip = mkNode("p", "mk-panel-tip");
  setBilingual(tip, "⭐ = favorite · 🔒 = never sell it", "⭐ = מוֹעֲדָף · 🔒 = לֹא מוֹכְרִים");
  body.append(tip);
}

// One thing, big: what it is, what it's worth, ⭐ / 🔒, feed my pet with it…
function mkOpenThing(it) {
  const s = mkSave();
  const panel = mkPanel("🔎", "A closer look", "מִקָּרוֹב"); // (the name is big just below)
  const body = panel.querySelector(".mk-panel-body");
  const card = mkNode("div", "mk-found");
  card.append(mkItemPic(it, "mk-found-pic"));
  const name = mkNode("div", "mk-found-name");
  mkTwo(name, { t: it.t, n: it.n });
  card.append(name);
  if (it.rare) card.append(mkNode("div", "mk-stars", mkStars(it)));
  const value = mkNode("p", "mk-found-value");
  setBilingual(value, `You have ${s.inv[it.id] || 0} · worth about ${mkDigits(it.price)}${mkPerUnit(it)} each`, `יֵשׁ לָכֶם ${s.inv[it.id] || 0} · שָׁוֶה בְּעֵרֶךְ ${mkDigits(it.price)}${mkPerUnit(it)} כָּל אֶחָד`);
  card.append(value);
  const cat = MK_SAY[mkLang()].cats[it.cat];
  if (cat) { const c = mkNode("p", "mk-panel-sub"); mkTwo(c, { t: cat[0], n: cat[1] }); card.append(c); }
  body.append(card);
  const row = mkNode("div", "mk-thing-actions");
  const button = (english, hebrew, go, on) => { const b = mkNode("button", "mk-act" + (on ? " mk-good-act" : "")); b.type = "button"; setBilingual(b, english, hebrew); b.addEventListener("click", go); row.append(b); };
  button("🔊 Hear it", "🔊 לִשְׁמֹעַ", () => mkSpeak(it.t));
  button(s.fav[it.id] ? "⭐ Starred" : "☆ Star it", s.fav[it.id] ? "⭐ מְסֻמָּן" : "☆ לְסַמֵּן", () => { if (s.fav[it.id]) delete s.fav[it.id]; else s.fav[it.id] = 1; mkStore(); mkOpenThing(it); }, s.fav[it.id]);
  button(s.lock[it.id] ? "🔒 Kept (not for sale)" : "🔓 Keep it", s.lock[it.id] ? "🔒 שָׁמוּר (לֹא לִמְכִּירָה)" : "🔓 לִשְׁמֹר", () => { if (s.lock[it.id]) delete s.lock[it.id]; else s.lock[it.id] = 1; mkStore(); mkOpenThing(it); }, s.lock[it.id]);
  if (typeof mkFeedable === "function" && mkFeedable(it)) button("🍽️ Feed my pet", "🍽️ לְהַאֲכִיל", () => { mkClosePanel(); mkFeedPet(it); });
  if (mkInHouse() && mkHomeKind(it)) button("🪑 Put it in my house", "🪑 לָשִׂים בַּבַּיִת", () => mkPutDown(it.id), true);
  if (it.bag && it.bag > (s.bagSize || MK.bagSize)) button("🎒 Use this bag", "🎒 לְהִשְׁתַּמֵּשׁ בַּתִּיק", () => { s.bagSize = it.bag; mkAdd(it.id, -1); mkStore(); playSound("item"); mkOpenBag(); });
  body.append(row);
  const back = mkNode("button", "mk-act mk-quiet"); back.type = "button";
  setBilingual(back, "← Back to my bag", "← חֲזָרָה לַתִּיק");
  back.addEventListener("click", () => mkOpenBag());
  body.append(back);
}

// ---------- My stall: what's on display ----------

function mkLayout() { return mkSave().stall.layout; }
function mkDisplayCount(id) {
  let n = 0;
  for (const pos of mkLayout()) for (const slot of pos.slots || []) if (slot && slot.id === id) n += slot.n || 0;
  return n;
}
function mkDisplayItems() {
  const seen = new Set(), list = [];
  for (const pos of mkLayout()) for (const slot of pos.slots || []) {
    if (!slot || !slot.n || seen.has(slot.id)) continue;
    const it = mkItem(slot.id);
    if (it) { seen.add(slot.id); list.push(it); }
  }
  return list;
}
// A customer bought one: take it off the table (the fullest place first).
function mkTakeFromDisplay(id) {
  let best = null;
  for (const pos of mkLayout()) for (let i = 0; i < (pos.slots || []).length; i++) {
    const slot = pos.slots[i];
    if (slot && slot.id === id && (!best || slot.n > best.slot.n)) best = { pos, i, slot };
  }
  if (!best) return false;
  best.slot.n--;
  if (best.slot.n <= 0) best.pos.slots[best.i] = null;
  return true;
}
// (Until 2026-12-30e this was called mkStock, and market-supply.js has another mkStock that replaced it: whatever went
// into the boxes was gone. Never give two functions one name!)
function mkBoxes(id, n) {
  const s = mkSave();
  s.stock[id] = Math.max(0, (s.stock[id] || 0) + n);
  if (!s.stock[id]) delete s.stock[id];
}
// Give back what was lost that way: each time left a trace in s.sup, "lemon:3" = 3 lemons (a shop's own supplies are
// "deli:lemon"). Into the boxes, or into my bag if I have no stall. Called from mkStart; true = something came back.
function mkFindLost() {
  const s = mkSave(), box = typeof mkOwn === "function" && mkOwn().shop ? s.stock : s.inv;
  let n = 0;
  for (const key of Object.keys(s.sup || {})) {
    const m = key.match(/^(.+):(-?\d+)$/);
    if (!m || !mkItem(m[1])) continue;
    if (Number(m[2]) > 0) { box[m[1]] = (box[m[1]] || 0) + Number(m[2]); n += Number(m[2]); }
    delete s.sup[key];
  }
  if (n) mkStore();
  return n > 0;
}

// How nice my stall is: 0…100, and tips to make it nicer.
const MK_FIT = {
  crate: ["produce", "food", "spice", "wood", "mud", "salt"], basket: ["produce", "sweet", "shell", "flower", "food", "spice", "beach", "nature"],
  barrel: ["spice", "food", "salt", "mud", "produce"], case: ["jewelry", "coin", "crystal", "antique", "fossil"],
  rack: ["clothing", "clothes", "cloth"], shelf: null, table: null,
};
function mkAppeal() {
  const s = mkSave();
  const tips = [];
  let total = 0, filled = 0, fit = 0, groups = 0, rare = 0;
  const cats = new Set();
  for (const pos of mkLayout()) {
    if (!pos.type) continue;
    const slots = pos.slots || [];
    total += slots.length;
    const here = {};
    for (const slot of slots) {
      if (!slot || !slot.n) continue;
      const it = mkItem(slot.id);
      if (!it) continue;
      filled++; cats.add(it.cat);
      here[it.cat] = (here[it.cat] || 0) + 1;
      const good = MK_FIT[pos.type];
      if (good && good.includes(it.cat)) fit++;
      if (it.rare >= 2 && pos.type === "case") rare += 2; else if (it.rare >= 2) rare += 0.5;
    }
    if (Object.values(here).some((n) => n >= 2)) groups++;
  }
  let score = 0;
  score += total ? (filled / total) * 40 : 0;
  score += Math.min(6, cats.size) * 3;
  score += Math.min(5, groups) * 3;
  score += Math.min(8, fit) * 2;
  score += Math.min(8, rare);
  if (s.stall.hang) score += 6;
  if (s.stall.floor) score += 6;
  if (typeof mkActivePet === "function" && mkActivePet()) score += 6;
  score = Math.max(0, Math.min(100, Math.round(score)));
  if (total && filled < total * 0.7) tips.push(["Fill the empty places.", "מְמַלְּאִים אֶת הַמְּקוֹמוֹת הָרֵיקִים."]);
  if (groups < 2) tips.push(["Put things of the same kind together.", "שָׂמִים דְּבָרִים מֵאוֹתוֹ סוּג בְּיַחַד."]);
  if (fit < 3) tips.push(["Fruit in crates, jewelry in glass, clothes on racks.", "פֵּרוֹת בְּאַרְגָּזִים, תַּכְשִׁיטִים בְּוִיטְרִינָה, בְּגָדִים עַל מִתְלֶה."]);
  if (!s.stall.hang || !s.stall.floor) tips.push(["Decorate! A lantern or a rug brings people in.", "מְקַשְּׁטִים! פָּנָס אוֹ שָׁטִיחַ מוֹשְׁכִים אֲנָשִׁים."]);
  if (mkLayout().filter((p) => p.type).length < 4) tips.push(["More furniture = more room for things.", "עוֹד רָהִיטִים = עוֹד מָקוֹם לִדְבָרִים."]);
  return { score, tips, filled, total };
}
function mkAppealPay() { return 0.9 + mkAppeal().score / 100 * 0.35; }   // nicer stall → customers pay up to 25% more
function mkAppealWait() { return 1.5 - mkAppeal().score / 100 * 0.9; }   // nicer stall → customers come sooner

// ---------- Arranging my stall ----------
// The left side shows my stall from the front (market-scenes.js mkDrawStallFront); the right side, my things.
// Tap a thing, then a place on the stall. Tap a place to take its things back into the boxes.

function mkArrangeLayout() {
  return mkLayout().map((pos) => ({ fixture: pos.type, slots: (pos.slots || []).map((slot) => slot && slot.n ? { item: mkItem(slot.id), n: slot.n } : null) }));
}

function mkArrange() {
  const sc = mk.scene;
  sc.pick = sc.pick || null; // what I'm holding: { from: "inv" | "stock", id } or { fixture: itemId }
  document.getElementById("mk-goods").replaceChildren();
  const s = mkSave();
  const appeal = mkAppeal();
  const stars = "★".repeat(Math.round(appeal.score / 20)) + "☆".repeat(5 - Math.round(appeal.score / 20));
  mkHintIn(sc.pick ? "Now tap a place on your stall." : `Your stall: ${stars} (${appeal.score}/100). Tap a thing, then a place on the stall.`,
    sc.pick ? "עַכְשָׁו לוֹחֲצִים עַל מָקוֹם בַּדּוּכָן." : `הַדּוּכָן שֶׁלָּכֶם: ${stars} (${appeal.score}/100). לוֹחֲצִים עַל דָּבָר, וְאָז עַל מָקוֹם בַּדּוּכָן.`);
  mkList((box) => {
    // the appeal meter and one tip
    const meter = mkNode("div", "mk-appeal");
    const fill = mkNode("i"); fill.style.width = appeal.score + "%";
    meter.append(fill);
    box.append(meter);
    if (appeal.tips.length) { const tip = mkNode("p", "mk-panel-tip"); setBilingual(tip, "💡 " + appeal.tips[0][0], "💡 " + appeal.tips[0][1]); box.append(tip); }
    const section = (english, hebrew, list, from, tag) => {
      if (!list.length) return;
      const head = mkNode("h4", "mk-list-head"); setBilingual(head, english, hebrew); box.append(head);
      const grid = mkNode("div", "mk-grid mk-grid-small");
      for (const it of list) {
        const card = mkItemCard(it, tag(it), () => {
          if (it.fixture || it.decor) sc.pick = { fixture: it.id, from };
          else sc.pick = sc.pick && sc.pick.id === it.id && sc.pick.from === from ? null : { id: it.id, from };
          playSound("key", 0.6);
          mkArrange();
        }, "mk-card small");
        if (sc.pick && (sc.pick.id === it.id || sc.pick.fixture === it.id) && sc.pick.from === from) card.classList.add("on");
        grid.append(card);
      }
      box.append(grid);
    };
    const inv = Object.keys(s.inv).map(mkItem).filter((it) => it && s.inv[it.id] > 0 && !s.lock[it.id] && it.cat !== "tool" && it.cat !== "ticket");
    const stock = Object.keys(s.stock).map(mkItem).filter((it) => it && s.stock[it.id] > 0);
    section("📦 In my stall's boxes", "📦 בַּקֻּפְסָאוֹת שֶׁל הַדּוּכָן", mkSortItems(stock, "value", s.stock), "stock", (it) => `×${s.stock[it.id]}`);
    section("🎒 In my bag", "🎒 בַּתִּיק", mkSortItems(inv, "value", s.inv), "inv", (it) => `×${s.inv[it.id]}`);
    if (!inv.length && !stock.length) { const p = mkNode("p", "mk-empty"); setBilingual(p, "Nothing to put out. Find things (✨) or buy some!", "אֵין מָה לָשִׂים. מוֹצְאִים (✨) אוֹ קוֹנִים!"); box.append(p); }
  });
  mkActions([
    { english: "📦 Put my bag in the boxes", hebrew: "📦 מְרוֹקְנִים אֶת הַתִּיק לַקֻּפְסָאוֹת", go: () => { mkUnloadBag(); mkArrange(); } },
    { english: "✨ Arrange it for me", hebrew: "✨ תְּסַדְּרוּ לִי", hand: "arrange", go: () => { mkAutoArrange(); playSound("item"); mkArrange(); } },
    { english: "🛎️ Open for customers", hebrew: "🛎️ פּוֹתְחִים לַלָּקוֹחוֹת", cls: "mk-good-act", go: () => mkStallMode("sell") },
  ]);
}

// Everything in my bag (but tools, tickets, pet food, kept things) into the stall's boxes.
function mkUnloadBag() {
  const s = mkSave();
  let moved = 0;
  for (const id of Object.keys(s.inv)) {
    const it = mkItem(id);
    if (!it || s.lock[id] || ["tool", "ticket", "petfood", "pettoy"].includes(it.cat) || it.bag) continue;
    mkBoxes(id, s.inv[id]); moved += s.inv[id]; delete s.inv[id];
  }
  mkStore();
  playSound(moved ? "grab" : "wrong", 0.7);
}

// Put a thing I'm holding on a place (or take things back).
function mkArrangeTap(hit) {
  const sc = mk.scene, s = mkSave();
  const pos = mkLayout()[hit.pos];
  if (!pos) return;
  const pick = sc.pick;
  // a piece of furniture or a decoration I'm holding
  if (pick && pick.fixture) {
    const it = mkItem(pick.fixture);
    const take = () => { if (pick.from === "stock") mkBoxes(it.id, -1); else mkAdd(it.id, -1); };
    if (it && it.fixture) {
      if (pos.type) { mkHint("Empty the old furniture and take it away first.", "קֹדֶם מְרוֹקְנִים וּמְפַנִּים אֶת הָרָהִיט הַיָּשָׁן."); return; }
      take();
      pos.type = it.fixture; pos.fx = it.id; pos.slots = new Array(MK.fixtureSlots[it.fixture] || 3).fill(null);
    } else if (it && it.decor) {
      const old = s.stall[it.decor];
      if (old) mkBoxes(old, 1);
      take();
      s.stall[it.decor] = it.id;
    }
    sc.pick = null; playSound("thump", 0.7); mkStore(); mkArrange(); return;
  }
  // the furniture itself (no place on it): take it away if it's empty
  if (hit.slot < 0) {
    if (!pos.type) { mkHint("Pick a piece of furniture from your things first (🪑).", "קֹדֶם בּוֹחֲרִים רָהִיט מֵהַדְּבָרִים שֶׁלָּכֶם (🪑)."); return; }
    if ((pos.slots || []).some((slot) => slot && slot.n)) { mkHint("Empty it first: tap each thing on it.", "קֹדֶם מְרוֹקְנִים: לוֹחֲצִים עַל כָּל דָּבָר שֶׁעָלָיו."); return; }
    if (!pos.fx) { mkHint("This one came with your stall: it stays.", "הָרָהִיט הַזֶּה בָּא עִם הַדּוּכָן: הוּא נִשְׁאָר."); return; }
    mkBoxes(pos.fx, 1);
    pos.type = null; pos.fx = null; pos.slots = [];
    playSound("thump", 0.6); mkStore(); mkArrange(); return;
  }
  const slot = pos.slots[hit.slot];
  if (!pick) {
    // take what's there back into the boxes
    if (slot && slot.n) { mkBoxes(slot.id, slot.n); pos.slots[hit.slot] = null; playSound("swish", 0.5); mkStore(); mkArrange(); }
    return;
  }
  const have = pick.from === "stock" ? (s.stock[pick.id] || 0) : (s.inv[pick.id] || 0);
  if (!have) { sc.pick = null; mkArrange(); return; }
  if (slot && slot.n && slot.id !== pick.id) mkBoxes(slot.id, slot.n); // (what was there goes back to the boxes)
  const n = (slot && slot.id === pick.id ? slot.n : 0) + have;
  pos.slots[hit.slot] = { id: pick.id, n };
  if (pick.from === "stock") mkBoxes(pick.id, -have); else mkAdd(pick.id, -have);
  sc.pick = null;
  playSound("grab", 0.7);
  mkStore();
  mkArrange();
}

// Put things out by itself: each piece of furniture gets the kinds that suit it, the same kinds together.
function mkAutoArrange() {
  const s = mkSave();
  // everything back into the boxes first (with my bag, except what I keep)
  for (const pos of mkLayout()) for (let i = 0; i < (pos.slots || []).length; i++) { const slot = pos.slots[i]; if (slot && slot.n) mkBoxes(slot.id, slot.n); pos.slots[i] = null; }
  mkUnloadBag();
  // furniture I own (in the boxes) goes into the empty places
  for (const pos of mkLayout()) {
    if (pos.type) continue;
    const fx = Object.keys(s.stock).map(mkItem).find((it) => it && it.fixture && s.stock[it.id] > 0);
    if (!fx) break;
    pos.type = fx.fixture; pos.fx = fx.id; pos.slots = new Array(MK.fixtureSlots[fx.fixture] || 3).fill(null);
    mkBoxes(fx.id, -1);
  }
  const pool = Object.keys(s.stock).map(mkItem).filter((it) => it && !it.fixture && !it.decor && !["tool", "ticket"].includes(it.cat))
    .sort((a, b) => b.price * s.stock[b.id] - a.price * s.stock[a.id]);
  const used = new Set();
  const place = (pos, it) => { const i = pos.slots.indexOf(null); if (i < 0) return false; pos.slots[i] = { id: it.id, n: s.stock[it.id] }; mkBoxes(it.id, -s.stock[it.id]); used.add(it.id); return true; };
  // furniture with favorite kinds first, then the rest, grouping by kind
  const order = [...mkLayout()].filter((p) => p.type).sort((a, b) => (MK_FIT[b.type] ? 1 : 0) - (MK_FIT[a.type] ? 1 : 0));
  for (const pos of order) {
    const good = MK_FIT[pos.type];
    let list = pool.filter((it) => !used.has(it.id) && (!good || good.includes(it.cat)));
    if (!good) { // a table or shelf: the biggest group first
      const byCat = {};
      for (const it of list) (byCat[it.cat] = byCat[it.cat] || []).push(it);
      list = Object.values(byCat).sort((a, b) => b.length - a.length).flat();
    }
    for (const it of list) if (!place(pos, it)) break;
  }
  // decorations from the boxes
  for (const id of Object.keys(s.stock)) {
    const it = mkItem(id);
    if (it && it.decor && !s.stall[it.decor]) { s.stall[it.decor] = id; mkBoxes(id, -1); }
  }
  mkStore();
}

// The stall seen from the front, on the left (arranging) — drawn every frame by mkDrawScene2 (market-life.js).
function mkDrawArrange(ctx, W, H) {
  const sc = mk.scene, s = mkSave();
  if (typeof mkDrawStallFront !== "function") { ctx.fillStyle = "#e9dcc0"; ctx.fillRect(0, 0, W, H); return; }
  const pet = typeof mkActivePet === "function" ? mkActivePet() : null;
  sc.hits = mkDrawStallFront(ctx, W, H, mkArrangeLayout(), {
    country: mk.country, awning: ["#f2b134", "#fff7e0"], hang: s.stall.hang ? mkItem(s.stall.hang) : null, floor: s.stall.floor ? mkItem(s.stall.floor) : null,
    pet: pet || null, highlight: sc.pick ? { pos: -1, slot: -1 } : null,
  }) || [];
}
mkFace.addEventListener("pointerdown", (event) => {
  const sc = mk.scene;
  if (!mk.on || !sc || sc.kind !== "mine" || sc.mode !== "arrange" || !sc.hits) return;
  const rect = mkFace.getBoundingClientRect();
  const k = mkFace.width / rect.width;
  const x = (event.clientX - rect.left) * k, y = (event.clientY - rect.top) * k;
  // the smallest box under the finger (a place on a table before the table itself)
  const hits = sc.hits.filter((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h).sort((a, b) => a.w * a.h - b.w * b.h);
  if (hits.length) mkArrangeTap(hits[0]);
});

// ---------- My stall on the map: my things on its counter ----------

function mkMyStallSprites(sprites, ctx) {
  const mine = mk.zone.points.find((p) => p.kind === "mine");
  if (!mine || typeof mkDrawStallGoods !== "function") return;
  const items = [];
  for (const pos of mkLayout()) for (const slot of pos.slots || []) if (slot && slot.n) { const it = mkItem(slot.id); if (it) items.push(it); }
  if (!items.length) return;
  const t = MK.tile, [bx, by, bw, bh] = mine.goods || mine.box;
  sprites.push({ y: (by + bh) * t - 1, draw: () => { try { mkDrawStallGoods(ctx, bx * t, by * t, bw * t, bh * t, items.slice(0, 10)); } catch (error) { reportProblem(error, "market my stall"); } } });
}

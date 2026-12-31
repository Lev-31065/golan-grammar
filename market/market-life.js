// market-life.js — MARKET TRADERS 2: life in the world (Daniel 2026-12-22: "learn from the games out there with whole
// worlds and lots of personalities and pets and relationship dynamics").
//   • THE CLOCK: a day lasts MK.dayMinutes real minutes; mornings are golden, nights are blue with the lamps lit.
//   • FRIENDS: every trader has ❤️ hearts (0–10). Buying, selling, chatting (once a day), gifts they love and favors
//     raise them; insults lower them. Friends give better prices and tell you more (gossip about each other!).
//     Rivals get jealous if you've just bought from the other one (the lines are in market-people-*-more.js).
//   • FAVORS: each day a few traders have something to ask (❗ over their stall): bring them a thing, get paid and loved.
//   • PETS: feed a stray cat (or a puppy, a rock hyrax…) a few times and it comes home with you: it follows you, brings
//     you little presents, sits on your stall's counter (customers love it). A dog carries 8 more things.
//   • 📜 THE NOTEBOOK: my favors, my orders at the craftsmen, my people (hearts), my pets.

// ---------- The clock ----------

function mkDay() { return Math.floor(mkSave().clock / 1440) + 1; }
function mkHour() { return (mkSave().clock % 1440) / 60; }
function mkClockText() {
  const m = Math.floor(mkSave().clock % 1440);
  const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0");
  const icon = h >= 20 || h < 5 ? "🌙" : h < 7 ? "🌅" : h >= 17 ? "🌇" : "☀️";
  return `${icon} ${h}:${mm}`;
}
// How dark it is: 0 (day) … 1 (night).
function mkNight() {
  const h = mkHour();
  if (h >= 21 || h < 4.5) return 1;
  if (h >= 17.5) return (h - 17.5) / 3.5;
  if (h < 7) return 1 - (h - 4.5) / 2.5;
  return 0;
}
function mkShowClock() {
  const place = document.getElementById("mk-place");
  if (!place) return;
  let el = place.querySelector(".mk-clock");
  if (!el) { el = mkNode("small", "mk-clock"); place.append(el); }
  const text = `${mkClockText()} · ${typeof mkWeekdayText === "function" ? mkWeekdayText() : mkDay()}`;
  if (el.textContent !== text) el.textContent = text;
}

function mkTick(dt) {
  const s = mkSave();
  const day = mkDay();
  s.clock += dt * 1440 / (MK.dayMinutes * 60);
  if (mkDay() !== day || s.offersDay !== mkDay()) mkNewDay();
  mk.clockShown = (mk.clockShown || 0) + dt;
  if (mk.clockShown > 1) { mk.clockShown = 0; mkShowClock(); }
  if (!mk.scene && mk.zone) mkMovePet(dt);
}

// A new day: some traders have a favor to ask.
function mkNewDay() {
  const s = mkSave();
  s.offersDay = mkDay();
  s.offers = {};
  const traders = (mkPeople().traders || []).filter((p) => p.id !== "gate" && mkZoneList().some((z) => ((typeof MK_ROSTER !== "undefined" && MK_ROSTER[mk.country][z]) || []).includes(p.id)));
  const busy = new Set(s.tasks.map((task) => task.by));
  const pool = shuffle(traders.filter((p) => !busy.has(p.id))).sort((a, b) => mkHearts(b.id) - mkHearts(a.id) + (Math.random() - 0.5) * 4);
  for (const p of pool.slice(0, typeof mkRequestsToday === "function" ? mkRequestsToday() : MK.requestsPerDay)) { // (more while I have no shop: market-needs.js)
    const want = mkRequestItem(p);
    if (want) s.offers[p.id] = want;
  }
}

// What a trader might ask for: from their wants (ids or kinds), something they don't sell themselves and I can get.
function mkRequestItem(person) {
  const wants = person.wants && person.wants.length ? person.wants : person.buys || [];
  const sellers = new Set(Object.values(typeof MK_ROSTER !== "undefined" ? MK_ROSTER[mk.country] : {}).flat());
  const gettable = (it) => (it.found && it.found.length) || (it.sold || []).some((id) => sellers.has(id));
  const list = mkItems().filter((it) => (wants.includes(it.id) || wants.includes(it.cat)) && !(it.sold || []).includes(person.id) && gettable(it) && it.price <= 400 && it.cat !== "ticket");
  const it = mkPick(list);
  if (!it) return null;
  const n = it.price < 15 ? 2 + Math.floor(Math.random() * 2) : 1;
  return { item: it.id, n, reward: Math.round(it.price * n * 1.6 + 10) };
}

// ---------- Day and night on the map ----------

function mkDrawDaylight(ctx, z, view) {
  const night = mkNight();
  const h = mkHour();
  const dusk = h > 16.5 && h < 20 ? Math.sin(((h - 16.5) / 3.5) * Math.PI) : h > 5 && h < 8 ? Math.sin(((h - 5) / 3) * Math.PI) * 0.7 : 0;
  if (dusk > 0.02) { ctx.fillStyle = `rgba(255,140,60,${0.16 * dusk})`; ctx.fillRect(view.x, view.y, view.w, view.h); }
  if (night < 0.02) return;
  ctx.fillStyle = `rgba(18,26,64,${0.5 * night})`;
  ctx.fillRect(view.x, view.y, view.w, view.h);
  // the lamps
  const t = MK.tile;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const [lx, ly] of z.lamps || []) {
    const x = lx * t, y = ly * t;
    if (x < view.x - t * 3 || x > view.x + view.w + t * 3 || y < view.y - t * 3 || y > view.y + view.h + t * 3) continue;
    const g = ctx.createRadialGradient(x, y, 0, x, y, t * 2.4);
    g.addColorStop(0, `rgba(255,190,100,${0.42 * night})`); g.addColorStop(1, "rgba(255,160,60,0)");
    ctx.fillStyle = g; ctx.fillRect(x - t * 2.4, y - t * 2.4, t * 4.8, t * 4.8);
  }
  // a little light around me, so I can see where I go
  const g = ctx.createRadialGradient(mk.me.x, mk.me.y - t * 0.4, 0, mk.me.x, mk.me.y - t * 0.4, t * 2);
  g.addColorStop(0, `rgba(255,220,170,${0.22 * night})`); g.addColorStop(1, "rgba(255,220,170,0)");
  ctx.fillStyle = g; ctx.fillRect(mk.me.x - t * 2, mk.me.y - t * 2.4, t * 4, t * 4);
  ctx.restore();
}

// ❗ a favor to ask · 📦 I have what they asked for · ✅ my order is ready (over the trader's head).
function mkMarkerOf(p) {
  const s = mkSave();
  if (s.orders.some((o) => o.by === p.id && o.ready <= Date.now())) return "✅";
  if (s.tasks.some((task) => task.by === p.id && mkCount(task.item) >= task.n)) return "📦";
  if (s.offers[p.id] && !s.tasks.some((task) => task.by === p.id)) return "❗";
  return s.orders.some((o) => o.by === p.id) ? "⏳" : null;
}
function mkDrawMarkers(ctx) {
  const s = mkSave(), t = MK.tile;
  for (const p of mk.zone.points) {
    if (p.kind !== "trader") continue;
    const icon = mkMarkerOf(p);
    if (!icon) continue;
    const spot = mkTraderSpot(p);
    const bob = Math.sin(mk.time * 3 + p.x) * 3;
    const x = spot.x, y = spot.y - t * 1.35 + bob;
    ctx.fillStyle = "rgba(255,252,240,0.95)";
    mkEllipse(ctx, x, y, t * 0.27, t * 0.27); ctx.fill();
    ctx.strokeStyle = icon === "❗" ? "#e0a10e" : icon === "✅" ? "#2e8b57" : "#8a6a3a"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.font = `${Math.round(t * 0.3)}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(icon, x, y + 1);
    ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
  }
}

// ---------- Friends ----------

function mkFriend(id) {
  const s = mkSave();
  if (!s.fr[id] || typeof s.fr[id] !== "object") s.fr[id] = { p: 0 };
  return s.fr[id];
}
function mkHearts(id) { const f = mkSave().fr[id]; return f ? Math.max(0, Math.min(10, Math.floor((f.p || 0) / MK.hearts))) : 0; }
function mkHeartText(id) { const h = mkHearts(id); return "❤️".repeat(Math.min(5, Math.ceil(h / 2))) + "🤍".repeat(5 - Math.min(5, Math.ceil(h / 2))); }
const MK_LEVELS = [["Stranger", "זָר"], ["Acquaintance", "מַכָּר"], ["Acquaintance", "מַכָּר"], ["Friend", "חָבֵר"], ["Friend", "חָבֵר"], ["Good friend", "חָבֵר טוֹב"], ["Good friend", "חָבֵר טוֹב"], ["Close friend", "חָבֵר קָרוֹב"], ["Close friend", "חָבֵר קָרוֹב"], ["Best friend", "חָבֵר הֲכִי טוֹב"], ["Best friend", "חָבֵר הֲכִי טוֹב"]];

function mkFriendAdd(person, points) {
  if (!person) return;
  const id = typeof person === "string" ? person : person.id;
  const who = typeof person === "string" ? mkPersonById(person) : person;
  const before = mkHearts(id);
  const f = mkFriend(id);
  f.p = Math.max(0, Math.min(MK.hearts * 10 + 99, (f.p || 0) + points));
  f.met = 1;
  const after = mkHearts(id);
  if (after > before && who) {
    const name = who.name ? (mkLang() === "he" ? who.name[1] || who.name[0] : who.name[0]) : id;
    const nameHe = who.name ? (mkLang() === "he" ? who.name[0] : who.name[1] || who.name[0]) : id;
    mkLater(1.6, () => {
      showToast(after === 1 ? `❤️ ${name}: 1 heart!` : `❤️ ${name}: ${after} hearts!`, after === 1 ? `❤️ ${nameHe}: לֵב אֶחָד!` : `❤️ ${nameHe}: ${after} לְבָבוֹת!`);
      playSound("win", 0.6);
      if (mk.scene && mk.scene.person === who) mkSay(mkTheir(who, "levelUp", { name: who.name }, "levelUp"), "laugh");
    });
  }
  mkUpdateTitleHearts();
}
function mkUpdateTitleHearts() {
  const sc = mk.scene;
  const el = document.getElementById("mk-scene-title");
  if (!sc || !el || !sc.person || sc.kind === "pet") return;
  let h = el.querySelector(".mk-hearts");
  if (!h) { h = mkNode("span", "mk-hearts"); el.append(h); }
  h.textContent = mkHeartText(sc.person.id);
}

function mkBought(person, paid) {
  const s = mkSave();
  const f = mkFriend(person.id);
  let points = 12;
  if (f.boughtDay !== mkDay()) { points += 15; f.boughtDay = mkDay(); }
  mkFriendAdd(person, points);
  if (person.id !== "gate") s.lastBuy = { id: person.id, day: mkDay() };
  void paid;
}

// When I step up to a trader: hearts in the title, jealousy, a favor, a delivery. True = it took over the scene.
function mkTraderOpened(person) {
  const s = mkSave();
  mkFriend(person.id).met = 1;
  mkUpdateTitleHearts();
  const sc = mk.scene;
  // they're jealous: I just bought from their rival today
  if (s.lastBuy && s.lastBuy.day === mkDay() && s.lastBuy.id !== person.id && (person.rivals || []).includes(s.lastBuy.id) && Math.random() < 0.7) {
    const rival = mkPersonById(s.lastBuy.id);
    if (rival) mkLater(2.4, () => { if (mk.scene === sc && sc.step === "browse") mkSay(mkTheir(person, "jealous", { name: rival.name }, "jealous"), "annoyed"); });
  }
  // I brought what they asked for?
  const task = s.tasks.find((x) => x.by === person.id);
  if (task) {
    const item = mkItem(task.item);
    if (item && mkCount(task.item) >= task.n) {
      sc.special = { item, en: `📦 Give them: ${mkEnName(item)}`, he: `📦 מוֹסְרִים: ${mkLang() === "he" ? item.t : item.n}`, go: () => {
        if (mk.scene !== sc) return;
        mkList(null);
        sc.step = "favor";
        // (2026-12-24e, Daniel: the dialogue was "really messed up": they never said a word about the order. Now they
        // notice it, I hand it over with the SAME line the button shows, and they pay saying how much.)
        mkSay(mkOrderLine("see", { item, askForm: true }), "happy");
        mkHintIn(`📦 Your order: ${task.n > 1 ? task.n + " × " : ""}${mkEnName(item)} = ${mkDigits(task.reward)}. Hand it over!`, `📦 הַהַזְמָנָה: ${task.n > 1 ? task.n + " × " : ""}${mkLang() === "he" ? item.t : item.n} = ${mkDigits(task.reward)}. מוֹסְרִים!`);
        const handOver = mkPhrase("deliver", { item, askForm: true });
        mkActions([
          { line: handOver, cls: "mk-good-act", go: () => mkDeliver(person, task, handOver) },
          { english: "Later", hebrew: "אַחַר כָּךְ", cls: "mk-quiet", go: () => mkTraderMode("start") },
        ]);
        mkGoods([item], () => {}, { tag: () => `×${task.n}` });
      } };
      return true;
    }
    if (Math.random() < 0.4 && item) mkLater(2.2, () => { if (mk.scene === sc && sc.step === "browse") mkSay(mkTheir(person, "waiting", { item, askForm: true }, "waiting"), "think"); });
    return false;
  }
  // a favor to ask today
  const offer = s.offers[person.id];
  if (offer && s.tasks.length < 4) {
    const item = mkItem(offer.item);
    if (!item) return false;
    sc.special = { item, en: "❗ They have a request", he: "❗ יֵשׁ בַּקָּשָׁה", go: () => {
      if (mk.scene !== sc) return;
      mkList(null);
      sc.step = "favor";
      mkSay(mkTheir(person, "request", { item, askForm: true }, "request"), "think");
      mkGoods([item], () => {}, { tag: () => `×${offer.n}` });
      mkHintIn(`Bring ${offer.n > 1 ? offer.n + " × " : ""}${mkEnName(item)}. Reward: ${mkDigits(offer.reward)} and ❤️.`, `לְהָבִיא ${offer.n > 1 ? offer.n + " × " : ""}${item.t}. פְּרָס: ${mkDigits(offer.reward)} וְ-❤️.`);
      mkActions([
        { english: "👍 Yes, I'll bring it!", hebrew: "👍 כֵּן, אָבִיא!", cls: "mk-good-act", go: () => {
          s.tasks.push({ by: person.id, item: offer.item, n: offer.n, reward: offer.reward, day: mkDay(), zone: mk.zone.id });
          delete s.offers[person.id];
          mkStore();
          playSound("item");
          mkSay(mkTheir(person, "thanks", { item }), "happy");
          mkHint("📜 Added to your notebook.", "📜 נוֹסַף לַמַּחְבֶּרֶת.");
          mkLater(1.4, () => mk.scene === sc && mkTraderMode("start"));
        } },
        { english: "Not now", hebrew: "לֹא עַכְשָׁו", cls: "mk-quiet", go: () => { delete s.offers[person.id]; mkStore(); mkTraderMode("start"); } },
      ]);
    } };
    return false;
  }
  return false;
}

// What a shopkeeper says about an order (no "I" verbs in Hebrew: they can be a man or a woman; the female forms are
// for talking to a girl).
const MK_ORDER_SAY = {
  he: { see: [["אָה, הִגַּעְתָּ! יֵשׁ לְךָ {item} בִּשְׁבִילִי?", "Oh, you're here! Do you have {item} for me?", "אָה, הִגַּעְתְּ! יֵשׁ לָךְ {item} בִּשְׁבִילִי?"]],
    pay: [["תּוֹדָה רַבָּה! הִנֵּה {price}, כְּמוֹ שֶׁסִּכַּמְנוּ.", "Thank you so much! Here's {price}, as we agreed."], ["מְצֻיָּן, בְּדִיּוּק מָה שֶׁהָיָה חָסֵר! הִנֵּה {price}.", "Great, just what was missing! Here's {price}."]] },
  es: { see: [["¡Ah, llegaste! ¿Tienes {item} para mí?", "Oh, you're here! Do you have {item} for me?"]],
    pay: [["¡Muchas gracias! Aquí tienes {price}, como quedamos.", "Thank you so much! Here's {price}, as we agreed."], ["¡Perfecto, justo lo que faltaba! Aquí tienes {price}.", "Perfect, just what was missing! Here's {price}."]] },
  en: { see: [["Oh, you're here! Do you have {item} for me?", "הנה הגעת! יש לך {item} בשבילי?"]],
    pay: [["Thank you so much! Here's {price}, as we agreed.", "תודה רבה! הנה {price}, כמו שסיכמנו."], ["Great, just what I needed! Here's {price}.", "מצוין, בדיוק מה שהיה חסר! הנה {price}."]] },
  de: { see: [["Ah, da bist du! Hast du {item} für mich?", "הנה הגעת! יש לך {item} בשבילי?"]],
    pay: [["Vielen Dank! Hier sind {price}, wie abgemacht.", "תודה רבה! הנה {price}, כמו שסיכמנו."], ["Super, genau das hat gefehlt! Hier sind {price}.", "מצוין, בדיוק מה שהיה חסר! הנה {price}."]] },
};
function mkOrderLine(key, v) { const L = MK_ORDER_SAY[mkLang()] || MK_ORDER_SAY.en; return mkFill(mkPick(L[key]), v); }

function mkDeliver(person, task, said) {
  const s = mkSave();
  if (!s.tasks.includes(task) || mkCount(task.item) < task.n) return; // (already handed over: a second tap does nothing)
  const item = mkItem(task.item);
  const sc = mk.scene;
  mkActions([]); // (no answers while they answer)
  mkISay(said || mkPhrase("deliver", { item, askForm: true }));
  mkAdd(task.item, -task.n);
  s.tasks = s.tasks.filter((x) => x !== task);
  mkMoney(task.reward);
  s.stats.favors = (s.stats.favors || 0) + 1;
  // (a shop that uses it as a material: its stock goes up too, market-supply.js)
  if (typeof mkSupplyOf === "function" && mkSupplyOf(person.id).some((n) => n.id === task.item)) { const st = mkStock(person.id, task.item); st.v = Math.min(MK_SUP.cap, st.v + task.n); }
  mkStore();
  mkLater(1.2, () => {
    if (mk.scene !== sc) return;
    mkSay(mkOrderLine("pay", { item, price: task.reward }), "laugh");
    playSound("win");
    mkFloat(`+${mkDigits(task.reward)} ❤️`);
    mkHintIn(`📦 Order done: +${mkDigits(task.reward)} and ❤️`, `📦 הַהַזְמָנָה נִמְסְרָה: +${mkDigits(task.reward)} וְ-❤️`);
    mkLater(2.4, () => { // (after their thank-you: a new heart may bring a line of its own)
      mkFriendAdd(person, 100);
      mkLater(2.2, () => mk.scene === sc && mkTraderMode("start"));
    });
  });
}

// The trader's other tabs: 🎁 a gift, 💬 a chat (🛠️ make is market-craft.js's).
function mkTraderMode2(mode) {
  if (mode === "make") return typeof mkCraftMode === "function" ? (mkCraftMode(), true) : false;
  if (mode === "gift") { mkGiftMode(mk.scene.person); return true; }
  if (mode === "chat") { mkChatMode(mk.scene.person); return true; }
  return false;
}

function mkTaste(person, item) {
  const has = (list) => (list || []).includes(item.id) || (list || []).includes(item.cat);
  if (has(person.loves)) return "giftLove";
  if (has(person.hates)) return "giftHate";
  if (has(person.likes)) return "giftLike";
  return "giftMeh";
}

function mkGiftMode(person) {
  const s = mkSave();
  const mine = Object.keys(s.inv).map(mkItem).filter((it) => it && s.inv[it.id] > 0 && !s.lock[it.id] && it.cat !== "ticket");
  const f = mkFriend(person.id);
  mkGoods(mkSortItems(mine, "value", s.inv), (it) => {
    const sc = mk.scene;
    if (sc.step === "gifting") return;
    sc.step = "gifting";
    mkMarkCard(it);
    mkISay(mkPhrase("gift", { item: it }));
    mkAdd(it.id, -1);
    const taste = mkTaste(person, it);
    const first = f.giftDay !== mkDay();
    f.giftDay = mkDay();
    (f.known = f.known || {})[it.id] = taste;
    const points = { giftLove: 80, giftLike: 45, giftMeh: 20, giftHate: -30 }[taste];
    mkStore();
    mkLater(1.3, () => {
      mkSay(mkTheir(person, taste, { item: it }, taste), taste === "giftLove" ? "laugh" : taste === "giftHate" ? "annoyed" : taste === "giftLike" ? "happy" : "calm");
      if (taste === "giftLove") playSound("win", 0.7);
      mkFriendAdd(person, first ? points : Math.min(points, 5));
      if (!first && points > 0) mkHint("One gift a day counts the most: come back tomorrow!", "מַתָּנָה אַחַת בְּיוֹם הֲכִי נֶחְשֶׁבֶת: חוֹזְרִים מָחָר!");
      mkLater(1.6, () => { if (mk.scene && mk.scene.person === person) mkGiftMode(person); });
    });
  }, { tag: (it) => `×${s.inv[it.id]}${f.known && f.known[it.id] ? " " + { giftLove: "😍", giftLike: "🙂", giftMeh: "😐", giftHate: "😖" }[f.known[it.id]] : ""}`, empty: ["Nothing to give yet.", "עוֹד אֵין מָה לָתֵת."] });
  mk.scene.step = "browse";
  mkHintIn(f.giftDay === mkDay() ? "You already gave a gift today." : "Give a gift. What do they love?",
    f.giftDay === mkDay() ? "כְּבָר נְתַתֶּם מַתָּנָה הַיּוֹם." : "נוֹתְנִים מַתָּנָה. מָה הֵם אוֹהֲבִים?");
  mkActions([{ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene() }]);
}

function mkChatMode(person) {
  const f = mkFriend(person.id);
  const sc = mk.scene;
  const lines = shuffle([...mkSpeechLines("chat", person.lines && person.lines.chat, person)]); // (as hard as my level: market-speech.js)
  const gossip = mkSpeechLevel() < 5 ? [] : shuffle([...((person.lines && person.lines.gossip) || [])]); // (gossip is hard: from speech level 5)
  // friends tell you more: the gossip comes once you have a heart
  const all = mkHearts(person.id) >= 1 ? [...gossip.slice(0, 2), ...lines, ...gossip.slice(2)] : lines;
  sc.said = 0;
  const next = () => {
    if (!mk.scene || mk.scene !== sc) return;
    const line = all[sc.said++ % Math.max(1, all.length)];
    mkSay(line ? mkFill(line, { name: person.name }) : mkTheir(person, "hello", { name: person.name }), ["happy", "laugh", "calm", "think"][sc.said % 4]);
    if (f.chatDay !== mkDay()) { f.chatDay = mkDay(); mkFriendAdd(person, 15); }
  };
  next();
  mkGoods([], () => {});
  mkHintIn(mkHearts(person.id) >= 1 ? "Tap the bubble to translate." : "Chat every day to become friends!",
    mkHearts(person.id) >= 1 ? "לוֹחֲצִים עַל הַבּוּעָה לְתַרְגּוּם." : "מְדַבְּרִים כָּל יוֹם כְּדֵי לְהִתְחַבֵּר!");
  mkActions([
    { english: "💬 More", hebrew: "💬 עוֹד", go: next },
    { english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene() },
  ]);
}

// ---------- 📜 The notebook ----------

const mkPortraitCache = new Map();
function mkPortraitPic(look, key) {
  if (mkPortraitCache.has(key)) return mkPortraitCache.get(key);
  const c = document.createElement("canvas");
  c.width = c.height = 96;
  const ctx = c.getContext("2d");
  try { mkDrawPortrait(ctx, 48, 44, 26, look, "happy", 0, false); } catch (error) { reportProblem(error, "market portrait pic"); }
  const url = c.toDataURL();
  mkPortraitCache.set(key, url);
  return url;
}
function mkPetPic(pet, key) {
  if (mkPortraitCache.has(key)) return mkPortraitCache.get(key);
  const c = document.createElement("canvas");
  c.width = c.height = 96;
  const ctx = c.getContext("2d");
  try { if (typeof mkDrawPetPortrait === "function") mkDrawPetPortrait(ctx, 48, 50, 30, pet, "happy", false); } catch (error) { reportProblem(error, "market pet pic"); }
  const url = c.toDataURL();
  mkPortraitCache.set(key, url);
  return url;
}
function mkWhereIs(id) {
  for (const z of mkZoneList()) if (((typeof MK_ROSTER !== "undefined" && MK_ROSTER[mk.country][z]) || []).includes(id)) return z;
  const p = mkPersonById(id);
  return p && p.zone ? p.zone : null;
}

function mkOpenBook(tab) {
  const s = mkSave();
  mk.bookTab = tab || mk.bookTab || "tasks";
  const panel = mkPanel("📜", "My notebook", "הַמַּחְבֶּרֶת שֶׁלִּי");
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  mkBagTabs(body, "book"); // (the backpack window: market-bag.js)
  const tabs = mkNode("div", "mk-chips");
  if (mk.bookTab === "people") mk.bookTab = "tasks"; // (❤️ My people moved to the big map, 2026-12-24)
  for (const [id, en, he] of [["tasks", "📋 Favors & orders", "📋 טוֹבוֹת וְהַזְמָנוֹת"], ["pets", "🐾 My pets", "🐾 חַיּוֹת הַמַּחְמָד"]]) {
    const b = mkNode("button", "mk-chipbtn" + (mk.bookTab === id ? " on" : ""));
    b.type = "button"; setBilingual(b, en, he);
    b.addEventListener("click", () => mkOpenBook(id));
    tabs.append(b);
  }
  body.append(tabs);
  const name = (p) => p ? mkTwo(mkNode("span", "mk-row-name"), { t: p.name[0], n: p.name[1] || p.name[0] }) : mkNode("span", "mk-row-name", "?");
  const row = (pic, parts, right) => {
    const r = mkNode("div", "mk-row");
    if (pic) { const img = mkNode("img", "mk-row-pic"); img.src = pic; r.append(img); }
    const mid = mkNode("div", "mk-row-mid");
    for (const part of parts) if (part) mid.append(part);
    r.append(mid);
    if (right) r.append(right);
    body.append(r);
    return r;
  };
  const sub = (english, hebrew) => { const p = mkNode("small", "mk-row-sub"); setBilingual(p, english, hebrew); return p; };
  if (mk.bookTab === "tasks") {
    if (!s.tasks.length && !s.orders.length) { const p = mkNode("p", "mk-panel-sub"); setBilingual(p, "Nothing yet. Traders with ❗ want to ask you something.", "עוֹד אֵין כְּלוּם. סוֹחֲרִים עִם ❗ רוֹצִים לְבַקֵּשׁ מַשֶּׁהוּ."); body.append(p); }
    for (const task of s.tasks) {
      const item = mkItem(task.item), p = mkPersonById(task.by);
      if (!item) continue;
      const z = mkWhereIs(task.by);
      const have = mkCount(task.item);
      const r = row(mkItemPicture(item, 96), [mkTwo(mkNode("b"), { t: `${task.n > 1 ? task.n + " × " : ""}${item.t}`, n: item.n }), name(p),
        sub(`${z ? MK_ZONE_ICONS[z] + " " : ""}Reward ${mkDigits(task.reward)} · you have ${have} of ${task.n}`, `${z ? MK_ZONE_ICONS[z] : ""} פְּרָס ${mkDigits(task.reward)} · יֵשׁ לָכֶם ${have} מִתּוֹךְ ${task.n}`)], mkNode("span", "mk-row-tag", have >= task.n ? "📦✓" : "…"));
      const drop = mkNode("button", "mk-mini"); drop.type = "button"; drop.textContent = "✕"; drop.title = "Give up";
      drop.addEventListener("click", () => { s.tasks = s.tasks.filter((x) => x !== task); mkStore(); mkOpenBook(); });
      r.append(drop);
    }
    for (const o of s.orders) {
      const item = mkItem(o.item), p = mkPersonById(o.by);
      if (!item) continue;
      const left = Math.max(0, Math.ceil((o.ready - Date.now()) / 60000));
      const z = mkWhereIs(o.by);
      row(mkItemPicture(item, 96), [mkTwo(mkNode("b"), { t: item.t, n: item.n }), name(p),
        left ? sub(`${z ? MK_ZONE_ICONS[z] : ""} 🛠️ Ready in ${left} min`, `${z ? MK_ZONE_ICONS[z] : ""} 🛠️ מוּכָן בְּעוֹד ${left} דַּקּוֹת`) : sub(`${z ? MK_ZONE_ICONS[z] : ""} ✅ Ready! Go and pick it up.`, `${z ? MK_ZONE_ICONS[z] : ""} ✅ מוּכָן! הוֹלְכִים לָקַחַת.`)], mkNode("span", "mk-row-tag", left ? "⏳" : "✅"));
    }
  } else if (mk.bookTab === "people") {
    const everyone = [...(mkPeople().traders || []), ...(mkPeople().street || [])].filter((p) => s.fr[p.id] && s.fr[p.id].met);
    everyone.sort((a, b) => (s.fr[b.id].p || 0) - (s.fr[a.id].p || 0));
    if (!everyone.length) { const p = mkNode("p", "mk-panel-sub"); setBilingual(p, "Talk to the traders to meet them!", "מְדַבְּרִים עִם הַסּוֹחֲרִים כְּדֵי לְהַכִּיר אוֹתָם!"); body.append(p); }
    for (const p of everyone) {
      const h = mkHearts(p.id), lvl = MK_LEVELS[h];
      const z = mkWhereIs(p.id);
      const known = (s.fr[p.id].known && Object.entries(s.fr[p.id].known).filter(([, v]) => v === "giftLove").map(([id]) => mkItem(id)).filter(Boolean)) || [];
      const parts = [name(p), sub(`${z ? MK_ZONE_ICONS[z] + " " : ""}${lvl[0]}`, `${z ? MK_ZONE_ICONS[z] + " " : ""}${lvl[1]}`)];
      if (known.length) parts.push(sub(`😍 Loves: ${known.map(mkEnName).join(", ")}`, `😍 אוֹהֵב: ${known.map((it) => it.t).join(", ")}`));
      if ((p.rivals || []).length && h >= 3) { const r = mkPersonById(p.rivals[0]); if (r) parts.push(sub(`⚡ Rival: ${r.name[1] || r.name[0]}`, `⚡ יָרִיב: ${r.name[0]}`)); }
      row(mkPortraitPic(p.look, "p-" + mk.country + p.id), parts, mkNode("span", "mk-row-tag", mkHeartText(p.id)));
    }
  } else {
    if (!s.pets.length) { const p = mkNode("p", "mk-panel-sub"); setBilingual(p, "No pets yet. Feed a street animal 🐈 and take it home!", "עוֹד אֵין חַיּוֹת. מַאֲכִילִים חַיַּת רְחוֹב 🐈 וְלוֹקְחִים אוֹתָהּ הַבַּיְתָה!"); body.append(p); }
    s.pets.forEach((pet, i) => {
      const hungry = Date.now() - (pet.fed || 0) > MK.petHungry * 60000;
      const parts = [mkNode("b", null, pet.name), sub(`${"❤️".repeat(Math.min(5, Math.ceil((pet.love || 0) / 2)))} ${hungry ? "· 🍽️ Hungry" : "· 😊 Happy"}`, `${"❤️".repeat(Math.min(5, Math.ceil((pet.love || 0) / 2)))} ${hungry ? "· 🍽️ רָעֵב" : "· 😊 שָׂמֵחַ"}`)];
      mkPetsFixOld();
      const withMe = !pet.home;
      const btn = mkNode("button", "mk-mini" + (withMe ? " on" : ""));
      btn.type = "button";
      setBilingual(btn, withMe ? "🐾 With me" : "🏠 At home", withMe ? "🐾 אִתִּי" : "🏠 בַּבַּיִת");
      btn.addEventListener("click", () => { if (mkSetPetHome(pet, withMe)) mkOpenBook(); });
      row(mkPetPic(pet, "pet-" + i + pet.kind + pet.c1), parts, btn);
    });
  }
}

// ---------- Pets ----------

// Since 2026-12-23 (Daniel: when his sister adopted a new cat, her first cat "was removed"): EVERY pet I adopt walks
// with me (up to MK.petsWithMe), in a little line behind me, until I leave it at my house (market-home.js).
// A pet's `home: true` = it lives in my house; otherwise it's with me. (Before, only one pet, `s.petOn`, could come
// along and the others silently went "home", a home you couldn't visit.)
function mkPetsFixOld() {
  const s = mkSave();
  if (s.petsV === 2) return;
  for (const pet of s.pets) pet.home = false;                 // old saves: everyone comes back to me
  s.pets.forEach((pet, i) => { if (i >= MK.petsWithMe) pet.home = true; });
  s.petsV = 2;
}
function mkPetsWithMe() { mkPetsFixOld(); return mkSave().pets.filter((pet) => !pet.home); }
function mkPetsAtHome() { mkPetsFixOld(); return mkSave().pets.filter((pet) => pet.home); }
// Leave a pet at home (atHome = true) or take it with me. Returns false if too many are with me already.
function mkSetPetHome(pet, atHome) {
  if (!atHome && pet.home && mkPetsWithMe().length >= MK.petsWithMe) {
    showToast(`🐾 Only ${MK.petsWithMe} pets can walk with you. Leave one home.`, `🐾 רַק ${MK.petsWithMe} חַיּוֹת יְכוֹלוֹת לָלֶכֶת אִתְּכֶם. מַשְׁאִירִים אַחַת בַּבַּיִת.`);
    return false;
  }
  pet.home = Boolean(atHome);
  mkStore();
  mkPlacePet();
  return true;
}
// The first pet with me (for the things that only need one: a dog's bigger bag, the pet on my stall's counter…).
function mkActivePet() { return mkPetsWithMe()[0] || null; }
const MK_PET_FOOD = { cat: ["petfood", "fish"], dog: ["petfood"], hyrax: ["produce", "petfood"], rabbit: ["produce", "petfood"], tortoise: ["produce", "petfood"], hedgehog: ["petfood"], parrot: ["petfood", "spice"] };
// (Mexico, Seattle and Berlin have no pet food in their shops: animals there eat ordinary food, fruit and vegetables.)
function mkHasPetFood() {
  if (mkHasPetFood.country !== mk.country) { mkHasPetFood.country = mk.country; mkHasPetFood.yes = mkItems().some((it) => it.cat === "petfood"); }
  return mkHasPetFood.yes;
}
function mkFeedable(it, pet) {
  if (!pet) return mkPetsWithMe().some((p) => mkFeedable(it, p)) || ((Boolean(mk.home) || (typeof mkInHouse === "function" && mkInHouse())) && mkPetsAtHome().some((p) => mkFeedable(it, p)));
  if (!it) return false;
  if (!mkHasPetFood()) return it.cat === "food" || it.cat === "produce";
  if (it.cat === "petfood") return !it.pet || it.pet.includes(pet.kind);
  if (pet.kind === "parrot") return it.id === "garinim" || it.id === "bird-seeds";
  return (MK_PET_FOOD[pet.kind] || []).includes(it.cat) && (it.cat !== "produce" || it.price < 20);
}

// The look of a stray animal in this spot (always the same one).
function mkStrayLook(key, kind) {
  if (typeof mkPetRandom === "function") return mkPetRandom(kind, key);
  const rand = mkRand(key);
  const kinds = typeof MK_PET_KINDS !== "undefined" ? MK_PET_KINDS : {};
  const info = kinds[kind] || {};
  const colors = info.colors || [["#e0a060", "#fff4e0"], ["#3a3a3a", "#ffffff"], ["#9a9a9a", "#e8e8e8"], ["#f2f2f2", "#e0a060"]];
  const pats = info.patterns || ["solid", "tabby", "tuxedo", "calico"];
  const c = colors[Math.floor(rand() * colors.length)];
  return { kind, c1: Array.isArray(c) ? c[0] : c, c2: Array.isArray(c) ? c[1] : "#ffffff", pat: pats[Math.floor(rand() * pats.length)] };
}

// Arriving in a place: the strays there, and my pet next to me.
function mkArrive(z) {
  const s = mkSave();
  const kind = z.id === "nature" ? "hyrax" : z.id === "hills" ? "dog" : z.id === "beach" ? null : "cat";
  mk.strays = [];
  if (kind) (z.petSpots || []).forEach(([x, y, part], i) => {
    const key = part ? `${mk.country}-${part}` : `${mk.country}-${z.id}-${i}`; // (a big place's spot keeps its old part's key: mkmJoin)
    // (adopted? After a while another animal, with another look, comes to live there: there is always one more to find)
    const g = s.strayGen[key];
    if (s.strays[key] === "home") {
      if (g && Date.now() - g.at < MK.strayBack * 60000) return;
      delete s.strays[key];
      if (!g) s.strayGen[key] = { n: 1, at: 0 }; // (adopted before 2026-12-29)
    }
    const n = (s.strayGen[key] && s.strayGen[key].n) || 0;
    mk.strays.push({ key, x: (x + 0.5) * MK.tile, y: (y + 0.8) * MK.tile, pet: mkStrayLook(n ? `${key}~${n}` : key, kind), phase: Math.random() * 9, baby: kind === "dog" });
  });
  mkPlacePet();
  mk.petGiftAt = mk.time + MK.petGiftEvery[0] + Math.random() * (MK.petGiftEvery[1] - MK.petGiftEvery[0]);
}
// Where each pet with me is on the map: mk.petsPos[i] goes with mkPetsWithMe()[i].
function mkPlacePet() {
  mk.petsPos = mkPetsWithMe().map((pet, i) => ({ pet, x: mk.me.x - MK.tile * (0.6 + i * 0.45), y: mk.me.y + MK.tile * (0.2 + (i % 2) * 0.3), dir: "down", step: 0, moving: false }));
}

function mkMovePet(dt) {
  const pets = mkPetsWithMe();
  if (!pets.length) { mk.petsPos = []; return; }
  if (!mk.petsPos || mk.petsPos.length !== pets.length || mk.petsPos.some((p, i) => p.pet !== pets[i])) mkPlacePet();
  const t = MK.tile;
  const dir = mk.me.dir;
  const behind = { down: [0, -0.7], up: [0, 0.7], left: [0.7, 0], right: [-0.7, 0] }[dir] || [0, 0.7];
  // a little line: the first pet follows me, each next one follows the pet in front of it
  // (standing still: each pet sits in its own spot around me, so they don't pile up)
  const around = [[-0.85, 0.15], [0.85, 0.15], [-0.55, -0.55], [0.55, -0.55], [0, 0.6]];
  mk.petsPos.forEach((p, i) => {
    let gx, gy;
    if (mk.me.moving) {
      const lead = i === 0 ? mk.me : mk.petsPos[i - 1];
      const gap = i === 0 ? 1 : 0.62;
      const side = i === 0 ? 0 : (i % 2 ? 0.22 : -0.22); // (a bit to the side, so they don't stand on each other)
      gx = lead.x + (behind[0] * gap + (behind[1] ? side : 0)) * t; gy = lead.y + (behind[1] * gap + (behind[0] ? side : 0)) * t;
    } else {
      const [ox, oy] = around[i % around.length];
      gx = mk.me.x + ox * t; gy = mk.me.y + oy * t;
    }
    const dx = gx - p.x, dy = gy - p.y, d = Math.hypot(dx, dy);
    if (d > t * 6) { p.x = gx; p.y = gy; }
    else if (d > t * 0.35) {
      const sp = Math.min(d, MK.walkSpeed * 1.2 * t * dt * (d > t * 2 ? 1.5 : 1));
      p.x += dx / d * sp; p.y += dy / d * sp;
      p.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
      p.step += dt * 3; p.moving = true;
    } else p.moving = false;
  });
  // a little present now and then (from one of my pets, when fed and fond of me)
  if (mk.time > (mk.petGiftAt || 0)) {
    mk.petGiftAt = mk.time + MK.petGiftEvery[0] + Math.random() * (MK.petGiftEvery[1] - MK.petGiftEvery[0]);
    const pet = mkPick(pets);
    const fed = Date.now() - (pet.fed || 0) < MK.petHungry * 60000;
    const part = typeof mkAreaHere === "function" ? mkAreaHere() : mk.zone.id, here = part === "quarter" ? mk.zone.quarterFinds || "town" : part; // (the part of a big place I'm in)
    const pool = mkItems().filter((it) => (it.found || []).includes(here) && (it.rare || 0) <= 1 && !it.cash);
    const it = mkPick(pool);
    if (fed && (pet.love || 0) >= 2 && it && mkBagRoom(it.id) && !mk.busy) {
      const fresh = mkAdd(it.id, 1);
      mkStore();
      { const at = (mk.petsPos || []).find((p) => p.pet === pet); if (at) { const k = mk.cam.s / mk.cam.dpr, box = mkEl.getBoundingClientRect(); mkFlyTo(it, { x: box.left + (at.x - mk.cam.x) * k, y: box.top + (at.y - MK.tile * 0.4 - mk.cam.y) * k }, mkBagButton(), { size: 56, text: "+1" }); } }
      playSound(pet.kind === "parrot" ? "squawk" : "item", 0.7);
      showToast(`🐾 ${pet.name} brought you ${mkEnName(it)}!${fresh ? " 📖" : ""}`, `🐾 ${pet.name} הֵבִיא לָכֶם ${it.t}!${fresh ? " 📖" : ""}`);
      if (pet.kind === "parrot") mkSpeak(it.t, null, { id: "parrot" + pet.name, look: { age: "kid" } }); // (the parrot says its name: in the language you learn)
    }
  }
}

function mkPetSprites(sprites, ctx) {
  const t = MK.tile;
  // (a pet's size on the map: its kind's size, a bit bigger than life so it reads next to the people)
  const petH = (pet, baby) => t * 1.4 * ((typeof MK_PET_KINDS !== "undefined" && MK_PET_KINDS[pet.kind] && MK_PET_KINDS[pet.kind].size) || 0.45) * (baby ? 0.8 : 1);
  const draw = typeof mkDrawPet === "function" ? mkDrawPet : null;
  if (!draw) return;
  for (const st of mk.strays || []) {
    const pose = Math.sin(mk.time * 0.3 + st.phase) > 0.6 ? "sleep" : "sit";
    sprites.push({ x: st.x, y: st.y, draw: () => {
      try { draw(ctx, st.x, st.y, petH(st.pet, st.baby), st.pet, "down", null, pose); } catch (error) { reportProblem(error, "market stray"); }
      if ((mkSave().strays[st.key] || 0) > 0) { ctx.font = `${Math.round(t * 0.22)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("💗".repeat(Math.min(3, mkSave().strays[st.key])), st.x, st.y - t * 0.62); ctx.textAlign = "start"; }
    } });
  }
  // every pet with me (mk.petsPos: mkMovePet)
  for (const p of mk.petsPos || []) {
    const pet = p.pet;
    sprites.push({ y: p.y, draw: () => {
      const happy = (mk.petHappyUntil || 0) > mk.time;
      try { draw(ctx, p.x, p.y, petH(pet), pet, p.dir, p.moving ? p.step : null, happy ? "happy" : p.moving ? "walk" : "sit"); } catch (error) { reportProblem(error, "market pet"); }
      if (happy) { ctx.font = `${Math.round(t * 0.26)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("💕", p.x, p.y - t * 0.7 - (mk.petHappyUntil - mk.time) * 6); ctx.textAlign = "start"; }
      else if (Date.now() - (pet.fed || 0) > MK.petHungry * 60000) { ctx.font = `${Math.round(t * 0.22)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("🍽️", p.x + t * 0.25, p.y - t * 0.6); ctx.textAlign = "start"; }
    } });
  }
  // a cat with me sniffs out the nearest find
  if ((mk.petsPos || []).some((p) => p.pet.kind === "cat") && mk.spots.length) {
    const near = mk.spots.map((s) => ({ s, d: Math.hypot((s.x + 0.5) * t - mk.me.x, (s.y + 0.5) * t - mk.me.y) })).sort((a, b) => a.d - b.d)[0];
    if (near && near.d < t * 7 && (near.s.item.rare || 0) >= 1) sprites.push({ y: 99999, draw: () => {
      const x = (near.s.x + 0.5) * t, y = (near.s.y + 0.5) * t - t * 0.75 + Math.sin(mk.time * 5) * 4;
      ctx.font = `${Math.round(t * 0.3)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillText("🐾", x, y); ctx.textAlign = "start";
    } });
  }
}

// Tapping the world: my pet, a stray (then trees/mud/salt/the gate: market-craft.js).
function mkTapWorld(wx, wy, tx, ty) {
  const t = MK.tile;
  const mine = (mk.petsPos || []).find((p) => Math.hypot(p.x - wx, p.y - t * 0.25 - wy) < t * 0.6);
  if (mine) { mkOpenPet(mine.pet, null); return true; }
  const st = (mk.strays || []).find((a) => Math.hypot(a.x - wx, a.y - t * 0.25 - wy) < t * 0.6);
  if (st) {
    const sx = Math.floor(st.x / t), sy = Math.floor(st.y / t);
    const near = [[sx, sy + 1], [sx - 1, sy], [sx + 1, sy], [sx, sy - 1], [sx, sy]].find(([x, y]) => !mkSolid(mk.zone, x, y));
    if (near) mkWalkTo(near[0], near[1], () => mkOpenPet(st.pet, st));
    return true;
  }
  if (typeof mkTapCraft === "function" && mkTapCraft(wx, wy, tx, ty)) return true;
  return false;
}

const MK_PET_WORDS = { cat: ["חָתוּל", "cat", "gato", "Katze"], dog: ["כְּלַבְלָב", "puppy", "perrito", "Hündchen"], hyrax: ["שְׁפַן סֶלַע", "rock hyrax", "damán", "Klippschliefer"], hedgehog: ["קִפּוֹד", "hedgehog", "erizo", "Igel"], parrot: ["תֻּכִּי", "parrot", "perico", "Papagei"], tortoise: ["צָב", "tortoise", "tortuga", "Schildkröte"], rabbit: ["אַרְנָב", "rabbit", "conejo", "Kaninchen"] };
// An animal's word: [in the language I learn, in my own language].
function mkPetWord(kind) {
  const w = MK_PET_WORDS[kind] || [kind, kind, kind, kind];
  const at = { he: 0, en: 1, es: 2, de: 3 };
  return [w[at[mkLang()] ?? 1], mkGlossLang() === "he" ? w[0] : w[1]];
}
// A thing's name for the English text of a line: the English (Hebrew course), else the thing's own name (the
// translation fills it into the Spanish / German line as it is).
function mkEnName(it) { return mkLang() === "he" ? it.n : it.t; }

// Petting, feeding, adopting: the animal big on the left.
function mkOpenPet(pet, stray) {
  const s = mkSave();
  mk.scene = { kind: "pet", pet, stray, mood: "calm", enterAt: 0, talkUntil: 0, petted: false };
  const words = mkPetWord(pet.kind);
  mkOpenSceneShell(stray ? words[0] : pet.name, stray ? words[1] : "");
  const trust = () => (stray ? s.strays[stray.key] || 0 : 10);
  const refresh = () => {
    const sc = mk.scene;
    if (!sc || sc.kind !== "pet") return;
    const food = Object.keys(s.inv).map(mkItem).filter((it) => it && s.inv[it.id] > 0 && mkFeedable(it, pet));
    mkGoods(food, (it) => {
      mkAdd(it.id, -1);
      playSound("munch");
      sc.mood = "love"; sc.moodUntil = performance.now() + 1800;
      if (stray) s.strays[stray.key] = Math.min(3, Math.floor(trust()) + 1); // (💗 hearts over it, up to 3)
      else { pet.fed = Date.now(); pet.love = Math.min(10, (pet.love || 0) + 1); }
      mkISay(mkPhrase("petFeed", { name: [pet.name || words[0], pet.name || words[1]] }));
      mkStore();
      refresh();
    }, { tag: (it) => `×${s.inv[it.id]}`, empty: mkHasPetFood() ? ["No food for it. The pet shop has some!", "אֵין אֹכֶל בִּשְׁבִילוֹ. בַּחֲנוּת הַחַיּוֹת יֵשׁ!"] : ["No food for it. Buy some at a stall!", "אֵין אֹכֶל בִּשְׁבִילוֹ. בַּדּוּכָנִים יֵשׁ!"] });
    const acts = [
      { english: "✋ Pet it", hebrew: "✋ לְלַטֵּף", go: () => {
        playSound(pet.kind === "dog" ? "boing" : pet.kind === "parrot" ? "squawk" : "item", 0.6);
        sc.mood = "happy"; sc.moodUntil = performance.now() + 1500;
        mkISay(stray ? mkPhrase("petCall") : mkPhrase("petPraise", { name: [pet.name, pet.name] }));
        if (!sc.petted) { sc.petted = true; if (!stray) pet.love = Math.min(10, (pet.love || 0) + 0.5); mkStore(); }
        mk.petHappyUntil = mk.time + 2;
        refresh();
      } },
    ];
    if (stray && trust() >= MK.petTrust && s.pets.length < MK.maxPets) acts.unshift({ line: mkPhrase("adopt"), cls: "mk-good-act", go: () => mkAdoptNames(pet, stray) });
    if (!stray) {
      const withMe = !pet.home;
      acts.push({ english: withMe ? "🏠 Leave it at home" : "🐾 Take it with me", hebrew: withMe ? "🏠 לְהַשְׁאִיר בַּבַּיִת" : "🐾 לָקַחַת אִתִּי", go: () => { if (mkSetPetHome(pet, withMe)) refresh(); } });
    }
    acts.push({ english: "👋 Bye", hebrew: "👋 לְהִתְרָאוֹת", cls: "mk-quiet", go: () => mkCloseScene(true) });
    mkActions(acts);
    if (stray) {
      if (trust() < MK.petTrust) mkHintIn("It's hungry. Give it something to eat!", "הוּא רָעֵב. תְּנוּ לוֹ מַשֶּׁהוּ לֶאֱכֹל!");
      else if (s.pets.length >= MK.maxPets) mkHintIn(`You have ${MK.maxPets} pets already. No room for more!`, `כְּבָר יֵשׁ לָכֶם ${MK.maxPets} חַיּוֹת. אֵין מָקוֹם לְעוֹד!`);
      else mkHintIn("It trusts you! Take it home?", "הוּא בּוֹטֵחַ בָּכֶם! אֶפְשָׁר לָקַחַת אוֹתוֹ הַבַּיְתָה.");
    } else {
      const hungry = Date.now() - (pet.fed || 0) > MK.petHungry * 60000;
      mkHintIn(hungry ? `${pet.name} is hungry!` : `${pet.name} is happy. ❤️ ${Math.round(pet.love || 0)}/10`, hungry ? `${pet.name} רָעֵב!` : `${pet.name} שָׂמֵחַ. ❤️ ${Math.round(pet.love || 0)}/10`);
    }
  };
  refresh();
}

function mkAdoptNames(pet, stray) {
  const s = mkSave();
  const lists = MK_PET_NAMES[mkLang()] || MK_PET_NAMES[mk.country] || {};
  // (names no pet of mine has yet come first)
  const mine = new Set(s.pets.map((p) => p.name)), all = shuffle([...(lists[pet.kind] || lists.cat || ["Lulu", "Mitzi", "Shoko", "Pitzi", "Bamba", "Tutu"])]);
  const names = [...all.filter((n) => !mine.has(n)), ...all.filter((n) => mine.has(n))].slice(0, 6);
  mkISay(mkPhrase("adopt"));
  mkHintIn("What will you call it?", "בּוֹחֲרִים לוֹ שֵׁם:");
  mkGoods([], () => {});
  mkActions([...names.map((n) => ({ line: { t: n, n: "" }, go: () => {
    mkSpeak(n);
    mkPetsFixOld();
    // (a new pet walks with me, and the ones already with me STAY with me; too many with me = it waits at home)
    const room = mkPetsWithMe().length < MK.petsWithMe;
    const mine = { ...pet, name: n, love: 3, fed: Date.now(), at: Date.now(), home: !room };
    s.pets.push(mine);
    s.strays[stray.key] = "home";
    s.strayGen[stray.key] = { n: ((s.strayGen[stray.key] && s.strayGen[stray.key].n) || 0) + 1, at: Date.now() };
    mk.strays = (mk.strays || []).filter((a) => a !== stray);
    mkStore();
    playSound("win");
    if (room) showToast(`🐾 ${n} is yours! It follows you now.`, `🐾 ${n} שֶׁלָּכֶם! עַכְשָׁו הוּא הוֹלֵךְ אִתָּכֶם.`);
    else showToast(`🐾 ${n} is yours! It waits for you at home.`, `🐾 ${n} שֶׁלָּכֶם! הוּא מְחַכֶּה לָכֶם בַּבַּיִת.`);
    mkCloseScene(true);
    mkPlacePet();
  } })), { english: "← Back", hebrew: "← חֲזָרָה", cls: "mk-quiet", go: () => mkOpenPet(pet, stray) }]);
}

// Feed one of my pets (from the bag): the hungriest one with me (or at home, when I'm in my house) that eats it.
function mkFeedPet(it) {
  const pool = [...mkPetsWithMe(), ...(mk.home || (typeof mkInHouse === "function" && mkInHouse()) ? mkPetsAtHome() : [])].filter((p) => mkFeedable(it, p));
  const pet = pool.sort((a, b) => (a.fed || 0) - (b.fed || 0))[0];
  if (!pet) return;
  mkAdd(it.id, -1);
  pet.fed = Date.now();
  pet.love = Math.min(10, (pet.love || 0) + 1);
  mk.petHappyUntil = mk.time + 2;
  playSound("munch");
  mkStore();
}

// ---------- The stall view's new look (the backdrop, the person, the counter) ----------

const MK_SCENE_KINDS = { carpenter: "workwood", tailor: "workcloth", silversmith: "workjewel", cosmetics: "beauty", gate: "booth", lumberjack: "forest", farmstand: "forest", kiosk: "kiosk", deadsea: "kiosk", lifeguard: "sea" };
function mkBackdropKind(sc) {
  if (sc.kind === "mine") return "mine";
  const zone = mk.zone ? (typeof mkAreaHere === "function" ? mkAreaHere() : mk.zone.id) : "market"; // (the part of a big place I'm in)
  if (sc.kind === "pet" || sc.kind === "chat") return { streets: "street", hills: "forest", nature: "sea", beach: "sea", town: "street", quarter: "street" }[zone] || "stall";
  const id = sc.person && sc.person.id;
  if (MK_SCENE_KINDS[id]) return MK_SCENE_KINDS[id];
  const th = mk.zone && mk.zone.things.find((x) => x.trader === id);
  if (th && mk.zone.keepPrices) return th.kind === "cart" ? "kiosk" : th.kind === "stall" ? "stall" : "shop"; // (new Jerusalem: who moved to a stall stands in a stall)
  if (zone === "streets") return "shop";
  if (th && (th.kind === "kiosk" || th.kind === "hut" || th.kind === "cart")) return "kiosk";
  if (zone === "town") return "shop";
  return "stall";
}

function mkDrawScene2(ctx, W, H, now) {
  const sc = mk.scene;
  if (typeof mkDrawBackdrop !== "function") return false;
  if (sc.kind === "mine" && sc.mode === "arrange") { mkDrawArrange(ctx, W, H); return true; }
  const night = Math.round(mkNight() * 4) / 4;
  const kind = mkBackdropKind(sc);
  const key = [kind, sc.person ? sc.person.id : sc.kind, W, H, night, mk.country, (mk.home || (typeof mkInHouse === "function" && mkInHouse())) && sc.kind === "pet" ? "home" : ""].join("|");
  // the backdrop is drawn once and kept (it can have many things on its shelves)
  if (!mk.backdrop || mk.backdrop.key !== key) {
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const items = sc.kind === "trader" ? mkTraderGoods() : sc.kind === "mine" ? mkDisplayItems() : [];
    try {
      if ((mk.home || (typeof mkInHouse === "function" && mkInHouse())) && sc.kind === "pet" && typeof mkHomeBackdrop === "function") mkHomeBackdrop(c.getContext("2d"), W, H);
      else mkDrawBackdrop(c.getContext("2d"), W, H, { country: mk.country, kind, awning: sc.kind === "mine" ? ["#f2b134", "#fff7e0"] : (sc.person && sc.person.awning) || ["#c0392b", "#f5efe0"], items, night, seed: key });
      if (typeof mkDrawCounter === "function" && sc.kind !== "pet") mkDrawCounter(c.getContext("2d"), W, H, { country: mk.country, kind });
    } catch (error) { reportProblem(error, "market backdrop"); }
    mk.backdrop = { key, canvas: c };
  }
  ctx.drawImage(mk.backdrop.canvas, 0, 0);
  const s = Math.min(W * 0.17, H * 0.2);
  const enter = sc.enterAt ? Math.min(1, (now - sc.enterAt) / 450) : 1;
  const x = W * 0.5 + (1 - enter) * W * 0.7;
  const blink = (Math.floor(now / 100) % 45) === 0;
  if (sc.kind === "pet") {
    const mood = sc.moodUntil > now ? sc.mood : "calm";
    if (typeof mkDrawPetPortrait === "function") mkDrawPetPortrait(ctx, W * 0.5, H * 0.56, Math.min(W, H) * 0.3, sc.pet, mood, blink);
    return true;
  }
  const who = sc.kind === "mine" ? sc.customer : sc.person;
  if (who) {
    const talk = now < (sc.talkUntil || 0) ? (Math.sin(now / 70) * 0.5 + 0.5) : 0;
    const breathe = Math.sin(now / 700) * s * 0.02;
    // the trader's pet sits beside them
    if (sc.person && sc.person.pet && typeof mkDrawPetPortrait === "function") mkDrawPetPortrait(ctx, x + s * 2.3, H * 0.74, s * 0.7, sc.person.pet, "calm", blink);
    mkDrawPortrait(ctx, x, H * 0.47 + breathe, s, who.look, sc.mood || "calm", talk, blink);
  }
  if (sc.kind === "mine") { const pet = mkActivePet(); if (pet && typeof mkDrawPetPortrait === "function") mkDrawPetPortrait(ctx, W * 0.14, H * 0.8, s * 0.6, pet, "sleepy", true); }
  return true;
}

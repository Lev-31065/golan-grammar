// market-reward.js — MARKET TRADERS: ✨ YOU FOUND SOMETHING! (2026-12-29b). Written by Claude.
// A Hebrew teacher's advice: "an exciting sparkle when a question is right", and see clearly what you have earned.
// Daniel: you FIND things (you don't unlock them), and show them "visually going into the backpack after the sparkle".
//
// 1. mkReward: the thing, big and shining, with its word (big, and said out loud). It goes on by itself, or with a tap.
// 2. mkFlyTo: the thing flies in a curve into 🎒 (money flies to the purse at the top), and the button gives a hop.
// The first few times a message says where it went. No windows to close: the game goes on by itself.
// Loaded near the end (after market-players.js): it replaces mkFound and mkCashFound of market-game.js.

const MK_REWARD = {
  stay: 2300,       // how long the shining picture stays (milliseconds), then it goes on by itself
  perStar: 700,     // rarer things stay longer: this much more for every ★
  fly: 750,         // how long the flight into the bag takes
  tapAfter: 300,    // a tap in the first moment does nothing (it is the end of the tap on the answer)
  tellTimes: 3,     // how many times the message "It's in your backpack" comes
};
// What I did: [English, Hebrew]. (market-singular.js makes the Hebrew fit a boy or a girl.)
const MK_REWARD_SAY = {
  find: ["You found:", "מְצָאתֶם:"],
  pick: ["You picked:", "קְטַפְתֶּם:"],
  chop: ["You chopped:", "כְּרַתֶּם:"],
  gather: ["You gathered:", "אֲסַפְתֶּם:"],
};
const mkCalm = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } }; // (the phone's "less motion" setting)

// ---------- Flying into the bag ----------

// Where a thing on the page is: its middle, or null when it can't be seen.
function mkMiddleOf(el) {
  if (!el || !el.getClientRects().length) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
// A little hop of the bag (or the purse) when something lands in it, and "+2" floating up.
function mkLand(el, text) {
  if (!el) return;
  el.classList.remove("mk-got");
  void el.offsetWidth; // (so the hop can start again)
  el.classList.add("mk-got");
  setTimeout(() => el.classList.remove("mk-got"), 700);
  const at = mkMiddleOf(el);
  if (!at || !text) return;
  const plus = mkNode("b", "mk-plus", text);
  const box = mkEl.getBoundingClientRect();
  plus.style.left = `${at.x - box.left}px`;
  plus.style.top = `${at.y - box.top}px`;
  mkEl.append(plus);
  setTimeout(() => plus.remove(), 1300);
}
// A picture flies in a curve from a place on the page ({ x, y }) to a button. size = how big it starts.
function mkFlyTo(item, from, el, { size = 130, text = "", done = null } = {}) {
  const to = mkMiddleOf(el);
  const end = () => { mkLand(el, text); if (done) done(); };
  if (!to || !from || !mkEl.animate || mkCalm()) { end(); return; }
  const box = mkEl.getBoundingClientRect();
  const pic = mkItemPic(item, "mk-fly");
  pic.style.width = pic.style.height = `${size}px`;
  pic.style.left = `${from.x - box.left - size / 2}px`;
  pic.style.top = `${from.y - box.top - size / 2}px`;
  mkEl.append(pic);
  // the curve: up first, then down into the bag; smaller and smaller, turning a little
  const dx = to.x - from.x, dy = to.y - from.y, topX = dx * 0.35, topY = Math.min(0, dy) - 90, small = 30 / size;
  const steps = [];
  for (let i = 0; i <= 12; i++) {
    const k = i / 12, a = 2 * (1 - k) * k, b = k * k;
    steps.push({ transform: `translate(${a * topX + b * dx}px, ${a * topY + b * dy}px) scale(${1 + (small - 1) * k}) rotate(${k * 200}deg)`, opacity: i === 12 ? 0.6 : 1 });
  }
  pic.animate(steps, { duration: MK_REWARD.fly, easing: "ease-in", fill: "forwards" });
  setTimeout(() => { pic.remove(); if (mk.on) end(); }, MK_REWARD.fly);
}

// ---------- The shining picture ----------

let mkRewardOpen = null; // the one on the screen now: { el, next } (next = go on: into the bag)

// o: { say: [en, he], item, big: a text instead of the thing's name (money), n: how many, fresh: new in the album,
//      to: the button it flies into, plus: the "+2" there, tell: the message afterwards }
function mkReward(o) {
  if (mkRewardOpen) mkRewardOpen.next();
  const { item } = o, rare = Math.min(3, item.rare || 0);
  const el = mkNode("div", "mk-reward");
  el.style.setProperty("--glow", MK_FIND_GLOW[rare]);
  const card = mkNode("div", "mk-reward-card");
  const say = mkNode("p", "mk-reward-say");
  setBilingual(say, o.say[0], o.say[1]);
  // the light behind it, the thing, and the sparkles flying out of it
  const shine = mkNode("div", "mk-reward-shine");
  shine.append(mkNode("i", "mk-reward-rays"), mkItemPic(item, "mk-reward-pic"));
  const many = 14 + rare * 6;
  for (let i = 0; i < many; i++) {
    const star = mkNode("i", "mk-reward-star", i % 3 ? "✦" : "✨");
    const turn = (i / many) * Math.PI * 2 + Math.random() * 0.3, far = 85 + Math.random() * 75;
    star.style.setProperty("--x", `${Math.round(Math.cos(turn) * far)}px`);
    star.style.setProperty("--y", `${Math.round(Math.sin(turn) * far)}px`);
    star.style.animationDelay = `${Math.round(Math.random() * 350)}ms`;
    shine.append(star);
  }
  if (o.n > 1) shine.append(mkNode("b", "mk-reward-n", `×${o.n}`));
  const name = mkNode("div", "mk-reward-name");
  if (o.big) name.append(mkNode("span", "mk-t mk-reward-money", o.big));
  else mkTwo(name, { t: item.t, n: item.n });
  card.append(say, shine, name);
  if (rare) card.append(mkNode("div", "mk-stars", mkStars(item)));
  if (o.fresh) { const badge = mkNode("p", "mk-new"); setBilingual(badge, "📖 New in your album!", "📖 חָדָשׁ בָּאַלְבּוֹם!"); card.append(badge); }
  el.append(card);
  mkEl.append(el);
  mkEl.classList.add("mk-rewarding");
  document.body.classList.add("mk-shining"); // (the "Correct!" message moves aside, so it does not cover the word)
  // (🎒 stays bright while the rest of the map is dark: style.css)
  document.getElementById("mk-hint").hidden = true;
  mk.busy = true;

  const born = performance.now();
  let gone = false;
  const next = () => {
    if (gone) return;
    gone = true;
    clearTimeout(timer);
    const from = mkMiddleOf(shine);
    if (mkRewardOpen === me) { mkRewardOpen = null; mk.busy = false; }
    el.classList.add("mk-reward-out");
    setTimeout(() => { el.remove(); if (!mkRewardOpen) { mkEl.classList.remove("mk-rewarding"); document.body.classList.remove("mk-shining"); } }, MK_REWARD.fly);
    if (!mk.on) { el.remove(); return; }
    playSound("throw", 0.7);
    mkFlyTo(item, from, o.to, { size: 150, text: o.plus, done: () => {
      playSound("grab", 0.7);
      if (o.tell && !mk.busy && !mk.scene) mkHint(o.tell[0], o.tell[1]);
    } });
  };
  const me = { el, next };
  mkRewardOpen = me;
  const timer = setTimeout(next, MK_REWARD.stay + rare * MK_REWARD.perStar);
  el.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (performance.now() - born > MK_REWARD.tapAfter) next();
  });
}
window.addEventListener("keydown", (event) => {
  if (mkRewardOpen && mk.on && ["Enter", " ", "Escape"].includes(event.key)) { event.preventDefault(); event.stopPropagation(); mkRewardOpen.next(); }
}, true);

// ---------- Finding things and money ----------

const mkBagButton = () => document.getElementById("mk-bag");

// how = "find" (from the ground), "pick" (a fruit tree), "chop" (wood) or "gather"; n = how many I get.
mkFound = function (item, { how = "find", n = 1 } = {}) {
  if (item && item.cash) { mkCashFound(item); return; }
  const fresh = mkAdd(item.id, n), s = mkSave();
  s.stats.found = (s.stats.found || 0) + 1;
  if (!s.tips || typeof s.tips !== "object") s.tips = {};
  const tell = (s.tips.bag || 0) < MK_REWARD.tellTimes;
  if (tell) s.tips.bag = (s.tips.bag || 0) + 1;
  mkStore();
  playSound((item.rare || 0) >= 1 ? "win" : "item");
  mkReward({ say: MK_REWARD_SAY[how] || MK_REWARD_SAY.find, item, n, fresh, to: mkBagButton(), plus: `+${n}`,
    tell: tell ? ["🎒 It's in your backpack. Tap 🎒 to look!", "🎒 זֶה בַּתִּיק. לוֹחֲצִים 🎒 כְּדֵי לִרְאוֹת!"] : null });
  mkSpeak(item.t);
};

mkCashFound = function (item) {
  const n = typeof item.cash === "number" && item.cash > 1 ? item.cash : mkPick(MK_CASH_FINDS[mk.country] || [1]);
  const s = mkSave();
  mkMoney(n);
  s.stats.found = (s.stats.found || 0) + 1;
  s.stats.cash = (s.stats.cash || 0) + n;
  const fresh = Boolean(item.album && !s.album[item.id]);
  if (fresh) s.album[item.id] = Date.now(); // (it still counts in the album)
  mkStore();
  playSound("score");
  mkReward({ say: ["You found money!", "מְצָאתֶם כֶּסֶף!"], item, big: `+${mkDigits(n)}`, fresh, to: mkEl.querySelector(".mk-top .mk-money"), plus: `+${mkDigits(n)}` });
  mkSpeak(mkFill(MK_CASH_LINE[mkLang()] || MK_CASH_LINE.en, { price: n }).t);
};

// ---------- The question shows what I'm picking up ----------
// So it is clear that the thing is already there, and the right answer is how I pick it up.
function mkQuizShows(item) {
  mkQuizHides();
  const title = document.getElementById("quiz-title");
  if (item && title && typeof quiz !== "undefined" && quiz.open) title.before(mkItemPic(item, "mk-quiz-pic"));
}
function mkQuizHides() { for (const old of document.querySelectorAll(".mk-quiz-pic")) old.remove(); }
{
  const closeQuizBeforePic = closeQuiz;
  closeQuiz = function (...args) { mkQuizHides(); return closeQuizBeforePic(...args); };
}

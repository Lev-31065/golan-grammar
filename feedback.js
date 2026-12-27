// feedback.js — players tell us what they think (beta testing, Daniel 2026-12-27).
//
// 1. THE 📣 BUTTON: on every home screen, in the ☰ menu and in Market Traders. Opens a small form:
//    what kind of thing (broken / confusing / idea / I like it) and a box to write in.
// 2. QUICK QUESTIONS: a small card after some minutes of playing, only at a calm moment. One tap answers it.
//    It never blocks the game. How often: FEEDBACK below.
// 3. THE INBOX: "📬 Feedback" in the ☰ menu, only for the game's owner (the same list as 📊 Usage).
//
// Each message goes with: which game, course, version, place in the game, kind of phone, screen size, errors that
// happened, minutes played, and the phone's random number (stats.js). No name, no email. (privacy.html says all this.)
// No internet, or the database isn't set up yet (supabase/feedback.sql)? It waits on the phone and is sent later.

const FEEDBACK = {
  first: 5,        // minutes of playing before the first quick question
  every: 20,       // minutes of playing between questions
  perDay: 3,       // at most this many questions a day
  stay: 30,        // seconds a question stays on the screen if nobody taps it
  calm: 2.5,       // seconds without a tap before a question may show
  keep: 30,        // messages that can wait on the phone
};
// The quick questions, asked in this order, again and again. 3 answers each: good, so-so, bad.
const FEEDBACK_ASKS = [
  { id: "fun", en: "Are you having fun?", he: "כֵּיף לְשַׂחֵק?",
    a: [["😀", "Yes!", "כֵּן!"], ["😐", "So-so", "כָּכָה כָּכָה"], ["🙁", "Not really", "לֹא מַמָּשׁ"]] },
  { id: "clear", en: "Is it clear what to do?", he: "בָּרוּר מָה לַעֲשׂוֹת?",
    a: [["👍", "Clear", "בָּרוּר"], ["🤔", "Mostly", "בְּעֵרֶךְ"], ["😵", "Confusing", "מְבַלְבֵּל"]] },
  { id: "learn", en: "Are you learning new things here?", he: "הַמִּשְׂחָק מְלַמֵּד דְּבָרִים חֲדָשִׁים?",
    a: [["🧠", "A lot", "הַרְבֵּה"], ["🙂", "A little", "קְצָת"], ["🙁", "Not really", "לֹא מַמָּשׁ"]] },
  { id: "friend", en: "Would you tell a friend to play?", he: "כְּדַאי לְהַמְלִיץ עַל הַמִּשְׂחָק לְחָבֵר?",
    a: [["👍", "Yes!", "כֵּן!"], ["🤷", "Maybe", "אוּלַי"], ["👎", "Not really", "לֹא מַמָּשׁ"]] },
];
const FEEDBACK_KINDS = [
  ["bug", "🐞", "Something is broken", "מַשֶּׁהוּ לֹא עוֹבֵד"],
  ["confusing", "😕", "Something is confusing", "מַשֶּׁהוּ מְבַלְבֵּל"],
  ["idea", "💡", "An idea", "רַעֲיוֹן"],
  ["like", "❤️", "Something I like", "מַשֶּׁהוּ שֶׁאָהַבְתִּי"],
];
const FEEDBACK_KEY = "golan-feedback";

const feedbackEl = document.getElementById("feedback");
const feedbackText = document.getElementById("feedback-text");
const feedbackSend = document.getElementById("feedback-send");
const feedbackNote = document.getElementById("feedback-note");
const feedbackKinds = document.getElementById("feedback-kinds");
const askEl = document.getElementById("feedback-ask");
const inboxEl = document.getElementById("inbox");
const inboxBody = document.getElementById("inbox-body");
const inboxButton = document.getElementById("inbox-button");

// What this phone remembers: seconds played, when to ask next, which question is next, and messages waiting to go.
const feedback = Object.assign({ played: 0, next: FEEDBACK.first * 60, at: 0, day: "", asked: 0, no: 0, off: false, box: [] }, (() => {
  try { return JSON.parse(localStorage.getItem(FEEDBACK_KEY)) || {}; } catch { return {}; }
})());
if (!Array.isArray(feedback.box)) feedback.box = [];
function feedbackStore() { try { localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedback)); } catch {} }

// ---------- Sending ----------

function feedbackPhone() {
  const ua = navigator.userAgent;
  return /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? "iPad" : /Android/.test(ua) ? "Android" : "computer";
}
function feedbackInfo(about) {
  const inMarket = typeof mk !== "undefined" && mk.on;
  const info = {
    game: SITE_GAME || "main page", course: COURSE.id, version: GAME_VERSION, phone: feedbackPhone(),
    screen: innerWidth + "x" + innerHeight, minutes: String(Math.round(feedback.played / 60)),
  };
  if (inMarket) info.place = [mk.country, mk.zone && mk.zone.id, mk.home ? "inside" : ""].filter(Boolean).join(" ");
  if (problemsShown.size) info.errors = [...problemsShown].join(" ;; ").slice(0, 400);
  if (about) info.about = about;
  return info;
}
// Put a message in the box, and try to send everything in the box.
function feedbackAdd(row, about) {
  row.id = crypto.randomUUID ? crypto.randomUUID() : makeRandomId();
  row.device = deviceId();
  row.info = feedbackInfo(about);
  feedback.box.push(row);
  feedback.box = feedback.box.slice(-FEEDBACK.keep);
  feedbackStore();
  return feedbackFlush();
}
let feedbackSending = null;
// Gives true when nothing is waiting any more.
function feedbackFlush() {
  if (!feedbackSending) feedbackSending = (async () => {
    while (supa && feedback.box.length) {
      const row = feedback.box[0];
      let answer = null;
      try { const { data, error } = await supa.rpc("send_feedback", { p: row }); if (!error) answer = data; } catch {}
      if (answer !== "ok" && answer !== "bad") break; // (no internet, not set up yet, or too many today: later)
      feedback.box = feedback.box.filter((r) => r.id !== row.id);
      feedbackStore();
    }
    return !feedback.box.length;
  })().finally(() => { feedbackSending = null; });
  return feedbackSending;
}
window.addEventListener("DOMContentLoaded", () => setTimeout(feedbackFlush, 4000)); // (what is still waiting from last time)
window.addEventListener("online", () => feedbackFlush());

// ---------- The form ----------

let feedbackKind = "", feedbackAbout = "", feedbackMarketBusy = false;
for (const [id, icon, en, he] of FEEDBACK_KINDS) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "feedback-kind"; b.dataset.kind = id;
  const words = document.createElement("span"), pic = document.createElement("span");
  pic.className = "feedback-icon"; pic.textContent = icon;
  setBilingual(words, en, he);
  b.append(pic, words);
  b.addEventListener("click", () => { feedbackKind = feedbackKind === id ? "" : id; feedbackPaint(); });
  feedbackKinds.append(b);
}
function feedbackPaint() {
  for (const b of feedbackKinds.children) { b.classList.toggle("on", b.dataset.kind === feedbackKind); b.setAttribute("aria-pressed", String(b.dataset.kind === feedbackKind)); }
  feedbackSend.disabled = !feedbackText.value.trim();
}
feedbackText.addEventListener("input", feedbackPaint);
// (Letters typed in the box are not game keys.)
for (const type of ["keydown", "keyup"]) feedbackText.addEventListener(type, (e) => e.stopPropagation());

function openFeedback(kind = "", about = "") {
  feedbackHideAsk();
  feedbackKind = kind; feedbackAbout = about; // (what I wrote and didn't send is still in the box)
  setBilingual(feedbackNote, "Please don't write your name, phone number or address. We also get: which game and version, where you are in it, your kind of phone, and errors that happened.",
    "נָא לֹא לִכְתּוֹב שֵׁם, מִסְפַּר טֵלֵפוֹן אוֹ כְּתוֹבֶת. אֲנַחְנוּ מְקַבְּלִים גַּם: אֵיזֶה מִשְׂחָק וְאֵיזוֹ גִּרְסָה, אֵיפֹה אַתֶּם בַּמִּשְׂחָק, סוּג הַטֵּלֵפוֹן, וּשְׁגִיאוֹת שֶׁקָּרוּ.");
  feedbackPaint();
  feedbackMarketBusy = typeof mk !== "undefined" && mk.on && !mk.busy;
  if (feedbackMarketBusy) mk.busy = true; // (Market Traders waits meanwhile)
  feedbackEl.hidden = false;
}
function closeFeedback() {
  feedbackEl.hidden = true;
  feedbackText.blur();
  if (feedbackMarketBusy) mk.busy = false;
  feedbackMarketBusy = false;
}
feedbackSend.addEventListener("click", async () => {
  const message = feedbackText.value.trim();
  if (!message) return;
  feedbackText.value = "";
  closeFeedback();
  const sent = await feedbackAdd({ kind: feedbackKind || "other", message }, feedbackAbout);
  if (sent) showToast("📣 Sent. Thank you! It helps us make the game better.", "📣 נִשְׁלַח. תּוֹדָה! זֶה עוֹזֵר לָנוּ לְשַׁפֵּר אֶת הַמִּשְׂחָק.");
  else showToast("📣 Thank you! It's saved on this phone, and it will be sent later.", "📣 תּוֹדָה! זֶה נִשְׁמַר בַּטֵּלֵפוֹן וְיִשָּׁלַח מְאֻחָר יוֹתֵר.");
});
document.getElementById("feedback-close").addEventListener("click", closeFeedback);
for (const id of ["quick-feedback", "feedback-button"]) document.getElementById(id).addEventListener("click", () => openFeedback());
document.getElementById("mk-feedback").addEventListener("click", () => { if (!mk.busy && !mk.scene) openFeedback(); });

// ---------- The quick questions ----------

let feedbackTouched = 0, askShownFor = 0, askStage = "";
for (const type of ["pointerdown", "keydown"]) window.addEventListener(type, () => { feedbackTouched = performance.now(); }, true);

const feedbackInMarket = () => typeof mk !== "undefined" && mk.on;
const feedbackShown = (id) => { const e = document.getElementById(id); return Boolean(e) && !e.hidden; };
function feedbackPlaying() { // (in a game, on the screen, and someone touched it in the last minute)
  return !document.hidden && Boolean(SITE_GAME) && !["home", "account", "decks", "play", "modes", "lobby"].some(feedbackShown) && performance.now() - feedbackTouched < 60000;
}
// Nothing else is open: Market Traders' map with nothing going on, or a game's home screen.
function feedbackFree() {
  if (document.hidden || !SITE_GAME || document.querySelector(".overlay:not([hidden])")) return false;
  if (feedbackInMarket()) return !mk.busy && !mk.scene && !feedbackShown("mk-cover") && !(typeof mkShiftOn === "function" && mkShiftOn());
  return feedbackShown("home") && !feedbackShown("farm-menu") && !feedbackShown("course-picker");
}
function feedbackCalm() {
  if (!feedbackFree() || performance.now() - feedbackTouched < FEEDBACK.calm * 1000) return false;
  return !feedbackInMarket() || (!(mk.me.path || []).length && document.getElementById("mk-hint").hidden);
}
function feedbackMayAsk() {
  const today = new Date().toDateString();
  if (feedback.day !== today) { feedback.day = today; feedback.asked = 0; }
  return !feedback.off && feedback.asked < FEEDBACK.perDay && feedback.played >= feedback.next;
}

function askButton(className, icon, en, he, go) {
  const b = document.createElement("button");
  b.type = "button"; b.className = className;
  if (icon) { const i = document.createElement("span"); i.className = "feedback-icon"; i.textContent = icon; b.append(i); }
  if (en) { const w = document.createElement("span"); setBilingual(w, en, he); b.append(w); }
  b.addEventListener("click", go);
  return b;
}
function askFill(stage, en, he, buttons) {
  askStage = stage; askShownFor = 0;
  const title = document.createElement("p"), row = document.createElement("div");
  title.className = "feedback-ask-title"; row.className = "feedback-ask-row";
  setBilingual(title, en, he);
  row.append(...buttons);
  const x = askButton("feedback-ask-x", "✕", "", "", feedbackNotNow);
  x.setAttribute("aria-label", "Not now · לֹא עַכְשָׁיו");
  askEl.replaceChildren(x, title, row);
  // (They closed the last one? Then this one can also be turned off for good.)
  if (stage === "ask" && feedback.no > 0) askEl.append(askButton("feedback-ask-off", "", "Don't ask me again", "לֹא לִשְׁאוֹל אוֹתִי שׁוּב", () => { feedback.off = true; feedbackStore(); feedbackHideAsk(); }));
  askEl.classList.toggle("in-market", feedbackInMarket());
  askEl.hidden = false;
}
function feedbackAsk() {
  const q = FEEDBACK_ASKS[feedback.at % FEEDBACK_ASKS.length];
  feedback.at = (feedback.at + 1) % FEEDBACK_ASKS.length;
  feedback.asked++;
  feedback.next = feedback.played + FEEDBACK.every * 60;
  feedbackStore();
  askFill("ask", q.en, q.he, q.a.map(([icon, en, he], i) => askButton("feedback-ask-btn", icon, en, he, () => {
    feedback.no = 0;
    feedbackAdd({ kind: "ask", question: q.id, answer: i + 1 });
    askFill("thanks", i === 0 ? "Thank you! Want to tell us more?" : "Thank you! What should we change?", i === 0 ? "תּוֹדָה! יֵשׁ עוֹד מָה לְסַפֵּר לָנוּ?" : "תּוֹדָה! מָה כְּדַאי לְשַׁנּוֹת?",
      [askButton("feedback-ask-btn", "✍️", "Write to us", "לִכְתּוֹב לָנוּ", () => openFeedback(i === 0 ? "" : q.id === "clear" ? "confusing" : "", q.id + " " + icon))]);
  })));
}
function feedbackHideAsk() { askEl.hidden = true; askStage = ""; }
// ✕: fine, the next question comes after twice as long.
function feedbackNotNow() {
  if (askStage === "ask") { feedback.no++; feedback.next = feedback.played + FEEDBACK.every * 120; feedbackStore(); }
  feedbackHideAsk();
}

// Once a second: count the playing time, show a question when it's time, take it away when something else opens.
function feedbackTick() {
  if (feedbackPlaying()) { feedback.played++; if (feedback.played % 15 === 0) feedbackStore(); }
  if (!askEl.hidden) {
    if (!feedbackFree() || ++askShownFor >= (askStage === "thanks" ? 10 : FEEDBACK.stay)) feedbackHideAsk();
  } else if (feedbackMayAsk() && feedbackCalm()) feedbackAsk();
}
setInterval(feedbackTick, 1000);

// ---------- The owner's inbox ----------

async function fetchInbox() {
  if (!supa || !account.user) return null;
  try { const { data, error } = await supa.rpc("feedback_list"); return error ? null : data; } catch { return null; }
}
function inboxCount(n) {
  const badge = document.getElementById("inbox-count");
  badge.textContent = n > 99 ? "99+" : String(n); badge.hidden = !n;
  document.getElementById("menu-button").classList.toggle("has-mail", n > 0); // (a red dot on ☰)
}
// Logged in or out: the button shows only if the database says this login is the owner (the same way as 📊 Usage).
let inboxCheckedFor = null;
async function checkInboxOwner() {
  const id = account.user ? account.user.id : null;
  if (id === inboxCheckedFor) return;
  inboxCheckedFor = id;
  inboxButton.hidden = true; inboxCount(0);
  if (!id) return;
  const data = await fetchInbox();
  if (inboxCheckedFor === id && data) { inboxButton.hidden = false; inboxCount(data.new); }
}
{ const before = checkStatsOwner; checkStatsOwner = function () { checkInboxOwner(); return before(); }; } // (account.js calls it)

let inboxData = null, inboxOld = false;
inboxButton.addEventListener("click", () => { inboxOld = false; inboxEl.hidden = false; inboxLoad(); });
document.getElementById("inbox-close").addEventListener("click", () => { inboxEl.hidden = true; });
async function inboxLoad() {
  setBilingual(inboxBody, "Loading…", "טוֹעֵן…");
  inboxData = await fetchInbox();
  if (!inboxData) { setBilingual(inboxBody, "Couldn't load the messages. Try again later.", "לֹא הִצְלַחְנוּ לִטְעֹן אֶת הַהוֹדָעוֹת. נַסּוּ שׁוּב אַחַר כָּךְ."); return; }
  inboxDraw();
}
const inboxKind = (m) => FEEDBACK_KINDS.find((k) => k[0] === m.kind) || ["other", "📣", "Message", "הוֹדָעָה"];
function inboxDetails(m) {
  const i = m.info || {}, when = new Date(m.sent_at);
  return [when.toLocaleDateString() + " " + when.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), i.game, i.place, i.course, i.phone, i.screen, i.minutes && i.minutes + " min", i.version, i.about && "after: " + i.about, "#" + m.phone_no].filter(Boolean).join(" · ");
}
// (Players wrote this text: always textContent, never innerHTML.)
function inboxDraw() {
  delete inboxBody.dataset.bi; // (setBilingual remembers its last text)
  inboxBody.replaceChildren();
  const all = inboxData.messages || [], fresh = all.filter((m) => !m.done);
  inboxCount(fresh.length);
  const add = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  // how the quick questions went
  const asks = inboxData.asks || [];
  if (asks.length) {
    const h = add("p", "stats-title"); setBilingual(h, "Quick questions (last 30 days)", "שְׁאֵלוֹת קְצָרוֹת (30 הַיָּמִים הָאַחֲרוֹנִים)"); inboxBody.append(h);
    for (const r of asks) {
      const q = FEEDBACK_ASKS.find((x) => x.id === r.question); if (!q) continue;
      const g = SITE_GAMES[r.game], line = add("div", "inbox-ask"), name = add("span", "inbox-ask-q");
      setBilingual(name, q.en, q.he);
      line.append(add("span", "", g ? g.icon : "·"), name, add("b", "", q.a.map((a, i) => a[0] + " " + [r.good, r.middle, r.bad][i]).join("   ")));
      inboxBody.append(line);
    }
  }
  const bar = add("div", "inbox-bar");
  if (fresh.length) bar.append(askButton("account-button", "📋", "Copy the new messages", "הַעְתָּקַת הַהוֹדָעוֹת הַחֲדָשׁוֹת", async () => {
    const text = fresh.map((m) => `[${inboxKind(m)[2]}] ${m.message}\n(${inboxDetails(m)}${m.info && m.info.errors ? " · errors: " + m.info.errors : ""})`).join("\n\n");
    try { await navigator.clipboard.writeText(text); showToast("📋 Copied!", "הָעֳתַּק!"); } catch { showToast("Couldn't copy.", "לֹא הִצְלַחְנוּ לְהַעְתִּיק."); }
  }));
  if (all.length > fresh.length) bar.append(askButton("account-button", "", inboxOld ? "Only the new ones" : "Show the done ones too", inboxOld ? "רַק הַחֲדָשׁוֹת" : "גַּם אֵלֶּה שֶׁטֻּפְּלוּ", () => { inboxOld = !inboxOld; inboxDraw(); }));
  if (bar.children.length) inboxBody.append(bar);
  const list = inboxOld ? all : fresh;
  if (!list.length) { const p = add("p", "stats-title"); setBilingual(p, "No new messages.", "אֵין הוֹדָעוֹת חֲדָשׁוֹת."); inboxBody.append(p); }
  for (const m of list) {
    const k = inboxKind(m), card = add("div", "inbox-card" + (m.done ? " done" : "")), head = add("b", "");
    setBilingual(head, `${k[1]} ${k[2]}`, `${k[1]} ${k[3]}`);
    const text = add("p", "inbox-text", m.message); text.dir = "auto";
    card.append(head, text, add("small", "", inboxDetails(m)));
    if (m.info && m.info.errors) card.append(add("small", "inbox-errors", "⚠️ " + m.info.errors));
    const row = add("div", "inbox-bar");
    const change = async (what) => {
      let ok = false;
      try { const { data, error } = await supa.rpc("feedback_change", { p_id: m.id, p_what: what }); ok = !error && data; } catch {}
      if (!ok) { showToast("That didn't work. Try again later.", "זֶה לֹא הִצְלִיחַ. נַסּוּ שׁוּב אַחַר כָּךְ."); return; }
      if (what === "delete") inboxData.messages = inboxData.messages.filter((x) => x !== m); else m.done = what === "done";
      inboxDraw();
    };
    row.append(m.done ? askButton("account-button", "↩️", "Not done yet", "עוֹד לֹא טֻפַּל", () => change("undo")) : askButton("account-button", "✅", "Done", "טֻפַּל", () => change("done")));
    // (delete: a second tap says yes)
    const del = askButton("account-button danger", "🗑️", "Delete", "מְחִיקָה", () => {
      if (del.dataset.sure) { change("delete"); return; }
      del.dataset.sure = "1"; setBilingual(del.lastChild, "Tap again to delete", "עוֹד לְחִיצָה כְּדֵי לִמְחֹק");
    });
    row.append(del); card.append(row);
    inboxBody.append(card);
  }
}

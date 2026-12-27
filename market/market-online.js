// market-online.js — MARKET TRADERS 4, step 7: THE SHARED WORLD (2026-12-24). Written by Claude.
// Daniel 2026-12-24: "ready for step 7. There should be a way to communicate between players, either with a lot of things
// to say or using a keyboard. They should be able to make deals and see what the other person has that they want. It
// should be obvious if someone else is a player."
//
// How it works (Supabase: account.js makes `supa`; the tables and functions are in supabase/market.sql):
// • Every phone that opens Market Traders signs in ANONYMOUSLY (no email, no name: account.js keeps it apart from real
//   logins). A real login is used as it is.
// • ONE live channel per country ("mk-world-il"…): PRESENCE = who is here (my name, my look, which place I'm in) and
//   BROADCAST messages (nothing is stored): where I am ("pos", up to 5 a second while I walk), what I say ("say": a
//   phrase number from MK_CHAT, or a typed line that passed mkChatProblem), and trading ("inv-req" / "inv" = show me
//   your bag, "offer", "accept", "decline", "done", "fail").
// • Other players: a glowing CYAN ring under their feet, a blue 🎮 name tag, cyan dots on the mini-map, and the 💬 button
//   shows how many are here. Tap one = their card: talk, 🤝 trade, 🔇 mute.
// • Trading: I see their bag (minus what they 🔒 keep), pick what I want and what I give (things + money), send an
//   offer; they see it and accept or say no. Then: they check they still have it ("accept") → I check I still have
//   mine, swap on my phone ("done") → they swap on theirs. (Each phone changes only its own bag.)
// • Rentals (mk_estates): mkOnlineOwner / mkOnlineClaim / mkOnlineRelease (called by market-own.js), live updates.
// • Safety (kids!): typed lines go through the name filter's bad words (market-me.js), and no phone numbers, emails,
//   links or app names; at most MK_NET.maxLen letters, one line per MK_NET.gap seconds; 🔇 mute someone (s.muted).
//   Incoming typed lines are checked again (a changed copy of the game can't skip the filter).

const MK_NET = { channel: "mk-world", watch: 8, posEvery: 0.2, beat: 3, maxLen: 80, gap: 2, bubble: 6, log: 40, offerWait: 90, near: 14 };
const mkNet = { on: false, ch: null, est: null, estCh: null, uid: null, country: null, others: new Map(), log: [], unread: 0,
  lastPos: "", posT: 0, beatT: 0, lookKey: "", sentAt: -99, trade: null, offerIn: null, pending: [], estates: {} };

// ---------- The phrases (in the 4 learned languages; he + en are also each other's translation) ----------
// heF = the Hebrew when the speaker is a girl; toF = the Hebrew when the player who hears it is a girl.
const MK_CHAT = [
  { g: "hello", en: "Hi!", es: "¡Hola!", de: "Hallo!", he: "שָׁלוֹם!" },
  { g: "hello", en: "Good morning!", es: "¡Buenos días!", de: "Guten Morgen!", he: "בֹּקֶר טוֹב!" },
  { g: "hello", en: "How are you?", es: "¿Cómo estás?", de: "Wie geht's?", he: "מָה נִשְׁמָע?" },
  { g: "hello", en: "I'm fine, thanks!", es: "¡Bien, gracias!", de: "Gut, danke!", he: "בְּסֵדֶר, תּוֹדָה!" },
  { g: "hello", en: "Nice to meet you!", es: "¡Mucho gusto!", de: "Freut mich!", he: "נָעִים מְאוֹד!" },
  { g: "hello", en: "Welcome!", es: "¡Qué gusto verte!", de: "Willkommen!", he: "בָּרוּךְ הַבָּא!", toF: "בְּרוּכָה הַבָּאָה!" },
  { g: "trade", en: "Do you want to trade?", es: "¿Quieres cambiar?", de: "Willst du tauschen?", he: "רוֹצֶה לְהַחְלִיף?", toF: "רוֹצָה לְהַחְלִיף?" },
  { g: "trade", en: "What do you have?", es: "¿Qué tienes?", de: "Was hast du?", he: "מָה יֵשׁ לְךָ?", toF: "מָה יֵשׁ לָךְ?" },
  { g: "trade", en: "I need this!", es: "¡Necesito esto!", de: "Das brauche ich!", he: "אֲנִי צָרִיךְ אֶת זֶה!", heF: "אֲנִי צְרִיכָה אֶת זֶה!" },
  { g: "trade", en: "How much?", es: "¿Cuánto?", de: "Wie viel?", he: "כַּמָּה?" },
  { g: "trade", en: "That's too expensive.", es: "Es muy caro.", de: "Das ist zu teuer.", he: "זֶה יָקָר מִדַּי." },
  { g: "trade", en: "Deal!", es: "¡Trato hecho!", de: "Abgemacht!", he: "עִסְקָה!" },
  { g: "trade", en: "No, thanks.", es: "No, gracias.", de: "Nein, danke.", he: "לֹא, תּוֹדָה." },
  { g: "trade", en: "Let me think.", es: "Déjame pensar.", de: "Lass mich überlegen.", he: "רֶגַע, אֲנִי חוֹשֵׁב.", heF: "רֶגַע, אֲנִי חוֹשֶׁבֶת." },
  { g: "trade", en: "I'm sending you an offer.", es: "Te mando una oferta.", de: "Ich schicke dir ein Angebot.", he: "אֲנִי שׁוֹלֵחַ הַצָּעָה.", heF: "אֲנִי שׁוֹלַחַת הַצָּעָה." },
  { g: "trade", en: "Come to my stall!", es: "¡Ven a mi puesto!", de: "Komm zu meinem Stand!", he: "בּוֹא לַדּוּכָן שֶׁלִּי!", toF: "בּוֹאִי לַדּוּכָן שֶׁלִּי!" },
  { g: "trade", en: "I sell fruit.", es: "Vendo fruta.", de: "Ich verkaufe Obst.", he: "אֲנִי מוֹכֵר פֵּרוֹת.", heF: "אֲנִי מוֹכֶרֶת פֵּרוֹת." },
  { g: "trade", en: "I have wood.", es: "Tengo madera.", de: "Ich habe Holz.", he: "יֵשׁ לִי עֵצִים." },
  { g: "friend", en: "Thank you!", es: "¡Gracias!", de: "Danke!", he: "תּוֹדָה!" },
  { g: "friend", en: "You're welcome!", es: "¡De nada!", de: "Gern geschehen!", he: "בְּבַקָּשָׁה!" },
  { g: "friend", en: "Cool!", es: "¡Qué padre!", de: "Cool!", he: "סַבָּבָה!" },
  { g: "friend", en: "Nice clothes!", es: "¡Qué buena ropa!", de: "Schöne Klamotten!", he: "בְּגָדִים יָפִים!" },
  { g: "friend", en: "Follow me!", es: "¡Sígueme!", de: "Folge mir!", he: "בּוֹא אַחֲרַי!", toF: "בּוֹאִי אַחֲרַי!" },
  { g: "friend", en: "Wait for me!", es: "¡Espérame!", de: "Warte auf mich!", he: "חַכֵּה לִי!", toF: "חַכִּי לִי!" },
  { g: "friend", en: "Sorry!", es: "¡Perdón!", de: "Entschuldigung!", he: "סְלִיחָה!" },
  { g: "friend", en: "Haha!", es: "¡Jaja!", de: "Haha!", he: "חָחָחָה!" },
  { g: "ask", en: "Where is the bus stop?", es: "¿Dónde está la parada?", de: "Wo ist die Haltestelle?", he: "אֵיפֹה הַתַּחֲנָה?" },
  { g: "ask", en: "Where are you?", es: "¿Dónde estás?", de: "Wo bist du?", he: "אֵיפֹה אַתָּה?", toF: "אֵיפֹה אַתְּ?" },
  { g: "ask", en: "I'm hungry.", es: "Tengo hambre.", de: "Ich habe Hunger.", he: "אֲנִי רָעֵב.", heF: "אֲנִי רְעֵבָה." },
  { g: "ask", en: "Where can I find wood?", es: "¿Dónde hay madera?", de: "Wo gibt es Holz?", he: "אֵיפֹה יֵשׁ עֵצִים?" },
  { g: "ask", en: "Do you have a stall?", es: "¿Tienes un puesto?", de: "Hast du einen Stand?", he: "יֵשׁ לְךָ דּוּכָן?", toF: "יֵשׁ לָךְ דּוּכָן?" },
  { g: "ask", en: "Yes!", es: "¡Sí!", de: "Ja!", he: "כֵּן!" },
  { g: "ask", en: "No.", es: "No.", de: "Nein.", he: "לֹא." },
  { g: "bye", en: "See you later!", es: "¡Nos vemos!", de: "Bis später!", he: "לְהִתְרָאוֹת!" },
  { g: "bye", en: "Bye!", es: "¡Adiós!", de: "Tschüss!", he: "בַּי!" },
  { g: "bye", en: "Good night!", es: "¡Buenas noches!", de: "Gute Nacht!", he: "לַיְלָה טוֹב!" },
  { g: "bye", en: "Have a nice weekend!", es: "¡Buen fin de semana!", de: "Schönes Wochenende!", he: "סוֹף שָׁבוּעַ נָעִים!" },
  // (since 25b; always add new ones at the end: a phone sends the phrase's number)
  { g: "friend", en: "Come to my house!", es: "¡Ven a mi casa!", de: "Komm zu mir nach Hause!", he: "בּוֹא אֵלַי הַבַּיְתָה!", toF: "בּוֹאִי אֵלַי הַבַּיְתָה!" },
  { g: "friend", en: "What a beautiful house!", es: "¡Qué casa tan bonita!", de: "Was für ein schönes Haus!", he: "אֵיזֶה בַּיִת יָפֶה!" },
  { g: "friend", en: "Your pet is so cute!", es: "¡Qué linda tu mascota!", de: "Dein Haustier ist so süß!", he: "אֵיזוֹ חַיָּה חֲמוּדָה יֵשׁ לְךָ!", toF: "אֵיזוֹ חַיָּה חֲמוּדָה יֵשׁ לָךְ!" },
  { g: "friend", en: "Well done!", es: "¡Muy bien!", de: "Gut gemacht!", he: "כָּל הַכָּבוֹד!" },
  { g: "friend", en: "Let's go together!", es: "¡Vamos juntos!", de: "Gehen wir zusammen!", he: "בּוֹא נֵלֵךְ בְּיַחַד!", toF: "בּוֹאִי נֵלֵךְ בְּיַחַד!" },
  { g: "ask", en: "What are you doing?", es: "¿Qué haces?", de: "Was machst du?", he: "מָה אַתָּה עוֹשֶׂה?", toF: "מָה אַתְּ עוֹשָׂה?" },
  { g: "ask", en: "Can you help me?", es: "¿Me ayudas?", de: "Kannst du mir helfen?", he: "אַתָּה יָכוֹל לַעֲזֹר לִי?", toF: "אַתְּ יְכוֹלָה לַעֲזֹר לִי?" },
  { g: "ask", en: "Where is your house in the game?", es: "¿Dónde está tu casa?", de: "Wo ist dein Haus?", he: "אֵיפֹה הַבַּיִת שֶׁלְּךָ?", toF: "אֵיפֹה הַבַּיִת שֶׁלָּךְ?" },
];
const MK_CHAT_GROUPS = [["hello", "👋 Hello", "👋 שָׁלוֹם"], ["trade", "🤝 Trading", "🤝 מִסְחָר"], ["friend", "😊 Friendly", "😊 חֲבֵרִי"], ["ask", "❓ Questions", "❓ שְׁאֵלוֹת"], ["bye", "👋 Bye", "👋 בַּי"]];
// A phrase as { t: the learned language, n: the translation }.
function mkChatLine(i, fem, toFem) {
  const p = MK_CHAT[i];
  if (!p) return null;
  const L = mkLang(), he = fem && p.heF ? p.heF : toFem && p.toF ? p.toF : p.he;
  const t = L === "he" ? he : p[L] || p.en;
  const n = L === "he" || L === "es" ? p.en : he; // (the English course and the German one read Hebrew under it)
  return { t, n: n === t ? "" : n };
}

// ---------- Safety: what you may type ----------
const MK_CHAT_APPS = /(snap|insta|whats\s*app|wa\.me|discord|tiktok|telegram|facebook|messenger|kik|wechat|skype|zoom|gmail|hotmail|yahoo|outlook|youtube|twitch|roblox\s*id|phone|number|address|סנאפ|אינסטה|וואטסאפ|ווטסאפ|טלגרם|טיקטוק|דיסקורד|טלפון|מספר|כתובת)/i;
function mkChatProblem(raw) {
  const text = String(raw || "").replace(/\s+/g, " ").trim();
  if (!text) return ["Type something first.", "קֹדֶם כּוֹתְבִים מַשֶּׁהוּ."];
  if (Array.from(text).length > MK_NET.maxLen) return [`At most ${MK_NET.maxLen} letters.`, `לְכָל הַיּוֹתֵר ${MK_NET.maxLen} אוֹתִיּוֹת.`];
  const digits = text.replace(/[^\d٠-٩]/g, "");
  if (digits.length >= 4 || /@|https?:|www\.|\.(com|net|org|co|io|me|gg|ly|il)\b/i.test(text) || MK_CHAT_APPS.test(text)) return ["No phone numbers, emails, links or apps: just talk in the game. Stay safe!", "בְּלִי מִסְפְּרֵי טֶלֶפוֹן, מֵיילִים, קִשּׁוּרִים אוֹ אַפְּלִיקַצְיוֹת: מְדַבְּרִים רַק בַּמִּשְׂחָק. שׁוֹמְרִים עַל עַצְמֵנוּ!"];
  try {
    const words = text.replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2").split(/[\s\-._',!?¡¿:;"()]+/).map((w) => mkSquash(w)).filter(Boolean);
    let whole = mkSquash(text);
    for (const ok of MK_BAD_OK_SQ) whole = whole.split(ok).join("~");
    if (MK_BAD_ANY_SQ.some((w) => w && whole.includes(w)) || words.some((w) => MK_BAD_WORD_SQ.has(w) && !MK_BAD_OK_SQ.includes(w))) return ["That's not nice. Try other words.", "זֶה לֹא יָפֶה. נַסּוּ מִלִּים אֲחֵרוֹת."];
  } catch {}
  return null;
}
function mkMuted() { const s = mkSave(); if (!s.muted || typeof s.muted !== "object") s.muted = {}; return s.muted; }

// ---------- Connecting ----------

async function mkOnlineStart() {
  if (mkNet.on && mkNet.ch) {
    // (another country: same channel; my card says where I am now, and that country's rentals are loaded)
    if (mkNet.country !== mk.country) { mkNet.country = mk.country; mkOnlineEstates(); mkOnlineMeChanged(); }
    return;
  }
  if (mkNet.starting) return;
  mkNet.starting = true;
  try { await mkOnlineJoin(); } finally { mkNet.starting = false; }
}
async function mkOnlineJoin() {
  mkOnlineStop();
  if (typeof supa === "undefined" || !supa) { mkNet.status = "nolib"; return; }
  mkNet.status = "signin";
  try {
    let { data } = await supa.auth.getSession();
    let user = data && data.session ? data.session.user : null;
    if (!user) {
      const res = await supa.auth.signInAnonymously();
      if (res.error) { mkNet.status = "signin-fail"; mkNet.why = String(res.error.message || res.error).slice(0, 80); reportProblem(res.error, "market online sign-in"); return; }
      user = res.data.user;
    }
    if (!mk.on) { mkNet.status = ""; return; }
    // uid = the login (rentals are kept under it); sid = THIS phone, this time (presence + messages): two phones on the
    // same login are still two players.
    mkNet.uid = user.id; mkNet.sid = user.id.slice(0, 8) + "-" + Math.random().toString(36).slice(2, 10);
    mkNet.country = mk.country; mkNet.on = true; mkNet.status = "joining"; mkNet.why = "";
    mkOnlineEstates();
    // ONE channel for every country (since 24e): players in another country are listed in 💬, not drawn.
    const ch = supa.channel(MK_NET.channel, { config: { broadcast: { self: false }, presence: { key: mkNet.sid } } });
    mkNet.ch = ch;
    ch.on("presence", { event: "sync" }, mkOnlinePresence);
    ch.on("broadcast", { event: "m" }, ({ payload }) => { try { mkOnlineMessage(payload || {}); } catch (error) { reportProblem(error, "market online message"); } });
    ch.subscribe((status, err) => {
      if (mkNet.ch !== ch) return;
      if (status === "SUBSCRIBED") { mkNet.status = "on"; mkNet.lookKey = ""; mkOnlineTrack(); mkNet.lastPos = ""; mkOnlineButton(); }
      else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") { mkNet.status = "lost"; mkNet.why = err ? String(err.message || err).slice(0, 80) : status; mkOnlineButton(); }
    });
  } catch (error) { mkNet.status = "lost"; mkNet.why = String(error && error.message || error).slice(0, 80); reportProblem(error, "market online"); }
}
// Every few seconds: lost the connection (the phone slept, the internet dropped)? Join again.
function mkOnlineWatch() {
  if (!mk.on || mkNet.starting) return;
  const st = mkNet.ch && mkNet.ch.state;
  const broken = !mkNet.ch ? mkNet.status !== "nolib" : (st === "closed" || st === "errored" || mkNet.status === "lost");
  if (!broken) return;
  mkNet.on = false;
  mkOnlineStart();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && mk.on) { mkNet.watchT = 99; } });
function mkOnlineStop() {
  try { if (mkNet.ch) supa.removeChannel(mkNet.ch); } catch {}
  try { if (mkNet.estCh) supa.removeChannel(mkNet.estCh); } catch {}
  mkNet.ch = null; mkNet.estCh = null; mkNet.on = false; mkNet.others.clear(); mkNet.trade = null; mkNet.status = mkNet.status === "nolib" ? "nolib" : "";
  mkOnlineButton();
}
function mkSend(payload) {
  if (!mkNet.ch) return;
  try { mkNet.ch.send({ type: "broadcast", event: "m", payload: { ...payload, from: mkNet.sid } }); } catch {}
}
// My card for the others: name, look, place.
function mkOnlineTrack() {
  if (!mkNet.ch || !mk.zone) return;
  const look = typeof mkMyLook === "function" ? mkMyLook() : null;
  const me = typeof mkMe === "function" ? mkMe() : {};
  const card = { name: me.name || "?", look, z: mkNetZone(), c: mk.country, at: Date.now() };
  const key = JSON.stringify([card.name, look, card.z, card.c]);
  if (key === mkNet.lookKey) return;
  mkNet.lookKey = key;
  try { mkNet.ch.track(card); } catch {}
}
// (market-me.js calls this after a new name or look: the others see it at once)
function mkOnlineMeChanged() { mkNet.lookKey = ""; mkOnlineTrack(); }
function mkOnlinePresence() {
  if (!mkNet.ch) return;
  const state = mkNet.ch.presenceState();
  const seen = new Set();
  for (const [id, list] of Object.entries(state)) {
    if (id === mkNet.sid || !list || !list.length) continue;
    const card = list[list.length - 1];
    seen.add(id);
    let o = mkNet.others.get(id);
    if (!o) { o = { id, x: null, y: null, tx: null, ty: null, dir: "down", step: 0, say: null }; mkNet.others.set(id, o); }
    o.name = String(card.name || "?").slice(0, 20);
    if (typeof mkNameProblem === "function" && mkNameProblem(o.name)) o.name = "🎮";
    o.look = card.look && typeof card.look === "object" ? card.look : null;
    o.z = card.z; o.c = card.c || null;
  }
  for (const id of [...mkNet.others.keys()]) if (!seen.has(id)) mkNet.others.delete(id);
  mkOnlineButton();
}

// ---------- Every frame ----------

function mkOnlineTick(dt) {
  mkNet.watchT = (mkNet.watchT || 0) + dt;
  if (mkNet.watchT >= MK_NET.watch) { mkNet.watchT = 0; mkOnlineWatch(); }
  if (!mkNet.on || !mk.zone) return;
  // my position
  mkNet.posT += dt; mkNet.beatT += dt;
  if (mkNet.posT >= MK_NET.posEvery) {
    mkNet.posT = 0;
    const t = MK.tile;
    const pos = [Math.round(mk.me.x / t * 20) / 20, Math.round(mk.me.y / t * 20) / 20, mk.me.dir, mkNetZone()].join(",");
    if (pos !== mkNet.lastPos || mkNet.beatT > MK_NET.beat) {
      mkNet.lastPos = pos; mkNet.beatT = 0;
      mkSend({ t: "pos", x: mk.me.x / t, y: mk.me.y / t, d: mk.me.dir, z: mkNetZone() });
      mkOnlineTrack();
    }
  }
  // the others glide toward where they are
  for (const o of mkNet.others.values()) {
    if (o.tx == null) continue;
    if (o.x == null || Math.hypot(o.tx - o.x, o.ty - o.y) > 6) { o.x = o.tx; o.y = o.ty; }
    const dx = o.tx - o.x, dy = o.ty - o.y, d = Math.hypot(dx, dy);
    o.moving = d > 0.03;
    const k = Math.min(1, dt * 8);
    o.x += dx * k; o.y += dy * k;
    if (o.moving) o.step += dt * 2.4;
  }
  // a trade offer that came while I was busy
  if (mkNet.pending.length && !mk.busy && !mk.scene) mkShowOffer(mkNet.pending.shift());
}
if (typeof mkTick === "function") {
  const mkTickOnlineBefore = mkTick;
  mkTick = function (dt) { mkTickOnlineBefore(dt); try { mkOnlineTick(dt); } catch (error) { reportProblem(error, "market online tick"); } };
}

// ---------- Messages ----------

function mkOnlineMessage(m) {
  const from = m.from;
  if (!from || from === mkNet.sid) return;
  if (m.to && m.to !== mkNet.sid) return; // (for someone else)
  const o = mkNet.others.get(from);
  if (m.t === "pos") {
    if (!o) return;
    o.tx = Number(m.x) || 0; o.ty = Number(m.y) || 0; o.dir = ["up", "down", "left", "right"].includes(m.d) ? m.d : "down"; o.z = m.z;
    return;
  }
  if (m.t === "say") {
    if (!o || mkMuted()[from]) return;
    let line;
    if (typeof m.p === "number") line = mkChatLine(m.p, m.f, typeof myGender !== "undefined" && myGender === "f"); // (said to me)
    else { const text = String(m.text || "").slice(0, MK_NET.maxLen); if (mkChatProblem(text)) return; line = { t: text, n: "" }; }
    if (!line) return;
    o.say = { line, at: mk.time };
    const sameZone = o.z === (mk.zone && mkNetZone());
    mkNet.log.push({ who: o.name, id: from, line, at: Date.now() });
    if (mkNet.log.length > MK_NET.log) mkNet.log.shift();
    if (sameZone) { try { playSound("tick", 0.4); } catch {} }
    if (!mkChatOpen()) { mkNet.unread++; mkOnlineButton(); } else mkChatRefresh();
    return;
  }
  // trading
  if (m.t === "inv-req") { mkSend({ t: "inv", to: from, inv: mkTradeable(), money: mkSave().money }); return; }
  if (m.t === "inv") { if (mkNet.trade && mkNet.trade.with === from) { mkNet.trade.theirs = m.inv || {}; mkNet.trade.theirMoney = Number(m.money) || 0; mkTradeRefresh(); } return; }
  if (m.t === "offer") {
    if (!o || mkMuted()[from]) { mkSend({ t: "decline", to: from, tid: m.tid }); return; }
    const offer = { tid: m.tid, from, name: o.name, give: mkCleanBag(m.give), want: mkCleanBag(m.want), giveMoney: Math.max(0, Math.round(Number(m.giveMoney) || 0)), wantMoney: Math.max(0, Math.round(Number(m.wantMoney) || 0)), at: Date.now() };
    if (mk.busy || mk.scene) { mkNet.pending.push(offer); mkHint(`🤝 ${o.name} sent you a trade offer!`, `🤝 ${o.name} ${mkOneOf(o, "שָׁלַח", "שָׁלְחָה")} לָכֶם הַצָּעַת הַחְלָפָה!`); }
    else mkShowOffer(offer);
    return;
  }
  const t = mkNet.trade;
  if (m.t === "decline" && t && t.tid === m.tid) { t.state = "no"; mkTradeRefresh(); mkHint(`${t.name} said no thanks.`, `${t.name} ${mkOneOf(mkNet.others.get(t.with), "אָמַר", "אָמְרָה")} לֹא תּוֹדָה.`); return; }
  if (m.t === "accept" && t && t.tid === m.tid && t.state === "sent") {
    // (they still have it: now I check mine, and swap on my phone)
    if (!mkHasAll(t.give, t.giveMoney)) { mkSend({ t: "fail", to: from, tid: m.tid }); t.state = "fail"; mkTradeRefresh(); return; }
    mkSwap(t.give, t.giveMoney, t.want, t.wantMoney);
    mkSend({ t: "done", to: from, tid: m.tid });
    t.state = "done"; mkTradeRefresh();
    mkHint(`🤝 Deal with ${t.name}! The things are in your bag.`, `🤝 עִסְקָה עִם ${t.name}! הַדְּבָרִים בַּתִּיק.`);
    playSound("win");
    return;
  }
  if (m.t === "done" && mkNet.offerIn && mkNet.offerIn.tid === m.tid) {
    const f = mkNet.offerIn; mkNet.offerIn = null;
    if (!mkHasAll(f.want, f.wantMoney)) return; // (gone in the meantime: nothing changes on my side)
    mkSwap(f.want, f.wantMoney, f.give, f.giveMoney);
    mkHint(`🤝 Deal with ${f.name}! The things are in your bag.`, `🤝 עִסְקָה עִם ${f.name}! הַדְּבָרִים בַּתִּיק.`);
    playSound("win");
    return;
  }
  if (m.t === "fail" && mkNet.offerIn && mkNet.offerIn.tid === m.tid) { mkNet.offerIn = null; mkHint("The trade didn't work: they don't have it any more.", "הַהַחְלָפָה לֹא הִצְלִיחָה: אֵין שָׁם אֶת זֶה יוֹתֵר."); }
}

// What I can trade: my bag minus what I keep (🔒).
function mkTradeable() {
  const s = mkSave(), out = {};
  for (const [id, n] of Object.entries(s.inv || {})) if (n > 0 && !(s.lock && s.lock[id]) && mkItem(id)) out[id] = n;
  return out;
}
function mkCleanBag(b) {
  const out = {};
  if (!b || typeof b !== "object") return out;
  for (const [id, n] of Object.entries(b)) { const k = Math.floor(Number(n) || 0); if (k > 0 && k < 1000 && mkItem(id)) out[id] = k; }
  return out;
}
function mkHasAll(bag, money) {
  const s = mkSave();
  if ((s.money || 0) < (money || 0)) return false;
  return Object.entries(bag).every(([id, n]) => mkCount(id) >= n && !(s.lock && s.lock[id]));
}
function mkSwap(give, giveMoney, get, getMoney) {
  for (const [id, n] of Object.entries(give)) mkAdd(id, -n);
  for (const [id, n] of Object.entries(get)) mkAdd(id, n);
  mkMoney((getMoney || 0) - (giveMoney || 0));
  const s = mkSave(); s.stats.traded = (s.stats.traded || 0) + 1;
  mkStore();
}

// ---------- Saying something ----------

// Is the player nearest to me a girl? (what I say is mostly for them)
function mkTalkToFem() {
  const t = MK.tile, d = (o) => Math.hypot(o.x - mk.me.x / t, o.y - mk.me.y / t);
  const o = mkOthersHere().sort((a, b) => d(a) - d(b))[0];
  return Boolean(o && o.look && o.look.g === "f");
}
// Hebrew about one player: he / she.
function mkOneOf(o, he, she) { return o && o.look && o.look.g === "f" ? she : he; }

function mkSayPhrase(i) {
  if (Math.abs(mk.time - mkNet.sentAt) < 0.8) return;
  mkNet.sentAt = mk.time;
  const fem = typeof myGender !== "undefined" && myGender === "f";
  const line = mkChatLine(i, fem, mkTalkToFem());
  mkSend({ t: "say", p: i, f: fem, z: mkNetZone() });
  mkMySay(line);
  try { mkSpeak(line.t); } catch {}
}
function mkSayTyped(text) {
  const problem = mkChatProblem(text);
  if (problem) { mkHint(problem[0], problem[1]); playSound("wrong", 0.5); return false; }
  if (Math.abs(mk.time - mkNet.sentAt) < MK_NET.gap) { mkHint("Wait a moment before the next message.", "מְחַכִּים רֶגַע לִפְנֵי הַהוֹדָעָה הַבָּאָה."); return false; }
  mkNet.sentAt = mk.time;
  const clean = String(text).replace(/\s+/g, " ").trim();
  mkSend({ t: "say", text: clean, z: mkNetZone() });
  mkMySay({ t: clean, n: "" });
  return true;
}
function mkMySay(line) {
  mkNet.mySay = { line, at: mk.time };
  const me = typeof mkMe === "function" ? mkMe() : {};
  mkNet.log.push({ who: me.name || "?", id: mkNet.sid, line, at: Date.now(), mine: true });
  if (mkNet.log.length > MK_NET.log) mkNet.log.shift();
  mkChatRefresh();
}

// ---------- Drawing the others (and speech bubbles) ----------

// The place I'm in, for the others. Each player's restaurant ("in-my1") is a room of its own: its owner's login is in the
// name; visitors get the same name (market-players.js).
function mkNetZone() { const id = mk.zone.id; return id.startsWith("in-my") ? `${id}-${mkNet.uid || "me"}` : id; }
function mkOthersHere() { return [...mkNet.others.values()].filter((o) => o.x != null && o.c === mk.country && o.z === (mk.zone && mkNetZone())); }
// Everyone in MY country (anywhere in it).
function mkOthersCountry() { return [...mkNet.others.values()].filter((o) => o.c === mk.country); }
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  if (!mkNet.on) return;
  const t = MK.tile;
  for (const o of mkOthersHere()) {
    const x = o.x * t, y = o.y * t;
    sprites.push({ y, x, draw: () => {
      // the cyan ring: "this is a real player"
      const pulse = 0.5 + Math.sin(mk.time * 3 + x) * 0.5;
      ctx.save();
      ctx.strokeStyle = `rgba(25,195,255,${0.6 + pulse * 0.35})`; ctx.lineWidth = 3;
      ctx.fillStyle = `rgba(25,195,255,${0.18 + pulse * 0.12})`;
      mkEllipse(ctx, x, y - 2, t * 0.42, t * 0.15); ctx.fill(); ctx.stroke();
      ctx.restore();
      const look = o.look || mkRandomLook();
      if (!o.look) o.look = look;
      try { mkDrawWalker(ctx, x, y, t, look, o.dir, o.moving ? o.step : null); } catch {}
    } });
  }
});
MK_OVER_EXTRAS.push((ctx) => {
  if (!mk.zone) return;
  const t = MK.tile;
  for (const o of mkNet.on ? mkOthersHere() : []) {
    const x = o.x * t, y = o.y * t;
    mkDrawPlayerTag(ctx, x, y - t * 1.32, o.name);
    if (o.say && mk.time - o.say.at < MK_NET.bubble) mkDrawNetBubble(ctx, x, y - t * 1.62, o.say.line.t);
  }
  if (mkNet.mySay && mk.time - mkNet.mySay.at < MK_NET.bubble) mkDrawNetBubble(ctx, mk.me.x, mk.me.y - t * 1.62, mkNet.mySay.line.t);
});
function mkDrawPlayerTag(ctx, cx, cy, name) {
  const t = MK.tile;
  ctx.save();
  ctx.font = `800 ${Math.round(t * 0.24)}px Rubik, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = "ltr";
  const text = `🎮 ${name}`;
  const w = ctx.measureText(text).width + 16, h = t * 0.36;
  ctx.fillStyle = "#0b84d8"; mkRoundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = "#bdeaff"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#ffffff"; ctx.fillText(text, cx, cy + 1);
  ctx.restore();
}
function mkDrawNetBubble(ctx, cx, bottom, text) {
  const t = MK.tile;
  ctx.save();
  ctx.font = `700 ${Math.round(t * 0.24)}px Rubik, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.direction = /[א-ת]/.test(text) ? "rtl" : "ltr";
  // wrap into lines of at most ~3.4 squares
  const maxW = t * 3.4, words = String(text).split(" "), lines = [];
  let cur = "";
  for (const w of words) { const test = cur ? cur + " " + w : w; if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test; }
  if (cur) lines.push(cur);
  const lh = t * 0.3, w = Math.min(maxW, Math.max(...lines.map((l) => ctx.measureText(l).width))) + 18, h = lines.length * lh + 12;
  const x0 = cx - w / 2, y0 = bottom - h - 8;
  ctx.fillStyle = "rgba(255,255,255,0.97)"; mkRoundRect(ctx, x0, y0, w, h, 10); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx - 6, y0 + h); ctx.lineTo(cx, y0 + h + 8); ctx.lineTo(cx + 6, y0 + h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#0b84d8"; ctx.lineWidth = 2; mkRoundRect(ctx, x0, y0, w, h, 10); ctx.stroke();
  ctx.fillStyle = "#1d2a33";
  lines.forEach((l, i) => ctx.fillText(l, cx, y0 + 6 + lh * (i + 0.5)));
  ctx.restore();
}
// The mini-map: cyan dots (market-minimap.js calls this).
function mkOnlineMiniDots(dot, k) {
  if (!mkNet.on) return;
  const t = MK.tile, dpr = Math.min(2, window.devicePixelRatio || 1);
  for (const o of mkOthersHere()) dot(o.x * t * k, o.y * t * k, 3.2 * dpr, "#19c3ff", "#ffffff");
}

// ---------- Tapping a player ----------

if (typeof mkTap === "function") {
  const mkTapOnlineBefore = mkTap;
  mkTap = function (wx, wy) {
    if (mkNet.on && !mk.busy && !mk.scene) {
      const t = MK.tile;
      const o = mkOthersHere().find((p) => Math.hypot(p.x * t - wx, (p.y - 0.5) * t - wy) < t * 0.75);
      if (o) { mkOpenPlayer(o.id); return; }
    }
    return mkTapOnlineBefore(wx, wy);
  };
}

function mkOpenPlayer(id) {
  const o = mkNet.others.get(id);
  if (!o) return;
  const panel = mkPanel("🎮", o.name, o.name);
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  const top = mkNode("div", "mk-me-top");
  const face = mkNode("img", "mk-guide-face mk-player-face"); face.alt = ""; face.draggable = false;
  if (o.look && typeof mkPortraitPic === "function") face.src = mkPortraitPic(o.look, "pl-" + id + JSON.stringify(o.look).length);
  const info = mkNode("div", "mk-player-info");
  const tag = mkNode("span", "mk-player-tag"); setBilingual(tag, "🎮 A real player", "🎮 שַׂחְקָן אֲמִתִּי"); info.append(tag);
  const p = mkNode("p", "mk-panel-sub"); setBilingual(p, "Talk, trade things, or invite them to your home.", "אֶפְשָׁר לְדַבֵּר, לְהַחְלִיף דְּבָרִים וּלְהַזְמִין הַבַּיְתָה."); info.append(p);
  top.append(face, info); body.append(top);
  const btns = mkNode("div", "mk-guide-where");
  const trade = mkNode("button", "mk-chipbtn on"); trade.type = "button"; setBilingual(trade, "🤝 Trade", "🤝 הַחְלָפָה");
  trade.addEventListener("click", () => mkOpenTrade(id));
  const talk = mkNode("button", "mk-chipbtn"); talk.type = "button"; setBilingual(talk, "💬 Talk", "💬 לְדַבֵּר");
  talk.addEventListener("click", () => mkOpenChat2());
  const muted = Boolean(mkMuted()[id]);
  const mute = mkNode("button", "mk-chipbtn"); mute.type = "button"; setBilingual(mute, muted ? "🔊 Unmute" : "🔇 Mute", muted ? "🔊 לְהַחֲזִיר" : "🔇 לְהַשְׁתִּיק");
  mute.addEventListener("click", () => { const m = mkMuted(); if (m[id]) delete m[id]; else m[id] = 1; mkStore(); mkOpenPlayer(id); });
  btns.append(trade, talk, mute);
  body.append(btns);
  const tip = mkNode("p", "mk-panel-tip");
  setBilingual(tip, "🔇 Mute = you won't see their messages or offers. Never share your phone number, address or other apps.", "🔇 הַשְׁתָּקָה = לֹא רוֹאִים אֶת הַהוֹדָעוֹת וְהַהַצָּעוֹת שֶׁל הַשַּׂחְקָן הַזֶּה. אַף פַּעַם לֹא נוֹתְנִים מִסְפַּר טֶלֶפוֹן, כְּתוֹבֶת אוֹ אַפְּלִיקַצְיוֹת אֲחֵרוֹת.");
  body.append(tip);
}

// ---------- 💬 Chat ----------

// Who is online, and is this phone connected? (the top of 💬: if Daniel's sister isn't there, this says why)
const MK_FLAGS = { il: "🇮🇱", mx: "🇲🇽", us: "🇺🇸", de: "🇩🇪" };
function mkOnlineWho() {
  const box = mkNode("div", "mk-chat-who-box");
  const line = mkNode("p", "mk-panel-sub");
  const st = mkNet.status || "";
  if (st === "on" && mkNet.on) {
    const here = mkOthersHere().length, all = mkOthersCountry().length;
    setBilingual(line, `🟢 Connected. 🎮 Players here: ${here} · in this country: ${all}. Everyone here sees what you say.`, `🟢 מְחֻבָּרִים. 🎮 שַׂחְקָנִים כָּאן: ${here} · בַּמְּדִינָה: ${all}. כֻּלָּם כָּאן רוֹאִים מָה שֶׁאוֹמְרִים.`);
  } else if (st === "signin" || st === "joining" || mkNet.starting) {
    setBilingual(line, "🟡 Connecting to the other players…", "🟡 מִתְחַבְּרִים לַשַּׂחְקָנִים הָאֲחֵרִים…");
  } else if (st === "nolib") {
    setBilingual(line, "🔴 Not connected (no internet when the game opened?). Close the game and open it again.", "🔴 לֹא מְחֻבָּרִים (לֹא הָיָה אִינְטֶרְנֶט כְּשֶׁהַמִּשְׂחָק נִפְתַּח?). סוֹגְרִים וּפוֹתְחִים שׁוּב.");
  } else {
    setBilingual(line, `🔴 Not connected right now${mkNet.why ? ` (${mkNet.why})` : ""}. Trying again by itself… You can still play alone.`, `🔴 לֹא מְחֻבָּרִים כָּרֶגַע${mkNet.why ? ` (${mkNet.why})` : ""}. מְנַסִּים שׁוּב לְבַד… אֶפְשָׁר לְשַׂחֵק לְבַד.`);
  }
  box.append(line);
  // everyone online: here / elsewhere in my country / in another country
  const list = [...mkNet.others.values()];
  if (mkNet.on && list.length) {
    const ul = mkNode("div", "mk-chat-people");
    const zoneName = (c, z) => { const n = MK_COUNTRIES[c] && MK_COUNTRIES[c].zones && MK_COUNTRIES[c].zones[z]; return n ? n[1] || n[0] : ""; };
    list.sort((a, b) => (b.c === mk.country) - (a.c === mk.country) || String(a.name).localeCompare(String(b.name)));
    for (const o of list.slice(0, 12)) {
      const chip = mkNode("button", "mk-chat-person" + (o.c === mk.country && o.z === (mk.zone && mkNetZone()) ? " here" : ""));
      const where = o.c !== mk.country ? `${MK_FLAGS[o.c] || "🌍"} ${zoneName(o.c, o.z)}` : o.z === (mk.zone && mkNetZone()) ? "📍" : String(o.z).startsWith("in-house-") ? "🏠" : String(o.z).startsWith("in-") ? "🏪" : zoneName(o.c, o.z);
      chip.textContent = `🎮 ${o.name} · ${where}`; // (textContent: names are never HTML)
      chip.type = "button";
      if (o.c === mk.country) chip.addEventListener("click", () => mkOpenPlayer(o.id)); else chip.disabled = true;
      ul.append(chip);
    }
    box.append(ul);
    if (list.some((o) => o.c !== mk.country)) {
      const tip = mkNode("p", "mk-panel-tip");
      setBilingual(tip, "To play together you need the same country: a course in the same language.", "כְּדֵי לְשַׂחֵק יַחַד צְרִיכִים אֶת אוֹתָהּ מְדִינָה: קוּרְס בְּאוֹתָהּ שָׂפָה.");
      box.append(tip);
    }
  }
  return box;
}
function mkChatOpen() { const panel = document.getElementById("mk-panel"); return panel && !panel.hidden && panel.dataset.chat === "1"; }
function mkOpenChat2() {
  const panel = mkPanel("💬", "Talk", "שִׂיחָה");
  panel.classList.add("mk-wide");
  panel.dataset.chat = "1";
  mkNet.unread = 0; mkOnlineButton();
  const body = panel.querySelector(".mk-panel-body");
  body.append(mkOnlineWho());
  const log = mkNode("div", "mk-chat-log"); log.id = "mk-chat-log"; body.append(log);
  mkChatRefresh();
  // the keyboard
  const row = mkNode("form", "mk-chat-type");
  const input = document.createElement("input");
  input.type = "text"; input.maxLength = MK_NET.maxLen; input.className = "mk-chat-input"; input.autocomplete = "off"; input.enterKeyHint = "send";
  input.placeholder = "⌨️ …";
  const send = mkNode("button", "mk-chipbtn on"); send.type = "submit"; send.textContent = "📨";
  row.append(input, send);
  row.addEventListener("submit", (e) => { e.preventDefault(); if (mkSayTyped(input.value)) input.value = ""; });
  body.append(row);
  // the phrases, in groups
  const tabs = mkNode("div", "mk-chips");
  const list = mkNode("div", "mk-chat-phrases");
  const fem = typeof myGender !== "undefined" && myGender === "f";
  const show = (g) => {
    mkNet.chatGroup = g;
    for (const b of tabs.children) b.classList.toggle("on", b.dataset.g === g);
    list.replaceChildren();
    MK_CHAT.forEach((p, i) => {
      if (p.g !== g) return;
      const b = mkNode("button", "mk-chat-phrase"); b.type = "button";
      mkTwo(b, mkChatLine(i, fem, mkTalkToFem()));
      b.addEventListener("click", () => { mkSayPhrase(i); playSound("tick", 0.5); });
      list.append(b);
    });
  };
  for (const [g, en, he] of MK_CHAT_GROUPS) {
    const b = mkNode("button", "mk-chipbtn"); b.type = "button"; b.dataset.g = g; setBilingual(b, en, he);
    b.addEventListener("click", () => show(g));
    tabs.append(b);
  }
  body.append(tabs, list);
  show(mkNet.chatGroup || "hello");
  const tip = mkNode("p", "mk-panel-tip");
  setBilingual(tip, "Be kind. Never share your phone number, address or other apps. 🔇 Tap a player to mute them.", "מְדַבְּרִים יָפֶה. אַף פַּעַם לֹא נוֹתְנִים מִסְפַּר טֶלֶפוֹן, כְּתוֹבֶת אוֹ אַפְּלִיקַצְיוֹת. 🔇 לוֹחֲצִים עַל שַׂחְקָן כְּדֵי לְהַשְׁתִּיק.");
  body.append(tip);
}
function mkChatRefresh() {
  const log = document.getElementById("mk-chat-log");
  if (!log || !mkChatOpen()) return;
  log.replaceChildren();
  if (!mkNet.log.length) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, "No messages yet. Say hi! 👋", "עוֹד אֵין הוֹדָעוֹת. אוֹמְרִים שָׁלוֹם! 👋"); log.append(p); }
  for (const m of mkNet.log.slice(-20)) {
    const r = mkNode("div", "mk-chat-msg" + (m.mine ? " mine" : ""));
    r.append(mkNode("b", "mk-chat-who", (m.mine ? "⭐ " : "🎮 ") + m.who));
    const txt = mkNode("span", "mk-chat-text");
    mkTwo(txt, m.line);
    r.append(txt);
    log.append(r);
  }
  log.scrollTop = log.scrollHeight;
}
// Closing the panel by ✕ must also end "chat open" (the panel is shared).
if (typeof mkClosePanel === "function") {
  const mkClosePanelOnlineBefore = mkClosePanel;
  mkClosePanel = function () { const p = document.getElementById("mk-panel"); if (p) { delete p.dataset.chat; delete p.dataset.trade; } return mkClosePanelOnlineBefore(); };
}
if (typeof mkPanel === "function") {
  const mkPanelOnlineBefore = mkPanel;
  mkPanel = function (...args) { const p = document.getElementById("mk-panel"); if (p) { delete p.dataset.chat; delete p.dataset.trade; } return mkPanelOnlineBefore(...args); };
}

// The 💬 button (in #mk-tools): how many players are here, and a red dot for new messages.
function mkOnlineButton() {
  const tools = document.getElementById("mk-tools");
  if (!tools) return;
  let b = document.getElementById("mk-chat");
  if (!b) {
    b = document.createElement("button");
    b.id = "mk-chat"; b.type = "button"; b.className = "mk-round mk-chat-btn";
    b.setAttribute("aria-label", "Talk · שִׂיחָה");
    b.addEventListener("click", () => { if (!mk.busy && !mk.scene) mkOpenChat2(); });
    const guide = document.getElementById("mk-guide");
    if (guide) guide.after(b); else tools.prepend(b);
  }
  // (always there while playing: not connected = faded with a ⚠️, so it's clear why nobody shows up)
  b.hidden = !mk.on || mkNet.status === "nolib";
  const on = mkNet.on && mkNet.status === "on";
  const here = on ? mkOthersHere().length : 0, far = on ? mkOthersCountry().length - here : 0;
  b.classList.toggle("off", !on);
  b.replaceChildren(document.createTextNode("💬"));
  if (here) b.append(mkNode("i", "mk-chat-count", String(here)));
  else if (far > 0) b.append(mkNode("i", "mk-chat-count far", String(far)));
  if (!on) b.append(mkNode("i", "mk-chat-warn", "⚠️"));
  if (mkNet.unread) b.append(mkNode("i", "mk-chat-dot"));
}
// (refresh the count now and then: players walk in and out of my place; the open 💬 panel's list too)
setInterval(() => {
  try {
    if (!mk.on) return;
    mkOnlineButton();
    const box = document.querySelector("#mk-panel .mk-chat-who-box");
    if (box && mkChatOpen()) box.replaceWith(mkOnlineWho());
  } catch {}
}, 2000);

// ---------- 🤝 Trading ----------

function mkOpenTrade(id) {
  const o = mkNet.others.get(id);
  if (!o) return;
  mkNet.trade = { with: id, name: o.name, tid: Math.random().toString(36).slice(2, 10), theirs: null, theirMoney: 0, want: {}, give: {}, giveMoney: 0, wantMoney: 0, state: "pick" };
  mkSend({ t: "inv-req", to: id });
  const panel = mkPanel("🤝", `Trade with ${o.name}`, `הַחְלָפָה עִם ${o.name}`);
  panel.classList.add("mk-wide");
  panel.dataset.trade = "1";
  mkTradeRefresh();
  // no answer in a while: they may have left
  setTimeout(() => { const t = mkNet.trade; if (t && t.with === id && !t.theirs && t.state === "pick") { t.theirs = {}; t.noAnswer = true; mkTradeRefresh(); } }, 6000);
}
function mkTradeRefresh() {
  const t = mkNet.trade, panel = document.getElementById("mk-panel");
  if (!t || !panel || panel.hidden || panel.dataset.trade !== "1") return;
  const body = panel.querySelector(".mk-panel-body");
  const scroll = body.scrollTop;
  body.replaceChildren();
  const sum = (bag) => Object.entries(bag).filter(([, n]) => n > 0);
  const card = (it, n, have, onTap, picked) => {
    const c = mkNode("button", "mk-card" + (picked ? " mk-card-on" : "")); c.type = "button";
    c.append(mkItemPic(it));
    c.append(mkTwo(mkNode("span", "mk-card-name"), { t: it.t, n: it.n }));
    c.append(mkNode("span", "mk-card-price", picked ? `✅ ${picked} / ${have}` : `×${have}`));
    c.addEventListener("click", onTap);
    return c;
  };
  const head = (en, he) => { const h = mkNode("h3", "mk-album-head"); setBilingual(h, en, he); body.append(h); };
  if (t.state === "pick") {
    // what they have
    head(`👀 What ${t.name} has (tap what you want)`, `👀 מָה יֵשׁ לְ${t.name} (לוֹחֲצִים עַל מָה שֶׁרוֹצִים)`);
    if (!t.theirs) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, "⏳ Looking in their bag…", "⏳ מְצִיצִים בַּתִּיק…"); body.append(p); }
    else if (!Object.keys(t.theirs).length) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, t.noAnswer ? "No answer: maybe they left." : "Their bag is empty.", t.noAnswer ? "אֵין תְּשׁוּבָה: אוּלַי כְּבָר אֵין שָׁם אַף אֶחָד." : "הַתִּיק הַזֶּה רֵיק."); body.append(p); }
    else {
      const grid = mkNode("div", "mk-grid");
      for (const [id, n] of Object.entries(t.theirs)) {
        const it = mkItem(id); if (!it) continue;
        grid.append(card(it, n, n, () => { t.want[id] = ((t.want[id] || 0) + 1) % (n + 1); mkTradeRefresh(); }, t.want[id] || 0));
      }
      body.append(grid);
    }
    // what I give
    head("🎒 What you give (tap to add)", "🎒 מָה אַתֶּם נוֹתְנִים (לוֹחֲצִים כְּדֵי לְהוֹסִיף)");
    const mine = mkTradeable();
    if (!Object.keys(mine).length) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, "Your bag is empty (or everything is 🔒 kept).", "הַתִּיק רֵיק (אוֹ שֶׁהַכֹּל 🔒 שָׁמוּר)."); body.append(p); }
    else {
      const grid = mkNode("div", "mk-grid");
      for (const [id, n] of Object.entries(mine)) {
        const it = mkItem(id); if (!it) continue;
        grid.append(card(it, n, n, () => { t.give[id] = ((t.give[id] || 0) + 1) % (n + 1); mkTradeRefresh(); }, t.give[id] || 0));
      }
      body.append(grid);
    }
    // money, both ways
    const step = mkLocal(5);
    const money = (en, he, key, max) => {
      const r = mkNode("div", "mk-trade-money");
      const l = mkNode("span", "mk-maker-label"); setBilingual(l, en, he); r.append(l);
      const minus = mkNode("button", "mk-chipbtn small", "−"); minus.type = "button";
      const val = mkNode("b", "mk-trade-val", mkDigits(t[key]));
      const plus = mkNode("button", "mk-chipbtn small", "+"); plus.type = "button";
      minus.addEventListener("click", () => { t[key] = Math.max(0, t[key] - step); mkTradeRefresh(); });
      plus.addEventListener("click", () => { t[key] = Math.min(max, t[key] + step); mkTradeRefresh(); });
      r.append(minus, val, plus); body.append(r);
    };
    money("💰 You pay", "💰 אַתֶּם מְשַׁלְּמִים", "giveMoney", mkSave().money);
    money(`💰 ${t.name} pays`, `💰 ${t.name} ${mkOneOf(mkNet.others.get(t.with), "מְשַׁלֵּם", "מְשַׁלֶּמֶת")}`, "wantMoney", t.theirMoney || 0);
    const ready = sum(t.want).length + sum(t.give).length + t.giveMoney + t.wantMoney > 0;
    const send = mkNode("button", "mk-btn mk-maker-done"); send.type = "button"; send.disabled = !ready;
    setBilingual(send, "📨 Send the offer", "📨 שׁוֹלְחִים אֶת הַהַצָּעָה");
    send.addEventListener("click", () => {
      t.want = mkCleanBag(t.want); t.give = mkCleanBag(t.give);
      if (!mkHasAll(t.give, t.giveMoney)) { mkHint("You don't have all of that any more.", "כְּבָר אֵין לָכֶם אֶת כָּל זֶה."); return; }
      t.state = "sent";
      mkSend({ t: "offer", to: t.with, tid: t.tid, give: t.give, want: t.want, giveMoney: t.giveMoney, wantMoney: t.wantMoney });
      playSound("item");
      mkTradeRefresh();
      setTimeout(() => { if (mkNet.trade === t && t.state === "sent") { t.state = "no"; t.timeout = true; mkTradeRefresh(); } }, MK_NET.offerWait * 1000);
    });
    body.append(send);
  } else {
    body.append(mkTradeSummary(t.want, t.wantMoney, t.give, t.giveMoney));
    const p = mkNode("p", "mk-panel-sub");
    if (t.state === "sent") setBilingual(p, `⏳ Waiting for ${t.name} to answer…`, `⏳ מְחַכִּים לַתְּשׁוּבָה שֶׁל ${t.name}…`);
    else if (t.state === "done") setBilingual(p, "🤝 Deal! The things are in your bag.", "🤝 עִסְקָה! הַדְּבָרִים בַּתִּיק.");
    else if (t.state === "fail") setBilingual(p, "The trade didn't work: something was missing.", "הַהַחְלָפָה לֹא הִצְלִיחָה: מַשֶּׁהוּ חָסַר.");
    else setBilingual(p, t.timeout ? "No answer. Try again later." : `${t.name} said no thanks.`, t.timeout ? "אֵין תְּשׁוּבָה. נַסּוּ שׁוּב אַחַר כָּךְ." : `${t.name} ${mkOneOf(mkNet.others.get(t.with), "אָמַר", "אָמְרָה")} לֹא תּוֹדָה.`);
    body.append(p);
    if (t.state !== "sent") {
      const again = mkNode("button", "mk-btn"); again.type = "button"; setBilingual(again, "🔁 Another offer", "🔁 הַצָּעָה אַחֶרֶת");
      again.addEventListener("click", () => mkOpenTrade(t.with));
      body.append(again);
    }
  }
  body.scrollTop = scroll;
}
// "You get … / You give …" with pictures.
function mkTradeSummary(get, getMoney, give, giveMoney) {
  const box = mkNode("div", "mk-trade-sum");
  const side = (en, he, bag, money) => {
    const col = mkNode("div", "mk-trade-side");
    const h = mkNode("b", "mk-trade-head"); setBilingual(h, en, he); col.append(h);
    const list = Object.entries(bag);
    if (!list.length && !money) col.append(mkNode("span", "mk-row-sub", "—"));
    for (const [id, n] of list) {
      const it = mkItem(id); if (!it) continue;
      const r = mkNode("div", "mk-trade-line");
      const img = mkNode("img", "mk-row-pic"); img.src = mkItemPicture(it, 64); r.append(img);
      r.append(mkTwo(mkNode("span"), { t: `${n} × ${it.t}`, n: it.n }));
      col.append(r);
    }
    if (money) col.append(mkNode("div", "mk-trade-line", `💰 ${mkDigits(money)}`));
    box.append(col);
  };
  side("📥 You get", "📥 אַתֶּם מְקַבְּלִים", get, getMoney);
  side("📤 You give", "📤 אַתֶּם נוֹתְנִים", give, giveMoney);
  return box;
}
// An offer came: show it, accept or no thanks.
function mkShowOffer(f) {
  if (Date.now() - f.at > MK_NET.offerWait * 1000) return;
  const panel = mkPanel("🤝", `${f.name} offers a trade`, `${f.name} ${mkOneOf(mkNet.others.get(f.from), "מַצִּיעַ", "מַצִּיעָה")} הַחְלָפָה`);
  panel.classList.add("mk-wide");
  const body = panel.querySelector(".mk-panel-body");
  // (their "give" is what I get)
  body.append(mkTradeSummary(f.give, f.giveMoney, f.want, f.wantMoney));
  const ok = mkHasAll(f.want, f.wantMoney);
  if (!ok) { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, "You don't have everything they want.", "אֵין לָכֶם אֶת כָּל הַדְּבָרִים לָעִסְקָה הַזֹּאת."); body.append(p); }
  const yes = mkNode("button", "mk-btn mk-maker-done"); yes.type = "button"; yes.disabled = !ok;
  setBilingual(yes, "🤝 Accept", "🤝 מַסְכִּימִים");
  yes.addEventListener("click", () => {
    if (!mkHasAll(f.want, f.wantMoney)) { mkHint("You don't have all of that any more.", "כְּבָר אֵין לָכֶם אֶת כָּל זֶה."); return; }
    mkNet.offerIn = f;
    mkSend({ t: "accept", to: f.from, tid: f.tid });
    mkClosePanel();
    mkHint("⏳ Swapping…", "⏳ מַחְלִיפִים…");
  });
  const no = mkNode("button", "mk-btn mk-quiet"); no.type = "button";
  setBilingual(no, "No thanks", "לֹא תּוֹדָה");
  no.addEventListener("click", () => { mkSend({ t: "decline", to: f.from, tid: f.tid }); mkClosePanel(); });
  body.append(yes, no);
  try { playSound("ready", 0.6); } catch {}
}

// ---------- Who rents what (supabase/market.sql: mk_estates) ----------

async function mkOnlineEstates() {
  const c = mk.country;
  try { if (mkNet.estCh) supa.removeChannel(mkNet.estCh); } catch {}
  mkNet.estCh = null;
  try {
    const { data, error } = await supa.from("mk_estates").select("estate,owner,owner_name,paid_to").eq("country", c);
    if (error) return; // (the table isn't there yet: everything works as before)
    mkNet.estates = {};
    for (const r of data || []) mkNet.estates[r.estate] = r;
    mkNet.estCh = supa.channel("mk-est-" + c)
      .on("postgres_changes", { event: "*", schema: "public", table: "mk_estates", filter: `country=eq.${c}` }, (p) => { const r = p.new && p.new.estate ? p.new : null; if (r) mkNet.estates[r.estate] = r; })
      .subscribe();
    mkOnlineMine();
  } catch (error) { reportProblem(error, "market estates"); }
}
// What I rent on this phone vs. the server: someone else got it first → it's theirs; free → claim it in my name.
async function mkOnlineMine() {
  const own = mkOwn();
  for (const kind of ["shop", "house"]) {
    const id = own[kind];
    if (!id) continue;
    if (mkOnlineOwner(id)) {
      const e = mkEstate(id);
      mkLetGo(kind, true);
      mkHint(`Someone else rents ${e ? e.name[1] || e.name[0] : "it"} now. Its things are in your bag: find another 🏷️.`, `מִישֶׁהוּ אַחֵר שׂוֹכֵר אֶת ${e ? e.name[0] : "זֶה"} עַכְשָׁו. הַדְּבָרִים בַּתִּיק: מְחַפְּשִׂים 🏷️ אַחֵר.`);
      continue;
    }
    const r = mkNet.estates[id];
    if (!r || r.owner !== mkNet.uid) await mkClaimRpc(mkEstate(id), null, mkPaidTo(kind));
  }
}
function mkOnlineOwner(id) {
  if (!mkNet.on) return null;
  const r = mkNet.estates[id];
  if (!r || !r.owner || r.owner === mkNet.uid) return null;
  if (r.paid_to && Date.parse(r.paid_to) < Date.now()) return null;
  return r.owner_name || "?";
}
async function mkClaimRpc(e, old, paidTo) {
  if (!e) return true;
  const me = typeof mkMe === "function" ? mkMe() : {};
  const { data, error } = await supa.rpc("mk_claim_estate", { p_country: mk.country, p_estate: e.id, p_kind: e.kind, p_name: me.name || "?", p_paid_to: new Date(paidTo || mkMonthEnd(Date.now())).toISOString(), p_old: old || null });
  if (error) return true; // (no server, or not set up yet: rent offline as before)
  if (data) mkNet.estates[e.id] = { estate: e.id, owner: mkNet.uid, owner_name: me.name, paid_to: new Date(paidTo || mkMonthEnd(Date.now())).toISOString() };
  return data !== false;
}
async function mkOnlineClaim(e, old) {
  if (!mkNet.on) return true;
  try { return await mkClaimRpc(e, old, mkMonthEnd(Date.now())); } catch { return true; }
}
function mkOnlineRelease(e) {
  if (!mkNet.on || !e) return;
  try { supa.rpc("mk_release_estate", { p_country: mk.country, p_estate: e.id }).then(() => {}, () => {}); } catch {}
  const r = mkNet.estates[e.id]; if (r && r.owner === mkNet.uid) r.owner = null;
}
if (typeof mkRenew === "function") {
  const mkRenewOnlineBefore = mkRenew;
  mkRenew = function (kind) {
    const ok = mkRenewOnlineBefore(kind);
    if (ok && mkNet.on) {
      const own = mkOwn(), id = kind === "shop" ? own.shop : own.house;
      try { supa.rpc("mk_renew_estate", { p_country: mk.country, p_estate: id, p_paid_to: new Date(mkPaidTo(kind)).toISOString() }).then(() => {}, () => {}); } catch {}
    }
    return ok;
  };
}

// ---------- Starting and stopping with the game ----------

if (typeof mkStart === "function") {
  const mkStartOnlineBefore = mkStart;
  mkStart = function (...args) {
    const out = mkStartOnlineBefore(...args);
    try { mkOnlineButton(); mkOnlineStart(); } catch (error) { reportProblem(error, "market online start"); }
    return out;
  };
}
if (typeof mkLeave === "function") {
  const mkLeaveOnlineBefore = mkLeave;
  mkLeave = function (...args) { try { mkOnlineStop(); } catch {} return mkLeaveOnlineBefore(...args); };
}

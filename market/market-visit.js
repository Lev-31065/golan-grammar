// market-visit.js — MARKET TRADERS: VISITING EACH OTHER'S HOMES (2026-12-25b). Written by Claude.
// Daniel 2026-12-25: "we need to be able to invite other players into houses."
//
// • I invite: 🎮 Invite (in my house's buttons), or tap a player → 🏠 Invite to my home. They get a question; "Come in"
//   → they walk in my front door, see my rooms, my furniture and my pets, and we see each other and talk (💬) as anywhere.
// • Someone rents a house and is playing now? Tap their house (or tap them) → 🚪 Knock. They get "Let them in / Not now".
// • A guest can't change anything: tap a thing = hear its word, tap a pet = it's happy. The front door = out again (back
//   to where I was if I came from far away). When the owner stops playing or moves, the guest is led out.
//
// Messages (market-online.js mkSend, broadcast, never saved on the server): home-inv { to, est, home, pets, open } ·
// home-yes · home-no · home-upd { to, est, home, pets } · home-out · home-bye · knock { to, est }.
// What another phone sends is never trusted: known item ids, known kinds of pets, clean names only (mkvCleanHome).
//
// mk.visit = { est, host (their sid), name, look, home, pets, back } while I'm in someone's home (market-rooms.js knows it).

const MKV = { gap: 6, again: 30, wait: 60, updEvery: 1.5, coming: 25 }; // seconds
const mkv = { invited: new Map(), guests: new Map(), asked: new Map(), refused: new Map(), knocked: new Map(), queue: [], sent: "", updT: 0, bar: null, reading: false, showing: null };

const MKV_WALLS = ["wall", "window", "top", "floor"];
function mkVisiting() { return Boolean(mk.visit && mk.zone && mk.zone.id === "in-house-" + mk.visit.est); }
function mkvMyHouse() { const own = mkOwn(); return own.house && mkEstate(own.house) ? own.house : null; }
// (a name is said as it is; "their home" in the language I learn: mkOwnerLabel)
function mkvHomeOf(name) { return mkOwnerLabel(name, "house"); }

// ---------- What I show of my home, and what I believe of theirs ----------

function mkvMyHome() {
  const h = mkHomeSave(), home = {};
  for (const kind of MKV_WALLS) home[kind] = h[kind].slice(0, MK_HOME_SPOTS[kind]).map((id) => (id && mkItem(id) ? id : 0));
  const pets = mkPetsAtHome().slice(0, 12).map((p) => ({ kind: p.kind, name: p.name, c1: p.c1, c2: p.c2, pat: p.pat }));
  const est = mkvMyHouse(), doors = (est && mkSave().doors && mkSave().doors[est]) || {};
  return { home, pets, doors };
}
function mkvCleanHome(m) {
  const home = {}, from = m && typeof m.home === "object" && m.home ? m.home : {};
  for (const kind of MKV_WALLS) {
    const list = Array.isArray(from[kind]) ? from[kind] : [];
    home[kind] = Array.from({ length: MK_HOME_SPOTS[kind] }, (_, i) => { const it = typeof list[i] === "string" ? mkItem(list[i]) : null; return it && mkHomeFits(it, kind) ? list[i] : null; });
  }
  const hex = (c) => (typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c) ? c : undefined);
  const pets = (Array.isArray(m && m.pets) ? m.pets : []).slice(0, 12).filter((p) => p && typeof p.kind === "string" && Object.prototype.hasOwnProperty.call(MK_PET_KINDS, p.kind)).map((p) => {
    let name = String(p.name || "").slice(0, 16);
    if (!name || mkNameProblem(name)) name = "🐾";
    return { kind: p.kind, name, c1: hex(p.c1), c2: hex(p.c2), pat: typeof p.pat === "string" ? p.pat.slice(0, 12) : undefined, home: true };
  });
  const doors = {}; // (their doors: open or closed, market-homeplus.js)
  if (m && m.doors && typeof m.doors === "object") for (const k of ["h0", "h1", "h2", "v0", "v1", "v2", "v3"]) if (m.doors[k] === 1 || m.doors[k] === 2) doors[k] = m.doors[k];
  return { home, pets, doors };
}

// ---------- The house shows THEIR things while I visit (market-house.js) ----------

const mkHouseBeforeVisit = mkHouse;
mkHouse = function () { return mkVisiting() ? mk.zone.house || null : mkHouseBeforeVisit(); };
const mkInHouseBeforeVisit = mkInHouse;
mkInHouse = function () { return mkVisiting() ? false : mkInHouseBeforeVisit(); }; // (no "+", no buttons to change things, not "My home")
const mkHomeSaveBeforeVisit = mkHomeSave;
mkHomeSave = function () { return mkv.reading && mk.visit ? mk.visit.home : mkHomeSaveBeforeVisit(); }; // (ONLY while the scene is read: my own save is never touched)
const mkHouseSceneBeforeVisit = mkHouseScene;
mkHouseScene = function () {
  if (!mkVisiting()) return mkHouseSceneBeforeVisit();
  mkv.reading = true;
  try { return mkHouseSceneBeforeVisit(); } finally { mkv.reading = false; }
};
const mkHomePetsBeforeVisit = mkHomePets;
mkHomePets = function () { return mkVisiting() ? mk.visit.pets : mkHomePetsBeforeVisit(); };

// Tapping things in someone's home: hear the word; a pet is happy.
function mkvWord(line, x, y) { mkSpeak(line.t); mk.roomWord = { word: line.t, n: line.n || "", x, y, at: mk.time }; }
const mkHouseTapBeforeVisit = mkHouseTap;
mkHouseTap = function (wx, wy, tx, ty) {
  if (!mkVisiting()) return mkHouseTapBeforeVisit(wx, wy, tx, ty);
  const t = MK.tile;
  for (const d of [...(mkh.drawn || [])].sort((a, b) => b.y - a.y)) {
    if (Math.hypot(wx - d.x, wy - (d.y - d.h * 0.4)) >= Math.max(t * 0.45, d.h * 0.6)) continue;
    const st = mkh.pets.get(d.pet);
    if (st) { st.pose = "happy"; st.going = false; st.act = "sit"; st.until = mkh.t + 2.5; st.dir = "down"; }
    playSound(d.pet.kind === "parrot" ? "squawk" : d.pet.kind === "dog" ? "boing" : "item", 0.5);
    mkvWord({ t: d.pet.name }, d.x, d.y - d.h);
    return true;
  }
  const inRect = (sp) => wx >= sp.rect[0] && wx <= sp.rect[2] && wy >= sp.rect[1] && wy <= sp.rect[3];
  const scene = mkHouseScene().filter((sp) => sp.it).sort((a, b) => (b.base || b.y) - (a.base || a.y));
  const hit = scene.find((sp) => !sp.under && inRect(sp)) || scene.find((sp) => sp.under && inRect(sp));
  if (!hit) return false;
  if (hit.under) mkWalkTo(tx, ty); // (a rug: walk on it too)
  mkvWord(mkWordOf(hit.it), hit.x, Math.max(t * 0.9, hit.rect[1]));
  return true;
};
function mkWordOf(it) { return { t: it.t, n: mkGlossLang() ? it.n : "" }; }

const mkShowPlaceBeforeVisit = mkShowPlace;
mkShowPlace = function () {
  if (!mkVisiting()) return mkShowPlaceBeforeVisit();
  mk.shownPlace = mkPlaceKey();
  const el = document.getElementById("mk-place"), b = mkNode("b", null, `🏠 ${mkvHomeOf(mk.visit.name)}`);
  b.lang = mkLang(); b.dir = mkRtl() ? "rtl" : "ltr";
  el.replaceChildren(b);
};

// ---------- Going in and out ----------

function mkvGo(inv) {
  const o = mkNet.others.get(inv.from);
  if (!o || o.c !== mk.country || !mkEstate(inv.est)) { mkHint(`${inv.name} isn't there any more.`, `${inv.name} כְּבָר לֹא פֹּה.`); return false; }
  const t = MK.tile, here = mk.zone.id;
  if (mkVisiting()) mkSend({ t: "home-out", to: mk.visit.host });
  const back = mk.visit ? mk.visit.back : { zone: here, x: mk.me.x, y: mk.me.y };
  mk.goal = null;
  mk.visit = { est: inv.est, host: inv.from, name: o.name, look: o.look, home: inv.home, pets: inv.pets, doors: inv.doors, back };
  if (!mkIndoorEnter("in-house-" + inv.est)) { mk.visit = null; return false; }
  // (a shop or a house I was in: go back to the street in front of it)
  back.out = back.zone.startsWith("in-");
  mkSave().zone = back.out ? (mkZone(back.zone).indoor || {}).out || mkSave().zone : back.zone;
  mkShowPlace();
  mkSend({ t: "home-yes", to: inv.from, est: inv.est });
  mkHint(`Welcome to ${o.name}'s home! Tap things to hear their names.`, `בְּרוּכִים הַבָּאִים לַבַּיִת שֶׁל ${o.name}! לוֹחֲצִים עַל דְּבָרִים כְּדֵי לִשְׁמֹעַ אֵיךְ קוֹרְאִים לָהֶם.`);
  return true;
}
function mkvEnd(tell = true) { const v = mk.visit; mk.visit = null; if (v && tell) mkSend({ t: "home-out", to: v.host }); if (mkv.bar) mkv.bar.hidden = true; return v; }

const mkIndoorLeaveBeforeVisit = mkIndoorLeave;
mkIndoorLeave = function () {
  if (!mkVisiting()) return mkIndoorLeaveBeforeVisit();
  const I = mkIndoorHere(), v = mkvEnd(), b = v.back, t = MK.tile;
  const goal = mk.goal;
  if (b.zone === I.out) return mkIndoorLeaveBeforeVisit(); // (I was in this street: out of the front door)
  mk.goal = null;
  if (b.out) mkIndoorEnter(b.zone);
  else {
    mkGoTo(b.zone, null);
    if (!mk.zone.locked && !mkSolid(mk.zone, Math.floor(b.x / t), Math.floor(b.y / t))) { mk.me.x = b.x; mk.me.y = b.y; }
    mk.crossedAt = mk.time; mkIndoorState.fadeAt = mk.time;
    if (typeof mkLookHome === "function") mkLookHome(true);
    playSound("tick", 0.5);
    if (goal) { mk.goal = goal; mkGoalStep(); }
  }
  return true;
};

// ---------- Inviting, knocking ----------

// (a phone that loses the internet comes back with a new id; its first letters stay the same)
function mkvLogin(id) { return String(id).slice(0, 8); }
function mkvSoon(map, id, sec) { const at = map.get(id); return at !== undefined && Date.now() - at < sec * 1000; }
function mkvInvite(id, open) {
  const o = mkNet.others.get(id), est = mkvMyHouse();
  if (!o || !est) return false;
  if (!open && mkvSoon(mkv.asked, id, MKV.gap)) { mkHint("You already asked. Wait a moment.", "כְּבָר הִזְמַנְתֶּם. מְחַכִּים רֶגַע."); return false; }
  mkv.asked.set(id, Date.now()); mkv.invited.set(mkvLogin(id), Date.now());
  mkSend({ t: "home-inv", to: id, est, open: Boolean(open), ...mkvMyHome() });
  if (!open) mkHint(`💌 You invited ${o.name} to your home!`, `💌 הִזְמַנְתֶּם אֶת ${o.name} הַבַּיְתָה!`);
  return true;
}
function mkvKnock(id, est) {
  const o = mkNet.others.get(id);
  if (!o) return;
  if (mkvSoon(mkv.knocked, id, MKV.gap)) { mkHint("You already knocked. Wait a moment.", "כְּבָר דְּפַקְתֶּם בַּדֶּלֶת. מְחַכִּים רֶגַע."); return; }
  mkv.knocked.set(id, Date.now());
  mkSend({ t: "knock", to: id, est });
  playSound("tick", 0.8);
  mkHint(`🚪 Knock knock! Waiting for ${o.name}…`, `🚪 טוּק טוּק! מְחַכִּים לְ-${o.name}…`);
}
// The house this player rents here (a player's id starts with the first letters of the login the rental is kept under).
function mkvHouseOf(id) {
  for (const [est, r] of Object.entries(mkNet.estates || {})) {
    const e = mkEstate(est);
    if (e && e.kind === "house" && r && r.owner && String(r.owner).slice(0, 8) === String(id).slice(0, 8) && mkOnlineOwner(est)) return est;
  }
  return null;
}
function mkvOwnerHere(est) { const o = mkOthersCountry().find((q) => mkvHouseOf(q.id) === est); return o ? o.id : null; }

const mkOnlineMessageBeforeVisit = mkOnlineMessage;
mkOnlineMessage = function (m) {
  if (!m || !/^(home-|knock$)/.test(String(m.t))) return mkOnlineMessageBeforeVisit(m);
  const from = m.from, o = mkNet.others.get(from);
  if (!o || from === mkNet.sid || m.to !== mkNet.sid || mkMuted()[from]) return;
  const v = mk.visit && mk.visit.host === from ? mk.visit : null;
  if (m.t === "home-inv") {
    const e = typeof m.est === "string" && mkEstate(m.est);
    if (o.c !== mk.country || !e || e.kind !== "house" || (v && v.est === e.id)) return;
    const inv = { kind: "inv", from, name: o.name, est: e.id, at: Date.now(), ...mkvCleanHome(m) };
    // (they opened the door after I knocked: straight in, if I'm not in the middle of something)
    if (m.open && mkvSoon(mkv.knocked, from, MKV.wait)) { mkv.knocked.delete(from); if (!mkvBusy()) { mkvGo(inv); return; } }
    else if (mkvSoon(mkv.refused, from, MKV.again)) return;
    mkvAsk(inv);
  } else if (m.t === "knock") {
    if (!mkvMyHouse() || mkvSoon(mkv.refused, from, MKV.again)) { mkSend({ t: "home-no", to: from }); return; }
    mkvAsk({ kind: "knock", from, name: o.name, at: Date.now() });
  } else if (m.t === "home-yes") {
    if (!mkv.invited.has(mkvLogin(from)) || m.est !== mkvMyHouse()) { mkSend({ t: "home-bye", to: from }); return; }
    mkv.guests.set(from, Date.now());
    mkSend({ t: "home-upd", to: from, est: mkvMyHouse(), ...mkvMyHome() });
    playSound("win", 0.5);
    const atHome = mk.zone && mk.zone.id === "in-house-" + mkvMyHouse();
    mkHint(atHome ? `🎉 ${o.name} is here!` : `🎉 ${o.name} is in your home! Go home to meet.`, `🎉 ${o.name} ${mkOneOf(o, "הִגִּיעַ", "הִגִּיעָה")}${atHome ? "!" : " אֲלֵיכֶם הַבַּיְתָה! לְכוּ לְשָׁם כְּדֵי לְהִפָּגֵשׁ."}`);
  } else if (m.t === "home-no") {
    if (!mkvSoon(mkv.asked, from, MKV.wait) && !mkvSoon(mkv.knocked, from, MKV.wait)) return;
    mkv.knocked.delete(from);
    mkHint(`${o.name} can't right now. Maybe later!`, `${o.name} לֹא ${mkOneOf(o, "יָכוֹל", "יְכוֹלָה")} עַכְשָׁו. אוּלַי אַחַר כָּךְ!`);
  } else if (m.t === "home-upd") {
    if (!v || m.est !== v.est) return;
    const c = mkvCleanHome(m), key = (p) => p.kind + "|" + p.name + "|" + p.c1;
    v.home = c.home; v.doors = c.doors;
    v.pets = c.pets.map((p) => v.pets.find((q) => key(q) === key(p)) || p); // (the same pet keeps walking)
  } else if (m.t === "home-out") {
    if (mkv.guests.delete(from)) mkHint(`👋 ${o.name} went out.`, `👋 ${o.name} ${mkOneOf(o, "יָצָא", "יָצְאָה")}.`);
  } else if (m.t === "home-bye" && v) mkvLedOut(v);
};
function mkvLedOut(v) {
  v.over = true; // (done as soon as nothing is open: mkvTick)
}

// ---------- The questions: "Maya invites you", "Maya is at your door" ----------

// (not in the middle of a panel, a conversation or a shift)
function mkvBusy() { return Boolean(mk.busy || mk.scene || mkShiftOn()); }
function mkvAsk(q) {
  mkv.queue = mkv.queue.filter((x) => x.from !== q.from || x.kind !== q.kind);
  mkv.queue.push(q);
  if (mkv.queue.length > 5) mkv.queue.shift();
  if (!mkvBusy()) return;
  const o = mkNet.others.get(q.from);
  if (q.kind === "inv") mkHint(`💌 ${q.name} invites you home!`, `💌 ${q.name} ${mkOneOf(o, "מַזְמִין", "מַזְמִינָה")} אֶתְכֶם הַבַּיְתָה!`);
  else mkHint(`🚪 ${q.name} is at your door!`, `🚪 ${q.name} ${mkOneOf(o, "דּוֹפֵק", "דּוֹפֶקֶת")} בַּדֶּלֶת שֶׁלָּכֶם!`);
}
function mkvShow(q) {
  const o = mkNet.others.get(q.from);
  if (!o || Date.now() - q.at > MKV.wait * 1000) return; // (gone, or too long ago)
  const inv = q.kind === "inv";
  try { playSound("item", 0.7); } catch {}
  const panel = inv ? mkPanel("💌", `${o.name} invites you home`, `${o.name} ${mkOneOf(o, "מַזְמִין", "מַזְמִינָה")} אֶתְכֶם הַבַּיְתָה`)
    : mkPanel("🚪", `${o.name} is at your door`, `${o.name} ${mkOneOf(o, "דּוֹפֵק", "דּוֹפֶקֶת")} בַּדֶּלֶת`);
  mkv.showing = q;
  const body = panel.querySelector(".mk-panel-body"), top = mkNode("div", "mk-me-top"), info = mkNode("div", "mk-player-info");
  if (o.look) { const face = mkNode("img", "mk-guide-face mk-player-face"); face.alt = ""; face.src = mkPortraitPic(o.look, "pl-" + q.from + JSON.stringify(o.look).length); top.append(face); }
  // what they say, in the language I learn
  const fem = o.look && o.look.g === "f", toFem = typeof myGender !== "undefined" && myGender === "f";
  const line = mkvSay(inv ? "come" : "mayI", fem, toFem), say = mkNode("button", "mk-shop-say"); say.type = "button";
  mkTwo(say, line); say.addEventListener("click", () => mkSpeak(line.t)); info.append(say);
  top.append(info); body.append(top);
  try { mkSpeak(line.t); } catch {}
  const row = mkNode("div", "mk-guide-where");
  const btn = (en, he, on, go) => { const b = mkNode("button", "mk-chipbtn" + (on ? " on" : "")); b.type = "button"; setBilingual(b, en, he); b.addEventListener("click", () => { mkv.showing = null; mkClosePanel(); go(); }); row.append(b); };
  if (inv) btn("🏠 Go there", "🏠 הוֹלְכִים לְשָׁם", true, () => mkvGo(q)); else btn("🚪 Let them in", "🚪 פּוֹתְחִים אֶת הַדֶּלֶת", true, () => mkvInvite(q.from, true));
  btn("Not now", "לֹא עַכְשָׁו", false, () => { mkv.refused.set(q.from, Date.now()); mkSend({ t: "home-no", to: q.from }); });
  body.append(row);
}
const MKV_SAY = {
  come: { he: ["בּוֹא אֵלַי הַבַּיְתָה!", "Come to my house!", "בּוֹאִי אֵלַי הַבַּיְתָה!"], es: ["¡Ven a mi casa!", "Come to my house!"], en: ["Come to my house!", "בוא אליי הביתה!", "בואי אליי הביתה!"], de: ["Komm zu mir nach Hause!", "בוא אליי הביתה!", "בואי אליי הביתה!"] },
  mayI: { he: ["אֶפְשָׁר לְהִכָּנֵס?", "May I come in?"], es: ["¿Puedo pasar?", "May I come in?"], en: ["May I come in?", "אפשר להיכנס?"], de: ["Darf ich reinkommen?", "אפשר להיכנס?"] },
};
function mkvSay(key, fem, toFem) {
  const L = mkLang(), r = MKV_SAY[key][L] || MKV_SAY[key].en, f = toFem && r[2];
  const learnsHe = L === "he";
  return { t: learnsHe && f ? r[2] : r[0], n: mkGlossLang() ? (!learnsHe && f ? r[2] : r[1]) : "" };
}

// ---------- The buttons ----------

// 🎮 Who shall I invite?
function mkvOpenInvite() {
  const panel = mkPanel("🎮", "Invite a player", "מַזְמִינִים שַׂחְקָן"), body = panel.querySelector(".mk-panel-body");
  const list = mkOthersCountry();
  const p = mkNode("p", "mk-panel-sub");
  if (!list.length) {
    setBilingual(p, "Nobody else is here now. Invite friends when they play.", "אַף אֶחָד לֹא כָּאן עַכְשָׁו. מַזְמִינִים חֲבֵרִים כְּשֶׁהֵם מְשַׂחֲקִים.");
    body.append(p); return;
  }
  setBilingual(p, "Who should come to your home?", "מִי יָבוֹא אֲלֵיכֶם הַבַּיְתָה?"); body.append(p);
  const row = mkNode("div", "mk-guide-where");
  for (const o of list) {
    const b = mkNode("button", "mk-chipbtn on", `🎮 ${o.name}`); b.type = "button";
    if (mkv.guests.has(o.id)) { b.disabled = true; b.textContent = `🏠 ${o.name} ✓`; }
    b.addEventListener("click", () => { mkClosePanel(); mkvInvite(o.id); });
    row.append(b);
  }
  body.append(row);
}
const mkHouseBarBeforeVisit = mkHouseBar;
mkHouseBar = function (show) {
  mkHouseBarBeforeVisit(show);
  if (!show || !mkh.bar || mkh.bar.querySelector(".mk-invite-btn")) return;
  const b = mkNode("button", "mk-house-btn mk-invite-btn"); b.type = "button"; setBilingual(b, "🎮 Invite", "🎮 לְהַזְמִין");
  b.addEventListener("click", () => { if (!mk.busy && !mk.scene) mkvOpenInvite(); });
  mkh.bar.prepend(b);
};
// The guest's buttons: say something nice, go out.
function mkvBar(show) {
  if (!show) { if (mkv.bar) mkv.bar.hidden = true; return; }
  if (!mkv.bar) { mkv.bar = mkNode("div", "mk-house-bar"); mkEl.append(mkv.bar); }
  const key = [mk.visit.host, mk.visit.pets.length > 0, mkLang(), mkGlossLang()].join("|");
  if (mkv.bar.dataset.key !== key) {
    mkv.bar.dataset.key = key; mkv.bar.replaceChildren();
    const phrase = (en) => MK_CHAT.findIndex((p) => p.en === en);
    const toFem = Boolean(mk.visit.look && mk.visit.look.g === "f"), fem = typeof myGender !== "undefined" && myGender === "f";
    for (const [icon, i] of [["🏠", phrase("What a beautiful house!")], ["🐾", mk.visit.pets.length ? phrase("Your pet is so cute!") : -1]]) {
      if (i < 0) continue;
      const b = mkNode("button", "mk-house-btn"), line = mkChatLine(i, fem, toFem); b.type = "button";
      mkTwo(b, { t: `${icon} ${line.t}`, n: line.n }); b.addEventListener("click", () => { if (!mk.busy) mkSayPhrase(i); }); mkv.bar.append(b);
    }
    // (the way out: 🚪 Exit in the row, market-exit.js)
  }
  mkv.bar.hidden = false;
}
// On a player's card: 🏠 invite them, 🚪 knock at their home.
const mkOpenPlayerBeforeVisit = mkOpenPlayer;
mkOpenPlayer = function (id) {
  mkOpenPlayerBeforeVisit(id);
  const o = mkNet.others.get(id), row = document.querySelector("#mk-panel .mk-guide-where");
  if (!o || !row || o.c !== mk.country) return;
  const add = (en, he, go) => { const b = mkNode("button", "mk-chipbtn"); b.type = "button"; setBilingual(b, en, he); b.addEventListener("click", () => { mkClosePanel(); go(); }); row.append(b); };
  if (mkvMyHouse() && !mkv.guests.has(id)) add("🏠 Invite to my home", "🏠 לְהַזְמִין אֵלַי הַבַּיְתָה", () => mkvInvite(id));
  const est = mkvHouseOf(id);
  if (est && !(mk.visit && mk.visit.host === id)) add("🚪 Visit their home", "🚪 לְבַקֵּר בַּבַּיִת שֶׁל הַשַּׂחְקָן", () => mkvKnock(id, est));
};
// On a house someone rents: knock, if they're playing now.
const mkOpenEstateBeforeVisit = mkOpenEstate;
mkOpenEstate = function (id) {
  const e = mkEstate(id), who = e && e.kind === "house" && mkEstateOwner(id) ? mkvOwnerHere(id) : null;
  mkOpenEstateBeforeVisit(id);
  if (!who) return;
  const body = document.querySelector("#mk-panel .mk-panel-body");
  if (!body) return;
  const b = mkNode("button", "mk-btn mk-maker-done"); b.type = "button"; setBilingual(b, "🚪 Knock on the door", "🚪 לִדְפֹּק בַּדֶּלֶת");
  b.addEventListener("click", () => { mkClosePanel(); mkvKnock(who, id); });
  body.prepend(b);
};

// ---------- Every frame ----------

function mkvTick(dt) {
  if (!mk.zone) return;
  // I'm the guest
  if (mk.visit) {
    const v = mk.visit;
    if (!mkNet.others.has(v.host)) { const again = mkOthersCountry().find((q) => mkvLogin(q.id) === mkvLogin(v.host)); if (again) { v.host = again.id; v.sid = null; } }
    if (v.sid !== mkNet.sid && mkNet.status === "on" && mkNet.others.has(v.host)) { if (v.sid !== undefined) mkSend({ t: "home-yes", to: v.host, est: v.est }); v.sid = mkNet.sid; }
    const o = mkNet.others.get(v.host);
    if (!mkVisiting()) mkvEnd(); // (I left some other way)
    else {
      // (a short break in the connection is not "gone": wait a little)
      v.lostT = o && o.c === mk.country ? 0 : (v.lostT || 0) + dt;
      if ((v.over || v.lostT > 12) && !mk.busy && !mk.scene) {
        mkIndoorLeave();
        mkHint(`👋 ${v.name} closed the house. See you next time!`, `👋 הַבַּיִת שֶׁל ${v.name} נִסְגַּר. לְהִתְרָאוֹת בַּפַּעַם הַבָּאָה!`);
      }
    }
  }
  mkvBar(mkVisiting() && !mk.scene);
  // I'm the host: my guests see what I change; the ones who left are forgotten
  mkv.updT += dt;
  if (mkv.updT >= MKV.updEvery) {
    mkv.updT = 0;
    if (mkv.guests.size) {
      const est = mkvMyHouse();
      if (!est) { for (const id of mkv.guests.keys()) mkSend({ t: "home-bye", to: id }); mkv.guests.clear(); mkv.invited.clear(); }
      else {
        for (const [id, at] of [...mkv.guests]) { const o = mkNet.others.get(id); if (!o || (o.z !== "in-house-" + est && Date.now() - at > MKV.coming * 1000)) mkv.guests.delete(id); }
        const now = mkvMyHome(), key = est + JSON.stringify(now);
        if (key !== mkv.sent) { mkv.sent = key; for (const id of mkv.guests.keys()) mkSend({ t: "home-upd", to: id, est, ...now }); }
      }
    }
  }
  if (mkv.queue.length && !mkvBusy() && !(mk.me.path && mk.me.path.length && mk.crossedAt !== undefined && mk.time - mk.crossedAt < 1)) mkvShow(mkv.queue.shift());
}
{
  const mkTickBeforeVisit = mkTick;
  mkTick = function (dt) { mkTickBeforeVisit(dt); try { mkvTick(dt); } catch (error) { reportProblem(error, "market visit"); } };
}

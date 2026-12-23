// market-me.js — MARKET TRADERS 4, step 2: WHO I AM. A name (with a swear filter), a character maker, and a profile
// that lives on this device with no sign-up (v 2026-12-23f). Written by Claude.
// Daniel 2026-12-23: "there should be a name when you make an account or play, you can filter out swear words and
// things that are like swear words. It is possible for someone to have an account sort of on their device without
// making an account right? … The main character should be able to be customized but that just controls hair color,
// skin color, and face shape and girl/boy."
//
// • The profile = progress.mk.me = { id, name, g, skin, hairColor, face } (one for every country: it's the same person).
//   It is saved with the rest of the progress: on this phone (no login needed), and in the account if one is logged in
//   (progress.js mergeMarket keeps it). id = a random id made once: the player's id in the shared world (step 7).
// • The first time Market Traders opens (old players too), the character maker opens before anything else
//   (mkMeFirst, called from mkStart). Later: the 👤 button (my face) → "Me" (mkOpenMe) → ✏️ change.
// • The name: 2–14 letters, no swear words in English, Hebrew, Spanish or German, also when written with look-alike
//   letters (sh1t, $hit, fuuuck, f.u.c.k, Cyrillic а / о…), no e-mails, web addresses or phone numbers (mkNameProblem).
// • How I look on the map and in pictures = mkMyLook(): the maker's choices, plus my haircut, clothes and how dirty they
//   are (market-needs.js adds those: mkWearLook).
// • Other files add parts to the "Me" panel: MK_ME_PARTS.push((body) => …) (needs, my shop and house, my worker).

const MK_ME = {
  skins: ["s1", "s2", "s3", "s4", "s5", "s6"],
  hairColors: ["black", "brown", "auburn", "red", "blond"],
  faces: [["oval", "Oval", "סְגַלְגַּל"], ["round", "Round", "עָגֹל"], ["long", "Long", "אָרֹךְ"], ["square", "Square", "מְרֻבָּע"]],
  nameMin: 2, nameMax: 14,
};
const MK_ME_PARTS = []; // (other files: (body) => adds a section to the "Me" panel)

// ---------- The profile ----------

function mkMe() {
  if (!progress.mk || typeof progress.mk !== "object") mkSave();
  let m = progress.mk.me;
  if (!m || typeof m !== "object") m = progress.mk.me = {};
  if (!m.id) m.id = mkNewId();
  if (m.g !== "f" && m.g !== "m") m.g = typeof myGender !== "undefined" && myGender === "f" ? "f" : "m";
  if (!MK_ME.skins.includes(m.skin)) m.skin = "s2";
  if (!MK_ME.hairColors.includes(m.hairColor)) m.hairColor = "brown";
  if (!MK_ME.faces.some((f) => f[0] === m.face)) m.face = "oval";
  return m;
}
function mkNewId() {
  try { if (crypto && crypto.randomUUID) return crypto.randomUUID(); } catch {}
  return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}
function mkMyName() { return mkMe().name || ""; }

// How I look (on the map, in my pictures): the maker's choices + my haircut, clothes and dirt (market-needs.js).
let mkMyLookCache = { key: "", look: null };
function mkMyLook() {
  const m = mkMe();
  const look = { g: m.g, age: "teen", skin: m.skin, hairColor: m.hairColor, face: m.face, hair: m.g === "f" ? "ponytail" : "short", shirt: "#f2b134", pants: "#2b4a6f", top: "tee", skirt: null, graphic: "none" };
  if (typeof mkWearLook === "function") { try { mkWearLook(look); } catch (error) { reportProblem(error, "market wear"); } }
  const key = JSON.stringify(look);
  if (key !== mkMyLookCache.key) mkMyLookCache = { key, look }; // (the same object while nothing changes: the drawing keeps its colors)
  return mkMyLookCache.look;
}

// ---------- The name filter ----------
// Every name is "squashed" before it's checked: small letters, no accents or nikud, look-alike letters and numbers made
// into the letter they look like (0→o, 1→i, $→s, Cyrillic а→a…), Hebrew end letters made plain (ך→כ), c/q/ck → k,
// ph → f, ß → ss, nothing but letters, and a letter written many times in a row only once (fuuuuck → fuk).
// ANY = found anywhere in the name; WORD = only a whole word (short ones that hide inside real names: "ass" in Thomas).
const MK_BAD_ANY = [
  // English
  "fuck", "fuk", "fck", "phuck", "shit", "sht", "bitch", "biatch", "cunt", "pussy", "asshole", "arsehole", "nigger", "nigga", "faggot", "whore", "slut",
  "bastard", "penis", "vagina", "dildo", "porn", "wanker", "twat", "retard", "boob", "jackass", "dumbass", "motherf", "blowjob", "handjob", "horny",
  "nazi", "hitler", "kukluks", "isis", "terror", "suicide", "idiot", "stupid", "rapist", "molest", "pedo", "anal", "cocks", "dicks", "titties",
  // Hebrew
  "זונה", "שרמוט", "כוסית", "כוסאמ", "כוסעמ", "זיין", "זיון", "זדיינ", "מזדינ", "מניאק", "בנזונה", "קוקסינל", "נאצי", "היטלר", "שמוק", "אידיוט", "דביל",
  "מפגר", "מטומטמ", "חרע", "תחתול", "פוסי", "שיט", "פאק",
  // Spanish
  "puta", "puto", "mierda", "pendej", "cabron", "verga", "joder", "maricon", "chinga", "pinche", "zorra", "gilipoll", "culero", "mamon", "estupid", "imbecil",
  // German
  "scheis", "scheiss", "fotze", "ficke", "fick", "arsch", "hure", "schlampe", "wichs", "hurensohn", "nutte", "missgeburt", "behindert", "spast", "kacke", "depp",
];
const MK_BAD_WORD = [
  "ass", "arse", "dick", "dik", "cock", "kok", "cum", "tit", "tits", "fag", "sex", "sexy", "rape", "kill", "die", "prick", "piss", "crap", "damn", "hoe", "slag", "nob", "poo", "butt",
  "כוס", "זין", "חרא", "תחת", "הומו", "לסבית", "מת", "רצח", "קקי", "פיפי",
  "culo", "polla", "coño", "cono", "teta", "tetas", "mata",
  "fik", "arsch", "schwanz", "titten", "pimmel", "tod",
];
const MK_BAD_OK = ["shitrit", "hitchcock", "dickens", "cockburn", "scunthorpe", "assaf", "asaf"]; // (real names that only look bad)
const MK_LOOKALIKE = {
  "0": "o", "1": "i", "!": "i", "|": "i", "¡": "i", "3": "e", "€": "e", "4": "a", "@": "a", "5": "s", "$": "s", "7": "t", "+": "t", "8": "b", "9": "g", "6": "g",
  "а": "a", "е": "e", "ё": "e", "о": "o", "р": "p", "с": "c", "х": "x", "у": "y", "і": "i", "ї": "i", "к": "k", "и": "n", "п": "n", "я": "r", "м": "m", "т": "t", "в": "b", "н": "h", "з": "3",
  "α": "a", "ε": "e", "ο": "o", "ρ": "p", "ι": "i", "κ": "k", "ν": "v", "τ": "t", "υ": "u", "χ": "x",
  "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ", "ß": "ss", "æ": "ae", "œ": "oe", "ø": "o", "ł": "l",
};
function mkSquash(text, keepSpaces) {
  let s = String(text || "").normalize("NFKD").replace(/[\u0300-\u036f\u0591-\u05C7]/g, "").toLowerCase();
  s = Array.from(s).map((ch) => MK_LOOKALIKE[ch] !== undefined ? MK_LOOKALIKE[ch] : ch).join("");
  s = s.replace(keepSpaces ? /[^\p{L}\s]+/gu : /[^\p{L}]+/gu, keepSpaces ? "" : "");
  s = s.replace(/ph/g, "f").replace(/ck/g, "k").replace(/[cq]/g, "k").replace(/(\p{L})\1+/gu, "$1");
  return s;
}
const MK_BAD_ANY_SQ = MK_BAD_ANY.map((w) => mkSquash(w));
const MK_BAD_WORD_SQ = new Set(MK_BAD_WORD.map((w) => mkSquash(w)));
const MK_BAD_OK_SQ = MK_BAD_OK.map((w) => mkSquash(w));

// What's wrong with this name? null = it's fine, else [English, Hebrew].
function mkNameProblem(raw) {
  const name = String(raw || "").replace(/\s+/g, " ").trim();
  const letters = (name.match(/\p{L}/gu) || []).length;
  if (letters < MK_ME.nameMin) return ["A name needs at least 2 letters.", "שֵׁם צָרִיךְ לְפָחוֹת 2 אוֹתִיּוֹת."];
  if (Array.from(name).length > MK_ME.nameMax) return [`At most ${MK_ME.nameMax} letters.`, `לְכָל הַיּוֹתֵר ${MK_ME.nameMax} אוֹתִיּוֹת.`];
  if (/[^\p{L}\p{M}\d '\-._]/u.test(name)) return ["Only letters and numbers, please.", "רַק אוֹתִיּוֹת וּמִסְפָּרִים, בְּבַקָּשָׁה."];
  if (/\d{3,}/.test(name.replace(/[\s\-._]/g, "")) || /www|http|\.com|\.co\b|\.net|\.org/i.test(name)) return ["No phone numbers or web addresses in a name: just a nickname.", "בְּלִי מִסְפְּרֵי טֶלֶפוֹן אוֹ כְּתוֹבוֹת: רַק כִּנּוּי."];
  // (split camelCase too: "BigDick" → "Big Dick")
  const words = name.replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2").split(/[\s\-._']+/).map((w) => mkSquash(w)).filter(Boolean);
  let whole = mkSquash(name);
  for (const ok of MK_BAD_OK_SQ) whole = whole.split(ok).join("~");
  const bad = MK_BAD_ANY_SQ.some((w) => w && whole.includes(w)) || words.some((w) => MK_BAD_WORD_SQ.has(w) && !MK_BAD_OK_SQ.includes(w)) || MK_BAD_WORD_SQ.has(whole);
  if (bad) return ["Let's pick a nicer name: that one isn't allowed.", "בּוֹאוּ נִבְחַר שֵׁם יָפֶה יוֹתֵר: הַשֵּׁם הַזֶּה אָסוּר."];
  return null;
}
function mkCleanName(raw) { return String(raw || "").replace(/\s+/g, " ").trim(); }

// ---------- The character maker ----------

// The first time: before anything else (old players too). True = the maker is open (mkStart waits with the welcome).
function mkMeFirst() {
  const m = mkMe();
  if (m.name) return false;
  mkOpenMaker(true);
  return true;
}

function mkOpenMaker(first) {
  const m = mkMe();
  const draft = { name: m.name || "", g: m.g, skin: m.skin, hairColor: m.hairColor, face: m.face };
  const panel = mkPanel("🧑", first ? "Who are you?" : "Change how I look", first ? "מִי אַתֶּם?" : "לְשַׁנּוֹת אֶת הַמַּרְאֶה");
  panel.classList.toggle("mk-first", Boolean(first)); // (the first time there's no ✕: a name is needed)
  const body = panel.querySelector(".mk-panel-body");
  const box = mkNode("div", "mk-maker");
  // the pictures: my face, and me standing
  const pics = mkNode("div", "mk-maker-pics");
  const face = mkNode("canvas", "mk-maker-face"), walker = mkNode("canvas", "mk-maker-walker");
  pics.append(face, walker);
  const draw = () => {
    const base = mkMyLook();
    const look = { ...base, g: draft.g, skin: draft.skin, hairColor: draft.hairColor, face: draft.face };
    if (draft.g !== m.g) { look.hair = draft.g === "f" ? (base.messy ? "long" : "ponytail") : "short"; look.skirt = null; }
    mkDrawMePics(face, walker, look);
  };
  box.append(pics);
  // the name
  const nameRow = mkNode("label", "mk-maker-name");
  const nameTitle = mkNode("span", "mk-maker-label"); setBilingual(nameTitle, "My name in the game (a nickname)", "הַשֵּׁם שֶׁלִּי בַּמִּשְׂחָק (כִּנּוּי)");
  const input = mkNode("input", "mk-maker-input");
  input.type = "text"; input.maxLength = MK_ME.nameMax + 4; input.value = draft.name; input.dir = "auto";
  input.autocomplete = "off"; input.spellcheck = false; input.setAttribute("enterkeyhint", "done");
  const msg = mkNode("small", "mk-maker-msg");
  setBilingual(msg, "Everyone in the market will see it. Not your full name!", "כֻּלָּם בַּשּׁוּק יִרְאוּ אוֹתוֹ. לֹא הַשֵּׁם הַמָּלֵא שֶׁלָּכֶם!");
  input.addEventListener("input", () => {
    draft.name = input.value;
    if (msg.classList.contains("mk-bad")) { msg.classList.remove("mk-bad"); setBilingual(msg, "Everyone in the market will see it. Not your full name!", "כֻּלָּם בַּשּׁוּק יִרְאוּ אוֹתוֹ. לֹא הַשֵּׁם הַמָּלֵא שֶׁלָּכֶם!"); }
  });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") input.blur(); });
  nameRow.append(nameTitle, input, msg);
  box.append(nameRow);
  // girl / boy, skin, hair color, face shape
  const row = (en, he, cls) => { const r = mkNode("div", "mk-maker-row " + (cls || "")); const l = mkNode("span", "mk-maker-label"); setBilingual(l, en, he); r.append(l); const opts = mkNode("div", "mk-maker-opts"); r.append(opts); box.append(r); return opts; };
  const choose = (opts, key, value, el) => {
    el.addEventListener("click", () => { draft[key] = value; for (const b of opts.children) b.classList.toggle("on", b === el); draw(); playSound("click", 0.5); });
    el.classList.toggle("on", draft[key] === value);
    opts.append(el);
  };
  const gOpts = row("I'm a…", "אֲנִי…");
  for (const [g, en, he, icon] of [["f", "Girl", "בַּת", "👧"], ["m", "Boy", "בֵּן", "👦"]]) { const b = mkNode("button", "mk-maker-chip"); b.type = "button"; setBilingual(b, en, `${icon} ${he}`); choose(gOpts, "g", g, b); }
  const sOpts = row("Skin", "צֶבַע עוֹר", "mk-swatches");
  for (const s of MK_ME.skins) { const b = mkNode("button", "mk-swatch"); b.type = "button"; b.style.background = MK_SKIN[s]; b.setAttribute("aria-label", s); choose(sOpts, "skin", s, b); }
  const hOpts = row("Hair color", "צֶבַע שֵׂעָר", "mk-swatches");
  for (const h of MK_ME.hairColors) { const b = mkNode("button", "mk-swatch"); b.type = "button"; b.style.background = MK_HAIR[h]; b.setAttribute("aria-label", h); choose(hOpts, "hairColor", h, b); }
  const fOpts = row("Face shape", "צוּרַת הַפָּנִים");
  for (const [f, en, he] of MK_ME.faces) { const b = mkNode("button", "mk-maker-chip"); b.type = "button"; setBilingual(b, en, he); choose(fOpts, "face", f, b); }
  // done
  const done = mkNode("button", "mk-btn mk-maker-done"); done.type = "button";
  setBilingual(done, first ? "✅ That's me! Let's go" : "✅ Save", first ? "✅ זֶה אֲנִי! יוֹצְאִים לַדֶּרֶךְ" : "✅ שׁוֹמְרִים");
  done.addEventListener("click", () => {
    const name = mkCleanName(input.value);
    const problem = mkNameProblem(name);
    if (problem) { setBilingual(msg, problem[0], problem[1]); msg.classList.add("mk-bad"); playSound("wrong", 0.6); input.focus(); return; }
    const before = JSON.stringify(mkMe());
    Object.assign(m, { name, g: draft.g, skin: draft.skin, hairColor: draft.hairColor, face: draft.face });
    m.at = Date.now();
    if (JSON.stringify(m) !== before) { mkStore(); if (typeof mkOnlineMeChanged === "function") mkOnlineMeChanged(); }
    panel.classList.remove("mk-first");
    mkClosePanel();
    mkShowMeButton();
    playSound("ready");
    if (first) {
      mkHint(`Hi, ${name}! 👋`, `שָׁלוֹם, ${name}! 👋`);
      const s = mkSave();
      if (!s.welcomed) mkLater(0.5, mkWelcome);
      else if (typeof mkNewStartNews === "function") mkLater(0.5, mkNewStartNews); // (old players: what changed: market-needs.js)
    }
  });
  box.append(done);
  body.append(box);
  draw();
  if (first) setTimeout(() => { try { input.focus(); } catch {} }, 300);
}

// My face (head and shoulders) and me standing, in two canvases.
function mkDrawMePics(face, walker, look, mood = "happy") {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (face) {
    const W = face.clientWidth || 150, H = face.clientHeight || 150;
    face.width = Math.round(W * dpr); face.height = Math.round(H * dpr);
    const ctx = face.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const s = Math.min(W, H) * 0.27;
    try { mkDrawPortrait(ctx, W / 2, H * 0.42, s, look, mood); } catch (error) { reportProblem(error, "market me face"); }
  }
  if (walker) {
    const W = walker.clientWidth || 70, H = walker.clientHeight || 150;
    walker.width = Math.round(W * dpr); walker.height = Math.round(H * dpr);
    const ctx = walker.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    try { mkDrawWalker(ctx, W / 2, H * 0.94, H * 0.86, look, "down", null); } catch (error) { reportProblem(error, "market me walker"); }
  }
}

// ---------- 👤 Me: my face on a button; the panel ----------

function mkShowMeButton() {
  const btn = document.getElementById("mk-me");
  if (!btn) return;
  let c = btn.querySelector("canvas");
  if (!c) { btn.textContent = ""; c = mkNode("canvas", "mk-me-face"); btn.append(c); }
  mkDrawMePics(c, null, mkMyLook(), "calm");
}

function mkOpenMe() {
  const m = mkMe();
  const panel = mkPanel("👤", m.name || "Me", m.name || "אֲנִי");
  const body = panel.querySelector(".mk-panel-body");
  const top = mkNode("div", "mk-me-top");
  const pics = mkNode("div", "mk-maker-pics");
  const face = mkNode("canvas", "mk-maker-face"), walker = mkNode("canvas", "mk-maker-walker");
  pics.append(face, walker);
  top.append(pics);
  const side = mkNode("div", "mk-me-side");
  const change = mkNode("button", "mk-btn"); change.type = "button";
  setBilingual(change, "✏️ Name and look", "✏️ שֵׁם וּמַרְאֶה");
  change.addEventListener("click", () => mkOpenMaker(false));
  side.append(change);
  // where it's saved (no sign-up needed)
  const saved = mkNode("p", "mk-panel-tip");
  const inAccount = typeof account !== "undefined" && account.user && !account.user.is_anonymous;
  if (inAccount) setBilingual(saved, "☁️ Saved in your account (on every phone you log in on).", "☁️ נִשְׁמָר בַּחֶשְׁבּוֹן (בְּכָל טֵלֵפוֹן שֶׁמִּתְחַבְּרִים בּוֹ).");
  else setBilingual(saved, "📱 Saved on this phone: no sign-up needed. (Log in on the home screen to keep it on other phones too.)", "📱 נִשְׁמָר בַּטֵּלֵפוֹן הַזֶּה: בְּלִי הַרְשָׁמָה. (מִתְחַבְּרִים בַּמָּסָךְ הָרָאשִׁי כְּדֵי לִשְׁמֹר גַּם בְּטֵלֵפוֹנִים אֲחֵרִים.)");
  side.append(saved);
  top.append(side);
  body.append(top);
  for (const part of MK_ME_PARTS) { try { part(body); } catch (error) { reportProblem(error, "market me part"); } }
  mkDrawMePics(face, walker, mkMyLook(), "happy");
}

// My name over my head on the map (and, in the shared world, other players' names: market-online.js).
function mkDrawNameTag(ctx, x, y, name, mine) {
  if (!name) return;
  const t = MK.tile;
  ctx.save();
  ctx.font = `700 ${Math.round(t * 0.24)}px Rubik, sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = "ltr";
  const w = ctx.measureText(name).width + 12, h = t * 0.32;
  ctx.fillStyle = mine ? "rgba(255,214,10,0.92)" : "rgba(255,255,255,0.88)";
  mkRoundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = mine ? "rgba(140,90,0,0.6)" : "rgba(60,60,80,0.35)"; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = mine ? "#4a3000" : "#2a2a3a";
  ctx.fillText(name, x, y + 0.5);
  ctx.restore();
}
function mkDrawMyName(ctx) {
  const m = mkMe();
  if (!m.name) return;
  mkDrawNameTag(ctx, mk.me.x, mk.me.y - MK.tile * 1.28, m.name, true);
}

document.getElementById("mk-me").addEventListener("click", () => { if (!mk.busy && !mk.scene) mkOpenMe(); });

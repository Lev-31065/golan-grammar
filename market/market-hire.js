// market-hire.js — MARKET TRADERS 4, step 5: HIRING SOMEONE TO RUN MY STALL (v 2026-12-23h). Written by Claude.
// Daniel 2026-12-23: "Players can post hiring notices and hire people to run their shop while they are gone."
//
// • Once I own a stall: 📌 post a hiring notice on the 📋 board (a small fee). A few minutes later 3 people have answered
//   (the board and a hint say so). Each says one line in the learned language and keeps a share of what they sell:
//   🌱 new (sells cheap, keeps 12%), 🙂 steady (keeps 20%), ⭐ star seller (sells high, keeps 30%).
// • My worker stands behind my stall whenever I'm not selling there myself, also while the game is closed (up to
//   MK_HIRE.awayHours). Every MK_HIRE.saleMinutes they sell one thing from my tables; the money (minus their share) waits
//   in the till: tap my stall (or my worker) to collect it. A nicer stall (appeal) sells for more.
// • 👤 Me shows my worker and lets them go. Selling my stall lets them go too (market-own.js calls mkWorkerLetGo).
// • Saved: s.worker = { name, g, look, kind, cut, at (last sale time), till, sold, earned, since }, s.hire = { at, apps }.
// • In the shared world (step 7) other players could answer a notice: an applicant is just { name, g, look, kind, cut }.

const MK_HIRE = {
  fee: 20,            // posting a notice (in shekels: mkLocal)
  answerMinutes: 2,   // until people have answered
  saleMinutes: 3,     // one sale every … while I'm away
  awayHours: 8,       // at most this much selling while the game is closed
};
const MK_HIRE_KINDS = {
  fresh: { icon: "🌱", skill: 0.15, cut: 0.12, en: "New at this: sells a bit cheap", he: "חָדָשׁ בָּעִנְיָן: מוֹכֵר קְצָת בְּזוֹל", heF: "חֲדָשָׁה בָּעִנְיָן: מוֹכֶרֶת קְצָת בְּזוֹל" },
  steady: { icon: "🙂", skill: 0.5, cut: 0.2, en: "Steady: sells at a fair price", he: "יַצִּיב: מוֹכֵר בִּמְחִיר הוֹגֵן", heF: "יַצִּיבָה: מוֹכֶרֶת בִּמְחִיר הוֹגֵן" },
  star: { icon: "⭐", skill: 0.95, cut: 0.3, en: "Star seller: gets top prices", he: "מוֹכֵר מְעֻלֶּה: מַשִּׂיג מְחִירִים גְּבוֹהִים", heF: "מוֹכֶרֶת מְעֻלָּה: מַשִּׂיגָה מְחִירִים גְּבוֹהִים" },
};
// What they say when they apply: [learned (boy), gloss, learned (girl)].
const MK_HIRE_SAY = {
  fresh: {
    he: ["זוֹ הָעֲבוֹדָה הָרִאשׁוֹנָה שֶׁלִּי, אֲבָל אֲנִי לוֹמֵד מַהֵר!", "It's my first job, but I learn fast!", "זוֹ הָעֲבוֹדָה הָרִאשׁוֹנָה שֶׁלִּי, אֲבָל אֲנִי לוֹמֶדֶת מַהֵר!"],
    es: ["Es mi primer trabajo, ¡pero aprendo rápido!", "It's my first job, but I learn fast!"],
    en: ["It's my first job, but I learn fast!", "זוֹ הָעֲבוֹדָה הָרִאשׁוֹנָה שֶׁלִּי, אֲבָל אֲנִי לוֹמֵד מַהֵר!"],
    de: ["Das ist mein erster Job, aber ich lerne schnell!", "זוֹ הָעֲבוֹדָה הָרִאשׁוֹנָה שֶׁלִּי, אֲבָל אֲנִי לוֹמֵד מַהֵר!"],
  },
  steady: {
    he: ["אֲנִי עוֹבֵד בַּשּׁוּק כְּבָר עֶשֶׂר שָׁנִים.", "I've worked at the market for ten years.", "אֲנִי עוֹבֶדֶת בַּשּׁוּק כְּבָר עֶשֶׂר שָׁנִים."],
    es: ["Llevo diez años trabajando en el mercado.", "I've worked at the market for ten years."],
    en: ["I've worked at the market for ten years.", "אֲנִי עוֹבֵד בַּשּׁוּק כְּבָר עֶשֶׂר שָׁנִים."],
    de: ["Ich arbeite seit zehn Jahren auf dem Markt.", "אֲנִי עוֹבֵד בַּשּׁוּק כְּבָר עֶשֶׂר שָׁנִים."],
  },
  star: {
    he: ["אֲנִי יָכוֹל לִמְכֹּר כָּל דָּבָר לְכָל אֶחָד!", "I can sell anything to anyone!", "אֲנִי יְכוֹלָה לִמְכֹּר כָּל דָּבָר לְכָל אֶחָד!"],
    es: ["¡Puedo venderle cualquier cosa a cualquiera!", "I can sell anything to anyone!"],
    en: ["I can sell anything to anyone!", "אֲנִי יָכוֹל לִמְכֹּר כָּל דָּבָר לְכָל אֶחָד!"],
    de: ["Ich kann jedem alles verkaufen!", "אֲנִי יָכוֹל לִמְכֹּר כָּל דָּבָר לְכָל אֶחָד!"],
  },
};
// Names: [learned, other] per country (girls, boys).
const MK_HIRE_NAMES = {
  il: { f: [["נוֹעָה", "Noa"], ["מַיָּה", "Maya"], ["תָּמָר", "Tamar"], ["שִׁירָה", "Shira"], ["יָעֵל", "Yael"], ["רוֹנִי", "Roni"]], m: [["אִיתַי", "Itai"], ["יוֹנָתָן", "Yonatan"], ["עוֹמֶר", "Omer"], ["אָבִי", "Avi"], ["דָּוִד", "David"], ["אָרִיאֵל", "Ariel"]] },
  mx: { f: [["Lupita", "לוּפִּיטָה"], ["Sofía", "סוֹפִיָּה"], ["Valeria", "וָלֶרְיָה"], ["Ximena", "חִימֶנָה"]], m: [["Diego", "דְּיֶגוֹ"], ["Mateo", "מָתֶאוֹ"], ["Santiago", "סַנְטְיָאגוֹ"], ["Emiliano", "אֶמִילְיָאנוֹ"]] },
  us: { f: [["Emma", "אֶמָּה"], ["Olivia", "אוֹלִיבְיָה"], ["Ava", "אֵיבָה"], ["Harper", "הַארְפֶּר"]], m: [["Liam", "לִיאַם"], ["Noah", "נוֹאָה"], ["Ethan", "אִיתָן"], ["Mason", "מֵייסוֹן"]] },
  de: { f: [["Lena", "לֵנָה"], ["Mia", "מִיָּה"], ["Hanna", "חַנָּה"], ["Emma", "אֶמָּה"]], m: [["Paul", "פָּאוּל"], ["Felix", "פֶלִיקְס"], ["Jonas", "יוֹנָס"], ["Lukas", "לוּקָס"]] },
};

function mkWorker() { const s = mkSave(); return s.worker && s.worker.name ? s.worker : null; }
function mkHasShop() { const s = mkSave(); return Boolean(s.own && s.own.shop); }
function mkWorkerName(w) { return { t: w.name[0], n: w.name[1] }; }
function mkHireLine(kind, g) {
  const L = MK_HIRE_SAY[kind][mkLang()] || MK_HIRE_SAY[kind].en;
  return { t: g === "f" && L[2] ? L[2] : L[0], n: L[1] };
}

// ---------- 📌 The notice and the people who answer ----------

function mkPostNotice() {
  const s = mkSave(), fee = mkLocal(MK_HIRE.fee);
  if (s.money < fee) { mkHint(`A notice costs ${mkDigits(fee)}.`, `מוֹדָעָה עוֹלָה ${mkDigits(fee)}.`); playSound("wrong", 0.5); return; }
  mkMoney(-fee);
  const names = MK_HIRE_NAMES[mk.country] || MK_HIRE_NAMES.us;
  const used = new Set();
  const apps = ["fresh", "steady", "star"].map((kind) => {
    const g = Math.random() < 0.5 ? "f" : "m";
    let name;
    for (let i = 0; i < 20; i++) { name = names[g][Math.floor(Math.random() * names[g].length)]; if (!used.has(name[0])) break; }
    used.add(name[0]);
    const look = mkRandomLook();
    look.g = g; look.age = kind === "fresh" ? "teen" : kind === "star" ? "adult" : Math.random() < 0.5 ? "adult" : "old";
    if (look.hairColor === "gray" && look.age !== "old") look.hairColor = "brown";
    if (g === "f" && !["long", "bun", "ponytail", "curly", "wavy"].includes(look.hair)) look.hair = "ponytail";
    if (g === "m" && !["short", "buzz", "curly", "bald"].includes(look.hair)) look.hair = "short";
    if (look.age === "teen" && look.hair === "bald") look.hair = "short";
    return { name, g, look, kind, cut: MK_HIRE_KINDS[kind].cut };
  });
  s.hire = { at: Date.now(), apps };
  mkStore();
  playSound("item");
  mkHint(`📌 Notice posted! Come back in ${MK_HIRE.answerMinutes} minutes to see who answered.`, `📌 הַמּוֹדָעָה נִתְלְתָה! חוֹזְרִים בְּעוֹד ${MK_HIRE.answerMinutes} דַּקּוֹת לִרְאוֹת מִי עָנָה.`);
}
function mkHireReady() { const s = mkSave(); return Boolean(s.hire && s.hire.apps && Date.now() - s.hire.at >= MK_HIRE.answerMinutes * 60000); }

// The board gets a "Hiring" part (and the people who answered).
if (typeof mkOpenBoard === "function") {
  const mkOpenBoardBefore = mkOpenBoard;
  mkOpenBoard = function () {
    mkOpenBoardBefore();
    try { mkBoardHiring(document.querySelector("#mk-panel .mk-panel-body")); } catch (error) { reportProblem(error, "market hire board"); }
  };
}
function mkBoardHiring(body) {
  if (!body) return;
  const s = mkSave();
  const h = mkNode("h3", "mk-album-head"); setBilingual(h, "📌 Hiring", "📌 דְּרוּשִׁים"); body.append(h);
  const w = mkWorker();
  const tip = (en, he) => { const p = mkNode("p", "mk-panel-tip"); setBilingual(p, en, he); body.append(p); return p; };
  if (!mkHasShop()) { tip("When you have a stall, you can hire someone here to sell for you while you're away.", "כְּשֶׁיֵּשׁ לָכֶם דּוּכָן, אֶפְשָׁר לִשְׂכֹּר כָּאן מִישֶׁהוּ שֶׁיִּמְכֹּר בִּשְׁבִילְכֶם כְּשֶׁאַתֶּם לֹא שָׁם."); return; }
  if (w) { tip(`${w.name[1] || w.name[0]} runs your stall. Their till: ${mkDigits(w.till || 0)} (collect it at the stall).`, `${w.name[0]} ${w.g === "f" ? "מוֹכֶרֶת" : "מוֹכֵר"} בַּדּוּכָן שֶׁלָּכֶם. בַּקֻּפָּה: ${mkDigits(w.till || 0)} (אוֹסְפִים בַּדּוּכָן).`); return; }
  if (s.hire && s.hire.apps && !mkHireReady()) {
    const left = Math.max(1, Math.ceil((MK_HIRE.answerMinutes * 60000 - (Date.now() - s.hire.at)) / 60000));
    tip(`📌 Your notice is up. People will answer in about ${left} minute${left > 1 ? "s" : ""}.`, `📌 הַמּוֹדָעָה שֶׁלָּכֶם תְּלוּיָה. יַעֲנוּ בְּעוֹד ${left === 1 ? "דַּקָּה" : left + " דַּקּוֹת"} בְּעֵרֶךְ.`);
    return;
  }
  if (mkHireReady()) {
    tip("These people answered your notice. Who runs your stall while you're away?", "הָאֲנָשִׁים הָאֵלֶּה עָנוּ לַמּוֹדָעָה. מִי יִמְכֹּר בַּדּוּכָן כְּשֶׁאַתֶּם לֹא שָׁם?");
    for (const a of s.hire.apps) body.append(mkApplicantRow(a));
    return;
  }
  tip("Hire someone to sell the things on your stall while you're away (even when the game is closed). They keep a share of each sale.", "שׂוֹכְרִים מִישֶׁהוּ שֶׁיִּמְכֹּר אֶת מָה שֶׁעַל הַדּוּכָן כְּשֶׁאַתֶּם לֹא שָׁם (גַּם כְּשֶׁהַמִּשְׂחָק סָגוּר). הוּא שׁוֹמֵר לְעַצְמוֹ חֵלֶק מִכָּל מְכִירָה.");
  const post = mkNode("button", "mk-btn mk-maker-done"); post.type = "button";
  setBilingual(post, `📌 Post a notice (${mkDigits(mkLocal(MK_HIRE.fee))})`, `📌 תּוֹלִים מוֹדָעָה (${mkDigits(mkLocal(MK_HIRE.fee))})`);
  post.addEventListener("click", () => { mkPostNotice(); mkOpenBoard(); });
  body.append(post);
}
function mkApplicantRow(a) {
  const K = MK_HIRE_KINDS[a.kind];
  const r = mkNode("div", "mk-row mk-hire-row");
  const img = mkNode("img", "mk-row-pic"); img.src = mkPortraitPic(a.look, "hire-" + a.name[0] + a.kind); r.append(img);
  const mid = mkNode("div", "mk-row-mid");
  mid.append(mkTwo(mkNode("b"), { t: `${K.icon} ${a.name[0]}`, n: a.name[1] }));
  const line = mkHireLine(a.kind, a.g);
  const say = mkNode("button", "mk-hire-say"); say.type = "button";
  mkTwo(say, { t: `“${line.t}”`, n: line.n });
  say.addEventListener("click", () => mkSpeak(line.t, null, { look: a.look, id: "hire-" + a.name[0] }));
  mid.append(say);
  const sub = mkNode("small", "mk-row-sub");
  setBilingual(sub, `${K.en} · keeps ${Math.round(a.cut * 100)}%`, `${a.g === "f" ? K.heF : K.he} · ${a.g === "f" ? "שׁוֹמֶרֶת" : "שׁוֹמֵר"} ${Math.round(a.cut * 100)}%`);
  mid.append(sub);
  r.append(mid);
  const btns = mkNode("div", "mk-row-btns");
  const hire = mkNode("button", "mk-chipbtn on"); hire.type = "button";
  setBilingual(hire, "🤝 Hire", "🤝 שׂוֹכְרִים");
  hire.addEventListener("click", () => mkHire(a));
  btns.append(hire);
  r.append(btns);
  return r;
}
function mkHire(a) {
  const s = mkSave();
  s.worker = { name: a.name, g: a.g, look: a.look, kind: a.kind, cut: a.cut, at: Date.now(), till: 0, sold: 0, earned: 0, since: Date.now() };
  s.hire = null;
  mkStore();
  mkClosePanel();
  playSound("win");
  const L = mkLang();
  const hi = { he: a.g === "f" ? "תּוֹדָה! אֲנִי אֶשְׁמֹר עַל הַדּוּכָן." : "תּוֹדָה! אֲנִי אֶשְׁמֹר עַל הַדּוּכָן.", es: "¡Gracias! Yo cuido el puesto.", en: "Thanks! I'll look after the stall.", de: "Danke! Ich passe auf den Stand auf." }[L] || "Thanks!";
  mkSpeak(hi, null, { look: a.look, id: "hire-" + a.name[0] });
  showToast(`🤝 ${a.name[1] || a.name[0]} runs your stall now. Put things on its tables, and collect the money at the stall.`, `🤝 ${a.name[0]} ${a.g === "f" ? "מוֹכֶרֶת" : "מוֹכֵר"} עַכְשָׁו בַּדּוּכָן. שָׂמִים דְּבָרִים עַל הַשֻּׁלְחָנוֹת, וְאוֹסְפִים אֶת הַכֶּסֶף בַּדּוּכָן.`);
}
function mkWorkerLetGo() {
  const s = mkSave(), w = mkWorker();
  if (!w) return;
  if (w.till) { mkMoney(w.till); }
  s.worker = null;
  mkStore();
}

// ---------- Selling while I'm away ----------

// Called every frame and on start: the sales since the last one (also the time the game was closed, up to awayHours).
function mkWorkerCatchUp() {
  const s = mkSave(), w = mkWorker();
  if (!w || !mkHasShop()) return 0;
  const now = Date.now(), every = MK_HIRE.saleMinutes * 60000;
  if (mk.scene && mk.scene.kind === "mine") { w.at = now; return 0; } // (I'm selling myself: they rest)
  if (now - w.at > MK_HIRE.awayHours * 3600000) w.at = now - MK_HIRE.awayHours * 3600000;
  let n = 0;
  while (now - w.at >= every) {
    w.at += every;
    const goods = mkDisplayItems();
    if (!goods.length) { w.at = now; w.empty = true; break; }
    w.empty = false;
    const it = goods[Math.floor(Math.random() * goods.length)];
    const K = MK_HIRE_KINDS[w.kind] || MK_HIRE_KINDS.steady;
    const appeal = typeof mkAppealPay === "function" ? mkAppealPay() : 1;
    const price = Math.max(1, Math.round(it.price * (0.8 + K.skill * 0.35) * appeal));
    const share = Math.round(price * w.cut);
    mkTakeFromDisplay(it.id);
    w.till = (w.till || 0) + price - share;
    w.earned = (w.earned || 0) + share;
    w.sold = (w.sold || 0) + 1;
    w.last = it.id;
    s.stats.sold = (s.stats.sold || 0) + 1; s.stats.earned = (s.stats.earned || 0) + price - share;
    n++;
  }
  if (n) mkStore();
  return n;
}
function mkCollectTill() {
  const w = mkWorker();
  if (!w || !w.till) return 0;
  const got = w.till;
  w.till = 0;
  mkMoney(got);
  mkStore();
  playSound("score");
  if (typeof mkFloat === "function") try { mkFloat(`+${mkDigits(got)}`); } catch {}
  return got;
}

// Every few seconds while playing.
if (typeof mkTick === "function") {
  const mkTickBeforeHire = mkTick;
  mkTick = function (dt) {
    mkTickBeforeHire(dt);
    mk.hireT = (mk.hireT || 0) + dt;
    if (mk.hireT < 2) return;
    mk.hireT = 0;
    try {
      const sold = mkWorkerCatchUp(), w = mkWorker();
      if (sold && w && !mk.busy && !mk.scene) mkHint(`🧑‍💼 ${w.name[1] || w.name[0]} sold something at your stall! (till: ${mkDigits(w.till)})`, `🧑‍💼 ${w.name[0]} ${w.g === "f" ? "מָכְרָה" : "מָכַר"} מַשֶּׁהוּ בַּדּוּכָן! (בַּקֻּפָּה: ${mkDigits(w.till)})`);
      if (w && w.empty && !w.toldEmpty && !mk.busy && !mk.scene) { w.toldEmpty = true; mkHint(`🧑‍💼 ${w.name[1] || w.name[0]} has nothing left to sell: put more things on your stall.`, `🧑‍💼 לְ${w.name[0]} אֵין מָה לִמְכֹּר: שָׂמִים עוֹד דְּבָרִים עַל הַדּוּכָן.`); }
      if (w && !w.empty) w.toldEmpty = false;
      if (mkHireReady() && !mkSave().hire.told && !mk.busy && !mk.scene) { mkSave().hire.told = true; mkHint("📌 People answered your hiring notice! See them at the 📋 board.", "📌 עָנוּ לַמּוֹדָעָה שֶׁלָּכֶם! רוֹאִים אוֹתָם בַּלּוּחַ 📋."); }
    } catch (error) { reportProblem(error, "market hire"); }
  };
}

// Back after a while: what they sold while the game was closed.
function mkWorkerWelcomeBack() {
  const w = mkWorker();
  if (!w) return;
  const before = w.sold || 0, tillBefore = w.till || 0;
  const n = mkWorkerCatchUp();
  if (n < 1) return;
  const made = (w.till || 0) - tillBefore;
  mkLater(1.2, () => {
    if (mk.busy) return;
    showToast(`🧑‍💼 While you were away, ${w.name[1] || w.name[0]} sold ${n} thing${n > 1 ? "s" : ""}: ${mkDigits(made)} waits at your stall.`, `🧑‍💼 כְּשֶׁלֹּא הֱיִיתֶם, ${w.name[0]} ${w.g === "f" ? "מָכְרָה" : "מָכַר"} ${n} דְּבָרִים: ${mkDigits(made)} מְחַכִּים בַּדּוּכָן.`);
  });
  void before;
}
if (typeof mkStart === "function") {
  const mkStartBeforeHire = mkStart;
  mkStart = function (...args) {
    const r = mkStartBeforeHire.apply(this, args);
    try { mkWorkerWelcomeBack(); } catch (error) { reportProblem(error, "market hire back"); }
    return r;
  };
}

// Opening my stall: the worker hands over the till.
if (typeof mkOpenStall === "function") {
  const mkOpenStallBeforeHire = mkOpenStall;
  mkOpenStall = function (...args) {
    const w = mkWorker();
    if (w) mkWorkerCatchUp();
    const r = mkOpenStallBeforeHire.apply(this, args);
    if (w && w.till) {
      const got = mkCollectTill();
      mkLater(0.4, () => mkHintIn(`🧑‍💼 ${w.name[1] || w.name[0]} gives you the till: +${mkDigits(got)} (${w.sold} sold so far). You sell now; they're on a break.`, `🧑‍💼 ${w.name[0]} ${w.g === "f" ? "נוֹתֶנֶת" : "נוֹתֵן"} לָכֶם אֶת הַקֻּפָּה: ‎+${mkDigits(got)} (${w.sold} נִמְכְּרוּ עַד עַכְשָׁו). עַכְשָׁו אַתֶּם מוֹכְרִים; ${w.g === "f" ? "הִיא" : "הוּא"} בְּהַפְסָקָה.`));
    }
    return r;
  };
}

// ---------- Drawing: my worker behind my stall (when I'm not selling there) ----------

MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  const w = mkWorker();
  if (!w || !mkHasShop() || (mk.scene && mk.scene.kind === "mine")) return;
  const p = mk.zone.points.find((q) => q.kind === "mine");
  if (!p || !p.keeper) return;
  const t = MK.tile, k = p.keeper, x = k.x * t, y = k.y * t, clip = typeof k.clip === "number" ? k.clip * t : null;
  sprites.push({ x, y: y - t, draw: () => {
    ctx.save();
    if (clip) { ctx.beginPath(); ctx.rect(x - t, y - t * 2, t * 2, clip - (y - t * 2)); ctx.clip(); }
    mkDrawWalker(ctx, x, y, t * 0.95, w.look, k.dir || "down", null);
    ctx.restore();
  } });
});
MK_OVER_EXTRAS.push((ctx) => {
  const w = mkWorker();
  if (!w || !w.till || !mkHasShop() || (mk.scene && mk.scene.kind === "mine")) return;
  const p = mk.zone.points.find((q) => q.kind === "mine");
  if (!p || !p.keeper) return;
  const t = MK.tile, x = p.keeper.x * t, y = (p.keeper.y - 1.55) * t + Math.sin(mk.time * 3) * 2;
  ctx.save();
  ctx.font = `800 ${Math.round(t * 0.26)}px Rubik, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.direction = "ltr";
  const text = `💰 ${mkDigits(w.till)}`, bw = ctx.measureText(text).width + 16, bh = t * 0.4;
  ctx.fillStyle = "#fff8d6"; mkRoundRect(ctx, x - bw / 2, y - bh / 2, bw, bh, bh / 2); ctx.fill();
  ctx.strokeStyle = "#d9a520"; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = "#5a3e00"; ctx.fillText(text, x, y + 1);
  ctx.restore();
});

// ---------- 👤 Me: my worker ----------

MK_ME_PARTS.push((body) => {
  const w = mkWorker();
  if (!w && !mkHasShop()) return;
  const sec = mkNode("div", "mk-me-sec");
  const h = mkNode("h3"); setBilingual(h, "🧑‍💼 My worker", "🧑‍💼 הָעוֹבֵד שֶׁלִּי"); sec.append(h);
  if (!w) {
    const p = mkNode("p", "mk-row-sub"); setBilingual(p, "Nobody yet: post a 📌 notice at the 📋 board by the bus stop.", "עוֹד אֵין: תּוֹלִים מוֹדָעָה 📌 בַּלּוּחַ 📋 לְיַד הַתַּחֲנָה."); sec.append(p);
    body.append(sec); return;
  }
  const K = MK_HIRE_KINDS[w.kind] || MK_HIRE_KINDS.steady;
  const line = mkNode("div", "mk-own-line");
  const img = mkNode("img", "mk-row-pic"); img.src = mkPortraitPic(w.look, "hire-" + w.name[0] + w.kind); line.append(img);
  const name = mkNode("span", "mk-own-name");
  name.append(mkTwo(mkNode("b"), { t: `${K.icon} ${w.name[0]}`, n: w.name[1] }));
  const st = mkNode("small"); setBilingual(st, `Sold ${w.sold || 0} · till ${mkDigits(w.till || 0)} · kept ${mkDigits(w.earned || 0)} (${Math.round(w.cut * 100)}%)`, `${w.g === "f" ? "מָכְרָה" : "מָכַר"} ${w.sold || 0} · בַּקֻּפָּה ${mkDigits(w.till || 0)} · ${w.g === "f" ? "שָׁמְרָה" : "שָׁמַר"} ${mkDigits(w.earned || 0)} (${Math.round(w.cut * 100)}%)`);
  name.append(st);
  line.append(name);
  const bye = mkNode("button", "mk-chipbtn small"); bye.type = "button";
  setBilingual(bye, "👋 Let go", "👋 מְשַׁחְרְרִים");
  bye.addEventListener("click", () => {
    if (bye.dataset.sure !== "1") { bye.dataset.sure = "1"; setBilingual(bye, "Sure? Tap again", "בָּטוּחַ? לוֹחֲצִים שׁוּב"); return; }
    mkWorkerLetGo(); mkOpenMe();
  });
  line.append(bye);
  sec.append(line);
  body.append(sec);
});

// market-waiter.js — MARKET TRADERS: BEING A WAITER ON THE MAP (2026-12-24k). Written by Claude.
// Daniel 2026-12-24: "upgrade working as a waiter so you actually have to walk to the table number, go back to the
// kitchen, and return with food once its ready. People can sit at the tables you have set up outside, and some sublte
// lines can show the way. The line to go home/bus stop/shop should be gone when you are working."
//
// A waiter's shift (market-work.js: the Work tab → 🍽️ Waiter → ▶️ Start a shift) is now played on the map:
//   1. A customer sits down at one of the restaurant's numbered tables (Jerusalem: the tables outside on the terrace,
//      MKM_FOOD.tables, half for each restaurant; other countries: the tables inside, market-inside.js). The bar at the
//      top says "Table 3", a soft line shows the way, the table glows and the customer waves 🙋.
//   2. Walk to the table (or tap it): the old face-to-face talk opens: greet them, they order out loud, tap what they
//      ordered on the pad, send it.
//   3. Bring the order to the kitchen: the pass in the wall inside the restaurant (by the 🔔 on the counter).
//   4. The cook makes it (a few seconds, a ring fills up over the pass); 🔔 = ready: take it (a tray over my head).
//   5. Bring it to the table, serve it ("Enjoy your meal!"), get a tip. Then the next customer sits down.
// The shift object is the same one market-work.js uses (mk.scene.kind = "work", job "wait"), with map: true. While I
// walk it is mk.wshift (mk.scene = null); while I talk at a table it is also mk.scene. Talking to the owner during a
// shift lets me stop (paid for the tables done). Taking the bus away pays for what I did and ends it.
// (2026-12-25a, Daniel: "I should probably have to go back to the cashier to get my wages to the manager or whoever":)
//   6. After the last table (or 🛑 Stop) I walk back to the owner inside, ask for my wages and get paid there.

const MK_WAITER = { cook: 4.5, away: 1 }; // cook = seconds the kitchen takes; away = squares to step away before a table talks again

function mkWaiterOn() { return Boolean(mk.wshift && !mk.wshift.paid); }
// The restaurant's tables for a waiter: [{ zone, x, y, seat: [x, y] (where I stand), i (its index for the diners), indoor, num }].
function mkWaiterTables(P) {
  const out = [];
  if (mk.country === "il" && typeof MKM_FOOD !== "undefined" && MKM_FOOD.places[P.id]) {
    const near = (x) => Object.entries(MKM_FOOD.places).sort((a, b) => Math.abs(a[1][0] + 2.5 - x) - Math.abs(b[1][0] + 2.5 - x))[0][0];
    MKM_FOOD.tables.forEach(([x, y], i) => { if (near(x) === P.id) out.push({ zone: "market", x, y, seat: [x - 1, y], i, indoor: false }); });
  } else if (typeof mkIndoorOf === "function") {
    let z = null;
    try { z = mkZone(`in-${P.id}`); } catch (error) { reportProblem(error, "market waiter tables"); }
    if (z && z.indoor) z.indoor.tables.forEach(([x, y], n) => out.push({ zone: z.id, x, y, seat: z.indoor.seats[n], i: 100 + n, indoor: true }));
  }
  out.forEach((T, k) => { T.num = k + 1; });
  return out;
}

// ---------- Starting: the shift from market-work.js becomes a shift on the map ----------

if (typeof mkWorkStart === "function") {
  const mkWorkStartBeforeWaiter = mkWorkStart;
  mkWorkStart = function (from, job) {
    mkWorkStartBeforeWaiter(from, job);
    const sc = mk.scene;
    if (!sc || sc.kind !== "work" || sc.job !== "wait" || sc.round !== 0 || sc === from) return;
    const tables = mkWaiterTables(sc.place);
    if (!tables.length) return; // (no tables: the old shift in the scene)
    sc.map = true; sc.tables = tables; sc.table = null; sc.wstep = "start";
    mk.wshift = sc;
    mkHintIn(`${mkJob("wait").icon} Your shift starts! Customers sit at the tables: walk to them, take the order, bring it from the kitchen.`,
      `${mkJob("wait").icon} הַמִּשְׁמֶרֶת מַתְחִילָה! לָקוֹחוֹת יוֹשְׁבִים לְיַד הַשֻּׁלְחָנוֹת: הוֹלְכִים אֲלֵיהֶם, לוֹקְחִים הַזְמָנָה וּמְבִיאִים מֵהַמִּטְבָּח.`);
  };
}
// A round on the map: a customer sits down at a table (instead of in the scene).
if (typeof mkWaitRound === "function") {
  const mkWaitRoundBeforeWaiter = mkWaitRound;
  mkWaitRound = function (sc) {
    if (!sc || !sc.map) return mkWaitRoundBeforeWaiter(sc);
    mkWaitRoundBeforeWaiter(sc); // (picks the customer and what they'll order; it greets in the scene: undone below)
    const last = sc.table;
    const free = sc.tables.filter((T) => T !== last);
    sc.table = mkPick(free.length ? free : sc.tables);
    sc.wstep = "table"; sc.away = true; sc.readyAt = 0; sc.served = null; sc.picked = new Set();
    if (mk.scene === sc) mkCloseScene(true);
    mkWaiterBar();
    playSound("tick", 0.6);
  };
}
// Sending the order (on the pad): right → close the talk and go to the kitchen.
if (typeof mkWaitSend === "function") {
  const mkWaitSendBeforeWaiter = mkWaitSend;
  mkWaitSend = function (sc) {
    if (!sc || !sc.map) return mkWaitSendBeforeWaiter(sc);
    if (mk.scene !== sc || sc.step !== "order") return;
    if (!sc.picked.size) { mkHintIn("📝 Tap what they ordered first.", "📝 קוֹדֶם לוֹחֲצִים עַל מָה שֶׁהִזְמִינוּ."); mkLater(0.2, () => mkWaitPad(sc)); return; }
    const want = new Set(sc.order.map((d) => d.id));
    const ok = want.size === sc.picked.size && [...want].every((id) => sc.picked.has(id));
    if (!ok) { // (the old way: they say it again, angrier)
      mkWorkOops(sc);
      sc.picked = new Set();
      sc.orderLine = mkWaitOrderLine(sc, "custWrong");
      mkSay(sc.orderLine, "angry");
      mkWaitPad(sc);
      mkHintIn("❌ That's not what they ordered. Listen again (🔁) and fix the order.", "❌ זֶה לֹא מָה שֶׁהֵם הִזְמִינוּ. מַקְשִׁיבִים שׁוּב (🔁) וּמְתַקְּנִים.");
      return;
    }
    playSound("correct", 0.5);
    sc.step = "kitchen"; sc.wstep = "kitchen";
    document.getElementById("mk-goods").replaceChildren();
    mkActions([]);
    mkHintIn("📝 Got it! Now bring the order to the kitchen.", "📝 רָשַׁמְתֶּם! עַכְשָׁיו מְבִיאִים אֶת הַהַזְמָנָה לַמִּטְבָּח.");
    mkLater(1.1, () => { if (mk.scene === sc) mkCloseScene(true); mkWaiterBar(); });
  };
}
// Closing a talk during a map shift doesn't end it (market-work.js pays when a scene with a shift closes: not this one).
if (typeof mkCloseScene === "function") {
  const mkCloseSceneBeforeWaiter = mkCloseScene;
  mkCloseScene = function (quiet) {
    const sc = mk.scene;
    if (sc && sc.map && !sc.paid) {
      const was = sc.done;
      sc.done = 0; // (so market-work.js doesn't pay out now)
      const r = mkCloseSceneBeforeWaiter(quiet);
      sc.done = was;
      mkWaiterBar();
      return r;
    }
    const r = mkCloseSceneBeforeWaiter(quiet);
    if (sc && sc.map && sc.paid && mk.wshift === sc) mkWaiterClear();
    return r;
  };
}

// ---------- The talks (a scene, with the customer's face) ----------

function mkWaiterOpenTalk(sc, person) {
  if (mk.busy || mk.scene) return false;
  sc.person = person; sc.enterAt = performance.now(); sc.talkUntil = 0; sc.mood = "happy";
  mk.scene = sc;
  mkOpenSceneShell(sc.place.name[0], sc.place.name[1]);
  mkWorkBar(sc);
  return true;
}
// At the table: take the order (or, carrying the food, serve it).
function mkWaiterAtTable(sc) {
  if (!mkWaiterOpenTalk(sc, sc.guest || sc.person)) return;
  sc.away = false; sc.step = "table";
  if (sc.wstep === "carry") { mkWaiterServe(sc); return; }
  if (sc.wstep !== "table") { // (I came without the food)
    mkSay(mkWorkLine("custHi"), "think");
    mkHintIn(sc.wstep === "pickup" ? "🔔 Their food is ready in the kitchen: bring it!" : "📝 First bring their order to the kitchen.", sc.wstep === "pickup" ? "🔔 הָאוֹכֶל שֶׁלָּהֶם מוּכָן בַּמִּטְבָּח: מְבִיאִים אוֹתוֹ!" : "📝 קוֹדֶם מְבִיאִים אֶת הַהַזְמָנָה שֶׁלָּהֶם לַמִּטְבָּח.");
    mkActions([{ english: "👍 OK", hebrew: "👍 בְּסֵדֶר", cls: "mk-quiet", go: () => mkCloseScene(true) }, mkWorkStopAct(sc)]);
    return;
  }
  mkSay(mkWorkLine("custHi"), "happy");
  mkWaitGreet(sc);
}
function mkWaiterServe(sc) {
  sc.step = "serve";
  document.getElementById("mk-goods").replaceChildren();
  const serve = mkWorkLine("waitServe");
  mkSay(mkWorkLine("custHi"), "happy");
  mkHintIn("🍽️ Serve the food!", "🍽️ מַגִּישִׁים אֶת הָאוֹכֶל!");
  mkActions([{ line: serve, cls: "mk-good-act", go: () => {
    mkActions([]);
    mkISay(serve);
    sc.served = sc.order; sc.servedAt = performance.now(); sc.wstep = "served";
    playSound("item", 0.6);
    mkLater(1.4, () => {
      if (mk.scene !== sc) return;
      const tip = Math.max(1, Math.round(mkLocal(MK_WORK.tip) * (sc.roundOops ? 0.5 : 1)));
      sc.tips += tip;
      mkSay(mkWorkLine("custTip", { price: tip }), "laugh");
      mkFloat(`💵 +${mkDigits(tip)}`);
      mkHintIn(sc.roundOops ? `💵 A tip: ${mkDigits(tip)} (half, because of the mistake).` : `💵 A tip: ${mkDigits(tip)}!`, sc.roundOops ? `💵 טִיפּ: ${mkDigits(tip)} (חֲצִי, בִּגְלַל הַטָּעוּת).` : `💵 טִיפּ: ${mkDigits(tip)}!`);
      playSound("score", 0.6);
      sc.done++;
      mkWorkBar(sc);
      mkLater(2.4, () => {
        if (sc.paid) return;
        if (sc.done >= sc.rounds) { // (the last table: back to the owner for my wages)
          mkWaiterToWages(sc);
          return;
        }
        sc.round = sc.done + 1; sc.roundOops = 0;
        mkWaitRound(sc);
      });
    });
  } }, mkWorkStopAct(sc)]);
}
// 💵 Done (or stopping): my wages wait at the owner's counter, inside.
function mkWaiterToWages(sc) {
  if (!sc || sc.paid) return;
  if (mk.scene === sc) mkCloseScene(true);
  sc.wstep = "wages"; sc.away = true;
  document.getElementById("mk-goods").replaceChildren();
  mkHint("💵 Now go to the owner, inside, to get your wages!", "💵 עַכְשָׁו הוֹלְכִים לְבַעַל הַמָּקוֹם, בִּפְנִים, לְקַבֵּל אֶת הַמַּשְׂכּוֹרֶת!");
  playSound("score", 0.6);
  mkWaiterBar();
}
// At the owner: ask for my wages, get paid.
function mkWaiterAtBoss(sc) {
  if (!mkWaiterOpenTalk(sc, sc.owner)) return;
  sc.away = false; sc.step = "boss";
  document.getElementById("mk-goods").replaceChildren();
  const ask = mkWorkLine("askWages");
  mkSay(mkWorkLine("wagesHi"), "happy");
  mkHintIn("💵 Ask for your wages.", "💵 מְבַקְּשִׁים אֶת הַמַּשְׂכּוֹרֶת.");
  mkActions([{ line: ask, cls: "mk-good-act", go: () => {
    mkActions([]);
    mkISay(ask);
    mkLater(1.6, () => { if (mk.scene === sc) mkWorkEnd(sc, sc.done < sc.rounds); });
  } }]);
}
// 🛑 Stop working: something to be paid for → walk to the owner; nothing done yet, or already talking to them → right away.
if (typeof mkWorkStopAct === "function") {
  const mkWorkStopActBeforeWaiter = mkWorkStopAct;
  mkWorkStopAct = function (sc) {
    const act = mkWorkStopActBeforeWaiter(sc);
    if (!sc || !sc.map) return act;
    return { ...act, go: () => { if (sc.step !== "boss" && sc.done > 0) mkWaiterToWages(sc); else mkWorkEnd(sc, true); } };
  };
}
// The kitchen's pass (market-inside.js calls this when it is tapped).
function mkIndoorPassTap(I) {
  const sc = mk.wshift;
  if (!mkWaiterOn() || I.place !== sc.place.id) { mkHint("🍳 The kitchen's pass: waiters bring orders here.", "🍳 הַחַלּוֹן שֶׁל הַמִּטְבָּח: לְכָאן מֶלְצָרִים מְבִיאִים הַזְמָנוֹת."); return; }
  mkWaiterAtPass(sc);
}
function mkWaiterAtPass(sc) {
  if (sc.wstep === "kitchen") {
    sc.wstep = "cooking"; sc.readyAt = mk.time + MK_WAITER.cook;
    playSound("tick", 0.7);
    mkHint("🍳 The cook is making it… wait a moment.", "🍳 הַטַּבָּח מֵכִין… מְחַכִּים רֶגַע.");
  } else if (sc.wstep === "pickup") {
    sc.wstep = "carry";
    playSound("item", 0.6);
    mkHint(`🍽️ Bring it to table ${sc.table.num}!`, `🍽️ מְבִיאִים לְשׁוּלְחָן ${sc.table.num}!`);
  }
  mkWaiterBar();
}
// Talking to the owner during a shift: carry on, or stop (paid for what I did).
function mkIndoorTalkHook(I) {
  const sc = mk.wshift;
  if (!mkWaiterOn() || I.place !== sc.place.id) return false;
  if (sc.wstep === "wages") { mkWaiterAtBoss(sc); return true; }
  if (!mkWaiterOpenTalk(sc, sc.owner)) return true;
  sc.step = "boss";
  mkSay(mkWorkLine("shiftStart"), "happy");
  mkWorkHintParts([`🍽️ Your shift: ${sc.done} of ${sc.rounds} tables served.`, mkWaiterTask(sc).en], [`🍽️ הַמִּשְׁמֶרֶת: ${sc.done} מִתּוֹךְ ${sc.rounds} שׁוּלְחָנוֹת.`, mkWaiterTask(sc).he]);
  mkActions([{ english: "▶️ Back to work", hebrew: "▶️ חוֹזְרִים לָעֲבוֹדָה", cls: "mk-good-act", go: () => mkCloseScene(true) }, mkWorkStopAct(sc)]);
  return true;
}
function mkWaiterClear() {
  mk.wshift = null;
  mkWaiterBar();
}

// ---------- Every frame: arriving, the kitchen, leaving the place ----------

// Where I'm going now: { zone, x, y } (a table's seat or the kitchen's pass) or null.
function mkWaiterTarget(sc) {
  if (!sc || !sc.table) return null;
  if (sc.wstep === "table" || sc.wstep === "carry") return { zone: sc.table.zone, x: sc.table.seat[0], y: sc.table.seat[1], table: true };
  if (sc.wstep === "wages") {
    let z = null;
    try { z = mkZone(`in-${sc.place.id}`); } catch { return null; }
    const k = z && z.indoor && z.indoor.keeper;
    return k ? { zone: z.id, x: k.stand[0], y: k.stand[1], boss: true } : null;
  }
  if (sc.wstep === "kitchen" || sc.wstep === "cooking" || sc.wstep === "pickup") {
    let z = null;
    try { z = mkZone(`in-${sc.place.id}`); } catch { return null; }
    return z && z.indoor && z.indoor.pass ? { zone: z.id, x: z.indoor.pass.x, y: z.indoor.pass.y, pass: true } : null;
  }
  return null;
}
function mkWaiterTick() {
  const sc = mk.wshift;
  if (!mkWaiterOn()) { if (mk.wshift && mk.wshift.paid) mkWaiterClear(); return; }
  // (far away from the restaurant: the bus, the forest… → paid for what I did, the shift ends)
  const here = mk.zone.id, P = sc.place;
  if (here !== `in-${P.id}` && here !== (typeof mkIndoorOut === "function" ? mkIndoorOut() : "market")) {
    const all = sc.done >= sc.rounds, r = mkWorkPayout(sc, !all);
    if (all) mkHint(`💵 +${mkDigits(r.total)}: your wages for the shift.`, `💵 +${mkDigits(r.total)}: הַמַּשְׂכּוֹרֶת עַל הַמִּשְׁמֶרֶת.`);
    else mkHint(r.total ? `💵 +${mkDigits(r.total)} for your work. (You left in the middle of the shift.)` : "👋 You left in the middle of the shift.", r.total ? `💵 +${mkDigits(r.total)} עַל הָעֲבוֹדָה. (יְצָאתֶם בְּאֶמְצַע הַמִּשְׁמֶרֶת.)` : "👋 יְצָאתֶם בְּאֶמְצַע הַמִּשְׁמֶרֶת.");
    mkWaiterClear();
    return;
  }
  if (sc.wstep === "cooking" && mk.time >= sc.readyAt) {
    sc.wstep = "pickup";
    playSound("score", 0.6);
    mkHint("🔔 Order up! The food is ready at the kitchen's pass.", "🔔 הַהַזְמָנָה מוּכָנָה! הָאוֹכֶל מְחַכֶּה בַּחַלּוֹן שֶׁל הַמִּטְבָּח.");
    mkWaiterBar();
  }
  if (mk.busy || mk.scene) return;
  const T = mkWaiterTarget(sc);
  const me = [Math.floor(mk.me.x / MK.tile), Math.floor(mk.me.y / MK.tile)];
  if (!T || T.zone !== here) return;
  const on = me[0] === T.x && me[1] === T.y;
  if (!on) { if (Math.abs(me[0] - T.x) + Math.abs(me[1] - T.y) >= MK_WAITER.away) sc.away = true; return; }
  if (mk.me.path.length) return;
  if (T.table && sc.away) { mk.me.dir = sc.table.x < T.x ? "left" : "right"; mkWaiterAtTable(sc); }
  else if (T.boss && sc.away) { mk.me.dir = "up"; mkWaiterAtBoss(sc); }
  else if (T.pass && (sc.wstep === "kitchen" || sc.wstep === "pickup")) { mk.me.dir = "up"; mkWaiterAtPass(sc); }
}
MK_SPRITE_EXTRAS.push(() => { try { mkWaiterTick(); } catch (error) { reportProblem(error, "market waiter"); } });
// Tapping my table (or anything at it) walks me to it.
MK_TAP_EXTRAS.push((wx, wy, tx, ty) => {
  const sc = mk.wshift;
  if (!mkWaiterOn() || !sc.table || sc.table.zone !== mk.zone.id) return false;
  const T = sc.table;
  if (Math.abs(tx - T.x) > 1 || ty < T.y - 1 || ty > T.y) return false;
  sc.away = true;
  mkWalkTo(T.seat[0], T.seat[1], () => { mk.me.dir = T.x > T.seat[0] ? "right" : "left"; mkWaiterAtTable(sc); });
  return true;
});

// ---------- The bar at the top ----------

function mkWaiterTask(sc) {
  const n = sc.table ? sc.table.num : "";
  return ({
    table: { en: `🙋 Table ${n}: a customer is waiting. Go take their order.`, he: `🙋 שׁוּלְחָן ${n}: לָקוֹחַ מְחַכֶּה. הוֹלְכִים לָקַחַת הַזְמָנָה.` },
    kitchen: { en: `📝 Bring table ${n}'s order to the kitchen (inside, by the 🔔).`, he: `📝 מְבִיאִים אֶת הַהַזְמָנָה שֶׁל שׁוּלְחָן ${n} לַמִּטְבָּח (בִּפְנִים, לְיַד הַ-🔔).` },
    cooking: { en: "🍳 The cook is making it…", he: "🍳 הַטַּבָּח מֵכִין…" },
    pickup: { en: "🔔 The food is ready: take it from the kitchen's pass.", he: "🔔 הָאוֹכֶל מוּכָן: לוֹקְחִים אוֹתוֹ מֵהַחַלּוֹן שֶׁל הַמִּטְבָּח." },
    carry: { en: `🍽️ Bring the food to table ${n}.`, he: `🍽️ מְבִיאִים אֶת הָאוֹכֶל לְשׁוּלְחָן ${n}.` },
    wages: { en: "💵 Go to the owner inside to get your wages.", he: "💵 הוֹלְכִים לְבַעַל הַמָּקוֹם, בִּפְנִים, לְקַבֵּל אֶת הַמַּשְׂכּוֹרֶת." },
    served: { en: "💵 Well done!", he: "💵 כׇּל הַכָּבוֹד!" },
  })[sc.wstep] || { en: "🍽️ Your shift starts!", he: "🍽️ הַמִּשְׁמֶרֶת מַתְחִילָה!" };
}
function mkWaiterBar() {
  let bar = document.getElementById("mk-wshift");
  const sc = mk.wshift;
  if (!mkWaiterOn()) { if (bar) bar.hidden = true; return; }
  if (!bar) {
    bar = mkNode("div", "mk-wshift"); bar.id = "mk-wshift";
    bar.innerHTML = '<div class="mk-wshift-top"></div><p class="mk-wshift-task"></p>'; // (one row: the rounds, the task, 🛑)
    const stop = mkNode("button", "mk-wshift-stop"); stop.type = "button";
    setBilingual(stop, "🛑 Stop", "🛑 מַפְסִיקִים");
    stop.addEventListener("click", () => {
      const s = mk.wshift;
      if (!mkWaiterOn() || mk.busy || mk.scene) return;
      playSound("tick", 0.5);
      if (s.done > 0) { if (s.wstep !== "wages") mkWaiterToWages(s); } // (paid at the owner's counter)
      else if (mkWaiterOpenTalk(s, s.owner)) mkWorkEnd(s, true);
    });
    bar.append(stop);
    mkEl.append(bar);
  }
  bar.hidden = false;
  bar.querySelector(".mk-wshift-stop").hidden = sc.wstep === "wages";
  const top = bar.querySelector(".mk-wshift-top");
  top.replaceChildren(mkNode("span", "mk-work-job", mkJob("wait").icon));
  for (let i = 1; i <= sc.rounds; i++) top.append(mkNode("span", "mk-work-dot" + (i <= sc.done ? " done" : i === sc.done + 1 ? " now" : "")));
  if (sc.tips) top.append(mkNode("span", "mk-work-tips", `+${mkDigits(sc.tips)}`));
  const task = mkWaiterTask(sc);
  setBilingual(bar.querySelector(".mk-wshift-task"), task.en, task.he);
}

// ---------- Drawing: who sits at my table, the numbers, the tray, the line ----------

// market-food.js asks who sits at table i (indoor = a table inside: i = 100 + its number).
function mkWaiterDiners(i, indoor) {
  const sc = mk.wshift;
  if (!mkWaiterOn() || !sc.table || sc.table.i !== i || Boolean(sc.table.indoor) !== Boolean(indoor) || sc.wstep === "start") return null;
  if (indoor && mk.zone.id !== sc.table.zone) return null;
  return { n: sc.guestLook || null, s: null, umbrella: !indoor && i % 2 === 0, food: [0.3, 0.6], served: sc.wstep === "served" };
}
// The customer of this round (market-work.js put them in sc.person): remember them for the table.
if (typeof mkWaitRound === "function") {
  const mkWaitRoundKeepGuest = mkWaitRound;
  mkWaitRound = function (sc) {
    mkWaitRoundKeepGuest(sc);
    if (sc && sc.map) { sc.guest = sc.person; sc.guestLook = sc.person && sc.person.look; }
  };
}
// The table numbers (while I work there), my table glowing, the customer waving; the pass's ring; the tray I carry.
MK_OVER_EXTRAS.push((ctx) => {
  const sc = mk.wshift;
  if (!mkWaiterOn() || mk.scene) return;
  const t = MK.tile;
  for (const T of sc.tables) {
    if (T.zone !== mk.zone.id) continue;
    const mine = sc.table === T && ["table", "kitchen", "cooking", "pickup", "carry"].includes(sc.wstep);
    const x = (T.x + 0.92) * t, y = (T.y + 0.05) * t;
    ctx.save();
    ctx.globalAlpha = mine ? 1 : 0.8;
    ctx.fillStyle = mine ? "#ffd166" : "rgba(255,255,255,0.92)"; ctx.strokeStyle = mine ? "#b5651d" : "rgba(60,40,20,0.45)"; ctx.lineWidth = 1.5;
    mkEllipse(ctx, x, y, t * 0.16, t * 0.16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a2a20"; ctx.font = `800 ${Math.round(t * 0.2)}px Rubik, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(String(T.num), x, y + 1);
    if (mine && (sc.wstep === "table" || sc.wstep === "carry")) {
      const bob = Math.sin(mk.time * 4) * 3;
      ctx.font = `${Math.round(t * 0.36)}px "Segoe UI Emoji", sans-serif`;
      ctx.fillText(sc.wstep === "table" ? "🙋" : "🍽️", (T.x + 0.5) * t, (T.y - 1.05) * t + bob);
      ctx.globalAlpha = 0.35 + Math.sin(mk.time * 4) * 0.15; ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 3;
      mkEllipse(ctx, (T.x + 0.5) * t, (T.y + 0.78) * t, t * 0.62, t * 0.24); ctx.stroke();
    }
    ctx.restore();
  }
  // the kitchen's pass: a ring filling up while the cook works, 🔔 when it's ready
  const I = mk.zone.indoor;
  if (I && I.pass && I.place === sc.place.id && (sc.wstep === "cooking" || sc.wstep === "pickup" || sc.wstep === "kitchen")) {
    const x = (I.pass.x + 0.5) * t, y = 2.3 * t;
    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.92)"; mkEllipse(ctx, x, y, t * 0.28, t * 0.28); ctx.fill();
    if (sc.wstep === "cooking") {
      const f = 1 - Math.max(0, sc.readyAt - mk.time) / MK_WAITER.cook;
      ctx.strokeStyle = "#e76f51"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, t * 0.22, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); ctx.stroke();
    }
    ctx.font = `${Math.round(t * 0.3)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(sc.wstep === "cooking" ? "🍳" : sc.wstep === "pickup" ? "🔔" : "📝", x, y + (sc.wstep === "pickup" ? Math.sin(mk.time * 8) * 2 : 0));
    ctx.restore();
  }
});
// The tray over my head while I carry the food (drawn right after me).
MK_SPRITE_EXTRAS.push((sprites, ctx) => {
  const sc = mk.wshift;
  if (!mkWaiterOn() || sc.wstep !== "carry") return;
  sprites.push({ y: mk.me.y + 0.5, draw: () => {
    try {
      const t = MK.tile, x = mk.me.x + (mk.me.dir === "left" ? -t * 0.18 : t * 0.18), y = mk.me.y - t * 1.08 + (mk.me.moving ? Math.sin(mk.time * 10) * 1.5 : 0);
      ctx.fillStyle = "rgba(0,0,0,0.2)"; mkEllipse(ctx, x, y + 3, t * 0.34, t * 0.09); ctx.fill();
      ctx.fillStyle = "#c9ced6"; mkEllipse(ctx, x, y, t * 0.34, t * 0.1); ctx.fill();
      ctx.strokeStyle = "#8c949c"; ctx.lineWidth = 1.5; ctx.stroke();
      const list = (sc.order || []).slice(0, 3), n = list.length;
      list.forEach((d, i) => { const img = mkFoodImg(d), s = t * 0.36; if (img.complete && img.naturalWidth) ctx.drawImage(img, x + (i - (n - 1) / 2) * t * 0.2 - s / 2, y - s * 0.72, s, s); });
    } catch (error) { reportProblem(error, "market waiter tray"); }
  } });
});
// The food waiting on the counter by the bell (market-inside.js calls this while drawing the counter).
function mkIndoorDrawPass(ctx, I, it) {
  const sc = mk.wshift;
  if (!mkWaiterOn() || I.place !== sc.place.id || sc.wstep !== "pickup") return;
  const t = MK.tile, list = (sc.order || []).slice(0, 3);
  list.forEach((d, i) => { const img = mkFoodImg(d), s = t * 0.42; if (img.complete && img.naturalWidth) ctx.drawImage(img, (it.bell - 1.3 + i * 0.42) * t - s / 2, it.y * t - s * 0.72, s, s); });
}
// The waiter's line (soft, gold).
if (typeof mkDrawGroundLines === "function") {
  const mkDrawGroundLinesBeforeWaiter = mkDrawGroundLines;
  mkDrawGroundLines = function (ctx) {
    if (!mkWaiterOn()) return mkDrawGroundLinesBeforeWaiter(ctx);
    if (mk.scene) return;
    try { mkWaiterDrawLine(ctx); } catch (error) { reportProblem(error, "market waiter line"); }
  };
}
function mkWaiterDrawLine(ctx) {
  const sc = mk.wshift, T = mkWaiterTarget(sc);
  if (T && sc.wstep !== "cooking") mkShiftLine(ctx, T, sc.wstep);
}
// The gold line to T = { zone, x, y } (also the delivery's, market-deliver.js). step = a new one = look for the way again.
function mkShiftLine(ctx, T, step) {
  const C = mk.wline || (mk.wline = { at: -9 });
  if (mk.time - C.at > 0.4 || C.zone !== mk.zone.id || C.step !== step) {
    C.at = mk.time; C.zone = mk.zone.id; C.step = step;
    C.path = typeof mkLineTo === "function" ? mkLineTo(T.zone, () => ({ x: T.x, y: T.y })) : null;
  }
  const path = C.path, t = MK.tile;
  if (!path || path.length < 2) return;
  const pts = path.map(([x, y]) => [(x + 0.5) * t, (y + 0.62) * t]);
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const [w, a, dash] of [[t * 0.14, 0.22, null], [t * 0.05, 0.6, [t * 0.16, t * 0.2]]]) {
    ctx.strokeStyle = `rgba(255,209,102,${a})`; ctx.lineWidth = w;
    ctx.setLineDash(dash || []);
    if (dash) ctx.lineDashOffset = -mk.time * t * 0.6;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    ctx.stroke();
  }
  ctx.restore();
}

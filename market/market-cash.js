// market-cash.js — MARKET TRADERS: 💵 THE CASHIER AND 🎩 THE SHIFT MANAGER (2026-12-26a). Written by Claude.
// Daniel 2026-12-26: "the other options for working in the restaurant say coming soon. So when you can make it
// available, you should do that."
//
// • 💵 Cashier (after 2 delivery shifts), 4 customers: they say what they ate; the till shows the bill; pick how to SAY
//   the total (3 prices in words); they hand me a bill; tap coins and notes until it's the right change.
// • 🎩 Shift manager (after 3 cook + 2 cashier shifts, looking neat), 5 rounds: something happens ("There are no clean
//   plates!"); tap WHO can fix it (the 5 jobs), then pick WHAT to tell them (3 orders in the learned language).
// Both are scenes of market-work.js (mk.scene.kind = "work").

Object.assign(MK_WORK_SAY, {
  cashWant: { he: ["אֶפְשָׁר לְשַׁלֵּם? הָיָה לִי {items}.", "Can I pay? I had {items}."], es: ["¿Me cobra? Comí {items}.", "Can I pay? I had {items}."], en: ["Can I pay, please? I had {items}.", "אפשר לשלם? היה לי {items}."], de: ["Zahlen, bitte! Ich hatte {items}.", "אפשר לשלם? היה לי {items}."] },
  cashTotal: { he: ["זֶה {price}, בְּבַקָּשָׁה.", "That's {price}, please."], es: ["Son {price}, por favor.", "That's {price}, please."], en: ["That's {price}, please.", "זה {price}, בבקשה."], de: ["Das macht {price}, bitte.", "זה {price}, בבקשה."] },
  cashNot: { he: ["לֹא נִרְאֶה לִי… תִּבְדֹּק שׁוּב?", "I don't think so… can you check again?", "לֹא נִרְאֶה לִי… תִּבְדְּקִי שׁוּב?"], es: ["No creo… ¿puede revisar otra vez?", "I don't think so… can you check again?"], en: ["I don't think so… can you check again?", "לא נראה לי… אפשר לבדוק שוב?"], de: ["Das glaube ich nicht… können Sie noch mal nachsehen?", "לא נראה לי… אפשר לבדוק שוב?"] },
  cashPay: { he: ["הִנֵּה {price}.", "Here's {price}."], es: ["Aquí tiene {price}.", "Here's {price}."], en: ["Here's {price}.", "הנה {price}."], de: ["Hier sind {price}.", "הנה {price}."] },
  cashBack: { he: ["הִנֵּה הָעֹדֶף. תּוֹדָה!", "Here's your change. Thank you!"], es: ["Aquí tiene su cambio. ¡Gracias!", "Here's your change. Thank you!"], en: ["Here's your change. Thank you!", "הנה העודף. תודה!"], de: ["Hier ist Ihr Wechselgeld. Danke!", "הנה העודף. תודה!"] },
  cashWrong: { he: ["רֶגַע, הָעֹדֶף לֹא נָכוֹן.", "Wait, the change isn't right."], es: ["Un momento, el cambio no está bien.", "Wait, the change isn't right."], en: ["Wait, the change isn't right.", "רגע, העודף לא נכון."], de: ["Moment, das Wechselgeld stimmt nicht.", "רגע, העודף לא נכון."] },
  bossYes: { he: ["כֵּן? מָה לַעֲשׂוֹת?", "Yes? What should I do?"], es: ["¿Sí? ¿Qué hago?", "Yes? What should I do?"], en: ["Yes? What should I do?", "כן? מה לעשות?"], de: ["Ja? Was soll ich tun?", "כן? מה לעשות?"] },
  bossNow: { he: ["מִיָּד!", "Right away!"], es: ["¡Enseguida!", "Right away!"], en: ["Right away!", "מיד!"], de: ["Sofort!", "מיד!"] },
  bossNotMe: { he: ["אֲנִי? זֹאת לֹא הָעֲבוֹדָה שֶׁלִּי…", "Me? That's not my job…"], es: ["¿Yo? Ese no es mi trabajo…", "Me? That's not my job…"], en: ["Me? That's not my job…", "אני? זאת לא העבודה שלי…"], de: ["Ich? Das ist nicht meine Aufgabe…", "אני? זאת לא העבודה שלי…"] },
  bossHuh: { he: ["לֹא הֵבַנְתִּי. מָה לַעֲשׂוֹת?", "I didn't understand. What should I do?"], es: ["No entendí. ¿Qué hago?", "I didn't understand. What should I do?"], en: ["I didn't get that. What should I do?", "לא הבנתי. מה לעשות?"], de: ["Das habe ich nicht verstanden. Was soll ich tun?", "לא הבנתי. מה לעשות?"] },
});

// ---------- 💵 The cashier ----------

function mkCashGuest(sc) {
  const pool = (mkPeople().customers || []).filter((p) => p && p.look && (!sc.person || `guest-${p.id}` !== sc.person.id));
  const c = mkPick(pool) || { id: "guest", look: MK_FOOD_WAITER_LOOK, name: ["…", "…"] };
  sc.person = { id: `guest-${c.id}`, look: c.look, name: c.name }; sc.enterAt = performance.now();
}
function mkCashRound(sc) {
  mkCashGuest(sc);
  const P = sc.place, dishes = shuffle(P.menu.map((d) => mkFoodDish(P, d)));
  sc.bill = dishes.slice(0, sc.level >= 3 ? 3 : 2); sc.total = sc.bill.reduce((a, d) => a + d.price, 0);
  sc.paidWith = 0; sc.given = 0; sc.step = "cash";
  document.getElementById("mk-goods").replaceChildren();
  sc.wantLine = mkWorkLine("cashWant", { items: sc.bill.map((d) => ({ t: d.ask || d.t, n: d.n })), fem: sc.person.look.g === "f" });
  mkSay(sc.wantLine, "happy");
  mkCashSay(sc);
}
function mkCashSay(sc) {
  // two other prices that look or sound like the right one
  const T = sc.total, tens = Math.floor(T / 10) % 10, ones = T % 10, near = new Set([T + 10, T - 10, T + 5, T + 1, T + 100, Math.floor(T / 100) * 100 + ones * 10 + tens]);
  const wrong = shuffle([...near].filter((v) => v > 0 && v !== T)).slice(0, 2);
  mkActions([...shuffle([T, ...wrong]).map((v) => ({ line: mkWorkLine("cashTotal", { price: v }), noGloss: true, go: () => {
    const line = mkWorkLine("cashTotal", { price: v });
    mkActions([]); mkISay(line);
    mkLater(1.3, () => {
      if (mk.scene !== sc) return;
      if (v !== T) { mkWorkOops(sc); mkSay(mkWorkLine("cashNot"), "think"); mkLater(1.5, () => { if (mk.scene === sc) mkCashSay(sc); }); return; }
      playSound("correct", 0.5); mkCashPaid(sc);
    });
  } })), mkWorkStopAct(sc)]);
  mkHintIn("💵 The bill is on the till. How do you say the total?", "💵 הַחֶשְׁבּוֹן מוֹפִיעַ בַּקֻּפָּה. אֵיךְ אוֹמְרִים אֶת הַסְּכוּם?");
}
function mkCashPaid(sc) {
  const C = MK_COUNTRIES[mk.country], notes = C.notes.filter((v) => v > sc.total), top = C.notes[C.notes.length - 1];
  sc.paidWith = notes.length ? (notes.length > 1 && sc.level >= 2 && Math.random() < 0.4 ? notes[1] : notes[0]) : top * Math.ceil((sc.total + 1) / top);
  sc.step = "change"; sc.given = 0;
  mkSay(mkWorkLine("cashPay", { price: sc.paidWith }), "happy"); playSound("item", 0.5);
  mkCashDrawer(sc);
}
function mkCashDrawer(sc) {
  const C = MK_COUNTRIES[mk.country], need = sc.paidWith - sc.total, box = document.getElementById("mk-goods");
  box.replaceChildren(); box.classList.add("mk-tight");
  for (const v of [...C.coins, ...C.notes].filter((x) => x <= need)) {
    const card = mkNode("button", "mk-good mk-cash-card"); card.type = "button"; card.dataset.id = String(v);
    card.append(mkNode("span", C.coins.includes(v) ? "mk-coin" : "mk-note", mkDigits(v)));
    card.addEventListener("click", () => { if (mk.scene !== sc || sc.step !== "change") return; sc.given += v; sc.per = sc.per || {}; mkCashCount(sc, v, card); });
    box.append(card);
  }
  sc.per = {};
  mkActions([
    { line: mkWorkLine("cashBack"), cls: "mk-good-act", go: () => mkCashGive(sc) },
    { english: "↩️ Start over", hebrew: "↩️ מֵהַהַתְחָלָה", cls: "mk-quiet", go: () => { sc.given = 0; mkCashDrawer(sc); } },
    mkWorkStopAct(sc),
  ]);
  mkCashHint(sc);
}
function mkCashCount(sc, v, card) { sc.per[v] = (sc.per[v] || 0) + 1; mkWorkTag(card, `×${sc.per[v]}`); card.classList.add("on"); playSound("key", 0.8); mkCashHint(sc); }
function mkCashHint(sc) {
  mkHintIn(`🪙 Change: ${mkDigits(sc.paidWith)} − ${mkDigits(sc.total)} = ? In your hand: ${sc.given ? mkDigits(sc.given) : 0}`, `🪙 עֹדֶף: ${mkDigits(sc.paidWith)} − ${mkDigits(sc.total)} = ? בַּיָּד: ${sc.given ? mkDigits(sc.given) : 0}`);
}
function mkCashGive(sc) {
  if (mk.scene !== sc || sc.step !== "change") return;
  if (!sc.given) { mkHintIn("🪙 Tap the coins and notes first.", "🪙 קוֹדֶם לוֹחֲצִים עַל הַמַּטְבְּעוֹת וְהַשְּׁטָרוֹת."); mkLater(0.2, mkActionsBack); return; }
  mkISay(mkWorkLine("cashBack")); mkActions([]); sc.step = "giving";
  mkLater(1.3, () => {
    if (mk.scene !== sc) return;
    if (sc.given !== sc.paidWith - sc.total) {
      const more = sc.given < sc.paidWith - sc.total;
      mkWorkOops(sc); mkSay(mkWorkLine("cashWrong"), "angry"); sc.step = "change"; sc.given = 0; mkCashDrawer(sc);
      mkHintIn(more ? "❌ Not enough change. Count again." : "❌ Too much change. Count again.", more ? "❌ פָּחוֹת מִדַּי עֹדֶף. סוֹפְרִים שׁוּב." : "❌ יוֹתֵר מִדַּי עֹדֶף. סוֹפְרִים שׁוּב.");
      return;
    }
    document.getElementById("mk-goods").replaceChildren();
    const tip = sc.roundOops ? 0 : Math.max(1, Math.round(mkLocal(MK_WORK.tip) * 0.5));
    playSound("correct", 0.6);
    if (tip) { sc.tips += tip; mkSay(mkWorkLine("custTip", { price: tip }), "laugh"); mkFloat(`💵 +${mkDigits(tip)}`); mkHintIn(`💵 Exactly right! A tip: ${mkDigits(tip)}.`, `💵 בְּדִיּוּק! טִיפּ: ${mkDigits(tip)}.`); }
    else { mkSay(mkWorkLine("w_bye"), "happy"); mkHintIn("✅ That's the right change.", "✅ זֶה הָעֹדֶף הַנָּכוֹן."); }
    mkWorkRoundDone(sc, 2.6);
  });
}
function mkDrawCashScene(ctx, W, H, now) {
  const sc = mk.scene, P = sc.place, C = MK_COUNTRIES[mk.country];
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, P.wall[0]); g.addColorStop(1, P.wall[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = mkmMix(P.tile, "#ffffff", 0.35); ctx.fillRect(0, H * 0.56, W, H * 0.44);
  mkWorkPortrait(ctx, W, H, now, W * 0.66, H * 0.46);
  const w = ctx.createLinearGradient(0, H * 0.78, 0, H); w.addColorStop(0, "#a8744c"); w.addColorStop(1, "#7a4c2c"); ctx.fillStyle = w; ctx.fillRect(0, H * 0.78, W, H * 0.22);
  if (!sc.bill) return;
  // the till, with the bill on its screen
  const x = W * 0.03, y = H * 0.2, bw = W * 0.4, bh = H * 0.5, fs = Math.max(10, Math.min(bw / 12, bh / 7.5));
  ctx.fillStyle = "#30363c"; mkRoundRect(ctx, x, y, bw, bh, 10); ctx.fill(); ctx.fillRect(x + bw * 0.35, y + bh, bw * 0.3, H * 0.06);
  ctx.fillStyle = "#4a525a"; mkRoundRect(ctx, x - W * 0.01, H * 0.74, bw + W * 0.02, H * 0.16, 8); ctx.fill();
  ctx.fillStyle = "#e9f7ec"; mkRoundRect(ctx, x + 7, y + 7, bw - 14, bh - 14, 6); ctx.fill();
  ctx.textBaseline = "middle"; const rtl = mkRtl();
  const row = (name, price, i, bold) => { const ry = y + bh * 0.16 + i * fs * 1.5; ctx.fillStyle = bold ? "#0b5d2a" : "#2b3a30"; ctx.font = `${bold ? 800 : 500} ${Math.round(fs * (bold ? 1.2 : 1))}px Rubik, "Segoe UI", sans-serif`; ctx.direction = rtl ? "rtl" : "ltr"; ctx.textAlign = rtl ? "right" : "left"; ctx.fillText(name.length > 15 ? name.slice(0, 14) + "…" : name, rtl ? x + bw - 14 : x + 14, ry); ctx.direction = "ltr"; ctx.textAlign = rtl ? "left" : "right"; ctx.fillText(price, rtl ? x + 14 : x + bw - 14, ry); };
  const short = (v) => (C.before ? `${C.symbol}${v}` : `${v} ${C.symbol}`);
  sc.bill.forEach((d, i) => row(d.t, short(d.price), i));
  ctx.fillStyle = "#2b3a30"; ctx.fillRect(x + 14, y + bh * 0.16 + (sc.bill.length - 0.45) * fs * 1.5, bw - 28, 1.5);
  row("=", short(sc.total), sc.bill.length + 0.15, true);
  if (sc.paidWith) { ctx.fillStyle = "#7fb58a"; mkRoundRect(ctx, W * 0.58, H * 0.82, W * 0.2, H * 0.12, 5); ctx.fill(); ctx.strokeStyle = "#3f7d4f"; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = "#123d1f"; ctx.font = `800 ${Math.round(H * 0.06)}px Rubik, sans-serif`; ctx.textAlign = "center"; ctx.fillText(short(sc.paidWith), W * 0.68, H * 0.885); }
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic"; ctx.direction = "inherit";
}

// ---------- 🎩 The shift manager ----------

// The people who work here (their gender decides how Hebrew talks to them), and what happens: who fixes it, what somebody
// says ([line, translation]), what to tell the worker.
const MK_CREW = {
  dish: { g: "m", age: "teen", skin: "s4", hair: "curly", hairColor: "black", beard: "none", hat: "none", glasses: false, shirt: "#8ecae6", apron: "#457b9d", extra: "none" },
  wait: { g: "f", age: "adult", skin: "s2", hair: "ponytail", hairColor: "brown", beard: "none", hat: "none", glasses: false, shirt: "#ffffff", apron: "#2b2b2b", extra: "none" },
  cook: { g: "m", age: "adult", skin: "s3", hair: "short", hairColor: "black", beard: "mustache", hat: "none", glasses: false, shirt: "#ffffff", apron: "#ffffff", extra: "none" },
  cash: { g: "f", age: "adult", skin: "s5", hair: "bun", hairColor: "black", beard: "none", hat: "none", glasses: true, shirt: "#e9c46a", apron: null, extra: "none" },
  deliver: { g: "m", age: "teen", skin: "s2", hair: "short", hairColor: "blond", beard: "none", hat: "cap", glasses: false, shirt: "#f58220", apron: null, extra: "none" },
};
const MK_BOSS_TROUBLE = [
  { who: "dish", icon: "🍽️", say: { he: ["אֵין יוֹתֵר צַלָּחוֹת נְקִיּוֹת!", "There are no more clean plates!"], es: ["¡Ya no hay platos limpios!", "There are no more clean plates!"], en: ["There are no clean plates left!", "אין יותר צלחות נקיות!"], de: ["Es gibt keine sauberen Teller mehr!", "אין יותר צלחות נקיות!"] },
    tell: { he: ["תִּשְׁטֹף אֶת הַצַּלָּחוֹת, בְּבַקָּשָׁה!", "Wash the plates, please!"], es: ["¡Lava los platos, por favor!", "Wash the plates, please!"], en: ["Wash the plates, please!", "לשטוף את הצלחות, בבקשה!"], de: ["Spül bitte die Teller!", "לשטוף את הצלחות, בבקשה!"] } },
  { who: "dish", icon: "💧", say: { he: ["זְהִירוּת! יֵשׁ מַיִם עַל הָרִצְפָּה בַּמִּטְבָּח.", "Careful! There's water on the kitchen floor."], es: ["¡Cuidado! Hay agua en el piso de la cocina.", "Careful! There's water on the kitchen floor."], en: ["Careful! There's water on the kitchen floor.", "זהירות! יש מים על הרצפה במטבח."], de: ["Vorsicht! In der Küche ist Wasser auf dem Boden.", "זהירות! יש מים על הרצפה במטבח."] },
    tell: { he: ["תְּנַקֶּה אֶת הָרִצְפָּה, בְּבַקָּשָׁה!", "Clean the floor, please!"], es: ["¡Limpia el piso, por favor!", "Clean the floor, please!"], en: ["Clean the floor, please!", "לנקות את הרצפה, בבקשה!"], de: ["Wisch bitte den Boden!", "לנקות את הרצפה, בבקשה!"] } },
  { who: "wait", icon: "🙋", say: { he: ["אֲנַחְנוּ מְחַכִּים כְּבָר עֶשֶׂר דַּקּוֹת! אֶפְשָׁר לְהַזְמִין?", "We've been waiting for ten minutes! Can we order?"], es: ["¡Llevamos diez minutos esperando! ¿Podemos pedir?", "We've been waiting for ten minutes! Can we order?"], en: ["We've been waiting for ten minutes! Can we order?", "אנחנו מחכים כבר עשר דקות! אפשר להזמין?"], de: ["Wir warten schon zehn Minuten! Können wir bestellen?", "אנחנו מחכים כבר עשר דקות! אפשר להזמין?"] },
    tell: { he: ["תִּקְחִי אֶת הַהַזְמָנָה שֶׁלָּהֶם, בְּבַקָּשָׁה!", "Take their order, please!"], es: ["¡Toma su orden, por favor!", "Take their order, please!"], en: ["Take their order, please!", "לקחת את ההזמנה שלהם, בבקשה!"], de: ["Nimm bitte ihre Bestellung auf!", "לקחת את ההזמנה שלהם, בבקשה!"] } },
  { who: "wait", icon: "🍲", say: { he: ["הָאֹכֶל מוּכָן, וְאַף אֶחָד לֹא לוֹקֵחַ אוֹתוֹ לַשֻּׁלְחָן!", "The food is ready, and nobody is taking it to the table!"], es: ["¡La comida está lista y nadie la lleva a la mesa!", "The food is ready, and nobody is taking it to the table!"], en: ["The food is ready, and nobody is taking it to the table!", "האוכל מוכן, ואף אחד לא לוקח אותו לשולחן!"], de: ["Das Essen ist fertig, und niemand bringt es an den Tisch!", "האוכל מוכן, ואף אחד לא לוקח אותו לשולחן!"] },
    tell: { he: ["תָּבִיאִי אֶת הָאֹכֶל לַשֻּׁלְחָן, בְּבַקָּשָׁה!", "Bring the food to the table, please!"], es: ["¡Lleva la comida a la mesa, por favor!", "Bring the food to the table, please!"], en: ["Bring the food to the table, please!", "להביא את האוכל לשולחן, בבקשה!"], de: ["Bring bitte das Essen an den Tisch!", "להביא את האוכל לשולחן, בבקשה!"] } },
  { who: "cook", icon: "🍳", say: { he: ["יֵשׁ חָמֵשׁ הַזְמָנוֹת, וְהַמַּחֲבַת רֵיקָה!", "There are five orders, and the pan is empty!"], es: ["¡Hay cinco órdenes y la sartén está vacía!", "There are five orders, and the pan is empty!"], en: ["There are five orders, and the pan is empty!", "יש חמש הזמנות, והמחבת ריקה!"], de: ["Es gibt fünf Bestellungen, und die Pfanne ist leer!", "יש חמש הזמנות, והמחבת ריקה!"] },
    tell: { he: ["תַּתְחִיל לְבַשֵּׁל, בְּבַקָּשָׁה!", "Start cooking, please!"], es: ["¡Empieza a cocinar, por favor!", "Start cooking, please!"], en: ["Start cooking, please!", "להתחיל לבשל, בבקשה!"], de: ["Fang bitte an zu kochen!", "להתחיל לבשל, בבקשה!"] } },
  { who: "cash", icon: "🧾", say: { he: ["סִיַּמְנוּ לֶאֱכֹל. אֶפְשָׁר לְשַׁלֵּם?", "We've finished eating. Can we pay?"], es: ["Ya terminamos de comer. ¿Podemos pagar?", "We've finished eating. Can we pay?"], en: ["We've finished eating. Can we pay?", "סיימנו לאכול. אפשר לשלם?"], de: ["Wir sind fertig mit dem Essen. Können wir zahlen?", "סיימנו לאכול. אפשר לשלם?"] },
    tell: { he: ["תָּכִינִי לָהֶם חֶשְׁבּוֹן, בְּבַקָּשָׁה!", "Get their bill ready, please!"], es: ["¡Prepárales la cuenta, por favor!", "Get their bill ready, please!"], en: ["Get their bill ready, please!", "להכין להם חשבון, בבקשה!"], de: ["Mach bitte die Rechnung fertig!", "להכין להם חשבון, בבקשה!"] } },
  { who: "deliver", icon: "📞", say: { he: ["הָלוֹ? אֲנִי בַּבַּיִת. אֶפְשָׁר לְקַבֵּל אֶת הָאֹכֶל לְכָאן?", "Hello? I'm at home. Can I get the food here?"], es: ["¿Bueno? Estoy en casa. ¿Me pueden traer la comida aquí?", "Hello? I'm at home. Can you bring me the food here?"], en: ["Hello? I'm at home. Can you bring the food here?", "הלו? אני בבית. אפשר לקבל את האוכל לכאן?"], de: ["Hallo? Ich bin zu Hause. Können Sie mir das Essen herbringen?", "הלו? אני בבית. אפשר לקבל את האוכל לכאן?"] },
    tell: { he: ["תִּקַּח אֶת הָאֹכֶל לַבַּיִת שֶׁל הַלָּקוֹחַ, בְּבַקָּשָׁה!", "Take the food to the customer's house, please!"], es: ["¡Lleva la comida a la casa del cliente, por favor!", "Take the food to the customer's house, please!"], en: ["Take the food to the customer's house, please!", "לקחת את האוכל לבית של הלקוח, בבקשה!"], de: ["Bring bitte das Essen zum Kunden nach Hause!", "לקחת את האוכל לבית של הלקוח, בבקשה!"] } },
];
function mkBossLine(rows) { const L = rows[mkLang()] || rows.en; return { t: L[0], n: L[1] }; }
function mkBossRound(sc) {
  if (!sc.troubles || !sc.troubles.length) sc.troubles = shuffle(MK_BOSS_TROUBLE.slice());
  const T = sc.trouble = sc.troubles.pop();
  if (T.who === "dish" || T.who === "cook" || T.icon === "🍲") sc.person = sc.owner; else mkCashGuest(sc);
  sc.enterAt = performance.now(); sc.step = "who"; sc.crew = null;
  mkSay(mkBossLine(T.say), "think");
  const fem = (id) => MK_CREW[id].g === "f", G = mkGlossLang() || mkLang();
  mkWorkCards(shuffle(Object.keys(MK_CREW)).map((id) => { const j = mkJob(id); return { id, item: { id: `job-${id}`, emoji: j.icon, n: j.name.en[0] }, name: { t: mkJobCardName(j, mkLang(), fem(id)), n: mkJobCardName(j, G, fem(id)) } }; }), (e, card) => {
    if (sc.step !== "who") return;
    const id = e.id;
    if (id !== T.who) { mkWorkOops(sc); mkWorkShake(card); mkSay(mkWorkLine("bossNotMe"), "think"); return; }
    playSound("correct", 0.5); sc.step = "tell";
    document.getElementById("mk-goods").replaceChildren();
    sc.person = { id: `crew-${id}`, look: MK_CREW[id], name: ["…", "…"] }; sc.enterAt = performance.now();
    mkSay(mkWorkLine("bossYes"), "happy");
    mkBossTell(sc);
  });
  document.getElementById("mk-goods").classList.add("mk-tight"); // (all five fit a phone)
  mkBossActs(sc);
  mkHintIn(`${T.icon} What happened? Tap the worker who can help.`, `${T.icon} מָה קָרָה? לוֹחֲצִים עַל מִי שֶׁיָּכוֹל לַעֲזֹר.`);
}
function mkBossActs(sc) {
  mkActions([{ english: "🔁 Say it again", hebrew: "🔁 עוֹד פַּעַם", cls: "mk-quiet", go: () => { mkSay(mkBossLine(sc.trouble.say), "think"); mkLater(0.3, mkActionsBack); } }, mkWorkStopAct(sc)]);
}
function mkBossTell(sc) {
  const T = sc.trouble, right = mkBossLine(T.tell);
  const wrong = shuffle(MK_BOSS_TROUBLE.filter((q) => q !== T)).slice(0, 2).map((q) => mkBossLine(q.tell));
  mkActions([...shuffle([{ line: right, ok: true }, ...wrong.map((line) => ({ line }))]).map((o) => ({ line: o.line, noGloss: sc.level >= 2, go: () => {
    mkActions([]); mkISay(o.line);
    mkLater(1.5, () => {
      if (mk.scene !== sc) return;
      if (!o.ok) { mkWorkOops(sc); mkSay(mkWorkLine("bossHuh"), "think"); mkLater(1.6, () => { if (mk.scene === sc) mkBossTell(sc); }); return; }
      playSound("correct", 0.6); mkSay(mkWorkLine("bossNow"), "laugh"); mkFloat("🎩 ✓");
      mkWorkRoundDone(sc, 1.9);
    });
  } })), mkWorkStopAct(sc)]);
  mkHintIn(`${T.icon} Tell them what to do.`, `${T.icon} אוֹמְרִים לָהֶם מָה לַעֲשׂוֹת.`);
}
function mkDrawBossScene(ctx, W, H, now) {
  const sc = mk.scene, P = sc.place;
  mkDrawKitchenBack(ctx, W, H, P, true);
  mkWorkPortrait(ctx, W, H, now, W * 0.5, H * 0.45);
  mkDrawKitchenCounter(ctx, W, H);
  if (sc.trouble) { ctx.font = `${Math.round(H * 0.15)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#000"; ctx.fillText(sc.trouble.icon, W * 0.16, H * 0.87 + Math.sin(now / 250) * 3); ctx.fillText("🎩", W * 0.85, H * 0.88); ctx.textAlign = "start"; ctx.textBaseline = "alphabetic"; }
}

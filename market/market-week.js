// market-week.js — MARKET TRADERS 3: the days of the week, and FRIDAY (Daniel 2026-12-23: "it could also say whenever
// it's friday and friday could be special because all of the people talk about friday").
//   • The clock (market-life.js mkShowClock) shows the weekday in the learning language. Day 1 of a new game is a
//     Wednesday, so the first Friday comes soon (day 3, then day 10, 17…).
//   • On Friday: a toast when it starts, the traders greet you with Friday lines (Shabbat shalom! / ¡Ya es viernes! /
//     TGIF! / Freitag ist Fischtag!), the people you chat with talk about it, the crowd is bigger and says Friday things
//     in speech bubbles on the map, and customers come to my stall faster.

// ---------- The weekday ----------

// 0 = Sunday … 5 = Friday, 6 = Saturday. Day 1 is a Wednesday.
function mkWeekday(day) { return (((day || mkDay()) - 1 + 3) % 7 + 7) % 7; }
function mkIsFriday() { return mkWeekday() === 5; }

const MK_WEEKDAYS = {
  he: ["יוֹם רִאשׁוֹן", "יוֹם שֵׁנִי", "יוֹם שְׁלִישִׁי", "יוֹם רְבִיעִי", "יוֹם חֲמִישִׁי", "יוֹם שִׁשִּׁי", "שַׁבָּת"],
  es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  de: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
};
// The weekday for the clock ("🎉 viernes" on Friday; "🕯️ יוֹם שִׁשִּׁי" in Jerusalem).
function mkWeekdayText() {
  const names = MK_WEEKDAYS[mkLang()] || MK_WEEKDAYS.en;
  const w = mkWeekday();
  return (w === 5 ? (mk.country === "il" ? "🕯️ " : "🎉 ") : "") + names[w];
}

// ---------- What people say on Friday ----------
// [learning language, translation (the course's other language), feminine "you" form, its translation]

const MK_FRIDAY = {
  il: {
    hello: [
      ["שַׁבַּת שָׁלוֹם! הַיּוֹם יוֹם שִׁשִּׁי, וְכָל יְרוּשָׁלַיִם בַּשּׁוּק.", "Shabbat shalom! Today is Friday, and all of Jerusalem is at the shuk."],
      ["יוֹם שִׁשִּׁי! עוֹד מְעַט שַׁבָּת, צָרִיךְ לִמְכֹּר הַכֹּל לִפְנֵי הַצָּהֳרַיִם.", "Friday! Shabbat is almost here, everything has to be sold before noon."],
      ["שַׁבַּת שָׁלוֹם, שַׁבַּת שָׁלוֹם! כְּבָר קָנִיתָ חַלָּה?", "Shabbat shalom, Shabbat shalom! Did you buy challah yet?", "שַׁבַּת שָׁלוֹם, שַׁבַּת שָׁלוֹם! כְּבָר קָנִית חַלָּה?"],
      ["אֵיזֶה בַּלָּגָן! בְּיוֹם שִׁשִּׁי כֻּלָּם קוֹנִים בְּבַת אַחַת.", "What chaos! On Friday everyone buys at the same time."],
      ["הַיּוֹם יוֹם שִׁשִּׁי! מָה עוֹשִׂים בְּשַׁבָּת?", "Today is Friday! What are you doing on Shabbat?"],
      ["שַׁבַּת שָׁלוֹם! תִּקְנֶה פְּרָחִים לְשַׁבָּת, זֶה מְשַׂמֵּחַ אֶת הַבַּיִת.", "Shabbat shalom! Buy flowers for Shabbat, it makes the home happy.", "שַׁבַּת שָׁלוֹם! תִּקְנִי פְּרָחִים לְשַׁבָּת, זֶה מְשַׂמֵּחַ אֶת הַבַּיִת."],
      ["יוֹם שִׁשִּׁי! הָרֵיחַ שֶׁל הַחַלּוֹת מַגִּיעַ עַד לְכָאן.", "Friday! The smell of the challahs reaches all the way here."],
      ["שַׁבַּת שָׁלוֹם! בְּעוֹד כַּמָּה שָׁעוֹת הַשּׁוּק נִסְגָּר.", "Shabbat shalom! In a few hours the shuk closes."],
    ],
    chat: [
      ["בְּלֵיל שַׁבָּת אֲנַחְנוּ אוֹכְלִים אֵצֶל סַבְתָּא. הִיא מְבַשֶּׁלֶת כָּל הַיּוֹם!", "On Friday night we eat at Grandma's. She cooks all day!"],
      ["בְּיוֹם שִׁשִּׁי בַּבֹּקֶר כֻּלָּם שׁוֹתִים קָפֶה וְקוֹרְאִים עִתּוֹן.", "On Friday morning everyone drinks coffee and reads the newspaper."],
      ["לִפְנֵי שַׁבָּת הָאוֹטוֹבּוּסִים מַפְסִיקִים לִנְסֹעַ. צָרִיךְ לְהַסְפִּיק!", "Before Shabbat the buses stop running. You have to make it in time!"],
      ["הַיּוֹם יוֹם שִׁשִּׁי! מָחָר לֹא עוֹבְדִים.", "Today is Friday! Tomorrow nobody works."],
      ["בְּשִׁשִּׁי בָּעֶרֶב מַדְלִיקִים נֵרוֹת וְאוֹכְלִים חַלָּה.", "On Friday evening we light candles and eat challah."],
    ],
    crowd: [
      ["שַׁבַּת שָׁלוֹם!", "Shabbat shalom!"],
      ["יֵשׁ עוֹד חַלּוֹת?", "Any challahs left?"],
      ["צָרִיךְ פְּרָחִים לְשַׁבָּת!", "We need flowers for Shabbat!"],
      ["יוֹם שִׁשִּׁי, אֵיזֶה עֹמֶס!", "Friday, so crowded!"],
      ["מַהֵר, הַשּׁוּק נִסְגָּר!", "Hurry, the shuk is closing!"],
      ["מָה מְבַשְּׁלִים לְשַׁבָּת?", "What are we cooking for Shabbat?"],
      ["שַׁבָּת שְׁלוֹם וּמְבֹרָךְ!", "A peaceful and blessed Shabbat!"],
      ["עוֹד שְׁנֵי קִילוֹ עַגְבָנִיּוֹת!", "Two more kilos of tomatoes!"],
    ],
  },
  mx: {
    hello: [
      ["¡Por fin es viernes! ¿Qué va a llevar hoy?", "Finally it's Friday! What will you take today?"],
      ["¡Viernes, viernes! Hoy el mercado está lleno.", "Friday, Friday! Today the market is packed."],
      ["¡Feliz viernes! ¿Tiene planes para el fin de semana?", "Happy Friday! Do you have plans for the weekend?"],
      ["¡Ya es viernes! Mañana descanso un poquito.", "It's Friday already! Tomorrow I rest a little."],
      ["¡Viernes! Hoy todos compran para la fiesta del sábado.", "Friday! Today everyone shops for Saturday's party."],
      ["¡Ya es viernes y el cuerpo lo sabe!", "It's Friday and the body knows it!"],
    ],
    chat: [
      ["Los viernes en la noche vamos a bailar a la plaza.", "On Friday nights we go dancing in the plaza."],
      ["Los viernes hay tamales en casa de mi tía.", "On Fridays there are tamales at my aunt's house."],
      ["¡Ya es viernes y el cuerpo lo sabe!", "It's Friday and the body knows it!"],
      ["El viernes es el mejor día de la semana.", "Friday is the best day of the week."],
    ],
    crowd: [
      ["¡Ya es viernes!", "It's Friday!"],
      ["¡Feliz viernes!", "Happy Friday!"],
      ["¿Hay más tortillas?", "Are there more tortillas?"],
      ["¡Qué lleno está!", "It's so crowded!"],
      ["¡A bailar esta noche!", "Dancing tonight!"],
      ["¡Viernes de tacos!", "Taco Friday!"],
    ],
  },
  us: {
    hello: [
      ["Happy Friday! The whole town is out today.", "שישי שמח! כל העיר בחוץ היום."],
      ["TGIF! What can I get you?", "תודה לאל שזה שישי! מה אפשר להביא לך?"],
      ["It's Friday! Got any big weekend plans?", "היום שישי! יש לך תוכניות גדולות לסוף השבוע?"],
      ["Friday at last! Everyone's shopping for the weekend.", "סוף סוף שישי! כולם קונים לסוף השבוע."],
      ["Happy Friday! I'm closing early for the game tonight.", "שישי שמח! אני סוגר מוקדם בשביל המשחק הערב."],
    ],
    chat: [
      ["Friday night is pizza night at our house.", "שישי בערב זה ערב פיצה אצלנו בבית."],
      ["There's a high school football game tonight. The whole town goes!", "יש הערב משחק פוטבול של התיכון. כל העיר הולכת!"],
      ["Thank goodness it's Friday. What a week!", "תודה לאל שזה שישי. איזה שבוע!"],
      ["On Fridays the farmers bring the freshest stuff.", "בימי שישי החקלאים מביאים את הדברים הכי טריים."],
    ],
    crowd: [
      ["TGIF!", "תודה לאל שזה שישי!"],
      ["Happy Friday!", "שישי שמח!"],
      ["Pizza night tonight!", "הערב ערב פיצה!"],
      ["Weekend, here we come!", "סוף שבוע, אנחנו באים!"],
      ["Going to the game tonight?", "הולכים הערב למשחק?"],
      ["So crowded today!", "כל כך צפוף היום!"],
    ],
  },
  de: {
    hello: [
      ["Endlich Freitag! Was darf's sein?", "סוף סוף שישי! מה תרצה?"],
      ["Schönen Freitag! Heute ist der Markt richtig voll.", "שישי נעים! היום השוק ממש מלא."],
      ["Freitag! Schon Pläne fürs Wochenende?", "שישי! כבר יש תוכניות לסוף השבוע?"],
      ["Es ist Freitag! Freitag ist Fischtag!", "היום שישי! שישי הוא יום הדגים!"],
      ["Freitag, endlich! Bald ist Feierabend.", "שישי, סוף סוף! עוד מעט נגמר יום העבודה."],
    ],
    chat: [
      ["Freitag ist bei uns Fischtag, wie bei Oma.", "שישי הוא אצלנו יום דגים, כמו אצל סבתא."],
      ["Am Freitagabend gehen wir in die Kneipe.", "בשישי בערב אנחנו הולכים לפאב."],
      ["Endlich Wochenende! Na ja, fast.", "סוף סוף סוף שבוע! טוב, כמעט."],
      ["Am Freitag ist der Markt immer am vollsten.", "בשישי השוק תמיד הכי מלא."],
    ],
    crowd: [
      ["Endlich Freitag!", "סוף סוף שישי!"],
      ["Schönes Wochenende!", "סוף שבוע נעים!"],
      ["Freitag ist Fischtag!", "שישי הוא יום הדגים!"],
      ["So voll heute!", "כל כך מלא היום!"],
      ["Gleich Feierabend!", "עוד רגע נגמרת העבודה!"],
      ["Noch ein Brötchen, bitte!", "עוד לחמנייה אחת, בבקשה!"],
    ],
  },
};
function mkFridayLines(kind) { return ((MK_FRIDAY[mk.country] || {})[kind]) || []; }

// A trader's hello on Friday (most of the time): a Friday line instead of the usual one.
function mkFridayHello() {
  if (!mkIsFriday() || Math.random() > 0.8) return null;
  const line = mkPick(mkFridayLines("hello"));
  return line ? mkFill(line, {}) : null;
}
// The people I chat with: on Friday they start with Friday things.
function mkFridayChat(lines) {
  if (!mkIsFriday()) return lines;
  return [...shuffle([...mkFridayLines("chat")]).slice(0, 2), ...lines];
}
// More people in the streets on Friday, and customers come faster.
function mkFridayCrowd() { return mkIsFriday() ? 1.7 : 1; }
function mkFridayWait() { return mkIsFriday() ? 0.65 : 1; }

// ---------- The Friday toast (once a Friday) ----------

function mkFridayCheck() {
  if (!mkIsFriday() || !mk.zone || mk.scene || mk.busy) return;
  const s = mkSave();
  if (s.fridayTold === mkDay()) return;
  s.fridayTold = mkDay();
  mkStore();
  if (mk.country === "il") showToast("🕯️ It's Friday! Shabbat starts tonight, so the shuk is packed. Everyone is talking about it!", "🕯️ יוֹם שִׁשִּׁי! הָעֶרֶב נִכְנֶסֶת שַׁבָּת, וְהַשּׁוּק מָלֵא. כֻּלָּם מְדַבְּרִים עַל זֶה!");
  else showToast("🎉 It's Friday! The weekend is almost here, so the market is packed. Everyone is talking about it!", "🎉 יוֹם שִׁשִּׁי! סוֹף הַשָּׁבוּעַ כִּמְעַט כָּאן, וְהַשּׁוּק מָלֵא. כֻּלָּם מְדַבְּרִים עַל זֶה!");
  playSound("ready", 0.7);
}

// ---------- Speech bubbles over the crowd (Friday) ----------

function mkWeekTick(dt) {
  mkFridayCheck();
  if (!mkIsFriday() || !mk.zone) { mk.chatter = []; return; }
  mk.chatter = (mk.chatter || []).filter((b) => (b.age += dt) && (b.left -= dt) > 0 && mk.crowd.includes(b.w));
  mk.chatterNext = (mk.chatterNext || 0) - dt;
  if (mk.chatterNext > 0 || mk.chatter.length >= 3 || !mk.crowd.length) return;
  mk.chatterNext = 1.6 + Math.random() * 2.2;
  const free = mk.crowd.filter((w) => !mk.chatter.some((b) => b.w === w));
  const w = mkPick(free);
  const line = mkPick(mkFridayLines("crowd"));
  if (w && line) mk.chatter.push({ w, line: mkFill(line, {}), left: 3.2, age: 0 });
}

function mkDrawWeekOver(ctx) {
  if (!mk.chatter || !mk.chatter.length) return;
  const t = MK.tile;
  const gloss = mkGlossLang();
  for (const b of mk.chatter) {
    const pop = Math.min(1, b.age * 6), fade = Math.min(1, b.left / 0.4);
    const x = b.w.x, y = b.w.y - t * 1.25;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(x, y); ctx.scale(pop, pop);
    const big = Math.round(t * 0.24), small = Math.round(t * 0.16);
    ctx.font = `800 ${big}px Rubik, sans-serif`;
    ctx.direction = mkRtl() ? "rtl" : "ltr";
    const w1 = ctx.measureText(b.line.t).width;
    ctx.font = `600 ${small}px Rubik, sans-serif`; ctx.direction = gloss === "he" ? "rtl" : "ltr";
    const showGloss = gloss && b.line.n && b.line.n !== b.line.t;
    const w2 = showGloss ? ctx.measureText(b.line.n).width : 0;
    const w = Math.max(w1, w2) + t * 0.3, h = big + (showGloss ? small + 4 : 0) + t * 0.2;
    ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.strokeStyle = mk.country === "il" ? "#2a5d8a" : "#c0392b"; ctx.lineWidth = 2;
    mkRoundRect(ctx, -w / 2, -h, w, h, t * 0.16); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-t * 0.1, -1); ctx.lineTo(0, t * 0.16); ctx.lineTo(t * 0.1, -1); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-t * 0.1, 0); ctx.lineTo(0, t * 0.16); ctx.lineTo(t * 0.1, 0); ctx.stroke();
    ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillStyle = "#1d2a33";
    ctx.font = `800 ${big}px Rubik, sans-serif`; ctx.direction = mkRtl() ? "rtl" : "ltr";
    ctx.fillText(b.line.t, 0, -h + t * 0.1);
    if (showGloss) { ctx.font = `600 ${small}px Rubik, sans-serif`; ctx.direction = gloss === "he" ? "rtl" : "ltr"; ctx.fillStyle = "#5a6670"; ctx.fillText(b.line.n, 0, -h + t * 0.1 + big + 3); }
    ctx.restore();
  }
  ctx.textBaseline = "alphabetic"; ctx.textAlign = "start"; ctx.direction = "ltr";
}

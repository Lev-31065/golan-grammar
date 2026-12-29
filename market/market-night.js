// market-night.js — MARKET TRADERS: NIGHT LIFE (Daniel 2026-12-23: "Add a lot of night life that happens once it's
// dark, on some days.")
//
// On about half of the nights (never two quiet nights in a row) every place comes alive from 19:30 to 2:00:
//   • Jerusalem: the shuk turns into a party (string lights, a band, a DJ, dancing, bar tables, a pita stand);
//     Agripas & Nachlaot get café tables, street musicians and people on the steps; the Old City has an oud
//     player, lanterns and a light show on the Tower of David; a campfire in the forest; stargazing at the Dead Sea;
//     a drum circle and a fire juggler on Jaffa beach.
//   • Mexico City: mariachis, papel picado, tacos al pastor, a street party; Seattle: buskers, food trucks, jazz;
//     Berlin: karaoke at the Mauerpark, a DJ and the Späti crowd in Kreuzberg; and campfires / bonfires everywhere.
//   • MUSIC: when you're near the band you hear a little loop made with code (sound.js `tone` / `noise`): louder the
//     closer you are, silent farther than MK_NIGHT.musicRange squares.
//   • TAPS: tap a musician = give a tip (they thank you in the language you learn); tap the dancers = dance with
//     them; tap people at tables, at the fire, the food stand or the telescope = they say something.
//
// market-game.js calls (the "contracts"):
//   mkPartyTonight() / mkPartyNow()       is tonight a party night here? is the party on right now?
//   mkNightSprites(sprites, ctx)          the night people and things (sorted with everyone else by their feet)
//   mkDrawNightOver(ctx, z, view)         what glows on top of the darkness: lights, fire, the light show, bubbles
//   mkNightTick(dt)                       every frame: music, the "party tonight!" message, dancing
//   mkNightTap(wx, wy)                    a tap on the map (map units): true = it was for the night life
//   mkNightMe()                           while I dance: { dy, step, dir } for my own drawing (or null)
//   mkNightSpots()                        the party's places in this zone, for the mini map: [{ x, y, icon }] (squares)

// ---------- Settings ----------

const MK_NIGHT = {
  start: 19.5,          // the party starts at 19:30 (game time)…
  end: 2,               // …and ends at 2:00 at night
  fade: 0.4,            // hours to fade in at the start and out at the end
  againChance: 0.2,     // after a party night, the chance of ANOTHER party night (after a quiet night there's always one)
  musicRange: 8,        // squares: farther than this from the band = no music
  musicVolume: 0.07,    // the loudest the band plays (right next to it). Keep it soft: ≲ 0.1
  tip: { il: 5, mx: 20, us: 1, de: 1 },   // one tip, in the country's money
  danceSeconds: 7,      // how long I dance when I tap the dancers
  bubbleSeconds: 4.5,   // how long a speech bubble stays
  personHeight: 0.92,   // night people's height (in squares)
};

// ---------- Which nights are party nights ----------

// The evening a moment belongs to: after midnight (before 6:00) it's still the evening before.
function mkNightEvening() { return mkHour() < 6 ? mkDay() - 1 : mkDay(); }

// Party nights, worked out once per country from day 1 on (always the same for the same day):
// day 1 is a party (so a new player sees it on the first evening); after a quiet night there's always a party.
const mkNightDays = {};
function mkNightPartyOn(day) {
  if (day < 1) return false;
  const list = mkNightDays[mk.country] || (mkNightDays[mk.country] = [false, true]);
  for (let d = list.length; d <= day; d++) {
    const r = mkRand(`night-${mk.country}-${d}`); r();
    list[d] = !list[d - 1] || r() < MK_NIGHT.againChance;
  }
  return list[day];
}
function mkPartyTonight() { return mkNightPartyOn(mkNightEvening()); }

// How much of the party is showing: 0 (none) … 1 (all of it), fading in at the start and out at the end.
function mkNightFade() {
  const h = mkHour();
  const since = h >= 12 ? h - MK_NIGHT.start : h + 24 - MK_NIGHT.start; // hours since the party started
  const length = MK_NIGHT.end + 24 - MK_NIGHT.start;
  if (since < 0 || since > length) return 0;
  const evening = h >= 12 ? mkDay() : mkDay() - 1;
  if (!mkNightPartyOn(evening)) return 0;
  return Math.max(0, Math.min(1, since / MK_NIGHT.fade, (length - since) / MK_NIGHT.fade));
}
function mkPartyNow() { return Boolean(mk.zone) && mkNightFade() > 0; }

// ---------- What people say (in the language you learn; the translation small under it) ----------
// he = Hebrew (heF = to a girl), en = English, es = Spanish, de = German.

const MK_NIGHT_LINES = {
  thanks: [
    { he: "תּוֹדָה רַבָּה! אַתָּה מַלְאָךְ!", heF: "תּוֹדָה רַבָּה! אַתְּ מַלְאָךְ!", en: "Thank you so much! You're an angel!", es: "¡Muchas gracias! ¡Eres un ángel!", de: "Vielen Dank! Du bist ein Engel!" },
    { he: "תּוֹדָה! הַשִּׁיר הַבָּא בִּשְׁבִילְךָ!", heF: "תּוֹדָה! הַשִּׁיר הַבָּא בִּשְׁבִילֵךְ!", en: "Thanks! The next song is for you!", es: "¡Gracias! ¡La próxima canción es para ti!", de: "Danke! Das nächste Lied ist für dich!" },
    { he: "יֵשׁ לְךָ בַּקָּשָׁה? אֲנַחְנוּ מְנַגְּנִים הַכֹּל!", heF: "יֵשׁ לָךְ בַּקָּשָׁה? אֲנַחְנוּ מְנַגְּנִים הַכֹּל!", en: "Any song requests? We play everything!", es: "¿Quieres pedir una canción? ¡Tocamos de todo!", de: "Hast du einen Liedwunsch? Wir spielen alles!" },
    { he: "תּוֹדָה! בּוֹא לִרְקֹד אִתָּנוּ!", heF: "תּוֹדָה! בּוֹאִי לִרְקֹד אִתָּנוּ!", en: "Thank you! Come dance with us!", es: "¡Gracias! ¡Ven a bailar con nosotros!", de: "Danke! Komm, tanz mit uns!" },
  ],
  broke: [
    { he: "זֶה בְּסֵדֶר, הָעִקָּר שֶׁאַתָּה פֹּה!", heF: "זֶה בְּסֵדֶר, הָעִקָּר שֶׁאַתְּ פֹּה!", en: "That's okay, the main thing is that you're here!", es: "¡No pasa nada, lo importante es que estás aquí!", de: "Kein Problem, Hauptsache, du bist da!" },
  ],
  dance: [
    { he: "בּוֹא לִרְקֹד!", heF: "בּוֹאִי לִרְקֹד!", en: "Come dance!", es: "¡Vamos a bailar!", de: "Komm tanzen!" },
    { he: "יַאלְלָה, כֻּלָּם לָרְחָבָה!", en: "Come on, everyone on the dance floor!", es: "¡Ándale, todos a la pista!", de: "Los, alle auf die Tanzfläche!" },
    { he: "אֵיזֶה שִׁיר מַדְהִים!", en: "What an amazing song!", es: "¡Qué canción tan buena!", de: "Was für ein tolles Lied!" },
    { he: "וָאוּ, אֵיזֶה רִקּוּד!", en: "Wow, what a dance!", es: "¡Guau, qué manera de bailar!", de: "Wow, was für ein Tanz!" },
  ],
  chat: [
    { he: "עֶרֶב טוֹב! אֵיזֶה לַיְלָה יָפֶה!", en: "Good evening! What a beautiful night!", es: "¡Buenas noches! ¡Qué noche tan bonita!", de: "Guten Abend! Was für eine schöne Nacht!" },
    { he: "הַמּוּזִיקָה פֹּה מְעֻלָּה!", en: "The music here is great!", es: "¡La música aquí está buenísima!", de: "Die Musik hier ist super!" },
    { he: "שֵׁב אִתָּנוּ קְצָת!", heF: "שְׁבִי אִתָּנוּ קְצָת!", en: "Sit with us for a bit!", es: "¡Siéntate un rato con nosotros!", de: "Setz dich ein bisschen zu uns!" },
  ],
  fire: [
    { he: "בּוֹא, יֵשׁ מָקוֹם לְיַד הַמְּדוּרָה!", heF: "בּוֹאִי, יֵשׁ מָקוֹם לְיַד הַמְּדוּרָה!", en: "Come, there's room by the fire!", es: "¡Ven, hay lugar junto a la fogata!", de: "Komm, am Feuer ist noch Platz!" },
    { he: "מִי רוֹצֶה מַרְשְׁמֶלּוֹ?", en: "Who wants a marshmallow?", es: "¿Quién quiere un malvavisco?", de: "Wer will ein Marshmallow?" },
  ],
  stars: [
    { he: "תִּרְאֶה! רוֹאִים אֶת שַׁבְּתַאי וְאֶת הַטַּבָּעוֹת שֶׁלּוֹ!", heF: "תִּרְאִי! רוֹאִים אֶת שַׁבְּתַאי וְאֶת הַטַּבָּעוֹת שֶׁלּוֹ!", en: "Look! You can see Saturn and its rings!", es: "¡Mira! ¡Se ve Saturno con sus anillos!", de: "Schau! Man sieht den Saturn mit seinen Ringen!" },
    { he: "הִנֵּה שְׁבִיל הֶחָלָב!", en: "There's the Milky Way!", es: "¡Ahí está la Vía Láctea!", de: "Da ist die Milchstraße!" },
  ],
  show: [
    { he: "תִּרְאֶה אֶת הָאוֹרוֹת עַל הַחוֹמָה!", heF: "תִּרְאִי אֶת הָאוֹרוֹת עַל הַחוֹמָה!", en: "Look at the lights on the wall!", es: "¡Mira las luces en la muralla!", de: "Schau dir die Lichter an der Mauer an!" },
    { he: "אֵיזֶה יֹפִי! כָּל הַצְּבָעִים!", en: "So beautiful! All the colors!", es: "¡Qué bonito! ¡Todos los colores!", de: "Wie schön! All die Farben!" },
  ],
  juggler: [
    { he: "תּוֹדָה! תִּסְתַּכֵּל עַכְשָׁו!", heF: "תּוֹדָה! תִּסְתַּכְּלִי עַכְשָׁו!", en: "Thanks! Now watch this!", es: "¡Gracias! ¡Ahora mira esto!", de: "Danke! Jetzt pass auf!" },
  ],
  // the food stands (their own language only + the translation)
  pita: [{ he: "פִּיתָה חַמָּה עִם זַעְתָּר! יְשָׁר מֵהַטָּאבּוּן!", en: "Hot pita with za'atar! Fresh from the oven!" }, { he: "סַחְלָב חַם! מְחַמֵּם אֶת הַלֵּב!", en: "Hot sahlab! It warms your heart!" }],
  corn: [{ he: "תִּירָס חַם! מִי רוֹצֶה?", en: "Hot corn! Who wants some?" }],
  trompo: [{ es: "¡Tacos al pastor! ¡Bien calientitos!", en: "Tacos al pastor! Nice and hot!" }, { es: "¿Con piña y cilantro?", en: "With pineapple and cilantro?" }],
  elote: [{ es: "¡Elotes y esquites! ¿Con limón y chile?", en: "Corn on the cob and in a cup! With lime and chili?" }],
  churro: [{ es: "¡Churros calientitos con azúcar y canela!", en: "Hot churros with sugar and cinnamon!" }, { es: "¿Quieres uno con chocolate?", en: "Do you want one with chocolate?" }],
  truck: [{ en: "Hot noodles! Get them while they're hot!", he: "נוּדְלְס חַמִּים! קַח כָּל עוֹד הֵם חַמִּים!", heF: "נוּדְלְס חַמִּים! קְחִי כָּל עוֹד הֵם חַמִּים!" }, { en: "Want some fries with that?", he: "רוֹצֶה גַּם צִ'יפְּס?", heF: "רוֹצָה גַּם צִ'יפְּס?" }],
  grill: [{ de: "Bratwurst! Frisch vom Grill!", he: "נַקְנִיקִיָּה! טְרִיָּה מֵהַגְּרִיל!" }, { de: "Mit Senf oder Ketchup?", he: "עִם חַרְדָּל אוֹ קֶטְשׁוֹפּ?" }],
};

// The message when a party night starts (or when you arrive somewhere during one): [English, Hebrew].
const MK_NIGHT_MSG = {
  shuk: ["🎶 There's a party at the shuk tonight!", "🎶 הַלַּיְלָה יֵשׁ מְסִבָּה בַּשּׁוּק!"],
  streets: ["🎸 Music in the streets tonight!", "🎸 הַלַּיְלָה יֵשׁ מוּזִיקָה בָּרְחוֹבוֹת!"],
  oldcity: ["✨ A light show on the Tower of David tonight!", "✨ הַלַּיְלָה יֵשׁ מוֹפַע אוֹרוֹת עַל מִגְדַּל דָּוִד!"],
  forest: ["🔥 A campfire in the forest tonight!", "🔥 הַלַּיְלָה יֵשׁ מְדוּרָה בַּיַּעַר!"],
  stars: ["🔭 Stargazing at the Dead Sea tonight!", "🔭 הַלַּיְלָה מִסְתַּכְּלִים בַּכּוֹכָבִים בְּיַם הַמֶּלַח!"],
  drums: ["🥁 A drum circle on the beach tonight!", "🥁 הַלַּיְלָה יֵשׁ מַעְגַּל תּוֹפִים בַּחוֹף!"],
  mariachi: ["🎺 Mariachis at the market tonight!", "🎺 הַלַּיְלָה יֵשׁ מָרִיאָצִ'ים בַּשּׁוּק!"],
  fiesta: ["🎉 A street party in the square tonight!", "🎉 הַלַּיְלָה יֵשׁ מְסִבַּת רְחוֹב בַּכִּכָּר!"],
  pyramids: ["🔥 A campfire by the pyramids tonight!", "🔥 הַלַּיְלָה יֵשׁ מְדוּרָה לְיַד הַפִּירָמִידוֹת!"],
  bonfire: ["🔥 A bonfire on the beach tonight!", "🔥 הַלַּיְלָה יֵשׁ מְדוּרָה בַּחוֹף!"],
  buskers: ["🎸 Buskers and food trucks at the market tonight!", "🎸 הַלַּיְלָה יֵשׁ נַגָּנֵי רְחוֹב וּמַשָּׂאִיּוֹת אֹכֶל בַּשּׁוּק!"],
  jazz: ["🎷 Live music in the square tonight!", "🎷 הַלַּיְלָה יֵשׁ מוּזִיקָה חַיָּה בַּכִּכָּר!"],
  park: ["🔥 A campfire in the park tonight!", "🔥 הַלַּיְלָה יֵשׁ מְדוּרָה בַּפָּארְק!"],
  karaoke: ["🎤 Karaoke at the park tonight!", "🎤 הַלַּיְלָה יֵשׁ קָרִיּוֹקִי בַּפָּארְק!"],
  spati: ["🎧 A DJ and friends outside the Späti tonight!", "🎧 הַלַּיְלָה יֵשׁ דִּי־גֵ'יי וַחֲבֵרִים לְיַד הַקִּיּוֹסְק!"],
};

// ---------- Where everything goes (in squares; x, y = where the feet / the bottom middle are) ----------
// k: band (musicians side by side, facing you) · dj · dance (a crowd dancing) · crowd (people standing, watching)
//    table (a table with people sitting) · fire (a fire with people sitting around it; `who` = what some of them play)
//    food (a food stand) · scope (a telescope) · juggler · sit (people sitting in a row) · seats (stone steps)
//    lights (string lights along `pts`, or from `from` to each of `to`) · show (a light show on a wall)
//    flies (fireflies) · stars (twinkling stars)
// Anything that would land on a wall or in front of a stall is moved to the nearest free square by itself.

function mknZig(x0, x1, yA, yB, step) {
  const pts = [];
  for (let x = x0, up = true; x <= x1 + 0.01; x += step, up = !up) pts.push([x, up ? yA : yB]);
  return pts;
}
// The market's bottom alley (the same in every country): tables with people.
const MKN_ALLEY_TABLES = [{ k: "table", x: 4.4, y: 14.5, n: 4 }, { k: "table", x: 11.4, y: 14.7, n: 3 }, { k: "table", x: 20.6, y: 14.5, n: 4 }, { k: "table", x: 27.4, y: 14.7, n: 3 }];

const MK_NIGHT_PLANS = {
  il: {
    market: { music: "shuk", msg: "shuk", acts: [
      { k: "lights", pts: mknZig(0.6, 33, 5.15, 8.4, 2.6) },
      { k: "lights", pts: mknZig(0.6, 33, 12.4, 15.7, 2.6) },
      { k: "band", x: 16.9, y: 5.85, who: ["darbuka", "guitar", "mic"] },
      { k: "dance", x: 17.0, y: 7.95, n: 5, rx: 1.7, ry: 0.45, face: "up" },
      { k: "dj", x: 25.5, y: 6.0 },
      { k: "dance", x: 25.5, y: 7.75, n: 9, rx: 1.8, ry: 0.7, face: "up" },
      { k: "food", x: 8.5, y: 5.75, style: "cart", food: "pita", sign: "#c0392b" },
      { k: "table", x: 3.6, y: 7.7, n: 3 }, { k: "table", x: 12.1, y: 7.9, n: 3 },
      ...MKN_ALLEY_TABLES,
    ] },
    streets: { music: "folk", msg: "streets", acts: [
      { k: "lights", pts: mknZig(0.6, 33, 13.2, 16.7, 2.4) },
      { k: "lights", pts: [[0.8, 5.2], [3.8, 8.6], [6.8, 5.2], [9.8, 8.6], [12.8, 5.2]] },
      { k: "band", x: 14.6, y: 7.45, who: ["guitar", "violin"] },
      { k: "crowd", x: 14.9, y: 8.7, n: 3, rx: 1.3, ry: 0.15, face: "up" },
      { k: "table", x: 2.6, y: 8.3, n: 3, style: "cafe" }, { k: "table", x: 5.6, y: 8.35, n: 2, style: "cafe" },
      { k: "table", x: 27.4, y: 8.3, n: 3, style: "cafe" }, { k: "table", x: 30.6, y: 8.3, n: 2, style: "cafe" },
      { k: "sit", spots: [[32.4, 10.15, "down"], [33.25, 10.9, "down"], [32.5, 11.95, "down"]], seat: "step", free: true },
      { k: "band", x: 8.6, y: 15.3, who: ["darbuka"] },
      { k: "crowd", x: 8.6, y: 15.4, n: 4, rx: 1.35, ry: 0.55, face: "mix", hold: "clap" },
    ] },
    town: { music: "oud", msg: "oldcity", acts: [
      { k: "show", x: 0, y: 0.62, w: 32, h: 4.25, tower: 23.9, gate: 14.3 },
      { k: "lights", pts: [[0.6, 16.25], [3.2, 16.6], [5.8, 16.25], [8.4, 16.6], [11, 16.25], [13.6, 16.6], [16.2, 16.25], [18.8, 16.6], [21.4, 16.25], [24, 16.6], [26.6, 16.25], [29.2, 16.6], [31.4, 16.25]], style: "lanterns" },
      { k: "band", x: 6.6, y: 7.5, who: ["oud", "darbuka"] },
      { k: "sit", spots: [[5.4, 8.75, "up"], [6.6, 8.95, "up"], [7.8, 8.75, "up"]], seat: "ground" },
      { k: "crowd", x: 23.6, y: 8.3, n: 8, rx: 2.6, ry: 1.0, face: "up", hold: "phone", lines: "show" },
    ] },
    hills: { music: "campfire", msg: "forest", acts: [
      { k: "fire", x: 9, y: 18.6, n: 6, rx: 1.45, ry: 0.85, who: ["guitar"] }, // (the campfire clearing by the lower path, 2026-12-24e)
      { k: "flies", x: 0, y: 4.5, w: 56, h: 28, n: 75 },
      { k: "stars", x: 0, y: 0, w: 56, h: 1.6, n: 75 },
    ] },
    nature: { music: "campfire", msg: "stars", acts: [
      { k: "stars", x: 0, y: 0, w: 30, h: 1.15, n: 80, milky: true },
      { k: "scope", x: 14.8, y: 21.6 },
      { k: "crowd", x: 14.6, y: 22.0, n: 3, rx: 1.1, ry: 0.5, face: "mix", lines: "stars" },
      { k: "fire", x: 19.3, y: 22.5, n: 5, rx: 1.3, ry: 0.7, who: ["guitar"] },
    ] },
    beach: { music: "drums", msg: "drums", acts: [
      { k: "lights", pts: [[0.6, 2.95], [4.2, 3.3], [7.8, 2.95], [11.4, 3.3], [15, 2.95], [18.6, 3.3], [22.2, 2.95], [25.8, 3.3], [29.4, 2.95]] },
      { k: "fire", x: 5.3, y: 12.1, n: 6, rx: 1.5, ry: 0.9, who: ["djembe", "djembe", "djembe"] },
      { k: "dance", x: 9.2, y: 12.2, n: 6, rx: 1.2, ry: 0.85, face: "mix" },
      { k: "juggler", x: 14.4, y: 12.6 },
      { k: "crowd", x: 14.4, y: 13.6, n: 3, rx: 1.2, ry: 0.2, face: "up" },
    ] },
  },
  mx: {
    market: { music: "mariachi", msg: "mariachi", acts: [
      { k: "lights", pts: mknZig(0.6, 33, 5.15, 8.4, 2.6), style: "papel" },
      { k: "lights", pts: mknZig(0.6, 33, 12.4, 15.7, 2.6), style: "papel" },
      { k: "band", x: 16.9, y: 5.85, who: ["guitarron", "violin", "trumpet", "guitar"], look: "mariachi", gap: 0.95 },
      { k: "dance", x: 17.0, y: 7.8, n: 7, rx: 2.0, ry: 0.55, face: "up" },
      { k: "food", x: 8.5, y: 5.75, style: "trompo", food: "trompo", sign: "#e67e22" },
      { k: "food", x: 25.5, y: 5.75, style: "cart", food: "elote", sign: "#27ae60" },
      { k: "dance", x: 25.5, y: 7.7, n: 4, rx: 1.4, ry: 0.5, face: "mix" },
      { k: "table", x: 3.6, y: 7.7, n: 3 },
      ...MKN_ALLEY_TABLES,
    ] },
    town: { music: "cumbia", msg: "fiesta", acts: [
      { k: "lights", from: [16, 9.5], to: [[1.2, 5.6], [7, 5.4], [12.5, 5.4], [19.5, 5.4], [25, 5.4], [30.8, 5.6], [1.5, 14.6], [9, 14.8], [16, 14.9], [23, 14.8], [30.5, 14.6]], style: "papel" },
      { k: "band", x: 16.6, y: 5.75, who: ["accordion", "mic", "guitar"] },
      { k: "dance", x: 16.4, y: 8.1, n: 10, rx: 2.8, ry: 0.85, face: "up" },
      { k: "food", x: 27.6, y: 7.6, style: "cart", food: "churro", sign: "#8e44ad" },
      { k: "table", x: 4.2, y: 9.0, n: 3 }, { k: "table", x: 26.4, y: 11.6, n: 3 },
      { k: "sit", spots: [[4.55, 15.55, "down"], [5.45, 15.55, "down"], [25.55, 15.55, "down"], [26.45, 15.55, "down"]], seat: "bench", free: true },
    ] },
    nature: { music: "campfire", msg: "pyramids", acts: [
      { k: "stars", x: 0, y: 0, w: 30, h: 1.7, n: 80, milky: true },
      { k: "fire", x: 13.5, y: 14.0, n: 6, rx: 1.45, ry: 0.85, who: ["guitar"] },
    ] },
    beach: { music: "drums", msg: "bonfire", acts: [
      { k: "lights", pts: [[0.6, 2.95], [4.2, 3.3], [7.8, 2.95], [11.4, 3.3], [15, 2.95], [18.6, 3.3], [22.2, 2.95], [25.8, 3.3], [29.4, 2.95]], style: "papel" },
      { k: "fire", x: 5.3, y: 12.1, n: 6, rx: 1.5, ry: 0.9, who: ["guitar", "djembe"] },
      { k: "dance", x: 9.2, y: 12.2, n: 6, rx: 1.2, ry: 0.85, face: "mix" },
      { k: "juggler", x: 14.4, y: 12.6 },
      { k: "crowd", x: 14.4, y: 13.6, n: 3, rx: 1.2, ry: 0.2, face: "up" },
    ] },
  },
  us: {
    market: { music: "folk", msg: "buskers", acts: [
      { k: "lights", pts: mknZig(0.6, 33, 5.15, 8.4, 2.6) },
      { k: "lights", pts: mknZig(0.6, 33, 12.4, 15.7, 2.6) },
      { k: "band", x: 16.9, y: 5.7, who: ["guitar"], cases: true },
      { k: "crowd", x: 17.0, y: 7.7, n: 6, rx: 2.0, ry: 0.6, face: "up", hold: "phone" },
      { k: "food", x: 8.5, y: 5.95, style: "truck", food: "truck", sign: "#2980b9", icon: "🍜" },
      { k: "food", x: 25.5, y: 5.95, style: "truck", food: "truck", sign: "#d35400", icon: "🌮" },
      { k: "crowd", x: 25.5, y: 7.3, n: 3, rx: 1.2, ry: 0.4, face: "up" },
      ...MKN_ALLEY_TABLES,
    ] },
    town: { music: "jazz", msg: "jazz", acts: [
      { k: "lights", pts: mknZig(0.8, 31, 5.4, 9.4, 3.0) },
      { k: "band", x: 16.6, y: 5.75, who: ["sax", "guitar"] },
      { k: "dance", x: 16.4, y: 8.0, n: 6, rx: 2.2, ry: 0.6, face: "up" },
      { k: "food", x: 26.6, y: 5.95, style: "truck", food: "truck", sign: "#8e44ad", icon: "🍕" },
      { k: "table", x: 4.2, y: 9.0, n: 3 }, { k: "table", x: 26.4, y: 11.6, n: 3 },
      { k: "sit", spots: [[4.55, 15.55, "down"], [5.45, 15.55, "down"], [25.55, 15.55, "down"]], seat: "bench", free: true },
    ] },
    nature: { music: "campfire", msg: "park", acts: [
      { k: "stars", x: 0, y: 0, w: 30, h: 1.4, n: 50 },
      { k: "fire", x: 13.5, y: 14.0, n: 6, rx: 1.45, ry: 0.85, who: ["guitar"] },
      { k: "flies", x: 0, y: 4.5, w: 30, h: 11, n: 30 },
    ] },
    beach: { music: "campfire", msg: "bonfire", acts: [
      { k: "lights", pts: [[0.6, 2.95], [4.2, 3.3], [7.8, 2.95], [11.4, 3.3], [15, 2.95], [18.6, 3.3], [22.2, 2.95], [25.8, 3.3], [29.4, 2.95]] },
      { k: "fire", x: 16.5, y: 11.75, n: 6, rx: 1.45, ry: 0.85, who: ["guitar"], pit: true },
      { k: "crowd", x: 9.0, y: 12.3, n: 4, rx: 1.2, ry: 0.6, face: "mix", hold: "glow" },
    ] },
  },
  de: {
    market: { music: "karaoke", msg: "karaoke", acts: [
      { k: "lights", pts: mknZig(0.6, 33, 5.15, 8.4, 2.6) },
      { k: "lights", pts: mknZig(0.6, 33, 12.4, 15.7, 2.6) },
      { k: "band", x: 16.9, y: 5.65, who: ["mic"], karaoke: true },
      { k: "seats", x: 16.9, y: 6.95, w: 6.5, rows: 2, gap: 0.95 },
      { k: "food", x: 8.5, y: 5.75, style: "grill", food: "grill", sign: "#7f8c8d" },
      { k: "dance", x: 25.5, y: 7.4, n: 6, rx: 1.6, ry: 0.7, face: "mix" },
      ...MKN_ALLEY_TABLES,
    ] },
    town: { music: "techno", msg: "spati", acts: [
      { k: "lights", pts: mknZig(0.8, 31, 5.4, 9.4, 3.0), colors: ["#ffffff", "#9fd8ff", "#ff9ff3", "#a0ffb0"] },
      { k: "dj", x: 16.6, y: 5.75 },
      { k: "dance", x: 16.5, y: 8.1, n: 10, rx: 2.6, ry: 0.85, face: "up" },
      { k: "crowd", x: 12.6, y: 8.4, n: 4, rx: 0.9, ry: 0.5, face: "mix", hold: "bottle" },
      { k: "table", x: 26.4, y: 11.6, n: 3 },
      { k: "sit", spots: [[25.55, 15.55, "down"], [26.45, 15.55, "down"], [4.55, 15.55, "down"]], seat: "bench", free: true },
    ] },
    nature: { music: "campfire", msg: "forest", acts: [
      { k: "stars", x: 0, y: 0, w: 30, h: 1.4, n: 50 },
      { k: "fire", x: 13.5, y: 14.0, n: 6, rx: 1.45, ry: 0.85, who: ["guitar"] },
      { k: "flies", x: 0, y: 4.5, w: 30, h: 11, n: 34 },
    ] },
    beach: { music: "campfire", msg: "bonfire", acts: [
      { k: "lights", pts: [[0.6, 2.95], [4.2, 3.3], [7.8, 2.95], [11.4, 3.3], [15, 2.95], [18.6, 3.3], [22.2, 2.95], [25.8, 3.3], [29.4, 2.95]] },
      { k: "fire", x: 5.3, y: 12.1, n: 6, rx: 1.5, ry: 0.9, who: ["guitar"] },
      { k: "crowd", x: 9.2, y: 12.4, n: 4, rx: 1.2, ry: 0.6, face: "mix", hold: "glow" },
    ] },
  },
};

// ---------- Building a place's night (once per place) ----------

// Jerusalem is one place now (2026-12-23b): the shuk's left end is the street with the bus stop and my stall, and my
// house is below them, so the shuk's lights start after them and no tables go there. Nachlaot's steps at its right
// end are gone (the street is there now).
for (const c of Object.keys(MK_NIGHT_PLANS)) { // (since 2026-12-27c the other countries' markets too)
  const M = MK_NIGHT_PLANS[c].market, look = M.acts.find((a) => a.k === "lights");
  M.joinedActs = [
    { ...look, pts: mknZig(9.6, 33, 5.15, 8.4, 2.6) },
    { ...look, pts: mknZig(8.6, 33, 12.4, 15.7, 2.6) },
    ...M.acts.filter((a) => a.k !== "lights" && !(a.k === "table" && a.x < 8)),
  ];
}
MK_NIGHT_PLANS.il.streets.joinedActs = [
  { k: "lights", pts: mknZig(0.6, 25.4, 13.2, 16.7, 2.4) }, // (it ends before my house)
  ...MK_NIGHT_PLANS.il.streets.acts.filter((a) => a.k !== "sit" && !(a.k === "lights" && a.pts.length > 6)),
];

const mkn = { plans: {}, toasts: {}, music: { next: 0, step: 0 }, bubble: null, dance: null, glow: {} };

// Squares to keep free: traders' and my stall's fronts, the bus stop, exits, my home's door, people, pets…
function mknReserved(z) {
  const set = new Set();
  const add = (x, y) => set.add(x + "," + y);
  for (const p of z.points) {
    add(p.x, p.y);
    if (p.stand) add(p.stand[0], p.stand[1]);
    if (p.kind === "stop") for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) add(p.x + dx, p.y + dy);
    if (p.kind === "exit") { add(p.x + (p.x === 0 ? 1 : -1), p.y); }
  }
  for (const [x, y] of z.people || []) add(x, y);
  if (z.yard) { const H = z.yard; for (let y = H.y - 1; y < H.y + H.h; y++) for (let x = H.x; x < H.x + H.w; x++) add(x, y); } // (the big house and its garden)
  return set;
}
// The nearest free square to (x, y) (in squares, keeps the part after the point); null = none near.
function mknFree(z, x, y, reserved) {
  const ok = (tx, ty) => !mkSolid(z, tx, ty) && !(z.locked && z.locked[ty * z.w + tx]) && !reserved.has(tx + "," + ty) && tx > 0 && tx < z.w - 1;
  const tx = Math.floor(x), ty = Math.floor(y), fx = x - tx, fy = y - ty;
  if (ok(tx, ty)) return [x, y];
  for (let r = 1; r <= 3; r++) {
    let best = null;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || !ok(tx + dx, ty + dy)) continue;
      const d = Math.hypot(dx, dy);
      if (!best || d < best.d) best = { d, x: tx + dx + fx, y: ty + dy + fy };
    }
    if (best) return [best.x, best.y];
  }
  return null;
}

// A night person's look: a random one (always the same here), or a band's outfit.
function mknLook(rand, kind) {
  const look = mkRandomLook(rand);
  if (look.age === "old" && rand() < 0.6) look.age = "adult";
  if (kind === "mariachi") Object.assign(look, { g: "m", age: "adult", hair: "short", hairColor: rand() < 0.7 ? "black" : "brown", shirt: "#1d1b22", pants: "#1d1b22", hat: "sombrero", hatColor: "#1d1b22", extra: "scarf", scarfColor: "#c0392b", top: "collar" });
  if (kind === "dj") Object.assign(look, { hat: "cap", hatColor: "#222222", shirt: rand() < 0.5 ? "#2c2c34" : "#6d597a" });
  if (kind === "juggler") Object.assign(look, { hat: "bandana", hatColor: "#c0392b", shirt: "#1d1b22" });
  if (kind === "vendor") Object.assign(look, { apron: "#f4f1ea", age: "adult" });
  return look;
}

function mknPlan(z) {
  const key = z.country + "-" + z.id;
  if (mkn.plans[key]) return mkn.plans[key];
  const N = { ents: [], tables: [], fires: [], foods: [], djs: [], scopes: [], wires: [], bulbs: [], show: null, flies: [], stars: [], seats: [], sources: [], spots: [] };
  mkn.plans[key] = N;
  const parts = mknParts(z);
  if (!parts.length) return N;
  N.music = parts[0].plan.music; N.msg = parts[0].plan.msg;
  N.areaMusic = {}; N.areaMsg = {};
  for (const P of parts) { N.areaMusic[P.area] = P.plan.music; N.areaMsg[P.area] = P.plan.msg; }
  const t = MK.tile;
  const rand = mkRand(`night-${key}`);
  const reserved = mknReserved(z);
  let count = 0;
  const free = (x, y, keep) => (keep ? [x, y] : mknFree(z, x, y, reserved));
  const person = (kind, x, y, more = {}) => {
    const e = { kind, x: x * t, y: y * t, look: mknLook(rand, more.lookKind), dir: "down", phase: rand() * 9, n: count++, ...more };
    N.ents.push(e);
    return e;
  };
  const acts = [];
  for (const P of parts) for (const a of P.acts) acts.push({ a: mknShiftAct(a, P.dx, P.dy), area: P.area });
  for (const { a, area } of acts) {
    const s0 = N.sources.length;
    mknAct(a);
    for (let i = s0; i < N.sources.length; i++) N.sources[i].area = area; // (whose music is heard there)
  }
  N.ents.sort((a, b) => a.y - b.y);
  return N;

  function mknAct(a) {
    if (a.k === "lights") {
      const lines = a.from ? a.to.map((p) => [a.from, p]) : [a.pts];
      for (const pts of lines) mknAddLights(N, pts, a.style || "bulbs", a.colors, rand, a.from ? 0.55 : 0.32);
    } else if (a.k === "band") {
      const who = a.who, gap = a.gap || 1.15;
      who.forEach((inst, i) => {
        const at = free(a.x + (i - (who.length - 1) / 2) * gap, a.y);
        if (!at) return;
        const seated = inst === "darbuka" || inst === "djembe" || inst === "oud";
        const e = person("mus", at[0], at[1], { inst, seat: seated ? "stool" : null, lookKind: a.look, lines: "thanks" });
        N.sources.push(e);
        if (a.cases) N.ents.push({ kind: "case", x: e.x - t * 0.55, y: e.y + t * 0.25, n: count++ });
      });
      if (a.karaoke) N.ents.push({ kind: "screen", x: (a.x + 1.35) * t, y: (a.y - 0.05) * t, n: count++ }, { kind: "speaker", x: (a.x - 1.2) * t, y: (a.y - 0.05) * t, n: count++ });
      N.spots.push({ x: a.x, y: a.y, icon: "🎶" });
    } else if (a.k === "dj") {
      const dj = person("dj", a.x, a.y - 0.32, { lookKind: "dj", lines: "thanks" });
      const booth = { kind: "booth", x: a.x * t, y: a.y * t, dj, n: count++ };
      N.ents.push(booth, { kind: "speaker", x: (a.x - 1.45) * t, y: (a.y + 0.05) * t, n: count++ }, { kind: "speaker", x: (a.x + 1.45) * t, y: (a.y + 0.05) * t, n: count++ });
      N.djs.push(booth); N.sources.push(dj);
      dj.hidden = true; // (drawn with the booth)
      N.spots.push({ x: a.x, y: a.y, icon: "🎧" });
    } else if (a.k === "dance" || a.k === "crowd") {
      for (let i = 0; i < a.n; i++) {
        // spread them in a ring-ish blob, a bit random
        const ang = (i / a.n) * Math.PI * 2 + rand() * 0.6, rr = a.n > 5 && i % 3 === 0 ? 0.35 : 0.75 + rand() * 0.25;
        const at = free(a.x + Math.cos(ang) * a.rx * rr, a.y + Math.sin(ang) * a.ry * rr);
        if (!at) continue;
        const face = a.face === "mix" ? (rand() < 0.5 ? "down" : "up") : a.face || "down";
        if (a.k === "dance") person("dancer", at[0], at[1], { dir: face, style: ["up", "wave", "clap", "sway", "pump"][Math.floor(rand() * 5)], lines: "dance" });
        else person("stander", at[0], at[1], { dir: face, hold: a.hold && (a.hold !== "phone" || rand() < 0.6) ? a.hold : null, lines: a.lines || "chat" });
      }
      if (a.k === "dance") N.spots.push({ x: a.x, y: a.y, icon: "💃" });
    } else if (a.k === "table") {
      const at = free(a.x, a.y);
      if (!at) return;
      const table = { kind: "table", x: at[0] * t, y: at[1] * t, style: a.style || "bar", seats: [], n: count++ };
      // (people behind the table face you; people at its ends face each other)
      const places = a.n >= 4 ? [[-0.3, -0.36, "down"], [0.3, -0.36, "down"], [-0.62, 0.02, "right"], [0.62, 0.02, "left"]] : a.n === 3 ? [[0, -0.36, "down"], [-0.62, 0.02, "right"], [0.62, 0.02, "left"]] : [[-0.62, 0.02, "right"], [0.62, 0.02, "left"]];
      for (const [dx, dy, dir] of places) {
        const e = person("sitter", at[0] + dx, at[1] + dy, { dir, seat: "stool", lines: "chat", hidden: true, hold: rand() < 0.5 ? "cup" : null });
        table.seats.push(e);
      }
      N.ents.push(table); N.tables.push(table);
    } else if (a.k === "fire") {
      const fire = { kind: "fire", x: a.x * t, y: a.y * t, pit: a.pit, n: count++, seed: rand() * 9 };
      N.ents.push(fire); N.fires.push(fire);
      const who = (a.who || []).slice();
      for (let i = 0; i < a.n; i++) {
        const ang = -Math.PI / 2 + (i + 0.5) / a.n * Math.PI * 2;
        const at = free(a.x + Math.cos(ang) * a.rx, a.y + Math.sin(ang) * a.ry);
        if (!at) continue;
        const sx = Math.cos(ang);
        const dir = Math.sin(ang) < -0.45 ? "down" : Math.sin(ang) > 0.45 ? "up" : sx < 0 ? "right" : "left";
        const inst = who.length && (dir === "down" || (dir !== "up" && who.length > 1)) ? who.shift() : null;
        const e = person(inst ? "mus" : "sitter", at[0], at[1], { dir: inst ? "down" : dir, inst, seat: inst === "djembe" ? "stool" : "log", fire, lines: inst ? "thanks" : "fire", hold: !inst && dir === "down" && rand() < 0.7 ? "stick" : null });
        if (inst) N.sources.push(e);
      }
      for (const inst of who) { // (players left over: sit them just in front)
        const at = free(a.x + (rand() - 0.5) * a.rx, a.y - a.ry - 0.1);
        if (at) N.sources.push(person("mus", at[0], at[1], { inst, seat: "log", fire, lines: "thanks" }));
      }
      N.sources.push(fire); // (the music is heard around the fire)
      N.spots.push({ x: a.x, y: a.y, icon: "🔥" });
    } else if (a.k === "food") {
      const vendor = person("vendor", a.x, a.y - (a.style === "truck" ? 0.75 : 0.42), { lookKind: "vendor", lines: a.food, hidden: true });
      const food = { kind: "food", x: a.x * t, y: a.y * t, style: a.style, sign: a.sign, icon: a.icon, vendor, n: count++, seed: rand() * 9 };
      N.ents.push(food); N.foods.push(food);
      N.spots.push({ x: a.x, y: a.y, icon: a.style === "truck" ? "🚚" : "🍢" });
    } else if (a.k === "scope") {
      const at = free(a.x, a.y);
      if (at) { const s = { kind: "scope", x: at[0] * t, y: at[1] * t, n: count++ }; N.ents.push(s); N.scopes.push(s); N.spots.push({ x: a.x, y: a.y, icon: "🔭" }); }
    } else if (a.k === "juggler") {
      const at = free(a.x, a.y);
      if (at) N.sources.push(person("juggler", at[0], at[1], { lookKind: "juggler", lines: "juggler" }));
    } else if (a.k === "sit") {
      for (const [x, y, dir] of a.spots) {
        const at = free(x, y, a.free);
        if (at) person("sitter", at[0], at[1], { dir, seat: a.seat, lines: "chat", hold: rand() < 0.4 ? "cup" : null });
      }
    } else if (a.k === "seats") {
      for (let r = 0; r < a.rows; r++) {
        const y = a.y + r * (a.gap || 1.05), w = a.w + r * 1.2;
        N.ents.push({ kind: "steps", x: a.x * t, y: (y + 0.18) * t, w: w * t, n: count++ });
        const n = Math.round(w / 1.05);
        for (let i = 0; i < n; i++) if (rand() < 0.8) person("sitter", a.x - w / 2 + (i + 0.5) * (w / n) + (rand() - 0.5) * 0.2, y + 0.1, { dir: "up", seat: "none", lines: "chat", hold: rand() < 0.4 ? "phone" : null });
      }
    } else if (a.k === "show") {
      N.show = { x: a.x * t, y: a.y * t, w: a.w * t, h: a.h * t, tower: a.tower * t, gate: a.gate * t };
      N.spots.push({ x: a.tower, y: a.y + a.h, icon: "✨" });
    } else if (a.k === "flies") {
      for (let i = 0; i < a.n; i++) N.flies.push({ x: (a.x + rand() * a.w) * t, y: (a.y + rand() * a.h) * t, a: 0.3 + rand() * 0.5, b: 0.25 + rand() * 0.4, c: 0.6 + rand() * 1.2, p: rand() * 9 });
    } else if (a.k === "stars") {
      for (let i = 0; i < a.n; i++) N.stars.push({ x: (a.x + rand() * a.w) * t, y: (a.y + Math.pow(rand(), 1.4) * a.h) * t, r: 0.6 + rand() * rand() * 2.2, p: rand() * 9, s: 0.5 + rand() * 2 });
      if (a.milky) N.milky = { x: a.x * t, y: a.y * t, w: a.w * t, h: a.h * t };
    }
  }
}

// The night plans to use here, with how far to move each: one place, or (Jerusalem) each of its parts.
function mknParts(z) {
  if (z.nightParts) return z.nightParts; // (new Jerusalem has its own places for tonight: market-jerusalem.js)
  const all = MK_NIGHT_PLANS[z.country] || {};
  if (!z.areas) return all[z.id] ? [{ plan: all[z.id], acts: all[z.id].acts, dx: 0, dy: 0, area: z.id }] : [];
  return z.areas.filter((A) => all[A.id]).map((A) => {
    const plan = all[A.id];
    return { plan, acts: plan.joinedActs || plan.acts, dx: A.x, dy: A.y || 0, area: A.id };
  });
}
// An act moved by (dx, dy) squares.
function mknShiftAct(a, dx, dy) {
  if (!dx && !dy) return a;
  const P = (p) => [p[0] + dx, p[1] + dy, ...p.slice(2)];
  const b = { ...a };
  if (typeof a.x === "number") b.x = a.x + dx;
  if (typeof a.y === "number") b.y = a.y + dy;
  if (a.pts) b.pts = a.pts.map(P);
  if (a.from) b.from = P(a.from);
  if (a.to) b.to = a.to.map(P);
  if (a.spots) b.spots = a.spots.map(P);
  if (typeof a.tower === "number") b.tower = a.tower + dx;
  if (typeof a.gate === "number") b.gate = a.gate + dx;
  return b;
}

// String lights along a line of points: the wire sags between each two points; bulbs every ~0.45 squares.
function mknAddLights(N, pts, style, colors, rand, sag) {
  const t = MK.tile;
  const pal = colors || (style === "papel" ? ["#ff4d6d", "#ffd23f", "#3bceac", "#7b5cff", "#ff8c42", "#2ec4ff"] : style === "lanterns" ? ["#ff9a3c", "#ff5e5e", "#ffd166", "#06d6a0", "#4cc9f0"] : ["#ffd27a", "#ffb35c", "#fff1c1", "#ff8fa3", "#9be7ff", "#b8ff9f"]);
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay);
    const drop = Math.min(0.9, len * 0.12 + 0.1) * (sag / 0.32);
    const wire = [];
    const steps = Math.max(4, Math.round(len * 3));
    for (let k = 0; k <= steps; k++) {
      const f = k / steps;
      wire.push([(ax + (bx - ax) * f) * t, (ay + (by - ay) * f + Math.sin(f * Math.PI) * drop) * t]);
    }
    N.wires.push({ pts: wire, style });
    const every = style === "papel" ? 0.38 : style === "lanterns" ? 0.85 : 0.45;
    const nb = Math.max(1, Math.round(len / every));
    for (let k = 0; k < nb; k++) {
      const f = (k + 0.5) / nb;
      N.bulbs.push({ x: (ax + (bx - ax) * f) * t, y: (ay + (by - ay) * f + Math.sin(f * Math.PI) * drop) * t, c: pal[Math.floor(rand() * pal.length)], p: rand() * 9, style });
    }
  }
}

// ---------- Small drawing helpers ----------

const MKN_OL = "rgba(40,24,18,0.85)";
const MKN_TAU = Math.PI * 2;
// A soft round glow picture (one per color), drawn with "lighter" so it adds light.
// core = a bulb: white in the middle, then the color.
function mknGlowPic(color, core) {
  const key = color + (core ? "*" : "");
  if (mkn.glow[key]) return mkn.glow[key];
  const cv = document.createElement("canvas"); cv.width = cv.height = 64;
  const c = cv.getContext("2d");
  const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
  if (core) { g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.3, "rgba(255,255,255,0.95)"); g.addColorStop(0.55, mkAlpha(color, 0.8)); g.addColorStop(1, mkAlpha(color, 0)); }
  else { g.addColorStop(0, mkAlpha(color, 1)); g.addColorStop(0.25, mkAlpha(color, 0.55)); g.addColorStop(1, mkAlpha(color, 0)); }
  c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  mkn.glow[key] = cv;
  return cv;
}
function mknGlow(ctx, x, y, r, color, alpha, core) {
  if (alpha <= 0.01) return;
  ctx.globalAlpha = Math.min(1, alpha);
  ctx.drawImage(mknGlowPic(color, core), x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}
function mknInView(view, x, y, pad) { return x > view.x - pad && x < view.x + view.w + pad && y > view.y - pad && y < view.y + view.h + pad * 1.6; }

// A person's size: kids and teens are a bit smaller (like mkDrawWalker does).
function mknSize(look) { return look.age === "kid" ? 0.8 : look.age === "teen" ? 0.93 : 1; }
// How far down a seated person's body goes (part of their height): on a stool/log/bench/step, or on the ground.
function mknShift(seat) { return !seat ? 0 : seat === "ground" || seat === "none" ? 0.27 : 0.12; }

// The picture of a night person (drawn once with mkDrawWalker, then reused every frame).
// frame: 0 = standing, 0.25 / 0.75 = one foot up (dancing). armless = without the arms (I draw them myself).
const mknPics = new Map();
let mknPicScale = 0, mknPicZone = "";
function mknPic(look, dir, frame, seat, armless) {
  const S = mk.cam.s || 1;
  const zoneKey = mk.zone ? mk.country + mk.zone.id : "";
  if (S !== mknPicScale || zoneKey !== mknPicZone) { mknPics.clear(); mknPicScale = S; mknPicZone = zoneKey; } // (pictures of another place or size are dropped)
  if (!look.key) look.key = Math.random().toString(36).slice(2);
  const key = `${look.key}|${dir}|${frame}|${seat || ""}|${armless ? 1 : 0}`;
  let pic = mknPics.get(key);
  if (pic) return pic;
  const H0 = MK.tile * MK_NIGHT.personHeight, H = H0 * mknSize(look);
  const W = H0 * 1.15, top = H0 * 1.4, bot = H0 * 0.28;
  const cv = document.createElement("canvas");
  cv.width = Math.max(2, Math.ceil(W * S)); cv.height = Math.max(2, Math.ceil((top + bot) * S));
  const c = cv.getContext("2d");
  c.setTransform(S, 0, 0, S, (W / 2) * S, top * S);
  const shift = mknShift(seat) * H;
  c.save();
  if (seat || armless) {
    c.beginPath();
    const clipBottom = seat ? -0.31 * H + shift : bot;
    c.rect(-W / 2, -top, W, clipBottom + top);
    if (armless) for (const k of [-1, 1]) c.rect(k > 0 ? 0.166 * H : -0.33 * H, -0.6 * H + shift, 0.164 * H, Math.min(0.36 * H, clipBottom - (-0.6 * H + shift)));
    c.clip("evenodd");
  }
  try { mkDrawWalker(c, 0, shift, H0, look, dir, frame ? frame : null); } catch (error) { reportProblem(error, "market night person"); }
  c.restore();
  if (seat) mknSeatedLegs(c, look, dir, seat, H);
  pic = { cv, w: W, h: top + bot, ox: W / 2, oy: top };
  mknPics.set(key, pic);
  return pic;
}
// The legs of someone sitting (the walker's legs were cut off): knees toward you, or crossed on the ground.
function mknSeatedLegs(c, look, dir, seat, H) {
  const col = mkLookColors(look);
  const leg = col.skirt ? col.skirt : col.pants, shin = col.skirt && !col.skirtLong ? col.skin : leg;
  c.save(); c.scale(H, H);
  c.lineCap = "round"; c.lineWidth = 0.024; c.strokeStyle = MKN_OL;
  const stick = (x1, y1, x2, y2, w, colr) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = w + 0.048; c.strokeStyle = MKN_OL; c.stroke(); c.lineWidth = w; c.strokeStyle = colr; c.stroke(); c.lineWidth = 0.024; };
  const shoe = (x, y) => { c.beginPath(); c.ellipse(x, y, 0.055, 0.034, 0, 0, MKN_TAU); c.fillStyle = col.shoes; c.fill(); c.strokeStyle = MKN_OL; c.stroke(); };
  if (seat === "ground" || seat === "none") {
    c.fillStyle = "rgba(30,20,10,0.16)"; c.beginPath(); c.ellipse(0, 0, 0.27, 0.07, 0, 0, MKN_TAU); c.fill();
    if (dir !== "up") { // crossed legs in front
      c.beginPath(); c.ellipse(0, -0.04, 0.2, 0.07, 0, 0, MKN_TAU); c.fillStyle = leg; c.fill(); c.strokeStyle = MKN_OL; c.stroke();
      shoe(-0.12, -0.0); shoe(0.12, -0.0);
    } else { // from behind: the knees stick out on both sides
      c.globalCompositeOperation = "destination-over";
      for (const k of [-1, 1]) { c.beginPath(); c.ellipse(k * 0.2, -0.05, 0.1, 0.06, 0, 0, MKN_TAU); c.fillStyle = leg; c.fill(); c.strokeStyle = MKN_OL; c.stroke(); }
      c.globalCompositeOperation = "source-over";
    }
  } else if (dir === "down") {
    for (const k of [-1, 1]) { stick(k * 0.07, -0.2, k * 0.075, -0.1, 0.1, leg); stick(k * 0.075, -0.1, k * 0.08, -0.02, 0.085, shin); shoe(k * 0.08, -0.01); }
  } else if (dir === "left" || dir === "right") {
    const fx = dir === "left" ? -1 : 1;
    for (const k of [-1, 1]) { const o = k * 0.025; stick(o, -0.2, fx * 0.2 + o, -0.19, 0.095, k < 0 ? mkShade(leg.startsWith("#") ? leg : "#555555", -0.15) : leg); stick(fx * 0.2 + o, -0.19, fx * 0.21 + o, -0.02, 0.08, shin); shoe(fx * 0.24 + o, -0.01); }
  }
  c.restore();
}

// An arm from the shoulder to the hand, bent at the elbow (bend > 0 = the elbow sticks out to the side).
function mknArm(c, sx, sy, hx, hy, bend, shirt, skin) {
  const mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, L = Math.hypot(dx, dy) || 1;
  const ex = mx - (dy / L) * bend, ey = my + (dx / L) * bend;
  c.lineCap = "round"; c.lineJoin = "round";
  c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy);
  c.strokeStyle = MKN_OL; c.lineWidth = 0.12; c.stroke();
  c.strokeStyle = shirt; c.lineWidth = 0.072; c.stroke();
  c.beginPath(); c.arc(hx, hy, 0.043, 0, MKN_TAU); c.fillStyle = skin; c.fill(); c.lineWidth = 0.024; c.strokeStyle = MKN_OL; c.stroke();
}

// ---------- Drawing the night people ----------

// The music's beat (so the dancers move with it): 0…1 inside each beat, and the beat's number.
function mknBeat() {
  if (mkn.beat && mkn.beat.time === mk.time && mkn.beat.zone === mk.zone) return mkn.beat; // (once per frame)
  const bpm = (MKN_MUSIC[mknPlan(mk.zone).music] || { bpm: 100 }).bpm;
  const b = mk.time * bpm / 60;
  mkn.beat = { f: b - Math.floor(b), n: Math.floor(b), b, time: mk.time, zone: mk.zone };
  return mkn.beat;
}

function mknDrawPerson(ctx, e, fade) {
  const t = MK.tile, look = e.look;
  const H = t * MK_NIGHT.personHeight * mknSize(look);
  const beat = mknBeat();
  const time = mk.time + e.phase;
  let dy = 0, rot = 0, frame = 0, armless = false;
  if (e.kind === "dancer") {
    const ph = (beat.b + e.phase * 0.13) * Math.PI;
    dy = -Math.abs(Math.sin(ph)) * 0.06 * H;
    rot = Math.sin(ph * 0.5) * 0.07;
    frame = Math.floor(beat.b + e.phase) % 2 ? 0.25 : 0.75;
    armless = e.dir === "down" || e.dir === "up";
  } else if (e.kind === "mus" || e.kind === "juggler") {
    armless = true;
    if (!e.seat) dy = -Math.abs(Math.sin(beat.b * Math.PI)) * 0.018 * H;
    if (e.tipped && mk.time - e.tipped < 2.5) dy -= Math.abs(Math.sin((mk.time - e.tipped) * 9)) * 0.08 * H;
  } else if (e.kind === "stander" || e.kind === "sitter" || e.kind === "vendor" || e.kind === "dj") {
    armless = Boolean(e.hold) && (e.dir === "down" || e.dir === "up");
    if (e.kind === "stander") rot = Math.sin(time * 1.3) * 0.025;
    if (e.kind === "dj") armless = true;
  }
  const pic = mknPic(look, e.dir, frame, e.seat, armless);
  if (fade < 1) ctx.globalAlpha = fade;
  ctx.save();
  ctx.translate(e.x, e.y + dy);
  if (rot) ctx.rotate(rot);
  // the seat under someone sitting
  if (e.seat === "stool" || e.seat === "log") mknSeat(ctx, e, H);
  ctx.drawImage(pic.cv, -pic.ox, -pic.oy, pic.w, pic.h);
  if (armless) {
    const col = e.col || (e.col = mkLookColors(look)); // (kept: it is the same every frame)
    const oy = mknShift(e.seat); // (someone sitting: their shoulders are lower)
    ctx.scale(H, H);
    mknArmsAndThings(ctx, e, col, oy, beat, time);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

// A stool or a log under a seated person (in their own spot: x, y = 0, 0).
function mknSeat(ctx, e, H) {
  if (e.seat === "log") {
    const side = e.dir === "left" || e.dir === "right";
    ctx.fillStyle = "#5b3a1f"; ctx.strokeStyle = MKN_OL; ctx.lineWidth = 1.2;
    if (side) { mkRoundRect(ctx, -H * 0.16, -H * 0.2, H * 0.32, H * 0.22, H * 0.08); ctx.fill(); ctx.stroke(); }
    else { mkRoundRect(ctx, -H * 0.36, -H * 0.2, H * 0.72, H * 0.2, H * 0.1); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#8a5a32"; mkEllipse(ctx, H * 0.34, -H * 0.1, H * 0.05, H * 0.09); ctx.fill(); }
    return;
  }
  ctx.fillStyle = "rgba(20,10,5,0.25)"; mkEllipse(ctx, 0, 0, H * 0.2, H * 0.06); ctx.fill();
  ctx.strokeStyle = "#3a2a1e"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-H * 0.11, 0); ctx.lineTo(-H * 0.09, -H * 0.19); ctx.moveTo(H * 0.11, 0); ctx.lineTo(H * 0.09, -H * 0.19); ctx.stroke();
  ctx.fillStyle = "#7a4e2a"; mkEllipse(ctx, 0, -H * 0.2, H * 0.15, H * 0.055); ctx.fill();
}

// The arms (and what's in the hands) of a person drawn without arms. Units: the person's height; y up is negative.
function mknArmsAndThings(c, e, col, oy, beat, time) {
  const L = [-0.168, -0.567 + oy], R = [0.168, -0.567 + oy];
  const arm = (s, hx, hy, bend) => mknArm(c, s[0], s[1], hx, hy, bend, col.shirt, col.skin);
  const k = e.kind;
  if (k === "dancer") {
    const ph = (beat.b + e.phase * 0.13) * Math.PI, s = Math.sin(ph), s2 = Math.sin(ph * 2);
    const style = ["up", "wave", "clap", "sway", "pump"][(Math.floor(beat.n / 8) + e.n) % 5];
    if (style === "up") { arm(L, -0.27 - 0.03 * s, -0.86 + 0.03 * s2, -0.05); arm(R, 0.27 + 0.03 * s, -0.86 - 0.03 * s2, 0.05); }
    else if (style === "wave") { arm(L, -0.21, -0.4, 0.07); arm(R, 0.25 + 0.06 * s, -0.87, 0.04); }
    else if (style === "clap") { const o = 0.02 + 0.06 * Math.abs(s); arm(L, -o, -0.6, 0.09); arm(R, o, -0.6, -0.09); }
    else if (style === "sway") { arm(L, -0.3, -0.5 + 0.08 * s, -0.03); arm(R, 0.3, -0.5 - 0.08 * s, 0.03); }
    else { arm(L, -0.21, -0.4, 0.07); arm(R, 0.2, -0.78 - 0.1 * Math.abs(s), 0.06); }
    return;
  }
  if (k === "stander" || k === "sitter" || k === "vendor") {
    const h = e.hold;
    if (h === "phone" || h === "glow") {
      const sway = Math.sin(time * 1.6) * 0.04;
      arm(L, -0.205, -0.36 + oy, 0.03);
      arm(R, 0.25 + sway, -0.86 + oy, 0.04);
      if (h === "phone") { c.fillStyle = "#222831"; c.fillRect(0.22 + sway, -0.97 + oy, 0.06, 0.09); c.fillStyle = "#fffbe6"; c.fillRect(0.235 + sway, -0.96 + oy, 0.03, 0.02); }
      else { c.strokeStyle = ["#7cff6b", "#ff6bd6", "#6bd5ff"][e.n % 3]; c.lineWidth = 0.035; c.beginPath(); c.moveTo(0.2 + sway, -0.85 + oy); c.lineTo(0.32 + sway, -1.0 + oy); c.stroke(); }
      e.light = [0.25 + sway, -0.93 + oy];
    } else if (h === "clap") {
      const o = 0.02 + 0.06 * Math.abs(Math.sin(beat.b * Math.PI));
      arm(L, -o, -0.6 + oy, 0.09); arm(R, o, -0.6 + oy, -0.09);
    } else if (h === "cup" || h === "bottle") {
      arm(L, -0.205, -0.36 + oy, 0.03);
      const lift = Math.sin(time * 0.7) > 0.85 ? 0.12 : 0;
      arm(R, 0.12, -0.5 + oy - lift, 0.1);
      if (h === "bottle") { c.fillStyle = "#2e8b57"; mkRoundRect(c, 0.1, -0.66 + oy - lift, 0.045, 0.16, 0.015); c.fill(); c.fillStyle = "#ffd23f"; c.fillRect(0.1, -0.58 + oy - lift, 0.045, 0.04); }
      else { c.fillStyle = "#f4efe6"; c.fillRect(0.095, -0.6 + oy - lift, 0.055, 0.08); c.fillStyle = "#c0392b"; c.fillRect(0.095, -0.57 + oy - lift, 0.055, 0.02); }
    } else if (h === "stick" && e.fire) {
      const dx = (e.fire.x - e.x) / (MK.tile * MK_NIGHT.personHeight), dy = (e.fire.y - e.y) / (MK.tile * MK_NIGHT.personHeight);
      arm(L, -0.205, -0.36 + oy, 0.03);
      const hx = 0.16, hy = -0.42 + oy;
      arm(R, hx, hy, 0.05);
      const ex = hx + dx * 0.55, ey = hy + (dy - 0.25) * 0.55;
      c.strokeStyle = "#8a5a32"; c.lineWidth = 0.02; c.beginPath(); c.moveTo(hx, hy); c.lineTo(ex, ey); c.stroke();
      c.fillStyle = "#fff8ec"; mkRoundRect(c, ex - 0.035, ey - 0.03, 0.07, 0.06, 0.02); c.fill();
      c.fillStyle = "rgba(190,120,40,0.7)"; c.fillRect(ex - 0.035, ey + 0.005, 0.07, 0.025);
    } else { arm(L, -0.205, -0.36 + oy, 0.03); arm(R, 0.205, -0.36 + oy, -0.03); }
    return;
  }
  if (k === "juggler") {
    const sp = time * 3.2;
    arm(L, -0.27, -0.72 + Math.sin(sp * 2) * 0.08, -0.06);
    arm(R, 0.27, -0.72 - Math.sin(sp * 2) * 0.08, 0.06);
    e.balls = [];
    for (let i = 0; i < 3; i++) {
      const f = ((sp / Math.PI + i / 3) % 1);
      const x = Math.cos(f * Math.PI) * 0.3, y = -0.8 - Math.sin(f * Math.PI) * 0.55;
      e.balls.push([x, y]);
      c.fillStyle = "#3a2a1e"; c.beginPath(); c.arc(x, y, 0.035, 0, MKN_TAU); c.fill();
      c.fillStyle = "#ffcf5a"; c.beginPath(); c.arc(x, y - 0.02, 0.03, 0, MKN_TAU); c.fill();
    }
    return;
  }
  if (k === "dj") return; // (the booth draws the DJ's hands)
  // musicians
  const b = beat.b, st = Math.sin(b * Math.PI * 2);
  switch (e.inst) {
    case "guitar": case "guitarron": mknGuitar(c, oy, e.inst === "guitarron" ? 1.3 : 1, e.inst === "guitarron" ? "#b0662e" : "#d08a44");
      arm(L, -0.07, -0.36 + oy + st * 0.035, 0.05); arm(R, 0.21, -0.52 + oy, -0.04); break;
    case "oud": mknOud(c, oy);
      arm(L, -0.04, -0.33 + oy + st * 0.03, 0.05); arm(R, 0.2, -0.5 + oy, -0.04); break;
    case "violin": {
      const bow = Math.sin(b * Math.PI) * 0.09;
      arm(R, 0.3, -0.66 + oy, -0.04);
      mknViolin(c, oy);
      arm(L, -0.04 + bow, -0.58 + oy, 0.06);
      c.strokeStyle = "#e8dcc0"; c.lineWidth = 0.016; c.beginPath(); c.moveTo(-0.08 + bow, -0.57 + oy); c.lineTo(0.3 + bow, -0.73 + oy); c.stroke();
      break; }
    case "trumpet": case "sax": {
      const blow = (Math.floor(b / 4) % 4) !== 3; // (a rest now and then)
      if (e.inst === "trumpet") {
        if (blow) { mknTrumpet(c, oy); arm(L, -0.05, -0.64 + oy, 0.08); arm(R, 0.07, -0.66 + oy, -0.08); }
        else { arm(L, -0.205, -0.36 + oy, 0.03); arm(R, 0.2, -0.38 + oy, -0.03); mknTrumpetDown(c, oy); }
      } else { mknSax(c, oy); arm(L, -0.04, -0.62 + oy, 0.08); arm(R, 0.06, -0.47 + oy, -0.06); }
      break; }
    case "accordion": {
      const open = 0.06 + Math.abs(Math.sin(b * Math.PI * 0.5)) * 0.06;
      mknAccordion(c, oy, open);
      arm(L, -0.2 - open * 0.5, -0.45 + oy, 0.03); arm(R, 0.2 + open * 0.5, -0.45 + oy, -0.03); break; }
    case "darbuka": case "djembe": {
      mknDrum(c, oy, e.inst);
      const tapA = Math.max(0, Math.sin(b * Math.PI * 2)) * 0.06, tapB = Math.max(0, Math.sin(b * Math.PI * 2 + 2.2)) * 0.06;
      const top = e.inst === "djembe" ? -0.29 : -0.27;
      arm(L, -0.06, top - tapA, 0.08); arm(R, 0.07, top - 0.01 - tapB, -0.08); break; }
    case "mic": {
      const up = Math.floor(b / 8) % 2 === 0;
      arm(L, up ? -0.27 : -0.21, up ? -0.84 + Math.sin(b * Math.PI) * 0.03 : -0.4, up ? -0.05 : 0.07);
      arm(R, 0.06, -0.72, -0.1);
      c.fillStyle = "#222831"; c.save(); c.translate(0.05, -0.74); c.rotate(-0.35); c.fillRect(-0.015, 0, 0.03, 0.1); c.restore();
      c.fillStyle = "#9aa3ad"; c.beginPath(); c.arc(0.035, -0.77, 0.03, 0, MKN_TAU); c.fill(); break; }
    default: arm(L, -0.205, -0.36 + oy, 0.03); arm(R, 0.205, -0.36 + oy, -0.03);
  }
}

// The instruments (in a person's units).
function mknGuitar(c, oy, s, wood) {
  c.save(); c.translate(-0.05, -0.36 + oy); c.rotate(s > 1 ? -0.75 : -0.55); c.scale(s, s);
  c.lineWidth = 0.016; c.strokeStyle = MKN_OL;
  c.fillStyle = "#4a2e16"; c.fillRect(0.05, -0.022, 0.37, 0.044); c.strokeRect(0.05, -0.022, 0.37, 0.044);
  c.fillStyle = "#2a1a0c"; mkRoundRect(c, 0.41, -0.035, 0.08, 0.07, 0.015); c.fill();
  c.beginPath(); c.arc(-0.07, 0, 0.115, 0, MKN_TAU); c.arc(0.06, 0, 0.088, 0, MKN_TAU); c.fillStyle = wood; c.fill("nonzero");
  c.beginPath(); c.arc(-0.07, 0, 0.115, 0, MKN_TAU); c.stroke(); c.beginPath(); c.arc(0.06, 0, 0.088, -2.2, 2.2); c.stroke();
  c.fillStyle = "rgba(255,240,200,0.25)"; c.beginPath(); c.arc(-0.09, -0.04, 0.06, 0, MKN_TAU); c.fill();
  c.fillStyle = "#1a0f08"; c.beginPath(); c.arc(0.0, 0, 0.032, 0, MKN_TAU); c.fill();
  c.fillStyle = "#2a1a0c"; c.fillRect(-0.12, -0.03, 0.025, 0.06);
  c.strokeStyle = "rgba(255,250,230,0.7)"; c.lineWidth = 0.006; c.beginPath(); for (const y of [-0.012, 0, 0.012]) { c.moveTo(-0.11, y); c.lineTo(0.44, y); } c.stroke();
  c.restore();
}
function mknOud(c, oy) {
  c.save(); c.translate(-0.03, -0.35 + oy); c.rotate(-0.5);
  c.lineWidth = 0.016; c.strokeStyle = MKN_OL;
  c.fillStyle = "#3a2412"; c.fillRect(0.08, -0.025, 0.22, 0.05);
  c.save(); c.translate(0.3, 0); c.rotate(0.9); c.fillStyle = "#2a1a0c"; c.fillRect(0, -0.02, 0.1, 0.04); c.restore();
  c.beginPath(); c.ellipse(-0.04, 0, 0.16, 0.125, 0, 0, MKN_TAU); c.fillStyle = "#8a4a22"; c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle = "rgba(255,200,140,0.35)"; c.lineWidth = 0.01; for (let i = -3; i <= 3; i++) { c.beginPath(); c.ellipse(-0.04, i * 0.035, 0.16, 0.02, 0, 0, Math.PI); c.stroke(); } c.restore();
  c.fillStyle = "#e9d8b0"; c.beginPath(); c.ellipse(0.0, 0, 0.09, 0.07, 0, 0, MKN_TAU); c.fill();
  c.fillStyle = "#3a2412"; c.beginPath(); c.arc(0.03, 0, 0.025, 0, MKN_TAU); c.fill();
  c.strokeStyle = "rgba(255,250,230,0.7)"; c.lineWidth = 0.006; c.beginPath(); for (const y of [-0.012, 0, 0.012]) { c.moveTo(-0.1, y); c.lineTo(0.31, y); } c.stroke();
  c.restore();
}
function mknViolin(c, oy) {
  c.save(); c.translate(0.16, -0.62 + oy); c.rotate(0.35);
  c.lineWidth = 0.014; c.strokeStyle = MKN_OL;
  c.fillStyle = "#2a1a0c"; c.fillRect(0.04, -0.012, 0.16, 0.024);
  c.beginPath(); c.arc(-0.03, 0, 0.055, 0, MKN_TAU); c.arc(0.04, 0, 0.045, 0, MKN_TAU); c.fillStyle = "#a8431e"; c.fill("nonzero");
  c.beginPath(); c.arc(-0.03, 0, 0.055, 0, MKN_TAU); c.stroke();
  c.restore();
}
function mknTrumpet(c, oy) {
  const g = c.createRadialGradient(0.03, -0.62 + oy, 0.01, 0.03, -0.6 + oy, 0.08);
  g.addColorStop(0, "#5a3a0a"); g.addColorStop(0.45, "#c8952a"); g.addColorStop(1, "#ffe08a");
  c.fillStyle = "#e0b040"; c.fillRect(0.0, -0.76 + oy, 0.03, 0.12);
  c.fillStyle = "#c8952a"; c.fillRect(-0.02, -0.69 + oy, 0.08, 0.05);
  c.beginPath(); c.ellipse(0.03, -0.6 + oy, 0.075, 0.065, 0, 0, MKN_TAU); c.fillStyle = g; c.fill(); c.strokeStyle = "#7a5a10"; c.lineWidth = 0.012; c.stroke();
}
function mknTrumpetDown(c, oy) {
  c.save(); c.translate(0.21, -0.36 + oy); c.rotate(1.3);
  c.fillStyle = "#e0b040"; c.fillRect(-0.02, -0.015, 0.2, 0.03);
  c.beginPath(); c.moveTo(0.18, -0.02); c.lineTo(0.26, -0.06); c.lineTo(0.26, 0.06); c.lineTo(0.18, 0.02); c.closePath(); c.fillStyle = "#f2c94c"; c.fill();
  c.restore();
}
function mknSax(c, oy) {
  c.lineCap = "round";
  c.strokeStyle = "#7a5a10"; c.lineWidth = 0.075;
  c.beginPath(); c.moveTo(-0.01, -0.73 + oy); c.quadraticCurveTo(-0.06, -0.55 + oy, 0.0, -0.4 + oy); c.quadraticCurveTo(0.05, -0.33 + oy, 0.13, -0.42 + oy); c.stroke();
  c.strokeStyle = "#e0b040"; c.lineWidth = 0.05; c.stroke();
  c.fillStyle = "#ffe08a"; c.beginPath(); c.ellipse(0.14, -0.45 + oy, 0.055, 0.035, -0.6, 0, MKN_TAU); c.fill();
  c.fillStyle = "#5a3a0a"; c.beginPath(); c.ellipse(0.145, -0.455 + oy, 0.035, 0.02, -0.6, 0, MKN_TAU); c.fill();
  c.fillStyle = "#fff4c2"; for (const [x, y] of [[-0.035, -0.6], [-0.03, -0.53], [-0.02, -0.47]]) { c.beginPath(); c.arc(x, y + oy, 0.012, 0, MKN_TAU); c.fill(); }
}
function mknAccordion(c, oy, open) {
  const y0 = -0.56 + oy, h = 0.24;
  c.lineWidth = 0.014; c.strokeStyle = MKN_OL;
  c.fillStyle = "#b8202a"; c.fillRect(-0.2 - open * 0.5, y0, 0.1, h); c.strokeRect(-0.2 - open * 0.5, y0, 0.1, h);
  c.fillStyle = "#b8202a"; c.fillRect(0.1 + open * 0.5, y0, 0.1, h); c.strokeRect(0.1 + open * 0.5, y0, 0.1, h);
  c.fillStyle = "#f4efe6"; c.fillRect(-0.19 - open * 0.5, y0 + 0.02, 0.04, h - 0.04);
  c.fillStyle = "#2a2a2a"; for (let i = 0; i < 5; i++) c.fillRect(-0.18 - open * 0.5, y0 + 0.04 + i * 0.04, 0.025, 0.015);
  const bx0 = -0.1 - open * 0.5, bw = 0.2 + open;
  c.fillStyle = "#2a2a3a"; c.fillRect(bx0, y0 + 0.01, bw, h - 0.02);
  c.strokeStyle = "#e8e2d6"; c.lineWidth = 0.008; c.beginPath();
  for (let i = 1; i < 8; i++) { const x = bx0 + (bw * i) / 8; c.moveTo(x, y0 + 0.01); c.lineTo(x, y0 + h - 0.01); } c.stroke();
  c.fillStyle = "#e0c060"; for (const x of [0.12 + open * 0.5, 0.16 + open * 0.5]) for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(x, y0 + 0.05 + i * 0.05, 0.01, 0, MKN_TAU); c.fill(); }
}
function mknDrum(c, oy, kind) {
  const dj = kind === "djembe";
  const topY = dj ? -0.27 : -0.25, rx = dj ? 0.12 : 0.095;
  c.lineWidth = 0.016; c.strokeStyle = MKN_OL;
  c.beginPath();
  c.moveTo(-rx, topY); c.quadraticCurveTo(-rx * 0.9, topY + 0.1, -rx * 0.35, topY + 0.15);
  c.lineTo(-rx * 0.6, dj ? 0.0 : -0.04); c.lineTo(rx * 0.6, dj ? 0.0 : -0.04); c.lineTo(rx * 0.35, topY + 0.15);
  c.quadraticCurveTo(rx * 0.9, topY + 0.1, rx, topY); c.closePath();
  c.fillStyle = dj ? "#7a4a22" : "#c9a24a"; c.fill(); c.stroke();
  c.strokeStyle = dj ? "#e8d8b0" : "#5a2a10"; c.lineWidth = 0.01; c.beginPath();
  if (dj) { for (let i = 0; i < 6; i++) { const x = -rx + (i / 5) * rx * 2; c.moveTo(x, topY + 0.01); c.lineTo(x * 0.5 + (i % 2 ? 0.02 : -0.02), topY + 0.13); } }
  else { c.moveTo(-rx * 0.8, topY + 0.06); c.lineTo(rx * 0.8, topY + 0.06); c.moveTo(-rx * 0.6, topY + 0.1); c.lineTo(rx * 0.6, topY + 0.1); }
  c.stroke();
  c.beginPath(); c.ellipse(0, topY, rx, rx * 0.38, 0, 0, MKN_TAU); c.fillStyle = "#f2e6c9"; c.fill(); c.strokeStyle = MKN_OL; c.lineWidth = 0.016; c.stroke();
}

// ---------- Drawing the night things ----------

function mknDrawTable(ctx, e, fade) {
  const t = MK.tile;
  for (const s of e.seats) mknDrawPerson(ctx, s, fade); // (behind and beside the table: their knees go under it)
  if (fade < 1) ctx.globalAlpha = fade;
  const x = e.x, y = e.y, cafe = e.style === "cafe";
  ctx.fillStyle = "rgba(20,10,5,0.25)"; mkEllipse(ctx, x, y + t * 0.04, t * 0.34, t * 0.1); ctx.fill();
  ctx.fillStyle = "#2b2b30"; ctx.fillRect(x - t * 0.03, y - t * 0.42, t * 0.06, t * 0.42);
  ctx.fillStyle = "#2b2b30"; mkEllipse(ctx, x, y, t * 0.16, t * 0.05); ctx.fill();
  const topY = y - t * 0.44;
  ctx.fillStyle = cafe ? "#e9e4d8" : "#6b4a2b"; mkEllipse(ctx, x, topY + t * 0.03, t * 0.38, t * 0.2); ctx.fill();
  ctx.fillStyle = cafe ? "#f7f3ea" : "#8a6038"; mkEllipse(ctx, x, topY, t * 0.38, t * 0.2); ctx.fill();
  ctx.strokeStyle = "rgba(40,24,18,0.5)"; ctx.lineWidth = 1; ctx.stroke();
  // a candle in a jar, two cups
  ctx.fillStyle = "rgba(255,220,150,0.85)"; ctx.fillRect(x - t * 0.035, topY - t * 0.09, t * 0.07, t * 0.09);
  ctx.fillStyle = "#fff2b0"; mkEllipse(ctx, x, topY - t * 0.11, t * 0.018, t * 0.03); ctx.fill();
  ctx.fillStyle = "#f4efe6"; ctx.fillRect(x - t * 0.24, topY - t * 0.05, t * 0.06, t * 0.06); ctx.fillRect(x + t * 0.17, topY - t * 0.02, t * 0.06, t * 0.06);
  ctx.globalAlpha = 1;
}

function mknDrawFire(ctx, e, fade) {
  const t = MK.tile, x = e.x, y = e.y, time = mk.time + e.seed;
  if (fade < 1) ctx.globalAlpha = fade;
  if (!e.pit) {
    // stones in a ring
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * MKN_TAU;
      const sx = x + Math.cos(a) * t * 0.34, sy = y + Math.sin(a) * t * 0.16;
      ctx.fillStyle = i % 2 ? "#6d6a66" : "#85817b"; mkEllipse(ctx, sx, sy, t * 0.08, t * 0.055); ctx.fill();
    }
  }
  ctx.fillStyle = "#1e1410"; mkEllipse(ctx, x, y, t * 0.26, t * 0.11); ctx.fill();
  // logs
  ctx.lineCap = "round";
  for (const [a, b] of [[-0.25, 0.22], [0.25, -0.2], [0, 0.0]]) {
    ctx.strokeStyle = "#4a2e18"; ctx.lineWidth = t * 0.09;
    ctx.beginPath(); ctx.moveTo(x - t * 0.24, y + t * (0.03 + a * 0.1)); ctx.lineTo(x + t * 0.24, y + t * (0.03 + b * 0.1)); ctx.stroke();
  }
  ctx.fillStyle = "#ff7b2a"; mkEllipse(ctx, x, y + t * 0.02, t * 0.16, t * 0.05); ctx.fill();
  // the flames
  for (let i = 0; i < 5; i++) {
    const fx = x + (i - 2) * t * 0.07;
    const h = t * (0.5 + 0.16 * Math.sin(time * 9 + i * 1.7) + 0.09 * Math.sin(time * 15 + i * 3.1)) * (i === 2 ? 1.35 : i === 1 || i === 3 ? 1.1 : 0.8);
    const w = t * 0.11;
    const sway = Math.sin(time * 5 + i) * t * 0.04;
    const g = ctx.createLinearGradient(fx, y, fx, y - h);
    g.addColorStop(0, "#fff3a0"); g.addColorStop(0.35, "#ffb030"); g.addColorStop(0.8, "rgba(240,70,20,0.8)"); g.addColorStop(1, "rgba(200,40,10,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(fx - w, y);
    ctx.quadraticCurveTo(fx - w * 1.1, y - h * 0.5, fx + sway, y - h);
    ctx.quadraticCurveTo(fx + w * 1.1, y - h * 0.5, fx + w, y);
    ctx.closePath(); ctx.fill();
  }
  // sparks
  ctx.fillStyle = "#ffd27a";
  for (let i = 0; i < 6; i++) {
    const f = (time * 0.6 + i / 6) % 1;
    ctx.globalAlpha = (1 - f) * fade;
    ctx.fillRect(x + Math.sin(i * 7 + f * 6) * t * 0.2, y - t * 0.3 - f * t * 1.1, 2, 2);
  }
  ctx.globalAlpha = 1;
}

function mknDrawFood(ctx, e, fade) {
  const t = MK.tile, x = e.x, y = e.y;
  const v = e.vendor;
  if (e.style === "truck") { mknDrawTruck(ctx, e, fade); return; }
  // the vendor stands behind the cart
  mknDrawPerson(ctx, v, fade);
  if (fade < 1) ctx.globalAlpha = fade;
  const w = t * 1.5, h = t * 0.5, top = y - h;
  ctx.fillStyle = "rgba(20,10,5,0.3)"; mkEllipse(ctx, x, y + t * 0.03, w * 0.55, t * 0.1); ctx.fill();
  // wheels
  ctx.fillStyle = "#2a2a2a"; for (const k of [-1, 1]) { mkEllipse(ctx, x + k * w * 0.36, y - t * 0.02, t * 0.1, t * 0.1); ctx.fill(); }
  // the cart's body + counter
  ctx.fillStyle = mkShade(e.sign, -0.15); mkRoundRect(ctx, x - w / 2, top, w, h * 0.85, 4); ctx.fill();
  ctx.fillStyle = "#f0e6d0"; ctx.fillRect(x - w / 2, top - t * 0.06, w, t * 0.1);
  ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x - w / 2 + 3, top + 4, w - 6, 3);
  if (e.style === "trompo") {
    // the trompo: a spinning cone of meat with a pineapple on top, and a little fire behind it
    const cx = x - w * 0.22, cy = top - t * 0.06;
    const turn = mk.time * 2;
    ctx.fillStyle = "#3a3a3a"; ctx.fillRect(cx - 2, cy - t * 0.75, 4, t * 0.75);
    ctx.beginPath(); ctx.moveTo(cx - t * 0.16, cy - t * 0.62); ctx.lineTo(cx + t * 0.16, cy - t * 0.62); ctx.lineTo(cx + t * 0.08, cy - t * 0.12); ctx.lineTo(cx - t * 0.08, cy - t * 0.12); ctx.closePath();
    ctx.fillStyle = "#b5451b"; ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(255,170,80,0.6)"; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) { const yy = cy - t * 0.6 + ((i * 0.09 + turn * 0.05) % 0.5) * t; ctx.beginPath(); ctx.moveTo(cx - t * 0.2, yy); ctx.lineTo(cx + t * 0.2, yy + 3); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = "#f2c94c"; mkEllipse(ctx, cx, cy - t * 0.7, t * 0.07, t * 0.08); ctx.fill();
    ctx.fillStyle = "#3f9b5a"; ctx.beginPath(); ctx.moveTo(cx - t * 0.06, cy - t * 0.76); ctx.lineTo(cx, cy - t * 0.9); ctx.lineTo(cx + t * 0.06, cy - t * 0.76); ctx.fill();
    // tortillas and bowls
    ctx.fillStyle = "#f4e2b0"; for (let i = 0; i < 3; i++) { mkEllipse(ctx, x + w * 0.1 + i * t * 0.15, top - t * 0.03, t * 0.08, t * 0.03); ctx.fill(); }
  } else if (e.style === "grill") {
    ctx.fillStyle = "#333"; ctx.fillRect(x - w * 0.4, top - t * 0.1, w * 0.55, t * 0.08);
    ctx.fillStyle = "#c0623a"; for (let i = 0; i < 4; i++) { mkRoundRect(ctx, x - w * 0.36 + i * t * 0.17, top - t * 0.14, t * 0.13, t * 0.05, 3); ctx.fill(); }
    ctx.fillStyle = "#f2c94c"; mkRoundRect(ctx, x + w * 0.22, top - t * 0.12, t * 0.1, t * 0.08, 2); ctx.fill();
  } else {
    // bread / corn in a basket under a little lamp
    ctx.fillStyle = "#8a5a32"; mkRoundRect(ctx, x - w * 0.38, top - t * 0.12, w * 0.4, t * 0.12, 4); ctx.fill();
    ctx.fillStyle = e.sign === "#27ae60" ? "#f2c94c" : "#e0b070";
    for (let i = 0; i < 4; i++) { mkEllipse(ctx, x - w * 0.32 + i * t * 0.13, top - t * 0.13, t * 0.07, t * 0.045); ctx.fill(); }
    ctx.fillStyle = "#c0c6cc"; mkRoundRect(ctx, x + w * 0.1, top - t * 0.16, t * 0.3, t * 0.14, 3); ctx.fill();
  }
  // a pole with a sign and a light bulb
  const px = x + w * 0.44;
  ctx.fillStyle = "#3a3a3a"; ctx.fillRect(px - 1.5, top - t * 0.95, 3, t * 0.95);
  ctx.fillStyle = e.sign; mkRoundRect(ctx, px - t * 0.32, top - t * 1.15, t * 0.64, t * 0.26, 5); ctx.fill();
  ctx.fillStyle = "#fffdf5"; ctx.font = `${Math.round(t * 0.2)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(e.style === "trompo" ? "🌮" : e.style === "grill" ? "🌭" : e.vendor.lines === "elote" ? "🌽" : e.vendor.lines === "churro" ? "🍩" : "🥙", px, top - t * 1.02);
  ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
  e.lamp = [px, top - t * 0.85];
  // steam
  ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const f = (mk.time * 0.5 + i / 3 + e.seed) % 1;
    const sx = x - w * 0.2 + i * t * 0.15, sy = top - t * 0.15 - f * t * 0.6;
    ctx.globalAlpha = (1 - f) * 0.8 * fade;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 4, sy - 6, sx, sy - 12); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function mknDrawTruck(ctx, e, fade) {
  const t = MK.tile, x = e.x, y = e.y;
  const w = t * 2.7, bodyH = t * 1.15, top = y - bodyH;
  if (fade < 1) ctx.globalAlpha = fade;
  ctx.fillStyle = "rgba(20,10,5,0.3)"; mkEllipse(ctx, x, y + t * 0.02, w * 0.55, t * 0.12); ctx.fill();
  // the roof (seen from above) and the side facing you
  ctx.fillStyle = "#dfe4ea"; mkRoundRect(ctx, x - w / 2, top - t * 0.45, w, t * 0.5, 8); ctx.fill();
  ctx.fillStyle = "#c8ced6"; ctx.fillRect(x - w * 0.1, top - t * 0.38, w * 0.2, t * 0.2);
  ctx.fillStyle = e.sign; mkRoundRect(ctx, x - w / 2, top, w, bodyH - t * 0.12, 8); ctx.fill();
  ctx.fillStyle = mkShade(e.sign, 0.25); ctx.fillRect(x - w / 2 + 4, top + 4, w - 8, 4);
  // the cab on the right
  ctx.fillStyle = mkShade(e.sign, -0.2); mkRoundRect(ctx, x + w * 0.3, top + t * 0.2, w * 0.2, bodyH - t * 0.32, 6); ctx.fill();
  ctx.fillStyle = "#8fb8d8"; ctx.fillRect(x + w * 0.33, top + t * 0.28, w * 0.13, t * 0.3);
  // the serving window, lit up, with the cook inside
  const wx = x - w * 0.38, ww = w * 0.6, wy = top + t * 0.18, wh = t * 0.5;
  ctx.fillStyle = "#ffe7a8"; ctx.fillRect(wx, wy, ww, wh);
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  const v = e.vendor; v.x = wx + ww * 0.5; v.y = wy + wh + t * 0.45;
  mknDrawPerson(ctx, v, fade);
  ctx.restore();
  if (fade < 1) ctx.globalAlpha = fade;
  ctx.fillStyle = "#9aa3ad"; ctx.fillRect(wx - 3, wy + wh, ww + 6, t * 0.07);
  // an awning over the window
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#ffffff" : mkShade(e.sign, -0.3); ctx.fillRect(wx - 4 + i * (ww + 8) / 6, wy - t * 0.14, (ww + 8) / 6, t * 0.12); }
  // the menu sign with the food's picture
  ctx.fillStyle = "#2b2b30"; mkRoundRect(ctx, x - w * 0.18, top - t * 0.36, w * 0.36, t * 0.3, 5); ctx.fill();
  ctx.fillStyle = "#fffdf5"; ctx.font = `${Math.round(t * 0.22)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(e.icon || "🍔", x, top - t * 0.2); ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
  // wheels
  ctx.fillStyle = "#1e1e1e"; for (const k of [-0.32, 0.34]) { mkEllipse(ctx, x + k * w, y - t * 0.08, t * 0.15, t * 0.13); ctx.fill(); ctx.fillStyle = "#777"; mkEllipse(ctx, x + k * w, y - t * 0.08, t * 0.06, t * 0.05); ctx.fill(); ctx.fillStyle = "#1e1e1e"; }
  e.window = [wx, wy, ww, wh];
  ctx.globalAlpha = 1;
}

function mknDrawBooth(ctx, e, fade) {
  const t = MK.tile, x = e.x, y = e.y, dj = e.dj;
  const beat = mknBeat();
  mknDrawPerson(ctx, dj, fade);
  if (fade < 1) ctx.globalAlpha = fade;
  // headphones on the DJ
  const H = t * MK_NIGHT.personHeight * mknSize(dj.look);
  ctx.save(); ctx.translate(dj.x, dj.y); ctx.scale(H, H);
  ctx.strokeStyle = "#16161a"; ctx.lineWidth = 0.04; ctx.beginPath(); ctx.arc(0, -0.84, 0.22, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.fillStyle = "#16161a"; for (const k of [-1, 1]) { mkEllipse(ctx, k * 0.21, -0.8, 0.05, 0.07); ctx.fill(); }
  ctx.restore();
  // the table with the decks
  const w = t * 1.9, h = t * 0.5, top = y - h;
  ctx.fillStyle = "rgba(20,10,5,0.3)"; mkEllipse(ctx, x, y + t * 0.03, w * 0.55, t * 0.1); ctx.fill();
  ctx.fillStyle = "#1c1c22"; ctx.fillRect(x - w / 2, top, w, h);
  // the LED strip in front (changes color with the beat)
  const hue = (beat.n * 47) % 360;
  for (let i = 0; i < 12; i++) { ctx.fillStyle = `hsl(${(hue + i * 30) % 360},90%,${55 + 20 * Math.max(0, 1 - beat.f * 2)}%)`; ctx.fillRect(x - w / 2 + 4 + i * (w - 8) / 12, top + h * 0.55, (w - 8) / 12 - 2, h * 0.16); }
  ctx.fillStyle = "#2b2b33"; ctx.fillRect(x - w / 2 - 2, top - t * 0.2, w + 4, t * 0.22);
  // two turntables + a mixer + a laptop
  for (const k of [-1, 1]) {
    const cx = x + k * w * 0.3, cy = top - t * 0.09;
    ctx.fillStyle = "#0e0e12"; mkEllipse(ctx, cx, cy, t * 0.2, t * 0.085); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1.2; const a = mk.time * 6 * k;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * t * 0.17, cy + Math.sin(a) * t * 0.07); ctx.stroke();
    ctx.fillStyle = k < 0 ? "#e74c3c" : "#3498db"; mkEllipse(ctx, cx, cy, t * 0.04, t * 0.02); ctx.fill();
  }
  ctx.fillStyle = "#44444e"; ctx.fillRect(x - t * 0.12, top - t * 0.17, t * 0.24, t * 0.14);
  ctx.fillStyle = "#9fd8ff"; ctx.fillRect(x - t * 0.1, top - t * 0.36, t * 0.2, t * 0.15);
  ctx.globalAlpha = 1;
  // the DJ's hands: one on a deck, one up with the beat now and then
  ctx.save(); ctx.translate(dj.x, dj.y); ctx.scale(H, H);
  const col = mkLookColors(dj.look);
  const L = [-0.168, -0.567], R = [0.168, -0.567];
  const scratch = Math.sin(mk.time * 7) * 0.03;
  mknArm(ctx, L[0], L[1], -0.3 + scratch, -0.15, 0.05, col.shirt, col.skin);
  if (Math.floor(beat.n / 4) % 3 === 2) mknArm(ctx, R[0], R[1], 0.25, -0.85 - Math.abs(Math.sin(beat.b * Math.PI)) * 0.06, 0.05, col.shirt, col.skin);
  else mknArm(ctx, R[0], R[1], 0.12, -0.2, -0.05, col.shirt, col.skin);
  ctx.restore();
}

function mknDrawSpeaker(ctx, e, fade) {
  const t = MK.tile, x = e.x, y = e.y, beat = mknBeat();
  const pump = 1 + Math.max(0, 1 - beat.f * 3) * 0.12;
  if (fade < 1) ctx.globalAlpha = fade;
  ctx.fillStyle = "rgba(20,10,5,0.3)"; mkEllipse(ctx, x, y, t * 0.26, t * 0.08); ctx.fill();
  ctx.fillStyle = "#1a1a1e"; mkRoundRect(ctx, x - t * 0.24, y - t * 0.95, t * 0.48, t * 0.95, 4); ctx.fill();
  ctx.fillStyle = "#2c2c33"; ctx.fillRect(x - t * 0.24, y - t * 1.03, t * 0.48, t * 0.1);
  ctx.fillStyle = "#3a3a44"; mkEllipse(ctx, x, y - t * 0.33, t * 0.16 * pump, t * 0.16 * pump); ctx.fill();
  ctx.fillStyle = "#101014"; mkEllipse(ctx, x, y - t * 0.33, t * 0.07 * pump, t * 0.07 * pump); ctx.fill();
  ctx.fillStyle = "#3a3a44"; mkEllipse(ctx, x, y - t * 0.74, t * 0.08, t * 0.08); ctx.fill();
  ctx.globalAlpha = 1;
}

function mknDrawScope(ctx, e, fade) {
  const t = MK.tile, x = e.x, y = e.y;
  if (fade < 1) ctx.globalAlpha = fade;
  ctx.strokeStyle = "#2a2a30"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - t * 0.55); ctx.lineTo(x - t * 0.22, y); ctx.moveTo(x, y - t * 0.55); ctx.lineTo(x + t * 0.22, y); ctx.moveTo(x, y - t * 0.55); ctx.lineTo(x + t * 0.03, y + t * 0.08); ctx.stroke();
  ctx.save(); ctx.translate(x, y - t * 0.6); ctx.rotate(-0.7);
  ctx.fillStyle = "#e8eaee"; mkRoundRect(ctx, -t * 0.3, -t * 0.07, t * 0.62, t * 0.14, t * 0.05); ctx.fill();
  ctx.fillStyle = "#2a2a30"; ctx.fillRect(t * 0.28, -t * 0.085, t * 0.06, t * 0.17); ctx.fillRect(-t * 0.34, -t * 0.035, t * 0.06, t * 0.07);
  ctx.restore();
  ctx.globalAlpha = 1;
}

function mknDrawSteps(ctx, e, fade) {
  const t = MK.tile;
  if (fade < 1) ctx.globalAlpha = fade;
  ctx.fillStyle = "#8d877d"; mkRoundRect(ctx, e.x - e.w / 2, e.y - t * 0.3, e.w, t * 0.32, 6); ctx.fill();
  ctx.fillStyle = "#a7a196"; ctx.fillRect(e.x - e.w / 2 + 3, e.y - t * 0.3, e.w - 6, t * 0.08);
  ctx.globalAlpha = 1;
}

function mknDrawScreen(ctx, e, fade) {
  const t = MK.tile, x = e.x, y = e.y;
  if (fade < 1) ctx.globalAlpha = fade;
  ctx.fillStyle = "#2a2a30"; ctx.fillRect(x - 2, y - t * 0.5, 4, t * 0.5);
  ctx.fillStyle = "#16161c"; mkRoundRect(ctx, x - t * 0.5, y - t * 1.1, t * 1.0, t * 0.62, 4); ctx.fill();
  ctx.fillStyle = "#1f3f8a"; ctx.fillRect(x - t * 0.45, y - t * 1.05, t * 0.9, t * 0.52);
  // the karaoke words: a bar that fills up as the line is sung
  const f = (mk.time * 0.25) % 1;
  ctx.fillStyle = "rgba(255,255,255,0.75)"; for (let i = 0; i < 2; i++) ctx.fillRect(x - t * 0.36, y - t * 0.92 + i * t * 0.18, t * 0.72, t * 0.06);
  ctx.fillStyle = "#ffd23f"; ctx.fillRect(x - t * 0.36, y - t * 0.92, t * 0.72 * f, t * 0.06);
  ctx.font = `${Math.round(t * 0.16)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center"; ctx.fillStyle = "#fff";
  ctx.fillText("🎤", x, y - t * 0.58); ctx.textAlign = "start";
  ctx.globalAlpha = 1;
}

function mknDrawCase(ctx, e, fade) {
  const t = MK.tile;
  if (fade < 1) ctx.globalAlpha = fade;
  ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(-0.15);
  ctx.fillStyle = "#3a2418"; mkRoundRect(ctx, -t * 0.32, -t * 0.12, t * 0.64, t * 0.24, t * 0.1); ctx.fill();
  ctx.fillStyle = "#8a1f3a"; mkRoundRect(ctx, -t * 0.28, -t * 0.09, t * 0.56, t * 0.18, t * 0.08); ctx.fill();
  ctx.fillStyle = "#f2c94c"; for (let i = 0; i < 5; i++) { mkEllipse(ctx, -t * 0.15 + i * t * 0.07, (i % 2 ? -1 : 1) * t * 0.03, t * 0.03, t * 0.02); ctx.fill(); }
  ctx.restore(); ctx.globalAlpha = 1;
}

// ---------- The two drawing hooks ----------

function mkNightSprites(sprites, ctx) {
  if (!mk.zone) return;
  const fade = mkNightFade();
  if (fade <= 0) return;
  const N = mknPlan(mk.zone);
  if (!N.ents.length) return;
  const t = MK.tile;
  for (const e of N.ents) {
    if (e.hidden) continue;
    const draw = {
      mus: mknDrawPerson, dancer: mknDrawPerson, stander: mknDrawPerson, sitter: mknDrawPerson, juggler: mknDrawPerson,
      table: mknDrawTable, fire: mknDrawFire, food: mknDrawFood, booth: mknDrawBooth, speaker: mknDrawSpeaker,
      scope: mknDrawScope, steps: mknDrawSteps, screen: mknDrawScreen, case: mknDrawCase,
    }[e.kind];
    if (!draw) continue;
    const sortY = e.kind === "table" ? e.y + t * 0.3 : e.kind === "steps" ? e.y - t * 0.6 : e.kind === "case" ? e.y - t * 0.3 : e.y;
    sprites.push({ x: e.x, y: sortY, draw: () => { try { draw(ctx, e, fade); } catch (error) { reportProblem(error, "market night"); } } });
  }
}

function mkDrawNightOver(ctx, z, view) {
  const fade = mkNightFade();
  if (fade <= 0 || !z) return;
  const N = mknPlan(z);
  const t = MK.tile, time = mk.time;
  try {
    // the wires of the string lights (dark lines), then the bulbs (glowing)
    if (N.wires.length) {
      ctx.globalAlpha = 0.55 * fade; ctx.strokeStyle = "#1a1410"; ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const w of N.wires) { const p = w.pts; if (!mknInView(view, p[0][0], p[0][1], t * 6) && !mknInView(view, p[p.length - 1][0], p[p.length - 1][1], t * 6)) continue; p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    for (const b of N.bulbs) {
      if (!mknInView(view, b.x, b.y, t)) continue;
      if (b.style === "papel") { // a little paper flag hanging from the string (lit by the bulbs)
        ctx.globalAlpha = 0.9 * fade; ctx.fillStyle = b.c;
        const sw = Math.sin(time * 2 + b.p) * 1.5;
        ctx.beginPath(); ctx.moveTo(b.x - 6, b.y); ctx.lineTo(b.x + 6, b.y); ctx.lineTo(b.x + 6 + sw, b.y + 11); ctx.lineTo(b.x + sw, b.y + 8); ctx.lineTo(b.x - 6 + sw, b.y + 11); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(b.x - 2 + sw * 0.5, b.y + 3, 4, 3);
        ctx.globalAlpha = 1;
      } else if (b.style === "lanterns") { // a hanging lantern
        ctx.globalAlpha = fade; ctx.strokeStyle = "#2a1a10"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x, b.y + 5); ctx.stroke();
        ctx.fillStyle = "#3a2410"; ctx.fillRect(b.x - 3, b.y + 4, 6, 2);
        ctx.fillStyle = b.c; ctx.beginPath(); ctx.moveTo(b.x, b.y + 5); ctx.quadraticCurveTo(b.x + 7, b.y + 11, b.x, b.y + 18); ctx.quadraticCurveTo(b.x - 7, b.y + 11, b.x, b.y + 5); ctx.fill();
        ctx.fillStyle = "rgba(255,250,220,0.85)"; mkEllipse(ctx, b.x, b.y + 11, 2, 4); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const b of N.bulbs) {
      if (!mknInView(view, b.x, b.y, t)) continue;
      const tw = 0.82 + Math.sin(time * 2.3 + b.p) * 0.18;
      if (b.style === "papel") { if (b.p > 4.5) { mknGlow(ctx, b.x, b.y, t * 0.32, "#ffe2a0", 0.55 * fade * tw); mknGlow(ctx, b.x, b.y, 3, "#ffffff", 0.9 * fade); } continue; }
      if (b.style === "lanterns") { mknGlow(ctx, b.x, b.y + 11, t * 0.75, b.c, 0.5 * fade * tw); mknGlow(ctx, b.x, b.y + 11, t * 0.18, "#fff6d0", 0.6 * fade); continue; }
      mknGlow(ctx, b.x, b.y, t * 0.3, b.c, 0.26 * fade * tw);
      mknGlow(ctx, b.x, b.y, t * 0.08, b.c, 0.95 * fade, true);
    }
    // stars and fireflies
    for (const s of N.stars) {
      if (!mknInView(view, s.x, s.y, 4)) continue;
      const tw = 0.55 + 0.45 * Math.sin(time * s.s + s.p);
      ctx.globalAlpha = Math.min(1, 0.9 * fade * tw); ctx.fillStyle = "#fffdf0";
      ctx.fillRect(s.x - s.r / 2, s.y - s.r / 2, s.r, s.r);
      if (s.r > 2) mknGlow(ctx, s.x, s.y, s.r * 3, "#cfe0ff", 0.5 * fade * tw);
    }
    ctx.globalAlpha = 1;
    if (N.milky && mknInView(view, N.milky.x + N.milky.w / 2, N.milky.y, N.milky.w)) {
      const m = N.milky, g = ctx.createLinearGradient(m.x, m.y + m.h, m.x + m.w, m.y);
      g.addColorStop(0, "rgba(180,190,255,0)"); g.addColorStop(0.45, `rgba(190,200,255,${0.16 * fade})`); g.addColorStop(0.55, `rgba(220,210,255,${0.2 * fade})`); g.addColorStop(1, "rgba(180,190,255,0)");
      ctx.fillStyle = g; ctx.fillRect(m.x, m.y, m.w, m.h);
    }
    for (const f of N.flies) {
      const x = f.x + Math.sin(time * f.a + f.p) * t * 0.8, y = f.y + Math.cos(time * f.b + f.p * 1.3) * t * 0.5;
      if (!mknInView(view, x, y, t)) continue;
      const on = Math.pow(Math.max(0, Math.sin(time * f.c + f.p)), 3);
      if (on < 0.05) continue;
      mknGlow(ctx, x, y, t * 0.22, "#c8ff6a", 0.8 * on * fade);
      mknGlow(ctx, x, y, 3, "#fbffd8", on * fade);
    }
    // fire light, food stands, candles, the DJ's beams, phones, the juggler's fire
    for (const f of N.fires) {
      if (!mknInView(view, f.x, f.y, t * 4)) continue;
      const fl = 0.85 + 0.15 * Math.sin(time * 11 + f.seed) + 0.08 * Math.sin(time * 23);
      mknGlow(ctx, f.x, f.y - t * 0.25, t * 3.6 * fl, "#ff8a2a", 0.5 * fade);
      mknGlow(ctx, f.x, f.y - t * 0.35, t * 1.2 * fl, "#ffd27a", 0.6 * fade);
    }
    for (const e of N.ents) {
      if (!mknInView(view, e.x, e.y, t * 3)) continue;
      if (e.kind === "table") mknGlow(ctx, e.x, e.y - t * 0.55, t * 0.9, "#ffcf7a", (0.45 + 0.08 * Math.sin(time * 9 + e.n)) * fade);
      else if (e.kind === "food" && e.style !== "truck" && e.lamp) { mknGlow(ctx, e.lamp[0], e.lamp[1], t * 1.7, "#ffd59a", 0.5 * fade); mknGlow(ctx, e.lamp[0], e.lamp[1] - t * 0.15, t * 0.6, e.sign, 0.5 * fade); }
      else if (e.kind === "food" && e.window) { const [wx, wy, ww, wh] = e.window; mknGlow(ctx, wx + ww / 2, wy + wh / 2, ww * 0.9, "#ffd59a", 0.5 * fade); mknGlow(ctx, wx + ww / 2, wy + wh + t * 0.5, ww * 0.8, "#ffcf8a", 0.3 * fade); }
      else if (e.kind === "booth") mknDrawBeams(ctx, e, fade);
      else if (e.kind === "screen") mknGlow(ctx, e.x, e.y - t * 0.8, t * 1.3, "#6a8cff", 0.45 * fade);
      else if (e.light && (e.hold === "phone" || e.hold === "glow")) {
        const H = t * MK_NIGHT.personHeight * mknSize(e.look);
        mknGlow(ctx, e.x + e.light[0] * H, e.y + e.light[1] * H, t * 0.45, e.hold === "glow" ? ["#7cff6b", "#ff6bd6", "#6bd5ff"][e.n % 3] : "#fff6dc", 0.55 * fade);
      } else if (e.kind === "juggler" && e.balls) {
        const H = t * MK_NIGHT.personHeight * mknSize(e.look);
        for (const [bx, by] of e.balls) { mknGlow(ctx, e.x + bx * H, e.y + by * H - 2, t * 0.5, "#ff9a2a", 0.6 * fade); mknGlow(ctx, e.x + bx * H, e.y + by * H - 2, t * 0.15, "#fff2b0", 0.9 * fade); }
        mknGlow(ctx, e.x, e.y - t * 1.0, t * 1.8, "#ff8a2a", 0.25 * fade);
      }
    }
    ctx.restore();
    if (N.show) mknDrawShow(ctx, N.show, fade, view);
    // my notes and hearts while I dance
    if (mkn.dance) {
      ctx.font = `${Math.round(t * 0.3)}px "Segoe UI Emoji", sans-serif`; ctx.textAlign = "center";
      for (let i = 0; i < 4; i++) {
        const f = (time * 0.7 + i / 4) % 1;
        ctx.globalAlpha = Math.sin(f * Math.PI);
        ctx.fillText(["🎵", "💖", "🎶", "✨"][i], mk.me.x + Math.sin(i * 2.1 + f * 4) * t * 0.55, mk.me.y - t * 1.1 - f * t * 0.9);
      }
      ctx.globalAlpha = 1; ctx.textAlign = "start";
    }
    // the speech bubble
    if (mkn.bubble && mkn.bubble.until > time) mknDrawBubble(ctx, mkn.bubble, view);
  } catch (error) { ctx.restore(); reportProblem(error, "market night over"); }
}

// Colored light beams sweeping the dance floor in front of the DJ.
function mknDrawBeams(ctx, e, fade) {
  const t = MK.tile, beat = mknBeat();
  const cols = ["#ff3cac", "#2b86c5", "#784ba0", "#00f5d4", "#fee440"];
  for (let i = 0; i < 4; i++) {
    const a = Math.sin(mk.time * (0.7 + i * 0.23) + i * 1.7);
    const x = e.x + a * t * 2.2, y = e.y + t * (1.5 + 0.6 * Math.sin(mk.time * 0.9 + i));
    ctx.globalAlpha = 0.22 * fade;
    const g = ctx.createLinearGradient(e.x, e.y - t * 0.6, x, y);
    g.addColorStop(0, cols[(i + beat.n) % cols.length]); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(e.x + (i - 1.5) * t * 0.3, e.y - t * 0.6); ctx.lineTo(x - t * 0.5, y); ctx.lineTo(x + t * 0.5, y); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    mknGlow(ctx, x, y, t * 0.8, cols[(i + beat.n) % cols.length], 0.35 * fade);
  }
}

// The light show on the Old City's wall and the Tower of David: colors washing over the stones, a sweep of beams.
function mknDrawShow(ctx, s, fade, view) {
  if (!mknInView(view, s.x + s.w / 2, s.y + s.h / 2, s.w)) return;
  const t = MK.tile, time = mk.time;
  // the show has 3 parts, 7 seconds each (each fades in and out): rainbow bands, twinkling stars, rising color
  const part = Math.floor(time / 7) % 3, pf = (time % 7) / 7;
  const on = fade * Math.min(1, pf * 5, (1 - pf) * 5);
  const hue = (time * 30) % 360;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.beginPath(); ctx.rect(s.x, s.y, s.w, s.h); ctx.clip();
  // always: soft colored washes drifting along the wall
  for (let i = 0; i < 5; i++) {
    const x = s.x + ((time * 0.5 * t + i * s.w / 5) % (s.w + t * 6)) - t * 3;
    const g = ctx.createRadialGradient(x, s.y + s.h * 0.55, 0, x, s.y + s.h * 0.55, t * 3.4);
    g.addColorStop(0, `hsla(${(hue + i * 72) % 360},85%,60%,${0.2 * fade})`); g.addColorStop(1, `hsla(${(hue + i * 72) % 360},85%,60%,0)`);
    ctx.fillStyle = g; ctx.fillRect(x - t * 3.4, s.y, t * 6.8, s.h);
  }
  if (part === 0) { // soft rainbow bands sweeping across the stones
    for (let i = 0; i < 8; i++) {
      const x = s.x + ((time * 2.4 * t + i * t * 4.4) % (s.w + t * 4)) - t * 2;
      const c = `hsla(${(i * 45 + time * 40) % 360},95%,60%,`;
      const g = ctx.createLinearGradient(x - t * 0.9, 0, x + t * 0.9, 0);
      g.addColorStop(0, c + "0)"); g.addColorStop(0.5, c + (0.42 * on) + ")"); g.addColorStop(1, c + "0)");
      ctx.fillStyle = g; ctx.fillRect(x - t * 0.9, s.y, t * 1.8, s.h);
    }
  } else if (part === 1) { // stars twinkling all over the wall
    for (let i = 0; i < 46; i++) {
      const x = s.x + ((i * 0.6180339) % 1) * s.w, y = s.y + ((i * 0.3819 + 0.13) % 1) * s.h;
      const tw = Math.max(0, Math.sin(time * 2.2 + i * 1.7));
      mknGlow(ctx, x, y, t * 0.42, ["#ffd23f", "#ff4d6d", "#4cc9f0", "#b388ff"][i % 4], 0.75 * tw * on);
      mknGlow(ctx, x, y, t * 0.08, "#ffffff", tw * on);
    }
  } else { // color rising from the bottom like water, then the stones glow
    const h = s.h * Math.min(1, pf * 1.7);
    const g = ctx.createLinearGradient(0, s.y + s.h, 0, s.y + s.h - h);
    g.addColorStop(0, `hsla(${hue},90%,58%,${0.45 * on})`); g.addColorStop(0.85, `hsla(${(hue + 60) % 360},90%,62%,${0.3 * on})`); g.addColorStop(1, `hsla(${(hue + 60) % 360},90%,62%,0)`);
    ctx.fillStyle = g; ctx.fillRect(s.x, s.y + s.h - h, s.w, h);
  }
  ctx.restore();
  // the Tower of David's top and Jaffa Gate always glow (the tower sticks up into the sky, so no clip here)
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  const tg = ctx.createRadialGradient(s.tower, s.y + t * 0.2, 0, s.tower, s.y + t * 0.2, t * 2.2);
  tg.addColorStop(0, `hsla(${(hue + 180) % 360},90%,65%,${0.5 * fade})`); tg.addColorStop(1, `hsla(${(hue + 180) % 360},90%,65%,0)`);
  ctx.fillStyle = tg; ctx.fillRect(s.tower - t * 2.2, s.y - t * 2, t * 4.4, t * 4.4);
  if (s.gate) { const gg = ctx.createRadialGradient(s.gate, s.y + s.h * 0.6, 0, s.gate, s.y + s.h * 0.6, t * 2.2); gg.addColorStop(0, `hsla(${(hue + 90) % 360},90%,62%,${0.35 * fade})`); gg.addColorStop(1, `hsla(${(hue + 90) % 360},90%,62%,0)`); ctx.fillStyle = gg; ctx.fillRect(s.gate - t * 2.2, s.y, t * 4.4, s.h); }
  // searchlights from the square up to the tower
  const tx = s.tower;
  for (let i = 0; i < 3; i++) {
    const bx = tx + (i - 1) * t * 2.6, by = s.y + s.h + t * 1.3;
    const a = Math.sin(time * 0.6 + i * 2) * t * 1.6;
    const g = ctx.createLinearGradient(bx, by, tx + a, s.y - t * 0.4);
    g.addColorStop(0, `rgba(255,255,230,${0.28 * fade})`); g.addColorStop(1, "rgba(255,255,230,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx - 3, by); ctx.lineTo(tx + a - t * 0.45, s.y - t * 0.4); ctx.lineTo(tx + a + t * 0.45, s.y - t * 0.4); ctx.lineTo(bx + 3, by); ctx.closePath(); ctx.fill();
    mknGlow(ctx, bx, by, t * 0.3, "#fffbe0", 0.7 * fade);
  }
  ctx.restore();
}

// A speech bubble over someone's head: the line in the language you learn (big), its translation (small).
function mknDrawBubble(ctx, b, view) {
  const t = MK.tile, e = b.who;
  const H = t * MK_NIGHT.personHeight * (e.look ? mknSize(e.look) : 1);
  const big = Math.round(t * 0.27), small = Math.round(t * 0.19);
  const rtlT = mkLang() === "he", rtlN = mkGlossLang() === "he";
  ctx.font = `700 ${big}px Rubik, sans-serif`;
  const wT = ctx.measureText(b.t).width;
  ctx.font = `${small}px Rubik, sans-serif`;
  const wN = b.n ? ctx.measureText(b.n).width : 0;
  const w = Math.max(wT, wN) + t * 0.4, h = big + (b.n ? small + t * 0.12 : 0) + t * 0.26;
  const appear = Math.min(1, (mk.time - b.at) * 6), leave = Math.min(1, (b.until - mk.time) * 3);
  let x = e.x, y = e.y - H * (e.seat ? 0.92 : 1.12) - t * 0.15 - h;
  x = Math.max(view.x + w / 2 + 4, Math.min(view.x + view.w - w / 2 - 4, x));
  y = Math.max(view.y + 4, y);
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(appear, leave));
  ctx.translate(x, y + h); ctx.scale(0.7 + 0.3 * appear, 0.7 + 0.3 * appear); ctx.translate(-x, -(y + h));
  ctx.fillStyle = "rgba(255,252,244,0.97)"; ctx.strokeStyle = "rgba(90,60,30,0.45)"; ctx.lineWidth = 1.5;
  mkRoundRect(ctx, x - w / 2, y, w, h, t * 0.16); ctx.fill(); ctx.stroke();
  const tailX = Math.max(x - w / 2 + 10, Math.min(x + w / 2 - 10, e.x));
  ctx.beginPath(); ctx.moveTo(tailX - 7, y + h - 1); ctx.lineTo(tailX, y + h + 9); ctx.lineTo(tailX + 7, y + h - 1); ctx.closePath(); ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "top";
  ctx.fillStyle = "#3a2516"; ctx.font = `700 ${big}px Rubik, sans-serif`; ctx.direction = rtlT ? "rtl" : "ltr";
  ctx.fillText(b.t, x, y + t * 0.13);
  if (b.n) { ctx.fillStyle = "#7a6450"; ctx.font = `${small}px Rubik, sans-serif`; ctx.direction = rtlN ? "rtl" : "ltr"; ctx.fillText(b.n, x, y + t * 0.13 + big + t * 0.08); }
  ctx.direction = "ltr"; ctx.textAlign = "start"; ctx.textBaseline = "alphabetic";
  ctx.restore();
}

// ---------- Talking, tipping, dancing ----------

// A line from MK_NIGHT_LINES as { t: in the language I learn, n: its translation (or "" in a math course) }.
function mknLine(key) {
  const line = mkPick(MK_NIGHT_LINES[key] || MK_NIGHT_LINES.chat);
  const pick = (lang) => {
    if (!lang) return "";
    if (lang === "he" && typeof myGender !== "undefined" && myGender === "f" && line.heF) return line.heF;
    return line[lang] || "";
  };
  return { t: pick(mkLang()) || pick("en"), n: pick(mkGlossLang()) };
}
function mknSay(e, key) {
  const line = mknLine(key);
  mkn.bubble = { who: e, t: line.t, n: line.n, at: mk.time, until: mk.time + MK_NIGHT.bubbleSeconds };
  mkSpeak(line.t, null, e); // (in their own voice)
}

// A coin's clink (made with code).
function mknCoin() {
  tone(1900, 0.09, { type: "square", volume: 0.035 });
  tone(2500, 0.16, { type: "triangle", volume: 0.05, delay: 0.07 });
}

function mknTip(e) {
  const amount = MK_NIGHT.tip[mk.country] || 1;
  const s = mkSave();
  if ((s.money || 0) < amount) {
    showToast("You don't have enough money for a tip.", "אֵין לָכֶם מַסְפִּיק כֶּסֶף לְטִיפּ.");
    mknSay(e, "broke");
    return;
  }
  mkMoney(-amount);
  if (s.stats) s.stats.spent = (s.stats.spent || 0) + amount;
  mkStore();
  mknCoin();
  e.tipped = mk.time;
  showToast(`🪙 You gave a tip: ${mkDigits(amount)}`, `🪙 נְתַתֶּם טִיפּ: ${mkDigits(amount)}`);
  mknSay(e, e.lines || "thanks");
  mkn.flourishUntil = mk.time + 8; // (the band plays a little extra for you)
}

function mknStartDance(near) {
  mkn.dance = { until: mk.time + MK_NIGHT.danceSeconds, x: mk.me.x, y: mk.me.y };
  mk.me.dir = "down";
  if (near) mknSay(near, "dance");
}

// While I dance: how to draw me (market-game.js can use it for my own little person), or null.
function mkNightMe() {
  if (!mkn.dance) return null;
  const beat = mknBeat();
  return { dy: -Math.abs(Math.sin(beat.b * Math.PI)) * MK.tile * 0.08, step: beat.b * 0.5, dir: Math.floor(beat.b / 2) % 4 === 3 ? "up" : "down" };
}

// Walk next to someone first (to a free square around them; never onto an exit), then do something.
function mknApproach(e, then) {
  const z = mk.zone, t = MK.tile;
  const sx = Math.floor(e.x / t), sy = Math.floor(e.y / t);
  const exits = new Set(z.points.filter((p) => p.kind === "exit").map((p) => p.x + "," + p.y));
  const ok = (x, y) => !mkSolid(z, x, y) && !exits.has(x + "," + y);
  const mine = [Math.floor(mk.me.x / t), Math.floor(mk.me.y / t)];
  if (Math.abs(mine[0] - sx) <= 1 && Math.abs(mine[1] - sy) <= 1) { then(); return; }
  const near = [[sx, sy + 1], [sx - 1, sy + 1], [sx + 1, sy + 1], [sx - 1, sy], [sx + 1, sy], [sx, sy - 1], [sx, sy], [sx, sy + 2]].filter(([x, y]) => ok(x, y));
  for (const [x, y] of near) if (mkWalkTo(x, y, then)) return;
  then();
}

function mkNightTap(wx, wy) {
  if (!mk.zone || mk.busy || mk.scene || mkNightFade() < 0.3) return false;
  const N = mknPlan(mk.zone);
  if (!N.ents.length) return false;
  const t = MK.tile;
  let best = null, bestD = Infinity;
  const consider = (e, cx, cy, rx, ry) => {
    const dx = (wx - cx) / rx, dy = (wy - cy) / ry, d = dx * dx + dy * dy;
    if (d < 1 && d < bestD) { best = e; bestD = d; }
  };
  for (const e of N.ents) {
    const H = t * MK_NIGHT.personHeight * (e.look ? mknSize(e.look) : 1);
    if (e.kind === "table") { consider(e, e.x, e.y - t * 0.4, t * 0.7, t * 0.7); continue; }
    if (e.kind === "food") { consider(e, e.x, e.y - t * (e.style === "truck" ? 0.7 : 0.5), t * (e.style === "truck" ? 1.4 : 0.8), t * 0.7); continue; }
    if (e.kind === "booth") { consider(e, e.x, e.y - t * 0.6, t * 0.9, t * 0.7); continue; }
    if (e.kind === "fire") { consider(e, e.x, e.y - t * 0.2, t * 0.45, t * 0.4); continue; }
    if (e.kind === "scope") { consider(e, e.x, e.y - t * 0.4, t * 0.4, t * 0.5); continue; }
    if (e.hidden || !e.look) continue;
    const top = e.seat ? H * 0.8 : H;
    consider(e, e.x, e.y - top * 0.5, t * 0.36, top * 0.55 + t * 0.1);
  }
  if (!best) return false;
  const e = best;
  try { unlockSpeech(); } catch {}
  if (e.kind === "mus" || e.kind === "juggler") mknApproach(e, () => { mk.me.dir = "up"; mknTip(e); });
  else if (e.kind === "booth") mknApproach(e, () => { mk.me.dir = "up"; mknTip(e.dj); });
  else if (e.kind === "dancer") mknApproach(e, () => mknStartDance(e));
  else if (e.kind === "food") mknApproach(e, () => { mk.me.dir = "up"; mknSay(e.vendor, e.vendor.lines); });
  else if (e.kind === "table") { const s = mkPick(e.seats); if (s) mknApproach(e, () => mknSay(s, "chat")); }
  else if (e.kind === "fire") { const s = mkPick(N.ents.filter((p) => p.fire === e && p.look)); if (s) mknApproach(e, () => mknSay(s, s.kind === "mus" ? "fire" : "fire")); }
  else if (e.kind === "scope") { const s = mkPick(N.ents.filter((p) => p.kind === "stander" && Math.hypot(p.x - e.x, p.y - e.y) < t * 2.5)) || null; mknApproach(e, () => { if (s) mknSay(s, "stars"); }); }
  else mknApproach(e, () => mknSay(e, e.lines || "chat"));
  return true;
}

// ---------- Every frame: the message, dancing, the music ----------

function mkNightTick(dt) {
  if (!mk.zone) return;
  const fade = mkNightFade();
  if (mkn.dance && (mkn.dance.until < mk.time || mk.me.moving || fade <= 0)) mkn.dance = null;
  if (mkn.bubble && mkn.bubble.until < mk.time) mkn.bubble = null;
  if (fade <= 0) return;
  const N = mknPlan(mk.zone);
  if (!N.ents.length) return;
  if (mk.scene || mk.busy) return;
  // "There's a party at the shuk tonight!" (once per night in each place)
  const here = mk.zone.areas ? mkAreaHere() : mk.zone.id; // (in Jerusalem: each part has its own party)
  const key = `${mk.country}-${mkNightEvening()}-${mk.zone.id}-${here}`;
  const msgId = N.areaMsg && N.areaMsg[here] !== undefined ? N.areaMsg[here] : mk.zone.areas ? null : N.msg;
  if (msgId && !mkn.toasts[key] && fade > 0.3) {
    mkn.toasts[key] = true;
    const msg = MK_NIGHT_MSG[msgId];
    if (msg) { showToast(msg[0], msg[1]); try { melody([523, 659, 784, 1047], 0.09, { type: "triangle", volume: 0.07 }); } catch {} }
  }
  try { mknMusic(fade); } catch (error) { reportProblem(error, "market night music"); }
  void dt;
}

// The party's places in this zone (for the mini map): [{ x, y, icon }] in squares. Empty when there's no party.
function mkNightSpots() {
  if (!mkPartyNow()) return [];
  return mknPlan(mk.zone).spots.slice();
}

// ---------- The music (made with code) ----------
// Each style plays one step (an eighth note) at a time: play(step, when, volume, song). `when` = seconds from now.

const MKN_SCALES = { hijaz: [0, 1, 4, 5, 7, 8, 10, 12, 13, 16], major: [0, 2, 4, 5, 7, 9, 11, 12, 14, 16], minor: [0, 2, 3, 5, 7, 8, 10, 12, 14, 15], penta: [0, 2, 4, 7, 9, 12, 14, 16, 19], blues: [0, 3, 5, 6, 7, 10, 12, 15, 17] };
const mknHz = (root, semis) => root * Math.pow(2, semis / 12);
// Little drum and instrument sounds (volume v ≈ 0.07 at most).
const MKN_SND = {
  dum: (at, v) => { tone(96, 0.24, { type: "sine", volume: v * 1.3, slideTo: 58, delay: at }); noise(0.07, { volume: v * 0.5, from: 500, to: 120, delay: at }); },
  tek: (at, v) => { noise(0.045, { volume: v * 0.7, from: 7000, to: 3000, delay: at }); tone(620, 0.035, { type: "triangle", volume: v * 0.3, delay: at }); },
  ka: (at, v) => noise(0.03, { volume: v * 0.35, from: 5000, to: 2500, delay: at }),
  kick: (at, v) => tone(140, 0.2, { type: "sine", volume: v * 1.4, slideTo: 42, delay: at }),
  hat: (at, v) => noise(0.03, { volume: v * 0.45, from: 10000, to: 7000, delay: at }),
  clap: (at, v) => noise(0.09, { volume: v * 0.6, from: 2600, to: 900, delay: at }),
  scrape: (at, v, len) => noise(len, { volume: v * 0.35, from: 3500, to: 5500, delay: at }),
  pluck: (f, at, v, len = 0.35) => { tone(f, len, { type: "triangle", volume: v, delay: at }); tone(f * 2, len * 0.5, { type: "sine", volume: v * 0.25, delay: at }); },
  brass: (f, at, v, len = 0.3) => { tone(f, len, { type: "sawtooth", volume: v * 0.22, delay: at }); tone(f, len, { type: "triangle", volume: v * 0.7, delay: at }); },
  voice: (f, at, v, len = 0.4) => tone(f, len, { type: "sine", volume: v * 0.9, slideTo: f * 1.01, delay: at }),
  bass: (f, at, v, len = 0.25) => tone(f, len, { type: "triangle", volume: v * 1.2, delay: at }),
  strum: (notes, at, v, up) => (up ? notes.slice().reverse() : notes).forEach((f, i) => tone(f, 0.5, { type: "triangle", volume: v * 0.45, delay: at + i * 0.014 })),
};
// A chord = 4 notes from a root (major or minor).
const mknChord = (root, minor) => [root, root * Math.pow(2, (minor ? 3 : 4) / 12), root * Math.pow(2, 7 / 12), root * 2];

const MKN_MUSIC = {
  // the shuk: a darbuka (maqsum rhythm) + an oud-like melody in a Middle Eastern scale + the DJ's soft kick
  shuk: { bpm: 104, scale: "hijaz", root: 293.66, rests: 0.35, play(i, at, v, song) {
    const s = i % 8;
    if (s === 0 || s === 4) MKN_SND.dum(at, v); if (s === 1 || s === 3 || s === 6) MKN_SND.tek(at, v); if (s === 2 || s === 5 || s === 7) MKN_SND.ka(at, v);
    if (s % 2 === 0) MKN_SND.kick(at, v * 0.4);
    const m = song[i % song.length]; if (m >= 0) MKN_SND.pluck(mknHz(this.root, MKN_SCALES.hijaz[m]), at, v * 0.5, 0.3);
  } },
  // the Old City: a slower oud and a soft darbuka, with a low drone
  oud: { bpm: 84, scale: "hijaz", root: 293.66, rests: 0.3, play(i, at, v, song) {
    const s = i % 8;
    if (s === 0) MKN_SND.dum(at, v * 0.7); if (s === 3 || s === 6) MKN_SND.tek(at, v * 0.6); if (s === 4) MKN_SND.dum(at, v * 0.5);
    if (i % 16 === 0) tone(146.83, 2.6, { type: "sine", volume: v * 0.35, delay: at });
    const m = song[i % song.length]; if (m >= 0) { const f = mknHz(this.root, MKN_SCALES.hijaz[m]); MKN_SND.pluck(f, at, v * 0.55, 0.4); if (i % 4 === 1) MKN_SND.pluck(f, at + 0.09, v * 0.3, 0.25); }
  } },
  // a guitar by the campfire: strums on G C D Em
  campfire: { bpm: 92, scale: "major", root: 392, rests: 0.6, play(i, at, v, song) {
    const s = i % 8, bar = Math.floor(i / 8) % 4;
    const chord = [mknChord(196), mknChord(261.63), mknChord(293.66), mknChord(164.81, true)][bar];
    if (s === 0 || s === 4) MKN_SND.strum(chord, at, v, false); if (s === 3 || s === 6 || s === 7) MKN_SND.strum(chord, at, v * 0.6, true);
    if (s === 0) MKN_SND.bass(chord[0] / 2, at, v * 0.6, 0.5);
    const m = song[i % song.length]; if (m >= 0 && s % 2 === 0) MKN_SND.voice(mknHz(this.root, MKN_SCALES.major[m]), at, v * 0.35, 0.45);
  } },
  // a drum circle: djembes (bass, tone, slap) and a shaker
  drums: { bpm: 112, play(i, at, v) {
    const s = i % 8, alt = Math.floor(i / 16) % 2;
    if (s === 0 || s === 3 || (alt && s === 6)) tone(78, 0.25, { type: "sine", volume: v * 1.3, slideTo: 60, delay: at });
    if (s === 2 || s === 4 || s === 7) { tone(210, 0.12, { type: "sine", volume: v * 0.8, slideTo: 190, delay: at }); noise(0.04, { volume: v * 0.4, from: 1800, to: 900, delay: at }); }
    if (s === 5 || (alt && s === 1)) noise(0.06, { volume: v * 0.7, from: 6000, to: 2200, delay: at });
    MKN_SND.hat(at, v * 0.5);
  } },
  // mariachi: the guitarrón's oom-pah-pah, the guitars' strums and a trumpet melody (6 steps a bar)
  mariachi: { bpm: 132, scale: "major", root: 392, rests: 0.3, bar: 6, play(i, at, v, song) {
    const s = i % 6, bar = Math.floor(i / 6) % 4;
    const roots = [196, 261.63, 293.66, 196], chord = mknChord(roots[bar]);
    if (s === 0) MKN_SND.bass(roots[bar] / 2, at, v, 0.3); if (s === 2 || s === 4) MKN_SND.strum(chord, at, v * 0.7, false);
    const m = song[i % song.length]; if (m >= 0 && s % 2 === 0) MKN_SND.brass(mknHz(this.root, MKN_SCALES.major[m]), at, v * 0.55, 0.32);
  } },
  // cumbia: the güiro's scrape, the bass, a conga and an accordion melody
  cumbia: { bpm: 96, scale: "major", root: 349.23, rests: 0.35, play(i, at, v, song) {
    const s = i % 8, bar = Math.floor(i / 8) % 2;
    const root = bar ? 130.81 : 174.61;
    MKN_SND.scrape(at, v, s % 2 ? 0.05 : 0.12);
    if (s === 0 || s === 4) MKN_SND.bass(root, at, v); if (s === 3 || s === 7) MKN_SND.bass(root * 1.5, at, v * 0.8);
    if (s === 2 || s === 6) tone(190, 0.12, { type: "sine", volume: v * 0.7, slideTo: 170, delay: at });
    const m = song[i % song.length]; if (m >= 0) { const f = mknHz(this.root, MKN_SCALES.major[m]); tone(f, 0.22, { type: "triangle", volume: v * 0.5, delay: at }); tone(f * 1.5, 0.22, { type: "triangle", volume: v * 0.2, delay: at }); }
  } },
  // a busker's guitar and a hummed tune
  folk: { bpm: 100, scale: "penta", root: 392, rests: 0.45, play(i, at, v, song) {
    const s = i % 8, bar = Math.floor(i / 8) % 4;
    const chord = [mknChord(196), mknChord(293.66), mknChord(164.81, true), mknChord(261.63)][bar];
    if (s === 0 || s === 4) MKN_SND.strum(chord, at, v, false); if (s === 2 || s === 5 || s === 7) MKN_SND.strum(chord, at, v * 0.55, true);
    const m = song[i % song.length]; if (m >= 0 && s % 2 === 0) MKN_SND.voice(mknHz(this.root, MKN_SCALES.penta[m]), at, v * 0.4, 0.4);
  } },
  // jazz: a walking bass, a soft ride cymbal and a saxophone
  jazz: { bpm: 112, scale: "blues", root: 261.63, rests: 0.4, swing: true, play(i, at, v, song) {
    const s = i % 8, bar = Math.floor(i / 8) % 2;
    const walk = [65.41, 73.42, 77.78, 82.41, 87.31, 92.5, 98, 103.83];
    if (s % 2 === 0) MKN_SND.bass(walk[(s / 2 + bar * 4) % 8] * 2, at, v * 0.9, 0.3);
    if (s === 0 || s === 2 || s === 3 || s === 4 || s === 6 || s === 7) MKN_SND.hat(at, v * (s % 2 ? 0.35 : 0.55));
    const m = song[i % song.length]; if (m >= 0) { const f = mknHz(this.root, MKN_SCALES.blues[m]); tone(f, 0.28, { type: "triangle", volume: v * 0.5, slideTo: f * 1.005, delay: at }); tone(f, 0.28, { type: "sawtooth", volume: v * 0.08, delay: at }); }
  } },
  // techno: four on the floor, offbeat hats, a bass line, a stab now and then
  techno: { bpm: 124, play(i, at, v) {
    const s = i % 8, bar = Math.floor(i / 8) % 4;
    if (s % 2 === 0) MKN_SND.kick(at, v); else MKN_SND.hat(at, v);
    if (s === 2 || s === 6) MKN_SND.clap(at, v * 0.5);
    const bass = [110, 110, 130.81, 98][bar]; if (s % 2 === 1) MKN_SND.bass(bass, at, v * 0.7, 0.14);
    if (s === 3 && bar % 2 === 1) tone(440, 0.12, { type: "sawtooth", volume: v * 0.12, delay: at });
  } },
  // karaoke: a soft beat, chords and the singer's tune
  karaoke: { bpm: 100, scale: "major", root: 329.63, rests: 0.25, play(i, at, v, song) {
    const s = i % 8, bar = Math.floor(i / 8) % 4;
    if (s === 0 || s === 4) MKN_SND.kick(at, v * 0.6); if (s === 2 || s === 6) MKN_SND.clap(at, v * 0.4);
    if (s === 0) for (const f of mknChord([164.81, 220, 246.94, 164.81][bar], bar === 1)) tone(f, 2.2, { type: "sine", volume: v * 0.18, delay: at });
    const m = song[i % song.length]; if (m >= 0 && s % 2 === 0) MKN_SND.voice(mknHz(this.root, MKN_SCALES.major[m]), at, v * 0.55, 0.5);
  } },
};

// The night's tune for a place (always the same on the same night): 32 steps of notes (scale steps) and rests (-1).
function mknSong(style, area) {
  const key = `${mk.country}-${mk.zone.id}${area && area !== mk.zone.id ? "-" + area : ""}-${mkNightEvening()}`;
  if (mkn.songKey === key && mkn.song) return mkn.song;
  const r = mkRand("song-" + key);
  const len = 32, out = [];
  let d = 2;
  for (let i = 0; i < len; i++) {
    if (r() < (style.rests || 0.3)) { out.push(-1); continue; }
    d = Math.max(0, Math.min(7, d + Math.floor(r() * 5) - 2));
    out.push(d);
  }
  out[0] = 0; out[len / 2 - 2] = 4; out[len - 2] = 0; out[len - 1] = -1;
  mkn.songKey = key; mkn.song = out;
  return out;
}

function mknMusic(fade) {
  if (typeof audioCtx === "undefined" || !audioCtx || audioCtx.state !== "running") return;
  const N = mknPlan(mk.zone);
  if (!N.sources.length) return;
  const t = MK.tile;
  let d = Infinity, src = null;
  for (const e of N.sources) { const dd = Math.hypot(e.x - mk.me.x, e.y - mk.me.y) / t; if (dd < d) { d = dd; src = e; } }
  const music = src && src.area && N.areaMusic ? N.areaMusic[src.area] : N.music; // (the nearest band's kind of music)
  const style = MKN_MUSIC[music];
  if (!style) return;
  const near = Math.max(0, 1 - d / MK_NIGHT.musicRange);
  const m = mkn.music, now = audioCtx.currentTime;
  if (near <= 0.01) { m.next = 0; return; }
  const v = MK_NIGHT.musicVolume * fade * Math.pow(near, 1.4) * (mkn.flourishUntil > mk.time ? 1.15 : 1);
  const stepSec = 60 / style.bpm / 2;
  if (!m.next || m.next < now - 0.1 || m.style !== music) { m.next = now + 0.06; m.style = music; }
  const song = style.scale ? mknSong(style, src && src.area) : null;
  while (m.next < now + 0.35) {
    const swing = style.swing && m.step % 2 === 1 ? stepSec * 0.33 : 0;
    style.play(m.step, Math.max(0, m.next - now + swing), v, song);
    m.next += stepSec; m.step++;
  }
}

// ---------- For tests: anything placed badly? ----------
function mkNightCheck() {
  const z = mk.zone, N = mknPlan(z), t = MK.tile, res = mknReserved(z), bad = [];
  for (const e of N.ents) {
    if (!e.look) continue;
    const x = Math.floor(e.x / t), y = Math.floor(e.y / t);
    if (e.seat === "bench" || e.seat === "step") continue;
    if (mkSolid(z, x, y)) bad.push(`${e.kind}@${x},${y}:solid`);
    else if (res.has(x + "," + y)) bad.push(`${e.kind}@${x},${y}:reserved`);
  }
  return `${N.ents.length} things, ${N.sources.length} music, ${N.bulbs.length} bulbs` + (bad.length ? " BAD " + bad.join(" ") : " ok");
}
function mkNightCenter() {
  const N = mknPlan(mk.zone);
  const s = N.spots[0];
  return s ? { x: s.x * MK.tile, y: (s.y + 1.5) * MK.tile } : null;
}

// market-homes.js — MARKET TRADERS: A NEIGHBORHOOD OF HOMES IN THE OTHER COUNTRIES (2026-12-26b). Written by Claude.
// Daniel: more houses that are not for rent, so deliveries outside Jerusalem are longer.
//
// It stands below the town square (Mexico City: La Roma, Seattle: Capitol Hill, Berlin: Bergmannkiez), where only a row
// of rooftops was: the town grew from 20 to 44 rows (market-map.js mkmTown calls mkmHomes), 51 with the food street (26c). 4 streets, 20 houses with
// numbers, a little square in the middle. The openings between the streets take turns (middle, sides, middle, sides),
// so a ride goes back and forth. The area's id is "quarter", like Jerusalem's Jewish Quarter: finds, prices, the music
// and knocking on doors (market-quarter.js) work the same. z.homes = [{ id: "mx-1", no, x, y, box, who, talk }].

const MKH = {
  rows: 51, // the town's height with the neighborhood
  down: 7,  // the food street between the square and the homes (2026-12-26c): everything below is this many rows lower
  // [y of the roof, first x, widths…]: each house is 3 rows deep, its door faces down; 3 rows of street below it
  streets: [
    [17, [[0, 5], [5, 4], [9, 5], [18, 5], [23, 4], [27, 5]]], // (the way in from the town: x 14–17)
    [23, [[4, 6], [10, 6], [16, 6], [22, 6]]],
    [29, [[1, 4], [5, 4], [9, 4], [19, 4], [23, 4], [27, 4]]],
    [35, [[4, 5], [9, 7], [16, 7], [23, 5]]],
  ],
  look: {
    mx: { street: "street", tree: "jacaranda" },
    us: { street: "asphalt", tree: "maple", walls: ["#7f9fb3", "#c9b27a", "#8fa88a", "#b5705a", "#dcd6c8", "#8a7f9e", "#5f8f8f"], face: "wood", roof: "slate" },
    de: { street: "cobble", tree: "linden" },
  },
  doors: ["#2f6f9a", "#3a7d5c", "#8a4a2a", "#a23b3b", "#4a5f9a", "#6a4a2a"],
};
MK_COUNTRIES.mx.zones.quarter = ["La Roma", "La Roma"];
MK_COUNTRIES.us.zones.quarter = ["Capitol Hill", "קפיטול היל"];
MK_COUNTRIES.de.zones.quarter = ["Bergmannkiez", "ברגמנקיץ"];
// (the icon depends on the country: Jerusalem's quarter has a synagogue)
Object.defineProperty(MK_ZONE_ICONS, "quarter", { enumerable: true, configurable: true, get: () => (mk.country === "il" ? "🕍" : "🏡") });

// "Who's there?"
const MKH_WHO = { mx: ["¿Quién es?", "Who's there?"], us: ["Who's there?", "מי שם?"], de: ["Wer ist da?", "מי שם?"] };
// Who lives there, in the order of the house numbers: name, its translation, girl / boy, age, and what they say.
const MKH_PEOPLE = {
  mx: [
    ["Lupita", "Lupita", "f", "old", "Vivo en esta casa desde hace cincuenta años.", "I've lived in this house for fifty years."],
    ["Héctor", "Héctor", "m", "adult", "Soy maestro de historia. Esta colonia tiene más de cien años.", "I'm a history teacher. This neighborhood is more than a hundred years old."],
    ["Ximena", "Ximena", "f", "teen", "Mi mamá no está, pero yo sí.", "My mom isn't here, but I am."],
    ["Don Ramiro", "Don Ramiro", "m", "old", "Despacio, por favor. ¡Ya tengo ochenta años!", "Slowly, please. I'm already eighty!"],
    ["Paola", "Paola", "f", "adult", "Tengo tres hijos. ¡Aquí nunca hay silencio!", "I have three children. It's never quiet here!"],
    ["Emilio", "Emilio", "m", "adult", "Soy pintor. Perdón por las manos, es pintura azul.", "I'm a painter. Sorry about my hands, it's blue paint."],
    ["Doña Carmen", "Doña Carmen", "f", "old", "Estoy preparando mole. ¡Lleva más de veinte ingredientes!", "I'm making mole. It has more than twenty ingredients!"],
    ["Rodrigo", "Rodrigo", "m", "teen", "¡Un momento! Estoy a la mitad de un partido.", "One moment! I'm in the middle of a game."],
    ["Fernanda", "Fernanda", "f", "adult", "Soy doctora. ¡Por fin tengo un día libre!", "I'm a doctor. Finally, I have a day off!"],
    ["Mateo", "Mateo", "m", "adult", "Nos mudamos hace una semana. ¡Todo está en cajas!", "We moved here a week ago. Everything is in boxes!"],
    ["Abril", "Abril", "f", "teen", "Estoy aprendiendo a tocar la guitarra. Los vecinos no están contentos.", "I'm learning to play the guitar. The neighbors aren't happy."],
    ["Don Julio", "Don Julio", "m", "old", "Arreglo relojes. Aquí siempre sabemos qué hora es.", "I fix watches. Here we always know what time it is."],
    ["Valeria", "Valeria", "f", "adult", "Shhh, por favor. El bebé está dormido.", "Shhh, please. The baby is asleep."],
    ["Andrés", "Andrés", "m", "adult", "Soy carpintero. Yo hice esta puerta.", "I'm a carpenter. I made this door."],
    ["Doña Elvira", "Doña Elvira", "f", "old", "¡Mis nietos vienen hoy! Hay que hacer tamales.", "My grandchildren are coming today! We have to make tamales."],
    ["Iván", "Iván", "m", "adult", "Trabajo de noche. Me acabo de despertar.", "I work at night. I just woke up."],
    ["Regina", "Regina", "f", "adult", "Tengo un perro muy grande y muy miedoso.", "I have a very big and very scared dog."],
    ["Beto", "Beto", "m", "teen", "¿Sabes matemáticas? Necesito ayuda con la tarea.", "Do you know math? I need help with my homework."],
    ["Alma", "Alma", "f", "adult", "En primavera, toda la calle se pone morada por las jacarandas.", "In spring, the whole street turns purple because of the jacaranda trees."],
    ["Don Chucho", "Don Chucho", "m", "old", "Toco la trompeta en la azotea. ¿Me oíste ayer?", "I play the trumpet on the roof. Did you hear me yesterday?"],
  ],
  us: [
    ["Dorothy", "דורותי", "f", "old", "I've lived in this house for fifty years.", "אני גרה בבית הזה חמישים שנה."],
    ["Marcus", "מרקוס", "m", "adult", "I teach history. This house is older than my grandma!", "אני מלמד היסטוריה. הבית הזה זקן יותר מסבתא שלי!"],
    ["Zoe", "זואי", "f", "teen", "My mom isn't home, but I am.", "אמא שלי לא בבית, אבל אני כן."],
    ["Walter", "וולטר", "m", "old", "Slow down, please. I'm eighty years old!", "לאט, בבקשה. אני בן שמונים!"],
    ["Priya", "פרייה", "f", "adult", "I have three kids. It's never quiet here!", "יש לי שלושה ילדים. אף פעם לא שקט פה!"],
    ["Owen", "אוון", "m", "adult", "I'm a painter. Sorry about my hands, it's blue paint.", "אני צייר. סליחה על הידיים, זה צבע כחול."],
    ["Rosa", "רוזה", "f", "old", "I'm baking an apple pie. Can you smell it?", "אני אופה פאי תפוחים. מריחים את זה?"],
    ["Tyler", "טיילר", "m", "teen", "One second! I'm in the middle of a game.", "שנייה! אני באמצע משחק."],
    ["Grace", "גרייס", "f", "adult", "I'm a doctor. Finally, a day off!", "אני רופאה. סוף סוף יום חופש!"],
    ["Ethan", "איתן", "m", "adult", "We moved in last week. Everything is still in boxes!", "עברנו לפה בשבוע שעבר. הכול עוד בארגזים!"],
    ["Mia", "מיה", "f", "teen", "I play the drums. The neighbors aren't happy.", "אני מתופפת. השכנים לא שמחים."],
    ["Frank", "פרנק", "m", "old", "I fix old clocks. We always know what time it is here.", "אני מתקן שעונים ישנים. פה תמיד יודעים מה השעה."],
    ["Hannah", "האנה", "f", "adult", "Shh, please. The baby is asleep.", "ששש, בבקשה. התינוק ישן."],
    ["Diego", "דייגו", "m", "adult", "I'm a carpenter. I built this porch myself.", "אני נגר. בניתי את המרפסת הזאת לבד."],
    ["Margaret", "מרגרט", "f", "old", "My grandchildren are coming today!", "הנכדים שלי באים היום!"],
    ["Kevin", "קווין", "m", "adult", "I work nights. I just woke up.", "אני עובד בלילות. בדיוק התעוררתי."],
    ["Aisha", "עיישה", "f", "adult", "My dog is very big and scared of everything.", "הכלב שלי גדול מאוד ומפחד מהכול."],
    ["Lucas", "לוקאס", "m", "teen", "Are you good at math? I need help with my homework.", "אפשר עזרה במתמטיקה? אני צריך עזרה בשיעורי הבית."],
    ["Naomi", "נעמי", "f", "adult", "On a clear day, I can see Mount Rainier from the roof.", "ביום בהיר רואים מהגג את הר רייניר."],
    ["George", "ג'ורג'", "m", "old", "It's raining again? Good. My tomatoes are thirsty.", "שוב יורד גשם? טוב. העגבניות שלי צמאות."],
  ],
  de: [
    ["Ingrid", "אינגריד", "f", "old", "Ich wohne seit fünfzig Jahren in diesem Haus.", "אני גרה בבית הזה חמישים שנה."],
    ["Thomas", "תומאס", "m", "adult", "Ich bin Lehrer für Geschichte. Dieses Haus ist über hundert Jahre alt.", "אני מורה להיסטוריה. הבית הזה בן יותר ממאה שנה."],
    ["Lena", "לנה", "f", "teen", "Meine Mutter ist nicht da, aber ich bin da.", "אמא שלי לא פה, אבל אני פה."],
    ["Herr Vogel", "מר פוגל", "m", "old", "Langsam, bitte. Ich bin schon achtzig!", "לאט, בבקשה. אני כבר בן שמונים!"],
    ["Aylin", "איילין", "f", "adult", "Ich habe drei Kinder. Hier ist es nie leise!", "יש לי שלושה ילדים. אף פעם לא שקט פה!"],
    ["Jonas", "יונאס", "m", "adult", "Ich bin Maler. Entschuldigung, das ist blaue Farbe.", "אני צייר. סליחה, זה צבע כחול."],
    ["Frau Becker", "גברת בקר", "f", "old", "Ich backe Apfelkuchen. Riecht gut, oder?", "אני אופה עוגת תפוחים. ריח טוב, נכון?"],
    ["Finn", "פין", "m", "teen", "Moment! Ich bin mitten im Spiel.", "רגע! אני באמצע משחק."],
    ["Miriam", "מרים", "f", "adult", "Ich bin Ärztin. Endlich habe ich einen freien Tag!", "אני רופאה. סוף סוף יש לי יום חופש!"],
    ["Emre", "אמרה", "m", "adult", "Wir wohnen erst seit einer Woche hier. Alles ist noch in Kisten!", "אנחנו גרים פה רק שבוע. הכול עוד בארגזים!"],
    ["Clara", "קלרה", "f", "teen", "Ich lerne Schlagzeug. Die Nachbarn sind nicht glücklich.", "אני לומדת לתופף. השכנים לא שמחים."],
    ["Herr Krause", "מר קראוזה", "m", "old", "Ich repariere Uhren. Hier wissen wir immer, wie spät es ist.", "אני מתקן שעונים. פה תמיד יודעים מה השעה."],
    ["Sophie", "סופי", "f", "adult", "Psst, bitte leise. Das Baby schläft.", "ששש, בשקט בבקשה. התינוק ישן."],
    ["Paul", "פאול", "m", "adult", "Ich bin Tischler. Diese Tür habe ich selbst gebaut.", "אני נגר. את הדלת הזאת בניתי לבד."],
    ["Oma Helga", "סבתא הלגה", "f", "old", "Heute kommen meine Enkel!", "היום הנכדים שלי באים!"],
    ["Karim", "כרים", "m", "adult", "Ich arbeite nachts. Ich bin gerade aufgestanden.", "אני עובד בלילות. בדיוק קמתי."],
    ["Nele", "נלה", "f", "adult", "Mein Hund ist sehr groß und hat vor allem Angst.", "הכלב שלי גדול מאוד ומפחד מהכול."],
    ["Max", "מקס", "m", "teen", "Kannst du Mathe? Ich brauche Hilfe bei den Hausaufgaben.", "אפשר עזרה במתמטיקה? אני צריך עזרה בשיעורי הבית."],
    ["Greta", "גרטה", "f", "adult", "Mein Fahrrad steht im Keller. Alle Fahrräder stehen im Keller.", "האופניים שלי במרתף. כל האופניים במרתף."],
    ["Herr Lindner", "מר לינדנר", "m", "old", "Früher war hier ein Kino. Heute ist dort ein Supermarkt.", "פעם היה פה קולנוע. היום יש שם סופרמרקט."],
  ],
};
// Everyone also says a few of these.
const MKH_TALK = {
  mx: [
    ["¡Hola! No esperaba visitas, pero ¡qué gusto!", "Hello! I wasn't expecting visitors, but how nice!"],
    ["¿Quieres un vaso de agua? Hace calor afuera.", "Do you want a glass of water? It's hot outside."],
    ["Los vecinos aquí son como una familia.", "The neighbors here are like a family."],
    ["Tengo que ir al mercado, pero me da flojera.", "I have to go to the market, but I don't feel like it."],
    ["Todas las casas tienen un número. ¡Del uno al veinte!", "All the houses have a number. From one to twenty!"],
    ["¡Gracias por venir! Vuelve cuando quieras.", "Thanks for coming! Come back whenever you like."],
  ],
  us: [
    ["Hi! I wasn't expecting anyone, but it's nice to see you.", "היי! לא חיכיתי לאף אחד, אבל כיף לראות אותך."],
    ["Would you like a glass of water?", "אפשר להציע כוס מים?"],
    ["The neighbors here are like family.", "השכנים פה כמו משפחה."],
    ["I need to go to the market, but I'm too tired.", "אני צריך ללכת לשוק, אבל אין לי כוח.", "אני צריכה ללכת לשוק, אבל אין לי כוח."],
    ["Every house has a number. From one to twenty!", "לכל בית יש מספר. מאחד עד עשרים!"],
    ["Thanks for stopping by! Come back anytime.", "תודה על הביקור! הדלת תמיד פתוחה."],
  ],
  de: [
    ["Hallo! Ich habe niemanden erwartet, aber das ist ja schön!", "שלום! לא חיכיתי לאף אחד, אבל איזה יופי!"],
    ["Möchtest du ein Glas Wasser?", "אפשר להציע כוס מים?"],
    ["Die Nachbarn hier sind wie eine Familie.", "השכנים פה כמו משפחה."],
    ["Ich muss zum Markt gehen, aber ich bin zu müde.", "אני צריך ללכת לשוק, אבל אין לי כוח.", "אני צריכה ללכת לשוק, אבל אין לי כוח."],
    ["Jedes Haus hat eine Nummer. Von eins bis zwanzig!", "לכל בית יש מספר. מאחת עד עשרים!"],
    ["Danke für den Besuch! Komm gern wieder.", "תודה על הביקור! אפשר לבוא שוב."],
  ],
};

// ---------- Building it (market-map.js mkmTown calls it) ----------

function mkmHomes(B0) {
  const z = B0.z, c = z.country, K = MKH.look[c], W = z.w, top = 17, D = MKH.down, H = z.h - D;
  // (the rows here are counted without the food street: B puts everything D rows lower)
  const B = {
    ground: (k, [x, y, w, h], m) => B0.ground(k, [x, y + D, w, h], m), solid: (x, y, w, h) => B0.solid(x, y + D, w, h), noFind: (x, y, w, h) => B0.noFind(x, y + D, w, h),
    lamp: (x, y) => B0.lamp(x, y + D), prop: (p, x, y, m) => B0.prop(p, x, y + D, m), deco: (p, x, y, m) => B0.deco(p, x, y + D, m),
    block: (k, x, y, w, h, m) => B0.block(k, x, y + D, w, h, m), thing: (k, x, y, w, h, m) => B0.thing(k, x, y + D, w, h, m),
  };
  z.areas = [
    { id: "town", x: 0, y: 0, w: W, h: top + D, theme: z.theme },
    { id: "quarter", x: 0, y: top + D, w: W, h: H - top, theme: z.theme },
  ];
  z.homes = [];
  B.ground("sidewalk", [0, top - 1, W, H - top + 1]);
  B.solid(0, top - 1, 14, 1); B.solid(18, top - 1, 14, 1); // (behind the first houses: their roofs start here)
  B.solid(0, 20, 1, 21); B.thing("edge", 0, 20, 1, 21, { side: "left" });
  B.solid(W - 1, 20, 1, 21); B.thing("edge", W - 1, 20, 1, 21, { side: "right" });
  let no = 0;
  for (const [y, list] of MKH.streets) {
    B.ground(K.street, [1, y + 4, W - 2, 2]);
    for (const [x, w] of list) {
      const first = y === top, ry = first ? y - 1 : y, d = first ? 4 : 3, door = x + (w >> 1), p = MKH_PEOPLE[c][no];
      no++;
      B.block("nhouse", x, ry, w, d, { face: 2, no, door });
      B.noFind(x, y + 3, w, 1);
      z.homes.push({ id: `${c}-${no}`, no, x: door, y: y + 3 + D, box: [x, ry + D, w, d], who: [[p[0], p[1]], p[2], p[3], [[p[4], p[5]]]], talk: MKH_TALK[c].map((l) => [l[0], l[1], null, null, l[2]]), knock: MKH_WHO[c] });
    }
  }
  // the openings between the streets are paved like them
  B.ground(K.street, [14, top - 1, 4, 5]);
  for (const x of [1, 28]) { B.ground(K.street, [x, 23, 3, 4]); B.ground(K.street, [x, 35, 3, 4]); }
  B.ground("promenade", [13, 29, 6, 3]);
  // the little square in the middle
  if (c === "mx") B.block("fountain", 15, 29, 2, 2, { look: "mx" });
  else { B.block("tree", 15, 29, 1, 1, { k: K.tree, s: 1.15 }); B.prop(c === "us" ? "firepit" : "bikes", 16, 30); }
  B.prop("bench", 15, 31, { w2: true }); // (x 13–14 and 17–18 stay free: the only way to the two lower streets)
  // trees between the houses (never in front of a door), lamps, little things; at least 2 free rows stay to ride on
  for (const [x, y] of [[5, 22], [27, 22], [10, 28], [22, 28], [5, 34], [27, 34], [9, 40], [23, 40]]) B.block("tree", x, y, 1, 1, { k: K.tree, s: 0.85 });
  for (const [x, y] of [[13, 20], [18, 20], [4, 26], [28, 26], [13, 32], [18, 32], [3, 38], [28, 38]]) { B.prop("lamppost", x, y); B.lamp(x, y); }
  B.prop("planter", 16, 40); B.prop("bin", 16, 28);
  B.deco("leaves", 9, 21); B.deco("drain", 21, 22); B.deco("leaves", 20, 27); B.deco("drain", 7, 27); B.deco("leaves", 11, 33); B.deco("drain", 25, 33); B.deco("leaves", 19, 39);
  B.block("roofs", 0, 41, W, H - 41, {});
}

// ---------- Drawing ----------

function mkmNHouse(ctx, th, R0) {
  const t = MK.tile, K = MKH.look[R0.z.country] || {}, rand = mkRand("nhouse" + R0.z.country + th.no);
  const S = { ...R0.S, walls: K.walls || R0.S.walls, roof: K.roof || R0.S.roof }, R = { ...R0, S }, look = K.face || S.look;
  const x = th.x * t, y = th.y * t, w = th.w * t, base = (th.y + th.h) * t, faceH = th.face * t, top = base - faceH;
  const wall = S.walls[(th.no * 3 + (th.no >> 2)) % S.walls.length];
  mkmRoof(ctx, x, y, w, top - y, th, R, rand, wall);
  mkmWallFace(ctx, x, top, w, faceH, wall, look, rand);
  ctx.fillStyle = mkmMix(wall, "#ffffff", 0.45); ctx.fillRect(x, top, w, 6);
  ctx.fillStyle = "rgba(40,25,15,0.28)"; ctx.fillRect(x, top + 6, w, 3);
  ctx.fillStyle = "rgba(40,25,15,0.35)"; ctx.fillRect(x + w - 2, top, 2, faceH);
  const cx = (th.door + 0.5) * t, dw = t * 0.58, dh = t * 1.1, dx = cx - dw / 2;
  // the door
  ctx.fillStyle = "#f6f1e6"; ctx.fillRect(dx - 7, base - dh - 7, dw + 14, dh + 7);
  mkmDoor(ctx, dx, base - dh, dw, dh - 3, MKH.doors[th.no % MKH.doors.length], look, rand);
  // a window on every other square
  const ww = t * 0.42, wh = t * 0.62, wy = base - t * 1.3;
  for (let i = 0; i < th.w; i++) {
    if (Math.abs(th.x + i - th.door) < 1) continue;
    const wx = x + (i + 0.5) * t - ww / 2;
    mkmWindow(ctx, wx, wy, ww, wh, look, R, rand, { wall, flowers: rand() < 0.5, grille: false });
  }
  // Seattle: a little roof on two white posts over the door; elsewhere a cloth awning
  const aw = dw + t * 0.5, ay = base - dh - t * 0.16;
  if (R.z.country === "us") {
    ctx.fillStyle = "#f6f1e6"; ctx.fillRect(cx - aw / 2 + 2, ay, 5, base - ay); ctx.fillRect(cx + aw / 2 - 7, ay, 5, base - ay);
    ctx.fillStyle = "#4e555e"; mkmPoly(ctx, [[cx - aw / 2 - 6, ay + 3], [cx, ay - t * 0.26], [cx + aw / 2 + 6, ay + 3]]); ctx.fill();
  } else mkmWallLamp(ctx, cx + dw / 2 + 13, base - dh + 4);
  // the house number on a blue tile over the door
  ctx.save(); ctx.translate(cx, base - dh - t * 0.4); MK_ART.houseno(ctx, t * 0.6, { no: th.no }); ctx.restore();
  mkmPot(ctx, cx - dw / 2 - 15, base + 2, 14, th.no % 2 ? "blue" : "terra", rand);
  if (R.z.country === "mx" && rand() < 0.5) mkmBougainvillea(ctx, x + (rand() < 0.5 ? 0 : w - t * 1.1), top - 4, t * 1.1, rand);
}
MKM_KINDS.nhouse = { sh: mkmHouseShadow, draw: mkmNHouse };

// The town is taller now than the market next door: rooftops fill the empty space above and below the market
// (market-world.js on the map, market-minimap.js on the big map). One picture per height, drawn once.
function mkRoofFill(z, rows) {
  z.roofFill = z.roofFill || {};
  if (!z.roofFill[rows]) {
    const t = MK.tile, k = 0.75, canvas = document.createElement("canvas");
    canvas.width = Math.round(z.w * t * k); canvas.height = Math.round(rows * t * k);
    const ctx = canvas.getContext("2d"); ctx.scale(k, k);
    try { for (let y = 0; y < rows; y += 3) mkmRoofs(ctx, { x: 0, y, w: z.w, h: Math.min(3, rows - y) }, { ...mkmR({ ...z, id: `${z.id}-roofs-${y}` }, []) }); } catch (error) { reportProblem(error, "market roofs next door"); }
    z.roofFill[rows] = canvas;
  }
  return z.roofFill[rows];
}

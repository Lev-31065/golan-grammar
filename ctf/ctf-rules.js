// ctf/ctf-rules.js — the settings for CAPTURE THE FLAG only: players, the shop, pomegranates,
// berries, logs, flags, rocks and the bots, plus a few small helpers about the map.
// (The settings every game shares are in rules.js in the main folder. The racing ones are in racing/race-rules.js.)
//
// Want to change how Capture the Flag feels? This is the file to experiment with!

// ---------- Players ----------
const PLAYER_SPEED = 172;     // world units per second
const PLAYER_RADIUS = 22;     // body size
const MAX_HP = 100;           // full health
const RESPAWN_TIME = 3;       // seconds before you come back after being knocked out

// ---------- Bumping into other players ----------
// Players are solid: you can't walk through each other. Running into someone
// bounces you both back a little. Bounce distance is about bounceSpeed ÷ slowdown.
const BUMP = {
  bounceSpeed: 300, // how hard you bounce off (world units per second at the start)
  slowdown: 9,      // how fast the bounce fades (bigger = shorter bounce)
  teammates: true,  // false = you can walk through your own teammates
};

// ---------- The shop ----------
// Everything you can buy. The shop and the toolbar list them in THIS order.
//   cost      = how many questions you must answer RIGHT to buy it (wrong answers don't count)
//   kind      = "melee": a hand weapon. Tap Hit to hurt every enemy within `range` of you.
//               "throw": thrown with the Throw button (drag from it to aim, let go to throw).
//   damage    = health taken off per hit (players have MAX_HP = 100)
//   range     = melee: how far the hit zone reaches from your center. Throw: how far it flies.
//   cooldown  = seconds you must wait between swings (or throws)
// Only for "throw" items:
//   perBuy    = how many you get each time you buy it (they get used up; buy more any time)
//   speed     = how fast it flies (world units per second; players walk at PLAYER_SPEED = 172)
//   size      = how big it is when checking what it hits
//   freezes   = true: whoever it hits FREEZES (can't move) until they answer a question right
//   goesThrough = true: it keeps flying and hits EVERY enemy in its path. false: it stops at the first one.
// Hand weapons stay in your toolbar until you're knocked out. Thrown things run out (and are lost if you're knocked out).
const ITEMS = {
  // The cheapest thing in the shop. No damage, but it freezes whoever it hits.
  rock: {
    kind: "throw", cost: 1, perBuy: 1, damage: 0, range: 380, speed: 380, size: 10, cooldown: 0.5,
    freezes: true, goesThrough: false,
    icon: "🪨", name: "Rock", nameHe: "אֶבֶן",
    about: "Throw it: whoever it hits freezes until they answer a question",
    aboutHe: "זוֹרְקִים אוֹתָהּ: מִי שֶׁנִּפְגָּע קוֹפֵא עַד שֶׁהוּא עוֹנֶה עַל שְׁאֵלָה",
  },
  stick: {
    kind: "melee", cost: 2, damage: 8, range: 70, cooldown: 0.25,
    icon: "🏑", pic: "stick", name: "Stick", nameHe: "מַקֵּל",
    about: "Super fast, but weak", aboutHe: "מָהִיר מְאוֹד, אֲבָל חַלָּשׁ",
  },
  // kind "wear" = you wear it, you don't hold it. It works all the time and isn't in the toolbar.
  boots: {
    kind: "wear", cost: 2,
    icon: "🥾", name: "Forest boots", nameHe: "מַגְּפֵי יַעַר",
    about: "Walk through bushes at full speed", aboutHe: "הוֹלְכִים בְּתוֹךְ שִׂיחִים בִּמְהִירוּת מְלֵאָה",
  },
  // 34 damage × 3 hits = 102, so 3 hits knock out anything with 100 health.
  hammer: {
    kind: "melee", cost: 6, damage: 34, range: 85, cooldown: 0.6,
    icon: "🔨", name: "Hammer", nameHe: "פַּטִּישׁ",
    about: "Strong: hits every enemy close to you", aboutHe: "חָזָק: פּוֹגֵעַ בְּכָל אוֹיֵב קָרוֹב",
  },
  // kind "spear" = no button. It sticks out in front of you while you hold it;
  // touch an enemy with the TIP and they're knocked out. Listed late because it's hard to use.
  spear: {
    kind: "spear", cost: 3, perBuy: 1, oneUse: true, length: 95, side: 8, tipReach: 8, cooldown: 0.8,
    // length = how far the tip sticks out past your body. side = how far right of center it's held.
    // tipReach = how close the tip must get to an enemy.
    // cooldown = seconds after a stab before the spear can stab again.
    // oneUse = it breaks after one stab (an enemy or the speed box). Daniel: it was too strong.
    // perBuy = you can buy more than one; each buy adds one (the toolbar shows how many). Daniel 2026-11-18.
    icon: "🔱", name: "Spear", nameHe: "חֲנִית",
    about: "No button: touch an enemy with the tip = knocked out! Breaks after one stab",
    aboutHe: "בְּלִי כַּפְתּוֹר: נוֹגְעִים בְּאוֹיֵב עִם הַחֹד = נוֹקְאָאוּט! נִשְׁבֶּרֶת אַחֲרֵי דְּקִירָה אַחַת",
  },
  // lands = true: it doesn't hit anyone while flying. It lands at the end of its range and
  // becomes a hidden trap (settings in POMEGRANATE below).
  grenade: {
    kind: "throw", cost: 2, perBuy: 2, damage: 0, range: 260, speed: 360, size: 11, cooldown: 0.6,
    freezes: false, goesThrough: true, lands: true,
    icon: "💣", pic: "pomegranate", name: "Pomegranate grenade", nameHe: "רִמּוֹן יָד",
    about: "You get 2. Throw one: it hides, and blows up when an enemy comes near (half their health)",
    aboutHe: "מְקַבְּלִים 2. זוֹרְקִים אֶחָד: הוּא מִתְחַבֵּא וּמִתְפּוֹצֵץ כְּשֶׁאוֹיֵב מִתְקָרֵב (חֲצִי מֵהַחַיִּים)",
  },
  // Same damage as the hammer, but thrown. Flies its full range, through everyone in its path.
  stars: {
    kind: "throw", cost: 2, perBuy: 5, damage: 34, range: 470, speed: 470, size: 12, cooldown: 0.35,
    freezes: false, goesThrough: true,
    icon: "⭐", name: "Ninja stars", nameHe: "כּוֹכְבֵי נִינְגָּ׳ה",
    about: "You get 5. Each one hits every enemy in its path",
    aboutHe: "מְקַבְּלִים 5. כָּל אֶחָד פּוֹגֵעַ בְּכָל אוֹיֵב בַּדֶּרֶךְ",
  },
  // kind "plant" = hold it, then press the Plant button to plant it in front of you.
  tree: {
    kind: "plant", cost: 4,
    icon: "🌳", name: "Pomegranate tree", nameHe: "עֵץ רִמּוֹנִים",
    about: "Plant it anywhere: it drops 4 hidden grenades over 2 minutes, then becomes a log",
    aboutHe: "שׁוֹתְלִים אוֹתוֹ אֵיפֹה שֶׁרוֹצִים: הוּא מַפִּיל 4 רִמּוֹנֵי יָד בְּמֶשֶׁךְ 2 דַּקּוֹת, וְאָז הוֹפֵךְ לְבוּל עֵץ",
  },
};

// ---------- Pomegranates (the grenade and the tree) ----------
const POMEGRANATE = {
  hideTime: 20,      // a grenade on the ground hides this many seconds; then it blows up by itself
  trigger: 45,       // an enemy whose body gets this close to it sets it off
  blast: 130,        // the seeds hit every enemy this close to the explosion
  damageShare: 0.5,  // …and take away this share of their FULL health (0.5 = half)
  treeLife: 120,     // seconds a tree lives. It drops its grenades evenly over this time, then becomes a log
  treeDrops: 4,      // how many grenades a tree drops
  dropMin: 70,       // a dropped grenade lands this far from the tree's middle…
  dropMax: 130,      // …up to this far
  plantAhead: 60,    // a tree gets planted this far in front of your body
  logLength: 150,    // the log it turns into
};

// Can you hold this item in your hand (= it gets a toolbar button)? Worn things like boots can't.
function isHoldable(id) {
  return Boolean(ITEMS[id]) && ITEMS[id].kind !== "wear";
}

// Our own pictures for items that have no good emoji (an item's `pic` names one of these).
// SVG = a picture written as code, so it stays sharp at any size. The `icon` emoji is still
// used inside text messages.
const ITEM_PICS = {
  // A twig: a brown branch with a small side branch and two leaves.
  stick:
    '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<g stroke-linecap="round" fill="none">' +
    '<path d="M12 54 L52 12" stroke="#3b2412" stroke-width="10"/>' +
    '<path d="M12 54 L52 12" stroke="#a0662b" stroke-width="6"/>' +
    '<path d="M34 31 L47 36" stroke="#3b2412" stroke-width="7"/>' +
    '<path d="M34 31 L47 36" stroke="#a0662b" stroke-width="3.5"/>' +
    '<path d="M20 46 L16 38" stroke="#3b2412" stroke-width="6"/>' +
    '<path d="M20 46 L16 38" stroke="#a0662b" stroke-width="3"/></g>' +
    '<path d="M47 36 q10 -6 12 4 q-9 6 -12 -4z" fill="#4ade80" stroke="#14532d" stroke-width="2"/>' +
    '<path d="M52 12 q2 -9 10 -6 q-2 9 -10 6z" fill="#4ade80" stroke="#14532d" stroke-width="2"/>' +
    '</svg>',
  // A pomegranate (רִמּוֹן) with its little crown, and a grenade's pull ring on the side.
  pomegranate:
    '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<defs><radialGradient id="pomSkin" cx="0.38" cy="0.35" r="0.7">' +
    '<stop offset="0" stop-color="#fca5a5"/><stop offset="0.45" stop-color="#dc2626"/>' +
    '<stop offset="1" stop-color="#7f1d1d"/></radialGradient></defs>' +
    '<circle cx="50" cy="20" r="7" fill="none" stroke="#475569" stroke-width="3.5"/>' +
    '<path d="M44 24 L39 27" stroke="#475569" stroke-width="3.5" stroke-linecap="round"/>' +
    '<circle cx="30" cy="38" r="21" fill="url(#pomSkin)" stroke="#1f2937" stroke-width="2.5"/>' +
    '<path d="M21 20 L19 7 L26 14 L30 5 L34 14 L41 7 L39 20 Z" fill="#991b1b" stroke="#1f2937" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<ellipse cx="22" cy="30" rx="5" ry="3" fill="#fff" opacity="0.45" transform="rotate(-30 22 30)"/>' +
    '</svg>',
};

// Put an item's picture into a page element: our own drawing if it has one, otherwise its emoji.
// (It remembers which item it shows, so calling it every frame costs nothing.)
function setItemIcon(element, id) {
  const item = ITEMS[id];
  const key = id || "";
  if (element.dataset.icon === key) return;
  element.dataset.icon = key;
  if (item && item.pic && ITEM_PICS[item.pic]) {
    element.innerHTML = ITEM_PICS[item.pic]; // (our own fixed drawing, never player text)
    element.classList.add("pic-icon");
  } else {
    element.textContent = item ? item.icon : "✋";
    element.classList.remove("pic-icon");
  }
}

// The Throw button: dragging less than this (screen pixels) = a TAP: thrown at the nearest enemy in
// range (or the way you're facing, if nobody is). Was 15: a finger that wobbled a little aimed the
// wrong way by mistake (Daniel 2026-12-13).
const AIM_DEADZONE = 35;
// A tap aims at an enemy up to this many times the thing's range away (a bit further than it flies:
// they may run into it).
const AUTO_AIM_REACH = 1.2;

// ---------- Tapping the map in Capture the Flag (ctf-game.js) ----------
// Tap an enemy while holding a hand weapon = hit. Tap anywhere while holding something to
// throw = throw it that way (tap an enemy = throw it at them). Drag starting ON your own
// player = a joystick centered on the player.
const TOUCH = {
  tapMove: 14,   // a finger that moved more than this many screen pixels was a drag, not a tap
  tapTime: 400,  // …and one that stayed down longer than this many milliseconds was a hold, not a tap
  grab: 48,      // a touch this close to the middle of my player (screen pixels) starts the joystick on the player
  target: 34,    // a tap this close to an enemy's edge (map units) counts as tapping that enemy
};

// ---------- Speed boost box ----------
const SPEED_BOOST = {
  multiplier: 1.5,  // 1.5 = one and a half times normal speed
  duration: 8,      // seconds the boost lasts
  respawn: 30,      // seconds before a new box appears
};

// ---------- Berries (in the "berry" bushes) ----------
// Touch a berry to eat it: a speed boost, and some health back. Boosts from several berries add up.
// Each berry grows back by itself later. (Where the berries are: MAP.berries in ctf-map.js.)
const BERRY = {
  boostEach: 0.1,   // each berry = 10% faster…
  duration: 8,      // …for 8 seconds
  maxAtOnce: 5,     // at most 5 berry boosts at the same time (= 50% faster)
  heal: 15,         // each berry gives back this much health (never above MAX_HP)
  touch: 8,         // how close your body's edge must get to a berry to eat it
  regrow: 80,       // seconds until an eaten berry grows back
};

// ---------- Hollow logs ----------
// Solid from the sides. Walk into an open end to hide inside (nobody can see you).
const LOG = {
  width: 44,        // how thick a log is
  darkness: 0.55,   // how dark your screen gets while hiding (0 = not at all, 1 = black)
  // Hiding inside = safe from everything except pomegranates. From inside you can only
  // attack out through the open ends. Throwing from inside: aim within this many degrees
  // of straight along the log, or it would hit the log's wall.
  throwAngle: 20,
};

// Throwing from inside a log: is `angle` (radians) close enough to straight out of one end?
function throwFitsLog(log, angle) {
  return Math.abs(Math.cos(angle - log.angle)) >= Math.cos(LOG.throwAngle * Math.PI / 180);
}

// ---------- Flags ----------
const WIN_SCORE = 3;          // captures needed to win
const CARRY_SLOWDOWN = 0.7;   // carrying a flag = 70% speed
const FLAG_REACH = 70;        // how close you must be to grab a flag
const FLAG_RETURN_TIME = 30;  // a dropped flag goes home by itself after this many seconds
const WINNER_SCREEN_TIME = 6; // seconds the winner screen shows before everyone goes back to the teams

const TEAM_NAMES = { blue: "Blue", red: "Red" };
// The Hebrew versions (with nikud). Hebrew adjectives change with the noun, and
// "to the..." merges into one word (לַ...), so each phrase is spelled out in full.
const TEAM_HE = {
  blue: { name: "כָּחֹל", flag: "הַדֶּגֶל הַכָּחֹל", team: "הַקְּבוּצָה הַכְּחֻלָּה", toTeam: "לַקְּבוּצָה הַכְּחֻלָּה", toPlayers: "לַכְּחֻלִּים" },
  red:  { name: "אָדֹם", flag: "הַדֶּגֶל הָאָדֹם", team: "הַקְּבוּצָה הָאֲדֻמָּה", toTeam: "לַקְּבוּצָה הָאֲדֻמָּה", toPlayers: "לָאֲדֻמִּים" },
};

// ---------- Rocks ----------
// Rocks are solid. Bump into one and you must answer a question to pass through.
const ROCK_RADIUS = 28;
const ROCK_PASS_TIME = 2;     // seconds you can walk through rocks after answering

// ---------- Bots in Capture the Flag (ctf-bots.js) ----------
// Computer players, so a game with only a few people is still a real game. They join when
// the game starts and leave when it ends. The referee (the host's phone) drives them.
// A bot can't answer questions, so wherever a player would answer one (to buy something, to
// grab a flag, to thaw out after a rock) the bot WAITS about as long as an answer takes.
const CTF_BOTS = {
  fewerThan: 4,          // bots join when a game starts with fewer than this many players…
  players: 6,            // …until there are this many in all, half on each team (6 = 3 against 3). If one team already has more people than that, the other team is filled up to match (up to 8 in all). 0 = no bots
  names: ["🤖 אוּרִי", "🤖 מַיָּה", "🤖 אִיתַי", "🤖 שִׁירָה", "🤖 נָדָב", "🤖 תָּמָר", "🤖 רוֹנִי", "🤖 עִדּוֹ"],
  speed: [0.96, 0.9, 0.94, 0.99, 0.88, 0.92, 0.96, 0.86], // each bot's walking speed (1 = as fast as a player). (Raised 2026-11-17: Daniel wanted the bots a little better)
  answerTime: [1.9, 4.0],  // a bot "answers a question" in this many seconds (between the two numbers). Was 1.2–2.5: too fast (Daniel 2026-12-08: 1.6 times as long on average)
  // Shopping at a good moment (besides right after coming back to life): a bot without much to fight with
  // goes to the shop when it is a quiet moment for it: its flag just came home, a teammate is already chasing
  // the enemy who has the flag, or a teammate is already fighting the enemy near it.
  restockNear: 900,       // …only if its shop is this close (it won't walk across the whole map for it)
  restockGap: 15,         // …and not more often than once every this many seconds
  flagBackTime: 8,        // "its flag just came home" = in the last this many seconds
  helpNear: 220,          // a teammate this close to an enemy counts as "already fighting / chasing" them
  shopChance: 0.65,       // how often an ATTACKER goes to the shop first when it comes (back) to life (a guard always does). Otherwise it sets off with empty hands
  // What a bot buys: one of these lists, picked by its chance (the first number). It buys the things in
  // order, waiting each item's cost in answers. It holds whichever thing suits the moment (ctfBotChoose in ctf-bots.js).
  shopping: {
    attack: [
      [3, ["stick"]], [3, ["hammer"]], [2, ["rock", "stick"]], [2, ["stars"]],
      [2, ["spear", "stick"]], [1, ["boots", "stick"]], [1, ["grenade", "stick"]],
    ],
    defend: [
      [2, ["hammer"]], [2, ["rock", "stick"]], [2, ["spear", "stick"]], [2, ["grenade", "stick"]],
      [1, ["tree", "stick"]], [1, ["stars"]],
    ],
  },
  see: 300,              // an attacking bot with a weapon turns aside for an enemy carrying a flag who comes this close…
  fight: 0,              // …or for ANY enemy this close (if it has a hand weapon or a spear, and no flag). 0 = never (more than about 90 and games turn into brawls: hardly any flags get home)
  guard: 380,            // …and a bot guarding its base goes after any enemy this close to the base
  swingWait: [0.2, 0.6], // after a swing or a throw it waits its weapon's own pause plus this much (so it is beatable)
  throwError: 0.1,       // how badly it aims a throw (radians: 0.1 is about 6 degrees to either side). It aims where the enemy is GOING
  spearAt: 240,          // with a spear: it points it at an enemy this close and runs straight at them
  boxAt: 260,            // an attacker with a hand weapon passing this close to the speed box smashes it for the boost
  trapEvery: 15,         // a guard with grenades leaves one in front of its base this often (seconds), up to 2 at a time
  hurtAt: 0.7,           // a bot with less than this share of its health (0.7 = 70%)…
  berryAt: 400,          // …walks over to eat a ripe berry this close, to heal. (It eats any berry it walks through anyway, hurt or not.)
  treeOut: 170,         // a guard with a tree plants it about this far out from its base, toward the middle
};

// ---------- Helpers (Capture the Flag) ----------

function otherTeam(team) {
  return team === "blue" ? "red" : "blue";
}

// Where a player appears: inside their base, spread out a little so
// teammates don't all stand on top of each other.
function spawnPoint(team) {
  const base = MAP.bases[team];
  return {
    x: base.x + (team === "blue" ? 70 : -70) + (Math.random() - 0.5) * 60,
    y: base.y + 40 + (Math.random() - 0.5) * 100,
  };
}

// Is this player standing close to their own team's shopkeeper?
function nearShop(p, extraReach = 0) {
  const shop = MAP.bases[p.team].shop;
  return Math.hypot(p.x - shop.x, p.y - (shop.y + 40)) < 110 + extraReach;
}

// Keep a position inside the map.
function clampToMap(p) {
  p.x = Math.min(Math.max(p.x, PLAYER_RADIUS), MAP.width - PLAYER_RADIUS);
  p.y = Math.min(Math.max(p.y, PLAYER_RADIUS), MAP.height - PLAYER_RADIUS);
}


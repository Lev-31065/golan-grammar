// racing/race-rules.js — the settings for MT HERMON RACING only (the sled race), plus two small
// helpers about spinning out that the phones and the referee both use.
// (The settings every game shares are in rules.js in the main folder. Capture the Flag's are in ctf/ctf-rules.js.)
//
// Want to change how the race feels? This is the file to experiment with!

// ---------- Mt Hermon Racing (the sled race: race-*.js) ----------
// Distances are in "track units". The path is a long row of short pieces called
// segments (race-track.js), each RACE.segmentLength long.
const RACE = {
  // The path: one long ride from the top of Mt Hermon down to the Kinneret (race-track.js).
  countdown: 5,           // seconds of 5… 4… 3… before the sleds can go (was 10; Daniel 2026-12-14: 5 for now. A start sound plays when the race screen opens)
  segmentLength: 200,     // how long one piece of the path is
  roadWidth: 2000,        // the measuring stick for widths: the widths below are in these
  pathWidth: 1.05,        // half the width of the normal path (most of the way)
  narrowWidth: 0.5,       // half the width in the few narrow places
  wideWidth: 1.8,         // half the width in the very wide places
  fieldWidth: 4.2,        // half the width of the big open snowfields (the start is one): lots of room to pick your own way down
  fieldTrees: 0.55,       // how many trees and rocks are scattered over a snowfield (0 = none, 1 = lots)
  edgeTrees: 0.2,        // how many trees, rocks and bushes line the edges of the path (1 = the old, very crowded amount; 0.2 = about a fifth: closer to the open mountain around it; Daniel 2026-12-13)
  edgeTreesWoods: 0.35,   // the same, in the deep woods (the giant trees along the path; 1 = the old wall of trees)
  hills: 1,               // how big the hills and dips are (0 = none, 1 = normal, 2 = huge)
  gateWidth: 1.7,         // half the width of the path at an answer gate
  startWidth: 1.2,        // half the width at the start and the finish
  shoulder: 1.0,          // (the old flat drawing only) how far off the path a sled can go
  shoulderWide: 1.3,      // how wide the strip of ground beside the path is (road widths). Where another stretch of path is close, the two share the ground between them
  zigWidth: 0.95,         // half the width of the path on a zigzag
  zigGap: 17,             // how long the gap in the rocks along each leg of a zigzag is, in segments (the secret way down to the next leg)
  zigGapAt: [0.7, 0.8],   // where along its leg each gap is (0 = where the leg starts, 1 = at the hairpin). About 3/4 = each gap is half a leg to the side of the one above it, never in a straight line down (Daniel 2026-12-14). Was 0.45 … 0.8
  zigGapSkip: 3,          // every 3rd leg of a zigzag has NO gap, so nobody drops through a whole long zigzag at once (0 = every leg has one)
  lanes: 3,               // lanes at the gates (one answer over each lane)
  maxSpeed: 3700,         // top speed on a normal slope (track units per second). Was 10000, then 6000, 5500, 4200
  accel: 1400,            // how fast you speed up on the path
  coast: 380,             // MOMENTUM: going faster than the slope here allows (after a steep bit, or a boost), you only lose this much speed each second, so you keep your speed for a while
  roamCoast: 1100,        // …and off the path (deep snow, running up a bank) you lose it this fast
  offTrackSpeed: 0.7,     // off the path, in the deeper snow, your top speed drops to 70% (was 30%)…
  offTrackSlowFor: 5,     // …for the first this many seconds (Daniel 2026-12-08). After that the sled has broken a trail and goes faster…
  offTrackLater: 0.85,    // …up to this much of top speed (85%: still slower than the path)…
  offTrackRamp: 1.5,      // …picking up to it over this many seconds. (Back on the path for more than a second = the 5 seconds start again)
  offTrackSlowdown: 2500, // how fast going off the path (or anything else) slows you down to your top speed
  // The slope: a sled goes faster where the path is steep, and slower where it is flat or goes uphill.
  // (Apart from this, a skid, and the boost at a gate, the speed stays the same: no surprise boosts.)
  slopeNormal: 0.13,      // on a slope like this (it drops 13 for every 100 forward) you go exactly `maxSpeed`
  slopeSpeed: 0.5,        // how much the slope matters (0 = not at all; 0.5 = a slope twice as steep is about 6% faster). Was 0.8
  slopeLimits: [0.8, 1.15], // …but never slower than 80% or faster than 115% because of the slope (was 70% to 130%)
  steerSpeed: 1.6,        // how fast you move left and right at top speed (when turned all the way)
  slowSteer: 0.35,        // even when you're barely moving, you steer at least this much of that (so you can get unstuck after a crash)
  turnRate: 1.8,          // steering TURNS the sled, and it keeps going that way until you steer back. This is how fast it turns (1.8 = from straight to turned all the way in about half a second). Was 1.5
  steerReturn: 0,         // 0 = the sled keeps its direction when you stop steering. Higher = it slowly straightens out by itself (try 0.5 if it feels too slippery)
  turnSpeed: 4,           // how quickly a BOT's sled swings round (higher = snappier)
  botDodgeSteer: 1.5,     // a bot dodging a wall-nut, a llama or saliva that is close slides sideways this much faster (Daniel 2026-12-21: "bots should also be good at dodging wall-nuts")
  maxTurn: 0.45,          // how far the sled turns round when you steer (in radians: 0.45 is about 25 degrees). Was 0.6
  // Turning further: on the path the sled only turns `maxTurn` (more in a skid). Keep holding the arrow once it is
  // turned all the way and it breaks free: it can turn round as far as you like (like off the path), and the view
  // turns with it. It rides the path normally again once it points back within `turnJoin` of the path's direction.
  turnPast: 0,            // how long (seconds) you must hold the arrow at the limit before the sled turns further. 0 = no wait at all (Daniel 2026-12-08: the wait felt glitchy)
  turnJoin: 0.8,          // pointing within this much of a full normal turn (0.8 × maxTurn, about 20 degrees) of the path = riding it again
  cameraTurn: 0.9,        // how much the view turns with the sled (0 = not at all, 1 = fully: the camera sits right behind the sled, wherever it points). Was 0.35
  cameraFollow: 6,        // how quickly the camera swings round behind the sled (higher = snappier, lower = lazier)
  treesOnPath: 0.5,       // how many trees and rocks stand right ON the path, to dodge (0 = none, 1 = lots)
  curvePush: 0,           // an extra sideways push in bends (was 0.1; `curveSteer` below does this job now)
  maxSide: 20,            // the farthest from the middle of the path any sled can be, in road widths (the referee checks this)
  // Roaming: off the path, anywhere on the mountain (race-game.js: roamUpdate)
  roamTurn: 1.15,         // how fast the sled turns round out there (radians per second: 1.15 is about a third of a full turn in 2 seconds)
  roamSkidTurn: 2.1,      // …and in a skid
  roamSlope: [0.5, 1.25], // out there the slope matters more: from 50% of your speed (struggling up a steep bank) to 125% (straight down one). Was 35% to 145%
  roamFar: 370,           // (was 260, then 300; Daniel 2026-12-13: further. Keep it under LAND_REACH (400) in race-3d.js: past that there is no ground) this far from any path (map units; a sled is 6 wide) the game puts you back on the path by itself
  // Steering feel: a bit like a kart racing game (race-game.js)
  curveSteer: 0.8,        // in a bend, the path turns away under the sled, so you have to steer round it. 0 = the sled follows bends by itself, 1 = fully real. (Was 0.5.) With this, a bend sharper than about 18 can only be taken in a skid
  grip: 5,                // how quickly the sled's sideways slide catches up with where it points. Lower = slides more, like ice; 20 = no sliding at all
  airSteer: 0.35,         // in the air you can only turn this much of normal
  skidCurve: 18,          // bends sharper than this need a skid (bots slow down in them, like a skidding player)
  // Tilted bends ("banked", like a bowl): the tilt holds the sled in, so you can zoom round.
  bankHelp: 0.8,          // a tilted bend throws the sled outward this much LESS (0.8 = 80% less)
  // Skidding: hold one of the two SKID BUTTONS in the bottom corners of the screen (left button = skid left,
  // right button = skid right; on a computer: Shift + an arrow key). The sled swings round much further and
  // faster, so it takes sharp bends, but it loses speed while it skids.
  skidTurn: 1.4,          // how far the sled can swing round in a skid (1 = as far as normal steering). Was 1.9: too tight
  skidTurnRate: 1.6,      // …and how much faster it swings round (was 2.2)
  skidSpeed: 0.9,         // top speed while skidding (0.9 = 90% of normal). Was 0.72: too slow
  skidBrake: 900,         // how fast a skid slows you down to that speed (was 2600)
  skidSlide: 0.7,         // in a skid the sled swings round a long way, but it only moves SIDEWAYS this much as fast as its nose says (0.7 = 70%). Lower = a skid holds a tight bend without diving off the inside of it
  skidGrip: 7,            // grip while skidding (see `grip`): higher = the skid bites sooner
  skidRecover: 3,         // after a skid, how fast the sled straightens back to a normal turn
  steerHint: false,       // false = no box at the start of a race saying what the arrows do (Daniel 2026-12-21: "get rid of the popup")
  hintTime: 10,           // the "hold to turn, corner buttons to skid" words stay this many seconds after "Go!"
  // EASY MODE (for little kids): the sled follows the path by itself, and the two arrows change lanes
  // (left, middle, right). It is on by itself for players who are not logged in; the "Easy mode" button
  // in the race lobby turns it on or off (race-game.js: raceEasy).
  easyLane: 0.565,        // how far apart the lanes are (road widths; a sled is 0.3 wide). The lanes go right across the path: 3 on a normal stretch, more where it is wide. At a gate there are exactly 3: one for each answer
  easyGateAt: 110,        // this many segments before a gate, the arrows start picking one of its 3 answers
  easySecretAt: 55,       // a secret shortcut can be taken from this many segments before it: be in the lane at that edge of the path and press the arrow again (the arrow glows gold)
  easyEdge: 0.22,         // the outside lanes run this far in from the path's two edges (road widths; half a sled is 0.15)
  easyLaneSpeed: 1.25,    // how fast the sled moves over to the next lane at most (road widths per second; was 2.2: "jumps sideways very fast", Daniel 2026-12-19)
  easyLaneEase: 6,        // …how quickly that sideways speed builds up and dies away (higher = snappier, 100 = at once, like before)
  easyLaneAim: 2.3,       // …and how early it starts slowing down before the lane (lower = earlier and softer)
  easyDodge: false,       // does the sled go round trees and rocks standing in its lane by itself? No: you change lanes yourself (Daniel 2026-12-19)
  easyRepeat: 0.3,        // hold an arrow: it changes lane again every this many seconds
  easySpeed: 0.92,        // top speed in easy mode (0.92 = 92%): a little slower, because it never has to skid or slow down for a bend
  easyLook: 45,           // how many segments ahead it looks for trees and rocks standing on the path, to go round them by itself
  cameraMotion: true,     // true = the camera looks the way the sled is really MOVING (like off the path); false = the way its nose points
  // Snow jumps (the ramps are placed in race-track.js)
  gravity: 2050,          // how fast a flying sled falls. Lower = longer, floatier jumps
  rampEvery: 90,          // about one snow ramp every this many segments (lower = more jumps)
  rampLength: 12,         // how long a ramp is, in segments
  rampHeight: 450,        // how high its top is (a sled is 600 wide)
  rampWidth: 0.42,        // half the width of a small ramp (some ramps go right across the path)
  lakeRampLength: 16,     // the big wooden ramp at the end, into the Kinneret
  lakeRampHeight: 700,
  waterDrag: 9000,        // how fast the lake stops a sled
  afterFinish: 4.5,       // seconds after the last player finishes before the results show (time for the splash!)
  // Alternate paths: the path splits in two around an island of rocks and trees, then joins up again
  forkWidth: 2.8,        // half the width of the whole split (both ways + the island)
  forkBeforeGate: 85,     // the island is over this many pieces of path before the next gate (about 4.5 seconds), so nobody comes out of a split right at a gate (Daniel 2026-12-19)
  forkIsland: 1.1,       // half the width of the island in the middle
  faceWidth: 3.4,         // the mountain face: half the width of the big curve + the island + the shortcut together
  faceIsland: 0.9,        // …half the width of the island between them
  faceSpeed: 1.2,         // …and on the shortcut your top speed is this much higher (1.2 = 120%): it is steeper
  // Secret shortcuts: a narrow way hidden behind a row of trees along one edge of the path, with rocks in it to skid round
  secretWidth: 2.5,       // half the width of the path where there is a secret shortcut (the main path + the row of trees + the secret way)
  secretAt: 1.0,          // …the row of trees is this far from the middle of the path…
  secretIsland: 0.5,      // …and this is half its width (so the secret way is 2.5 - 1.5 = 1 wide; a sled is 0.3)
  secretSpeed: 1.5,       // on a secret shortcut your top speed is this much higher (1.5 = 150%)
  secretRocks: 30,        // a rock every this many segments inside it, on one side and then the other (lower = closer together = harder)
  hillRampLength: 30,     // in the hills, one way round goes up a hill and jumps off: how long that slope is (segments)…
  hillRampHeight: 1000,   // …and how high its top is
  // Gifts: a RIGHT answer at a gate also puts a gift in your hands: a mango
  // (thrown ahead; it steers itself toward the sled in front), a rimon, a pomegranate grenade (thrown ahead OR
  // dropped behind), or GAS (a thick cloud pours out behind you: the sleds close behind can hardly see).
  // …or an EAGLE (it flies all the way to the sled in FIRST place, lifts it up and carries it off the path, over rocks and cliffs).
  // …or a PIGEON (it flies fast to the sled in FIRST place and dives at it: it spins out), or a PENGUIN (it grabs
  // YOUR sled and slides it a long way down the path, stopping before the next gate, then shoots off at the nearest sled: it spins out).
  // (Daniel 2026-12-21, evening: "switch the roles of the penguin and the eagle". Until then the penguin did the eagle's job and the other way round.)
  // Which gifts you get depends on your place (Daniel 2026-12-09): first place gets nothing that chases first place;
  // the MIDDLE of the race gets lots of pigeons and eagles (about 35% go after first place); only the LAST TWO
  // places get penguins, and lots of them (Daniel 2026-12-09: 6th and 7th of 7). Everyone gets a bit of everything else.
  // BANANA PEELS are back (Daniel 2026-12-14): one gift = 1 peel (was 2 until 2026-12-21) to drop behind you, one tap each; slipping
  // on one = a spin and a question. (No anonas any more: Daniel 2026-12-09. The DATE took over its speed boost on 2026-12-21.)
  // (Daniel 2026-12-21: gas is RARE now (2–5%); eagles very common in the last 2 places; speed boosts (orange, date) a bit
  // more common everywhere, and more in the last 4 places. New gifts: the WALL-NUT, the LLAMA, the DATE and SAVTA.)
  // (Daniel 2026-12-21, later: "some people get ahead further with the change in the gifts. Penguins and pigeons should be more common."
  // So the leader gets fewer speed boosts, and everyone behind gets many more penguins and pigeons, which go after the sleds in front.
  // The llama is no gift any more: llamas stand on the path, like the goats.)
  giftsInFront: { gas: 0.03, banana: 0.27, rimon: 0.25, mango: 0.05, orange: 0.06, date: 0.05, walnut: 0.29 }, // first place (nobody ahead to throw at: lots of things to leave BEHIND, few boosts)
  // (Daniel 2026-12-22: "make eagle, penguin, and grandma more common". Was: middle eagle 0.22, savta 0.09, no penguins;
  // rear eagle 0.19, savta 0.12, no penguins; back eagle 0.09, savta 0.03. Each list adds up to 1.)
  giftsMiddle: { pigeon: 0.16, eagle: 0.28, penguin: 0.08, gas: 0.02, banana: 0.04, rimon: 0.07, mango: 0.06, orange: 0.05, date: 0.04, walnut: 0.03, savta: 0.17 },
  giftsRear: { pigeon: 0.12, eagle: 0.24, penguin: 0.14, gas: 0.02, banana: 0.02, rimon: 0.04, mango: 0.04, orange: 0.09, date: 0.08, walnut: 0.02, savta: 0.19 }, // the last 4 places (but not the last 2): more speed boosts
  giftsBack: { penguin: 0.6, pigeon: 0.05, eagle: 0.15, orange: 0.03, date: 0.02, gas: 0.01, rimon: 0.01, mango: 0.01, savta: 0.12 },
  giftsBackPlaces: 2,     // the BACK = the last this many places (2: 6th and 7th of 7). (Never first place: in a race of 2, 2nd place is the back.)
  giftsRearPlaces: 4,     // the REAR = the last this many places, but not the back (4th and 5th of 7)
  pigeonSpeed: 9000,      // a PIGEON flies this much faster than the sled it is after (an eagle: eagleSpeed)…
  pigeonHome: 6,          // …steers toward it this fast (road widths per second; it flies, so trees don't matter)…
  pigeonHigh: 700,        // …this high up, until it dives…
  pigeonLife: 25,         // …and gives up after this many seconds
  carryTime: 3,           // a PENGUIN slides you down the path for this many seconds (on the ground; it was the eagle's job, up high, until 2026-12-21)…
  carrySpeed: 2.3,        // …this fast (2.3 = 230% of top speed)…
  carryShortest: 9000,    // the penguin button waits until the next gate is at least this much further than carryGateGap away (so it carries you a good way)
  eagleRide: 380,        // (how far above the sled the eagle is drawn, holding on)
  carryGateGap: 2500,    // …and always lets go at least this far before the next gate (you still answer every gate)
  draftReach: 3200,       // SLIPSTREAM: right behind another sled (up to this far behind it)…
  draftSide: 0.45,        // …and this close sideways (road widths)…
  draftAfter: 0.4,        // …for this many seconds…
  draftSpeed: 1.1,        // …your top speed goes up to 110% (and you speed up faster), while you stay there
  dateSpeed: 1.35,        // a DATE (tamar: sweet and full of energy) is a LONG, gentle speed boost: top speed goes up to 135%… (Daniel 2026-12-21: "longer but less intense" than the orange)
  dateTime: 7,            // …for this many seconds
  orangeSpeed: 2,         // an ORANGE is a very fast burst: top speed doubles (2 = 200%)…
  orangeTime: 3,          // …for this many seconds (was 1.4: Daniel 2026-12-09, longer now that the anona was gone)…
  orangeKick: 6,          // …and the sled gets up to that speed this many times faster than normal (it kicks in at once)
  orangeFade: 3000,       // when the orange runs out, the extra speed is lost this fast (much faster than normal momentum, so the burst stays short)
  gasTime: 6,             // the gas pours out for this many seconds…
  gasReach: 7000,         // …and blinds sleds up to this far behind you (the closer, the thicker)
  gasThick: 0.9,          // how much of the view the thickest gas hides (1 = everything)
  gasBotSpeed: 0.85,      // a bot in the gas slows down to this much (it can't see either)
  mangoSee: 9000,         // a flying mango steers itself toward the nearest sled up to this far ahead of it…
  mangoHome: 0.9,         // …this fast (road widths per second). Was 1.6. A sled that steers hard moves sideways faster than this, so a quick turn dodges it (and the mango flies on)
  rimonSpeed: 8000,       // a thrown rimon flies this much faster than the sled that threw it… (was 2400, then 5000: Daniel 2026-12-13 wanted it faster). It flies STRAIGHT over the map, not along the path
  rimonRange: 13000,      // …and lands this far down the path, where it blows up
  rimonArc: 900,          // how high it flies on the way
  rimonFuse: 1,           // a thrown rimon lies where it lands this many seconds before it blows up (Daniel 2026-12-13)…
  rimonTouchHigh: 350,    // …unless a sled runs into it first, while it is this low (flying low, or lying there)
  rimonBlast: 1.5,        // the explosion reaches this far sideways (in road widths; a banana peel only reaches 0.3). Was 0.9 (Daniel 2026-12-09: bigger)…
  rimonBlastLong: 2600,   // …and this far up and down the path. Was 1700
  rimonTrigger: 0.45,     // a DROPPED rimon waits on the path and blows up when a sled comes this close sideways…
  rimonLife: 4,           // …or by itself after this many seconds (was 25: Daniel 2026-12-09)
  spinTime: 1.0,          // hit by a banana peel, a pigeon or a rimon: you spin round for this many seconds…
  mangoSpinTime: 2.2,     // (…but a MANGO spins you round for longer: Daniel 2026-12-09)
  spinSpeed: 0.2,        // …and drop to this much of your speed…
  spinRecover: 2.5,       // …and for this many seconds after the spin, you speed up slowly again…
  spinRecoverAccel: 0.4,  // …at this much of the usual rate (Daniel 2026-12-09: spinning out should cost more)
  splatSpeed: 0.2,        // (was 0.6: Daniel 2026-12-13 wanted it slower) hit by a mango, a rimon or a pigeon: its mess covers your screen until you answer a question, and meanwhile the sled follows the path by itself at this much of top speed (Daniel 2026-12-09)
  itemSafeTime: 2.5,      // after being hit, nothing can hit you again for this many seconds
  mangoSpeed: 3000,       // a thrown mango flies this much faster than the sled that threw it
  mangoRange: 32000,      // …and this far before it lands and splats (was 18000). A mango that misses its sled keeps flying, so it can still hit one further on
  // When the penguin lets go of you, it shoots off on its belly at the sled NEAREST to that spot (ahead or behind;
  // never you) and knocks it: it spins out, with a question (Daniel 2026-12-21).
  penguinHuntSpeed: 4500, // it slides this much faster than that sled (or this fast up the path, to one behind)…
  penguinHuntHome: 4,     // …steers toward it this fast (road widths per second)…
  penguinHuntReach: 0.5,  // …hits it this close sideways (road widths)…
  penguinHuntLife: 20,    // …and gives up after this many seconds
  // The EAGLE: it flies down the path after the sled in FIRST place (not the one that let it go)
  // (whoever that is, however far ahead), grabs it, lifts it up and carries it sideways off the path, right
  // over rocks, rock walls and cliffs. (Until 2026-12-21 the penguin did this, dragging the sled on the ground.)
  eagleSpeed: 6000,     // it flies this much faster than the sled it is chasing
  eagleHome: 5,         // it steers toward that sled this fast (road widths per second): it hardly ever misses
  eagleHigh: 900,       // (how high it flies until it swoops down)
  eagleReach: 0.5,      // it catches the sled when it is this close sideways (road widths)
  eagleLife: 25,        // it gives up after this many seconds (the sled finished, or kept flying over it)
  eagleLift: 700,       // it lifts the sled this high while it carries it (higher still over rock)
  eagleButtonWait: 15,  // after an eagle drops me off the path, the "back to the path" button comes back after this many seconds (Daniel 2026-12-13)
  eagleDrag: 1.2,       // it drags the sled for this many seconds… (was 1.5 × 2.4: Daniel 2026-12-09, it went too far once it stopped sliding on down the path too)
  eaglePull: 4.0,       // …sideways this fast (Daniel 2026-12-21: twice as far as the penguin used to: 2.0) (road widths per second: a normal path is about 2 wide, so it ends up in the deep snow)…
  eagleKeep: 0.45,      // …and the sled is slowed to this much of top speed meanwhile
  eagleGhost: 0.8,      // while dragged, and this many seconds after, the sled goes straight through trees, rocks and boulders (and anything it went through can't stop it for 3 s more), so it never ends up stuck
  // A sled in FIRST place gets it much worse (Daniel 2026-12-08: "much more annoying"):
  eagleFirstDrag: 2.0,  // dragged for this many seconds…
  eagleFirstPull: 3.8,  // …this fast (about 8 road widths in all: twice the penguin's 1.9, Daniel 2026-12-21)…
  eagleFirstKeep: 0.3,  // …slowed to this much of top speed.
  // Every catch: when the drag time is up, the eagle keeps carrying until the sled is at least this far
  // past the edge of EVERY path (road widths; a normal path is about 2 wide) (Daniel 2026-12-13)…
  eagleAway: 4,          // (the penguin's was 2)
  eagleMoreTime: 3,     // …but never for more than this many seconds longer (and over rock it carries on until it can put you down)
  // After an eagle drops you off, the ↩ "back to the path" button is gone: you have to ride back yourself.
  bananaLife: 60,         // a banana peel that nobody hits melts away after this many seconds
  bananaCount: 1,         // a banana gift is this many peels (Daniel 2026-12-21: just 1; was 2)
  // The WALL-NUT (Daniel 2026-12-21): a huge walnut, placed on the path behind you. Whoever runs into it is
  // bounced back up the path, like by a gate after a wrong answer (no question). It stays there for a while.
  walnutSize: 0.27,       // how big it is: its radius, in road widths (a sled is 0.3 wide; a path about 2)
  walnutLife: 40,         // it rots away after this many seconds
  walnutBounce: 3500,     // it bounces you back this far up the path… (a gate: 7000)
  walnutBounceTime: 0.7,  // …in this many seconds
  walnutGateRoom: 5000,   // placed in a gate (or just before one, or just after)? It rolls back up the path to this far before the gate, so there is room to steer round it and still pick an answer
  // LLAMAS (Daniel 2026-12-21): they stand on the path (like the goats: no gift any more, Daniel later that day), facing
  // straight back UP the path. Each turns its head from side to side and spits a ball of saliva every few seconds, the
  // way it faces. The saliva flies straight over the map until it is a few sled lengths past the edge of the path.
  // Hit by it, or running into the llama = you spin out, and a question. A llama that was run into is gone for the race.
  llamaCount: 7,          // how many llamas stand on the path, at most (race-track.js TRACK.llamas: as many as there are good spots for; now 6)
  llamaWake: 14000,       // a llama only spits while some sled is less than this far up the path from it (track units)
  llamaSweep: 15,         // it turns its head this many degrees to each side of straight back (a window of 30 degrees)…
  llamaSweepTime: 4,      // …once back and forth in this many seconds…
  llamaEvery: 3,          // …and spits every this many seconds
  llamaSize: 0.2,         // how big the llama is to run into (road widths)
  spitSpeed: 3000,        // how fast the saliva flies (track units a second; a sled at top speed: 3700). (Daniel 2026-12-21: twice as fast; was 1500)
  spitPast: 2700,         // it flies on this far past the edge of the path (3 sled lengths), then it is gone…
  spitLongest: 16,        // …but never longer than this many seconds
  spitReach: 0.28,        // it hits a sled whose middle is this close sideways (road widths)
  // SAVTA (Daniel 2026-12-21): Grandma rides in a basket on the front of your sled with a big stick of celery,
  // and whacks every sled that comes close (smack!): it spins out, and a question.
  savtaTime: 15,          // she stays this many seconds (Daniel 2026-12-21: "maybe 15"; was 9)…
  savtaSpeed: 1.08,       // …and while she is there, your sled goes this much faster (a slight boost: Daniel 2026-12-21)
  savtaReach: 1300,       // she reaches sleds this far ahead of or behind the middle of yours (track units; a sled is 900 long)…
  savtaSide: 0.75,        // …and this close sideways (road widths)
  // Running into things. SOFT things (a bush, a snowman): you plough through in a spray of snow, but slower.
  // HARD things (a tree, a rock, a cabin): CLACK! You keep a little of your speed and get knocked round, away from it.
  softHitSpeed: 0.55,     // a bush or a snowman: you keep this much of your speed (0.55 = 55%)
  hardHitSpeed: 0.3,      // a tree (or a cabin): you keep this much of your speed…
  rockHitSpeed: 0.1,      // a ROCK: you keep only this much (rocks nearly stop you)…
  hardHitTurn: 1.5,       // …and the sled is knocked round this far, away from it (1 = as far as normal steering turns it)
  spinHitFrom: 0.75,      // hit a tree or a rock going faster than this much of top speed (0.75 = 75%) and you SPIN OUT. Slower than that, you are only knocked aside: the slower, the less
  crashShove: 1.1,        // …and shoved sideways, away from it, this fast (road widths per second)…
  crashShoveTime: 0.45,   // …for this many seconds, so you slide round it
  sledLength: 900,        // how long a sled is (its nose is this far ahead of its back)
  // Boulders: huge pale rocks out on the mountainside, off the path. Run into one and you have to answer a question to get going again (then you hop over it).
  boulders: 2,            // how many are tried in each big square of mountainside; about 1 in 3 finds a good spot (0 = none). (Was 3: Daniel 2026-12-14 "way too many" tan rocks, now there are crags too)
  boulderSize: [2.2, 3.8], // how big they are, compared with a normal rock
  // CRAGS: huge towers of rock, like little mountains (race-track.js builds them, race-3d.js draws
  // them). Lines of them stand where people could cut across inside the loops, with gaps just wide
  // enough to ride through; some stand all over the mountainside, and in groups among the trees in
  // the woods. (Round the bridges and between the legs of a zigzag stand whole ROCK FORMATIONS, and
  // here and there a rock MOUNTAIN: RACE.rock.) A crag is a wall: run into it and you scrape along it (race-game.js).
  // (Map units: a sled is about 5.4 wide; one road width is 20.)
  crags: {
    size: [6, 17],        // how wide (the radius at the bottom, map units): the smallest and the biggest
    tall: [1.9, 3.1],     // how tall, compared with that radius (plus 6)
    solid: 0.9,           // the solid part, compared with how wide it looks (a little less: a sled scraping past doesn't stop in mid-air)
    gap: [6, 9],          // the gap left between two crags in a line (as they look; the real gap is a bit wider): just enough to squeeze through
    fill: 3,              // …and the smallest crag that fills a hole left between bigger ones
    skip: 50,             // two stretches of path at least this many segments apart along the race…
    between: 110,         // …both closer than this (map units): crags stand on the line half way between them
    step: 5,              // (how finely that line is looked for, map units)
    clear: 4,             // keep this far (map units) past the strip beside the path…
    pathGap: 5,           // …but the ones half way between two stretches stand ON the strip: they only keep this far off the path itself…
    skidRoom: 0.65,       // …and off this much of the strip on the OUTSIDE of a bend (where a skid swings wide)
    pathEvery: 45,        // along the path: every this many segments…
    pathChance: 0.35,     // …this often there is a crag just past the strip
    landEvery: 140,       // further out: one square of the mountainside this big (map units)…
    landChance: 0.3,      // …this often has a crag (and often one or two smaller ones beside it)
    woodsEvery: 70,       // IN THE WOODS: one square this big (map units)…
    woodsChance: 0.55,    // …this often has a rock formation among the trees (smaller crags, often in a little group)
    woodsSize: [4, 10],   // …this wide
  },
  // ROCK (Daniel 2026-12-14): rock formations stand on the mountain (race-3d.js: rockAndCliffs
  // says where and how tall, buildRock draws them). They are SOLID: nobody rides over them
  // (race-game.js rockHit), and touching one for long stops you with a question.
  //   - between two legs of a zigzag: a rock hill, with a gully through it at the leg's secret gap;
  //   - round every bridge: a big rock formation filling all 4 corners, with ONE wide winding
  //     canyon through one of them (little rocks to dodge inside): the only way to skip the loop
  //     (a different corner at each bridge);
  //   - a few big ROCK MOUNTAINS, each its own color, standing where two stretches of path far
  //     apart along the race come close to each other on the map (where people cut across);
  //   - and between those stretches a ROCK FIELD: lots of small rocks in the way (each one a
  //     question), so cutting across is possible but slow.
  // Also CLIFFS (Daniel 2026-12-14: "use this rock material as the side of very tall cliffs… so
  // that the hillside can be flatter"): the ground is nearly flat, then drops (or rises) in one
  // tall rock face. One runs along the line half way between every two stretches of path that are
  // far apart along the race (the rock field lies along its top: ride off it and you fly a long
  // way), and more run along the mountainside beside the path. From below a cliff is a wall;
  // from the top you ride off it.
  rock: {
    edge: 0.2,            // (how much "rock" a spot needs before the rock really stands there: 0 … 1. race-3d.js and race-game.js share it)
    cutSkip: 150,         // a BIG CUT: riding across between two stretches of path at least this many segments apart along the race (a shortcut that skips less than this is left alone)…
    cutSoft: 30,          // …fading in over this many segments either side of that
    cutRoom: 9,           // …and the strips beside those two paths are narrowed to leave at least this much open ground either side of the line half way between them
    fieldWide: [24, 75],  // a ROCK FIELD lies along that half-way line, about this far to each side of it (map units; a sled is 6 wide): for a cut that only just counts … for one that skips fieldFull segments or more. (Where one side is higher, it is half as wide again up there and half as wide down below: whoever rides off the cliff flies over the rocks at its foot)
    fieldFull: 900,       // (see fieldWide)
    fieldEvery: 13,       // …with one small rock about every this far each way (map units)…
    fieldChance: 0.8,     // …this often (1 = at every one of those spots)
    fieldSize: [0.8, 1.7], // …this big, compared with a normal rock
    mounts: 9,            // ROCK MOUNTAINS: how many stand on the whole mountain (the best spots: where the biggest cuts are and there is most room)…
    mountSize: [36, 78],  // …how wide (the radius at the foot, map units): the smallest room worth filling … the biggest (some are made a good deal smaller than their room, so they are not all alike)
    mountTall: [1.45, 1.85], // …how tall, compared with that radius
    mountApart: 300,      // …and at least this far from each other (middle to middle, map units)
    massifReach: 150,     // round a BRIDGE: everything this near the crossing (map units) is rock, but the paths themselves…
    massifHeight: 30,     // …about this tall above the ground
    slopeFoot: 0.3,       // rock is not built straight up like a tower (Daniel 2026-12-18): at its outer edge it is only this much of its full height (a low wall)…
    slopeWide: 38,        // …and it slopes up to its full height over about this far in from the edge (map units). (The rock mountains are pointed peaks anyway.)
    passOut: 42,          // the CANYON through one corner starts this many segments along the upper path from the crossing, and ends this many along the lower one
    passHalf: 15,         // …half its width (map units: a sled is 6 wide)…
    passWind: 13,         // …how far it winds to each side of the straight line (map units)…
    passRocks: 17,        // …and a small rock to dodge about every this far along it (map units), on one side and then the other
    touchLimit: 0.9,      // TOUCHING rock: pressed against it for this many seconds (running straight into it fast counts for most of that at once) stops you with a question…
    touchHold: 0.3,       // …one touch counts as this many seconds, and bumping into it again and again counts like leaning on it the whole time…
    touchFade: 0.25,      // …the count runs back down this fast while you are not touching (seconds per second)…
    touchSafe: 2.5,       // …and after a right answer nothing counts for this many seconds, so you can get away from it
    zigStrip: 0.3,        // between two legs of a zigzag: the strip of ground beside the path is only this wide (road widths) before the rock hill rises
    zigHeight: 18,        // …and the rock hill rises this high above the higher of the two legs (3D units; a sled is 6 wide)
    zigPeak: 26,          // …and along its top stand pointed peaks, up to this much higher still (3D units), with low saddles between them (Daniel 2026-12-18: no flat "sheets" on top)
    zigTent: 0.5,         // …and its top keeps climbing toward the middle between the two legs: this much higher for every unit in from its edge
    zigTaper: 20,         // …lower near the hairpins (it reaches full height this many segments into the legs), so you can see round the bend
    gullyHalf: 4,         // the gully down through the rock hill at each leg's secret gap: half its width (segments; a sled is 0.3 of one)…
    gullyFunnel: 3,       // …and this much wider where it leaves the upper leg, so it is easy to drop into
    gorgeStrip: 0.15,     // under a bridge: the path squeezes through rock, with only this much ground beside it (road widths)…
    gorgeHeight: 22,      // …and the rock beside both ends of the bridge rises this high above it
    gorgeReach: 85,       // …this far round the bridge (map units)
    cliffShare: 0.85,     // CLIFFS: how much of the open mountainside has them (0 = none, 1 = everywhere)
    cliffAt: [58, 150],   // …two lines of cliff run along each side of the path, about this far past the flat ground beside it (map units; they wander in and out)…
    cliffPart: [0.45, 0.3], // …and each one takes this much of the whole rise (or fall) of the mountainside there in ONE rock face. The ground between them is nearly flat
    cliffMost: 160,       // …between two stretches of path far apart along the race there is ONE cliff, on the line half way between them: as tall as they are apart in height, but never taller than this (3D units; a tree is about 30)
    cliffRim: 9,          // (the band of rock along the top edge of a cliff reaches this far back from the edge, map units)
    cliffGain: 1.2,       // (with cliffs the mountainside rises and falls this much more in all than without them: taller cliffs)
    shelfStrip: 1.5,      // a SHELF (race-track.js "THE SHELF"): the strip of ground beside the path is only this wide there (map units; a sled is 6 wide)…
    shelfEdge: 5,         // …the cliff's edge is about this far past that strip, plus 5 more for the rock along its top (so the drop is about 12 past the path's edge)…
    shelfDrop: 45,        // …it is this tall (3D units; a tree is about 30)…
    shelfFoot: 7,         // …on the other side the rock wall stands about 2 past the strip (this, less 5)…
    shelfWall: 34,        // …and is this tall
    wallSlope: 2,         // off the path, ground in front of you steeper than this (2 = it rises 2 for every 1 forward) is a rock wall: you scrape along it (race-game.js rockWall). The rock hills rise about 2 … 3.3, a gorge or a cliff 4 … 8, nearly all the rest of the mountain under 1.5
  },
  // THE CAVE (Daniel 2026-12-16): the path rides through a rock mountain (race-track.js "THE CAVE"; race-3d.js buildCavePiece).
  cave: {
    room: [9, 17],        // how far the cave's floor goes on past the path's edge, to its wall (map units): the narrow places … the wide ones
    tall: [34, 54],       // how high its roof is over the path (3D units; a gate is about 20 tall, the camera rides 13 … 20 up): the low places … the big halls
    rock: 135,            // the rock mountain over it stands at least this high above the path…
    reach: 175,           // …and reaches about this far to each side of it (map units)
    dark: 0.7,            // how much of the daylight is left deep inside (1 = as bright as outside)
    // THE CAVERN (Daniel 2026-12-18: "cruising through a giant underground cavern, on a stone carved
    // bridge with no siderails… stalagmites and stalactites and the gem rocks and lava rivers to cross").
    // At each mouth the cave is a tunnel, as above. Further in it opens out into one giant cavern, and
    // the path rides across it on a stone bridge with nothing along its edges.
    tunnel: 70,           // how many pieces of path from each mouth stay a tunnel…
    opening: 60,          // …and over how many more it opens out into the cavern
    wide: [60, 105],      // the cavern's walls stand this far from the path (map units): the closest … the furthest
    high: [70, 105],      // its roof is this high over the path (3D units; the rock mountain over it must be higher: rock)
    deep: [22, 36],       // its floor, with the lava rivers, is this far below the path (not too deep: you should see the lava over the edge of the bridge)
    edge: 1.6,            // the bridge is only this much wider than the path on each side (map units)
    fallTime: 1.1,        // ride off the edge of the bridge: you fall for this long (seconds), then you are back on the bridge with a question to answer
    fallSpeed: 600,       // …and start again at this speed
    // FALLING STALACTITES ("at a certain spot on the trail 2 stalactites can fall and sink into the
    // snow, causing a spin out and question to whoever they hit"). Where they fall: race-track.js
    // TRACK.drops. They go by the clock, the same on every phone (dropSpot), again and again:
    drops: [0.3, 0.55, 0.8], // where the spots are: how far through the cave (0 = its first mouth, 1 = its last). Two stalactites at each, side by side
    dropEvery: 3.6,       // one round takes this long (seconds):
    dropWarn: 1.2,        //   it hangs over the path, shaking, with its shadow on the snow (look out!)…
    dropFall: 0.22,       //   …drops (it hangs low: not far to go)…
    dropStuck: 0.12,      //   …hits the path (only for a blink: Daniel 2026-12-19 "fall all the way through faster and more frequently")…
    dropSink: 0.3,        //   …and goes on down through it, as fast as it fell. (The rest of the time a new one grows down out of the roof, and hangs there.)
    dropReach: 0.85,      // it hits a sled whose middle is within this much of (half a sled + most of its own thickness)
    dropHang: 8,          // its point hangs this high over the path (3D units): a little above the sleds (Daniel 2026-12-19: "slightly higher"; was 5.5)
    dropWide: 10.5,       // how thick it is at the top: its radius (3D units; a sled is 6 wide). "Should be wider" (Daniel 2026-12-19; was 7.5)
    dropLong: 38,         // …and how long it is (3D units)
    dropApart: 12,        // the two at one spot are this many pieces apart along the path (so there is a way through between them) (and they take turns: when one stands in the path the other hangs)
  },
  shelfWidth: 1.15,       // half the width of the path on a shelf (not much narrower than a gate, 1.7: right after a gate the outer lanes must have time to steer in before the wall and the drop close in) (see RACE.rock.shelf…)
  // THE CLIFF JUMP (Daniel 2026-12-14): on the side of the mountain, the path rides off the edge of a
  // cliff and everyone flies down to the snow below (race-track.js; the jump itself: sledFlight).
  cliffDrop: 2200,        // how far down it is (track units; a sled is 600 wide)
  cliffApproach: 40,      // the straight before the edge (segments)…
  cliffLanding: 85,       // …and the straight below it, where everyone lands (with the jump on top a boosted sled flies about 67 segments; was 60)
  cliffRampLength: 14,    // the snow jump on top of the cliff, right up to its edge (Daniel 2026-12-21): how long (segments)…
  cliffRampHeight: 600,   // …and how high its top is
  boulderHop: 19,         // how hard a right answer throws you up and over it
  rockHopPath: 800,       // a right answer at a small rock ON the path: this little hop carries you over it (Daniel 2026-12-13)
  cragKeep: [0.2, 0.85],  // run into a CRAG (a huge tower of rock): you keep this much of your speed going straight into it … just brushing past it
  rockSafeTime: 1.5,      // after a right answer at a rock or boulder, NO rock can stop you for this many seconds (rocks packed close together asked question after question; Daniel 2026-12-14)
  // Mountain goats wander about on the path. Bump one and it is knocked flying (it comes back later), and you are slowed down.
  goatWide: 280,          // how big a goat is to bump into (a sled is 600 wide). (Daniel 2026-12-21: half the size; was 560)
  goatTall: 700,          // a sled flying higher than this goes right over it
  goatHitSpeed: 0.5,      // (carried by an eagle, you go through a goat at this much of your speed. Otherwise bumping one = you spin out, and a question: Daniel 2026-12-21)
  goatAway: Infinity,     // a goat that was bumped stays away this many seconds. (Daniel 2026-12-21: "once the goats are hit there should be no more goat in that spot": gone for the rest of the race; was 12)
  sledBumps: false,       // false = sleds never bump: they overlap and cross through each other from any direction (Daniel, 2026-11-17: "for now"). true = the bump rules below
  bumpShove: 2.5,         // a sled that runs into the BACK of another slides out to the side this fast (road widths per second)
  bumpLine: 0.5,          // …and that only counts when it is nearly straight behind: their middles less than this much of a sled's width apart (0.5 = half a sled). Further to the side, sleds overlap and cross over freely
  bumpSlow: 0.4,          // a sled going slower than this much of top speed (it is spinning out, or it just hit something) can not be bumped: you go straight through it
  bumpBoost: 250,         // bumped from behind, the sled in front gets this little push forward
  waitAfterFirst: 25,     // after the first sled finishes, the others get this many seconds
  // Bots: computer sleds, so even one player has someone to race (the referee drives them: race-server.js)
  bots: 7,                // bots join until there are this many sleds (7 = one player gets 6 bots; 0 = no bots). Was 10, and 4 before that
  gridRow: 4,             // how many sleds stand side by side in one row at the start
  botNames: ["🤖 גַּל", "🤖 נֹעָה", "🤖 טַל", "🤖 שַׁי", "🤖 לִיאוֹר", "🤖 עֹמֶר", "🤖 יוּבַל", "🤖 אוֹר", "🤖 דָּנִי"],
  // (The bots go from very good to slow, in even steps, so there is one to race at every level. Before 2026-11-17 they were all between 0.86 and 1 and finished in a bunch.)
  botSkill: [1, 0.93, 0.89, 0.86, 0.82, 0.77, 0.97, 0.85, 0.73], // each bot's top speed (1 = as fast as a player who never slows down); better bots also spot trees sooner. (Only the first 6 are used with 7 sleds)
  botRight: [0.92, 0.82, 0.72, 0.62, 0.52, 0.42, 0.87, 0.67, 0.47], // how often each bot picks the right answer at a gate (0.92 = 92%). A wrong answer bounces it back, like a player
  botLead: [9, 6, 3.5, 1.5, 0, 0, 7, 2.5, 0], // how many seconds ahead of the best player each bot may get before it starts easing off. Different for each bot, so they do not all wait in a bunch just in front of a slow player
  botCatchUp: 3000,       // a bot this far ahead of the best player eases off a little; this far behind, it pushes harder
  botEase: [0.9, 0.82],   // …it eases off to 90% when it is that far ahead, and to 82% when it is three times that far ahead (so a bot in front never runs away with the race)
  botPush: 1.06,          // …and pushes to 106% when it is that far behind
  botShortcut: 0.6,       // how often the best bot takes the fast shortcut down the mountain face (the weaker bots less often)
  botTrail: 0.75,         // how often a bot takes a secret trail it comes to (0.75 = 3 times in 4). Daniel 2026-11-17: bots should take the trails…
  botGap: 0.3,            // …and only now and then drop through a gap in the rocks of a zigzag (0.3 = about 1 time in 3)
  // Answer gates: an English word on a sign, a Hebrew answer over each lane. Drive through the right one!
  gateZone: 70,           // the straight, wide stretch around each gate (in segments)
  gateZoneShort: 95,      // …and where two or three gates stand in a row on one long straight: how far apart they are
  gateShowAt: 170,        // the question shows up when the gate is this many segments ahead
  // How tall a gate is, in 3D units (a sled with its rider is about 5 tall, the camera is camHeight above the sled).
  // Lowered on 2026-11-17: the Hebrew answers were so high up that you could not read them and watch the path at once.
  gateClear: 8.5,         // the bottom edge of the Hebrew answers is this high above the snow (was 17.2). The sleds ride under them
  gateAnswerTall: 6,      // how tall the row of Hebrew answers is (was 7.2)
  gateSignTall: 4.6,      // how tall the English sign on top is (was 5.5)
  // The question box at the top of the screen (the same question as on the gate, for when the gate is still far away)
  panelSee: 0.5,          // how dark the box behind it is: 0 = no box at all, 1 = solid (was 0.72). Lower = you see more of the mountain through it
  panelWide: 0.56,        // how much of the screen's width it may take (it is one thin row now: the English word, then the 3 answers)
  boostSpeed: 1.25,       // right answer: top speed goes up to 125%… (was 145%)
  boostTime: 2,           // …for this many seconds
  gateBypassFar: 2.5,     // riding OFF the path past a gate, more than this many road widths beyond its poles (a path is about 2 wide): no bounce, you just ride on (no question, no gift). Closer than that = going round it: bounced back (Daniel 2026-12-09)
  gateBounce: 7000,      // wrong answer (or missing the gate): the gate bounces you BACK this far up the path, to try again…
  gateBounceTime: 0.9,    // …and the bounce takes this many seconds. (You start again from a standstill, until you get it right.)
  soundReach: 9000,       // you only hear a rimon blow up if it is this close to you (quieter the further away)
  feedbackTime: 2.5,      // seconds "Correct!" or "The answer is…" stays on the screen
  unfairGateTime: 2,      // a WRONG gate answer within this many seconds after being hit (spun, dragged, carried, crashed), or with a speed boost on, doesn't count for my level (Daniel 2026-12-14; race-game.js gateWasFair)
  // Real 3D (race-3d.js)
  threeD: true,           // draw the race in real 3D (false = the old flat drawing; phones that can't do 3D use that anyway)
  nearView: 300,          // every piece of path this close to you is drawn too, wherever it is along the path (the stretch above or below you on a zigzag, a bridge overhead)
  viewDistance: 900,      // how far you can see before the mist, in 3D units (a sled is 6 wide). Lower = faster on old phones
  sharpness: 2,           // the most screen dots drawn per "pixel" (phones have 2 or 3; 3 looks a bit sharper but is slower)
  bend3d: 0.6,            // how sharp the bends are in the 3D world (higher = tighter bends)
  bankTilt: 0.28,         // how much a tilted bend leans (0.28 = its outside edge is about 6 higher than its middle)
  camBack: 16,            // the camera sits this far behind my sled (3D units; a sled is 6 wide). Was 13.5
  camHeight: 13,          // …and this high above it. Higher = looking down more from above. Was 6.6
  camAhead: 2600,         // it looks at the path this far ahead of my sled (track units). Was 1900
  camFov: 62,             // how wide the lens is, in degrees (an upright phone gets a wider one by itself). Was 58
  // Screen (the old flat drawing)
  cameraHeight: 1700,     // how high the camera floats above the path (higher = more from above)
  fieldOfView: 100,       // how wide the camera sees (degrees)
  horizon: 0.3,           // where the horizon is on the screen (0 = top, 0.5 = middle)
  drawDistance: 320,      // how many segments ahead get drawn (fewer = faster on old phones)
  sendEvery: 100,         // milliseconds between "here's where my sled is" messages
  colors: ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#ec4899", "#14b8a6", "#f97316", "#84cc16", "#0ea5e9"], // one per sled
};

// Mt Hermon Racing: how fast a sled may speed up, this long after it started spinning out
// (1 = as usual; just after a spin, slower: RACE.spinRecover). Phones and the referee both use it.
// spinFor = how long that spin lasts (spinLength).
function spinAccel(since, spinFor) {
  return since >= 0 && since < (spinFor || RACE.spinTime) + RACE.spinRecover ? RACE.spinRecoverAccel : 1;
}
// How long a sled spins round when `kind` hits it ("mango", "banana", "crash"…).
function spinLength(kind) {
  return kind === "mango" ? RACE.mangoSpinTime : RACE.spinTime;
}


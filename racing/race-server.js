// race-server.js — Mt Hermon Racing's referee rules. Only the HOST's phone runs this.
//
// Like in Capture the Flag, every phone moves its own sled (so steering feels instant)
// and tells the referee where it is. The referee decides when the race starts,
// who crossed the finish line first, and when the race is over.
//
// A sled's spot is two numbers:
//   p.y = how far it has gone along the track since the start (from the top of the mountain down to the lake)
//   p.x = how far left or right it is (0 = the middle, -1 / 1 = the edges)
// (They're called x and y so the shared code can glide other players smoothly, like in Capture the Flag.)
// (The questions it answers are at the bottom: SERVER_GAMES.race.)

function raceNewRound() {
  raceRemoveBots(); // (bots only exist during a race)
  server.race = {
    startAt: 0, finishers: [], firstFinishAt: null, lastFinishAt: 0,
    things: [],   // banana peels and rimonim lying on the path, mangoes and rimonim flying down it
    booms: [],    // rimonim that just blew up: { id, x, y, at } (so every phone can show the explosion)
    goats: {},    // mountain goats that were bumped lately: goat id → { at (when), dir (which way it flew) }
    nextThing: 1, // (each one gets its own number)
  };
  server.winner = null;
}

// Each sled gets its own color, in the order players joined.
function raceNextColor() {
  const used = new Set(Object.values(server.players).map((p) => p.color));
  return RACE.colors.find((c) => !used.has(c)) || RACE.colors[Object.keys(server.players).length % RACE.colors.length];
}

function raceNewPlayer(p) {
  p.x = 0;
  p.y = 0;
  p.speed = 0;
  p.steer = 0;
  p.color = raceNextColor();
  p.finished = false;
  p.place = 0;
  p.finishTime = 0;
  p.lastMoveAt = server.time;
  raceResetSled(p);
  // (Someone who joins after Start rides the plain sled this race: picking a vehicle is for the
  // waiting room. Their own pick comes back for the next race: raceStartGame.)
  if (server.phase === "playing" && typeof p.look === "string" && p.look.includes("+")) { p.lateLook = p.look; p.look = p.look.replace(/\+[^~@]*/, ""); } // (no vehicle this race; a pet still comes along)
  // Joining a race that is already going (the "Join the game" button): start right next to the
  // sled in 4th place (or the last one, with fewer sleds still racing), at its speed. Daniel 2026-11-17.
  if (server.phase === "playing" && server.race.startAt < server.time) {
    const racing = Object.values(server.players).filter((q) => q !== p && !q.finished).sort((a, b) => b.y - a.y);
    const near = racing[3] || racing[racing.length - 1];
    if (near) {
      p.y = near.y;
      p.x = Math.max(-0.8, Math.min(0.8, near.x)) + (near.x > 0 ? -0.35 : 0.35); // (beside it, on the path)
      p.speed = Math.min(RACE.maxSpeed, near.speed || 0);
    }
  }
}

// The things a sled has besides its spot: how high it is flying, the gift it is holding,
// and how many times it has been hit by a banana peel or a mango.
function raceResetSled(p) {
  p.air = 0;                // how high above the ground (0 = on the ground)
  p.vy = 0;                 // how fast it is going up (bots only: phones work out their own)
  p.item = null;            // "banana", "mango", "rimon" or null
  p.lastGiftGate = -1;      // the last gate that gave it a gift (each gate gives one only once)
  p.spinCount = 0;          // goes up by 1 with every hit (that is how the phone notices)
  p.spinKind = "";          // what hit it last
  p.safeUntil = LONG_AGO;   // nothing can hit it until then
  p.gasUntil = LONG_AGO;    // gas pours out behind it until then (every phone sees this)
  p.orangeUntil = LONG_AGO; // (bots) an orange: a huge burst of speed until then
  p.dateUntil = LONG_AGO;  // (bots) a date speeds it up until then
  p.savtaUntil = LONG_AGO; // Savta rides on the front of it, whacking, until then (every phone sees this)
  p.dragCount = 0;          // goes up by 1 every time an eagle catches it (that is how the phone notices)…
  p.dragDir = 1;            // …and which way the eagle carries it (-1 = left, 1 = right)…
  p.dragTurn = Math.PI / 2; // …and how far round from straight ahead (more than π/2 = back up the mountain too)
  p.dragUntil = LONG_AGO;   // (bots) an eagle carries it off until then
  p.carryCount = 0;         // goes up by 1 every time a penguin grabs it (my own penguin gift) (that is how its phone notices)…
  p.carryEnd = LONG_AGO;    // …and the penguin slides it down the path until then
  p.carryOn = false;        // (bots) a penguin is sliding it right now
  p.dragEnd = LONG_AGO;    // an eagle is carrying it off until then (other eagles go for someone else meanwhile)
}

// The host tapped Start: line everyone up behind the start line, RACE.gridRow sleds per row
// (the start is a big open snowfield, so there is room),
// and start the 3… 2… 1… countdown.
function raceStartGame() {
  raceAddBots(); // computer sleds, so there's always someone to race
  const everyone = Object.values(server.players);
  everyone.forEach((p, i) => {
    if (p.lateLook) { p.look = p.lateLook; delete p.lateLook; } // (joined the last race late: back on their own vehicle)
    const perRow = RACE.gridRow;
    const row = Math.floor(i / perRow), inRow = Math.min(perRow, everyone.length - row * perRow);
    p.x = (i % perRow - (inRow - 1) / 2) * 0.72;
    p.y = TRACK.startZ - RACE.segmentLength * 8 - row * RACE.segmentLength * 7; // behind the start line (far enough to see the banner)
    p.speed = 0;
    p.steer = 0;
    p.finished = false;
    p.place = 0;
    p.finishTime = 0;
    p.lastMoveAt = server.time;
    raceResetSled(p);
    p.spawnCount += 1; // tells the phone "jump to this spot"
  });
  server.race.things = [];
  server.race.booms = [];
  server.race.goats = {};
  server.race.startAt = server.time + RACE.countdown;
  // The LLAMAS standing on the path (race-track.js TRACK.llamas; Daniel 2026-12-21): things like the others, so
  // every phone draws them, they spit (raceLlama) and bots go round them. One that is run into is gone for the race.
  // (at: when it "arrived", long ago, a little different for each, so they don't all turn their heads together.)
  for (const llama of TRACK.llamas) {
    server.race.things.push({ id: server.race.nextThing++, kind: "llama", x: llama.x, y: llama.z, speed: 0, at: server.time - 20 - llama.phase, until: Infinity, nextSpit: server.time + RACE.countdown + llama.phase });
  }
}

const RACE_FROM = {}, RACE_TO = {}; // (spare spots for trackToWorld to fill in)
function raceHandle(p, msg) {
  if (server.phase !== "playing") return;
  if (server.time < server.race.startAt) return; // no moving before "Go!"
  if (msg.type === "gift") { raceGiveGift(p, Number(msg.gate)); return; } // "I got this gate's question right"
  if (msg.type === "use") { raceUseItem(p, msg.how, Number(msg.heading)); return; }            // "I'm using my gift" (how: "drop" = leave a rimon behind me)
  if (msg.type === "goat") { raceGoatHit(Number(msg.id), Number(msg.dir) < 0 ? -1 : 1); return; } // "I bumped into this goat"
  if (msg.type === "spun") {
    // "I hit a tree or a rock going fast, and I am spinning out." (So every phone shows it.)
    if (server.time - (p.selfSpinAt || LONG_AGO) > RACE.spinTime) { p.selfSpinAt = server.time; p.spinCount += 1; p.spinKind = "crash"; }
    return;
  }
  if (msg.type !== "move") return;
  const x = Number(msg.x), y = Number(msg.y), speed = Number(msg.speed), steer = Number(msg.steer);
  if (![x, y, speed, steer].every(Number.isFinite)) return;
  // A sled can't move faster than it could really go (a glitch or a cheat). We measure on the
  // MAP, because a sled that leaves the path can drop from one stretch of it to another, and then
  // its distance along the path jumps. (Backwards along the path is fine: a gate bounces a sled
  // back after a wrong answer. And if a phone keeps saying the same thing, we believe it.)
  const seconds = Math.max(0.05, server.time - p.lastMoveAt);
  p.lastMoveAt = server.time;
  const side = Math.max(-RACE.maxSide, Math.min(RACE.maxSide, x));
  const from = trackToWorld(p.y, p.x, RACE_FROM), to = trackToWorld(y, side, RACE_TO);
  const moved = Math.hypot(to.x - from.x, to.z - from.z) * 100; // (in track units)
  const bounced = y <= p.y && y >= p.y - RACE.gateBounce - 3000;
  if (bounced || moved <= RACE.maxSpeed * 3.2 * seconds + 600 || (p.oddMoves || 0) >= 8) {
    p.y = Math.max(0, Math.min(TRACK.length, y));
    p.x = side;
    p.oddMoves = 0;
  } else {
    p.oddMoves = (p.oddMoves || 0) + 1;
  }
  p.speed = Math.max(0, Math.min(RACE.maxSpeed * 4, speed)); // (an orange on top of a boost is well over double speed)
  p.steer = Math.max(-8, Math.min(8, steer)); // (in a skid a sled swings round further than 1; off the path it can point any way at all)
  p.air = Math.max(0, Math.min(5000, Number(msg.air) || 0)); // (how high it is flying, so everyone can see the jump)
  raceCheckFinish(p);
}

// Reached the finish line, at the foot of the big ramp into the Kinneret?
function raceCheckFinish(p) {
  if (p.finished || p.y < TRACK.finishZ) return;
  p.finished = true;
  p.finishTime = server.time - server.race.startAt;
  server.race.finishers.push(p.id);
  p.place = server.race.finishers.length;
  if (!p.bot) server.race.lastFinishAt = server.time;
  // (The "hurry up" clock for everyone else starts when the first PLAYER finishes, not a bot.)
  if (server.race.firstFinishAt === null && !p.bot) server.race.firstFinishAt = server.time;
  toast(`🏁 ${p.name} finished in ${ordinal(p.place)} place!`, `🏁 ${p.name} סִיֵּם/סִיְּמָה בְּמָקוֹם ${p.place}!`);
}

function raceUpdate(dt) {
  const everyone = Object.values(server.players);
  if (everyone.length === 0) return;
  for (const p of everyone) if (p.bot) raceMoveBot(p, dt);
  raceUpdateThings(dt);
  // (The race is done when every PLAYER has finished; nobody waits for a slow bot.)
  const players = everyone.filter((p) => !p.bot);
  if (players.length === 0) return;
  const allDone = players.every((p) => p.finished);
  // Everyone finished (and had a few seconds to fly into the lake), or the slow ones ran out of time.
  const doneFor = server.race.firstFinishAt === null ? 0 : server.time - server.race.firstFinishAt;
  if ((allDone && server.time - server.race.lastFinishAt >= RACE.afterFinish) || doneFor >= RACE.waitAfterFirst) {
    serverEndGame(server.race.finishers[0] || null);
  }
}


// ---------- Gifts: banana peels, mangoes and rimonim ----------
// A RIGHT answer at a gate puts ONE gift in your hands, to use when you like:
//   a banana peel: dropped on the path behind you. Whoever slides over it spins out.
//   a mango: thrown straight ahead, fast. It follows the path and spins out the first sled it hits.
//   a rimon (a pomegranate grenade): THROWN ahead, it flies in an arc and blows up where it lands;
//     DROPPED behind, it waits on the path and blows up when a sled comes close. The explosion is
//     wide, so it can catch several sleds at once.
//   an eagle: flies down the path after the sled in FIRST place (however far ahead), grabs it,
//     lifts it up and carries it sideways off the path, over rocks and cliffs.
//   a penguin: grabs MY sled and slides it fast down the path, then lets go and shoots off at the
//     sled nearest to that spot: it spins out. (Daniel 2026-12-21: the penguin and the eagle swapped jobs.)
// The phone says "I got gate 5 right" and "I'm using it"; the referee decides the rest:
// which gift it is, where the peels lie, where the mangoes fly, and who gets hit.

// Pick a gift by its chances, like { banana: 0.5, rimon: 0.4, mango: 0.1 }.
function racePickGift(chances) {
  let roll = Math.random() * Object.values(chances).reduce((sum, chance) => sum + chance, 0);
  for (const kind of Object.keys(chances)) {
    roll -= chances[kind];
    if (roll <= 0) return kind;
  }
  return Object.keys(chances)[0];
}

function raceGiveGift(p, number) {
  const gate = TRACK.gates[number];
  if (!gate || number <= p.lastGiftGate) return;  // no such gate, or it already gave this sled its gift
  if (p.y < gate.z - 6000) return;                // (nowhere near it yet. Past it is fine: a gate ridden through during a splat is answered later)
  p.lastGiftGate = number;
  // (Already holding a gift? The new one REPLACES it: Daniel 2026-12-09.)
  // Which gifts depends on my place (Daniel 2026-12-09): out in front, mostly banana peels and gas
  // (nobody is ahead to throw at); in the MIDDLE, lots of pigeons and eagles to slow down first
  // place; at the BACK, lots of penguins to catch up. (It keeps the sleds together.)
  const racing = Object.values(server.players).filter((other) => !other.finished);
  const ahead = racing.filter((other) => other !== p && other.y > p.y).length;
  const behind = racing.length - 1 - ahead; // (how many sleds are behind me: 0 = last place)
  // (Daniel 2026-12-21: the last 4 places (but not the last 2) get more speed boosts: giftsRear.)
  p.item = racePickGift(ahead === 0 ? RACE.giftsInFront : behind < RACE.giftsBackPlaces ? RACE.giftsBack : behind < RACE.giftsRearPlaces ? RACE.giftsRear : RACE.giftsMiddle);
  p.itemLeft = p.item === "banana" ? RACE.bananaCount : 1; // (a banana gift = 1 peel since 2026-12-21; it was 2)
  p.useAt = server.time + 1 + Math.random() * 3; // (bots: when to use it)
}

// how = "drop" (a rimon only: leave it behind me) or anything else (the usual way).
function raceUseItem(p, how, heading) {
  const kind = p.item;
  if (!kind) return;
  p.item = null;
  const race = server.race;
  if (kind === "date") {
    // A date (tamar) is a long, gentle burst of speed. A player's phone speeds its own sled up; the referee does it for a bot.
    if (p.bot) p.dateUntil = server.time + RACE.dateTime;
  } else if (kind === "orange") {
    // An orange: a much bigger burst, over in a moment. (The same: the phone does it for a player, the referee for a bot.)
    if (p.bot) p.orangeUntil = server.time + RACE.orangeTime;
  } else if (kind === "gas") {
    // A thick cloud pours out behind the sled for a few seconds. (The phones of the sleds behind it do the rest.)
    p.gasUntil = server.time + RACE.gasTime;
    // (No pop-up for the sleds behind: they see the cloud. Daniel 2026-12-14: fewer pop-ups.)
  } else if (kind === "banana") {
    // Behind the sled. (Its owner can't slip on it for the first second.)
    race.things.push({ id: race.nextThing++, kind, x: p.x, y: p.y - 350, speed: 0, owner: p.id, ownerSafeUntil: server.time + 1, until: server.time + RACE.bananaLife });
    // (More than 1 peel in a gift: the first one dropped, the next is still in my hands.)
    if ((p.itemLeft || 1) > 1) { p.itemLeft -= 1; p.item = "banana"; p.useAt = server.time + 1 + Math.random() * 3; }
  } else if (kind === "walnut") {
    // A WALL-NUT: put on the path behind the sled (Daniel 2026-12-21). Never in a gate: there it
    // moves back up the path, so everybody can still get round it and pick an answer (raceClearOfGates).
    const y = raceClearOfGates(p.y - 650);
    const seg = findSegment(y), room = Math.max(0.1, seg.width - RACE.walnutSize - 0.05);
    let x = Math.max(-room, Math.min(room, p.x));
    if (offThePath(seg, x)) x = seg.islandAt + (x >= seg.islandAt ? 1 : -1) * (seg.island + 0.4); // (not on the island where the path splits)
    race.things.push({ id: race.nextThing++, kind, x, y, speed: 0, owner: p.id, at: server.time, ownerSafeUntil: server.time + 1.5, until: server.time + RACE.walnutLife });
  } else if (kind === "savta") {
    // SAVTA: Grandma climbs into the basket on the front of the sled and whacks everyone close (raceSavta).
    p.savtaUntil = server.time + RACE.savtaTime;
  } else if (kind === "mango") {
    race.things.push({ id: race.nextThing++, kind, x: p.x, y: p.y + RACE.sledLength + 100, speed: Math.max(p.speed, 2500) + RACE.mangoSpeed, owner: p.id, endY: p.y + RACE.mangoRange });
  } else if (kind === "pigeon") {
    // A pigeon: it flies off after the sled in first place (racePigeon).
    race.things.push({ id: race.nextThing++, kind, x: p.x, y: p.y + RACE.sledLength, speed: Math.max(p.speed, 2500) + RACE.pigeonSpeed, air: 300, owner: p.id, target: null, from: server.time, until: server.time + RACE.pigeonLife });
  } else if (kind === "penguin") {
    // A PENGUIN grabs MY OWN sled and slides it fast down the path, on the ground (the eagle's job until
    // 2026-12-21). (A player's phone moves its own sled when it sees carryCount go up; the referee moves a
    // bot: raceMoveBot.) When it lets go, it shoots off at the nearest sled: racePenguinRide.
    p.carryCount = (p.carryCount || 0) + 1;
    p.carryEnd = server.time + RACE.carryTime;
    p.safeUntil = Math.max(p.safeUntil, p.carryEnd); // (nothing can hit it up there)
    if (p.bot) {
      const next = TRACK.gates[p.gatesDone];
      p.carryStopY = Math.max(p.y, Math.min(next ? next.z - RACE.carryGateGap : TRACK.finishZ - 3000, p.y + RACE.maxSpeed * RACE.carrySpeed * RACE.carryTime));
      p.carrySpeed = (p.carryStopY - p.y) / RACE.carryTime; // (just fast enough to get there as the penguin lets go)
      p.ride = null;
      p.carryOn = true;
    }
    race.things.push({ id: race.nextThing++, kind, x: p.x, y: p.y, speed: p.speed, air: 0, owner: p.id, target: p.id, drag: true, until: p.carryEnd });
  } else if (kind === "eagle") {
    // An EAGLE: it flies after the sled in FIRST place (the one furthest down the path that hasn't
    // finished), however far ahead it is. (Daniel 2026-12-08.) If I am in first place, nobody.
    let target = null;
    for (const q of Object.values(server.players)) {
      if (q !== p && !q.finished && q.y > p.y && (!target || q.y > target.y)) target = q;
    }
    race.things.push({ id: race.nextThing++, kind, x: p.x, y: p.y + RACE.sledLength, speed: Math.max(p.speed, 2500) + RACE.eagleSpeed, air: 300, owner: p.id, target: target ? target.id : null, from: server.time, until: server.time + RACE.eagleLife });
  } else if (how === "drop") {
    // A rimon left lying behind the sled, waiting. (Its owner is safe from it for a moment.)
    race.things.push({ id: race.nextThing++, kind, x: p.x, y: p.y - 350, speed: 0, air: 0, owner: p.id, ownerSafeUntil: server.time + 1.5, until: server.time + RACE.rimonLife });
  } else {
    // A rimon thrown ahead: it flies STRAIGHT over the map the way the sled is going, in an arc, and
    // does not follow the path's bends (Daniel 2026-12-13). Then it lies there RACE.rimonFuse seconds
    // and blows up, unless a sled runs into it first (raceThrownRimon).
    // heading = which way the sled is really moving on the map (the phone sends it); a bot: its nose.
    const from = p.y + RACE.sledLength;
    const at = trackToWorld(from, p.x, {});
    const way = Number.isFinite(heading) ? heading : at.heading + (p.steer || 0) * RACE.maxTurn;
    const speed = Math.max(p.speed, 2500) + RACE.rimonSpeed;
    race.things.push({
      id: race.nextThing++, kind, x: p.x, y: from, speed, vx: 0, air: 0, owner: p.id, thrown: true,
      wx: at.x, wz: at.z, fx: Math.sin(way), fz: -Math.cos(way), flySpeed: speed, flown: 0,
      seg: Math.floor(from / RACE.segmentLength),
    });
  }
  if (race.things.length > 60) race.things.splice(Math.max(0, race.things.findIndex((t) => t.kind !== "walnut" && t.kind !== "llama")), 1); // (never too many lying around)
}

// A spot for a WALL-NUT or a LLAMA that is clear of the gates (Daniel 2026-12-21: "if someone tries to place
// the wall-nut in the question gate, it should be displaced backwards so people can still get around it to
// answer the question"): from RACE.walnutGateRoom before a gate to a little after it, it moves back up the
// path to RACE.walnutGateRoom before the gate.
function raceClearOfGates(y) {
  for (const gate of TRACK.gates) {
    if (y > gate.z - RACE.walnutGateRoom && y < gate.z + 1500) y = gate.z - RACE.walnutGateRoom;
  }
  return Math.max(TRACK.startZ, y);
}

// Which way a LLAMA looks right now, compared with straight back up the path (radians): it turns its head
// slowly from side to side, RACE.llamaSweep degrees each way. Phones work it out from the same clock.
function llamaAim(thing, time) {
  return RACE.llamaSweep * Math.PI / 180 * Math.sin((time - thing.at) / RACE.llamaSweepTime * Math.PI * 2);
}

// A LLAMA, every moment: it stands on the path facing back up it, and every RACE.llamaEvery seconds it spits
// a ball of saliva the way it is looking. Running into the llama itself = like being spat at.
// (It only spits while a sled is coming down toward it: RACE.llamaWake. A llama that was run into is gone: return false.)
// Returns false when it is gone.
const LLAMA_AT = { x: 0, z: 0, heading: 0 }, SPAT = [];
function raceLlama(thing, everyone) {
  if (server.time > thing.until) return false;
  if (server.time >= thing.nextSpit) {
    thing.nextSpit += RACE.llamaEvery;
    if (!everyone.some((q) => !q.finished && q.y < thing.y + 300 && thing.y - q.y < RACE.llamaWake)) return true; // (nobody coming: no spitting)
    trackToWorld(thing.y, thing.x, LLAMA_AT);
    const way = LLAMA_AT.heading + Math.PI + llamaAim(thing, server.time); // (straight back up the path, turned by its aim)
    const fx = Math.sin(way), fz = -Math.cos(way);
    SPAT.push({ // (added to the list after this round of updates: raceUpdateThings)
      id: server.race.nextThing++, kind: "spit", owner: thing.owner, x: thing.x, y: thing.y, speed: 0, vx: 0, air: 330,
      wx: LLAMA_AT.x + fx * 3.5, wz: LLAMA_AT.z + fz * 3.5, fx, fz, seg: findSegment(thing.y).index, out: 0, until: server.time + RACE.spitLongest,
    });
  }
  for (const q of everyone) {
    if ((q.id === thing.owner && server.time < thing.ownerSafeUntil) || q.finished || q.air > 300 || server.time < q.safeUntil) continue;
    if (Math.abs(q.x - thing.x) > RACE.llamaSize + 0.15) continue;
    const back = q.y - 150 - (q.bot ? 0 : Math.max(0, q.speed) * 0.12), front = q.y + RACE.sledLength;
    if (thing.y < back || thing.y > front) continue;
    raceHit(q, { kind: "spit", owner: thing.owner });
    return false; // (Daniel 2026-12-21: "if someone hits a llama it should be gone after that")
  }
  return true;
}

// A ball of SALIVA, every moment: it flies slowly and straight over the map (not along the path's bends),
// until it is RACE.spitPast past the edge of the path. It hits the first sled it meets: that sled spins out,
// with a question. (Like a thrown rimon, its spot on the path is worked out from its spot on the map.)
const SPIT_SPOT = {};
const BOT_GOAT = { x: 0, z: 0, facing: 1 }; // (raceMoveBot: where a goat will be when a bot gets to it)
function raceSpit(thing, everyone, dt) {
  const oldY = thing.y, oldX = thing.x;
  const step = RACE.spitSpeed * dt;
  thing.wx += thing.fx * step * 0.01; // (map units = track units × 0.01)
  thing.wz += thing.fz * step * 0.01;
  const spot = worldToTrack(thing.wx, thing.wz, SPIT_SPOT, thing.seg);
  thing.seg = spot.index; thing.y = spot.y; thing.x = spot.x;
  const jumped = Math.abs(thing.y - oldY) > 3000; // (now over another stretch of path)
  thing.speed = dt > 0 && !jumped ? (thing.y - oldY) / dt : 0;
  thing.vx = dt > 0 && !jumped ? (thing.x - oldX) / dt : 0;
  // (Past the edge of the path: it only flies on a few sled lengths more.)
  if (offThePath(findSegment(thing.y), thing.x) || Math.abs(thing.x) > findSegment(thing.y).width) thing.out += step;
  if (thing.out > RACE.spitPast || server.time > thing.until || jumped || thing.y < TRACK.startZ) return false;
  const low = Math.min(thing.y, oldY), high = Math.max(thing.y, oldY);
  for (const q of everyone) {
    if (q.id === thing.owner || q.finished || q.air > 450 || server.time < q.safeUntil) continue;
    if (server.time < (q.carryEnd || LONG_AGO) || server.time < (q.dragEnd || LONG_AGO)) continue;
    if (Math.abs(q.x - thing.x) > RACE.spitReach) continue;
    // (A player's spot can be a tenth of a second old, so we look a little way behind and ahead of the sled too.)
    const lag = q.bot ? 0 : Math.max(0, q.speed) * 0.12;
    const back = q.y - 150 - lag, front = q.y + RACE.sledLength + lag * 0.5;
    if (high < back || low > front) continue;
    raceHit(q, thing);
    return false;
  }
  return true;
}

// SAVTA, every moment: Grandma in the basket on the front of a sled whacks every sled close to it with her
// celery. Each one she hits spins out, with a question (and can't be hit again for RACE.itemSafeTime).
function raceSavta(everyone) {
  for (const p of everyone) {
    if (!(server.time < (p.savtaUntil || LONG_AGO)) || p.finished) continue;
    for (const q of everyone) {
      if (q === p || q.finished || q.air > 300 || server.time < q.safeUntil) continue;
      if (server.time < (q.carryEnd || LONG_AGO) || server.time < (q.dragEnd || LONG_AGO)) continue;
      if (Math.abs(q.y - p.y) > RACE.savtaReach || Math.abs(q.x - p.x) > RACE.savtaSide) continue;
      raceHit(q, { kind: "savta", owner: p.id });
    }
  }
}

function raceUpdateThings(dt) {
  const everyone = Object.values(server.players);
  const race = server.race;
  race.booms = race.booms.filter((boom) => server.time - boom.at < 1.5);
  raceAssignChasers(); // (who each eagle and pigeon goes after, right now)
  raceSavta(everyone);
  race.things = race.things.filter((thing) => {
    if (thing.kind === "eagle") return raceEagleChase(thing, dt);
    if (thing.kind === "pigeon") return racePigeon(thing, dt);
    if (thing.kind === "penguin") return racePenguinRide(thing, dt);
    if (thing.kind === "llama") return raceLlama(thing, everyone);
    if (thing.kind === "spit") return raceSpit(thing, everyone, dt);
    if (thing.kind === "walnut") return server.time < thing.until; // (it just lies there: each sled checks whether it ran into it)
    if (thing.thrown) return raceThrownRimon(thing, everyone, dt);
    const from = thing.y;
    if (thing.kind === "mango") {
      thing.y += thing.speed * dt;
      if (thing.kind === "mango") {
        // A mango steers itself toward the nearest sled ahead of it (so you don't have to aim exactly).
        let target = null;
        for (const q of everyone) {
          if (q.id === thing.owner || q.finished) continue;
          const gap = q.y + RACE.sledLength - thing.y;
          if (gap > 0 && gap < RACE.mangoSee && (!target || q.y < target.y)) target = q;
        }
        if (target) thing.x += Math.max(-RACE.mangoHome * dt, Math.min(RACE.mangoHome * dt, target.x - thing.x));
      }
      const seg = findSegment(thing.y);
      const room = Math.max(0.1, seg.width - 0.15);
      thing.x = Math.max(-room, Math.min(room, thing.x)); // it follows the path
    }
    if (thing.kind === "mango") {
      // It splats when it has flown far enough, on an island, or in the lake.
      if (thing.y > thing.endY || thing.y > TRACK.waterZ || offThePath(findSegment(thing.y), thing.x)) return false;
    } else if (server.time > thing.until) {
      if (thing.kind === "rimon") raceExplode(thing); // an old rimon goes off by itself…
      return false;                                   // …and an old banana peel melts away
    }
    const reach = thing.kind === "rimon" ? RACE.rimonTrigger : thing.kind === "mango" ? 0.4 : 0.3;
    for (const q of everyone) {
      if (q.id === thing.owner && (thing.kind === "mango" || server.time < thing.ownerSafeUntil)) continue;
      if (q.finished || q.air > 150 || server.time < q.safeUntil) continue; // (flying sleds go right over it)
      if (Math.abs(q.x - thing.x) > reach) continue;
      // (A player's spot can be a tenth of a second old, so we look a little way behind the sled too.)
      const back = q.y - 150 - (q.bot ? 0 : Math.max(0, q.speed) * 0.12), front = q.y + RACE.sledLength;
      if (thing.y < back || from > front) continue;
      if (thing.kind === "rimon") raceExplode(thing); else raceHit(q, thing);
      return false;
    }
    return true;
  });
  if (SPAT.length) { race.things.push(...SPAT); SPAT.length = 0; } // (saliva the llamas just spat)
}

// A THROWN rimon (Daniel 2026-12-13): it flies straight over the map in an arc (not along the path),
// lands RACE.rimonRange away, lies there RACE.rimonFuse seconds and blows up. A sled that runs into
// it while it is low enough to touch (flying low, or lying there) sets it off at once.
// Its (y, x) on the path are worked out from its spot on the map, so every phone draws it as usual;
// speed and vx = how fast those change, so phones can move it on between messages.
const RIMON_SPOT = {};
function raceThrownRimon(thing, everyone, dt) {
  const oldY = thing.y, oldX = thing.x;
  if (thing.landedAt === undefined) {
    const step = Math.min(thing.flySpeed * dt, RACE.rimonRange - thing.flown);
    thing.flown += step;
    thing.wx += thing.fx * step * 0.01; // (map units = track units × 0.01)
    thing.wz += thing.fz * step * 0.01;
    const spot = worldToTrack(thing.wx, thing.wz, RIMON_SPOT, thing.seg);
    thing.seg = spot.index; thing.y = spot.y; thing.x = spot.x;
    const t = thing.flown / RACE.rimonRange;
    thing.air = Math.sin(Math.min(1, t) * Math.PI) * RACE.rimonArc;
    const jumped = Math.abs(thing.y - oldY) > 3000; // (now over another stretch of path: don't move it smoothly)
    thing.speed = dt > 0 && !jumped ? (thing.y - oldY) / dt : 0;
    thing.vx = dt > 0 && !jumped ? (thing.x - oldX) / dt : 0;
    if (t >= 1) { thing.landedAt = server.time; thing.air = 0; thing.speed = 0; thing.vx = 0; }
  } else if (server.time - thing.landedAt >= RACE.rimonFuse) {
    raceExplode(thing);
    return false;
  }
  if (thing.air > RACE.rimonTouchHigh) return true; // (high up in its arc: sleds go right under it)
  // (Where it was over this moment, along the path. Just switched to another stretch of path: only where it is now.)
  const switched = Math.abs(thing.y - oldY) > 3000;
  const low = switched ? thing.y : Math.min(thing.y, oldY), high = switched ? thing.y : Math.max(thing.y, oldY);
  for (const q of everyone) {
    if (q.id === thing.owner || q.finished || q.air > 150 || server.time < q.safeUntil) continue;
    if (Math.abs(q.x - thing.x) > RACE.rimonTrigger) continue;
    // (A player's spot can be a tenth of a second old, so we look a little way behind the sled too.)
    const back = q.y - 150 - (q.bot ? 0 : Math.max(0, q.speed) * 0.12), front = q.y + RACE.sledLength;
    if (high < back || low > front) continue;
    raceExplode(thing);
    return false;
  }
  return true;
}

// Who each eagle and pigeon goes after (Daniel 2026-12-09; the penguin did the eagle's job until 2026-12-21). Worked out every moment, for all
// of them together, in the order they were sent: the first one sent picks first.
// Each goes for the sled in FIRST place RIGHT NOW, ahead of it (never its owner or a finished
// sled), unless that sled is already taken care of:
//   an EAGLE skips a sled that an eagle is already carrying off (or has only just let go of), a
//     penguin is sliding down the path, or an earlier eagle is already flying after. (A pigeon after it
//     doesn't count: the eagle still goes for it.)
//   a PIGEON skips all of those, and also a sled an earlier pigeon is already flying after.
// So the second one goes for second place, the third for third, and so on. Only if every sled
// ahead of it is taken does it go for the leader anyway.
function raceAssignChasers() {
  const busy = new Set(), byEagle = new Set(), byPigeon = new Set();
  for (const q of Object.values(server.players)) {
    if (server.time < Math.max(q.dragEnd || -Infinity, q.carryEnd || -Infinity) + RACE.itemSafeTime) busy.add(q.id);
  }
  for (const thing of server.race.things) {
    if (thing.kind === "eagle" && thing.drag) busy.add(thing.target);
  }
  for (const thing of server.race.things) {
    const eagle = thing.kind === "eagle";
    if ((!eagle && thing.kind !== "pigeon") || thing.drag) continue;
    let pick = null, fallback = null;
    for (const q of Object.values(server.players)) {
      if (q.id === thing.owner || q.finished || q.y <= thing.y - RACE.sledLength * 2) continue;
      if (!fallback || q.y > fallback.y) fallback = q;
      const taken = busy.has(q.id) || byEagle.has(q.id) || (!eagle && byPigeon.has(q.id));
      if (!taken && (!pick || q.y > pick.y)) pick = q;
    }
    pick = pick || fallback;
    thing.target = pick ? pick.id : null;
    if (pick) (eagle ? byEagle : byPigeon).add(pick.id);
  }
}

// A PIGEON, every moment: it flies down the path, high up and fast, after its sled
// (raceAssignChasers), and dives at it: that sled spins out. It flies, so trees and rocks don't
// matter. Returns false when it is gone.
function racePigeon(thing, dt) {
  const target = server.players[thing.target];
  if (!target || server.time > thing.until || thing.y > TRACK.waterZ) {
    // Nobody to chase: it flies on, up and away, then it's gone.
    if (!thing.lostAt) thing.lostAt = server.time;
    thing.y += thing.speed * dt;
    thing.air = (thing.air || 0) + 800 * dt;
    return server.time < thing.lostAt + 2 && thing.y < TRACK.waterZ;
  }
  thing.lostAt = 0;
  thing.speed = Math.max(target.speed || 0, 2500) + RACE.pigeonSpeed;
  const gap = target.y - thing.y;
  thing.y = Math.min(thing.y + thing.speed * dt, target.y);
  thing.x += Math.max(-RACE.pigeonHome * dt, Math.min(RACE.pigeonHome * dt, target.x - thing.x));
  // High up while it is far away, diving down onto the sled at the end.
  thing.air = (target.air || 0) + 150 + RACE.pigeonHigh * Math.max(0, Math.min(1, gap / 6000));
  // (A player's spot can be a tenth of a second old, so "close" reaches a little way behind the sled too.)
  const close = gap < 300 + Math.max(0, target.speed || 0) * 0.12 && Math.abs(target.x - thing.x) < 0.45;
  if (close && server.time >= target.safeUntil) { raceHit(target, thing); return false; }
  return true;
}

// A PENGUIN holds on to the sled it is sliding down the path (that sled's phone moves it; the referee
// moves a bot), and lets go after RACE.carryTime. Then it shoots off on its belly at the sled NEAREST
// to that spot, ahead or behind (never its owner), and knocks it: that sled spins out, with a
// question (Daniel 2026-12-21: "hit whichever sled is closest to that distance, causing a spin out").
function racePenguinRide(thing, dt) {
  if (thing.drag) {
    const q = server.players[thing.target];
    if (!q) return false;
    thing.x = q.x;
    thing.y = q.y;
    thing.speed = Math.max(0, q.speed || 0);
    thing.air = q.air || 0;
    if (server.time <= thing.until) return true;
    // It lets go: which sled is nearest along the path?
    let near = null;
    for (const other of Object.values(server.players)) {
      if (other.id === thing.owner || other.finished) continue;
      if (!near || Math.abs(other.y - thing.y) < Math.abs(near.y - thing.y)) near = other;
    }
    if (!near) return false;
    thing.drag = false;
    thing.target = near.id;
    thing.air = 0;
    thing.y += RACE.sledLength * (near.y >= thing.y ? 1 : -0.2);
    thing.from = server.time;
    thing.until = server.time + RACE.penguinHuntLife;
    return true;
  }
  const target = server.players[thing.target];
  if (!target || target.finished || server.time > thing.until) {
    // (Its sled finished or left, or it slid for too long: it slides on for a moment, then it's gone.)
    if (!thing.lostAt) thing.lostAt = server.time;
    thing.y += thing.speed * dt;
    return server.time < thing.lostAt + 1.5 && thing.y < TRACK.waterZ;
  }
  const gap = target.y - thing.y;
  if (gap >= 0) {
    // (Ahead: faster than that sled. Never past it: if it is flying, or safe for a moment, the penguin waits right behind it.)
    thing.speed = Math.max(target.speed || 0, 2500) + RACE.penguinHuntSpeed;
    thing.y = Math.min(thing.y + thing.speed * dt, target.y);
  } else {
    // (Behind: it slides back UP the path to meet it.)
    thing.speed = -RACE.penguinHuntSpeed;
    thing.y = Math.max(thing.y + thing.speed * dt, target.y);
  }
  thing.x += Math.max(-RACE.penguinHuntHome * dt, Math.min(RACE.penguinHuntHome * dt, target.x - thing.x));
  thing.x = Math.max(-RACE.maxSide, Math.min(RACE.maxSide, thing.x));
  // (A player's spot can be a tenth of a second old, so "close" reaches a little way round the sled too.)
  const close = Math.abs(target.y - thing.y) < 300 + Math.max(0, target.speed || 0) * 0.12 && Math.abs(target.x - thing.x) < RACE.penguinHuntReach;
  if (close && (target.air || 0) < 150 && server.time >= target.safeUntil) { raceHit(target, thing); return false; }
  return true;
}

// An EAGLE, every moment: it flies down the path after its sled, high up, steering toward it, and
// swoops down; when it catches it, it lifts it up and carries it sideways for RACE.eagleDrag seconds.
// Returns false when it is gone.
function raceEagleChase(thing, dt) {
  // (Which sled it goes after, thing.target: raceAssignChasers, every moment, for all of them together.)
  const target = server.players[thing.target];
  if (thing.drag) {
    // Carrying: it holds on above the sled it caught (the phones draw it there), then lets go and flies away.
    if (!target || server.time > thing.until) return false;
    thing.x = target.x;
    thing.y = target.y + RACE.sledLength * 0.55;
    thing.speed = Math.max(0, target.speed || 0);
    thing.air = (target.air || 0) + RACE.eagleRide;
    return true;
  }
  if (!target || target.finished) {
    // Nobody to chase (nobody was ahead, or that sled finished or left): it flies on down the path, up and away, for 3 seconds, then it's gone.
    thing.y += thing.speed * dt;
    thing.air = (thing.air || 0) + 600 * dt;
    return server.time < thing.from + 3 && thing.y < TRACK.waterZ;
  }
  if (server.time > thing.until) return false; // (sliding for too long: it gives up)
  thing.speed = Math.max(target.speed || 0, 2500) + RACE.eagleSpeed;
  // (Never past the sled: if it is flying over, or safe for a moment, the eagle waits right behind it.)
  const gap = target.y - thing.y;
  thing.y = Math.min(thing.y + thing.speed * dt, target.y);
  // High up while it is far away, swooping down onto the sled at the end. It flies straight toward
  // its sled, over bushes, trees and rocks.
  thing.air = (target.air || 0) + 120 + RACE.eagleHigh * Math.max(0, Math.min(1, gap / 7000));
  const aim = target.x;
  thing.x += Math.max(-RACE.eagleHome * dt, Math.min(RACE.eagleHome * dt, aim - thing.x));
  thing.x = Math.max(-RACE.maxSide, Math.min(RACE.maxSide, thing.x));
  // (A player's spot can be a tenth of a second old, so "close" reaches a little way behind the sled too.)
  const close = target.y - thing.y < 300 + Math.max(0, target.speed || 0) * 0.12 && Math.abs(target.x - thing.x) < RACE.eagleReach;
  if (close && (target.air || 0) < 150 && server.time >= target.safeUntil) raceDrag(target, thing);
  return true;
}

// Which way an eagle carries a sled (Daniel 2026-12-09): { dir: -1 = to the left of the path, 1 = to
// the right; turn: the angle from straight ahead, in radians: π/2 = straight out sideways, more =
// out AND back up the mountain }. It tries out-sideways, out-and-back and mostly-back, on both
// sides, and picks one whose whole drag stays away from every OTHER stretch of path (a zigzag
// below, a loop, the path further up), so it never throws a sled onto another trail. Of the ones
// that stay clear, it likes "out and back up the mountain" best.
const DRAG_SPOT = { x: 0, z: 0, heading: 0 }, DRAG_NEAR = {};
const DRAG_TURNS = [Math.PI / 2, Math.PI * 2 / 3, Math.PI * 5 / 6, Math.PI * 11 / 12, Math.PI]; // (90°, 120°, 150°, 165°, and straight back up the path: for tight zigzags, where every way out sideways meets another stretch)
function raceDragWay(q) {
  const nearer = q.x < 0 ? -1 : 1;
  const first = Object.values(server.players).every((other) => other === q || other.finished || other.y <= q.y);
  const reach = first ? RACE.eagleFirstPull * RACE.eagleFirstDrag : RACE.eaglePull * RACE.eagleDrag; // (road widths)
  const hint = findSegment(q.y).index, unit = RACE.roadWidth * 0.01; // (one road width, in map units)
  trackToWorld(q.y, q.x, DRAG_SPOT);
  const sx = DRAG_SPOT.x, sz = DRAG_SPOT.z, h = DRAG_SPOT.heading;
  let best = null;
  for (const dir of [-1, 1]) {
    for (const turn of DRAG_TURNS) {
      // (Forward along the path is (sin h, -cos h) on the map; its right-hand side is (cos h, sin h).)
      const vx = Math.sin(h) * Math.cos(turn) + Math.cos(h) * dir * Math.sin(turn);
      const vz = -Math.cos(h) * Math.cos(turn) + Math.sin(h) * dir * Math.sin(turn);
      let bad = 0;
      for (let d = 1; d <= reach + 3; d += 0.75) {
        worldToTrack(sx + vx * d * unit, sz + vz * d * unit, DRAG_NEAR, hint);
        // (Another stretch of path, not this one: one further DOWN the race (that would be a free shortcut),
        // or one much further back up than I have been dragged. Dragged back up my own path, the nearest
        // bit of path is about as far back as I went: that is fine.)
        const gain = DRAG_NEAR.y - q.y;
        const other = gain > 20 * RACE.segmentLength || -gain > d * RACE.roadWidth * 1.5 + 20 * RACE.segmentLength;
        const close = DRAG_NEAR.far < (findSegment(DRAG_NEAR.y).width + 2.5) * unit;
        if (other && close) bad += 1 + (reach + 3 - d) / (reach + 3);
      }
      const score = bad * 10 + Math.abs(turn - Math.PI * 2 / 3) / (Math.PI / 6) + (dir === nearer ? 0 : 0.3);
      if (!best || score < best.score) best = { dir, turn, score };
    }
  }
  return best;
}


// An eagle caught a sled: it lifts it up and carries it sideways off the path (toward the nearer edge), over
// rocks, rock walls and cliffs, and slows it down. (Daniel 2026-12-21: twice as far as the penguin used to drag it.)
// (A player's phone does that itself when it sees dragCount go up; the referee does it for bots.)
function raceDrag(q, thing) {
  const way = raceDragWay(q), dir = way.dir;
  q.dragTurn = way.turn; // (the phone drags its own sled this way: race-game.js)
  // (The sled in FIRST place gets it much worse: dragged longer, faster and further, and slowed more.)
  const first = Object.values(server.players).every((other) => other === q || other.finished || other.y <= q.y);
  q.dragTime = first ? RACE.eagleFirstDrag : RACE.eagleDrag;
  q.dragPull = first ? RACE.eagleFirstPull : RACE.eaglePull;
  q.dragKeep = first ? RACE.eagleFirstKeep : RACE.eagleKeep;
  thing.drag = true;
  thing.dir = dir;
  thing.until = server.time + q.dragTime;
  q.dragCount = (q.dragCount || 0) + 1;
  q.dragDir = dir;
  q.dragEnd = server.time + q.dragTime; // (other eagles leave this sled alone till then: raceEagleChase)
  q.safeUntil = server.time + q.dragTime + RACE.itemSafeTime;
  if (q.bot) {
    q.dragUntil = server.time + q.dragTime;
    q.freeUntil = q.dragUntil + 1.5; // (nothing stops it while it is dragged, or just after, so it never ends up stuck in a tree)
    q.speed = Math.min(q.speed, RACE.maxSpeed * q.dragKeep);
  } else toast(first ? "🦅 An eagle grabbed the leader! It's carrying you way off the path! Find your own way back!" : "🦅 An eagle grabbed you! It's carrying you off the path! Find your own way back!", "🦅 נֶשֶׁר תָּפַס אֶתְכֶם! תִּמְצְאוּ אֶת הַדֶּרֶךְ חֲזָרָה!", q.id);
  const owner = server.players[thing.owner];
  if (owner && !owner.bot && owner.id !== q.id) server.events.push({ kind: "hit", to: owner.id }); // (a 💥 pops up on their phone)
}

// A rimon blows up: EVERY sled close enough spins out, even one that was hit a moment ago
// (Daniel 2026-12-09). (Not the sled that THREW it; one that DROPPED it can be caught, once its
// first safe moment is over. Sleds flying high, carried by an eagle or slid by a penguin are out of reach.)
function raceExplode(thing) {
  server.race.booms.push({ id: thing.id, x: thing.x, y: thing.y, at: server.time });
  for (const q of Object.values(server.players)) {
    if (q.id === thing.owner && (thing.thrown || server.time < thing.ownerSafeUntil)) continue;
    if (q.finished || q.air > 300 || server.time < (q.carryEnd || LONG_AGO) || server.time < (q.dragEnd || LONG_AGO)) continue;
    if (Math.abs(q.x - thing.x) > RACE.rimonBlast) continue;
    if (Math.abs(q.y + RACE.sledLength / 2 - thing.y) > RACE.rimonBlastLong) continue;
    raceHit(q, thing);
  }
}

// A sled was hit: it spins round and loses most of its speed. (A player's phone does that
// itself when it sees spinCount go up; the referee does it for bots.)
function raceHit(q, thing) {
  q.spinCount += 1;
  q.spinKind = thing.kind;
  q.safeUntil = server.time + RACE.itemSafeTime;
  if (q.bot) {
    q.speed *= RACE.spinSpeed;
    q.spinFrom = server.time;
    q.spinUntil = server.time + spinLength(thing.kind);
  }
  const owner = server.players[thing.owner];
  // (No "a mango hit you" pop-up any more: the spin and the question say it. Daniel 2026-12-14: fewer pop-ups.)
  if (owner && !owner.bot && owner.id !== q.id) server.events.push({ kind: "hit", to: owner.id }); // (a 💥 pops up on their phone, instead of "You got …": Daniel 2026-12-14)
}

// ---------- Mountain goats ----------
// Goats wander about on the path (race-track.js: every phone works out where each one is from
// the clock). When a sled bumps one, it is knocked flying and stays away for RACE.goatAway
// seconds. The referee only remembers WHICH goats were bumped, and when, and tells everyone.
function raceGoatHit(id, dir) {
  const goat = TRACK.goats[id];
  const last = server.race.goats[id];
  if (!goat || (last && server.time - last.at < RACE.goatAway)) return; // no such goat, or it is already away
  server.race.goats[id] = { at: server.time, dir };
}

// How long ago a bot started spinning out (hit by something, or a crash). For spinAccel (race-rules.js).
function raceBotSinceSpin(p) {
  return server.time - Math.max(p.spinFrom || LONG_AGO, p.selfSpinAt || LONG_AGO);
}
// …and how long that spin lasts.
function raceBotSpinFor(p) {
  return (p.spinFrom || LONG_AGO) > (p.selfSpinAt || LONG_AGO) ? p.spinUntil - p.spinFrom : RACE.spinTime;
}

// SLIPSTREAM for a bot (a player's phone does its own: race-game.js): right behind another sled
// for RACE.draftAfter seconds = top speed × RACE.draftSpeed. Answers what to multiply top speed by.
function raceBotDraft(p, dt) {
  const behind = Object.values(server.players).some((q) => q !== p && !q.finished && (q.air || 0) < 150
    && q.y > p.y + RACE.sledLength * 0.5 && q.y - p.y < RACE.draftReach && Math.abs(q.x - p.x) < RACE.draftSide);
  p.draftFor = behind ? (p.draftFor || 0) + dt : 0;
  return p.draftFor >= RACE.draftAfter ? RACE.draftSpeed : 1;
}

// Is this sled spinning out, or nearly standing still (it just hit something)? Then other sleds go straight through it.
function raceSledDown(q) {
  return server.time < (q.spinUntil || LONG_AGO) || server.time - (q.selfSpinAt || LONG_AGO) < RACE.spinTime + 0.5
    || server.time < (q.safeUntil || LONG_AGO) - RACE.itemSafeTime + RACE.spinTime + 0.5 || (q.speed || 0) < RACE.maxSpeed * RACE.bumpSlow;
}

// ---------- Bots: computer sleds ----------
// Bots are players the referee drives itself (bot: true). They only exist during a race:
// they join when the host taps Start (until there are RACE.bots sleds) and leave when
// everyone goes back to the lobby. Phones draw them like any other sled.
// Each bot: glides down a lane, wanders to a new lane now and then, steers around trees
// and rocks it sees ahead, and at each gate gets it right (boost + gift) or wrong (bounced back to try again).
// Settings: RACE.bots, botNames, botSkill, botRight, botCatchUp, botEase, botPush, botShortcut (race-rules.js).

const LONG_AGO = -1e9; // "never happened" (a plain number, so it travels safely to the phones)

function raceRemoveBots() {
  for (const p of Object.values(server.players)) {
    if (p.bot) delete server.players[p.id];
  }
}

// What a race bot looks like: about 1 in 4 is a farmer on a tractor, 1 in 4 an archer on a
// horse (Daniel 2026-12-09), and the rest ride a sled in a wool hat or a kippah.
function raceBotLook() {
  const roll = Math.random();
  return botPet(roll < 0.15 ? "tembel+tractor" : roll < 0.3 ? "bandit+horse" : roll < 0.45 ? "kippa+tube" : roll < 0.6 ? "none+bobsled" : roll < 0.8 ? "kippa" : "none");
}

function raceAddBots() {
  const humans = Object.keys(server.players).length;
  for (let i = 0; humans + i < RACE.bots && i < RACE.botNames.length; i++) {
    const p = {
      id: "robot" + (i + 1),
      name: RACE.botNames[i],
      team: "blue",
      alive: true,
      spawnCount: 0,
      lastSeen: server.time,
      bot: true,
      look: raceBotLook(), // (some bots ride a tractor or a horse, like players with those looks)
      skill: RACE.botSkill[i % RACE.botSkill.length],
      right: RACE.botRight[i % RACE.botRight.length], // how often it gets a gate right
      lead: (RACE.botLead[i % RACE.botLead.length] || 0) * RACE.maxSpeed, // how far ahead of the best player it may get before it eases off (track units)
      lane: 0,            // where it wants to be, sideways (-1 = left edge of the path … 1 = right edge)
      laneUntil: 0,       // when it picks a new lane
      gatesDone: 0,       // how many gates it has passed
      boostUntil: LONG_AGO,
      backUntil: LONG_AGO, // bounced back by a gate (a wrong answer) until then
      gateTries: 0,       // how many times it got the gate ahead of it wrong
      spinUntil: LONG_AGO, // spinning round after a banana peel or a mango
      freeUntil: LONG_AGO, // stuck? Until then, nothing stops it
      forkSide: 0,        // which way round an island it is going (-1 left, 1 right, 0 = no island here)
      plan: null,         // a secret trail or zigzag gap it has decided to take (one of easyShortcuts()), until it gets there
      ride: null,         // the secret way it is riding right now (a line on the map, like easy mode's)
      cutsSeen: new Set(), // the secret ways it has already made up its mind about (take it or not: once each)
      carveTime: 0,       // how long it has been going round this bend (for the carve boost)
      useAt: 0,           // when it will use the gift it is holding
      crashAt: LONG_AGO,
      bumpAt: LONG_AGO,
      crashDir: 1,
    };
    raceNewPlayer(p);
    server.players[p.id] = p;
  }
}

// To keep the race close, a bot far ahead of the best player eases off a little, and one
// far behind pushes harder. Returns how much of its top speed it uses (like 0.9 or 1.06).
// (Each bot has its own idea of "far ahead": the best bots are allowed a longer lead (p.lead)
// before they ease off. Otherwise every bot that is faster than the player ends up waiting at
// the same spot just in front, all in a bunch.)
function raceBotCatchUp(p) {
  const humans = Object.values(server.players).filter((other) => !other.bot);
  if (!humans.length) return 1;
  const gap = p.y - Math.max(...humans.map((other) => other.y));
  const ahead = gap - (p.lead || 0);
  return ahead > RACE.botCatchUp * 3 ? RACE.botEase[1] : ahead > RACE.botCatchUp ? RACE.botEase[0] : gap < -RACE.botCatchUp ? RACE.botPush : 1;
}

// ---------- Bots and the secret ways (Daniel 2026-11-17) ----------
// The secret trails and the gaps in the zigzag rocks are off the path, so a bot can't just
// steer there. It rides them like a sled in easy mode does (race-game.js): along a line drawn
// on the map, then back onto the path further down. Coming up to one, a bot makes up its mind
// once: take it (RACE.botTrail / botGap of the time) or not. If yes, it moves over to that edge
// of the path, and off it goes. (Never past a gate it has not answered: then it stays on the path.)
function raceBotPlanShortcut(p, spinning) {
  const at = p.y / RACE.segmentLength;
  if (p.plan) {
    if (at > p.plan.at + 3) p.plan = null; // (missed it: bounced back by a gate, or knocked aside)
    else if (at >= p.plan.at - 1 && p.air === 0 && !spinning) {
      const cut = p.plan;
      p.plan = null;
      // (Only from that edge of the path: from anywhere else it would have to swerve right across.)
      if (p.x * cut.side > findSegment(p.y).width - 0.8) raceBotStartRide(p, cut);
    }
    return;
  }
  easyShortcuts().forEach((cut, i) => {
    if (p.plan || p.cutsSeen.has(i) || at < cut.at - RACE.easySecretAt || at > cut.at - 5) return;
    p.cutsSeen.add(i);
    if (Math.random() < (cut.kind === "trail" ? RACE.botTrail : RACE.botGap)) p.plan = cut;
  });
}

function raceBotStartRide(p, cut) {
  const gate = TRACK.gates[p.gatesDone];
  const way = easyShortcutLine(p, cut, gate ? gate.z : Infinity);
  if (!way) return;
  const at = [0];
  for (let i = 1; i < way.line.length; i++) at.push(at[i - 1] + Math.hypot(way.line[i][0] - way.line[i - 1][0], way.line[i][1] - way.line[i - 1][1]));
  const here = trackToWorld(p.y, p.x, {});
  p.ride = { line: way.line, at, s: 0, i: 0, length: at[at.length - 1], endY: way.endY, endX: way.endX, speed: cut.speed, heading: here.heading + p.steer * RACE.maxTurn };
}

const BOT_HERE = {}, BOT_AHEAD = {}, BOT_SPOT = {}; // (spare spots, so nothing new is made every frame)
function raceBotRide(p, dt, spinning) {
  const ride = p.ride, U = 0.01, around = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const sinceOrange = server.time - (p.orangeUntil || LONG_AGO), orange = sinceOrange < 0;
  const vehicle = rideEffects(p.look);
  const top = RACE.maxSpeed * vehicle.top * p.skill * raceBotCatchUp(p) * ride.speed
    * (server.time < p.boostUntil ? RACE.boostSpeed : 1) * (server.time < (p.dateUntil || LONG_AGO) ? RACE.dateSpeed : 1) * (server.time < (p.savtaUntil || LONG_AGO) ? RACE.savtaSpeed : 1)
    * (orange ? RACE.orangeSpeed : 1) * (spinning ? RACE.spinSpeed : 1);
  if (p.speed > top) p.speed = Math.max(top, p.speed - (spinning ? RACE.offTrackSlowdown : sinceOrange >= 0 && sinceOrange < 2 ? RACE.orangeFade : RACE.coast) * dt);
  else p.speed = Math.min(top, p.speed + RACE.accel * vehicle.start * (orange ? RACE.orangeKick : 1) * spinAccel(raceBotSinceSpin(p), raceBotSpinFor(p)) * dt);
  ride.s += Math.max(0, p.speed) * U * dt;
  if (ride.s >= ride.length) {
    // Back on the path.
    p.ride = null;
    p.y = ride.endY;
    p.x = ride.endX;
    p.steer = 0;
    p.lane = Math.max(-0.7, Math.min(0.7, ride.endX / Math.max(0.1, findSegment(p.y).width - 0.3)));
    p.laneUntil = server.time + 2;
    return;
  }
  // Where on the line it is, and which way the line goes a little further on (its nose points there).
  const spotAt = (s, out) => {
    let i = ride.i;
    while (i < ride.at.length - 2 && ride.at[i + 1] < s) i++;
    const f = Math.max(0, Math.min(1, (s - ride.at[i]) / Math.max(0.001, ride.at[i + 1] - ride.at[i])));
    out.x = ride.line[i][0] + (ride.line[i + 1][0] - ride.line[i][0]) * f;
    out.z = ride.line[i][1] + (ride.line[i + 1][1] - ride.line[i][1]) * f;
    return i;
  };
  ride.i = spotAt(ride.s, BOT_HERE);
  spotAt(Math.min(ride.length, ride.s + 7), BOT_AHEAD);
  if (Math.hypot(BOT_AHEAD.x - BOT_HERE.x, BOT_AHEAD.z - BOT_HERE.z) > 0.5) {
    ride.heading += around(Math.atan2(BOT_AHEAD.x - BOT_HERE.x, -(BOT_AHEAD.z - BOT_HERE.z)) - ride.heading) * Math.min(1, 9 * dt);
  }
  // The other phones only know a sled by where it is along the path and how far to the side,
  // so turn its spot on the map into those (the same as a phone does for its own sled off the path).
  worldToTrack(BOT_HERE.x, BOT_HERE.z, BOT_SPOT, findSegment(p.y).index);
  p.y = BOT_SPOT.y;
  p.x = BOT_SPOT.x;
  p.steer = Math.max(-8, Math.min(8, around(ride.heading - BOT_SPOT.heading) / RACE.maxTurn));
}

function raceMoveBot(p, dt) {
  p.lastSeen = server.time; // (so the referee never thinks a bot's phone fell asleep)
  if (server.time < server.race.startAt) return;
  const segment = findSegment(p.y);
  const fraction = Math.max(0, p.speed) / RACE.maxSpeed;
  const oldY = p.y, oldX = p.x;

  // In the lake at the end: the water stops it.
  if (p.y >= TRACK.waterZ && p.air === 0) {
    p.speed = Math.max(0, p.speed - RACE.waterDrag * dt);
    p.y += p.speed * dt;
    return;
  }
  // Slid by a PENGUIN: on the ground, straight down the path, fast, back to the middle of the path.
  // (It lets go before the next gate: carryStopY. Ramps and the cliff still throw the sled into the air.)
  if (p.carryOn) {
    p.steer = 0;
    p.speed = Math.max(RACE.maxSpeed, p.carrySpeed);
    p.y = Math.min(p.carryStopY, p.y + p.carrySpeed * dt);
    p.x += (0 - p.x) * Math.min(1, 2 * dt);
    p.vy = p.vy || 0;
    p.air = p.air || 0;
    sledFlight(p, oldY, oldX, dt);
    if (server.time >= p.carryEnd) { p.carryOn = false; p.speed = RACE.maxSpeed; } // (let go, at top speed: still in the air, it flies on)
    return;
  }
  // Carried by an EAGLE: lifted up and carried sideways off the path, with no steering. (Before the
  // flying below: the eagle holds it up.)
  if (server.time < p.dragUntil) {
    p.ride = null;
    p.steer = 0;
    // (Out to the side and back up the mountain, the way raceDragWay picked: the eagle's pull is
    // all the sled moves, it doesn't slide on down the path as well.)
    const pull = p.dragPull || RACE.eaglePull, turn = p.dragTurn || Math.PI / 2;
    p.x += p.dragDir * pull * Math.sin(turn) * dt;
    p.y += pull * RACE.roadWidth * Math.cos(turn) * dt;
    p.speed = Math.min(p.speed, RACE.maxSpeed * (p.dragKeep || RACE.eagleKeep));
    const t = 1 - (p.dragUntil - server.time) / (p.dragTime || RACE.eagleDrag); // 0 → 1
    p.air = RACE.eagleLift * Math.sin(Math.max(0, Math.min(1, t)) * Math.PI);
    p.vy = 0;
    raceCheckFinish(p);
    return;
  }
  // Flying off a ramp: it just keeps going until it comes down.
  if (p.air > 0) {
    p.y += p.speed * dt;
    sledFlight(p, oldY, oldX, dt);
    raceCheckFinish(p);
    return;
  }
  const spinning = server.time < p.spinUntil;

  // A wrong answer: the gate is bouncing it back up the path. Then it starts again from a standstill.
  if (server.time < p.backUntil) {
    p.y -= (p.backSpeed || RACE.gateBounce / RACE.gateBounceTime) * dt; // (a gate, or a wall-nut: backSpeed)
    p.speed = 0;
    return;
  }

  // Riding a secret trail, or dropping through a gap in a zigzag: it follows the line by itself.
  if (p.ride) {
    raceBotRide(p, dt, spinning);
    return;
  }
  raceBotPlanShortcut(p, spinning);

  // Pick a new lane every few seconds.
  if (server.time > p.laneUntil) {
    p.laneUntil = server.time + 3 + Math.random() * 4;
    p.lane = (Math.random() * 2 - 1) * 0.7;
  }
  const room = Math.max(0.1, segment.width - 0.3); // stay on the path
  let target = Math.max(-room, Math.min(room, p.lane * room));
  if (p.plan) target = p.plan.side * room; // (heading for a secret way: over to that edge of the path)
  // Where the path splits around an island: pick a way round (once), and stay on that side.
  const islandSoon = Math.max(segment.island, findSegment(p.y + 12 * RACE.segmentLength).island, findSegment(p.y + 25 * RACE.segmentLength).island);
  const islandAhead = Math.max(islandSoon, findSegment(p.y + 55 * RACE.segmentLength).island);
  const islandAt = segment.island > 0 ? segment.islandAt : findSegment(p.y + 25 * RACE.segmentLength).islandAt; // (where the island's middle is)
  const onIsland = Math.abs(p.x - islandAt) < segment.island;
  // (Bots never find the secret shortcuts: they always stay on the main path there.)
  const forkAhead = segment.fork || findSegment(p.y + 55 * RACE.segmentLength).fork;
  if (islandAhead === 0) p.forkSide = 0;
  else {
    if (forkAhead && forkAhead.secretSide) p.forkSide = -forkAhead.secretSide;
    // (The fast, rocky shortcut down the mountain face: the better the bot, the more often it dares.)
    else if (!p.forkSide && forkAhead && forkAhead.fastSide) p.forkSide = Math.random() < RACE.botShortcut * Math.max(0.2, Math.min(1, (p.skill - 0.86) / 0.14)) ? forkAhead.fastSide : -forkAhead.fastSide;
    if (!p.forkSide) p.forkSide = Math.abs(p.x - islandAt) > 0.3 ? Math.sign(p.x - islandAt) : Math.random() < 0.5 ? -1 : 1; // (the side it is on already)
    // Each way round is 1.25 wide, so its middle is about 0.6 out from the island's edge.
    // (Coming up to the island the path is still narrow: then it just keeps to that side.)
    target = Math.max(-room, Math.min(room, islandAt + p.forkSide * (islandSoon + 0.6 + p.lane * 0.15)));
  }

  // Look ahead for trees and rocks standing in the way, and aim past them.
  // (Better bots look further ahead, so they crash less.)
  // (In the shortcut down the mountain face it weaves between the rocks instead: race-track.js, shortcutLine.)
  const weave = p.forkSide && segment.fork && p.forkSide === segment.fork.fastSide && (p.x - segment.islandAt) * p.forkSide > segment.island ? shortcutLine(segment) : null;
  if (weave !== null) target = weave;
  const lookAhead = weave !== null ? 0 : Math.round(12 + 34 * Math.max(0, Math.min(1, (p.skill - 0.8) / 0.18)));
  for (let i = segment.index; i <= Math.min(TRACK.segments.length - 1, segment.index + lookAhead); i++) {
    for (const sprite of TRACK.segments[i].sprites) {
      const size = SPRITE_SIZES[sprite.type];
      if (!size.solid) continue;
      const reach = (SLED_WIDTH / 2 + size.hit / 2) / RACE.roadWidth + 0.15;
      // Is it in the way? Either it stands where the bot is heading, or (when it is close)
      // it stands between the bot and where it is heading, so cutting across would hit it.
      const mySide = p.x >= sprite.offset ? 1 : -1; // which side of it the bot is on now
      const across = !onIsland && (target - sprite.offset) * mySide < 0 && i - segment.index < 25 && Math.abs(p.x - sprite.offset) < 2;
      if (Math.abs(target - sprite.offset) >= reach && !across) continue;
      // Go past it on the side the bot is already on. (A tight squeeze there is still better
      // than cutting across in front of it. Only if there is really no room: the other side.)
      let spot = sprite.offset + mySide * reach;
      if (Math.abs(spot) > room) spot = sprite.offset + mySide * (reach - 0.12);
      if (Math.abs(spot) > segment.width - 0.08 || Math.abs(spot - segment.islandAt) < segment.island + 0.3) spot = sprite.offset - mySide * reach;
      target = spot;
    }
  }

  // MOUNTAIN GOATS ahead (Daniel 2026-12-21: bumping one is a spin-out now, so bots try to miss them too): it
  // works out where the goat will have walked to when it gets there, and steers round that spot. Like the
  // saliva, it doesn't always notice a goat in time: the better the bot, the more often it does.
  for (const goat of TRACK.goats) {
    const gap = goat.z - p.y;
    if (gap < -600 || gap > 4000) continue;
    const last = server.race.goats[goat.id];
    if (last && server.time - last.at < RACE.goatAway) continue; // (knocked away: not there)
    if (!p.goatSeen) p.goatSeen = new Map();
    if (!p.goatSeen.has(goat.id)) {
      p.goatSeen.set(goat.id, Math.random() < 0.6 + 0.35 * Math.max(0, Math.min(1, (p.skill - 0.73) / 0.27)));
      if (p.goatSeen.size > 20) p.goatSeen.delete(p.goatSeen.keys().next().value);
    }
    if (!p.goatSeen.get(goat.id)) continue;
    const meet = Math.max(0, gap) / Math.max(800, p.speed);
    const there = goatSpot(goat, server.time + meet, BOT_GOAT).x;
    const reach = (SLED_WIDTH / 2 + RACE.goatWide / 2) / RACE.roadWidth + 0.15;
    if (Math.abs(target - there) >= reach) continue;
    const side = p.x >= there ? 1 : -1;
    let spot = there + side * reach;
    if (Math.abs(spot) > room) spot = there - side * reach;
    target = Math.max(-room, Math.min(room, spot));
  }

  // Riding right behind a sled that holds a WALL-NUT? It may drop it any moment, too close to get round: a bot keeps
  // out of its line (Daniel 2026-12-21: "bots should also be good at dodging wall-nuts"). The better the bot, the
  // more it thinks of it.
  if (p.skill > 0.78) {
    for (const q of Object.values(server.players)) {
      if (q === p || q.item !== "walnut" || q.finished || q.y <= p.y || q.y - p.y > 3500 || Math.abs(q.x - target) > 0.6) continue;
      const side = target >= q.x ? 1 : -1;
      let spot = q.x + side * 0.65;
      if (Math.abs(spot) > room) spot = q.x - side * 0.65;
      target = Math.max(-room, Math.min(room, spot));
    }
  }

  // Wall-nuts and llamas on the path ahead: go round them, like round a tree. And SALIVA flying at it from a
  // llama: it works out where the ball will be when they meet, and gets out of the way (Daniel 2026-12-21:
  // "bots should be decent at dodging the saliva"). It doesn't always notice one in time: the better the
  // bot, the more often it does.
  // (Daniel 2026-12-21, later: "bots should also be good at dodging wall-nuts". So they see them from further away, give
  // them a wider berth, and when one is close they swing out of the way quickly: RACE.botDodgeSteer. They come after the
  // goats above, so going round a goat never steers a bot into a wall-nut.)
  let dodging = false;
  for (const thing of server.race.things) {
    const gap = thing.y - p.y;
    if (thing.kind === "walnut" || thing.kind === "llama") {
      if (gap < -RACE.sledLength || gap > Math.max(lookAhead * RACE.segmentLength + 1500, 7000)) continue;
      const reach = (thing.kind === "walnut" ? RACE.walnutSize : RACE.llamaSize) + 0.15 + 0.25;
      if (Math.abs(target - thing.x) >= reach && Math.abs(p.x - thing.x) >= reach) continue;
      if (gap < 3500) dodging = true;
      const mySide = p.x >= thing.x ? 1 : -1;
      let spot = thing.x + mySide * reach;
      if (Math.abs(spot) > room) spot = thing.x - mySide * reach;
      target = Math.max(-room, Math.min(room, spot));
    } else if (thing.kind === "spit" && gap > -200 && gap < 4200) {
      if (!p.spitSeen) p.spitSeen = new Map();
      if (!p.spitSeen.has(thing.id)) {
        p.spitSeen.set(thing.id, Math.random() < 0.55 + 0.4 * Math.max(0, Math.min(1, (p.skill - 0.73) / 0.27)));
        if (p.spitSeen.size > 30) p.spitSeen.delete(p.spitSeen.keys().next().value);
      }
      if (!p.spitSeen.get(thing.id)) continue;
      const meet = Math.max(0, gap) / Math.max(800, Math.max(0, p.speed) - (thing.speed || 0)); // (seconds until they meet)
      const there = thing.x + (thing.vx || 0) * meet;
      const reach = RACE.spitReach + 0.22;
      if (Math.abs(target - there) >= reach) continue;
      dodging = true;
      const side = p.x >= there ? 1 : -1;
      let spot = there + side * reach;
      if (Math.abs(spot) > room) spot = there - side * reach;
      target = Math.max(-room, Math.min(room, spot));
    }
  }

  // Steer toward the target (the sled swings round, like a player's).
  // (Dodging something close: it swings round three times as fast, and slides sideways RACE.botDodgeSteer times as fast.)
  const steer = spinning ? 0 : Math.max(-1, Math.min(1, (target - p.x) * (dodging ? 8 : 4)));
  p.steer += (steer - p.steer) * Math.min(1, dt * RACE.turnSpeed * (dodging ? 3 : 1));
  p.x += p.steer * RACE.steerSpeed * (dodging ? RACE.botDodgeSteer : 1) * Math.max(fraction, RACE.slowSteer) * dt;

  // Gates: right = a boost and a gift. Wrong = bounced back up the path, to try again
  // (like a player: the second time it knows one wrong answer, so it does better).
  const gate = TRACK.gates[p.gatesDone];
  if (gate && p.y >= gate.z) {
    if (Math.random() < p.right + p.gateTries * 0.25) {
      p.gatesDone += 1;
      p.gateTries = 0;
      p.boostUntil = server.time + RACE.boostTime;
      raceGiveGift(p, gate.number);
    } else {
      p.gateTries += 1;
      p.backUntil = server.time + RACE.gateBounceTime;
      p.backSpeed = RACE.gateBounce / RACE.gateBounceTime;
      p.boostUntil = LONG_AGO;
      p.speed = 0;
      return;
    }
  }

  // Speed. To keep the race close, a bot far ahead of the best player eases off a
  // little, and one far behind pushes harder.
  const catchUp = raceBotCatchUp(p);
  const boosting = server.time < p.boostUntil;
  // (A very sharp bend: it has to skid round, like a player, so it is slower there. The
  // shortcut down the mountain face and the tilted bends are faster, like for a player.)
  const skidding = Math.abs(segment.curve) > RACE.skidCurve;
  // (In somebody's gas cloud a bot can't see either, so it slows down.)
  const gassed = Object.values(server.players).some((other) => other !== p && other.gasUntil > server.time && other.y > p.y && other.y - p.y < RACE.gasReach);
  const onShortcut = segment.fork && segment.fork.fastSide && segment.island > 0.3 && (p.x - segment.islandAt) * segment.fork.fastSide > segment.island;
  const offPath = offThePath(segment, p.x);
  const sinceOrange = server.time - (p.orangeUntil || LONG_AGO), orange = sinceOrange < 0;
  const vehicle = rideEffects(p.look); // (what it rides: rules.js MOUNTS)
  const top = RACE.maxSpeed * vehicle.top * p.skill * catchUp
    * (offPath ? 1 - (1 - RACE.offTrackSpeed) * vehicle.snow : 1)
    * (boosting ? RACE.boostSpeed : 1) * (server.time < (p.dateUntil || LONG_AGO) ? RACE.dateSpeed : 1) * (server.time < (p.savtaUntil || LONG_AGO) ? RACE.savtaSpeed : 1) * (orange ? RACE.orangeSpeed : 1) * (spinning ? RACE.spinSpeed : 1)
    * (skidding ? RACE.skidSpeed : 1) * (onShortcut ? segment.fork.fastSpeed : 1) * (gassed ? RACE.gasBotSpeed : 1)
    * slopeSpeed((segment.p2.world.y - segment.p1.world.y) / RACE.segmentLength)
    * raceBotDraft(p, dt); // (faster where the path is steep, like a player) (And in another sled's slipstream.)
  // (Momentum, like a player: speed it has from a steep bit or a boost is lost gently. Deep snow and spinning out brake hard.)
  if (p.speed > top) p.speed = Math.max(top, p.speed - (offPath || spinning ? RACE.offTrackSlowdown : sinceOrange >= 0 && sinceOrange < 2 ? RACE.orangeFade : skidding ? RACE.skidBrake : RACE.coast) * dt);
  else p.speed = Math.min(top, p.speed + RACE.accel * vehicle.start * (orange ? RACE.orangeKick : boosting ? 3 : 1) * spinAccel(raceBotSinceSpin(p), raceBotSpinFor(p)) * dt);

  // Running into things, exactly like a player's sled: a bush or a snowman only slows it down;
  // a tree or a rock takes most of its speed and knocks it aside.
  // (A bot that hits trees twice in a few seconds is stuck, like among the trees on an island.
  // To get it going again, nothing stops it for the next two seconds.)
  if (p.speed > 0 && server.time > p.freeUntil) {
    const noseIndex = findSegment(p.y + RACE.sledLength).index;
    for (let i = segment.index; i <= noseIndex && server.time !== p.crashAt; i++) {
      for (const sprite of TRACK.segments[i].sprites) {
        const size = SPRITE_SIZES[sprite.type];
        if (!size.solid || Math.abs(p.x - sprite.offset) >= (SLED_WIDTH / 2 * vehicle.hit + size.hit / 2) / RACE.roadWidth) continue;
        if (size.soft) {
          if (sprite !== p.softHit && server.time - (p.softAt || LONG_AGO) > 0.35) { p.softHit = sprite; p.softAt = server.time; p.speed *= keptSpeed(RACE.softHitSpeed, vehicle.bump); }
          continue;
        }
        if (server.time - p.crashAt <= 0.5) continue;
        p.crashDir = Math.abs(sprite.offset) > segment.width ? -Math.sign(sprite.offset) : p.x >= sprite.offset ? 1 : -1;
        p.speed *= keptSpeed(size.rock ? RACE.rockHitSpeed : RACE.hardHitSpeed, vehicle.bump); // (a rock nearly stops it; a strong vehicle pushes through)
        p.y = Math.max(p.y - 250, Math.min(p.y, i * RACE.segmentLength - RACE.sledLength)); // (its nose stops AT the tree)
        if (server.time - p.crashAt < 4) p.freeUntil = server.time + 2.5;
        p.crashAt = server.time;
        break;
      }
    }
  }
  if (server.time - p.crashAt < RACE.crashShoveTime) p.x += p.crashDir * RACE.crashShove * dt;

  // Bumping into a mountain goat: the goat is knocked flying, the bot spins out.
  for (const goat of TRACK.goats) {
    if (Math.abs(goat.z - p.y) > 3000) continue;
    const last = server.race.goats[goat.id];
    if ((last && server.time - last.at < RACE.goatAway) || !sledHitsGoat(p, goat, server.time)) continue;
    raceGoatHit(goat.id, p.x >= GOAT_SPOT.x ? -1 : 1);
    // (Daniel 2026-12-21: bumping a goat = a spin-out, like for a player. Just hit by something else: only slowed.)
    if (server.time >= p.safeUntil) raceHit(p, { kind: "goat" }); else p.speed *= RACE.goatHitSpeed;
  }

  // A WALL-NUT: running into it bounces the bot back up the path, like a gate after a wrong answer.
  for (const thing of server.race.things) {
    if (thing.kind !== "walnut" || (thing.owner === p.id && server.time < thing.ownerSafeUntil)) continue;
    if (Math.abs(p.x - thing.x) > RACE.walnutSize + 0.15 || thing.y < p.y - 150 || thing.y > p.y + RACE.sledLength) continue;
    p.backUntil = server.time + RACE.walnutBounceTime;
    p.backSpeed = RACE.walnutBounce / RACE.walnutBounceTime;
    p.speed = 0;
    p.ride = null;
    p.plan = null;
    return;
  }

  // Other sleds, the same rules as for a player: only running into the BACK of a sled is a
  // bump. Not while this bot is boosting or spinning, and not into a sled that is spinning out
  // or has just hit something.
  const through = !RACE.sledBumps || boosting || orange || spinning || server.time < (p.dateUntil || LONG_AGO); // (RACE.sledBumps false = sleds never bump)
  for (const other of Object.values(server.players)) {
    if (other === p || through || raceSledDown(other)) continue;
    const touch = sledsTouch(p, other);
    if (!touch) continue;
    if (touch.behind) {
      p.x += touch.side * RACE.bumpShove * dt;
      p.speed = Math.min(p.speed, Math.max(0, other.speed) * 0.92);
    } else if (server.time - p.bumpAt > 0.5) { p.bumpAt = server.time; p.speed += RACE.bumpBoost; }
  }

  p.y += p.speed * dt;
  sledFlight(p, oldY, oldX, dt); // (riding off the top of a ramp: it takes off)

  // A gift from a gate: use it a few seconds later.
  // (A mango waits until there is a sled ahead in the same lane, but not for ever. A rimon is
  // thrown if a sled is about where it would land, and dropped if somebody is close behind.)
  if (p.item && server.time > p.useAt && !spinning) {
    const others = Object.values(server.players).filter((other) => other !== p && !other.finished);
    if (p.item === "rimon") {
      // (About how far ahead of me a sled must be NOW to be where it comes down: it lands RACE.rimonRange
      // from here, and meanwhile that sled moves on about as fast as I do. Fixed 2026-12-08: this used to work out the wrong part.)
      const lands = RACE.rimonRange * RACE.rimonSpeed / (RACE.maxSpeed + RACE.rimonSpeed);
      const ahead = others.some((other) => Math.abs(other.y - p.y - lands) < RACE.rimonBlastLong * 1.5 && Math.abs(other.x - p.x) < RACE.rimonBlast);
      const behind = others.some((other) => other.y < p.y && other.y > p.y - 5000);
      if (ahead) raceUseItem(p);
      else if (behind || server.time > p.useAt + 5) raceUseItem(p, "drop");
    } else {
      const target = p.item === "mango" && others.some((other) =>
        other.y > p.y + RACE.sledLength && other.y < p.y + RACE.mangoRange * 0.7 && Math.abs(other.x - p.x) < 0.4);
      // (Gas: when somebody is close behind, to blind them.)
      const chased = p.item === "gas" && others.some((other) => other.y < p.y && p.y - other.y < RACE.gasReach);
      // (An eagle or a pigeon: as soon as there is anybody ahead to chase.)
      const chase = (p.item === "eagle" || p.item === "pigeon") && others.some((other) => other.y > p.y);
      // (A penguin: when the next gate is far enough away for a good long slide.)
      const next = TRACK.gates[p.gatesDone];
      const carry = p.item === "penguin" && p.air === 0 && (!next || next.z - p.y > RACE.carryGateGap + RACE.maxSpeed * RACE.carrySpeed * RACE.carryTime * 0.7);
      // (A wall-nut: when somebody is coming down behind. Savta: when there is a sled close enough to whack.)
      const follower = p.item === "walnut" && others.some((other) => other.y < p.y && p.y - other.y < 6000);
      const whack = p.item === "savta" && others.some((other) => Math.abs(other.y - p.y) < RACE.savtaReach * 2.5 && Math.abs(other.x - p.x) < 1.2);
      const waited = server.time > p.useAt + (p.item === "savta" ? 10 : 5);
      if (chase || carry || follower || whack || p.item === "banana" || p.item === "date" || p.item === "orange" || target || chased || waited) raceUseItem(p);
    }
  }
  raceCheckFinish(p);
}

function raceSnapshot(snap) {
  const race = server.race;
  snap.race = {
    startAt: race.startAt, finishers: race.finishers,
    // (An eagle that has caught a sled, or a penguin sliding its owner, also says whose: drag = that sled's id, dir = which way it pulls.)
    things: race.things.map((thing) => ({ id: thing.id, kind: thing.kind, x: snapNumber(thing.x), y: snapNumber(thing.y), speed: snapNumber(thing.speed), vx: thing.vx ? Math.round(thing.vx * 100) / 100 : undefined, air: Math.round(thing.air || 0), at: snapNumber(thing.at), owner: thing.kind === "walnut" || thing.kind === "llama" ? thing.owner : undefined, drag: thing.drag ? thing.target : undefined, dir: thing.dir })),
    booms: race.booms.map((boom) => ({ id: boom.id, x: boom.x, y: boom.y })), // rimonim that blew up in the last moment
    goats: Object.keys(race.goats).filter((id) => server.time - race.goats[id].at < RACE.goatAway).map((id) => ({ id: Number(id), at: race.goats[id].at, dir: race.goats[id].dir })), // goats that are away right now
  };
}

SERVER_GAMES.race = {
  teams: false, // no blue/red teams: everyone races for themselves
  // What only the referee needs (bots' plans, timers no phone reads): left out of the snapshots
  // (server.js snapPlayer). A bot's planned shortcut, `ride`, alone was 12 KB! (v 2026-12-22a)
  // (Before hiding one more, check that no phone file reads it: race-game.js, race-3d.js, race-draw.js, race-track.js…)
  hidden: new Set(["lastMoveAt", "oddMoves", "lastGiftGate", "safeUntil", "orangeUntil", "dateUntil", "dragUntil", "carryEnd", "carryOn", "dragEnd",
    "skill", "right", "lead", "lane", "laneUntil", "gatesDone", "boostUntil", "backUntil", "gateTries", "spinUntil", "freeUntil", "forkSide", "plan", "ride",
    "cutsSeen", "carveTime", "useAt", "crashAt", "bumpAt", "crashDir", "draftFor", "goatSeen", "spinFrom", "selfSpinAt", "lateLook"]),
  newRound: raceNewRound,
  newPlayer: raceNewPlayer,
  playerLeaving: () => {},
  startGame: raceStartGame,
  handle: raceHandle,
  update: raceUpdate,
  snapshot: raceSnapshot,
};

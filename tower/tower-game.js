// tower-game.js — GAMLA TOWER: a ball bounces down a spinning tower (Daniel 2026-12-21).
//
// How it plays (settings in tower-rules.js: TOWER):
//   • The tower is a stone pole with round FLOORS stacked down it, TOWER.floorGap apart.
//     Each floor is cut into TOWER.slices pie slices: "solid" (the ball bounces), "gap" (a hole:
//     the ball drops through), or "danger" (red: costs a heart; turned off since v 2026-12-21k:
//     TOWER.dangerMost 0).
//   • The ball only moves up and down. It always sits right in front of the pole, facing you.
//     YOU spin the tower (drag left / right, or the arrow keys), so a hole comes under the ball.
//   • Drop through TOWER.fireballAfter floors in a row without bouncing = FIREBALL: the next floor
//     you hit breaks, even a red slice.
//   • Every TOWER.questionGap floors (2: normal, question, normal…) there is a QUESTION floor; each shows up
//     as soon as the last one is answered. Points only for questions: the STREAK (TOWER "POINTS"). It has
//     3 holes, each with an answer floating over it (and the same 3 answers, in the same colors, in
//     the panel at the top). Drop through the right one. A wrong hole costs a heart (TOWER.wrongHeart),
//     turns red and closes, and the ball bounces: try another. No hearts left = game over.
//     Only the FIRST try counts for your level and your words
//     (like the race's gates).
//   • TOWER.questionsPerGame (10) answered = FINISHED: the end screen shows the time it took, today's
//     best and the all-time best (your own, saved with your progress: progress.tower, so it follows
//     your account). The clock is tower.time (it only runs while the game does).
//
// It is a SOLO game: no rooms, no referee, no other phones. site.js lists it with solo: true, and the
// ▶ button calls SOLO_GAMES.tower.start() (game.js) instead of opening the "public or private?" screen.
//
// Drawing: three.js (three.min.js, the same copy the race uses), on its own canvas #tower3d.
// The tower is a THREE.Group: turning the group turns everything on it. The ball and the camera
// don't turn: they only move down.

const towerEl = document.getElementById("tower");
const towerCanvas = document.getElementById("tower3d");

const tower = {
  on: false,          // is the game running?
  over: false,        // did it end (game-over panel showing)?
  built: false,       // three.js things made (once)?
  time: 0,            // seconds since the start
  angle: 0,           // how far the tower is turned (radians)
  ballY: 0,           // the ball's height (its middle)
  ballV: 0,           // its up/down speed (+ = up)
  squash: 0,          // a short squish when it bounces (1 → 0)
  camY: 0,            // the height the camera follows
  next: 0,            // the number of the floor right under the ball
  floors: new Map(),  // floor number → floor (only the ones that exist right now)
  poles: new Map(),   // floor number → the piece of pole above that floor
  combo: 0,           // floors dropped through since the last bounce
  score: 0,
  best: 0,
  hearts: 0,
  safeUntil: 0,       // red can't hurt before this time
  question: null,     // the question floor that is waiting for an answer (or null)
  lastQuestionAt: 0,  // when the last question was answered (time)
  rightCount: 0,      // questions right on the first try (for the end screen)
  askedCount: 0,      // questions asked
  doneCount: 0,       // questions answered (right, on any try): TOWER.questionsPerGame of them = finished
  lastQuestionFloor: 0, // the floor number of the last question floor (the next one is TOWER.questionGap below it)
  streak: 0,          // right answers in a row, on the first try (carries on into the next game: progress.tower.streak)
  dragX: null,       // where the finger was last frame (null = no finger down)
  lastFrame: 0,
  frame: null,        // the requestAnimationFrame number
};

try { tower.best = Number(localStorage.getItem("golan-tower-best")) || 0; } catch {}

// ---------- three.js things (made once, the first time you play) ----------

const T3 = {}; // renderer, scene, camera, group (the turning tower), ball, shadow, shared shapes and paints

function towerBuild() {
  if (tower.built) return;
  tower.built = true;
  const C = TOWER.colors;
  T3.renderer = new THREE.WebGLRenderer({ canvas: towerCanvas, antialias: true });
  T3.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  T3.scene = new THREE.Scene();
  T3.scene.background = towerSkyTexture();
  T3.scene.fog = new THREE.Fog(C.skyLow, 20, 45);
  T3.camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  // Light: soft light from the sky + a "sun" from the front-left, so the floors have a lit top and a darker edge.
  T3.scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a60, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 0.65);
  sun.position.set(-4, 10, 8);
  T3.scene.add(sun);

  T3.group = new THREE.Group(); // THE TOWER (turns)
  T3.scene.add(T3.group);

  // One pie slice, shared by every floor: a wedge from the middle out to floorRadius,
  // 1 slice wide, floorThick thick, with its top at height 0. (The pole hides the pointy middle.)
  const step = (Math.PI * 2) / TOWER.slices;
  T3.step = step;
  T3.slice = towerWedge(step, TOWER.floorThick, 0.06);
  T3.pane = towerWedge(step, 0.07, 0);       // the thin colored "glass" in an answer hole
  T3.splatShape = new THREE.CircleGeometry(0.28, 14);
  T3.splatShape.rotateX(-Math.PI / 2);

  // The pole: one piece per floor (from that floor up to the one above), with a stone-block picture,
  // so you can SEE it turn. Plus one tall piece above the first floor.
  T3.poleShape = new THREE.CylinderGeometry(TOWER.poleRadius, TOWER.poleRadius, TOWER.floorGap, 28, 1, true);
  T3.poleShape.translate(0, TOWER.floorGap / 2, 0);
  T3.poleMat = new THREE.MeshLambertMaterial({ map: towerStoneTexture(), color: C.pole });

  // The ball (it doesn't turn with the tower) and its shadow on the floor below.
  T3.ballMat = new THREE.MeshPhongMaterial({ color: C.ball, shininess: 70, emissive: 0x000000 });
  T3.ball = new THREE.Mesh(new THREE.SphereGeometry(TOWER.ballRadius, 24, 16), T3.ballMat);
  T3.ballZ = (TOWER.poleRadius + TOWER.floorRadius) / 2; // right in the middle of a floor's width
  T3.scene.add(T3.ball);
  T3.shadow = new THREE.Mesh(new THREE.CircleGeometry(TOWER.ballRadius * 0.95, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
  T3.shadow.rotation.x = -Math.PI / 2;
  T3.scene.add(T3.shadow);

  window.addEventListener("resize", towerResize);
}

// A wedge-shaped slice: drawn flat as a pie piece, pushed up into 3D ("extruded"), then laid flat.
function towerWedge(angle, thick, bevel) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(TOWER.floorRadius, 0);
  shape.absarc(0, 0, TOWER.floorRadius, 0, angle, false);
  shape.lineTo(0, 0);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: thick - bevel * 2, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 6,
  });
  // Laid flat: the picture's "up" becomes "away from you", and the thickness goes up. Then its top is moved to 0.
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, -thick + bevel, 0);
  return geometry;
}

// The sky: blue at the top, a warm haze at the bottom (a small picture, stretched over the background).
function towerSkyTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const fade = ctx.createLinearGradient(0, 0, 0, 256);
  fade.addColorStop(0, "#" + TOWER.colors.sky.toString(16).padStart(6, "0"));
  fade.addColorStop(1, "#" + TOWER.colors.skyLow.toString(16).padStart(6, "0"));
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 4, 256);
  return new THREE.CanvasTexture(canvas);
}

// Stone blocks for the pole (light limestone with dark basalt lines, like old Golan walls).
function towerStoneTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#eadfc8";
  ctx.fillRect(0, 0, 256, 128);
  const rows = 4;
  const rowTall = 128 / rows;
  for (let row = 0; row < rows; row++) {
    const shift = row % 2 ? 32 : 0;
    for (let x = -64; x < 256; x += 64) {
      const shade = 200 + ((row * 7 + x) % 5) * 9;
      ctx.fillStyle = `rgb(${shade}, ${shade - 12}, ${shade - 34})`;
      ctx.fillRect(x + shift + 3, row * rowTall + 3, 58, rowTall - 6);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.repeat.set(3, 1);
  return texture;
}

function towerResize() {
  if (!tower.built) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  T3.renderer.setSize(w, h, false);
  T3.camera.aspect = w / h;
  // How far back the camera stands: far enough that the whole floor (and a bit more) fits across
  // the screen. An upright phone is narrow, so it stands further back there.
  const halfWide = TOWER.floorRadius + 1.4;
  const tan = Math.tan((T3.camera.fov * Math.PI) / 360);
  T3.camDistance = Math.max(12, halfWide / (tan * T3.camera.aspect));
  T3.scene.fog.near = T3.camDistance + 2;
  T3.scene.fog.far = T3.camDistance + 26;
  T3.camera.updateProjectionMatrix();
}

// ---------- Floors ----------

// The color of normal floors: a new one every 10 floors, so you can see how deep you are.
function towerFloorColor(index) {
  const list = TOWER.colors.floors;
  return list[Math.floor(index / 10) % list.length];
}

// Which slice of a floor is right under the ball, for the tower's turn right now.
// (The ball is in front of the pole, toward the camera. Worked out from how the group is turned:
// a slice's own angle a points to (cos a, -sin a) on the ground, and turning the group adds to a.)
function towerSliceUnderBall() {
  const a = Math.atan2(-Math.cos(tower.angle), -Math.sin(tower.angle));
  const turn = Math.PI * 2;
  const along = ((a % turn) + turn) % turn;
  return Math.floor(along / T3.step) % TOWER.slices;
}

// A random whole number from 0 to n - 1.
function towerRandom(n) {
  return Math.floor(Math.random() * n);
}

// What each slice of a NORMAL floor is: one hole of 2 or 3 slices, and some red ones further down.
function towerNormalSlices(index) {
  const n = TOWER.slices;
  const slices = new Array(n).fill("solid");
  const holeWide = 2 + towerRandom(2);
  // The first floor: the hole is never right under the ball at the start (slice 9 with no turn).
  let start = index === 0 ? 1 + towerRandom(4) : towerRandom(n);
  for (let k = 0; k < holeWide; k++) slices[(start + k) % n] = "gap";
  if (index >= TOWER.safeFloors) {
    let reds = Math.min(TOWER.dangerMost, TOWER.dangerStart + Math.floor(index / TOWER.dangerEvery) + towerRandom(2));
    // Red slices: never right beside the hole (so a hole can always be reached without
    // just sliding onto red), and never every slice.
    const allowed = [];
    for (let i = 0; i < n; i++) {
      const nearHole = slices[i] === "gap" || slices[(i + 1) % n] === "gap" || slices[(i + n - 1) % n] === "gap";
      if (!nearHole) allowed.push(i);
    }
    while (reds > 0 && allowed.length > 0) {
      const pick = allowed.splice(towerRandom(allowed.length), 1)[0];
      slices[pick] = "danger";
      reds -= 1;
    }
  }
  return slices;
}

// Make floor number `index` ("normal" or "question") and put it on the tower.
function towerMakeFloor(index, kind = "normal") {
  const C = TOWER.colors;
  const n = TOWER.slices;
  const floor = {
    index,
    kind,
    y: -index * TOWER.floorGap,
    slices: null,
    holeOf: new Array(n).fill(-1), // question floors: which answer hole (0, 1, 2) each slice belongs to
    holes: [],
    pieces: [],                    // the slice meshes (they fly apart when the floor breaks)
    splats: 0,
    group: new THREE.Group(),
    breakAt: null,                 // when it started breaking (null = still whole)
    growAt: null,                  // when it popped in (question floors grow in)
  };
  floor.group.position.y = floor.y;
  // Its own paints, so it can fade away by itself when it breaks.
  floor.solidMat = new THREE.MeshLambertMaterial({ color: kind === "question" ? 0xf2ead8 : towerFloorColor(index) });
  floor.dangerMat = new THREE.MeshLambertMaterial({ color: C.danger, emissive: 0x5a0d08 });

  if (kind === "question") {
    floor.slices = new Array(n).fill("solid");
    // 3 holes, evenly round the tower, starting at a random slice.
    const start = towerRandom(n);
    const apart = Math.floor(n / 3);
    for (let k = 0; k < 3; k++) {
      const hole = { slices: [], state: "open", pane: null, label: null, paneMat: null };
      for (let s = 0; s < TOWER.holeSlices; s++) {
        const i = (start + k * apart + s) % n;
        floor.slices[i] = "hole";
        floor.holeOf[i] = k;
        hole.slices.push(i);
      }
      floor.holes.push(hole);
    }
  } else {
    floor.slices = towerNormalSlices(index);
  }

  for (let i = 0; i < n; i++) {
    const kindHere = floor.slices[i];
    if (kindHere === "gap") continue;
    if (kindHere === "hole") {
      // A thin see-through "glass" in the hole's color: the ball falls straight through it.
      const hole = floor.holes[floor.holeOf[i]];
      if (!hole.paneMat) {
        hole.paneMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(C.holes[floor.holeOf[i]]), transparent: true, opacity: 0.35, depthWrite: false });
      }
      const pane = new THREE.Mesh(T3.pane, hole.paneMat);
      pane.rotation.y = i * T3.step;
      pane.position.y = -TOWER.floorThick * 0.4;
      floor.group.add(pane);
      floor.pieces.push(pane);
      continue;
    }
    const piece = new THREE.Mesh(T3.slice, kindHere === "danger" ? floor.dangerMat : floor.solidMat);
    piece.rotation.y = i * T3.step;
    if (kindHere === "danger") piece.position.y = 0.03; // (a hair higher, so its edge shows)
    floor.group.add(piece);
    floor.pieces.push(piece);
  }

  T3.group.add(floor.group);
  floor.group.updateMatrixWorld();
  towerSetFloor(floor);
  // The piece of pole from this floor up to the one above (the first floor also gets one far up).
  if (!tower.poles.has(index)) {
    const pole = new THREE.Mesh(T3.poleShape, T3.poleMat);
    pole.position.y = floor.y;
    if (index === 0) pole.scale.y = 8;
    T3.group.add(pole);
    tower.poles.set(index, pole);
  }
  return floor;
}

function towerSetFloor(floor) {
  const old = tower.floors.get(floor.index);
  if (old && old !== floor) towerRemoveFloor(old);
  tower.floors.set(floor.index, floor);
}

// Take a floor off the tower for good (and free its memory).
function towerRemoveFloor(floor) {
  T3.group.remove(floor.group);
  floor.solidMat.dispose();
  floor.dangerMat.dispose();
  for (const splat of floor.splatMats || []) splat.dispose();
  for (const hole of floor.holes) {
    if (hole.paneMat) hole.paneMat.dispose();
    if (hole.label) { hole.label.material.map.dispose(); hole.label.material.dispose(); }
  }
  if (tower.floors.get(floor.index) === floor) tower.floors.delete(floor.index);
}

// Build floors below the ball, and throw away the ones far above it.
function towerKeepFloors() {
  for (let i = tower.next; i <= tower.next + TOWER.floorsAhead; i++) {
    if (!tower.floors.has(i)) towerMakeFloor(i);
  }
  for (const [index, floor] of tower.floors) {
    if (index < tower.next - 3 && floor.breakAt == null) towerRemoveFloor(floor);
  }
  for (const [index, pole] of tower.poles) {
    if (index < tower.next - 4) { T3.group.remove(pole); tower.poles.delete(index); }
  }
}

// The ball got through: the floor breaks into its slices, which fly outward and fade.
function towerBreakFloor(floor, hard) {
  if (floor.breakAt != null) return;
  floor.breakAt = tower.time;
  floor.hard = hard;
  floor.solidMat.transparent = true;
  floor.dangerMat.transparent = true;
  for (const piece of floor.pieces) {
    const a = piece.rotation.y + T3.step / 2;
    const push = hard ? 9 : 5;
    piece.userData.v = new THREE.Vector3(Math.cos(a) * push, hard ? 4 : 1.5, -Math.sin(a) * push);
    piece.userData.spin = (Math.random() - 0.5) * (hard ? 10 : 4);
  }
  for (const hole of floor.holes) if (hole.label) hole.label.visible = false;
}

function towerUpdateBreaking(dt) {
  for (const floor of [...tower.floors.values()]) {
    // Question floors pop in (grow from small).
    if (floor.growAt != null) {
      const t = Math.min(1, (tower.time - floor.growAt) / 0.35);
      const s = 0.3 + 0.7 * (1 - Math.pow(1 - t, 3));
      floor.group.scale.set(s, 1, s);
      if (t >= 1) floor.growAt = null;
    }
    if (floor.breakAt == null) continue;
    const t = tower.time - floor.breakAt;
    for (const piece of floor.pieces) {
      const v = piece.userData.v;
      if (!v) continue;
      v.y -= 18 * dt;
      piece.position.addScaledVector(v, dt);
      piece.rotation.z += piece.userData.spin * dt;
    }
    const fade = Math.max(0, 1 - t / 0.6);
    floor.solidMat.opacity = fade;
    floor.dangerMat.opacity = fade;
    for (const hole of floor.holes) if (hole.paneMat) hole.paneMat.opacity = Math.min(hole.paneMat.opacity, 0.7 * fade);
    for (const splat of floor.splatMats || []) splat.opacity = 0.85 * fade;
    if (t > 0.65) towerRemoveFloor(floor);
  }
}

// A splash of the ball's color where it bounced (a few per floor).
function towerSplat(floor) {
  if (floor.splats >= 6 || floor.breakAt != null) return;
  floor.splats += 1;
  const a = Math.atan2(-Math.cos(tower.angle), -Math.sin(tower.angle));
  const r = T3.ballZ + (Math.random() - 0.5) * 0.3;
  const splat = new THREE.Mesh(T3.splatShape, new THREE.MeshBasicMaterial({ color: TOWER.colors.ball, transparent: true, opacity: 0.85, depthWrite: false }));
  splat.position.set(Math.cos(a) * r, 0.04, -Math.sin(a) * r);
  splat.scale.setScalar(0.7 + Math.random() * 0.5);
  floor.group.add(splat);
  floor.pieces.push(splat); // (it flies away with the floor)
  floor.splatMats = floor.splatMats || [];
  floor.splatMats.push(splat.material);
}

// ---------- Questions ----------

// The question as it is shown. (The German and English courses need their hint there too, like the race's gates.)
function towerPrompt(entry) {
  return COURSE.native === "he" && entry.hint ? `${entry.english} (${entry.hint})` : entry.english;
}

// Three answers: the right one and 2 wrong ones (the quiz's tricky wrong answers first). Same as the race's gates.
function towerChoices(entry) {
  let others = [];
  try {
    others = buildChoices(entry).filter((answer) => answer !== entry.hebrew);
  } catch (error) {
    reportProblem(error);
  }
  if (others.length < 2) {
    const spare = shuffle(WORDS.map((w) => w.hebrew).filter((answer) => !tooAlike(answer, entry.hebrew) && !others.some((o) => tooAlike(o, answer))));
    others = [...others, ...spare].slice(0, 2);
  }
  return shuffle([entry.hebrew, others[0], others[1]].filter(Boolean));
}

// How many words in an answer ("אֲנִי רוֹצֶה לֶאֱכֹל" = 3).
function towerWordCount(answer) {
  return String(answer).trim().split(/\s+/).filter(Boolean).length;
}

// Is this question short enough for the tower (Daniel 2026-12-21: long answers don't fit)?
// The MIDDLE ("median") word count of its answers (the right one + its tricky wrong ones) must be
// at most TOWER.maxWords. Worked out on the spot for each question, so no list needs keeping up to date.
// Soft: pickNextWord still asks a longer one if the level has nothing short enough.
function towerShortEnough(entry) {
  const counts = [entry.hebrew, ...(entry.wrong || [])].map(towerWordCount).sort((a, b) => a - b);
  const middle = counts.length % 2 ? counts[(counts.length - 1) / 2] : (counts[counts.length / 2 - 1] + counts[counts.length / 2]) / 2;
  return middle <= TOWER.maxWords;
}

// Time for a question: turn the floor TOWER.questionGap below the last question floor into a question floor
// (the very first one: floor questionGap - 1). So it goes normal, question, normal, question… (v 2026-12-22b)
function towerAskQuestion() {
  const index = Math.max(tower.next, tower.lastQuestionFloor + TOWER.questionGap);
  tower.lastQuestionFloor = index;
  const entry = pickNextWord(null, towerShortEnough);
  const choices = towerChoices(entry);
  if (choices.length < 3) return; // (a deck that's too small: no question this time)
  const floor = towerMakeFloor(index, "question");
  floor.growAt = tower.time;
  floor.group.scale.set(0.3, 1, 0.3);
  tower.question = { floor, entry, choices, tries: 0 };
  tower.askedCount += 1;
  floor.holes.forEach((hole, k) => {
    hole.answer = choices[k];
    towerLabel(floor, hole, k);
  });
  towerShowQuestion();
  playSound("item", 0.7);
  try { speakSteps([{ card: null, lines: [englishLine(entry)] }]); } catch (error) { reportProblem(error); }
}

// The answer floating over a hole: a little colored sign (a picture drawn on a hidden canvas).
// A sprite always faces the camera, so the words are never mirrored, whichever way the tower turns.
function towerLabel(floor, hole, k) {
  const wrong = hole.state === "blocked";
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const size = 60;
  const font = `700 ${size}px Rubik, Arial, sans-serif`;
  ctx.font = font;
  const textWide = Math.ceil(ctx.measureText(hole.answer).width);
  canvas.width = Math.min(1400, textWide + 56);
  canvas.height = 96;
  ctx.font = font; // (changing the size of a canvas forgets its font)
  ctx.fillStyle = wrong ? "#7b7b7b" : TOWER.colors.holes[k];
  ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(3, 3, canvas.width - 6, canvas.height - 6, 22);
  else ctx.rect(3, 3, canvas.width - 6, canvas.height - 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "white";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = ANSWER_RTL ? "rtl" : "ltr";
  const squeeze = Math.min(1, (canvas.width - 40) / textWide);
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2 + 3);
  ctx.scale(squeeze, 1);
  ctx.fillText(hole.answer, 0, 0);
  ctx.restore();
  if (wrong) { // a big red ✗ across it
    ctx.strokeStyle = "#e0433a";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(20, 16); ctx.lineTo(canvas.width - 20, canvas.height - 16);
    ctx.moveTo(20, canvas.height - 16); ctx.lineTo(canvas.width - 20, 16);
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  if (hole.label) {
    hole.label.material.map.dispose();
    hole.label.material.map = texture;
    hole.label.material.needsUpdate = true;
  } else {
    hole.label = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
    // Over the middle of the hole, a little above the floor.
    const middle = (hole.slices[0] + TOWER.holeSlices / 2) * T3.step;
    const r = T3.ballZ + 0.35;
    hole.label.position.set(Math.cos(middle) * r, 1.05, -Math.sin(middle) * r);
    floor.group.add(hole.label);
  }
  let tall = 0.7;
  let wide = tall * (canvas.width / canvas.height);
  if (wide > 3.6) { tall *= 3.6 / wide; wide = 3.6; } // (long sentences: a smaller sign)
  hole.label.scale.set(wide, tall, 1);
}

// The question panel at the top: the question, and the 3 answers in their holes' colors.
function towerShowQuestion() {
  const q = tower.question;
  const panel = document.getElementById("tower-question");
  if (!q) { panel.hidden = true; return; }
  panel.hidden = false;
  const ask = q.entry.ask || ["Drop through the right answer!", "הַפִּילוּ אֶת הַכַּדּוּר דֶּרֶךְ הַתְּשׁוּבָה הַנְּכוֹנָה!"];
  setBilingual(document.getElementById("tower-ask"), ask[0], ask[1]);
  const prompt = document.getElementById("tower-prompt");
  prompt.textContent = towerPrompt(q.entry);
  prompt.lang = PROMPT_LANG;
  prompt.dir = PROMPT_RTL ? "rtl" : "ltr";
  const list = document.getElementById("tower-answers");
  list.textContent = "";
  q.floor.holes.forEach((hole, k) => {
    const chip = document.createElement("span");
    chip.className = "tower-answer" + (hole.state === "blocked" ? " wrong" : "");
    chip.style.background = TOWER.colors.holes[k];
    chip.lang = ANSWER_LANG;
    chip.dir = ANSWER_RTL ? "rtl" : "ltr";
    chip.textContent = hole.answer; // (textContent: teachers' decks are typed by people)
    list.appendChild(chip);
  });
}

// The ball reached the question floor, over hole k (or -1 = over the solid part).
// Returns true if the ball goes through.
function towerAnswer(k) {
  const q = tower.question;
  const hole = q.floor.holes[k];
  if (hole.state === "blocked") return false;
  const right = hole.answer === q.entry.hebrew;
  // Only the FIRST try counts for my level and my word list (after that I already know a wrong one).
  if (q.tries === 0) {
    try { autoLevelAnswer(right, q.entry); } catch (error) { reportProblem(error); }
    try { recordAnswer(q.entry, right); } catch (error) { reportProblem(error); }
  }
  if (right) {
    const missedIt = q.tries > 0;
    hole.paneMat.color.set(TOWER.colors.right);
    hole.paneMat.opacity = 0.7;
    // Points: right the first time = the streak (1, 2, 3…); after a wrong try = 1 (and the streak starts again).
    const records = towerRecords();
    if (!missedIt) {
      tower.rightCount += 1;
      tower.streak += 1;
      const newRecord = tower.streak > (records.bestStreak || 0) && tower.streak > 1;
      records.bestStreak = Math.max(records.bestStreak || 0, tower.streak);
      towerAddPoints(tower.streak, `✅ +${tower.streak}` + (tower.streak > 1 ? `  🔥${tower.streak}` : "") + (newRecord ? "  🏆" : ""));
    } else towerAddPoints(1, "✅ +1");
    records.streak = tower.streak; // (saved: the streak carries on into the next game)
    records.streakAt = Date.now();
    saveProgress();
    playSound("correct");
    playSound("score", 0.6);
    // Read the right answer out loud (got it wrong first? the word card shows it while it's read again).
    try { speakSteps([missedIt ? { card: q.entry, lines: [hebrewLine(q.entry), englishLine(q.entry), hebrewLine(q.entry)] } : { card: null, lines: [hebrewLine(q.entry)] }]); } catch (error) { reportProblem(error); }
    tower.question = null;
    tower.lastQuestionAt = tower.time;
    tower.doneCount += 1;
    towerShowQuestion();
    towerShowHud();
    if (tower.doneCount >= TOWER.questionsPerGame) towerFinish(); // (the last one: done!)
    return true;
  }
  // Wrong: that hole closes (red glass, a ✗ on its sign) and the ball bounces. Try another.
  // (And the streak of right answers is over.)
  q.tries += 1;
  tower.streak = 0;
  towerRecords().streak = 0;
  towerRecords().streakAt = Date.now();
  saveProgress();
  hole.state = "blocked";
  hole.paneMat.color.set(TOWER.colors.wrong);
  hole.paneMat.opacity = 0.85;
  hole.paneMat.depthWrite = true;
  towerLabel(q.floor, hole, k);
  towerShowQuestion();
  towerFlash("wrong");
  playSound("wrong");
  playSound("boing", 0.7);
  if (TOWER.wrongHeart) towerLoseHeart(true);
  try { speakSteps([{ card: null, lines: [englishLine(q.entry)] }]); } catch (error) { reportProblem(error); }
  return false;
}

// ---------- Points, hearts and little messages ----------

function towerAddPoints(points, text) {
  tower.score += points;
  towerPop(text || "+" + points);
  towerShowHud();
}

// A short "+3" that floats up in the middle of the screen.
function towerPop(text) {
  const pop = document.getElementById("tower-pop");
  pop.textContent = text;
  pop.classList.remove("show");
  void pop.offsetWidth; // (restarts the little animation)
  pop.classList.add("show");
}

// A colored glow round the edge of the screen ("hurt" = red slice, "wrong" = wrong answer).
function towerFlash(kind) {
  const flash = document.getElementById("tower-flash");
  flash.className = "tower-flash";
  void flash.offsetWidth;
  flash.className = "tower-flash " + kind;
}

// A time like 72.4 seconds as "1:12.4".
function towerClock(seconds) {
  const tenths = Math.max(0, Math.round(seconds * 10));
  const minutes = Math.floor(tenths / 600), rest = (tenths % 600) / 10;
  return `${minutes}:${rest < 10 ? "0" : ""}${rest.toFixed(1)}`;
}

// The top bar: hearts, the clock, how many questions are done, and my best time.
// (The clock is written every frame: towerUpdate.)
function towerShowHud() {
  towerShowClock();
  const best = towerRecords().list[0];
  document.getElementById("tower-best").textContent = `❓ ${Math.min(tower.doneCount, TOWER.questionsPerGame)}/${TOWER.questionsPerGame}` + (tower.streak > 0 ? ` 🔥${tower.streak}` : "") + (best ? "\n🏆 " + towerClock(best.t) : "");
  document.getElementById("tower-hearts").textContent = "❤️".repeat(Math.max(0, tower.hearts)) + "🤍".repeat(Math.max(0, TOWER.hearts - tower.hearts));
}

const towerScoreEl = document.getElementById("tower-score");
function towerShowClock() {
  const text = "⏱ " + towerClock(tower.time);
  if (towerScoreEl.textContent !== text) towerScoreEl.textContent = text;
}

// always = true: costs a heart even in the safe moment after another hit (every wrong answer counts).
function towerLoseHeart(always) {
  if (!always && tower.time < tower.safeUntil) return;
  tower.hearts -= 1;
  tower.safeUntil = tower.time + TOWER.safeAfterHit;
  towerFlash("hurt");
  playSound("hit");
  towerShowHud();
  if (tower.hearts <= 0) towerGameOver();
}

// ---------- The ball ----------

function towerUpdateBall(dt) {
  const r = TOWER.ballRadius;
  const before = tower.ballY - r;      // the bottom of the ball before this frame
  tower.ballV = Math.max(-TOWER.maxFall, tower.ballV - TOWER.gravity * dt);
  tower.ballY += tower.ballV * dt;
  const after = tower.ballY - r;
  const floor = tower.floors.get(tower.next);
  if (!floor || tower.ballV > 0 || !(before >= floor.y && after < floor.y)) return;

  // The ball reached the floor under it. What is right under it?
  const i = towerSliceUnderBall();
  const what = floor.breakAt != null ? "gap" : floor.slices[i];
  const fire = tower.combo >= TOWER.fireballAfter;

  if (what === "gap") return towerDropThrough(floor, false);
  if (floor.kind === "question") {
    if (what === "hole" && towerAnswer(floor.holeOf[i])) return towerDropThrough(floor, false);
    return towerBounce(floor);
  }
  // A fireball breaks the floor it hits, red or not (but never a question floor: see above).
  if (fire) {
    playSound("boom", 0.8);
    towerBreakFloor(floor, true);
    towerPassed(floor);
    tower.combo = 0;
    tower.ballY = floor.y + r;
    tower.ballV = TOWER.bounce * 0.55;
    tower.squash = 1;
    return;
  }
  if (what === "danger") towerLoseHeart();
  towerBounce(floor);
}

function towerBounce(floor) {
  tower.ballY = floor.y + TOWER.ballRadius;
  tower.ballV = TOWER.bounce;
  tower.squash = 1;
  tower.combo = 0;
  towerSplat(floor);
  playSound("land", 0.35);
}

// Through a hole: the floor breaks, and we count it.
function towerDropThrough(floor) {
  towerBreakFloor(floor, false);
  towerPassed(floor);
  playSound("throw", 0.35);
}

function towerPassed(floor) {
  tower.next = floor.index + 1;
  tower.combo += 1;
  if (floor.kind !== "question" && TOWER.floorPoints > 0) towerAddPoints(TOWER.floorPoints * tower.combo, tower.combo > 1 ? `+${TOWER.floorPoints * tower.combo} 🔥` : null);
  if (tower.combo === TOWER.fireballAfter) playSound("boost", 0.6);
  towerKeepFloors();
}

// ---------- The game loop ----------

function towerFrame(now) {
  if (!tower.on) return;
  tower.frame = requestAnimationFrame(towerFrame);
  const dt = Math.min(0.05, Math.max(0, (now - tower.lastFrame) / 1000));
  tower.lastFrame = now;
  try {
    towerUpdate(dt);
    towerRender();
  } catch (error) {
    reportProblem(error, "tower");
  }
}

function towerUpdate(dt) {
  if (tower.over) { towerUpdateBreaking(dt); return; }
  tower.time += dt;
  // Arrow keys (or A / D) spin the tower too.
  let keys = 0;
  if (keysDown.has("arrowleft") || keysDown.has("a")) keys -= 1;
  if (keysDown.has("arrowright") || keysDown.has("d")) keys += 1;
  tower.angle += keys * TOWER.keyTurn * dt;

  towerUpdateBall(dt);
  if (!tower.on || tower.over) return;
  towerUpdateBreaking(dt);
  towerShowClock();
  // Question time? Right away after the last one was answered (the first one after a second), until the game's last one.
  if (!tower.question && tower.askedCount < TOWER.questionsPerGame && tower.time >= TOWER.firstQuestionAt) towerAskQuestion();
  tower.squash = Math.max(0, tower.squash - dt * 6);
  // The camera only goes DOWN, following the ball (it stays put while the ball bounces).
  const want = Math.min(tower.camY, tower.ballY);
  tower.camY += (want - tower.camY) * Math.min(1, dt * 7);
}

function towerRender() {
  T3.group.rotation.y = tower.angle;
  // The ball: squished for a moment after a bounce, glowing while it is a fireball.
  const fire = tower.combo >= TOWER.fireballAfter;
  const squish = tower.squash * 0.28;
  T3.ball.position.set(0, tower.ballY - squish * TOWER.ballRadius, T3.ballZ);
  T3.ball.scale.set(1 + squish * 0.5, 1 - squish, 1 + squish * 0.5);
  T3.ballMat.color.set(fire ? TOWER.colors.fire : TOWER.colors.ball);
  T3.ballMat.emissive.set(fire ? 0x8a2a00 : 0x000000);
  // Blink while red can't hurt you.
  T3.ball.visible = tower.time >= tower.safeUntil || Math.floor(tower.time * 12) % 2 === 0;
  // Its shadow, on the floor below (not over a hole).
  const floor = tower.floors.get(tower.next);
  const under = floor && floor.breakAt == null ? floor.slices[towerSliceUnderBall()] : "gap";
  T3.shadow.visible = Boolean(floor) && under !== "gap" && !(under === "hole" && floor.holes[floor.holeOf[towerSliceUnderBall()]].state === "open");
  if (floor) {
    const high = Math.max(0, tower.ballY - floor.y);
    T3.shadow.position.set(0, floor.y + 0.05, T3.ballZ);
    T3.shadow.scale.setScalar(Math.max(0.5, 1.1 - high * 0.12));
  }
  // The camera: in front of the tower, a bit above the ball, looking down at the floor under it.
  const d = T3.camDistance;
  T3.camera.position.set(0, tower.camY + d * 0.42, d + T3.ballZ);
  T3.camera.lookAt(0, tower.camY - TOWER.floorGap * 0.75, 0);
  T3.renderer.render(T3.scene, T3.camera);
}

// ---------- Starting, ending, leaving ----------

function towerStart() {
  towerBuild();
  // Which words: my own level (the one picked in the race's lobby), or Auto. Same as a normal room.
  roomDeckId = AUTO;
  try { useDeck(playedDeckId()); } catch (error) { reportProblem(error); }
  // Clear away the last game.
  for (const floor of [...tower.floors.values()]) towerRemoveFloor(floor);
  for (const pole of tower.poles.values()) T3.group.remove(pole);
  tower.poles.clear();
  Object.assign(tower, {
    on: true, over: false, time: 0, angle: 0, ballV: 0, squash: 0, next: 0, combo: 0, score: 0,
    hearts: TOWER.hearts, safeUntil: 0, question: null, rightCount: 0, askedCount: 0, doneCount: 0, dragX: null,
    lastQuestionFloor: TOWER.questionGap - 1 - TOWER.questionGap, // (so the first question floor is floor questionGap - 1)
    streak: towerRecords().streak || 0, // (the streak carries on from the last game)
    lastQuestionAt: 0,
  });
  tower.ballY = 2.4;
  tower.camY = tower.ballY;
  towerKeepFloors();
  document.getElementById("tower-over").hidden = true;
  document.getElementById("tower-question").hidden = true;
  towerShowHud();
  showScreen(null);
  towerEl.hidden = false;
  document.body.classList.add("tower-on");
  towerResize();
  enterFullscreen();
  // "Drag to spin" for the first few seconds.
  const hint = document.getElementById("tower-hint");
  hint.hidden = false;
  clearTimeout(tower.hintTimer);
  tower.hintTimer = setTimeout(() => { hint.hidden = true; }, 4500);
  playSound("ready");
  cancelAnimationFrame(tower.frame);
  tower.lastFrame = performance.now();
  tower.frame = requestAnimationFrame(towerFrame);
}

function towerGameOver() {
  tower.over = true;
  tower.question = null;
  towerShowQuestion();
  playSound("ko");
  const newBest = tower.score > tower.best;
  if (newBest) {
    tower.best = tower.score;
    try { localStorage.setItem("golan-tower-best", String(tower.best)); } catch {}
  }
  // (Out of hearts: no time record, since the 10 questions weren't done.)
  setBilingual(document.getElementById("tower-over-title"), "Game over", "הַמִּשְׂחָק נִגְמַר");
  setBilingual(document.getElementById("tower-over-score"), `Questions done: ${tower.doneCount} of ${TOWER.questionsPerGame} · Points: ${tower.score}`, `שְׁאֵלוֹת שֶׁעֲנִיתֶם: ${tower.doneCount} מִתּוֹךְ ${TOWER.questionsPerGame} · נְקֻדּוֹת: ${tower.score}`);
  setBilingual(document.getElementById("tower-over-right"), `Right the first time: ${tower.rightCount} of ${tower.askedCount}`, `נָכוֹן בַּפַּעַם הָרִאשׁוֹנָה: ${tower.rightCount} מִתּוֹךְ ${tower.askedCount}`);
  towerShowRecords(null);
  document.getElementById("tower-over").hidden = false;
  towerShowHud();
}

// ---------- Time records (Daniel 2026-12-22: "display the time it took and track time records and all time records") ----------
// Saved with my progress (progress.tower), so they follow my account (progress.js mergeProgress):
//   list = my fastest finished games, fastest first: [{ t: seconds, at: when (ms) }], at most TOWER.bestTimesKept
//   day / dayBest = today's date ("2026-12-22") and my fastest time that day
function towerRecords() {
  const saved = progress.tower;
  if (!saved || !Array.isArray(saved.list)) progress.tower = { list: [], day: "", dayBest: 0 };
  return progress.tower;
}

function towerToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

// All 10 questions done: stop, and show the time and the records.
function towerFinish() {
  tower.over = true;
  tower.question = null;
  towerShowQuestion();
  playSound("win");
  const time = Math.round(tower.time * 10) / 10;
  const records = towerRecords(), today = towerToday();
  const allTime = !records.list.length || time < records.list[0].t;
  const todayBest = records.day !== today || !records.dayBest || time < records.dayBest;
  if (todayBest) { records.day = today; records.dayBest = time; }
  const mine = { t: time, at: Date.now() };
  records.list = [...records.list, mine].sort((a, b) => a.t - b.t).slice(0, TOWER.bestTimesKept);
  saveProgress();
  if (tower.score > tower.best) { // (the points best is still kept, quietly)
    tower.best = tower.score;
    try { localStorage.setItem("golan-tower-best", String(tower.best)); } catch {}
  }
  setBilingual(document.getElementById("tower-over-title"),
    allTime ? "🏆 New all-time record!" : todayBest ? "⭐ Best time today!" : "🏁 Finished!",
    allTime ? "🏆 שִׂיא חָדָשׁ שֶׁל כָּל הַזְּמַנִּים!" : todayBest ? "⭐ הַזְּמַן הֲכִי טוֹב הַיּוֹם!" : "🏁 סִיַּמְתֶּם!");
  setBilingual(document.getElementById("tower-over-score"), `⏱ Time: ${towerClock(time)}`, `⏱ זְמַן: ${towerClock(time)}`);
  setBilingual(document.getElementById("tower-over-right"),
    `Right the first time: ${tower.rightCount} of ${tower.askedCount} · Points: ${tower.score} · 🔥 Streak: ${tower.streak}`,
    `נָכוֹן בַּפַּעַם הָרִאשׁוֹנָה: ${tower.rightCount} מִתּוֹךְ ${tower.askedCount} · נְקֻדּוֹת: ${tower.score} · 🔥 רֶצֶף: ${tower.streak}`);
  towerShowRecords(mine);
  document.getElementById("tower-over").hidden = false;
  towerShowHud();
}

// The records on the end screen: today's best, the all-time best, and my fastest times (this game's is marked).
function towerShowRecords(mine) {
  const records = towerRecords(), box = document.getElementById("tower-over-records");
  box.replaceChildren();
  if (!records.list.length && !records.bestStreak) { box.hidden = true; return; }
  box.hidden = false;
  if (records.bestStreak) {
    const streakLine = document.createElement("p");
    streakLine.className = "panel-sub";
    setBilingual(streakLine, `🔥 Longest streak: ${records.bestStreak} right in a row`, `🔥 הָרֶצֶף הֲכִי אָרֹךְ: ${records.bestStreak} נְכוֹנוֹת בִּרְצִיפוּת`);
    box.append(streakLine);
  }
  if (!records.list.length) return;
  const line = document.createElement("p");
  line.className = "panel-sub";
  const dayText = records.day === towerToday() && records.dayBest ? towerClock(records.dayBest) : "–";
  setBilingual(line, `Today's best: ${dayText} · All-time best: ${towerClock(records.list[0].t)}`, `הֲכִי טוֹב הַיּוֹם: ${dayText} · שִׂיא כָּל הַזְּמַנִּים: ${towerClock(records.list[0].t)}`);
  box.append(line);
  const list = document.createElement("ol");
  list.className = "tower-times";
  list.dir = "ltr";
  for (const run of records.list) {
    const item = document.createElement("li");
    const date = new Date(run.at);
    item.textContent = `${towerClock(run.t)}  ·  ${date.getDate()}/${date.getMonth() + 1}`;
    if (mine && run.at === mine.at) item.classList.add("mine");
    list.append(item);
  }
  box.append(list);
}

function towerLeave() {
  tower.on = false;
  tower.over = false;
  cancelAnimationFrame(tower.frame);
  clearTimeout(tower.hintTimer);
  towerEl.hidden = true;
  document.body.classList.remove("tower-on");
  roomDeckId = null;
  try { if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel(); } catch {}
  document.getElementById("word-card").hidden = true;
  showScreen("home");
}

// ---------- Touch and buttons ----------

// Drag anywhere on the tower to spin it. (pointer events work for fingers and the mouse.)
towerCanvas.addEventListener("pointerdown", (event) => {
  tower.dragX = event.clientX;
  try { towerCanvas.setPointerCapture(event.pointerId); } catch {}
});
towerCanvas.addEventListener("pointermove", (event) => {
  if (tower.dragX == null || !tower.on || tower.over) return;
  tower.angle += (event.clientX - tower.dragX) * TOWER.dragTurn;
  tower.dragX = event.clientX;
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
  towerCanvas.addEventListener(name, () => { tower.dragX = null; });
}

document.getElementById("tower-exit").addEventListener("click", towerLeave);
document.getElementById("tower-home").addEventListener("click", towerLeave);
document.getElementById("tower-again").addEventListener("click", towerStart);
const towerMute = document.getElementById("tower-mute");
towerMute.textContent = muted ? "🔇" : "🔊";
towerMute.addEventListener("click", () => { towerMute.textContent = toggleMute() ? "🔇" : "🔊"; });
const towerVoice = document.getElementById("tower-voice");
towerVoice.style.opacity = voiceOn ? "1" : "0.4";
towerVoice.addEventListener("click", () => { toggleVoice(); towerVoice.style.opacity = voiceOn ? "1" : "0.4"; });

// ▶ on Gamla Tower's page starts it (game.js asks SOLO_GAMES, site.js).
SOLO_GAMES.tower = { start: towerStart };

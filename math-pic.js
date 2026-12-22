// math-pic.js — the pictures of the math courses (Daniel 2026-12-22: "simple graphs of lines … the image
// pops up on the side … if you can do images you can do some geometry").
//
// A math question can carry a picture: entry.pic = { kind, … } (levels-math.js). It is DRAWN here by code,
// on a white card:
//   line       { m, b }        the graph of y = mx + b on a grid
//   point      { x, y }        a point on a grid, with a "?"
//   rect       { w, h }        a rectangle with its sides written on it ("?" = the one to find)
//   tri        { b, h }        a triangle: its base and its (dashed) height
//   triAngles  { a, b }        a triangle with two of its angles, and "?" for the third
//   lineAngle  { a }           a straight line with a ray: a° on one side, "?" on the other
//   right      { a, b, c, theta? }  a right triangle: a = the upright side, b = the bottom, c = the long side
//   circle     { r, label, d? }     a circle with its radius (or diameter, d) drawn and written
//   box        { l, w, h }      a box (for volume)
// Where it shows:
//   • the quiz popup (rocks, CTF…): under the question (showQuizPic, called by quiz.js)
//   • the race and Gamla Tower: a card at the side of the screen (#math-pic), while that question is up.
//     (A small check, 5 times a second, looks at the race's gate question and the tower's question.)

const MATH_PIC_SIZE = 360; // (drawn at 360×360, shown smaller: sharp on phones)
const MATH_PIC_INK = "#1f2937", MATH_PIC_MAIN = "#7c3aed", MATH_PIC_SOFT = "#e5e7eb";

function mathPicLabel(ctx, text, x, y, color = MATH_PIC_INK, size = 34) {
  ctx.font = `bold ${size}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const s = typeof text === "number" ? num(text) : String(text);
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#ffffff";
  ctx.strokeText(s, x, y); // (a white edge: readable over the lines)
  ctx.fillStyle = color;
  ctx.fillText(s, x, y);
}

// A grid from −R to R. Gives the function that turns (x, y) into a spot on the canvas.
function mathPicGrid(ctx, R) {
  const S = MATH_PIC_SIZE, pad = 18, step = (S - 2 * pad) / (2 * R);
  const at = (x, y) => [pad + (x + R) * step, S - pad - (y + R) * step];
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = MATH_PIC_SOFT;
  for (let k = -R; k <= R; k++) {
    ctx.beginPath(); ctx.moveTo(...at(k, -R)); ctx.lineTo(...at(k, R)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(...at(-R, k)); ctx.lineTo(...at(R, k)); ctx.stroke();
  }
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#6b7280";
  ctx.beginPath(); ctx.moveTo(...at(-R, 0)); ctx.lineTo(...at(R, 0)); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(...at(0, -R)); ctx.lineTo(...at(0, R)); ctx.stroke();
  for (let k = -R + 1; k < R; k++) {
    if (k === 0 || k % 2) continue;
    const [x, y] = at(k, 0);
    mathPicLabel(ctx, k, x, y + 16, "#6b7280", 22);
    const [x2, y2] = at(0, k);
    mathPicLabel(ctx, k, x2 - 16, y2, "#6b7280", 22);
  }
  mathPicLabel(ctx, "x", ...at(R - 0.4, 0.6), "#6b7280", 20);
  mathPicLabel(ctx, "y", ...at(0.6, R - 0.4), "#6b7280", 20);
  return at;
}

function mathPicDot(ctx, x, y, color = MATH_PIC_MAIN) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = "#ffffff"; ctx.stroke();
}

// Fit some points (in any units) into the card, keeping their shape. Gives the function for one point.
function mathPicFit(points, pad = 60) {
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min((MATH_PIC_SIZE - 2 * pad) / (maxX - minX || 1), (MATH_PIC_SIZE - 2 * pad) / (maxY - minY || 1));
  const offX = (MATH_PIC_SIZE - (maxX - minX) * scale) / 2, offY = (MATH_PIC_SIZE - (maxY - minY) * scale) / 2;
  return ([x, y]) => [offX + (x - minX) * scale, MATH_PIC_SIZE - offY - (y - minY) * scale];
}

function mathPicShape(ctx, corners, fill = "#ede9fe") {
  ctx.beginPath();
  corners.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = MATH_PIC_MAIN;
  ctx.lineJoin = "round";
  ctx.stroke();
}

// The little square that marks a right angle, at corner c, between the directions to p and q.
function mathPicRightMark(ctx, c, p, q, size = 20) {
  const unit = (a) => { const dx = a[0] - c[0], dy = a[1] - c[1], l = Math.hypot(dx, dy) || 1; return [dx / l * size, dy / l * size]; };
  const u = unit(p), v = unit(q);
  ctx.lineWidth = 3;
  ctx.strokeStyle = MATH_PIC_INK;
  ctx.beginPath();
  ctx.moveTo(c[0] + u[0], c[1] + u[1]);
  ctx.lineTo(c[0] + u[0] + v[0], c[1] + u[1] + v[1]);
  ctx.lineTo(c[0] + v[0], c[1] + v[1]);
  ctx.stroke();
}

// Where to write an angle: a little inside corner c, toward the middle of p and q.
function mathPicInside(c, p, q, far = 46) {
  const dx = (p[0] + q[0]) / 2 - c[0], dy = (p[1] + q[1]) / 2 - c[1], l = Math.hypot(dx, dy) || 1;
  return [c[0] + dx / l * far, c[1] + dy / l * far];
}
// The middle of a side, pushed outward (away from point `away`).
function mathPicOut(p, q, away, far = 26) {
  const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
  let nx = -(q[1] - p[1]), ny = q[0] - p[0];
  const l = Math.hypot(nx, ny) || 1;
  nx /= l; ny /= l;
  if ((away[0] - mx) * nx + (away[1] - my) * ny > 0) { nx = -nx; ny = -ny; }
  return [mx + nx * far, my + ny * far];
}

const MATH_PIC_DRAW = {
  line(ctx, { m, b }) {
    const R = 6, at = mathPicGrid(ctx, R);
    ctx.save();
    ctx.beginPath(); ctx.rect(...at(-R, R), ...[at(R, -R)[0] - at(-R, R)[0], at(R, -R)[1] - at(-R, R)[1]]); ctx.clip();
    ctx.lineWidth = 6;
    ctx.strokeStyle = MATH_PIC_MAIN;
    ctx.beginPath(); ctx.moveTo(...at(-R - 1, m * (-R - 1) + b)); ctx.lineTo(...at(R + 1, m * (R + 1) + b)); ctx.stroke();
    ctx.restore();
    // Two points on whole numbers, to read the slope from.
    for (const x of [0, Number.isInteger(m) ? 1 : 2]) {
      const y = m * x + b;
      if (Math.abs(y) < R) mathPicDot(ctx, ...at(x, y));
    }
  },
  point(ctx, { x, y }) {
    const at = mathPicGrid(ctx, 6);
    const [px, py] = at(x, y);
    mathPicDot(ctx, px, py, "#dc2626");
    mathPicLabel(ctx, "?", px + (x > 0 ? 22 : -22), py - 22, "#dc2626", 38);
  },
  rect(ctx, { w, h, realH }) { // (realH: the real size of a "?" side, for the shape)
    const W = typeof w === "number" ? w : 5, H = typeof h === "number" ? h : realH || 3;
    const f = mathPicFit([[0, 0], [Math.max(W, H * 0.35), 0], [0, Math.max(H, W * 0.35)]], 70);
    const shapeH = Math.max(H, W * 0.25), shapeW = Math.max(W, H * 0.25);
    const c = [f([0, 0]), f([shapeW, 0]), f([shapeW, shapeH]), f([0, shapeH])];
    mathPicShape(ctx, c);
    mathPicLabel(ctx, w, (c[0][0] + c[1][0]) / 2, c[0][1] + 28);
    mathPicLabel(ctx, h, c[0][0] - 30, (c[0][1] + c[3][1]) / 2);
  },
  tri(ctx, { b, h }) {
    const top = b * 0.35, f = mathPicFit([[0, 0], [b, 0], [top, h]], 66);
    const A = f([0, 0]), B = f([b, 0]), C = f([top, h]), D = f([top, 0]);
    mathPicShape(ctx, [A, B, C]);
    ctx.setLineDash([10, 8]);
    ctx.lineWidth = 3; ctx.strokeStyle = MATH_PIC_INK;
    ctx.beginPath(); ctx.moveTo(...C); ctx.lineTo(...D); ctx.stroke();
    ctx.setLineDash([]);
    mathPicRightMark(ctx, D, B, C, 14);
    mathPicLabel(ctx, b, (A[0] + B[0]) / 2, A[1] + 28);
    mathPicLabel(ctx, h, D[0] + 22, (C[1] + D[1]) / 2);
  },
  triAngles(ctx, { a, b }) {
    const ra = a * Math.PI / 180, rb = b * Math.PI / 180;
    // The top: where the two sides from the base's ends meet.
    const x = Math.tan(rb) / (Math.tan(ra) + Math.tan(rb)), y = x * Math.tan(ra);
    const f = mathPicFit([[0, 0], [1, 0], [x, y]], 40);
    const A = f([0, 0]), B = f([1, 0]), C = f([x, y]);
    mathPicShape(ctx, [A, B, C]);
    mathPicLabel(ctx, `${a}°`, ...mathPicInside(A, B, C, 64), MATH_PIC_INK, 30);
    mathPicLabel(ctx, `${b}°`, ...mathPicInside(B, A, C, 64), MATH_PIC_INK, 30);
    mathPicLabel(ctx, "?", ...mathPicInside(C, A, B, 40), "#dc2626", 38);
  },
  lineAngle(ctx, { a }) {
    const S = MATH_PIC_SIZE, c = [S / 2, S * 0.66], r = a * Math.PI / 180;
    ctx.lineWidth = 5; ctx.strokeStyle = MATH_PIC_MAIN; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(24, c[1]); ctx.lineTo(S - 24, c[1]); ctx.stroke();
    const end = [c[0] + Math.cos(r) * 150, c[1] - Math.sin(r) * 150];
    ctx.beginPath(); ctx.moveTo(...c); ctx.lineTo(...end); ctx.stroke();
    ctx.lineWidth = 3; ctx.strokeStyle = MATH_PIC_INK;
    ctx.beginPath(); ctx.arc(...c, 36, -r, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(...c, 30, -Math.PI, -r); ctx.stroke();
    mathPicLabel(ctx, `${a}°`, c[0] + Math.cos(r / 2) * 70, c[1] - Math.sin(r / 2) * 70, MATH_PIC_INK, 26);
    const mid = (r + Math.PI) / 2;
    mathPicLabel(ctx, "?", c[0] + Math.cos(mid) * 64, c[1] - Math.sin(mid) * 64, "#dc2626", 38);
  },
  right(ctx, { a, b, c, theta }) {
    // Shown with the real shape, but never too thin.
    const A = typeof a === "number" ? a : Math.sqrt(c * c - b * b), B = typeof b === "number" ? b : Math.sqrt(c * c - a * a);
    const ratio = Math.min(2.2, Math.max(0.45, A / B));
    const f = mathPicFit([[0, 0], [1, 0], [1, ratio]], 62);
    const P = f([0, 0]), Q = f([1, 0]), T = f([1, ratio]);
    mathPicShape(ctx, [P, Q, T]);
    mathPicRightMark(ctx, Q, P, T);
    const middle = [(P[0] + Q[0] + T[0]) / 3, (P[1] + Q[1] + T[1]) / 3];
    const red = (v) => (v === "?" ? "#dc2626" : MATH_PIC_INK);
    mathPicLabel(ctx, a, ...mathPicOut(Q, T, middle, 26), red(a));
    mathPicLabel(ctx, b, ...mathPicOut(P, Q, middle, 24), red(b));
    mathPicLabel(ctx, c, ...mathPicOut(P, T, middle, 28), red(c));
    if (theta) {
      ctx.lineWidth = 3; ctx.strokeStyle = MATH_PIC_INK;
      const angle = Math.atan2(P[1] - T[1], T[0] - P[0]);
      ctx.beginPath(); ctx.arc(...P, 40, -angle, 0); ctx.stroke();
      mathPicLabel(ctx, "θ", ...mathPicInside(P, Q, T, 62), "#dc2626", 28);
    }
  },
  circle(ctx, { label, d }) {
    const S = MATH_PIC_SIZE, c = [S / 2, S / 2], R = S * 0.36;
    ctx.beginPath(); ctx.arc(...c, R, 0, Math.PI * 2);
    ctx.fillStyle = "#ede9fe"; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = MATH_PIC_MAIN; ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = MATH_PIC_INK;
    ctx.beginPath(); ctx.moveTo(d ? c[0] - R : c[0], c[1]); ctx.lineTo(c[0] + R, c[1]); ctx.stroke();
    mathPicDot(ctx, ...c, MATH_PIC_INK);
    mathPicLabel(ctx, label, d ? c[0] : c[0] + R / 2, c[1] - 26);
  },
  box(ctx, { l, w, h }) {
    // Drawn from the side and a little above: the back corner goes up and to the right.
    const f = mathPicFit([[0, 0], [l + w * 0.5, 0], [0, h + w * 0.4], [l + w * 0.5, h + w * 0.4]], 58);
    const p = (x, y, z) => f([x + z * 0.5, y + z * 0.4]);
    const front = [p(0, 0, 0), p(l, 0, 0), p(l, h, 0), p(0, h, 0)];
    mathPicShape(ctx, [p(0, h, 0), p(l, h, 0), p(l, h, w), p(0, h, w)], "#f5f3ff");
    mathPicShape(ctx, [p(l, 0, 0), p(l, 0, w), p(l, h, w), p(l, h, 0)], "#ddd6fe");
    mathPicShape(ctx, front);
    mathPicLabel(ctx, l, (front[0][0] + front[1][0]) / 2, front[0][1] + 26);
    mathPicLabel(ctx, h, front[0][0] - 24, (front[0][1] + front[3][1]) / 2);
    const side = [(p(l, 0, 0)[0] + p(l, 0, w)[0]) / 2 + 22, (p(l, 0, 0)[1] + p(l, 0, w)[1]) / 2 + 10];
    mathPicLabel(ctx, w, ...side);
  },
};

// Draw a picture into a canvas (it becomes 360×360).
function drawMathPic(canvas, pic) {
  canvas.width = MATH_PIC_SIZE;
  canvas.height = MATH_PIC_SIZE;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, MATH_PIC_SIZE, MATH_PIC_SIZE);
  const draw = pic && MATH_PIC_DRAW[pic.kind];
  if (!draw) return false;
  try { draw(ctx, pic); } catch (error) { if (typeof reportProblem === "function") reportProblem(error, "math picture"); return false; }
  return true;
}

// The quiz popup: the picture under the question (or none).
function showQuizPic(promptEl, entry) {
  let canvas = document.getElementById("quiz-pic");
  if (!entry || !entry.pic) { if (canvas) canvas.hidden = true; return; }
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "quiz-pic";
    canvas.className = "quiz-pic";
    promptEl.insertAdjacentElement("afterend", canvas);
  }
  canvas.hidden = !drawMathPic(canvas, entry.pic);
}

// The card at the side (the race and Gamla Tower).
const mathPicSide = { entry: null, el: null };
function syncMathPic() {
  let entry = null, low = false;
  const quizOpen = typeof quiz !== "undefined" && quiz.open; // (the quiz popup shows its own picture)
  if (!quizOpen && typeof tower !== "undefined" && tower.on && tower.question) { entry = tower.question.entry; low = true; }
  else if (!quizOpen && typeof gateQuestion !== "undefined" && gateQuestion && typeof client !== "undefined" && client.mode === "race" && client.phase === "playing") entry = gateQuestion.entry;
  if (!entry || !entry.pic) entry = null;
  if (!mathPicSide.el) {
    if (!entry) return;
    mathPicSide.el = document.createElement("div");
    mathPicSide.el.id = "math-pic";
    mathPicSide.el.appendChild(document.createElement("canvas"));
    document.body.appendChild(mathPicSide.el);
  }
  mathPicSide.el.hidden = !entry;
  mathPicSide.el.classList.toggle("low", low);
  if (entry && entry !== mathPicSide.entry) drawMathPic(mathPicSide.el.firstChild, entry.pic);
  mathPicSide.entry = entry;
}
if (typeof MATH_COURSE !== "undefined" && MATH_COURSE) setInterval(syncMathPic, 200);

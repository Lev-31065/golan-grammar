// tower-rules.js — every setting for GAMLA TOWER (the bouncing-ball tower game), in one place.
//
// The game in one breath: a tall stone tower with round floors stacked down it. A ball bounces
// on the floor under it. Drag left / right to SPIN the tower, so a hole in the floor comes under
// the ball, and it drops to the next floor. About every 10 seconds a QUESTION floor comes up:
// it has 3 holes, each with an answer over it. Drop through the right one.
// It is a SOLO game: no rooms, no other players. tower-game.js does everything.

const TOWER = {
  // ----- The tower -----
  slices: 12,            // each floor is cut into this many pie slices (a hole = 1 or more missing slices)
  poleRadius: 1.1,       // the stone pole in the middle
  floorRadius: 3.4,      // how far a floor sticks out from the middle
  floorThick: 0.45,      // how thick a floor is
  floorGap: 5.4,         // the height from one floor to the next (Daniel 2026-12-21: 1.5 × further apart; was 3.6)
  floorsAhead: 9,        // how many floors are built below the ball at any time

  // ----- The ball -----
  ballRadius: 0.36,
  gravity: 32,           // how fast the ball falls (units per second, per second)
  bounce: 11.5,          // the upward speed of a bounce (higher = bounces higher)
  maxFall: 26,           // the fastest the ball can fall

  // ----- Spinning the tower -----
  dragTurn: 0.011,       // how far the tower turns per pixel your finger moves
  keyTurn: 3.2,          // how fast the arrow keys turn it (turns per second... in radians)

  // ----- Hearts -----
  hearts: 5,             // how many hearts you start with (a wrong answer costs one: wrongHeart below). Daniel 2026-12-21: 5
  safeAfterHit: 1.2,     // seconds after a red-slice hit when red can't hurt you again

  // ----- Danger (red slices): OFF since v 2026-12-21k (Daniel: "instead of the red things make wrong
  // answers cost a heart"). To bring them back, set dangerMost to 3. -----
  // How many red slices a normal floor has: starts at `dangerStart`, one more every `dangerEvery` floors,
  // never more than `dangerMost`.
  dangerStart: 0,
  dangerEvery: 12,
  dangerMost: 0,
  safeFloors: 4,         // the first floors never have red

  // ----- Fireball: drop through this many floors in a row without bouncing, and the next floor you hit SMASHES -----
  fireballAfter: 3,

  // ----- Questions -----
  questionsPerGame: 10,  // the game ENDS when this many questions are answered right, and shows your time (Daniel 2026-12-22)
  bestTimesKept: 5,      // how many of your fastest times are kept (and shown at the end)
  questionGap: 3,        // a question floor every this many floors: normal, normal, question, normal, normal, question…
                         // (Daniel 2026-12-22: "the goal is not the points but to learn", so 2; then v 2026-12-22d:
                         // "add an extra platform between each question", so 3.) All the question floors are built from
                         // the start, with their colored holes; the words go on the next one as soon as the last is answered.
                         // Under the last question floor: the GROUND (a grassy base with a checkered finish), where the ball lands.
  firstQuestionAt: 0,    // seconds into the game before the first question's words show (0 = right at the start)
  // (questionEvery and questionBelow are no longer used since v 2026-12-22b: questionGap above.)
  questionEvery: 3,     // seconds from answering one question until the next one shows up (was 10, then 5; 3 since the question shows earlier: questionBelow)
  questionBelow: 7,      // the question floor is put this many floors below the ball, so the question and answers show up
                         // long before you get there and you can think (Daniel 2026-12-21: earlier; was 3). Keep under floorsAhead.
  holeSlices: 1,         // how wide each answer hole ("window") is, in slices (Daniel 2026-12-21: smaller; was 2)
  maxWords: 8,           // tower questions: the middle word count of the answers should be at most this (soft: see towerShortEnough)
  // POINTS (since v 2026-12-22b, Daniel: "a point for each question you pass, not for each floor", with a STREAK):
  // right on the first try = as many points as your streak (1, then 2, 3…); passed after a wrong try = 1 point,
  // and the streak starts again from 0. The streak carries on into the next game; the longest is a record.
  rightPoints: 10,       // (not used since v 2026-12-22b)
  wrongHeart: true,      // true = a wrong answer costs a heart (and blocks that hole); false = it only blocks the hole

  // ----- Points -----
  floorPoints: 0,        // per floor you drop through (times the number of floors in a row). 0 since v 2026-12-22b: points only for questions

  // ----- Colors -----
  colors: {
    sky: 0x9fd3f0,       // the background at the top
    skyLow: 0xf3e2b8,    // and lower down (a warm Golan haze)
    pole: 0xb9a27c,      // the basalt-and-limestone pole
    floors: [0x6fae4f, 0x4f9a8a, 0xd8a24a, 0x8c6bb8, 0x4f86c6], // normal floors, a new color every 10 floors
    danger: 0xe0433a,
    ball: 0xff8a1f,
    fire: 0xff4d00,
    holes: ["#2f7de1", "#e2a80f", "#9b4fd6"], // the 3 answer holes (blue, yellow, purple)
    question: 0xf6efe0,  // the solid part of a question floor (cream)
    grass: 0x7cc456,     // the ground at the bottom of the tower
    earth: 0x9b7653,     // and the earth under it
    right: 0x3ccf5a,
    wrong: 0xe0433a,
  },
};

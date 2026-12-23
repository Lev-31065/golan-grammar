// sound.js — sound effects made with code. No sound files needed!
//
// The browser's "Web Audio" feature can play pure tones. Each sound below is a
// few tones: a starting pitch (frequency, in Hz), how long it lasts, and
// optionally a pitch it slides to. High numbers = high notes.

let audioCtx = null;
const muted = false; // (the sound is always on: no sound button since 2026-12-23, Daniel. Kept so old checks still work.)
let loudness = 1; // how loud the sound being played right now is (1 = normal; less for things far away)
try { localStorage.removeItem("golan-muted"); } catch {} // (forget an old "sound off" choice)

// iPhones: tell the phone this page plays real sound (like a music app), so the
// sounds still play when the silent switch on the side of the phone is on.
// (Newer iPhones only. Other phones don't have this and simply skip it.)
try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}

// Phones only allow sound after the player taps the screen, so we switch the audio
// on at a tap. IMPORTANT: phones only count the END of a tap (finger lifted) or a
// click, not the moment the finger lands. So we listen for all of them, every time:
// the audio can also go to sleep again when you switch apps or lock the phone.
function unlockAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  // "suspended" = not allowed yet; "interrupted" = iPhones, after a phone call or switching apps.
  if (audioCtx && audioCtx.state !== "running") {
    audioCtx.resume();
    // Play one silent, tiny sound. Some iPhones only really wake up the audio after that.
    try {
      const buffer = audioCtx.createBuffer(1, 1, 22050);
      const source = audioCtx.createBufferSource();
      source.buffer = buffer;
      source.connect(audioCtx.destination);
      source.start(0);
    } catch {}
  }
}
for (const eventName of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) {
  window.addEventListener(eventName, unlockAudio, true); // true = hear it before any button does
}

// Play one tone.
function tone(frequency, duration, { type = "sine", volume = 0.2, slideTo = null, delay = 0 } = {}) {
  if (muted || !audioCtx) return;
  const start = audioCtx.currentTime + delay;
  const oscillator = audioCtx.createOscillator(); // makes the sound wave
  const gain = audioCtx.createGain();             // controls the volume
  oscillator.type = type;                         // "sine" = smooth, "square" = buzzy, "triangle" = soft, "sawtooth" = harsh
  oscillator.frequency.setValueAtTime(frequency, start);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gain.gain.setValueAtTime(Math.max(0.0011, volume * loudness), start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration); // fade out
  oscillator.connect(gain).connect(audioCtx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

// Play a soft burst of "noise" (a hiss, like snow or a thud), instead of a clear note.
// `from` → `to` = how bright the hiss is at the start and at the end (high = hissy, low = a dull thump).
let noiseBuffer = null;
function noise(duration, { volume = 0.2, from = 900, to = 150, delay = 0 } = {}) {
  if (muted || !audioCtx) return;
  if (!noiseBuffer) {
    // One second of random crackle, made once and reused.
    noiseBuffer = audioCtx.createBuffer(1, audioCtx.sampleRate, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const start = audioCtx.currentTime + delay;
  const source = audioCtx.createBufferSource();
  source.buffer = noiseBuffer;
  source.loop = true;
  const filter = audioCtx.createBiquadFilter(); // lets only the low, soft part through
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + duration);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(Math.max(0.0011, volume * loudness), start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration); // fade out
  source.connect(filter).connect(gain).connect(audioCtx.destination);
  source.start(start, Math.random() * 0.5);
  source.stop(start + duration + 0.02);
}

// Play several notes one after another, like a little tune.
function melody(notes, gap, options) {
  notes.forEach((frequency, i) => tone(frequency, gap * 1.6, { ...options, delay: i * gap }));
}

const SOUNDS = {
  swing:   () => tone(700, 0.15, { type: "triangle", slideTo: 150, volume: 0.15 }),
  hit:     () => tone(180, 0.18, { type: "square", slideTo: 60, volume: 0.18 }),
  ko:      () => tone(500, 0.5, { type: "sawtooth", slideTo: 50, volume: 0.15 }),
  correct: () => melody([660, 990], 0.1, { volume: 0.2 }),
  wrong:   () => tone(160, 0.35, { type: "square", volume: 0.1 }),
  grab:    () => melody([523, 659, 784], 0.07, { type: "triangle" }),
  score:   () => melody([523, 659, 784, 1047], 0.1, { type: "triangle", volume: 0.22 }),
  win:     () => melody([523, 659, 784, 1047, 784, 1047], 0.13, { type: "triangle", volume: 0.22 }),
  boost:   () => tone(300, 0.45, { type: "sawtooth", slideTo: 1200, volume: 0.1 }),
  bump:    () => tone(90, 0.2, { type: "square", volume: 0.2 }),          // walking into a rock
  crash:   () => { noise(0.4, { volume: 0.55, from: 1400, to: 110 }); tone(85, 0.28, { type: "sine", slideTo: 40, volume: 0.3 }); }, // a soft, snowy crash
  clack:   () => { tone(1250, 0.05, { type: "square", slideTo: 700, volume: 0.32 }); tone(820, 0.07, { type: "triangle", slideTo: 420, volume: 0.4, delay: 0.045 }); noise(0.09, { volume: 0.7, from: 6000, to: 1800 }); noise(0.3, { volume: 0.4, from: 1100, to: 120, delay: 0.03 }); tone(120, 0.22, { type: "sine", slideTo: 50, volume: 0.4 }); }, // a sled hitting a tree or a rock: a loud wooden CLACK
  poof:    () => { noise(0.45, { volume: 0.4, from: 2600, to: 300 }); noise(0.25, { volume: 0.3, from: 700, to: 120 }); }, // ploughing through a bush or a snowman: a puff of snow
  bleat:   () => { tone(520, 0.45, { type: "sawtooth", slideTo: 380, volume: 0.1 }); tone(535, 0.45, { type: "square", slideTo: 395, volume: 0.05, delay: 0.02 }); noise(0.2, { volume: 0.3, from: 900, to: 150 }); }, // bumping a mountain goat: thump, "meh-eh-eh!"
  boing:   () => { tone(180, 0.5, { type: "triangle", slideTo: 520, volume: 0.25 }); tone(90, 0.3, { type: "sine", slideTo: 60, volume: 0.3 }); }, // a wrong answer: the gate bounces you back
  thump:   () => { noise(0.2, { volume: 0.35, from: 800, to: 140 }); tone(105, 0.14, { type: "sine", slideTo: 60, volume: 0.18 }); }, // two sleds bumping
  skid:    () => noise(0.35, { volume: 0.14, from: 3200, to: 900 }),             // a sled starting to skid: a hiss of snow
  nudge:   () => tone(140, 0.08, { type: "sine", slideTo: 100, volume: 0.04 }), // bumping into a player (soft!)
  munch:   () => melody([520, 700], 0.05, { type: "triangle", volume: 0.07 }),  // eating berries
  throw:   () => tone(350, 0.14, { type: "triangle", slideTo: 900, volume: 0.09 }), // a whoosh (rock, ninja star)
  freeze:  () => melody([1500, 1150, 1800], 0.05, { type: "sine", volume: 0.1 }),  // icy tinkle: frozen by a rock
  boom:    () => { tone(110, 0.6, { type: "sawtooth", slideTo: 35, volume: 0.25 }); tone(70, 0.4, { type: "square", slideTo: 30, volume: 0.15 }); }, // pomegranate grenade
  plant:   () => melody([392, 523, 659], 0.06, { type: "triangle", volume: 0.12 }), // planting a tree
  tick:    () => tone(620, 0.16, { type: "sine", volume: 0.18 }),              // race countdown: 3… 2… 1…
  go:      () => tone(990, 0.45, { type: "sine", volume: 0.2 }),               // race countdown: Go!
  ready:   () => { tone(523, 0.18, { type: "triangle", volume: 0.2 }); tone(784, 0.3, { type: "triangle", volume: 0.2, delay: 0.2 }); }, // the race screen opens: get ready! (Daniel 2026-12-14)
  swish:   () => { noise(0.35, { volume: 0.16, from: 500, to: 2600 }); },         // the little boost after carving round a bend: a soft rush of snow
  jump:    () => tone(260, 0.5, { type: "triangle", slideTo: 880, volume: 0.12 }),   // a sled flying off a ramp
  land:    () => tone(120, 0.16, { type: "sine", slideTo: 60, volume: 0.25 }),       // …and coming down: a soft thump
  splash:  () => { tone(900, 0.5, { type: "sawtooth", slideTo: 90, volume: 0.12 }); tone(1400, 0.7, { type: "triangle", slideTo: 200, volume: 0.1, delay: 0.05 }); tone(70, 0.5, { type: "sine", slideTo: 40, volume: 0.3 }); }, // into the Kinneret!
  item:    () => melody([784, 988, 1175, 1568], 0.06, { type: "triangle", volume: 0.14 }), // driving through a gift box
  squawk:  () => { tone(780, 0.12, { type: "square", slideTo: 520, volume: 0.07 }); tone(820, 0.16, { type: "square", slideTo: 480, volume: 0.07, delay: 0.16 }); noise(0.9, { volume: 0.18, from: 900, to: 250, delay: 0.1 }); }, // a penguin grabs your sled: two honks, then sliding through the snow
  screech: () => { tone(1700, 0.5, { type: "sawtooth", slideTo: 900, volume: 0.06 }); tone(1500, 0.35, { type: "square", slideTo: 1100, volume: 0.04, delay: 0.08 }); noise(0.8, { volume: 0.14, from: 1800, to: 400, delay: 0.15 }); }, // an eagle grabs your sled: a high scream, then the rush of wings
  // (Mt Hermon Racing's new gifts, Daniel 2026-12-21.)
  smack:   () => { noise(0.06, { volume: 0.9, from: 7500, to: 3000 }); noise(0.16, { volume: 0.45, from: 2200, to: 500, delay: 0.015 }); tone(240, 0.09, { type: "square", slideTo: 95, volume: 0.13 }); }, // Savta's celery hits a sled: a leafy SMACK
  spit:    () => { tone(1100, 0.06, { type: "square", slideTo: 420, volume: 0.05 }); noise(0.2, { volume: 0.35, from: 4200, to: 900, delay: 0.03 }); }, // a llama spits: "ptoo!"
  splat:   () => { noise(0.25, { volume: 0.5, from: 1600, to: 200 }); tone(160, 0.2, { type: "sine", slideTo: 70, volume: 0.2 }); }, // …and the saliva lands on you: splat
  bonk:    () => { tone(300, 0.16, { type: "triangle", slideTo: 130, volume: 0.35 }); noise(0.12, { volume: 0.45, from: 1500, to: 300 }); tone(90, 0.2, { type: "sine", slideTo: 50, volume: 0.35 }); }, // running into the wall-nut: a hollow BONK
  spin:    () => { noise(0.3, { volume: 0.4, from: 1200, to: 150 }); noise(0.7, { volume: 0.16, from: 2600, to: 400, delay: 0.1 }); tone(420, 0.6, { type: "sine", slideTo: 140, volume: 0.08 }); }, // hit by a banana peel, a mango or a rimon: a soft thud, then sliding round on the snow
  // (Word by Word, word/word-game.js: a key tap, and the click of each letter as it is checked.)
  key:       () => tone(1400, 0.03, { type: "square", volume: 0.035 }),
  tileRight: () => { tone(880, 0.09, { type: "triangle", volume: 0.2 }); noise(0.04, { volume: 0.25, from: 5000, to: 2500 }); },
  tileNear:  () => { tone(620, 0.09, { type: "triangle", volume: 0.18 }); noise(0.04, { volume: 0.25, from: 4200, to: 2000 }); },
  tileMiss:  () => { tone(240, 0.07, { type: "sine", volume: 0.16 }); noise(0.04, { volume: 0.22, from: 2400, to: 900 }); },
};

// loud: 1 = normal (the usual), less = quieter (something far away).
function playSound(name, loud = 1) {
  if (!SOUNDS[name] || loud <= 0) return;
  loudness = Math.min(1, loud);
  try { SOUNDS[name](); } finally { loudness = 1; }
}

// ---------- "Turn your volume up!" (Daniel 2026-12-23) ----------
// There are no sound or voice buttons any more: the sound is ALWAYS on, because hearing the words is a big part of
// learning. If someone wants it quieter, they use the phone's own volume buttons.
// A web page is NOT allowed to read the phone's volume (no browser lets it), so we can't tell when it's low.
// Instead, when a game starts we show a short reminder at the top and play a little chime, so the player notices
// at once if they can't hear it. It shows at most once every VOLUME_REMINDER_EVERY minutes.
const VOLUME_REMINDER_EVERY = 15;   // minutes
const VOLUME_REMINDER_TIME = 4.5;   // seconds on the screen
let volumeReminderAt = -Infinity;
function volumeReminder() {
  const now = Date.now();
  if (now - volumeReminderAt < VOLUME_REMINDER_EVERY * 60000) return;
  volumeReminderAt = now;
  let box = document.getElementById("volume-reminder");
  if (!box) {
    box = document.createElement("div");
    box.id = "volume-reminder";
    box.className = "volume-reminder";
    box.setAttribute("role", "status");
    box.addEventListener("click", () => { box.classList.remove("show"); });
    document.body.appendChild(box);
  }
  box.replaceChildren();
  const icon = document.createElement("span");
  icon.className = "volume-reminder-icon";
  icon.textContent = "🔊";
  const text = document.createElement("span");
  text.className = "volume-reminder-text";
  setBilingual(text, "Turn your volume up! Sound is a big part of the game.", "הַגְבִּירוּ אֶת הַקּוֹל! הַצְּלִילִים חֵלֶק חָשׁוּב בַּמִּשְׂחָק.");
  box.append(icon, text);
  box.classList.remove("show");
  void box.offsetWidth; // (restarts the slide-in animation)
  box.classList.add("show");
  clearTimeout(volumeReminder.timer);
  volumeReminder.timer = setTimeout(() => box.classList.remove("show"), VOLUME_REMINDER_TIME * 1000);
  // a little "can you hear me?" chime (a moment later, so the audio has woken up after the tap)
  setTimeout(() => { try { unlockAudio(); playSound("ready"); } catch {} }, 250);
}

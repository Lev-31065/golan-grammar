// speech.js — the game reads words out loud, in English and in Hebrew.
//
// It uses the phone's own built-in voice (the browser's "Web Speech" feature),
// so there are no sound files to download. How good the Hebrew sounds depends
// on the phone: iPhones have a Hebrew voice built in, most Android phones get
// one from Google, and some computers have none at all.
//
// RECORDINGS (optional, for later): if a word in words.js has an "audio" line,
// like  { english: "dog", hebrew: "כֶּלֶב", audio: "audio/dog.mp3" },
// the game plays that recording for the Hebrew instead of the built-in voice.
//
// It also shows the "word card" at the top of the screen: the English word with
// the Hebrew underneath, while that pair is being read out loud.
//
// Other code uses it like this:
//     speakSteps([ { card: entry, lines: [ { text: "dog", lang: "en" }, ... ] } ]);
//     stopSpeech();   // go quiet right now (for example, when a new question opens)

const voiceOn = true; // (the voice is always on: no voice button since 2026-12-23, Daniel)
try { localStorage.removeItem("golan-voice"); } catch {} // (forget an old "voice off" choice)

// Does this browser know how to talk at all?
const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

// The list of voices loads a moment after the page does, so we grab it when it's ready.
let voices = [];
function loadVoices() { if (canSpeak) voices = speechSynthesis.getVoices(); }
if (canSpeak) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

// Find a voice for a language. "he" = Hebrew (some older Androids call it "iw"), "en" = English.
function pickVoice(lang, pick) {
  if (voices.length === 0) loadVoices(); // the list may have arrived late
  // (VOICE_CODES in course.js: the codes to look for, best first. Spanish: Mexico, then US Spanish, then any.)
  const codes = (VOICE_CODES[lang] || VOICE_CODES.en).prefer;
  const fits = (v, c) => { const code = v.lang.toLowerCase().replace("_", "-"); return code === c || code.startsWith(c + "-"); };
  let all = [];
  for (const c of codes) { all = voices.filter((v) => fits(v, c)); if (all.length > 0) break; }
  // Prefer voices that live ON the phone. Online voices can fail without a sound.
  const onPhone = all.filter((v) => v.localService);
  const matching = onPhone.length > 0 ? onPhone : all;
  // (pick = a number: each market person keeps "their" voice when the phone has several for the language)
  if (typeof pick === "number" && matching.length > 1) return matching[pick % matching.length];
  if (lang === "en") {
    // Prefer the phone's usual English voice, then an American one.
    return matching.find((v) => v.default) || matching.find((v) => /en-us/i.test(v.lang)) || matching[0];
  }
  return matching[0];
}

// iPhones only allow talking after the first tap, so we say "nothing" at the first tap to unlock it.
// Phones only count the END of a tap (finger lifted) or a click, not the moment the finger lands,
// so we listen for those (the old version listened for the finger landing, which phones ignore).
let speechUnlocked = false;
function unlockSpeech() {
  if (speechUnlocked || !canSpeak) return;
  speechUnlocked = true;
  loadVoices(); // some phones only fill in the voice list after a tap
  const silent = new SpeechSynthesisUtterance(" ");
  silent.volume = 0;
  speechSynthesis.speak(silent);
}
for (const eventName of ["pointerup", "touchend", "click", "keydown"]) {
  window.addEventListener(eventName, unlockSpeech, true);
}

// ---------- The word card at the top of the screen ----------

const wordCardEl = document.getElementById("word-card");
const wordCardEnglish = document.getElementById("word-card-english");
const wordCardHebrew = document.getElementById("word-card-hebrew");

function showWordCard(entry) {
  wordCardEnglish.textContent = entry.english;
  wordCardEnglish.lang = PROMPT_LANG; // (Hebrew in the German course)
  wordCardEnglish.dir = PROMPT_RTL ? "rtl" : "ltr";
  wordCardHebrew.lang = ANSWER_LANG;
  wordCardHebrew.dir = ANSWER_RTL ? "rtl" : "ltr";
  wordCardHebrew.textContent = entry.hebrew;
  showArticleNote(entry);
  wordCardEl.hidden = false;
}

// ---------- der / die / das (the German course) ----------
// A German course tester (Hebrew speaker, 2026-12-22): "I don't really know the differences between das, die,
// der: in English it's all 'the'". So when the card shows a German answer that starts with der / die / das
// (after a miss), a small line under it says what that article means; and the very first time, a short note
// explains the idea. (Hebrew without nikud, like the rest of the German course.)
const ARTICLE_NOTES = {
  der: "der = זכר",
  die: "die = נקבה, וגם כל מילה ברבים",
  das: "das = ניטרלי: לא זכר ולא נקבה",
};
const wordCardNote = document.getElementById("word-card-note");
function showArticleNote(entry) {
  const match = COURSE.id === "de" && /^(der|die|das)\s/i.exec(String(entry.hebrew || ""));
  wordCardNote.hidden = !match;
  if (!match) return;
  wordCardNote.textContent = ARTICLE_NOTES[match[1].toLowerCase()];
  let seen = false;
  try { seen = localStorage.getItem("golan-de-articles-tip") === "1"; localStorage.setItem("golan-de-articles-tip", "1"); } catch {}
  if (!seen && typeof showToast === "function") {
    showToast("In German every noun is masculine (der), feminine (die) or neuter (das), and plural is always die. It often isn't the same as in Hebrew, so learn each word with its der / die / das.",
      "בגרמנית לכל שם עצם יש מין: der = זכר, die = נקבה, das = ניטרלי (לא זכר ולא נקבה). ברבים תמיד die. המין לא תמיד כמו בעברית, אז לומדים כל מילה יחד עם ה-der / die / das שלה.");
  }
}
function hideWordCard() {
  wordCardEl.hidden = true;
}

// ---------- Playing a list of things to say ----------

// Every time we start or stop, this number goes up. Old, unfinished speech checks
// the number, sees it's out of date, and quietly gives up. That's how "stop" works.
let speechToken = 0;
let speechAudio = null;  // a recording that's playing right now (if any)

// Go quiet right away and hide the word card.
// Returns true if the voice was actually talking (so the next line should wait a bit longer).
function stopSpeech() {
  speechToken++;
  let wasTalking = false;
  // Only "cancel" when something is really being said or waiting to be said:
  // on Android, cancelling for no reason can make the NEXT line fail.
  if (canSpeak && (speechSynthesis.speaking || speechSynthesis.pending)) {
    speechSynthesis.cancel();
    wasTalking = true;
  }
  if (speechAudio) { speechAudio.pause(); speechAudio = null; }
  hideWordCard();
  return wasTalking;
}

// steps: a list of { card, lines }.
//   card  = a word to show at the top while its lines are read (or null for no card)
//   lines = what to say, in order: { text, lang: "en" or "he", file (optional recording) }
// onDone (optional) = called once everything was said (not if something newer took over: word/word-game.js).
function speakSteps(steps, onDone) {
  const wasTalking = stopSpeech();
  const token = speechToken;
  let stepIndex = 0;
  let lineIndex = 0;

  function next() {
    if (token !== speechToken) return; // something newer took over, so stop here
    if (stepIndex >= steps.length) {
      // All done. Leave the last card up for a moment, then hide it.
      setTimeout(() => { if (token === speechToken) hideWordCard(); }, VOICE.cardLingerTime * 1000);
      if (onDone) onDone();
      return;
    }
    const step = steps[stepIndex];
    if (lineIndex === 0) {
      if (step.card) showWordCard(step.card);
      else hideWordCard();
    }
    if (lineIndex >= step.lines.length) {
      stepIndex++;
      lineIndex = 0;
      return next();
    }
    sayLine(step.lines[lineIndex++], token, next);
  }

  // A pause first: phones (Android especially) fail on speech that starts right after a stop.
  setTimeout(next, wasTalking ? 250 : 60);
}

// Say one line, then call done() when it's finished.
function sayLine(line, token, done) {
  let finished = false;
  const finish = () => {
    if (finished || token !== speechToken) return;
    finished = true;
    setTimeout(done, VOICE.gapBetweenLines * 1000);
  };

  // Voice switched off (or the phone can't talk)? Just leave the card up for a moment.
  if (!voiceOn || (!canSpeak && !line.file)) {
    setTimeout(finish, VOICE.silentLineTime * 1000);
    return;
  }

  // Safety net: some phones forget to say when they're done talking, so we
  // move on anyway after a while (longer text gets more time).
  setTimeout(finish, 2500 + line.text.length * 150);

  if (line.file) {
    speechAudio = new Audio(line.file);
    speechAudio.onended = finish;
    // If the recording is missing or won't play, use the built-in voice instead.
    const useVoiceInstead = () => { if (token === speechToken && canSpeak) speakText(line, finish); };
    speechAudio.onerror = useVoiceInstead;
    speechAudio.play().catch(useVoiceInstead);
    return;
  }
  speakText(line, finish);
}

// Chrome on Android can throw away a line that's still being said (then the "done"
// signal never comes). Keeping the last few in this list stops that.
const liveUtterances = [];

// If the voice fails, show a small message saying why, so we can fix it.
// At most once for English and once for Hebrew (so it doesn't keep popping up).
const voiceProblemShown = {};
function reportVoiceProblem(why, line, voiceName) {
  if (voiceProblemShown[line.lang] || typeof showToast !== "function") return;
  voiceProblemShown[line.lang] = true;
  const language = { he: "Hebrew", es: "Spanish", de: "German" }[line.lang] || "English";
  // The tip first: restarting the phone fixed Daniel's Pixel (2026-11-12). The details after it help us debug.
  showToast(`🗣️ ${language} voice isn't working. Try restarting your phone. (${why} · voice: ${voiceName || "phone's choice"} · voices: ${voices.length})`,
    line.lang === "he"
      ? "הַקּוֹל בְּעִבְרִית לֹא עוֹבֵד. נַסּוּ לְהַפְעִיל מֵחָדָשׁ אֶת הַטֶּלֶפוֹן."
      : "הַקּוֹל בְּאַנְגְּלִית לֹא עוֹבֵד. נַסּוּ לְהַפְעִיל מֵחָדָשׁ אֶת הַטֶּלֶפוֹן.");
}

// Hebrew without the nikud dots (some phone voices choke on them).
function withoutNikud(text) {
  return text.replace(/[֑-ׇ]/g, "");
}

// Ask the built-in voice to say something. If it fails, try again in simpler ways:
//   try 0: our chosen voice
//   try 1: no chosen voice (the phone picks one for the language)
//   try 2: a moment later, phone's voice, normal speed, and Hebrew without nikud
// If all 3 fail, show a message with the reason.
function speakText(line, finish, attempt = 0) {
  const text = attempt >= 2 && line.lang === "he" ? withoutNikud(line.text) : line.text;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = (VOICE_CODES[line.lang] || VOICE_CODES.en).lang;
  const voice = attempt === 0 ? pickVoice(line.lang, line.pick) : null;
  if (voice) utterance.voice = voice;
  utterance.rate = attempt >= 2 ? 1 : line.lang === ANSWER_LANG ? VOICE.hebrewRate : VOICE.englishRate; // (the language you learn: a little slower)
  // A person's own voice (market people, 2026-12-23b): higher or lower, a little faster or slower.
  if (attempt < 2 && line.rate) utterance.rate *= line.rate;
  if (attempt < 2 && line.pitch) utterance.pitch = line.pitch;
  let started = false;
  const token = speechToken;
  let failed = false; // this try failed (a retry, if any, keeps its own watch)
  utterance.onstart = () => { started = true; };
  utterance.onend = finish;
  utterance.onerror = (event) => {
    failed = true;
    const why = event.error || "error";
    if (why === "interrupted" || why === "canceled") return finish(); // we stopped it ourselves: fine
    if (token !== speechToken) return;                                // something newer took over
    // "not-allowed" = the browser wants a tap first. Unlock again at the next tap.
    if (why === "not-allowed") {
      speechUnlocked = false;
    } else if (!started && attempt < 2) {
      // Try again in a simpler way (a short wait first helps Android).
      setTimeout(() => { if (token === speechToken) speakText(line, finish, attempt + 1); }, attempt === 0 ? 0 : 300);
      return;
    }
    reportVoiceProblem(why, line, voice && voice.name);
    finish();
  };
  liveUtterances.push(utterance);
  if (liveUtterances.length > 5) liveUtterances.shift();
  // Chrome sometimes gets stuck "paused" (after the phone sleeps or you switch apps). Unstick it.
  if (speechSynthesis.paused) speechSynthesis.resume();
  speechSynthesis.speak(utterance);
  // Nothing happened after 3 seconds? Say so (once).
  setTimeout(() => {
    if (!started && !failed && token === speechToken && voiceOn) {
      reportVoiceProblem(speechSynthesis.speaking ? "stuck" : "didn't start", line, voice && voice.name);
    }
  }, 3000);
}

// Small helpers so other files don't have to build the lines by hand.
// (A question that is itself Hebrew, like a letter in the first level, is read in the Hebrew voice.
// entry.say = what the Hebrew voice reads for this one, whatever the screen shows: the NAME of a
// letter ("אָלֶף": a voice can't say a lone letter right), or a word of the vowels level. words.js.)
function englishLine(entry) {
  // (Math: the signs read as words, "7 × 8" → "7 times 8": mathSay in levels-math.js.)
  if (MATH_COURSE && typeof mathSay === "function") return { text: mathSay(entry.english, PROMPT_LANG), lang: PROMPT_LANG };
  if (entry.say) return { text: entry.say, lang: "he" };
  return entry.promptHe ? { text: entry.hebrew, lang: "he" } : { text: entry.english, lang: PROMPT_LANG }; // (Hebrew in the German course)
}
function hebrewLine(entry) {
  if (MATH_COURSE && typeof mathSay === "function") return { text: mathSay(entry.hebrew, ANSWER_LANG), lang: ANSWER_LANG };
  return { text: entry.say || entry.hebrew, lang: ANSWER_LANG, file: entry.audio }; // (the answer: Spanish in the Spanish course)
}


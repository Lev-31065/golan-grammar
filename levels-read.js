// levels-read.js: how the plain-text word lists are read (used by every language course, loaded before all of them).
// It is a file of its own since 2026-12-31, so a phone downloads only the lists of the language it learns (load.js).

// Turn the text of a level into questions: { english, hebrew, wrong, hint?, f? }.
// (The game's old names: "english" = the question, here Hebrew; "hebrew" = the answer, here German.)
function deLines(text, levelId) {
  const words = [];
  const answers = (part) => part.split("|").map((s) => s.trim()).filter(Boolean);
  for (const raw of String(text || "").split(/\r?\n/)) {
    let line = raw.trim();
    if (!line || line.startsWith("//")) continue;
    let hint = "";
    const hash = line.indexOf(" # ");
    // (The hint belongs to the boy's part: it comes before any || .)
    const bars = line.indexOf("||");
    if (hash !== -1 && (bars === -1 || hash < bars)) {
      const end = bars === -1 ? line.length : bars;
      hint = line.slice(hash + 3, end).trim();
      line = line.slice(0, hash) + " " + line.slice(end);
    }
    const [boy, girl] = line.split("||");
    const equals = boy.indexOf(" = ");
    if (equals === -1) { console.warn("levels-de.js: no ' = ' in", levelId, raw); continue; }
    const question = boy.slice(0, equals).trim();
    const [right, ...wrong] = answers(boy.slice(equals + 3));
    if (!question || !right) { console.warn("levels-de.js: empty part in", levelId, raw); continue; }
    const word = { english: question, hebrew: right, wrong: wrong.filter((w) => w !== right) };
    if (hint) word.hint = hint;
    if (girl && girl.trim()) {
      const g = girl.trim();
      const at = g.endsWith(" =") ? g.length - 2 : g.indexOf(" = ");
      const herQuestion = at === -1 ? "" : g.slice(0, at).trim();
      const [fRight, ...fWrong] = answers(at === -1 ? g : g.slice(at + 2));
      const f = {};
      if (herQuestion && herQuestion !== question) f.english = herQuestion;
      if (fRight) { f.hebrew = fRight; f.wrong = fWrong.filter((w) => w !== fRight); }
      if (Object.keys(f).length) word.f = f;
    }
    words.push(word);
  }
  return words;
}

// A long text with a heading line before each level's questions ("## level-de-sein") → one list of
// questions per level id. (The C lists use it: levels-c-es.js and levels-c-de.js.)
function linesBySection(text, fileName) {
  const lists = {};
  let id = "", lines = [];
  const close = () => { if (id) lists[id] = (lists[id] || []).concat(deLines(lines.join("\n"), fileName + " " + id)); };
  for (const raw of String(text || "").split(/\r?\n/)) {
    const heading = raw.trim().match(/^##\s*(\S+)/);
    if (heading) { close(); id = heading[1]; lines = []; }
    else lines.push(raw);
  }
  close();
  return lists;
}

// Read one of these texts: { levels: [the A parts, in order], B: { id: list }, C: { id: list }, checkpoints: [ids] }.
// The checkpoints (✅ reviews) come after the middle new level and after the last one.
function readMoreLevels(text, fileName) {
  const more = { levels: [], B: {}, C: {}, checkpoints: [] };
  let level = null, part = "", lines = [];
  const close = () => {
    if (level && part) {
      const list = deLines(lines.join("\n"), fileName + " " + level.id + " " + part);
      if (part === "A") level.words = list;
      if (part === "B" && list.length) { more.B[level.id] = list; level.noB = false; }
      if (part === "C" && list.length) more.C[level.id] = list;
    }
    lines = [];
  };
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    const heading = line.match(/^---\s*([ABC])\b/);
    if (line.startsWith("===")) {
      close();
      const [id, first, second] = line.slice(3).split("|").map((s) => s.trim());
      // (The game's old names: "english" = the name shown first, "hebrew" = the name in the language you learn.)
      level = { id: "level-" + id, english: first, hebrew: second, words: [], noB: true };
      more.levels.push(level);
      part = "";
    } else if (heading) { close(); part = heading[1]; }
    else lines.push(raw);
  }
  close();
  const n = more.levels.length;
  if (n) more.checkpoints = n > 5 ? [more.levels[Math.floor(n / 2) - 1].id, more.levels[n - 1].id] : [more.levels[n - 1].id];
  return more;
}


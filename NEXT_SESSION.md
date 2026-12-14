# Next session

## Where we stopped (2026-12-14)
- Live version: **v 2026-12-14c** at **https://lev-31065.github.io/golan-grammar/** (racing link: `?game=race`). The old battle-of-the-golan address only forwards. Everything from this session is in STATE.md "Latest" (13u → 14c).
- This session: renamed to **Golan Grammar** (main page + Mt Hermon Racing + Capture the Flag on one site), fixed points after the price rise (one-time reset, prices remembered), Assisted steering (asked once), Public/Private pick screen, and the Spanish tester's list: fewer race pop-ups, slipstream snow colour, 💥 on hits, bowl-shaped arrows, smaller CTF messages, vehicle scroll wheel, shorter waiting room, 5-second countdown with a sound.
- Daniel: "slipstream and explosion are good". Not yet confirmed: the 14c pick screen, the shorter waiting room, the 5 s countdown + sound, the scroll wheel on a real phone.

## Next steps
1. **Daniel tests 14c on his phone:** the masculine/feminine switch, the waiting room (short enough? next could fold "Your ride" + the stat labels into one line), the vehicle wheel swipe, the get-ready sound and 5 s countdown. The barn should count up from 0 after the reset.
2. Ask if any removed race pop-up should come back, and if the slipstream colour should be stronger/fainter.
3. **Testers:** German (13t) and Spanish courses: Auto placement, confusing questions (see the flagged lines in STATE.md 13m/13t).
4. Older open items: farm step 4 (log-in nudges for guests), daily goals, a Hebrew teacher checks levels 24–30, easy-mode shortcuts for little kids, bots dragged the old way by penguins, the shop held upright is a bit wide in Spanish.
5. More games for the main page when Daniel has ideas (add to `SITE_GAMES` in site.js + a `.hub-game` link in index.html).

## Notes
- Mount powers are ON HOLD (the vehicle stats replaced that idea).
- Banana/anona code still exists but is never handed out.
- Daniel set the MOUNTS prices himself (skis 100, snowboard 40, tractor 100, bobsled 150): keep them.
- A 3D thing whose rotation becomes NaN silently disappears (the corn's id was a string: use a number `phase`).
- Headless screenshots of the race show an old frame: copy the game3d canvas into a 2D canvas right after `render()`. Headless screenshots don't show the flat 2D layer over the 3D race.
- Supabase doesn't load in headless Edge (`supa` is null): tests must make a fake `supa`.
- The penguin test (t-ep1.js) is flaky: random, also fails on the live code.
- Corn tests: the test's own steering can miss a far stalk on a bend. Set `s.x = me.x` to check collecting.
- Headless Edge at a small window cuts panel edges, and can't make windows under ~500 px (screenshot at 512 and shrink).

## Reminders for Claude
- Spanish content: edit the parts in the scratchpad (es/part1..5.js + header.js, then es/build.sh) only if they still exist; otherwise edit levels-es.js directly. Test rig: rig/run.sh <he|es|de|none> <test.js> [budget] (strips the internet scripts; uses swiftshader; t-es.js checks every Spanish line), rig/shot.sh = screenshot.
- End every reply with a short "Next steps". Upload every tested change without asking.
- Never upload the `supabase` folder (Daniel's local `usage.sql` has his email in it). Never write his email into a project file.
- ⚠️ Daniel edits rules.js in VS Code: an editor save once put GAME_VERSION back to an old value. Check it before each upload.
- Upload to **Lev-31065/golan-grammar** (clone in the scratchpad as `gg`; NOT battle-of-the-golan, which only forwards). Before copying, compare the project folder with the clone (`diff -rq --strip-trailing-cr -x .git -x supabase`); check "Only in" for NEW files (copy and `git add` them by name). Then wait until the live rules.js shows the new version.
- Version bump: `GAME_VERSION` in rules.js + every `?v=` in index.html (32 now).
- New interface text? Add a line for it to `UI_TEXT` in ui-text.js (English | Spanish | German), or it shows only the native line in the other courses. Never declare a global that another file already has (course.js's `HEBREW_LETTERS` once broke all of decks.js: now `UI_HEBREW_LETTERS`).
- Course tests: `run-c.sh <src> <test.js> <course|none|pick> [png]` sets the course before the page loads (t-course.js, t-course2.js, t-ctf-es.js).
- No `node` and no `python` on this computer. Scripted edits: perl (use `s{…}{…}`, never `|` as delimiter with `||` in the pattern; braces in a replacement break `s{}{}`). Perl patterns with Hebrew fail silently: use the Edit tool for anything with Hebrew, and for anything with `{` `}` in the replacement. After a big Hebrew edit, grep for the replacement character (U+FFFD).
- Test rig (rebuild if the scratchpad is gone): `run.sh <src> <test.js>` copies the game, adds the test script, runs headless Edge through `edge.ps1` and prints `<pre id="out">`; `shot.sh <name> [test.js]` takes screenshots (SIZE=W,H, BUDGET ms; `shot.ps1` uses `--enable-unsafe-swiftshader`). Test helpers: `startRace()`, `step(dt)`, `steerInput = () => window.STEER`, `requestAnimationFrame = () => 0`. A race test must call `useDeck(...)` itself to pick the words.
- GitHub sometimes refuses the connection for a few minutes ("SSL/TLS connection failed"). Retry later.
- In PowerShell, don't name a helper `R` or `rd`. Popups over a screen need z-index 40.

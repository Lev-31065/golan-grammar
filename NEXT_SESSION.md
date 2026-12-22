# Next session

## Where we stopped (2026-12-22, end of session)
Live: **v 2026-12-22m** (22m: a ⏭ Skip button in Word by Word) at https://lev-31065.github.io/golan-grammar/ . Details of every version are in STATE.md.
- This session: Golan Times (the grown-ups' section) got its first game, **Word by Word (מִלָּה בְּמִלָּה)**, https://lev-31065.github.io/golan-grammar/word/ (22j, 22k, 22l). Daniel: "its great".
  - English clue → type the Hebrew in boxes, 6 tries, green / yellow / gray, then the card + the voice, then the next one slides in. A 🏦 word bank on its home screen.
  - 22k: final letters are their own keys. 22l: the keyboard matches Daniel's phone (Gboard), Try is a bar above it, questions follow your Auto level, answers up to 3 words (short sentences: each word judged on its own, wrong letters under each word).
  - 540 new short questions in `levels-short-he.js` for the 53 Hebrew levels that had under 12 (every game asks them). AI-written, checked by an AI reviewer (7 fixes).

## Newest (2026-12-22p): Word by Word asks a single word 60% of the time, a short sentence 40%.

## Before (2026-12-22o): 📲 Download the app and 📤 Share the game now have words, on their own row under ☰.

## Before (2026-12-22n): Market Traders + the iPhone keyboard fix
- New Arcade game **Market Traders** (`market/`, see STATE.md 22n). Tested in headless Edge in all 4 language courses (map, zones, trader, pay, stall, album, bag, finds): no errors. Not yet played by Daniel or his sister.
- Word by Word iPhone fix (22n): Daniel checks on his iPhone that the boxes are squares and the keyboard is normal.

## Next steps
0. Daniel + his sister play Market Traders: prices fair? Traders too stubborn / too easy (each trader's markup, floor, give, patience in market-people-*.js)? Want more items or places? A Hebrew speaker checks market-people-il.js (the writer's doubts: STATE.md / its report).
1. Daniel plays Word by Word more: sentences too long? Timing OK? Any spelling he'd type differently (add it to `WB_SPELLING` in word/word-rules.js)?
2. More Golan Times ideas from Daniel (Word by Word is the first).
3. A Hebrew speaker checks `levels-short-he.js` (540) and word/word-extra-he.js (300 everyday words).
4. Spanish / German / English: their short levels borrow from earlier ones in Word by Word; add short questions there if Daniel wants.

## Still open from earlier sessions
- Math courses on a phone (Auto start, pictures, voice); Daniel's lag test when someone else hosts (22a).
- Keep an eye on Metered's relay (20 GB a month, Daniel's free account). Multiplayer "works great" since 22f.
- Native speakers check the lists: Hebrew levels 24–40 and the C lists, the Spanish / German / English top levels (writers' doubts in STATE.md).
- Race tuning if Daniel asks: penguin knock, eagle carry, leaders pulling away (race-rules.js). Rock placements ("a few strange ones": ask where).
- Dead code to remove: the anona gift (never handed out), `L.ledge`.
- Ideas not done: a "you reached the top" message; a world leaderboard for the tower (on hold); a longer-question math add-on; count the tower / Word by Word in Usage (needs supabase/usage.sql changed and run by Daniel).

## Future plan: app store + ads (Daniel: "probably in the future we could do app or website or both")
Nothing decided or built. Suggested order: own domain → Google Play (a Trusted Web Activity wrapping the site; needs a service worker, a $25 account, Digital Asset Links at the domain root) → ads (rewarded first; kids' rules apply). Capacitor (a downloaded app) only if offline play or Apple's store matters.

## Notes
- Mount powers are ON HOLD. Daniel set the MOUNTS prices himself (skis 100, snowboard 40, tractor 100, bobsled 150): keep them.
- A 3D thing whose rotation becomes NaN silently disappears (use a number `phase`).
- Headless Edge can't make windows under ~504 px: a 412 screenshot is cut off. To see a phone width, squeeze the page in the test (t-wshot3.js `&w=360`) and shoot at 520 wide.
- Supabase doesn't load in headless Edge (`supa` is null): tests make a fake `supa`.
- The penguin test (t-ep1.js) is flaky.

## Reminders for Claude
- End every reply with a short "Next steps". Upload every tested change without asking.
- Never upload the `supabase` folder (Daniel's local `usage.sql` has his email in it). Never write his email into a project file.
- ⚠️ Daniel edits rules.js in VS Code: an editor save once put GAME_VERSION back to an old value. Check it before each upload.
- Upload to **Lev-31065/golan-grammar** (clone in the scratchpad as `gg`; NOT battle-of-the-golan, which only forwards). Compare first (`diff -rq --strip-trailing-cr -x .git -x supabase`), copy, `git add` NEW files by name, commit as Lev-31065, push, then wait until the live rules.js shows the new version. The push needs Daniel's OK each session (the auto-mode check blocks it): end the turn with the push as the last call.
- Version bump: `GAME_VERSION` in rules.js + every `?v=` in index.html (50 now).
- Test rig (scratchpad `rig/`, rebuild from the newest old scratchpad if gone): `./run.sh <test.js> <budget ms> "?game=…"` with `C=<course>`, `SHOT=<png>`, `SIZE=W,H`, `WIDE`, `LINES_MAX`. Word by Word tests: t-word.js (whole game), t-sent.js (a sentence), t-short.js (checks levels-short-he.js), t-wshot3.js (screenshots), t-es.js (other courses). Others: t-tower4.js, t-load.js (every game loads).
- New question lists: writers make plain text parts, put together with `cat` (levels-short-he.js = head + short-he-0..3.txt + tail). Check them with a script, then have a reviewer read them.
- New interface text? Add a line to `UI_TEXT` in ui-text.js (English | Spanish | German). Never declare a global another file already has.
- No `node` and no `python` on this computer. Perl patterns with Hebrew fail silently, and braces in a replacement break `s{}{}`: use the Edit tool (or `sed` by line number) for those. After a big Hebrew edit, grep for U+FFFD.
- Only use the Workflow tool if Daniel asks for it; use the Agent tool for helpers.
- GitHub sometimes refuses the connection for a few minutes. Retry later.
- Popups over a screen need z-index 40.

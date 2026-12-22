// site.js — GOLAN GRAMMAR: one site, many games (Daniel 2026-12-13).
//
// The same page (index.html) shows three different things. The link picks which:
//   .../?game=race   Mt Hermon Racing. Its home screen is the farm, just like before.
//                    (.../racing/ is a tiny page that forwards here: that is the link to send.)
//   .../?game=ctf    Capture the Flag. Its home screen: its name and a big ▶. (.../ctf/ forwards here.)
//   .../             the MAIN PAGE: log in, language, decks, ☰, and one big button per game.
//                    It is not used much: people get a game's own link.
// Everything else (words, levels, log-ins, progress, points) is shared by all the games,
// so a new game = a new entry in SITE_GAMES + its own folder that forwards to ?game=its-id.
//
// It runs before course.js, so the names it writes into the page get translated in the
// Spanish and German courses like every other text.

const SITE = { english: "Golan Grammar", hebrew: "דִּקְדּוּק הַגּוֹלָן" };

// The games. The id is the name the referee uses for the game (server.js: "race", "ctf").
//   farm: true = its home screen is the 3D farm (farm.js)
//   folder = its short link (.../racing/): a tiny page there forwards to ?game=its-id. Used by 📤 Share.
const SITE_GAMES = {
  race: { icon: "🛷", english: "Mt Hermon Racing", hebrew: "מֵרוֹץ הַחֶרְמוֹן", farm: true, folder: "racing" },
  ctf: { icon: "🚩", english: "Capture the Flag", hebrew: "תְּפִיסַת הַדֶּגֶל", folder: "ctf" },
  // solo: true = played alone, no rooms: ▶ starts it straight away (SOLO_GAMES below). Daniel 2026-12-21.
  tower: { icon: "🗼", english: "Gamla Tower", hebrew: "מִגְדַּל גַּמְלָא", solo: true, folder: "tower" },
  // Golan Times (the grown-up section)'s first game (Daniel 2026-12-22): guess the word, letter by letter.
  word: { icon: "🧩", english: "Word by Word", hebrew: "מִלָּה בְּמִלָּה", solo: true, folder: "word" },
  // The Arcade's trading game (Daniel 2026-12-22): a market stall, haggling and collecting rocks and shells.
  market: { icon: "🐚", english: "Market Traders", hebrew: "סוֹחֲרֵי הַשּׁוּק", solo: true, folder: "market" },
};

// The solo games' start buttons: each solo game's own file adds itself here (tower/tower-game.js:
// SOLO_GAMES.tower = { start }), and game.js calls it when ▶ is tapped on that game's page.
const SOLO_GAMES = {};

// Which game this page is (null = the main page).
const SITE_GAME = (() => {
  const ask = new URLSearchParams(location.search);
  const game = ask.get("game");
  if (SITE_GAMES[game]) return game;
  // An old invite link (".../?room=KZTP", from before the games had their own pages): racing.
  if (ask.get("room")) return "race";
  return null;
})();

// Does this page's home screen show the farm?
function siteHasFarm() {
  return Boolean(SITE_GAME && SITE_GAMES[SITE_GAME].farm);
}

// The link to a game's page (or the main page: game = null), with more things after it,
// like { room: "KZTP" }. Always a full link, so it can be shared.
function siteLink(game, more) {
  const ask = new URLSearchParams();
  if (game) ask.set("game", game);
  for (const [key, value] of Object.entries(more || {})) ask.set(key, value);
  const tail = ask.toString();
  return location.origin + location.pathname + (tail ? "?" + tail : "");
}

// Write a name into the page, Hebrew on top and English under it (like everything in index.html).
function siteWrite(element, english, hebrew) {
  if (!element) return;
  element.textContent = "";
  const he = document.createElement("span");
  he.className = "he";
  he.lang = "he";
  he.dir = "rtl";
  he.textContent = hebrew;
  const en = document.createElement("span");
  en.className = "en";
  en.textContent = english;
  element.append(he, en);
}

// Set the page up for this game (or for the main page).
(function siteSetUp() {
  document.body.dataset.site = SITE_GAME || "hub"; // (style.css shows and hides things by it)
  const game = SITE_GAMES[SITE_GAME];
  if (game && game.solo) document.body.classList.add("site-solo"); // (no private rooms on a solo game's page)
  // The browser tab's name.
  document.title = game ? `${game.english} · ${SITE.english}` : `${SITE.english} · ${SITE.hebrew}`;
  // ("Add to Home Screen" always makes ONE app for the whole site, "Golan Grammar": manifest.json.
  // Daniel 2026-12-13: save Golan Grammar as a whole, not each game.)
  // The menu's title: this game's name, or the site's name on the main page.
  if (game) siteWrite(document.getElementById("menu-title"), `${game.icon} ${game.english}`, game.hebrew);
  else siteWrite(document.getElementById("menu-title"), SITE.english, SITE.hebrew);
  // A game without the farm: its name over ▶.
  if (game && !game.farm) {
    document.getElementById("game-card-icon").textContent = game.icon;
    siteWrite(document.getElementById("game-card-name"), game.english, game.hebrew);
  }
  // On a game's page, ▶ opens the "pick a game" screen as "public or private?" (Daniel 2026-12-13):
  // the per-game buttons hide, and "Public game" plays this page's game. (It is also where
  // "Finding a game…" shows, and the button tries again if that didn't work.)
  const publicButton = document.getElementById("modes-public");
  if (game) {
    for (const button of document.querySelectorAll(".mode-button[data-mode]")) {
      if (button !== publicButton) button.style.display = "none";
    }
    publicButton.dataset.mode = SITE_GAME;
    siteWrite(document.getElementById("modes-title"), `${game.icon} ${game.english}`, game.hebrew);
  } else publicButton.removeAttribute("data-mode"); // (the main page: one button per game instead)
  // The main page's buttons: one per game, each a link to that game's page.
  for (const link of document.querySelectorAll("[data-site-link]")) {
    link.href = siteLink(link.dataset.siteLink || null);
  }
})();

// ---------- "Download the app" (📲: a tile in the ☰ menu and a button beside 🌐; Daniel 2026-12-21) ----------
// The game can be downloaded as an app (its own icon, full screen: manifest.json). 📲 opens a small
// window with one big Download button, which asks the browser to install it (Chrome and Edge can,
// on Android and on computers). Under it, the how-to steps for every phone, folded up (a dropdown
// that opens by itself when the button can't work).
// iPhones have no such button (Apple doesn't allow it), so there the window shows the one iPhone
// step instead. A browser that can't do it (or the app is already there) gets one line after the tap.
// Already playing in the app? Then both 📲 buttons are hidden.
(function installHelp() {
  const tile = document.getElementById("install-button");
  const quick = document.getElementById("quick-install");
  const help = document.getElementById("install-help");
  if (!tile || !help) return;
  const installNow = document.getElementById("install-now");
  const iphoneLine = document.getElementById("install-iphone");
  const otherLine = document.getElementById("install-other");
  let offer = null; // the browser's own "install this?" question, if it gave us one
  const hideButtons = () => { tile.hidden = true; if (quick) quick.hidden = true; };
  const asApp = (window.matchMedia && (matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches))
    || navigator.standalone === true; // (iPhones say it this way)
  if (asApp) { hideButtons(); return; }
  // (iPads now call themselves Macs, but a Mac has no touch screen.)
  const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  installNow.hidden = iphone;
  iphoneLine.hidden = !iphone;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault(); // (don't show the browser's little bar now: wait for our button)
    offer = event;
    otherLine.hidden = true;
  });
  window.addEventListener("appinstalled", () => { hideButtons(); help.hidden = true; });
  const open = () => {
    document.getElementById("farm-menu").hidden = true;
    otherLine.hidden = true;
    document.getElementById("install-steps").open = false;
    help.hidden = false;
  };
  tile.addEventListener("click", open);
  if (quick) quick.addEventListener("click", open);
  document.getElementById("install-help-close").addEventListener("click", () => { help.hidden = true; });
  installNow.addEventListener("click", async () => {
    if (!offer) { // (this browser can't, or it's already downloaded: say so, and open the how-to steps)
      otherLine.hidden = false;
      document.getElementById("install-steps").open = true;
      return;
    }
    offer.prompt();
    try { await offer.userChoice; } catch (e) { /* (closed without choosing) */ }
    offer = null; // (a browser lets us ask only once)
    help.hidden = true;
  });
})();

// ---------- 📤 Share the game (Daniel 2026-12-21) ----------
// A round 📤 button beside ☰ on every home screen (each game's and the main page's), and a tile in the
// ☰ menu. It shares THIS page's short link: a game's own folder (.../golan-grammar/tower/) or the
// main page. Phones open their own share list (WhatsApp, messages…: navigator.share); a browser
// without one (most computers) copies the link instead and says so.
function siteShareLink() {
  const folder = location.pathname.replace(/[^/]*$/, ""); // (the page's folder: ".../golan-grammar/")
  const game = SITE_GAMES[SITE_GAME];
  return location.origin + folder + (game && game.folder ? game.folder + "/" : "");
}
async function shareSite() {
  const game = SITE_GAMES[SITE_GAME];
  const link = siteShareLink();
  const name = game ? `${game.english} · ${game.hebrew}` : `${SITE.english} · ${SITE.hebrew}`;
  const say = (english, hebrew) => { if (typeof showToast === "function") showToast(english, hebrew); };
  document.getElementById("farm-menu").hidden = true;
  if (navigator.share) {
    try {
      await navigator.share({ title: name, text: `${name}\nCome play! · בּוֹאוּ לְשַׂחֵק!`, url: link });
    } catch (error) { /* (closed the share list without sharing: nothing to do) */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(link);
    say("📋 Link copied! Paste it to your friends.", "📋 הַקִּשּׁוּר הוּעֲתַק! שׁוֹלְחִים אוֹתוֹ לַחֲבֵרִים.");
  } catch (error) {
    say("Share this link: " + link, "שַׁתְּפוּ אֶת הַקִּשּׁוּר: " + link); // (copying isn't allowed here: show it)
  }
}
for (const id of ["quick-share", "share-button"]) {
  const button = document.getElementById(id);
  if (button) button.addEventListener("click", shareSite);
}

// network.js — connects phones together using PeerJS.
//
// How it works:
//   • The HOST picks a random 4-letter room code (like "KZTP") and registers
//     itself under that name on PeerJS's free matchmaking server.
//   • Other phones type the code. PeerJS introduces them to the host, and from
//     then on the phones talk to each other directly.
//   • Joiners send the host short messages ("I moved here", "I swung my hammer").
//     The host sends everyone the whole game ~20 times a second.

const ROOM_PREFIX = "battle-of-the-golan-"; // (the game's old name: keep it, or phones with an old copy can't join rooms on the new one)

const net = {
  peer: null,       // our PeerJS connection
  hostConn: null,   // (joiners only) the line to the host
  clients: {},      // (host only) the lines to each joiner, by their id
  backlog: {},      // (host only) things that happened while a joiner's line was too busy for a snapshot, by id
  watchdog: null,   // (host only) the timer that keeps the room listed on the matchmaking server
  keepListed: null, // (host only) the function that does it
};

// The servers that help two phones find a way to each other (v 2026-12-22d). Phones on mobile data
// or on school/home wifi are often hidden behind a "NAT"; STUN servers tell a phone its outside
// address, and a TURN server passes the messages along when no direct way works. These are
// PeerJS's own (its free TURN) + more free STUN servers, so one being down doesn't stop the game.
const NET_CONFIG = {
  iceServers: [
    { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302", "stun:stun2.l.google.com:19302"] },
    { urls: "stun:stun.cloudflare.com:3478" },
    { urls: ["turn:eu-0.turn.peerjs.com:3478", "turn:us-0.turn.peerjs.com:3478"], username: "peerjs", credential: "peerjsp" },
  ],
  sdpSemantics: "unified-plan",
};

// A BETTER RELAY (v 2026-12-22e). When two phones can't reach each other directly (mobile data, some wifi),
// everything goes through a relay ("TURN") server. PeerJS's free one above is often down or full. Metered's
// Open Relay (metered.ca, free, 20 GB a month, ports 80 and 443 so school wifi lets it through) hands out
// its relay's passwords at a web address with our key in it. Put that address here (empty = not used):
//   "https://<the app's name>.metered.live/api/v1/turn/credentials?apiKey=<the key>"
// The page asks for them as soon as it opens and adds them to NET_CONFIG, before anyone hosts or joins.
const TURN_CREDENTIALS_URL = "";
if (TURN_CREDENTIALS_URL && typeof fetch === "function") {
  fetch(TURN_CREDENTIALS_URL)
    .then((answer) => answer.json())
    .then((servers) => { if (Array.isArray(servers) && servers.length) NET_CONFIG.iceServers.unshift(...servers); })
    .catch(() => {}); // (no relay list: PeerJS's own relay is still there)
}

// ---------- Big messages and busy lines (v 2026-12-22a: the lag fix) ----------
// PeerJS QUIETLY THROWS AWAY any message bigger than about 16 KB. A race snapshot with bots on
// shortcuts used to grow to 30-40 KB, so phones got nothing for seconds: lag, and then "Lost
// connection". Now a big message goes in pieces ("part" messages) and is put back together on
// the other side. (An old copy of the game that doesn't know "part" just ignores them.)
const NET_PIECE = 5000;       // characters per piece (at most 3 bytes each, so a piece stays under 16 KB)
const NET_SMALL = 15000;      // bytes: anything smaller goes in one message, as before
const NET_BUSY = 20000;       // bytes still waiting to go out on a line = it is busy: skip a snapshot, don't pile them up
const NET_BACKLOG_MOST = 200; // (things kept for a busy line: at most this many)
let netNextBig = 1;

function sendMessage(conn, msg) {
  if (!conn || !conn.open) return;
  const text = JSON.stringify(msg);
  if (text.length * 3 < NET_SMALL || new TextEncoder().encode(text).length < NET_SMALL) { conn.send(msg); return; }
  const id = netNextBig++, pieces = [];
  for (let at = 0; at < text.length;) {
    let end = Math.min(text.length, at + NET_PIECE);
    const code = text.charCodeAt(end - 1);
    if (end < text.length && code >= 0xd800 && code <= 0xdbff) end -= 1; // (never cut an emoji in half)
    pieces.push(text.slice(at, end));
    at = end;
  }
  pieces.forEach((piece, n) => conn.send({ type: "part", id, n, of: pieces.length, text: piece }));
}

// Messages coming in: put pieces back together. deliver(msg) gets every whole message.
function netReceiver(deliver) {
  let big = null; // the big message being put together: { id, pieces, have }
  return (msg) => {
    if (!msg || msg.type !== "part") { deliver(msg); return; }
    if (!big || big.id !== msg.id) big = { id: msg.id, pieces: [], have: 0 }; // (a new one: an unfinished older one is dropped)
    if (big.pieces[msg.n] === undefined) big.have += 1;
    big.pieces[msg.n] = msg.text;
    if (big.have < msg.of) return;
    const text = big.pieces.join("");
    big = null;
    let whole;
    try { whole = JSON.parse(text); } catch (error) { return; }
    deliver(whole);
  };
}

// Is this line still busy sending older things? (A slow phone, or bad wifi for a moment.)
function lineBusy(conn) {
  const channel = conn.dataChannel;
  return (conn.bufferSize || 0) > 0 || Boolean(channel && channel.bufferedAmount > NET_BUSY);
}

// Letters only, and no I or O, so nobody confuses them with 1 and 0.
function makeRoomCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 4; i++) code += letters[Math.floor(Math.random() * letters.length)];
  return code;
}

// Turn PeerJS's technical errors into messages a player can understand.
// Returns two texts: [English, Hebrew].
function friendlyError(err) {
  switch (err.type) {
    case "peer-unavailable":
      return ["No room with that code. Check the code and try again.", "אֵין חֶדֶר עִם הַקּוֹד הַזֶּה. בּוֹדְקִים אֶת הַקּוֹד וּמְנַסִּים שׁוּב."];
    case "network":
    case "server-error":
    case "socket-error":
    case "socket-closed":
      return ["Couldn't reach the game server. Check your internet connection.", "אֵין חִבּוּר לַשָּׁרָת שֶׁל הַמִּשְׂחָק. בּוֹדְקִים אֶת הַחִבּוּר לָאִינְטֶרְנֶט."];
    case "browser-incompatible":
      return ["This browser can't play online. Try Chrome or Safari.", "הַדַּפְדְּפָן הַזֶּה לֹא יָכוֹל לְשַׂחֵק בָּרֶשֶׁת. כְּדַאי לְנַסּוֹת כְּרוֹם אוֹ סָפָארִי."];
    default:
      return ["Something went wrong: " + (err.message || err.type), "מַשֶּׁהוּ הִשְׁתַּבֵּשׁ."];
  }
}

function peerLibraryLoaded(onError) {
  if (typeof Peer === "undefined") {
    onError("Couldn't load the multiplayer library. Check your internet connection.", "לֹא הִצְלַחְנוּ לִטְעֹן אֶת הַמִּשְׂחָק. בּוֹדְקִים אֶת הַחִבּוּר לָאִינְטֶרְנֶט.");
    return false;
  }
  return true;
}

// Create a room. handlers = { onReady(code, myId), onMessage(id, msg), onLeave(id), onError(text) }
// fixedCode (public rooms only) = open the room under exactly this name. If somebody already
// has it open, handlers.onTaken() is called (so we can join theirs instead).
function hostRoom(handlers, fixedCode) {
  if (!peerLibraryLoaded(handlers.onError)) return;
  const code = fixedCode || makeRoomCode();
  const peer = new Peer(ROOM_PREFIX + code, { config: NET_CONFIG });
  net.peer = peer;
  let ready = false;

  peer.on("open", (id) => {
    if (ready) return; // (back on the matchmaking server after a break: the room is the same, nothing to set up)
    ready = true;
    handlers.onReady(code, id);
  });

  // Someone is joining!
  peer.on("connection", (conn) => {
    conn.on("open", () => { net.clients[conn.peer] = conn; });
    conn.on("data", netReceiver((msg) => handlers.onMessage(conn.peer, msg)));
    conn.on("error", () => {}); // (a message that couldn't go out: nothing to do, the next snapshot comes soon)
    conn.on("close", () => {
      delete net.clients[conn.peer];
      delete net.backlog[conn.peer];
      handlers.onLeave(conn.peer);
    });
  });

  // KEEP THE ROOM LISTED (v 2026-12-22d, Daniel: "I was not able to join my opponent's game even when
  // we did the private room and I put in the room code"). The matchmaking server forgets a room whose
  // phone stops talking to it: the phone slept, or the host went to WhatsApp to send the code (a phone
  // pauses a page that isn't showing). The players already in the game keep playing (their lines go
  // straight to the host), but nobody NEW can join with the code. It used to try to come back only
  // once; now it keeps trying: soon after it drops, every few seconds, and when the page shows again.
  const keepListed = () => {
    if (net.peer !== peer || peer.destroyed || !ready || !peer.disconnected) return;
    try { peer.reconnect(); } catch (error) { /* (it is still trying: the next check tries again) */ }
  };
  net.keepListed = keepListed;
  clearInterval(net.watchdog);
  net.watchdog = setInterval(keepListed, 4000);
  peer.on("disconnected", () => setTimeout(keepListed, 1500));

  peer.on("error", (err) => {
    // The code got taken while we were away from the matchmaking server (very rare). Keep our game
    // going with the players already in it; don't throw it away for a new room.
    if (err.type === "unavailable-id" && ready) return;
    if (err.type === "unavailable-id") {
      // That room code is already taken — try a different one.
      peer.destroy();
      if (fixedCode) handlers.onTaken();
      else hostRoom(handlers);
    } else if (!ready) {
      handlers.onError(...friendlyError(err));
    }
  });
}

// Join a room. handlers = { onConnected(myId), onMessage(msg), onClose(), onError(text) }
// (v 2026-12-22d) More patient: "no room with that code" is tried again a few times (the host's phone may
// be just coming back onto the matchmaking server), and a line that doesn't open is tried again once
// before giving up (after 20 seconds, was 12).
function joinRoom(code, handlers) {
  if (!peerLibraryLoaded(handlers.onError)) return;
  const peer = new Peer({ config: NET_CONFIG });
  net.peer = peer;
  clearInterval(net.watchdog); // (a joiner keeps no room listed)
  net.watchdog = null;
  net.keepListed = null;
  let connected = false, finished = false, myId = null, tries = 0, notThere = 0;

  const fail = (english, hebrew) => {
    if (connected || finished) return;
    finished = true;
    clearTimeout(giveUpTimer);
    clearTimeout(retryTimer);
    peer.destroy();
    handlers.onError(english, hebrew);
  };
  // Give up if nothing works for 20 seconds. (v 2026-12-22e) Say WHICH of the two problems it was, so
  // Daniel can tell us: the host's phone never answered (its game is asleep: the host is in WhatsApp, or
  // the screen went off), or it answered but the two phones couldn't open a line (their internet hides
  // them from each other: the relay server is the fix).
  const giveUpTimer = setTimeout(() => {
    if (!myId) { fail("Couldn't connect to that room. Check the code and that you're online.", "לֹא הִצְלַחְנוּ לְהִתְחַבֵּר לַחֶדֶר. בּוֹדְקִים אֶת הַקּוֹד וְאֶת הַחִבּוּר לָאִינְטֶרְנֶט."); return; } // (we never even reached the matchmaking server)
    const line = net.hostConn && net.hostConn.peerConnection;
    const answered = line && line.remoteDescription;
    if (!answered) fail("The host's phone didn't answer. The host must keep the game open on the screen, then try again.", "הַטֵּלֵפוֹן שֶׁל הַמְּאָרֵחַ לֹא עָנָה. הַמִּשְׂחָק צָרִיךְ לִהְיוֹת פָּתוּחַ עַל הַמָּסָךְ אֵצֶל הַמְּאָרֵחַ, וְאָז מְנַסִּים שׁוּב.");
    else fail("Found the room, but the two phones can't reach each other on this internet. Try both on the same wifi.", "מָצָאנוּ אֶת הַחֶדֶר, אֲבָל הַטֵּלֵפוֹנִים לֹא מַצְלִיחִים לְהִתְחַבֵּר זֶה לָזֶה בָּאִינְטֶרְנֶט הַזֶּה. כְּדַאי לְנַסּוֹת כְּשֶׁשְּׁנֵיהֶם בְּאוֹתָהּ רֶשֶׁת אַלְחוּטִית.");
  }, 20000);
  let retryTimer = null;

  // Open a line to the host. (Called again if the first line doesn't open in 9 seconds.)
  const tryConnect = () => {
    if (connected || finished || peer.destroyed || peer.disconnected) return;
    tries += 1;
    const conn = peer.connect(ROOM_PREFIX + code, { reliable: true, serialization: "json" });
    net.hostConn = conn;
    conn.on("open", () => {
      if (connected || finished || net.hostConn !== conn) { conn.close(); return; }
      connected = true;
      clearTimeout(giveUpTimer);
      clearTimeout(retryTimer);
      handlers.onConnected(myId);
    });
    conn.on("data", netReceiver((msg) => { if (net.hostConn === conn) handlers.onMessage(msg); }));
    conn.on("error", () => {});
    conn.on("close", () => { if (connected && net.hostConn === conn) handlers.onClose(); });
    clearTimeout(retryTimer);
    if (tries < 2) retryTimer = setTimeout(() => { if (!connected) { try { conn.close(); } catch {} tryConnect(); } }, 9000);
  };

  peer.on("open", (id) => {
    myId = id;
    tryConnect();
  });

  peer.on("error", (err) => {
    if (connected || finished) return;
    // "No room with that code": ask again a few times, 2.5 seconds apart, before saying so.
    if (err.type === "peer-unavailable" && notThere < 3) {
      notThere += 1;
      tries = 0;
      clearTimeout(retryTimer);
      retryTimer = setTimeout(tryConnect, 2500);
      return;
    }
    fail(...friendlyError(err));
  });
}

// Back on the page (from WhatsApp, or the phone woke up): get the room listed again right away.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && net.keepListed) net.keepListed();
});

// (Joiners) send a message to the host.
function sendToHost(msg) {
  sendMessage(net.hostConn, msg);
}

// (Host) send a message to one joiner.
function sendTo(id, msg) {
  sendMessage(net.clients[id], msg);
}

// (Host) send a message to every joiner.
function broadcast(msg) {
  for (const conn of Object.values(net.clients)) sendMessage(conn, msg);
}

// (Host) send the game's snapshot to every joiner. A joiner whose line is still busy with older
// snapshots skips this one (piling them up made everything late: seconds of lag). What happened
// meanwhile (its "events": hits, messages…) waits and goes out with the next snapshot it gets.
function broadcastState(snapshot) {
  for (const [id, conn] of Object.entries(net.clients)) {
    if (!conn.open) continue;
    const waiting = net.backlog[id];
    if (lineBusy(conn)) {
      if (snapshot.events.length) net.backlog[id] = (waiting || []).concat(snapshot.events).slice(-NET_BACKLOG_MOST);
      continue;
    }
    delete net.backlog[id];
    sendMessage(conn, waiting ? { ...snapshot, events: waiting.concat(snapshot.events) } : snapshot);
  }
}

// Hang up everything.
function disconnect() {
  if (net.peer) net.peer.destroy();
  clearInterval(net.watchdog);
  net.watchdog = null;
  net.keepListed = null;
  net.peer = null;
  net.hostConn = null;
  net.clients = {};
  net.backlog = {};
}

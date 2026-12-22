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
};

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
  const peer = new Peer(ROOM_PREFIX + code);
  net.peer = peer;
  let ready = false;

  peer.on("open", (id) => {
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

  // If we lose touch with the matchmaking server, reconnect so new players can still join.
  peer.on("disconnected", () => {
    if (!peer.destroyed) peer.reconnect();
  });

  peer.on("error", (err) => {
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
function joinRoom(code, handlers) {
  if (!peerLibraryLoaded(handlers.onError)) return;
  const peer = new Peer();
  net.peer = peer;
  let connected = false;

  // Give up if nothing happens for 12 seconds.
  const giveUpTimer = setTimeout(() => {
    if (connected) return;
    peer.destroy();
    handlers.onError("Couldn't connect to that room. Check the code and that you're online.", "לֹא הִצְלַחְנוּ לְהִתְחַבֵּר לַחֶדֶר. בּוֹדְקִים אֶת הַקּוֹד וְאֶת הַחִבּוּר לָאִינְטֶרְנֶט.");
  }, 12000);

  peer.on("open", (myId) => {
    const conn = peer.connect(ROOM_PREFIX + code, { reliable: true, serialization: "json" });
    net.hostConn = conn;
    conn.on("open", () => {
      connected = true;
      clearTimeout(giveUpTimer);
      handlers.onConnected(myId);
    });
    conn.on("data", netReceiver(handlers.onMessage));
    conn.on("error", () => {});
    conn.on("close", () => { if (connected) handlers.onClose(); });
  });

  peer.on("error", (err) => {
    if (connected) return;
    clearTimeout(giveUpTimer);
    peer.destroy();
    handlers.onError(...friendlyError(err));
  });
}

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
  net.peer = null;
  net.hostConn = null;
  net.clients = {};
  net.backlog = {};
}

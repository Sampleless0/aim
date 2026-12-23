// Local demo server. No packages needed: node server.mjs   (add --lan to let phones on the same Wi-Fi join)
import http from "node:http";
import {readFile} from "node:fs/promises";
import {networkInterfaces} from "node:os";
import {extname, join, normalize, sep} from "node:path";
import {fileURLToPath} from "node:url";
import * as block from "./lib/block.mjs";
import {mode, readMessage, readEvent, readOffer, makeDeal} from "./lib/brain.mjs";

const PORT = Number(process.env.PORT) || 8790, LAN = process.argv.includes("--lan");
const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "public");
const TYPES = {".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".css": "text/css"};
let round = null;
const speed = new Map();

const lanAddress = () => LAN ? Object.values(networkInterfaces()).flat().find(n => n.family === "IPv4" && !n.internal)?.address : null;
const isLocal = req => ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(req.socket.remoteAddress);

function send(res, status, data) {
  res.writeHead(status, {"Content-Type": "application/json", "Cache-Control": "no-store"});
  res.end(JSON.stringify(data));
}

async function body(req) {
  if (!req.headers["content-type"]?.startsWith("application/json")) throw Error("Send JSON.");
  let raw = "";
  for await (const chunk of req) { raw += chunk; if (raw.length > 8000) throw Error("That message is too long."); }
  return JSON.parse(raw || "{}");
}

function limit(key) {
  const now = Date.now(), recent = (speed.get(key) || []).filter(t => now - t < 60000);
  if (recent.length >= 12) throw Error("Please wait a minute before sending more.");
  speed.set(key, [...recent, now]);
}

function message(value, max = 500) {
  if (typeof value !== "string" || !value.trim() || value.length > max) throw Error(`Write a message of up to ${max} characters.`);
  return value.trim();
}

const adminView = () => ({...block.organiserView(round), kept: block.everythingKept(round), codes: [...round.homes].filter(([, h]) => !h.sample).map(([c]) => c), lan: lanAddress(), port: PORT});

async function api(req, res, path) {
  if (path === "/api/mode") return send(res, 200, mode());
  if (path === "/api/event/read" && req.method === "POST") {
    if (!mode().live) return send(res, 200, {practice: true});
    limit("event");
    const b = await body(req);
    return send(res, 200, await readEvent(message(b.text), String(b.today).slice(0, 10)));
  }
  if (path === "/api/block/new" && req.method === "POST") {
    if (!isLocal(req)) return send(res, 403, {error: "Only the organiser's computer can start a round."});
    round = block.createRound(await body(req));
    return send(res, 200, {key: round.key, ...adminView()});
  }
  if (!round) return send(res, 404, {error: "No round is open yet."});
  if (path === "/api/block/admin" && req.method === "POST") {
    const b = await body(req);
    if (b.key !== round.key) return send(res, 403, {error: "This round belongs to another organiser screen."});
    const actions = {samples: block.addSamples, draft: block.draft, votes: block.sampleVotes, revise: block.revise, talks: block.startTalks, publish: block.publish, slot: block.nextSlot};
    if (b.action === "operate") { block.operate(round, b.id, String(b.act)); return send(res, 200, adminView()); }
    if (b.action === "deal") {
      const current = round;
      if (!current.offers.length) throw Error("No idea has been shared yet.");
      let lines;
      try { lines = await makeDeal(current.plan, current.offers); } catch (err) { console.error("Deal failed:", err.message); return send(res, 503, {error: "The agent couldn't work out a deal just now. Try again."}); }
      block.putToBlock(current, lines);
      return send(res, 200, adminView());
    }
    if (b.action) { if (!Object.hasOwn(actions, b.action)) throw Error("Unknown action"); actions[b.action](round); }
    return send(res, 200, adminView());
  }
  const code = path.match(/^\/api\/home\/([0-9a-f]{10})$/)?.[1];
  if (!code || !round.homes.has(code)) return send(res, 404, {error: "This code doesn't match a home in this round."});
  if (req.method === "POST") {
    const b = await body(req);
    if (b.text !== undefined) {
      const current = round, text = message(b.text);
      limit(code);
      let reading;
      try { reading = await (current.phase === "talks" ? readOffer : readMessage)(text); }
      catch (err) { console.error("Reading failed:", err.message); return send(res, 503, {error: "I couldn't read that just now. Nothing was saved. Please use the buttons."}); }
      block.hear(current, code, reading);
    } else block.tap(round, code, b);
  }
  send(res, 200, {...block.homeView(round, code), reader: mode()});
}

http.createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  try {
    if (path.startsWith("/api/")) return await api(req, res, path);
    const file = normalize(join(ROOT, path === "/" ? "index.html" : path.endsWith("/") || extname(path) ? path : path + ".html"));
    if (!file.startsWith(ROOT + sep) && !file.startsWith(ROOT)) throw Error("Not found");
    const data = await readFile(file);
    res.writeHead(200, {"Content-Type": (TYPES[extname(file)] || "application/octet-stream") + "; charset=utf-8", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store"});
    res.end(data);
  } catch (err) {
    if (path.startsWith("/api/")) return send(res, 400, {error: err.message});
    res.writeHead(404, {"Content-Type": "text/plain"}); res.end("Page not found");
  }
}).listen(PORT, LAN ? "0.0.0.0" : "127.0.0.1", () => {
  console.log(`Ready at http://localhost:${PORT}  (reader: ${mode().name})`);
  if (LAN) console.log(`Phones on the same Wi-Fi can use http://${lanAddress()}:${PORT}`);
});

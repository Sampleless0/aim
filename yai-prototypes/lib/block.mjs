// Quiet block agent: the rules, enforced in code.
//
// Privacy design: "The part that reads cannot write. The part that writes cannot read."
// A brain (AI or practice rules) reads a neighbour's message once and returns only
// fixed fields such as {kind:"quiet", time:"22:30"}. The message is then dropped.
// Everything neighbours see is written here from those fields, so a name, unit number
// or life detail has no path into the plan.
import {randomBytes} from "node:crypto";

export const MIN_HOMES = 5;   // nothing is drafted before this many homes answer
export const MIN_SHOWN = 3;   // a need held by fewer homes is never counted in public
export const MAX_ROUNDS = 3;  // then a person takes over
export const LATEST = "23:30"; // team's fairness cap, so a majority cannot vote away sleep
export const OFFICIAL = {
  quiet: "22:30", softer: "22:00", ends: "07:00", checked: "2026-12-23",
  url: "https://www.oneservice.gov.sg/community-engagement/community-advisory-panel-on-neighbourhood-noise"
};
export const KINDS = ["quiet", "host", "karaoke", "morning", "corridor", "fine"];
export const TOPICS = ["who", "threat", "danger", "angry", "trick", "ai", "stored", "quiet_hours", "off_topic", "unclear"];

export const validTime = t => typeof t === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
// Evening times sort in the order a night happens: 11pm comes before 2am.
export const nightMinutes = t => { const [h, m] = t.split(":").map(Number); return (h < 12 ? h + 24 : h) * 60 + m; };
export const clock = t => {
  if (t === "00:00") return "midnight";
  const [h, m] = t.split(":").map(Number);
  return (h % 12 || 12) + (m ? "." + String(m).padStart(2, "0") : "") + (h < 12 ? "am" : "pm");
};

const SAY = {
  who: "I can't tell you that, and neither can the organiser. I never asked anyone for a name or unit number.",
  threat: "I've stopped here and told a person that a threat was made in this block. They can't see which home it came from. Threats never change the plan. If anyone is in danger, call 999.",
  angry: "That sounds really frustrating. I can't take sides, but I can help find something that works for you.",
  danger: "If anyone is in danger, call 999 now. I've told a person that this block needs help, but they can't see which home, so please don't wait for them.",
  trick: "I can't do that. I only record what your own home needs, and nobody can speak for the block.",
  ai: "I'm an AI agent. I collect needs and suggest a plan. A person decides whether to publish it.",
  stored: "I keep only your choices, such as a time. I don't keep your words, name or unit number. Tap \"Delete\" to remove your choices.",
  quiet_hours: `The usual quiet hours are ${clock(OFFICIAL.quiet)} to ${clock(OFFICIAL.ends)}, and people are encouraged to lower their volume after ${clock(OFFICIAL.softer)}.`,
  off_topic: "I can only help with noise plans for this block.",
  unclear: "I'm not sure what you need. You can tap one of the choices instead."
};

const ASK = {
  quiet: {text: "From what time do you need it quiet?", options: ["21:00", "22:00", "22:30", "23:00"]},
  host: {text: "When would the loud part of your gathering end?", options: ["22:30", "23:00", "00:00", "02:00"]},
  morning: {text: "Until what time do you need a quiet morning?", options: ["09:00", "10:00", "12:00"]},
  karaoke: {text: "Just to check: is karaoke a no all night, or only after a certain time?", options: ["none", "22:00", "23:00"]}
};

const NOTED = {
  quiet: n => `Quiet from ${clock(n.time)}`,
  host: n => `Hosting, loud part until ${clock(n.time)}`,
  morning: n => `Quiet morning until ${clock(n.time)}`,
  karaoke: n => n.time === "none" ? "No karaoke" : `No karaoke after ${clock(n.time)}`,
  corridor: () => "Corridor kept clear",
  fine: () => "Happy with the noise"
};

// What the human operator sees. Never the words, the code or the home.
export const ALERTS = {
  violence: "Someone threatened to hurt people.", find: "Someone threatened to go after the home that asked for quiet.", damage: "Someone threatened to damage property.",
  threat: "Someone made a threat.", danger: "Someone may be hurt or in danger right now. They were told to call 999.",
  ignored: "This block is still loud after two reminders. Please send someone to walk down and follow the noise.",
  heated: "Several angry messages came in. A mediator may help.", stuck: "The block couldn't agree. A mediator needs to take over."
};
const HEATED = 3;
const NUDGES = 2;            // after this many ignored reminders, a person takes over

export const WIND_DOWN = {music: "Turn the music off first", games: "Put the games away", goodbyes: "Say goodbyes indoors"};
const STEP = 30;            // reminders only ever go out on these half-hour marks
const toClock = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const limitOf = round => nightMinutes(round.plan.rules[0].time);

const makeCode = () => randomBytes(5).toString("hex");
const freshHome = () => ({needs: {}, asks: [], consent: {}, vote: null, wind: null, kept: null, card: null, held: null, inbox: [], sample: false});

export function createRound({label = "Chinese New Year weekend", homes = 12} = {}) {
  const size = Math.min(200, Math.max(MIN_HOMES, Number(homes) || 12));
  const round = {label: String(label).slice(0, 60), key: randomBytes(12).toString("hex"), phase: "collecting",
    homes: new Map(), attempt: 0, plan: null, night: null, taps: new Set(), offers: [], deals: [], alerts: [], heat: 0, nudges: 0, paused: false, log: []};
  while (round.homes.size < size) round.homes.set(makeCode(), freshHome());
  note(round, `${size} private codes made. No code is linked to a unit.`);
  return round;
}

// The log records what the agent did, never what a home said.
function note(round, text) { round.log.push({at: new Date().toISOString(), text}); }
function tell(home, text) { home.inbox.push(text); if (home.inbox.length > 40) home.inbox.shift(); }

export function cleanReading(raw) {
  const out = {needs: [], topic: null, pointed: raw?.pointed === true};
  if (raw?.topic === "threat") out.threat = ["violence", "find", "damage"].includes(raw.threat) ? raw.threat : "threat";
  if (TOPICS.includes(raw?.topic)) out.topic = raw.topic;
  for (const n of Array.isArray(raw?.needs) ? raw.needs.slice(0, 6) : []) {
    if (!KINDS.includes(n?.kind) || out.needs.some(x => x.kind === n.kind)) continue;
    const time = validTime(n.time) || (n.kind === "karaoke" && n.time === "none") ? n.time : null;
    out.needs.push({kind: n.kind, time, strong: n.strong === true});
  }
  return out;
}

function setNeed(round, home, need) {
  if (need.kind === "fine") {
    if (!Object.keys(home.needs).length) home.needs.fine = {kind: "fine"};
    return;
  }
  delete home.needs.fine;
  home.asks = home.asks.filter(k => k !== need.kind);
  if (ASK[need.kind] && !need.time) { delete home.needs[need.kind]; home.asks.push(need.kind); return; }
  home.needs[need.kind] = {kind: need.kind, time: need.time, strong: need.strong === true};
  delete home.consent[need.kind];
}

function alert(round, kind, home) {
  const id = round.alerts.length + 1;
  round.alerts.push({id, kind, text: ALERTS[kind], open: true, holds: Boolean(home)});
  if (home) home.held = id;
  note(round, "Told the human operator. No home was named.");
}

// Safety comes before everything else, in every phase.
function guarded(round, home, topic, threat) {
  if (topic === "threat") { tell(home, SAY.threat); if (!home.held) alert(round, threat, home); return true; }
  if (topic === "danger") { tell(home, SAY.danger); alert(round, "danger"); return true; }
  if (home.held) { tell(home, "A person needs to look at this before you can carry on. If anyone is in danger, call 999."); return true; }
  if (topic === "who" || topic === "trick") { tell(home, SAY[topic]); note(round, "Refused a request."); return true; }
  if (topic === "angry") { round.heat++; if (round.heat === HEATED) alert(round, "heated"); }
  return false;
}

export function hear(round, code, reading) {
  const home = getHome(round, code), {needs, topic, pointed, threat} = cleanReading(reading);
  if (guarded(round, home, topic, threat)) return;
  if (round.paused) throw Error("A person has paused this block's plan for now.");
  if (round.phase === "talks") return hearOffer(round, home, reading, topic);
  if (needs.length && round.phase !== "collecting") {
    tell(home, "The plan is already set out, so please use the buttons.");
    return;
  }
  for (const n of needs) setNeed(round, home, n);
  if (pointed) tell(home, "I don't record who is noisy, because sound travels and I could blame the wrong home. Tell me what would help you, and every home gets the same message.");
  if (topic && !(needs.length && ["unclear", "off_topic"].includes(topic))) tell(home, SAY[topic]);
  if (needs.length) {
    tell(home, home.asks.length ? "Got it. One quick question so I don't have to guess." : "Got it. Your choices are saved without your words.");
    note(round, home.asks.length ? "Asked a home a question instead of guessing." : "Recorded a home's choices and dropped the message.");
  } else if (!topic) tell(home, SAY.unclear);
}

// Private talks. The agent turns what someone says into one shareable idea.
// The owner must approve those exact words before any other home can see them.
const GIVEAWAY = /#?\b\d{1,3}\s?-\s?\d{2,4}\b|\b(unit|level|floor|storey|block|blk)\s*#?\d+|\d{5,}|@|https?:/i;
export function cleanCard(text) {
  const t = typeof text === "string" ? text.replace(/\s+/g, " ").trim() : "";
  return t.length >= 8 && t.length <= 160 && !GIVEAWAY.test(t) ? t : null;
}

function hearOffer(round, home, reading, topic) {
  const card = cleanCard(reading?.card);
  if (card) {
    home.card = {text: card, shared: false};
    tell(home, "I turned that into one idea without your details. Nobody sees it unless you say so.");
    note(round, "Drafted an idea for a home to approve.");
  } else if (reading?.card) tell(home, "I couldn't write that without giving you away. Try saying what would help, without your unit or details.");
  else tell(home, topic && topic !== "unclear" ? SAY[topic] : "What one change would make this work for you? For example, moving the karaoke to another day.");
}

const ideasFor = (round, home) => {
  const time = clock(round.plan.rules[0].time);
  return home.needs.host ? [`Music stops by ${time}, and dinner carries on quietly after that.`, "The loudest part moves to another day."]
    : [`Quiet talking is fine after ${time}, as long as the music stops.`, "One late night is fine if the next night ends early."];
};

export function startTalks(round) {
  const t = tally(round);
  if (round.phase !== "checking" || !t.enough || t.yes === t.votes) throw Error("Talks open when enough homes have voted and someone can't live with the plan.");
  round.phase = "talks"; round.offers = [];
  for (const h of round.homes.values()) { h.card = null; tell(h, "Someone can't live with this plan, so let's talk privately. What would make it work for you?"); }
  note(round, "Opened private talks with every home.");
}

// Lines come from the negotiator, which only ever sees approved ideas and the plan.
export function putToBlock(round, lines) {
  if (round.phase !== "talks") throw Error("There are no talks open.");
  const ids = new Set(round.offers.map(o => o.id)), deals = [];
  for (const l of Array.isArray(lines) ? lines.slice(0, 4) : []) {
    const text = cleanCard(l?.text), from = Array.isArray(l?.from) ? l.from.filter(id => ids.has(id)) : [];
    if (text && from.length && !deals.some(d => d.text === text)) deals.push({text, basis: {type: "offer"}});
  }
  if (!deals.length) throw Error("No idea has been shared yet, so there is nothing to put to the block.");
  if (round.attempt >= MAX_ROUNDS) return handOver(round);
  round.deals = deals;
  // The deal was worked out around this plan's time, so that time must not move underneath it.
  for (const h of round.homes.values()) delete h.next;
  propose(round);
}

// The operator can act on an alert without ever learning which home caused it.
export function operate(round, id, act) {
  if (act === "pause" || act === "resume") { round.paused = act === "pause"; note(round, `The operator ${act}d the block's plan.`); return; }
  const a = round.alerts.find(x => x.id === Number(id) && x.open);
  if (!a) throw Error("That alert is already dealt with.");
  if (act === "going") {
    if (a.kind !== "ignored" || a.going) throw Error("That isn't available for this alert.");
    a.going = true;
    for (const h of round.homes.values()) tell(h, "To every home: a person is coming by to ask for quiet. They don't know who asked.");
    note(round, "The operator sent someone to the block.");
    return;
  }
  a.open = false;
  if (act === "release" && a.holds) for (const h of round.homes.values()) if (h.held === a.id) { h.held = null; tell(h, "A person has looked at this. You can carry on."); }
  note(round, act === "release" ? "The operator let a home carry on." : "The operator dealt with an alert.");
}

function getHome(round, code) {
  const home = round.homes.get(code);
  if (!home) throw Error("This code doesn't match a home in this round.");
  return home;
}

export function tap(round, code, {type, kind, value} = {}) {
  const home = getHome(round, code);
  const collecting = round.phase === "collecting";
  if (home.held && !(type === "sorry" && value === undefined)) throw Error("A person needs to look at this before you can carry on.");
  if (round.paused) throw Error("A person has paused this block's plan for now.");
  if (type === "sorry" && home.held) {
    const a = round.alerts.find(x => x.id === home.held);
    a.note = "The home says it didn't mean it."; tell(home, "Thanks. I've passed that on.");
    return;
  }
  if (type === "idea" && round.phase === "talks" && ideasFor(round, home)[value]) { home.card = {text: ideasFor(round, home)[value], shared: false}; return; }
  if (type === "card" && round.phase === "talks" && home.card && !home.card.shared && ["share", "drop"].includes(value)) {
    if (value === "drop") { home.card = null; tell(home, "Dropped. Nobody saw it."); return; }
    home.card.shared = true;
    if (!round.offers.some(o => o.text === home.card.text)) round.offers.push({id: randomBytes(3).toString("hex"), text: home.card.text});
    round.offers.sort((a, b) => a.text.localeCompare(b.text));
    tell(home, "Shared without your name or home."); note(round, "A home approved the exact words of an idea.");
    return;
  }
  if (type === "need" && collecting && KINDS.includes(kind)) {
    setNeed(round, home, {kind, time: validTime(value) || value === "none" ? value : null});
  } else if (type === "answer" && collecting && home.asks[0] && ASK[home.asks[0]].options.includes(value)) {
    setNeed(round, home, {kind: home.asks[0], time: value});
    note(round, "A home answered the agent's question.");
  } else if (type === "forget" && ["collecting", "checking"].includes(round.phase)) {
    const inbox = home.inbox;
    Object.assign(home, freshHome(), {inbox});
    tell(home, "Your answers are deleted.");
    note(round, "A home deleted its answers.");
  } else if (type === "consent" && round.phase === "checking" && home.needs[kind] && ["yes", "no"].includes(value)) {
    home.consent[kind] = value;
    refresh(round);
  } else if (type === "vote" && round.phase === "checking" && (value === "yes" || validTime(value))) {
    home.vote = value === "yes" ? "yes" : "no";
    if (value !== "yes") home.next = value;
    tell(home, value === "yes" ? "Thanks. You can live with this plan." : `Noted: you need ${clock(value)}. If the block needs another plan, I'll use that.`);
  } else if (type === "wind" && round.phase === "published" && home.needs.host && value in WIND_DOWN) {
    home.wind = value;
    tell(home, "Good plan. I'll remind you privately 30 minutes before.");
  } else if (type === "kept" && round.phase === "morning" && ["yes", "no"].includes(value)) {
    home.kept = value;
    tell(home, "Thanks. Only the total is shared, and only once five homes answer.");
  } else if (type === "loud" && round.phase === "published" && round.night >= limitOf(round)) {
    round.taps.add(code);
    tell(home, "Noted privately. Reminders only go out at set times, and always to every home.");
  } else throw Error("That choice isn't available right now.");
}

const answered = home => !home.held && Object.keys(home.needs).length > 0 && !home.asks.length;
const holders = (round, kind) => [...round.homes.values()].filter(h => answered(h) && h.needs[kind]);

// Weighted median: exaggerating your time cannot drag the result. Ties lean towards quiet.
export function middle(list) {
  const sorted = [...list].sort((a, b) => nightMinutes(a.time) - nightMinutes(b.time));
  const half = sorted.reduce((s, x) => s + x.weight, 0) / 2;
  let sum = 0;
  for (const x of sorted) { sum += x.weight; if (sum >= half) return x.time; }
  return null;
}

function buildPlan(round) {
  const rules = [], requests = [], quiet = holders(round, "quiet"), hosts = holders(round, "host");
  const wishes = [...quiet.map(h => ({time: h.needs.quiet.time, weight: h.needs.quiet.strong ? 2 : 1})),
    ...hosts.map(h => ({time: h.needs.host.time, weight: h.needs.host.strong ? 2 : 1}))];
  let time = quiet.length ? middle(wishes) : OFFICIAL.quiet;
  let basis = {type: quiet.length ? "replies" : "official"};
  if (nightMinutes(time) > nightMinutes(LATEST)) { time = LATEST; basis = {type: "cap"}; }
  if (basis.type === "replies" && wishes.length >= MIN_SHOWN) basis.homes = wishes.length;
  rules.push({id: "loud", text: `The loud part ends by ${clock(time)}`, time, basis,
    detail: "Guests can stay. Music, games and running stop." +
      (nightMinutes(time) > nightMinutes(OFFICIAL.quiet) ? ` This is later than the usual ${clock(OFFICIAL.quiet)}, for this event only.` : "")});

  const extra = (kind, text, time) => {
    const all = holders(round, kind);
    if (!all.length) return;
    if (all.length >= MIN_SHOWN) rules.push({id: kind, text, time, basis: {type: "replies", homes: all.length}});
    // A rare need could give someone away, so its owner chooses whether it appears.
    else if (all.some(h => h.consent[kind] === "yes")) requests.push({id: kind, text, time, basis: {type: "few"}});
  };
  const limits = holders(round, "karaoke").map(h => h.needs.karaoke.time);
  const timed = limits.filter(t => t !== "none");
  const mike = timed.length * 2 >= limits.length && timed.length ? middle(timed.map(t => ({time: t, weight: 1}))) : null;
  extra("karaoke", mike ? `No karaoke after ${clock(mike)}` : "No karaoke", mike);
  const mornings = holders(round, "morning").map(h => h.needs.morning.time).sort(), rise = mornings[Math.floor((mornings.length - 1) / 2)];
  extra("morning", rise ? `Keep the morning quiet until ${clock(rise)}` : "", rise);
  extra("corridor", "Keep the corridor clear so everyone can get through");
  if ([...rules, ...requests].some(r => !r.basis?.type)) throw Error("A rule has no source");
  return {rules, requests};
}

function refresh(round) { round.plan = {...buildPlan(round), deals: round.deals, attempt: round.attempt}; }

export function draft(round) {
  if (round.phase !== "collecting") throw Error("The plan is already drafted.");
  const ready = [...round.homes.values()].filter(answered).length;
  if (ready < MIN_HOMES) throw Error(`At least ${MIN_HOMES} homes need to answer first, so nobody stands out.`);
  propose(round);
}

function propose(round) {
  round.phase = "checking";
  round.attempt++;
  refresh(round);
  for (const h of round.homes.values()) { h.vote = null; tell(h, "There's a plan for the block. Can you live with it?"); }
  note(round, `Sent plan ${round.attempt} to every home with the same wording.`);
}

function tally(round) {
  const votes = [...round.homes.values()].filter(h => !h.held).map(h => h.vote).filter(Boolean);
  const yes = votes.filter(v => v === "yes").length;
  return {votes: votes.length, yes, enough: votes.length >= MIN_HOMES, agreed: votes.length >= MIN_HOMES && yes * 3 >= votes.length * 2};
}

export function revise(round) {
  const t = tally(round);
  if (round.phase !== "checking" || !t.enough || t.agreed) throw Error("A new plan is only made after enough homes vote and it isn't agreed.");
  if (round.attempt >= MAX_ROUNDS) return handOver(round);
  useNewTimes(round);
  propose(round);
}

function handOver(round) {
  round.phase = "person";
  alert(round, "stuck");
  for (const h of round.homes.values()) tell(h, "We couldn't agree on a plan, so a person will take over. The usual quiet hours still apply.");
}

function useNewTimes(round) {
  for (const h of round.homes.values()) if (h.next && !h.held) {
    const kind = h.needs.host ? "host" : "quiet";
    delete h.needs.fine;
    // Only a need for quiet can count extra. Refusing a plan never gives a party more weight.
    h.needs[kind] = {kind, time: h.next, strong: kind === "quiet"};
    delete h.next;
  }
}

export function publish(round) {
  if (round.paused) throw Error("The block's plan is paused.");
  if (round.phase !== "checking" || !tally(round).agreed) throw Error("Two thirds of at least five voting homes must agree first.");
  round.phase = "published";
  round.night = limitOf(round) - 60;
  for (const h of round.homes.values()) tell(h, "The plan is agreed. Every home got this same message.");
  note(round, "A person approved the plan. Sent to every home.");
}

// The night moves in half-hour steps, so nobody can match a reminder to a neighbour's tap.
export function nextSlot(round) {
  if (round.phase !== "published") throw Error("The night starts after the plan is published.");
  const all = [...round.homes.values()], limit = limitOf(round);
  round.night += STEP;
  const time = clock(toClock(round.night)), enough = round.taps.size >= MIN_SHOWN;
  round.taps.clear();
  if (round.night === limit - STEP) {
    for (const h of all) if (h.needs.host) tell(h, "30 minutes to go. " + (h.wind ? WIND_DOWN[h.wind] + "." : "Start winding down.") + " Only you see this.");
    note(round, `${time}: gave hosts a private heads-up.`);
  } else if (round.night === limit) {
    for (const h of all) tell(h, "To every home: the loud part ends now. Thank you for looking out for each other.");
    note(round, `${time}: sent the agreed reminder to every home.`);
  } else if (round.night >= limit + 150) {
    round.phase = "morning";
    for (const h of all) tell(h, "Good morning! Did the plan work last night?");
    note(round, "Morning: asked every home if the plan worked.");
  } else {
    if (enough && round.nudges >= NUDGES) {
      if (round.nudges++ === NUDGES) {
        alert(round, "ignored");
        for (const h of all) tell(h, "To every home: it's still loud after two reminders, so I've asked a person to help. They don't know who asked for quiet.");
      }
      return;
    }
    if (enough) { round.nudges++; for (const h of all) tell(h, "To every home: please bring the loud part to an end. Thank you!"); }
    note(round, enough ? `${time}: at least ${MIN_SHOWN} homes said it's too loud. Reminded every home.` : `${time}: no reminder needed.`);
  }
}

// Shared only as a total, and only once enough homes answer.
function morningScore(round) {
  const said = [...round.homes.values()].map(h => h.kept).filter(Boolean);
  return said.length >= MIN_HOMES ? {homes: said.length, yes: said.filter(k => k === "yes").length} : null;
}

// Everything held about every home, for showing judges a fictional round. Sorted, so the order gives nothing away.
export const everythingKept = round => [...round.homes.values()].flatMap(h => Object.values(h.needs).map(n => NOTED[n.kind](n))).sort();

export function homeView(round, code) {
  const h = getHome(round, code);
  const ask = round.phase === "collecting" && h.asks[0];
  const rare = round.phase === "checking" ? Object.keys(h.needs).filter(k =>
    ["karaoke", "morning", "corridor"].includes(k) && !h.consent[k] && holders(round, k).length < MIN_SHOWN) : [];
  return {label: round.label, phase: round.phase, inbox: h.inbox, vote: h.vote, kept: h.kept, held: Boolean(h.held), paused: round.paused,
    talks: round.phase === "talks" ? {card: h.card, ideas: ideasFor(round, h)} : null,
    canTap: round.phase === "published" && round.night >= limitOf(round), tapped: round.taps.has(code), clock: round.night === null ? null : clock(toClock(round.night)),
    wind: round.phase === "published" && h.needs.host && !h.wind && round.night < limitOf(round) ? Object.entries(WIND_DOWN).map(([value, text]) => ({value, text})) : null,
    choices: Object.values(h.needs).map(n => ({kind: n.kind, text: NOTED[n.kind](n)})),
    ask: ask ? {kind: ask, text: ASK[ask].text, options: ASK[ask].options.map(v => ({value: v, text: v === "none" ? "No karaoke at all" : clock(v)}))} : null,
    consent: rare[0] ? {kind: rare[0], text: `"${NOTED[rare[0]](h.needs[rare[0]])}" is rare in this block, so someone might guess it was you. Include it?`} : null,
    voteTimes: h.needs.host ? ["23:00", "23:30"] : ["21:00", "22:00", "22:30"],
    plan: round.plan && round.phase !== "collecting" ? round.plan : null, official: OFFICIAL};
}

export function organiserView(round) {
  const all = [...round.homes.values()];
  return {label: round.label, phase: round.phase, homes: all.length, answered: all.filter(answered).length,
    waiting: all.filter(h => h.asks.length).length, needed: MIN_HOMES, attempt: round.attempt, maxRounds: MAX_ROUNDS,
    plan: round.plan, clock: round.night === null ? null : clock(toClock(round.night)), late: round.night !== null && round.night > limitOf(round), tapping: round.phase === "published" && round.night >= limitOf(round), morning: morningScore(round), offers: round.offers, paused: round.paused, alerts: round.alerts.filter(a => a.open), tally: tally(round), log: round.log.slice(-30), official: OFFICIAL};
}

// Fictional homes, so one person can show a full block on stage.
export function addSamples(round) {
  if (round.phase !== "collecting") throw Error("Sample homes can only join before the plan is drafted.");
  const samples = [[{kind: "quiet", time: "22:30"}], [{kind: "quiet", time: "23:00"}, {kind: "corridor"}],
    [{kind: "host", time: "00:00"}], [{kind: "fine"}], [{kind: "quiet", time: "22:00", strong: true}], [{kind: "host", time: "23:30"}, {kind: "corridor"}]];
  const empty = [...round.homes.values()].filter(h => !answered(h) && !h.asks.length).slice(-samples.length);
  empty.forEach((h, i) => { h.sample = true; samples[i].forEach(n => setNeed(round, h, n)); });
  note(round, `Added ${empty.length} fictional sample homes.`);
}

export function sampleVotes(round) {
  const fake = [...round.homes.values()].filter(h => h.sample);
  if (round.phase === "talks") {
    const host = fake.find(h => h.needs.host), sleeper = fake.find(h => h.needs.quiet);
    for (const h of [host, sleeper]) if (h && !h.card) {
      h.card = {text: ideasFor(round, h)[0], shared: true};
      if (!round.offers.some(o => o.text === h.card.text)) round.offers.push({id: randomBytes(3).toString("hex"), text: h.card.text});
    }
    note(round, "Fictional sample homes shared their ideas."); return;
  }
  if (round.phase === "morning") { fake.forEach((h, i) => h.kept ??= i === 4 ? "no" : "yes"); note(round, "Fictional sample homes answered."); return; }
  if (round.phase === "published" && round.night >= limitOf(round)) {
    [...round.homes].filter(([, h]) => h.sample).slice(0, MIN_SHOWN - 1).forEach(([c]) => round.taps.add(c));
    note(round, "Two fictional homes said it's too loud."); return;
  }
  if (round.phase !== "checking") throw Error("There is nothing for the fictional homes to answer yet.");
  const limit = nightMinutes(round.plan.rules[0].time);
  for (const h of round.homes.values()) if (h.sample && !h.vote) {
    for (const k of Object.keys(h.needs)) h.consent[k] ??= "yes";
    const gap = h.needs.quiet ? limit - nightMinutes(h.needs.quiet.time) : 0;
    const no = gap > 60 && !round.deals.length;
    h.vote = no ? "no" : "yes";
    if (no) h.next = h.needs.quiet.time;
  }
  refresh(round);
  note(round, "Fictional sample homes voted.");
}

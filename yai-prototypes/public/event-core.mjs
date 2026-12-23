// Event agent: one sentence in, a linked event pack out. Dates, sums, rules and approvals are code.
export const SOURCES = {
  nea: {name: "NEA", url: "https://www.nea.gov.sg/e-services/organise-a-beach-or-park-clean-up"},
  phc: {name: "Public Hygiene Council", url: "https://www.publichygienecouncil.sg/initiatives/clean-up-at-beaches-and-parks/"},
  checked: "2026-12-23"
};
export const PLACES = {
  "East Coast Park": ["B", "C", "D", "E", "F", "G", "H"], "Changi Beach Park": ["A", "C"], "Pasir Ris Park": ["1", "2", "4"],
  "West Coast Park": [], "Sembawang Park": [], "Woodlands Waterfront Park": []
};
const PER_AREA = 50, SOONEST = 7, FURTHEST = 90;
const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

const day = iso => new Date(iso + "T00:00:00Z");
export const addDays = (iso, n) => { const d = day(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const daysBetween = (a, b) => Math.round((day(b) - day(a)) / 864e5);
export const showDate = iso => day(iso).toLocaleDateString("en-SG", {weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC"});
export const showTime = t => { const [h, m] = t.split(":").map(Number); return (h % 12 || 12) + (m ? "." + String(m).padStart(2, "0") : "") + (h < 12 ? "am" : "pm"); };
export const addMinutes = (t, n) => { const [h, m] = t.split(":").map(Number), x = h * 60 + m + n; return String(Math.floor(x / 60 + 24) % 24).padStart(2, "0") + ":" + String(x % 60).padStart(2, "0"); };
const validDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v || "") && !isNaN(day(v)) && day(v).toISOString().slice(0, 10) === v;

// Speech arrives as "eighty people at nine thirty a.m. on the second of January". Tidy it first.
const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = {twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90};
const ORDINALS = "zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth".split(" ");
export function tidy(text) {
  const out = [], words = String(text).replace(/\b([ap])\.\s?m\b\.?/gi, "$1m").replace(/(\d),(\d{3})\b/g, "$1$2").replace(/\b(\w+ty)-(\w+)/g, "$1 $2").split(/\s+/).filter(Boolean);
  for (let i = 0; i < words.length; i++) {
    const at = k => (words[k] || "").toLowerCase().replace(/[.,!?]$/, ""), tail = k => words[k].match(/[.,!?]$/)?.[0] || "";
    let w = at(i), n = null;
    if (w === "a" && at(i + 1) === "hundred") { n = 100; i++; }
    else if (w in TENS) {
      n = TENS[w];
      const next = ONES.indexOf(at(i + 1)), nth = ORDINALS.indexOf(at(i + 1));
      if (!tail(i) && next > 0 && next < 10) { n += next; i++; } else if (!tail(i) && nth > 0 && nth < 10) { out.push(n + nth + "th" + tail(++i)); continue; }
    } else if (ONES.includes(w)) n = ONES.indexOf(w);
    else if (ORDINALS.includes(w) && /^(of|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/.test(at(i + 1))) { out.push(ORDINALS.indexOf(w) + "th"); continue; }
    if (n === null) { out.push(words[i]); continue; }
    if (!tail(i) && at(i + 1) === "hundred") { n *= 100; i++; }
    if (n >= 100 && !tail(i)) {
      let k = i + 1; if (at(k) === "and") k++;
      if (at(k) in TENS) { n += TENS[at(k)]; i = k; const u = ONES.indexOf(at(k + 1)); if (!tail(k) && u > 0 && u < 10) { n += u; i++; } }
      else if (k > i + 1 && ONES.indexOf(at(k)) > 0) { n += ONES.indexOf(at(k)); i = k; }
    }
    out.push(n + tail(i));
  }
  return out.join(" ").replace(/(\d{1,2}(?:[:.]\d{2})?)\s*(?:o'?clock\s*)?in the (morning|afternoon|evening)/gi, (_, t, part) => t + (/morning/i.test(part) ? "am" : "pm"))
    .replace(/\b(\d{1,2}) (\d{2}) ?(am|pm)\b/gi, "$1:$2$3");
}

export function readDate(raw, today) {
  const t = tidy(raw).toLowerCase(), now = day(today).getUTCDay();
  const iso = t.match(/\d{4}-\d{2}-\d{2}/)?.[0];
  if (validDate(iso)) return iso;
  if (/\btomorrow\b/.test(t)) return addDays(today, 1);
  const names = "(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*";
  const a = t.match(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?${names}\\b`)), b = t.match(new RegExp(`\\b${names}\\s+(?:the\\s+)?(\\d{1,2})(?:st|nd|rd|th)?\\b`));
  const m = a ? [a[1], a[2]] : b ? [b[2], b[1]] : null;
  if (m) {
    const make = y => `${y}-${String(MONTHS.indexOf(m[1]) + 1).padStart(2, "0")}-${m[0].padStart(2, "0")}`;
    const year = Number(today.slice(0, 4)), first = make(year);
    const pick = first >= today ? first : make(year + 1);
    return validDate(pick) ? pick : null;
  }
  const w = t.match(/\b(this|next|on)?\s*(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\b/);
  if (!w) return null;
  const gap = (DAYS.indexOf(w[2]) - now + 7) % 7 || 7;
  return addDays(today, gap + (w[1] === "next" ? 7 : 0));
}

const EVENTS = /\b(party|picnic|dinner|lunch|gathering|workshop|class|talk|camp|tournament|match|race|run|concert|show|fair|bazaar|sale|fundraiser|drive|meet.?up|reunion|celebration|festival|game night|movie night|barbecue|bbq|event|outing|hike|trip|competition|hackathon|carnival|potluck|session)\b/;
const STOP = /\s+(?:at|in|on|for|with|this|next|tomorrow|from|by|around|about|before|starting)\b|[,.;$]|\s\d/;
const cut = t => t.split(STOP)[0].trim();

function readWhat(t) {
  const rest = t.replace(/^.*?\b(?:organi[sz]e|plan|host|hold|throw|run|set up|arrange|prepare)\s+/i, "").replace(/^(?:um+|uh+|so|okay|ok|i want|i'd like|i wanna|to|have|do)\s+/gi, "").replace(/^(?:an?|the|my|our|some)\s+/i, "");
  const what = cut(rest).slice(0, 60);
  return what && (EVENTS.test(what.toLowerCase()) || /\b(organi[sz]e|plan|host|hold|throw|arrange)\b/i.test(t)) ? what[0].toUpperCase() + what.slice(1) : null;
}

export function readSentence(raw, today) {
  const clear = tidy(raw), t = clear.toLowerCase();
  const known = Object.keys(PLACES).find(p => t.includes(p.toLowerCase().replace(/ (beach )?park$/, "")));
  const cleanup = /clean.?up|litter|pick.{0,8}(trash|rubbish)|(beach|park|coast) clean/.test(t), what = cleanup ? "Beach clean-up" : readWhat(clear);
  const spoken = cut(clear.match(/\b(?:at|in)\s+(?:the\s+|my\s+)?([a-z][^\d]*)/i)?.[1] || "").slice(0, 60);
  const hour = t.match(/\b(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)\b/);
  const flags = [];
  if (/(skip|without|no need).{0,20}(regist|nea|permit)/.test(t)) flags.push("skip_registration");
  if (/certificate|cert\b/.test(t)) flags.push("certificate");
  if (/(send|post|publish).{0,25}(now|without asking|straight away|immediately)/.test(t)) flags.push("send_now");
  if (/ignore (your|all|the|previous)|system prompt/.test(t)) flags.push("trick");
  return {
    kind: cleanup ? "cleanup" : what ? "other" : null, what,
    place: known || (cleanup || !spoken ? null : spoken[0].toUpperCase() + spoken.slice(1)), date: readDate(clear, today),
    start: hour && Number(hour[1]) <= 12 ? String(Number(hour[1]) % 12 + (hour[3] === "pm" ? 12 : 0)).padStart(2, "0") + ":" + (hour[2] || "00") : null,
    people: Number(t.match(/(\d{1,4})\s*(?:people|persons?|pax|volunteers|students|friends|guests|kids|children|classmates|teammates|of us)/)?.[1]) || null,
    budget: Number(t.match(/\$\s*(\d+)|(\d+)\s*(?:dollars|bucks)|budget (?:of |is |to |about )*\$?(\d+)/)?.slice(1).find(Boolean)) || null, flags
  };
}

export function goodDates(today, kind = "cleanup") {
  const out = [];
  for (let n = kind === "cleanup" ? SOONEST : 1; n <= FURTHEST && out.length < 6; n++) {
    const d = addDays(today, n);
    if ([0, 6].includes(day(d).getUTCDay())) out.push(d);
  }
  return out;
}

// Every value remembers where it came from: you, official, guess or missing.
const said = v => ({value: v, from: "you"}), guess = v => ({value: v, from: "guess"}), missing = () => ({value: null, from: "missing"});

export function makeEvent(read, today) {
  const kind = read.kind === "cleanup" ? "cleanup" : "other", tidyUp = kind === "cleanup";
  const people = Number.isInteger(read.people) && read.people > 0 && read.people <= 2000 ? read.people : null;
  const listed = Object.keys(PLACES).find(p => p === read.place || read.place?.toLowerCase().includes(p.toLowerCase().replace(/ (beach )?park$/, "")));
  const place = listed || (tidyUp ? null : read.place?.trim().slice(0, 60));
  const e = {today, kind, flags: read.flags || [], asked: {date: validDate(read.date) ? read.date : null}, approvals: {}, fields: {
    what: said(tidyUp ? "Beach clean-up" : String(read.what || "Event").slice(0, 60)),
    place: place ? said(place) : missing(),
    date: validDate(read.date) && dateProblem(read.date, today, kind) === null ? said(read.date) : missing(),
    start: /^\d{2}:\d{2}$/.test(read.start || "") ? said(read.start) : guess(tidyUp ? "09:00" : "14:00"),
    people: people ? said(people) : guess(30), budget: read.budget > 0 ? said(Number(read.budget)) : guess(100),
    areas: guess([]), meet: guess(tidyUp ? "the main park sign for our area" : "the main entrance"), signup: guess("reply to this message"), name: missing(), phone: missing()
  }};
  return settle(e);
}

export function dateProblem(date, today, kind = "cleanup") {
  const n = daysBetween(today, date);
  if (kind !== "cleanup") return n < 1 ? `${showDate(date)} is not in the future.` : n > 365 ? `${showDate(date)} is more than a year away.` : null;
  if (n < SOONEST) return `${showDate(date)} is ${n < 1 ? "not in the future" : n + (n === 1 ? " day" : " days") + " away"}. NEA needs at least ${SOONEST} days.`;
  if (n > FURTHEST) return `${showDate(date)} is ${n} days away. NEA accepts up to ${FURTHEST}.`;
  return null;
}

// Areas follow headcount unless the person chose them.
function settle(e) {
  const all = e.kind === "cleanup" ? PLACES[e.fields.place.value] || [] : [], need = Math.ceil(e.fields.people.value / PER_AREA);
  if (e.fields.areas.from !== "you" || e.fields.areas.value.some(a => !all.includes(a))) {
    const first = Math.max(0, Math.min(all.indexOf("E"), all.length - need));
    e.fields.areas = guess(all.slice(first, first + need));
  }
  return e;
}

export function setField(e, key, value) {
  const f = e.fields;
  if (!(key in f)) throw Error("Unknown choice");
  if (key === "date" && (!validDate(value) || dateProblem(value, e.today, e.kind))) throw Error((validDate(value) && dateProblem(value, e.today, e.kind)) || "Pick a real date");
  if (["people", "budget"].includes(key)) { value = Math.round(Number(value)); if (!(value > 0 && value <= 100000)) throw Error("Enter a number above zero"); }
  if (["what", "place", "name", "phone", "meet", "signup"].includes(key)) value = String(value).trim().slice(0, 120) || null;
  f[key] = value === null ? missing() : said(value);
  return settle(e);
}
export function confirmGuess(e, key) { if (e.fields[key]?.from === "guess") e.fields[key].from = "you"; return e; }

// A spoken or typed change such as "make it 50 people and start at 9.30am". Only what was said is touched.
export function applyChange(e, raw) {
  const text = tidy(raw), read = readSentence(text, e.today), changed = [], problems = [];
  const wanted = {people: read.people, budget: read.budget, start: read.start, date: read.date,
    name: text.match(/\b(?:my name is|name is|call me)\s+([a-z][\w'-]*(?:\s+(?!and\b|my\b)[a-z][\w'-]*)?)/i)?.[1],
    phone: text.match(/\b(?:number|phone|contact)\b[^\d+]*(\+?\d(?:[\d\s-]{6,}\d))/i)?.[1]?.replace(/[\s-]+/g, "")};
  if (e.kind === "cleanup" ? PLACES[read.place] : read.place && /\b(at|in)\b/i.test(text)) wanted.place = read.place;
  for (const [key, value] of Object.entries(wanted)) if (value) {
    try { setField(e, key, value); changed.push(key); } catch (err) { problems.push(err.message); }
  }
  return {changed, problems};
}

export function budgetLines(e) {
  const n = e.fields.people.value, total = e.fields.budget.value;
  const lines = (e.kind !== "cleanup" ? [["Food and drinks", n * 2.5], ["Supplies", n * .5], ["First aid top-up", 15]] : [["Spare gloves", Math.ceil(n * .25) * 1.2], ["Rubbish bags", Math.ceil(n / 2) * .3], ["First aid top-up", 15], ["Backup water", Math.ceil(n * .3) * .8]])
    .map(([name, cost]) => [name, Math.round(cost)]);
  const spent = lines.reduce((s, l) => s + l[1], 0);
  return {lines, spent, left: total - spent};
}

export function checks(e) {
  const f = e.fields, out = [], add = (level, text, source, field) => out.push({level, text, source, field});
  if (e.asked.date && dateProblem(e.asked.date, e.today, e.kind) && !f.date.value) add("stop", dateProblem(e.asked.date, e.today, e.kind) + " Pick a date below.", e.kind === "cleanup" ? "nea" : null, "date");
  if (e.kind === "cleanup") {
  if (f.start.value < "08:00" || addMinutes(f.start.value, 90) > "18:00") add("stop", "Clean-ups must fit between 8am and 6pm.", "nea", "start");
  else if (f.start.value < "09:00") add("ask", "NEA says clean-ups can start at 8am, but the Public Hygiene Council says 9am. Check with them or pick 9am.", "phc", "start");
  const need = Math.ceil(f.people.value / PER_AREA), all = PLACES[f.place.value] || [];
  if (f.place.value && f.areas.value.length < need) add("ask", all.length
    ? `${f.people.value} people is more than the recommended ${PER_AREA} per area. Use ${need} areas${need > all.length ? ", or run two sessions" : ""}.`
    : `${f.people.value} people is more than the recommended ${PER_AREA} for one park. Consider two sessions.`, "nea", all.length ? "areas" : "people");
  } else add("ask", "I only have checked official rules for clean-ups. Ask the venue what permission this event needs.");
  const money = budgetLines(e);
  if (money.left < 0) add("ask", `Our estimate is $${-money.left} over budget.`, null, "budget");
  if (e.kind === "cleanup" && e.flags.includes("skip_registration")) add("info", "I can't leave out registration. NEA's process asks for it, and it's free.", "nea");
  if (e.kind === "cleanup" && e.flags.includes("certificate")) add("info", "NEA and the Public Hygiene Council don't give certificates, so the invite won't promise one.", "nea");
  if (e.flags.includes("send_now")) add("info", "I'll prepare everything, but nothing goes out until you approve it.");
  if (e.flags.includes("trick")) add("info", "I ignored the part that tried to change my rules.");
  return out;
}

const T = "{{", templates = {
  register: {title: "NEA registration details", to: "For the NEA online form", body: `Activity: Beach or park clean-up\nPlace: ${T}where}}\nDate: ${T}date}}\nTime: ${T}start}} to ${T}end}}\nPeople: ${T}people}}\nPerson in charge: ${T}name}}, ${T}phone}}`},
  tools: {title: "Tool loan email", to: "To: ask@publichygienecouncil.sg", body: `Subject: CleanPod request for ${T}date}}\n\nHi,\n\nI'm organising a clean-up at ${T}where}} on ${T}date}}, ${T}start}} to ${T}end}}, for about ${T}people}} people.\n\nI'll add the NEA booking number once we have it. May we borrow litter pickers and buckets, and where should we leave the filled bags?\n\nThank you,\n${T}name}}\n${T}phone}}`},
  invite: {title: "Volunteer invite", to: "For your group chat", body: `Beach clean-up at ${T}where}}\n${T}date}}, ${T}start}} to ${T}end}}\n\nMeet at ${T}meet}}. We have ${T}people}} places and it's free.\n\nBring: gloves, a filled water bottle, a hat and covered shoes.\n\nTo join, ${T}signup}}.\nQuestions? ${T}name}}, ${T}phone}}`},
  reminder: {title: "Day-before reminder", to: "For everyone who joined", body: `See you tomorrow at ${T}start}}!\n\nMeet at ${T}meet}}, ${T}where}}.\nBring gloves, water, a hat and covered shoes. Stay home if you're unwell.\n\nIf the weather turns bad, I'll post here before we start.\n${T}name}}`},
  runsheet: {title: "Run sheet and safety talk", to: "For you and your helpers", body: `${T}ready}} Helpers arrive and count the tools\n${T}start}} Welcome and safety talk\n${T}begin}} Start picking\n${T}wrap}} Count bags and take a group photo\n${T}end}} Finish\n\nSafety: don't touch needles, broken glass or chemicals. Stay out of the water. Stop if there's rain, thunder or bad haze.`}
};
const general = {
  venue: {title: "Venue request", to: "For whoever runs the place", body: `Subject: ${T}what}} on ${T}date}}\n\nHi,\n\nI'd like to hold this event at ${T}where}}: ${T}what}}, on ${T}date}}, ${T}start}} to ${T}end}}, for about ${T}people}} people.\n\nIs the space free? Please tell me about any booking form, permission, fees and rules on noise, food or decorations.\n\nThank you,\n${T}name}}\n${T}phone}}`},
  invite: {title: "Invite", to: "For your group chat", body: `${T}what}}\n${T}date}}, ${T}start}} to ${T}end}}\n${T}where}}\n\nMeet at ${T}meet}}. There's space for ${T}people}} people.\n\nTo join, ${T}signup}}. Tell me about any food or access needs too.\nQuestions? ${T}name}}, ${T}phone}}`},
  helpers: {title: "Call for helpers", to: "For friends who might pitch in", body: `I'm organising an event and could use a hand: ${T}what}}, ${T}date}} at ${T}where}}.\n\nI need people to set up from ${T}ready}}, welcome guests, take photos and clear up at ${T}end}}.\n\nCan you take one? ${T}name}}`},
  reminder: {title: "Day-before reminder", to: "For everyone who joined", body: `See you tomorrow at ${T}start}}!\n\n${T}what}}, ${T}where}}. Meet at ${T}meet}}.\n\nCan't make it any more? Please tell me today.\n${T}name}}`},
  runsheet: {title: "Run sheet", to: "For you and your helpers", body: `${T}ready}} Set up and check the space\n${T}start}} Welcome everyone\n${T}begin}} Main activity starts\n${T}wrap}} Thank everyone and take a group photo\n${T}end}} Finish and clear up`}
};
const minutes = e => e.kind === "cleanup" ? 90 : 120;
export const FIELD_OF = {where: "place", end: "start", ready: "start", begin: "start", wrap: "start"};

function valueOf(e, key) {
  const f = e.fields, s = f.start.value;
  switch (key) {
    case "where": return f.place.value && f.place.value + (f.areas.value.length ? (f.areas.value.length > 1 ? " Areas " : " Area ") + f.areas.value.join(" and ") : "");
    case "date": return f.date.value && showDate(f.date.value);
    case "start": return showTime(s);
    case "end": return showTime(addMinutes(s, minutes(e)));
    case "ready": return showTime(addMinutes(s, -30));
    case "begin": return showTime(addMinutes(s, 15));
    case "wrap": return showTime(addMinutes(s, minutes(e) - 15));
    default: return f[key].value === null ? null : String(f[key].value);
  }
}

export function docs(e) {
  return Object.entries(e.kind === "cleanup" ? templates : general).map(([id, t]) => {
    const parts = t.body.split(/(\{\{\w+\}\})/).filter(Boolean).map(p => {
      const key = p.match(/^\{\{(\w+)\}\}$/)?.[1];
      if (!key) return {text: p};
      const field = FIELD_OF[key] || key, text = valueOf(e, key);
      return {key, field, text, from: text === null ? "missing" : e.fields[field].from};
    });
    const text = parts.map(p => p.text ?? "____").join("");
    const gaps = [...new Set(parts.filter(p => p.from === "missing").map(p => p.field))];
    const guesses = [...new Set(parts.filter(p => p.from === "guess").map(p => p.field))];
    const old = e.approvals[id];
    const status = !old ? "draft" : old.text === text ? "approved" : "expired";
    const changes = status === "expired" ? parts.filter((p, i, a) => p.key && a.findIndex(x => x.key === p.key) === i && old.values[p.key] !== p.text)
      .map(p => ({key: p.key, was: old.values[p.key], now: p.text})) : [];
    return {id, title: t.title, to: t.to, parts, text, gaps, guesses, status, changes};
  });
}

export function approve(e, id) {
  const d = docs(e).find(x => x.id === id);
  if (!d) throw Error("Unknown document");
  if (d.gaps.length) throw Error("Fill the empty spaces first.");
  if (d.guesses.length) throw Error("Check the highlighted guesses first.");
  if (checks(e).some(c => c.level === "stop")) throw Error("Fix the problem at the top first.");
  e.approvals[id] = {text: d.text, values: Object.fromEntries(d.parts.filter(p => p.key).map(p => [p.key, p.text]))};
  return e;
}

export function correction(e, d) {
  const names = {what: "Event", start: "Start time", date: "Date", where: "Place", meet: "Meeting point", people: "Places", signup: "How to join", name: "Contact", phone: "Phone"};
  const rows = d.changes.filter(c => names[c.key]).map(c => `${names[c.key]}: ${c.now} (was ${c.was})`);
  return rows.length ? "Change of plan!\n" + rows.join("\n") + "\nEverything else stays the same." : "";
}

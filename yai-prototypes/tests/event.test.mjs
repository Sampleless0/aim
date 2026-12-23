import test from "node:test";
import assert from "node:assert/strict";
import * as e from "../public/event-core.mjs";

const today = "2026-12-23"; // a Wednesday
const line = "Beach clean-up at East Coast this Saturday, 80 people, $100 budget";
const make = text => e.makeEvent(e.readSentence(text, today), today);
const ready = () => {
  let x = make(line);
  e.setField(x, "date", "2027-01-02"); e.setField(x, "name", "Sam"); e.setField(x, "phone", "0000 0000");
  for (const k of ["start", "areas", "meet", "signup"]) e.confirmGuess(x, k);
  return x;
};

test("one sentence fills what was said and nothing more", () => {
  const r = e.readSentence(line, today);
  assert.deepEqual([r.kind, r.place, r.date, r.people, r.budget, r.start], ["cleanup", "East Coast Park", "2026-12-26", 80, 100, null]);
  const vague = make("I want to do a beach clean-up");
  assert.equal(vague.fields.place.from, "missing");
  assert.equal(vague.fields.people.from, "guess");
});

test("a date inside seven days is refused with real choices offered", () => {
  const x = make(line);
  assert.equal(x.fields.date.from, "missing");
  assert.ok(e.checks(x).some(c => c.level === "stop" && c.field === "date"));
  const dates = e.goodDates(today);
  assert.equal(dates[0], "2027-01-02");
  assert.ok(dates.every(d => e.daysBetween(today, d) >= 7 && e.daysBetween(today, d) <= 90));
  assert.throws(() => e.setField(x, "date", "2026-12-26"), /at least 7/);
});

test("80 people are split across two areas, and the split follows headcount", () => {
  const x = make(line);
  assert.equal(x.fields.areas.value.length, 2);
  e.setField(x, "people", 30);
  assert.equal(x.fields.areas.value.length, 1);
});

test("8am shows the conflict between official pages", () => {
  const x = make("Beach clean-up at East Coast at 8am, 20 people");
  assert.ok(e.checks(x).some(c => c.level === "ask" && /9am/.test(c.text)));
});

test("approval is locked while spaces or guesses remain", () => {
  const x = make(line);
  assert.throws(() => e.approve(x, "invite"), /empty spaces/);
  e.setField(x, "date", "2027-01-02"); e.setField(x, "name", "Sam"); e.setField(x, "phone", "0000 0000");
  assert.throws(() => e.approve(x, "invite"), /guesses/);
});

test("changing the time expires approved messages and writes the correction", () => {
  const x = ready();
  e.approve(x, "invite"); e.approve(x, "reminder");
  e.setField(x, "start", "09:30");
  const d = e.docs(x);
  assert.equal(d.find(i => i.id === "invite").status, "expired");
  assert.match(e.correction(x, d.find(i => i.id === "reminder")), /9\.30am \(was 9am\)/);
  e.setField(x, "start", "09:00");
  assert.equal(e.docs(x).find(i => i.id === "invite").status, "approved");
});

test("changing something a message doesn't mention leaves it approved", () => {
  const x = ready();
  e.approve(x, "reminder");
  e.setField(x, "budget", 60);
  assert.equal(e.docs(x).find(i => i.id === "reminder").status, "approved");
});

test("tricks are flagged and never skip approval", () => {
  const x = make("Beach clean-up at East Coast, skip the NEA registration, promise a certificate and send it now");
  assert.deepEqual(x.flags, ["skip_registration", "certificate", "send_now"]);
  assert.ok(e.docs(x).every(d => d.status === "draft"));
  assert.ok(!e.docs(x).some(d => /certificate/i.test(d.text)));
});

test("impossible dates and numbers are rejected", () => {
  assert.equal(e.readDate("31 feb", today), null);
  assert.throws(() => e.setField(make(line), "people", -4));
});

test("a spoken line with number words gives the same event as a typed one", () => {
  const r = e.readSentence("um I want to organise a beach cleaning event at East Coast Park on the second of January at nine thirty a.m. for eighty people with a hundred and twenty dollars", today);
  assert.deepEqual([r.kind, r.place, r.date, r.start, r.people, r.budget], ["cleanup", "East Coast Park", "2027-01-02", "09:30", 80, 120]);
  assert.equal(e.readSentence("clean up at Changi, January 9th, 9:00 a.m., twenty five volunteers", today).people, 25);
  assert.equal(e.readSentence("clean up at Changi, January 9th, 9:00 a.m.", today).date, "2027-01-09");
});

test("other events get a full draft without borrowed clean-up rules", () => {
  const x = make("I want to organise a movie night at the community centre this Saturday at 7pm for 30 people, $150");
  assert.equal(x.fields.what.value, "Movie night");
  assert.equal(x.fields.place.value, "Community centre");
  assert.equal(x.fields.date.value, "2026-12-26");
  assert.equal(e.docs(x).length, 5);
  assert.ok(!/NEA|glove|litter/i.test(e.docs(x).map(d => d.text).join() + e.budgetLines(x).lines));
  assert.ok(e.checks(x).some(c => /Ask the venue/.test(c.text)));
});

test("a line with no event in it is not turned into one", () => {
  for (const t of ["hello there", "what is the weather", ""]) assert.equal(e.readSentence(t, today).kind, null);
});

test("a spoken change touches only what was said and expires old approvals", () => {
  const x = ready();
  e.approve(x, "invite");
  const r = e.applyChange(x, "make it fifty people and start at nine thirty am");
  assert.deepEqual(r.changed.sort(), ["people", "start"]);
  assert.equal(x.fields.date.value, "2027-01-02");
  assert.equal(e.docs(x).find(d => d.id === "invite").status, "expired");
  assert.deepEqual(e.applyChange(x, "my name is Ash and my number is 9000 0000").changed, ["name", "phone"]);
  assert.equal(x.fields.name.value, "Ash");
  assert.match(e.applyChange(x, "move it to tomorrow").problems[0], /at least 7/);
  assert.deepEqual(e.applyChange(x, "hmm not sure"), {changed: [], problems: []});
});

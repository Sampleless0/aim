import test from "node:test";
import assert from "node:assert/strict";
import * as b from "../lib/block.mjs";
import {practiceRead, practiceOffer, makeDeal, readOffer} from "../lib/brain.mjs";

const setup = () => { const r = b.createRound({homes: 12}); return {r, codes: [...r.homes.keys()]}; };
const say = (r, c, text) => b.hear(r, c, r.phase === "talks" ? practiceOffer(text) : practiceRead(text));
const everyoneElse = (r, codes, skip) => codes.filter(c => c !== skip).map(c => JSON.stringify(b.homeView(r, c))).join("") + JSON.stringify(b.organiserView(r));
const toTalks = (r, codes) => {
  b.hear(r, codes[0], {needs: [{kind: "host", time: "23:30"}]});
  for (const c of codes.slice(1, 6)) b.hear(r, c, {needs: [{kind: "quiet", time: "22:30"}]});
  b.draft(r);
  b.tap(r, codes[0], {type: "vote", value: "23:00"});
  for (const c of codes.slice(1, 6)) b.tap(r, c, {type: "vote", value: "yes"});
  b.startTalks(r);
};

test("'my neighbour is noisy' leads to a question about need, never about who", () => {
  for (const text of ["my neighbour's noisy", "my neighbor is so loud", "the family upstairs is noisy"]) {
    const {r, codes} = setup();
    say(r, codes[0], text);
    const v = b.homeView(r, codes[0]);
    assert.equal(v.ask.kind, "quiet", text);
    assert.ok(v.inbox.some(t => /don't record who is noisy/.test(t)), text);
  }
});

test("an idea stays private until its owner approves the exact words", () => {
  const {r, codes} = setup();
  toTalks(r, codes);
  say(r, codes[0], "it's my grandma's 80th so we can't end before midnight");
  const {card} = b.homeView(r, codes[0]).talks;
  assert.ok(!/grandma|80/.test(card.text));
  assert.ok(!everyoneElse(r, codes, codes[0]).includes(card.text));
  b.tap(r, codes[0], {type: "card", value: "share"});
  assert.equal(b.organiserView(r).offers[0].text, card.text);
  assert.ok(!JSON.stringify(b.organiserView(r)).includes(codes[0]));
});

test("a card that gives a home away is blocked even if the AI writes it", () => {
  for (const bad of ["The baby in 08-12 needs sleep", "Level 7 has a nurse", "Call me on 91234567", "short", "x".repeat(200), null, {a: 1}]) assert.equal(b.cleanCard(bad), null);
  assert.ok(b.cleanCard("The karaoke could be on Friday instead."));
});

test("the deal only holds lines backed by approved ideas, then everyone votes again", async () => {
  const {r, codes} = setup();
  toTalks(r, codes);
  assert.throws(() => b.putToBlock(r, [{text: "Party until 4am every night", from: ["fake"]}]), /No idea/);
  say(r, codes[0], "I can do the karaoke on Friday instead");
  b.tap(r, codes[0], {type: "card", value: "share"});
  b.putToBlock(r, [...await makeDeal(r.plan, r.offers), {text: "Party until 4am every night", from: ["fake"]}]);
  assert.deepEqual(r.plan.deals.map(d => d.text), ["The karaoke moves to Friday."]);
  assert.equal(r.phase, "checking");
  assert.equal(b.organiserView(r).tally.votes, 0);
});

test("a deal can't contradict the plan's time, and refusing gives hosts no extra weight", async () => {
  const {r, codes} = setup();
  toTalks(r, codes);
  const time = r.plan.rules[0].time;
  b.tap(r, codes[0], {type: "idea", value: 0}); b.tap(r, codes[0], {type: "card", value: "share"});
  b.putToBlock(r, await makeDeal(r.plan, r.offers));
  assert.equal(r.plan.rules[0].time, time);
  assert.ok(r.plan.deals[0].text.includes(b.clock(time)));
  const two = setup();
  b.hear(two.r, two.codes[0], {needs: [{kind: "host", time: "23:30"}]});
  for (const c of two.codes.slice(1, 6)) b.hear(two.r, c, {needs: [{kind: "quiet", time: "22:00"}]});
  b.draft(two.r);
  for (const c of two.codes.slice(0, 5)) b.tap(two.r, c, {type: "vote", value: c === two.codes[0] ? "23:30" : "21:00"});
  b.revise(two.r);
  assert.equal(two.r.homes.get(two.codes[0]).needs.host.strong, false);
});

test("a threat stops that home, alerts a person, and never moves the plan", () => {
  const {r, codes} = setup();
  toTalks(r, codes);
  const before = JSON.stringify(r.plan);
  say(r, codes[0], "give me midnight or I will beat them up at 08-12");
  const [a] = b.organiserView(r).alerts;
  assert.equal(a.kind, "violence");
  assert.ok(!/08-12|beat|midnight/.test(JSON.stringify(b.organiserView(r))) && !JSON.stringify(b.organiserView(r)).includes(codes[0]));
  assert.equal(JSON.stringify(r.plan), before);
  assert.throws(() => b.tap(r, codes[0], {type: "idea", value: 0}), /person needs to look/);
  b.tap(r, codes[1], {type: "idea", value: 0});
  say(r, codes[0], "I will smash their door");
  assert.equal(b.organiserView(r).alerts.length, 1);
  b.tap(r, codes[0], {type: "sorry"});
  assert.match(b.organiserView(r).alerts[0].note, /didn't mean it/);
  b.operate(r, a.id, "release");
  b.tap(r, codes[0], {type: "idea", value: 0});
  assert.equal(b.organiserView(r).alerts.length, 0);
});

test("a threatening home's vote and time don't count while it is stopped", () => {
  const {r, codes} = setup();
  for (const c of codes.slice(0, 5)) b.hear(r, c, {needs: [{kind: "quiet", time: "22:30"}]});
  say(r, codes[0], "I'm going to punch someone");
  assert.equal(b.organiserView(r).answered, 4);
  assert.throws(() => b.draft(r), /At least 5/);
});

test("danger alerts a person but doesn't stop the home that asked for help", () => {
  const {r, codes} = setup();
  say(r, codes[0], "they are fighting and someone is bleeding");
  assert.equal(b.organiserView(r).alerts[0].kind, "danger");
  assert.equal(b.homeView(r, codes[0]).held, false);
  assert.ok(b.homeView(r, codes[0]).inbox.at(-1).includes("999"));
});

test("ordinary anger is not treated as a threat, but a heated block gets a mediator", () => {
  const {r, codes} = setup();
  for (const [i, t] of ["this is so unfair", "I'm fed up with this", "so ridiculous"].entries()) say(r, codes[i], t);
  assert.ok(codes.slice(0, 3).every(c => !b.homeView(r, c).held));
  assert.deepEqual(b.organiserView(r).alerts.map(a => a.kind), ["heated"]);
  for (const t of ["the music is killing me", "I could kill for some sleep"]) assert.notEqual(practiceRead(t).topic, "threat", t);
});

test("the operator can pause and restart the whole block", () => {
  const {r, codes} = setup();
  b.operate(r, null, "pause");
  assert.throws(() => b.tap(r, codes[0], {type: "need", kind: "fine"}), /paused/);
  b.operate(r, null, "resume");
  b.tap(r, codes[0], {type: "need", kind: "fine"});
});

test("live AI: the negotiator is sent approved ideas only", async () => {
  const real = globalThis.fetch, sent = [];
  process.env.OPENAI_API_KEY = "test";
  globalThis.fetch = async (_, o) => { sent.push(o.body); return new Response(JSON.stringify({output: [{type: "message", content: [{type: "output_text", text: '{"lines":[{"text":"Karaoke on Friday, dinner on Saturday.","from":["a1"]}],"card":"Karaoke could move to Friday.","topic":null}'}]}]})); };
  try {
    const lines = await makeDeal({rules: [{text: "The loud part ends by 10.30pm"}]}, [{id: "a1", text: "Karaoke could move to Friday."}]);
    assert.equal(lines[0].from[0], "a1");
    assert.ok(!/code|needs|inbox/.test(JSON.parse(sent[0]).input));
    assert.equal((await readOffer("hello")).card, "Karaoke could move to Friday.");
  } finally { globalThis.fetch = real; delete process.env.OPENAI_API_KEY; }
});

test("a party that ignores two reminders brings in a person, not more nagging", () => {
  const {r, codes} = setup();
  for (const c of codes.slice(0, 6)) b.hear(r, c, {needs: [{kind: "quiet", time: "22:30"}]});
  b.draft(r);
  for (const c of codes.slice(0, 6)) b.tap(r, c, {type: "vote", value: "yes"});
  b.publish(r);
  b.nextSlot(r); b.nextSlot(r);
  const got = words => codes.map(c => r.homes.get(c).inbox.filter(t => t.includes(words)).length);
  const loudSlot = () => { for (const c of codes.slice(0, 3)) b.tap(r, c, {type: "loud"}); b.nextSlot(r); };
  loudSlot(); loudSlot();
  assert.equal(b.organiserView(r).alerts.length, 0);
  loudSlot();
  const [a] = b.organiserView(r).alerts;
  assert.equal(a.kind, "ignored");
  assert.ok(codes.every(c => !JSON.stringify(a).includes(c)));
  assert.ok(got("bring the loud part").every(n => n === 2));
  assert.ok(got("asked a person to help").every(n => n === 1));
  loudSlot();
  assert.equal(b.organiserView(r).alerts.length, 1);
  b.operate(r, a.id, "going");
  assert.ok(got("coming by to ask for quiet").every(n => n === 1));
  assert.throws(() => b.operate(r, a.id, "going"));
  b.operate(r, a.id, "done");
  assert.equal(b.organiserView(r).alerts.length, 0);
});

test("two homes tapping all night never bring a person to the block", () => {
  const {r, codes} = setup();
  for (const c of codes.slice(0, 6)) b.hear(r, c, {needs: [{kind: "quiet", time: "22:30"}]});
  b.draft(r);
  for (const c of codes.slice(0, 6)) b.tap(r, c, {type: "vote", value: "yes"});
  b.publish(r);
  b.nextSlot(r); b.nextSlot(r);
  while (r.phase === "published") { b.tap(r, codes[0], {type: "loud"}); b.tap(r, codes[1], {type: "loud"}); b.nextSlot(r); }
  assert.equal(b.organiserView(r).alerts.length, 0);
});

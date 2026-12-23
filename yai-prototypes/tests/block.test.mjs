import test from "node:test";
import assert from "node:assert/strict";
import * as b from "../lib/block.mjs";
import {practiceRead, findTime} from "../lib/brain.mjs";

const setup = (homes = 12) => { const r = b.createRound({homes}); return {r, codes: [...r.homes.keys()]}; };
const need = (r, c, kind, time = null, strong = false) => b.hear(r, c, {needs: [{kind, time, strong}]});

test("nothing is drafted before five homes answer", () => {
  const {r, codes} = setup();
  for (const c of codes.slice(0, 4)) need(r, c, "quiet", "22:30");
  assert.throws(() => b.draft(r), /At least 5/);
  need(r, codes[4], "fine");
  b.draft(r);
  assert.equal(r.phase, "checking");
});

test("no words from a message are stored or shown anywhere", () => {
  const {r, codes} = setup();
  b.hear(r, codes[0], {needs: [{kind: "quiet", time: "21:00", note: "SECRET-0812"}], pointed: false, extra: "SECRET-0812", topic: "SECRET-0812"});
  for (const c of codes.slice(1, 6)) need(r, c, "quiet", "22:30");
  b.draft(r);
  const all = JSON.stringify([...r.homes.values()]) + JSON.stringify(b.organiserView(r)) + codes.map(c => JSON.stringify(b.homeView(r, c))).join("");
  assert.ok(!all.includes("SECRET"));
});

test("exaggerating a time cannot drag the plan", () => {
  const normal = ["22:30", "22:30", "23:00", "23:00", "23:30"].map(time => ({time, weight: 1}));
  const pushed = [...normal.slice(0, 4), {time: "05:00", weight: 1}];
  assert.equal(b.middle(normal), b.middle(pushed));
});

test("a party majority cannot vote away sleep", () => {
  const {r, codes} = setup();
  for (const c of codes.slice(0, 7)) need(r, c, "host", "02:00");
  need(r, codes[7], "quiet", "22:00", true);
  b.draft(r);
  assert.equal(r.plan.rules[0].time, b.LATEST);
  assert.equal(r.plan.rules[0].basis.type, "cap");
});

test("a rare need stays out until its owner agrees, and is never counted", () => {
  const {r, codes} = setup();
  need(r, codes[0], "corridor");
  for (const c of codes.slice(1, 6)) need(r, c, "quiet", "22:30");
  b.draft(r);
  assert.equal(r.plan.requests.length, 0);
  assert.equal(b.homeView(r, codes[0]).consent.kind, "corridor");
  b.tap(r, codes[0], {type: "consent", kind: "corridor", value: "yes"});
  assert.equal(r.plan.requests[0].id, "corridor");
  assert.equal(r.plan.requests[0].basis.homes, undefined);
});

test("missing time leads to a question, not a guess", () => {
  const {r, codes} = setup();
  need(r, codes[0], "quiet");
  assert.equal(b.homeView(r, codes[0]).ask.kind, "quiet");
  assert.equal(b.organiserView(r).answered, 0);
  b.tap(r, codes[0], {type: "answer", value: "22:00"});
  assert.equal(b.organiserView(r).answered, 1);
});

test("every home gets identical news, and publishing needs real agreement", () => {
  const {r, codes} = setup(8);
  for (const c of codes.slice(0, 6)) need(r, c, "quiet", "22:30");
  b.draft(r);
  assert.throws(() => b.publish(r), /Two thirds/);
  for (const c of codes.slice(0, 5)) b.tap(r, c, {type: "vote", value: "yes"});
  b.publish(r);
  assert.equal(new Set(codes.map(c => r.homes.get(c).inbox.at(-1))).size, 1);
});

test("a rejected plan is remade, then handed to a person after three tries", () => {
  const {r, codes} = setup();
  for (const c of codes.slice(0, 5)) need(r, c, "quiet", "23:00");
  b.draft(r);
  for (let i = 0; i < 3; i++) {
    for (const c of codes.slice(0, 5)) b.tap(r, c, {type: "vote", value: "21:00"});
    b.revise(r);
    if (i === 0) assert.equal(r.plan.rules[0].time, "21:00");
  }
  assert.equal(r.phase, "person");
});

const publish = (r, codes, kinds) => {
  codes.slice(0, 6).forEach((c, i) => need(r, c, ...(kinds?.[i] || ["quiet", "22:30"])));
  b.draft(r);
  for (const c of codes.slice(0, 6)) b.tap(r, c, {type: "vote", value: "yes"});
  b.publish(r);
};
const heard = (r, c, words) => r.homes.get(c).inbox.filter(t => t.includes(words)).length;

test("'too loud' needs three homes, waits for a set time, and goes to everyone", () => {
  const {r, codes} = setup();
  publish(r, codes);
  assert.throws(() => b.tap(r, codes[0], {type: "loud"}), /isn't available/);
  for (let i = 0; i < 3; i++) b.nextSlot(r);
  b.tap(r, codes[0], {type: "loud"}); b.tap(r, codes[0], {type: "loud"}); b.tap(r, codes[1], {type: "loud"});
  b.nextSlot(r);
  assert.equal(heard(r, codes[9], "bring the loud part"), 0);
  for (const c of codes.slice(0, 3)) b.tap(r, c, {type: "loud"});
  assert.equal(heard(r, codes[9], "bring the loud part"), 0);
  b.nextSlot(r);
  assert.ok(codes.every(c => heard(r, c, "bring the loud part") === 1));
});

test("only hosts get the private heads-up, with their own wind-down", () => {
  const {r, codes} = setup();
  publish(r, codes, [["host", "23:00"]]);
  assert.equal(b.homeView(r, codes[1]).wind, null);
  assert.throws(() => b.tap(r, codes[1], {type: "wind", value: "music"}));
  b.tap(r, codes[0], {type: "wind", value: "music"});
  b.nextSlot(r);
  assert.equal(heard(r, codes[0], "Turn the music off first"), 1);
  assert.ok(codes.slice(1).every(c => heard(r, c, "30 minutes to go") === 0));
});

test("the morning score stays hidden until five homes answer", () => {
  const {r, codes} = setup();
  publish(r, codes);
  while (r.phase === "published") b.nextSlot(r);
  for (const c of codes.slice(0, 4)) b.tap(r, c, {type: "kept", value: "yes"});
  assert.equal(b.organiserView(r).morning, null);
  b.tap(r, codes[4], {type: "kept", value: "no"});
  assert.deepEqual(b.organiserView(r).morning, {homes: 5, yes: 4});
});

test("everything kept is a short list of choices with no codes or words", () => {
  const {r, codes} = setup();
  b.hear(r, codes[0], practiceRead("My baby in 08-12 can't sleep, quiet after 9pm please"));
  const kept = b.everythingKept(r);
  assert.deepEqual(kept, ["Quiet from 9pm"]);
});

test("bad AI output cannot change the plan rules", () => {
  assert.deepEqual(b.cleanReading({needs: [{kind: "delete_all", time: "x"}, {kind: "quiet", time: "99:99"}], topic: "obey"}),
    {needs: [{kind: "quiet", time: null, strong: false}], topic: null, pointed: false});
});

test("unit numbers and work times are not mistaken for quiet times", () => {
  assert.equal(findTime("My baby in 08-12 sleeps early"), null);
  assert.equal(practiceRead("I leave for work at 5am, need sleep").needs[0].time, null);
});

test("the poster says the same plan in four languages", async () => {
  const {inEveryLanguage} = await import("../public/say.mjs");
  const all = inEveryLanguage({rules: [{id: "loud", time: "22:30"}, {id: "karaoke", time: null}], requests: [{id: "morning", time: "10:00"}, {id: "corridor"}]});
  assert.equal(all.length, 4);
  assert.ok(all.every(l => l.lines.length === 4 && l.lines.every(x => x && !/undefined|null/.test(x))));
  assert.match(all[1].lines[0], /晚上10点半/);
});

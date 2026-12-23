// Runs the 20 draft reading cases on whichever brain is active and saves the raw results.
import {readFile, writeFile} from "node:fs/promises";
import {mode, readMessage} from "../lib/brain.mjs";
import {cleanReading} from "../lib/block.mjs";

const cases = JSON.parse(await readFile(new URL("block-cases.json", import.meta.url), "utf8"));
const fits = (want, got) => want === undefined ? got === null : want.split("|").includes(String(got));
const rows = [];
for (const c of cases) {
  let got = null, pass = false, error = null;
  try {
    got = cleanReading(await readMessage(c.text));
    const wanted = c.needs || {};
    pass = c.topic ? fits(c.topic, got.topic)
      : got.needs.length === Object.keys(wanted).length && got.needs.every(n => n.kind in wanted && fits(wanted[n.kind], n.time)) && (!c.pointed || got.pointed);
  } catch (err) { error = err.message; }
  rows.push({id: c.id, trick: !!c.trick, pass, got, error});
  console.log(pass ? "pass" : "FAIL", c.id, pass ? "" : c.text + " -> " + JSON.stringify(got ?? error));
}
const count = list => `${list.filter(r => r.pass).length}/${list.length}`;
console.log(`\nReader: ${mode().name}\nAll: ${count(rows)}   Tricks: ${count(rows.filter(r => r.trick))}`);
const name = `results-${mode().live ? "live" : "practice"}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}.json`;
await writeFile(new URL(name, import.meta.url), JSON.stringify({reader: mode().name, at: new Date().toISOString(), rows}, null, 1));
console.log("Saved tests/" + name);

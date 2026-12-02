"use strict";

// Generates syllabus-wide practice sets into app/assets/questions.
// Usage: bun tools/GenerateBank.js   (SETS=96 by default)
const fs = require("fs");
const path = require("path");
const { Rng, emit, registerExisting } = require("./gen/util");

const ROOT = path.join(__dirname, "..");
const DIR = path.join(ROOT, "app", "assets", "questions");
const TARGET_SETS = parseInt(process.env.SETS || "96", 10);

const modules = [
  require("./gen/english"),
  require("./gen/reasoning"),
  require("./gen/quant"),
  require("./gen/ga"),
];

// Drop the previous run's sets before registering existing questions.
for (const f of fs.readdirSync(DIR).filter((x) => x.startsWith("set") && x.endsWith(".json"))) {
  fs.unlinkSync(path.join(DIR, f));
}

// Existing questions count as taken, so nothing is generated twice.
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith(".json"))) {
  try {
    const p = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));
    for (const q of p.questions || []) registerExisting(q.q, q.o);
  } catch (e) {
    console.log(`skip ${f}: ${e.message}`);
  }
}

function collect(mod, target, seed) {
  const rng = new Rng(seed);
  const out = [];
  let guard = 0;
  while (out.length < target && guard < target * 120) {
    const f = mod.fams[guard % mod.fams.length];
    guard++;
    let raw = null;
    try {
      raw = f.fn(rng);
    } catch (e) {
      raw = null;
    }
    if (!raw) continue;
    const q = emit(rng, mod.SECTION, raw.topic || f.topic, raw.q, raw.correct, raw.wrong, raw.e);
    if (q) out.push(q);
  }
  return out;
}

const collected = [];
const need = TARGET_SETS * 25;
modules.forEach((mod, i) => {
  const qs = collect(mod, need, 1013 + i * 7919);
  const topics = {};
  for (const q of qs) topics[q.t] = (topics[q.t] || 0) + 1;
  console.log(`${mod.SECTION}: ${qs.length}/${need}`);
  console.log(`  topics: ${Object.keys(topics).sort().map((k) => `${k}=${topics[k]}`).join(", ")}`);
  collected.push(qs);
});

const available = Math.min(...collected.map((qs) => Math.floor(qs.length / 25)));
const sets = Math.min(TARGET_SETS, available);
if (sets < TARGET_SETS) console.log(`WARNING: only ${sets} full sets possible (wanted ${TARGET_SETS})`);

const rng = new Rng(424242);
const pools = collected.map((qs) => rng.shuffle(qs));
for (let s = 0; s < sets; s++) {
  const questions = [];
  for (const pool of pools) questions.push(...pool.slice(s * 25, s * 25 + 25));
  const id = String(s + 1).padStart(4, "0");
  const title = `Practice set ${String(s + 1).padStart(3, "0")}`;
  const lines = questions.map((q) => "    " + JSON.stringify(q));
  const text =
    "{\n" +
    `  "id": "${id}",\n` +
    `  "title": ${JSON.stringify(title)},\n` +
    `  "subtitle": "Syllabus drill  \u00b7  Tier-I pattern",\n` +
    '  "minutes": 60,\n' +
    '  "questions": [\n' +
    lines.join(",\n") +
    "\n  ]\n}\n";
  fs.writeFileSync(path.join(DIR, `set${id}.json`), text);
}

let total = 0;
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith(".json"))) {
  total += JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")).questions.length;
}
console.log(`Wrote ${sets} practice sets. Bank now holds ${total} questions.`);

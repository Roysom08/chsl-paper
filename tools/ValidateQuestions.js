// Validates every paper in app/assets/questions.
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "app", "assets", "questions");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
let problems = 0;
const seen = new Map();
const SECTIONS = ["English Language", "General Intelligence", "Quantitative Aptitude", "General Awareness"];
let grand = 0;
for (const f of files) {
  let p;
  try {
    p = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  } catch (e) {
    console.log(`PARSE FAIL ${f}: ${e.message}`);
    problems++;
    continue;
  }
  const counts = {};
  let local = 0;
  if (!p.id || !p.title) { console.log(`MISSING META ${f}`); problems++; }
  for (const q of p.questions || []) {
    local++;
    counts[q.s] = (counts[q.s] || 0) + 1;
    if (!q.t || !q.q) { console.log(`BAD Q ${f} #${local}`); problems++; }
    if (!Array.isArray(q.o) || q.o.length !== 4) { console.log(`BAD OPTIONS ${f} #${local}`); problems++; }
    if (typeof q.a !== "number" || q.a < 0 || q.a > 3) { console.log(`BAD ANSWER ${f} #${local}`); problems++; }
    if (!q.e || !q.e.trim()) { console.log(`NO EXPLANATION ${f} #${local}`); problems++; }
    if (new Set(q.o).size !== (q.o || []).length) { console.log(`DUP OPTION ${f} #${local}`); problems++; }
    const key = (q.q + " || " + [...(q.o || [])].sort().join(" | ")).trim().toLowerCase();
    if (seen.has(key)) { console.log(`DUP QUESTION ${f} #${local} also in ${seen.get(key)}`); problems++; }
    else seen.set(key, f);
  }
  grand += local;
  const rows = SECTIONS.map((s) => `${s.replace(/^(\w)\w* (\w)\w*/, "$1$2")}=${counts[s] || 0}`).join(" ");
  console.log(`${f}: ${local} questions  ${rows}`);
  if (local !== 100) { console.log(`  !! expected 100, got ${local}`); problems++; }
  for (const s of SECTIONS) if ((counts[s] || 0) !== 25) { console.log(`  !! ${s} expected 25, got ${counts[s] || 0}`); problems++; }
}
console.log(`TOTAL ${grand} questions across ${files.length} papers`);
console.log(problems === 0 ? "OK: no problems" : `PROBLEMS: ${problems}`);
process.exit(problems === 0 ? 0 : 1);

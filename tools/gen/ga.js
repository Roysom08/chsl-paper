"use strict";

const { TABLES } = require("./data_ga");

const SECTION = "General Awareness";
const fams = [];
const used = new Set();

function countBy(rows, col) {
  const m = new Map();
  for (const row of rows) m.set(row[col], (m.get(row[col]) || 0) + 1);
  return m;
}

function takeRow(r, t, kind, filter) {
  const pool = t.rows.filter((row) => !used.has(`${t.q}|${kind}|${row[0]}`) && (!filter || filter(row)));
  if (!pool.length) return null;
  const row = r.pick(pool);
  used.add(`${t.q}|${kind}|${row[0]}`);
  return row;
}

function forward(r, t, uniqA) {
  const row = takeRow(r, t, "f", (x) => uniqA.get(x[0]) === 1);
  if (!row) return null;
  const pool = t.rows.filter((x) => x[0] !== row[0] && x[1] !== row[1]);
  if (pool.length < 3) return null;
  const wrong = r.sample(pool, 3).map((x) => x[1]);
  return {
    q: t.q.replace("{0}", row[0]),
    correct: row[1],
    wrong,
    e: `${row[0]} \u2192 ${row[1]}`,
  };
}

function reverse(r, t, uniqB) {
  if (!t.reverse) return null;
  const row = takeRow(r, t, "r", (x) => uniqB.get(x[1]) === 1);
  if (!row) return null;
  const pool = t.rows.filter((x) => x[0] !== row[0] && x[1] !== row[1]);
  if (pool.length < 3) return null;
  const wrong = r.sample(pool, 3).map((x) => x[0]);
  return {
    q: t.reverse.replace("{1}", row[1]),
    correct: row[0],
    wrong,
    e: `${row[1]} \u2192 ${row[0]}`,
  };
}

function pairs(r, t, uniqA, uniqB) {
  const row = takeRow(r, t, "p", (x) => uniqA.get(x[0]) === 1 && uniqB.get(x[1]) === 1);
  if (!row) return null;
  const others = t.rows.filter(
    (x) => x[0] !== row[0] && x[1] !== row[1] && uniqA.get(x[0]) === 1 && uniqB.get(x[1]) === 1
  );
  if (others.length < 3) return null;
  const picks = r.sample(others, 3);
  const subjects = [row[0], picks[0][0], picks[1][0], picks[2][0]];
  const answers = [row[1], picks[0][1], picks[1][1], picks[2][1]];
  const wrong = [
    `${subjects[1]} \u2013 ${answers[2]}`,
    `${subjects[2]} \u2013 ${answers[3]}`,
    `${subjects[3]} \u2013 ${answers[1]}`,
  ];
  return {
    q: `Select the correctly matched pair \u2014 ${t.topic}.`,
    correct: `${subjects[0]} \u2013 ${answers[0]}`,
    wrong,
    e: `The correct pair is ${row[0]} \u2013 ${row[1]}; in the other options the two parts belong to different rows.`,
  };
}

for (const t of TABLES) {
  const uniqA = countBy(t.rows, 0);
  const uniqB = countBy(t.rows, 1);
  fams.push({ topic: t.topic, fn: (r) => forward(r, t, uniqA) });
  if (t.reverse) fams.push({ topic: t.topic, fn: (r) => reverse(r, t, uniqB) });
  fams.push({ topic: t.topic, fn: (r) => pairs(r, t, uniqA, uniqB) });
}

module.exports = { SECTION, fams };

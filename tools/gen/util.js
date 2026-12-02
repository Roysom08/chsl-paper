"use strict";

// Deterministic PRNG so the generated bank is reproducible.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Rng {
  constructor(seed) {
    this._next = mulberry32(seed);
  }
  next() {
    return this._next();
  }
  int(bound) {
    return Math.floor(this._next() * bound);
  }
  range(a, b) {
    return a + this.int(b - a + 1);
  }
  pick(list) {
    return list[this.int(list.length)];
  }
  shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = this.int(i + 1);
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  sample(list, n) {
    return this.shuffle(list).slice(0, n);
  }
}

const keys = new Set();

function keyOf(text, options) {
  return (text + " || " + options.slice().sort().join(" | ")).trim().toLowerCase();
}

function registerExisting(text, options) {
  if (text && Array.isArray(options)) keys.add(keyOf(text, options));
}

const round2 = (v) => Math.round(v * 100) / 100;
const show = (v) => String(round2(v));

/** Three numeric wrong options that are positive, distinct and differ from the answer. */
function num(rng, answer, candidates) {
  const out = [];
  const seen = new Set([show(answer)]);
  for (const c of rng.shuffle(candidates)) {
    if (typeof c !== "number" || !isFinite(c)) continue;
    const s = show(c);
    if (!(Number(s) > 0) || seen.has(s)) continue;
    seen.add(s);
    out.push(s);
    if (out.length === 3) break;
  }
  return out;
}

/** Builds one question, refusing duplicates and option clashes. */
function emit(rng, section, topic, text, correct, wrong, explanation) {
  const c = String(correct).trim();
  const opts = [c];
  const seen = new Set([c.toLowerCase()]);
  for (const w of wrong || []) {
    if (w === null || w === undefined) continue;
    const s = String(w).trim();
    if (!s || seen.has(s.toLowerCase())) continue;
    seen.add(s.toLowerCase());
    opts.push(s);
    if (opts.length === 4) break;
  }
  if (opts.length < 4) return null;
  const k = keyOf(text, opts);
  if (keys.has(k)) return null;
  keys.add(k);
  const order = rng.shuffle([0, 1, 2, 3]);
  const o = order.map((i) => opts[i]);
  return { s: section, t: topic, q: text, o, a: o.indexOf(c), e: explanation };
}

module.exports = { Rng, emit, num, registerExisting, keyOf, round2, show };

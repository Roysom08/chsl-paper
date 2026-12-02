"use strict";

const { num } = require("./util");

const SECTION = "Quantitative Aptitude";
const fams = [];
const add = (topic, fn) => fams.push({ topic, fn });

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const money = (n) => "\u20b9" + n;
const frac = (a, b) => `${a}/${b}`;

/* ---------------- arithmetic ---------------- */

add("Percentage", (r) => {
  const p = r.range(1, 19) * 5;
  const n = r.range(2, 40) * 100;
  const ans = (p * n) / 100;
  return {
    q: `What is ${p}% of ${n}?`,
    correct: ans,
    wrong: num(r, ans, [ans * 2, ans / 2, ans + n / 10, ans - n / 10, ans + n / 20, ans + 25, ans - 25]),
    e: `${p}% of ${n} = (${p} / 100) \u00d7 ${n} = ${ans}.`,
  };
});

add("Percentage", (r) => {
  const base = r.range(1, 9) * 100;
  const p = r.range(1, 9) * 5;
  const after = base + (base * p) / 100;
  return {
    q: `The price of an article rises from ${money(base)} to ${money(after)}. Find the percentage increase.`,
    correct: `${p}%`,
    wrong: [`${p + 5}%`, `${Math.max(2, p - 5)}%`, `${p * 2}%`, `${p + 10}%`, `${Math.max(2, p - 10)}%`],
    e: `Increase = ${money(after)} \u2212 ${money(base)} = ${money(after - base)}. Percentage increase = (${after - base} / ${base}) \u00d7 100 = ${p}%.`,
  };
});

add("Percentage", (r) => {
  const total = r.range(20, 60) * 50;
  const p = r.range(2, 18) * 5;
  const got = (total * p) / 100;
  return {
    q: `A student scored ${got} marks out of ${total}. What percentage of marks did the student score?`,
    correct: `${p}%`,
    wrong: [`${p + 5}%`, `${Math.max(2, p - 5)}%`, `${p + 10}%`, `${Math.min(99, p + 15)}%`],
    e: `Percentage = (${got} / ${total}) \u00d7 100 = ${p}%.`,
  };
});

add("Profit and Loss", (r) => {
  const cp = r.range(1, 9) * 100;
  const p = r.range(1, 10) * 5;
  const sp = cp + (cp * p) / 100;
  return {
    q: `A shopkeeper buys an article for ${money(cp)} and sells it for ${money(sp)}. Find the profit percentage.`,
    correct: `${p}%`,
    wrong: [`${p + 5}%`, `${Math.max(2, p - 5)}%`, `${p + 10}%`, `${p * 2}%`],
    e: `Profit = ${money(sp - cp)}. Profit % = (${sp - cp} / ${cp}) \u00d7 100 = ${p}%.`,
  };
});

add("Profit and Loss", (r) => {
  const cp = r.range(2, 12) * 100;
  const loss = r.range(1, 8) * 5;
  const sp = cp - (cp * loss) / 100;
  return {
    q: `An article bought for ${money(cp)} is sold at a loss of ${loss}%. Find the selling price.`,
    correct: sp,
    wrong: num(r, sp, [cp, cp - (cp * (loss + 5)) / 100, cp - (cp * Math.max(2, loss - 5)) / 100, cp + (cp * loss) / 100, cp - cp / 10]),
    e: `Selling price = ${cp} \u00d7 (100 \u2212 ${loss}) / 100 = ${money(sp)}.`,
  };
});

add("Discount", (r) => {
  const mp = r.range(2, 12) * 100;
  const d = r.range(1, 8) * 5;
  const sp = mp - (mp * d) / 100;
  return {
    q: `The marked price of a shirt is ${money(mp)} and a discount of ${d}% is allowed. Find the selling price.`,
    correct: sp,
    wrong: num(r, sp, [mp, mp - (mp * (d + 5)) / 100, mp - (mp * Math.max(2, d - 5)) / 100, mp + (mp * d) / 100, sp + 50]),
    e: `Discount = ${d}% of ${mp} = ${money((mp * d) / 100)}. Selling price = ${mp} \u2212 ${(mp * d) / 100} = ${money(sp)}.`,
  };
});

add("Discount", (r) => {
  const mp = r.range(5, 20) * 100;
  const d = r.range(2, 8) * 5;
  const sp = mp - (mp * d) / 100;
  return {
    q: `After allowing a discount of ${d}%, an item is sold for ${money(sp)}. Find its marked price.`,
    correct: mp,
    wrong: num(r, mp, [mp + (mp * d) / 100, mp - (mp * d) / 100, sp + 100, mp + 100, mp - 50]),
    e: `Let the marked price be x. x \u00d7 (100 \u2212 ${d})/100 = ${sp}, so x = ${mp}.`,
  };
});

add("Successive Discount", (r) => {
  const d1 = r.range(1, 4) * 10;
  const d2 = r.range(1, 4) * 10;
  const eq = d1 + d2 - (d1 * d2) / 100;
  return {
    q: `Two successive discounts of ${d1}% and ${d2}% are given on an article. Find the single discount equivalent to them.`,
    correct: `${eq}%`,
    wrong: [`${d1 + d2}%`, `${Math.abs(d1 - d2)}%`, `${eq + 5}%`, `${Math.max(2, eq - 5)}%`],
    e: `Equivalent discount = ${d1} + ${d2} \u2212 (${d1} \u00d7 ${d2})/100 = ${eq}%.`,
  };
});

add("Simple Interest", (r) => {
  const p = r.range(2, 20) * 1000;
  const rate = r.pick([4, 5, 6, 7, 8, 9, 10, 12]);
  const t = r.range(2, 6);
  const si = (p * rate * t) / 100;
  return {
    q: `Find the simple interest on ${money(p)} at ${rate}% per annum for ${t} years.`,
    correct: si,
    wrong: num(r, si, [si * 2, si / 2, (p * rate * (t + 1)) / 100, si + 100, si - 100, p / 10]),
    e: `SI = (P \u00d7 R \u00d7 T)/100 = (${p} \u00d7 ${rate} \u00d7 ${t})/100 = ${money(si)}.`,
  };
});

add("Simple Interest", (r) => {
  const p = r.range(2, 15) * 1000;
  const t = r.range(2, 5);
  const rate = r.pick([5, 6, 8, 10, 12]);
  const si = (p * rate * t) / 100;
  return {
    q: `The simple interest on ${money(p)} for ${t} years is ${money(si)}. Find the rate of interest per annum.`,
    correct: `${rate}%`,
    wrong: [`${rate + 1}%`, `${Math.max(1, rate - 1)}%`, `${rate + 2}%`, `${rate * 2}%`],
    e: `R = (SI \u00d7 100)/(P \u00d7 T) = (${si} \u00d7 100)/(${p} \u00d7 ${t}) = ${rate}%.`,
  };
});

add("Compound Interest", (r) => {
  const p = r.range(1, 8) * 10000;
  const rate = r.pick([5, 10, 20]);
  const ci = p * Math.pow(1 + rate / 100, 2) - p;
  return {
    q: `Find the compound interest on ${money(p)} at ${rate}% per annum for 2 years, compounded annually.`,
    correct: ci,
    wrong: num(r, ci, [(p * rate * 2) / 100, ci * 2, ci / 2, ci + 100, ci - 100, (p * rate) / 100]),
    e: `Amount = ${p} \u00d7 (1 + ${rate}/100)\u00b2 = ${p + ci}. CI = ${p + ci} \u2212 ${p} = ${money(ci)}.`,
  };
});

add("Compound Interest", (r) => {
  const p = r.range(2, 10) * 10000;
  const rate = 10;
  const after = p * 1.21;
  return {
    q: `The population of a town is ${p}. It grows at ${rate}% per annum. What will the population be after 2 years?`,
    correct: after,
    wrong: num(r, after, [p + (p * rate * 2) / 100, p * 1.1, p, after + 1000, after - 1000]),
    e: `Population after 2 years = ${p} \u00d7 (1 + 10/100)\u00b2 = ${p} \u00d7 1.21 = ${after}.`,
  };
});

add("Average", (r) => {
  const n = r.range(5, 9);
  const a = r.range(2, 25);
  const d = r.range(1, 7);
  const list = [];
  for (let i = 0; i < n; i++) list.push(a + i * d);
  const avg = list.reduce((x, y) => x + y, 0) / n;
  return {
    q: `Find the average of the numbers ${list.join(", ")}.`,
    correct: avg,
    wrong: num(r, avg, [avg + 1, avg - 1, avg + d, avg - d, list[0], list[n - 1]]),
    e: `Sum = ${list.reduce((x, y) => x + y, 0)}. Average = ${list.reduce((x, y) => x + y, 0)} / ${n} = ${avg}.`,
  };
});

add("Average", (r) => {
  const avg = r.range(20, 80);
  const x = r.range(20, 90);
  const diff = r.pick([10, 20, 30, -10, -20, 40]);
  const y = x + diff;
  const next = avg + diff / 10;
  return {
    q: `The average of 10 numbers is ${avg}. If the number ${x} is replaced by ${y}, what is the new average?`,
    correct: next,
    wrong: num(r, next, [avg, avg + diff, next + 1, next - 1, avg + 1]),
    e: `Change in total = ${y} \u2212 ${x} = ${diff}. Change in average = ${diff}/10 = ${diff / 10}. New average = ${avg} + ${diff / 10} = ${next}.`,
  };
});

add("Average Speed", (r) => {
  const [a, b, avg] = r.pick([
    [30, 60, 40],
    [20, 30, 24],
    [40, 60, 48],
    [10, 15, 12],
    [12, 24, 16],
    [15, 30, 20],
    [60, 120, 80],
    [40, 120, 60],
    [24, 48, 32],
  ]);
  const d = r.range(2, 9) * 10;
  return {
    q: `A car covers the first ${d} km at ${a} km/h and the next ${d} km at ${b} km/h. Find its average speed for the whole journey.`,
    correct: `${avg} km/h`,
    wrong: [`${(a + b) / 2} km/h`, `${avg + 2} km/h`, `${avg - 2} km/h`, `${a} km/h`, `${b} km/h`],
    e: `For equal distances, average speed = 2ab/(a + b) = (2 \u00d7 ${a} \u00d7 ${b})/(${a} + ${b}) = ${avg} km/h.`,
  };
});

add("Ratio and Proportion", (r) => {
  const total = (r.range(2, 12) + r.range(2, 9)) * r.range(2, 12);
  const a = r.range(1, 6);
  const b = r.range(a + 1, a + 6);
  const share = (total * a) / (a + b);
  if (!Number.isInteger(share)) return null;
  return {
    q: `${money(total)} is divided between A and B in the ratio ${a} : ${b}. Find A's share.`,
    correct: share,
    wrong: num(r, share, [total - share, (total * b) / (a + b), total / 2, share + 10, share - 10]),
    e: `Total parts = ${a} + ${b} = ${a + b}. A's share = (${a}/${a + b}) \u00d7 ${total} = ${money(share)}.`,
  };
});

add("Ratio and Proportion", (r) => {
  const x = r.range(2, 12) * 10;
  const y = r.range(2, 12) * 10;
  const g = gcd(x, y);
  return {
    q: `Express the ratio ${x} : ${y} in its simplest form.`,
    correct: `${x / g} : ${y / g}`,
    wrong: [`${x / 2} : ${y / 2}`.replace(/\./g, ""), `${y / g} : ${x / g}`, `${x} : ${y / g}`, `${x / g + 1} : ${y / g}`],
    e: `HCF of ${x} and ${y} is ${g}. Dividing both terms by ${g} gives ${x / g} : ${y / g}.`,
  };
});

add("Time and Work", (r) => {
  const [x0, y0] = r.pick([
    [12, 24],
    [10, 15],
    [6, 12],
    [20, 30],
    [8, 24],
    [15, 30],
    [9, 18],
    [16, 48],
    [5, 20],
    [18, 9],
    [40, 40],
    [24, 8],
  ]);
  const k = r.range(1, 3);
  const x = x0 * k;
  const y = y0 * k;
  const days = (x * y) / (x + y);
  if (!Number.isInteger(days)) return null;
  const [n1, n2] = r.pick([
    ["A", "B"],
    ["Ram", "Shyam"],
    ["Ravi", "Sohan"],
    ["P", "Q"],
    ["X", "Y"],
  ]);
  const job = r.pick(["a piece of work", "a wall", "a project", "a field"]);
  return {
    q: `${n1} can complete ${job} in ${x} days and ${n2} can complete the same work in ${y} days. Working together, in how many days will they finish it?`,
    correct: days,
    wrong: num(r, days, [x + y, days + 2, days - 1, days * 2, x, y]),
    e: `One day's work = 1/${x} + 1/${y} = ${x + y}/${x * y}. Time taken = ${x * y}/${x + y} = ${days} days.`,
  };
});

add("Pipes and Cisterns", (r) => {
  const [x0, y0] = r.pick([
    [12, 24],
    [10, 15],
    [6, 12],
    [20, 30],
    [8, 24],
    [15, 30],
    [9, 18],
    [16, 48],
    [5, 20],
    [18, 9],
  ]);
  const k = r.range(1, 2);
  const x = x0 * k;
  const y = y0 * k;
  const hours = (x * y) / (x + y);
  if (!Number.isInteger(hours)) return null;
  return {
    q: `Pipe A can fill a cistern in ${x} hours and pipe B can fill it in ${y} hours. If both pipes are opened together, in how many hours will the cistern be full?`,
    correct: hours,
    wrong: num(r, hours, [x + y, hours + 2, hours - 1, hours * 2, x, y]),
    e: `Part filled in 1 hour = 1/${x} + 1/${y} = ${x + y}/${x * y}. Time = ${x * y}/${x + y} = ${hours} hours.`,
  };
});

add("Time, Speed and Distance", (r) => {
  const s = r.pick([30, 40, 45, 50, 60, 72, 80, 90]);
  const t = r.range(2, 7);
  const d = s * t;
  return {
    q: `A car travels at a speed of ${s} km/h for ${t} hours. Find the distance covered.`,
    correct: `${d} km`,
    wrong: [`${d + s} km`, `${d - s} km`, `${s + t} km`, `${d * 2} km`, `${d + 10} km`],
    e: `Distance = speed \u00d7 time = ${s} \u00d7 ${t} = ${d} km.`,
  };
});

add("Time, Speed and Distance", (r) => {
  const s = r.pick([36, 54, 72, 90, 108]);
  const mps = (s * 5) / 18;
  const t = r.range(6, 24);
  const len = mps * t;
  return {
    q: `A train ${len} m long is running at ${s} km/h. How long will it take to cross a pole?`,
    correct: `${t} seconds`,
    wrong: [`${t + 2} seconds`, `${Math.max(2, t - 2)} seconds`, `${t * 2} seconds`, `${t + 1} seconds`, `${len} seconds`],
    e: `Speed = ${s} \u00d7 5/18 = ${mps} m/s. Time = ${len} / ${mps} = ${t} seconds.`,
  };
});

add("Time, Speed and Distance", (r) => {
  const s = r.pick([36, 54, 72, 90]);
  const mps = (s * 5) / 18;
  const len = mps * r.range(6, 14);
  const plat = mps * r.range(4, 20);
  const t = (len + plat) / mps;
  return {
    q: `A train ${len} m long is running at ${s} km/h. How much time will it take to cross a platform ${plat} m long?`,
    correct: `${t} seconds`,
    wrong: [`${len / mps} seconds`, `${plat / mps} seconds`, `${t + 2} seconds`, `${t - 1} seconds`, `${t * 2} seconds`],
    e: `Total distance = ${len} + ${plat} = ${len + plat} m. Time = ${len + plat} / ${mps} = ${t} seconds.`,
  };
});

add("Boats and Streams", (r) => {
  const b = r.pick([8, 10, 12, 15, 18, 20]);
  const s = r.pick([2, 3, 4, 5]);
  return {
    q: `The speed of a boat in still water is ${b} km/h and the speed of the stream is ${s} km/h. Find the speed of the boat downstream.`,
    correct: `${b + s} km/h`,
    wrong: [`${b - s} km/h`, `${b} km/h`, `${b + 2 * s} km/h`, `${b * s} km/h`],
    e: `Downstream speed = speed in still water + stream speed = ${b} + ${s} = ${b + s} km/h.`,
  };
});

add("Boats and Streams", (r) => {
  const b = r.pick([10, 12, 15, 18]);
  const s = r.pick([2, 3, 4]);
  const d = (b + s) * r.range(2, 6);
  const t = d / (b + s);
  return {
    q: `A boat whose speed in still water is ${b} km/h goes ${d} km downstream in a stream flowing at ${s} km/h. Find the time taken.`,
    correct: `${t} hours`,
    wrong: [`${d / (b - s)} hours`, `${t + 1} hours`, `${t + 2} hours`, `${d / b} hours`],
    e: `Downstream speed = ${b} + ${s} = ${b + s} km/h. Time = ${d} / ${b + s} = ${t} hours.`,
  };
});

add("Mixture and Alligation", (r) => {
  const m = r.range(2, 8);
  const w = r.range(2, 8);
  const k = r.range(2, 9);
  const total = (m + w) * k;
  return {
    q: `A mixture of ${total} litres contains milk and water in the ratio ${m} : ${w}. Find the quantity of water in the mixture.`,
    correct: `${w * k} litres`,
    wrong: [`${m * k} litres`, `${total / 2} litres`, `${w * k + 5} litres`, `${w * k - 2} litres`],
    e: `Total parts = ${m + w}. Water = (${w}/${m + w}) \u00d7 ${total} = ${w * k} litres.`,
  };
});

add("LCM and HCF", (r) => {
  const a = r.range(4, 24);
  const b = r.range(4, 24);
  if (a === b) return null;
  const g = gcd(a, b);
  const l = (a * b) / g;
  return {
    q: `Find the LCM of ${a} and ${b}.`,
    correct: l,
    wrong: num(r, l, [a * b, g, l * 2, l / 2, a + b, l + a]),
    e: `HCF of ${a} and ${b} is ${g}. LCM = (${a} \u00d7 ${b}) / ${g} = ${l}.`,
  };
});

add("LCM and HCF", (r) => {
  const a = r.range(6, 30);
  const b = r.range(6, 30);
  if (a === b) return null;
  const g = gcd(a, b);
  return {
    q: `Find the HCF of ${a} and ${b}.`,
    correct: g,
    wrong: num(r, g, [a * b, (a * b) / g, g * 2, g + 1, Math.min(a, b), a + b]),
    e: `By Euclid's algorithm the greatest common divisor of ${a} and ${b} is ${g}.`,
  };
});

add("Number System", (r) => {
  const d = r.pick([7, 9, 11, 12, 13, 17, 19]);
  const q0 = r.range(10, 90);
  const rem = r.range(0, d - 1);
  const n = d * q0 + rem;
  return {
    q: `What is the remainder when ${n} is divided by ${d}?`,
    correct: rem,
    wrong: num(r, rem === 0 ? 0 : rem, [rem + 1, rem + 2, d - 1, rem === 0 ? 1 : 0, d - rem]).map(String),
    e: `${d} \u00d7 ${q0} = ${d * q0}, so ${n} = ${d * q0} + ${rem}. The remainder is ${rem}.`,
  };
});

add("Number System", (r) => {
  const base = r.pick([2, 3, 7, 8, 9, 12]);
  const n = r.range(1, 40);
  const cycle = [];
  let v = 1;
  for (let i = 0; i < 4; i++) {
    v = (v * base) % 10;
    cycle.push(v);
  }
  const digit = cycle[(n - 1) % 4];
  return {
    q: `Find the unit digit of ${base}^${n}.`,
    correct: digit,
    wrong: num(r, digit === 0 ? 0 : digit, [digit + 1, digit + 2, (digit + 3) % 10, (digit + 5) % 10, base % 10]).map(String),
    e: `The unit digit of powers of ${base} repeats in a cycle. For ${base}^${n} the unit digit is ${digit}.`,
  };
});

add("Simplification", (r) => {
  const a = r.range(5, 40);
  const b = r.range(2, 12);
  const c = r.range(2, 9);
  const e = r.range(2, 9);
  const k = r.range(2, 12);
  const d = e * k;
  const ans = a + b * c - k;
  return {
    q: `Simplify: ${a} + ${b} \u00d7 ${c} \u2212 ${d} \u00f7 ${e}`,
    correct: ans,
    wrong: num(r, ans, [ans + 1, ans - 1, ans + b, ans - c, a + b * c + k, ans + 2]),
    e: `By BODMAS: ${d} \u00f7 ${e} = ${k}, ${b} \u00d7 ${c} = ${b * c}. So ${a} + ${b * c} \u2212 ${k} = ${ans}.`,
  };
});

add("Square Roots", (r) => {
  const n = r.range(4, 40);
  return {
    q: `Find the value of \u221a${n * n}.`,
    correct: n,
    wrong: num(r, n, [n + 1, n - 1, n * 2, n + 2, Math.floor(n / 2)]),
    e: `${n} \u00d7 ${n} = ${n * n}, so \u221a${n * n} = ${n}.`,
  };
});

add("Cube Roots", (r) => {
  const n = r.range(2, 12);
  return {
    q: `Find the value of \u221b${n * n * n}.`,
    correct: n,
    wrong: num(r, n, [n + 1, n - 1, n * 2, n + 2, n * 3]),
    e: `${n}\u00b3 = ${n * n * n}, so the cube root of ${n * n * n} is ${n}.`,
  };
});

add("Algebra", (r) => {
  const a = r.range(2, 12);
  const b = r.range(2, 12);
  const s = a + b;
  const p = a * b;
  const ans = s * s - 2 * p;
  return {
    q: `If a + b = ${s} and ab = ${p}, find the value of a\u00b2 + b\u00b2.`,
    correct: ans,
    wrong: num(r, ans, [s * s, s * s + 2 * p, p * 2, ans + 1, ans - 1]),
    e: `a\u00b2 + b\u00b2 = (a + b)\u00b2 \u2212 2ab = ${s}\u00b2 \u2212 2 \u00d7 ${p} = ${ans}.`,
  };
});

add("Algebra", (r) => {
  const k = r.range(2, 9);
  const ans = k * k - 2;
  return {
    q: `If x + 1/x = ${k}, find the value of x\u00b2 + 1/x\u00b2.`,
    correct: ans,
    wrong: num(r, ans, [k * k, k * k + 2, ans + 1, ans - 1, k * 2]),
    e: `x\u00b2 + 1/x\u00b2 = (x + 1/x)\u00b2 \u2212 2 = ${k}\u00b2 \u2212 2 = ${ans}.`,
  };
});

add("Mensuration", (r) => {
  const l = r.range(5, 40);
  const w = r.range(3, 30);
  return {
    q: `Find the area of a rectangle whose length is ${l} cm and breadth is ${w} cm.`,
    correct: `${l * w} cm\u00b2`,
    wrong: [`${2 * (l + w)} cm\u00b2`, `${l + w} cm\u00b2`, `${l * w * 2} cm\u00b2`, `${l * (w + 2)} cm\u00b2`],
    e: `Area = length \u00d7 breadth = ${l} \u00d7 ${w} = ${l * w} cm\u00b2.`,
  };
});

add("Mensuration", (r) => {
  const s = r.range(4, 30);
  return {
    q: `The side of a square is ${s} cm. Find its perimeter.`,
    correct: `${4 * s} cm`,
    wrong: [`${s * s} cm`, `${2 * s} cm`, `${s + 4} cm`, `${4 * s + 4} cm`],
    e: `Perimeter of a square = 4 \u00d7 side = 4 \u00d7 ${s} = ${4 * s} cm.`,
  };
});

add("Mensuration", (r) => {
  const rad = r.range(1, 10) * 7;
  const area = (22 / 7) * rad * rad;
  return {
    q: `Find the area of a circle of radius ${rad} cm. (Take \u03c0 = 22/7)`,
    correct: `${area} cm\u00b2`,
    wrong: [`${2 * (22 / 7) * rad} cm\u00b2`, `${(22 / 7) * rad} cm\u00b2`, `${area / 2} cm\u00b2`, `${area + 154} cm\u00b2`],
    e: `Area = \u03c0r\u00b2 = (22/7) \u00d7 ${rad}\u00b2 = ${area} cm\u00b2.`,
  };
});

add("Mensuration", (r) => {
  const rad = r.range(1, 8) * 7;
  const h = r.range(5, 30);
  const vol = (22 / 7) * rad * rad * h;
  return {
    q: `Find the volume of a cylinder of radius ${rad} cm and height ${h} cm. (Take \u03c0 = 22/7)`,
    correct: `${vol} cm\u00b3`,
    wrong: [`${(22 / 7) * rad * h} cm\u00b3`, `${vol / h} cm\u00b3`, `${2 * (22 / 7) * rad * h} cm\u00b3`, `${vol / 2} cm\u00b3`],
    e: `Volume = \u03c0r\u00b2h = (22/7) \u00d7 ${rad}\u00b2 \u00d7 ${h} = ${vol} cm\u00b3.`,
  };
});

add("Mensuration", (r) => {
  const b = r.range(6, 30);
  const h = r.range(4, 24);
  return {
    q: `The base of a triangle is ${b} cm and its height is ${h} cm. Find its area.`,
    correct: `${(b * h) / 2} cm\u00b2`,
    wrong: [`${b * h} cm\u00b2`, `${b + h} cm\u00b2`, `${(b * h) / 2 + b} cm\u00b2`, `${(b * h) / 4} cm\u00b2`],
    e: `Area = \u00bd \u00d7 base \u00d7 height = \u00bd \u00d7 ${b} \u00d7 ${h} = ${(b * h) / 2} cm\u00b2.`,
  };
});

add("Trigonometry", (r) => {
  const terms = [
    ["sin 30\u00b0", 0.5],
    ["cos 60\u00b0", 0.5],
    ["sin 90\u00b0", 1],
    ["cos 0\u00b0", 1],
    ["tan 45\u00b0", 1],
    ["cot 45\u00b0", 1],
    ["sin 0\u00b0", 0],
    ["tan 0\u00b0", 0],
    ["sec 0\u00b0", 1],
    ["cosec 90\u00b0", 1],
  ];
  const [t1, v1] = r.pick(terms);
  let [t2, v2] = r.pick(terms);
  if (t1 === t2) [t2, v2] = r.pick(terms);
  if (t1 === t2) return null;
  const ans = v1 + v2;
  return {
    q: `Find the value of ${t1} + ${t2}.`,
    correct: ans,
    wrong: num(r, ans === 0 ? 0 : ans, [ans + 0.5, ans + 1, ans - 0.5, ans * 2, 0.5, 1]).map(String),
    e: `${t1} = ${v1} and ${t2} = ${v2}. Their sum is ${ans}.`,
  };
});

add("Trigonometry", (r) => {
  const data = [
    ["sin \u03b8 = 1/2", "30\u00b0"],
    ["cos \u03b8 = 1/2", "60\u00b0"],
    ["tan \u03b8 = 1", "45\u00b0"],
    ["sin \u03b8 = 1", "90\u00b0"],
    ["cos \u03b8 = 0", "90\u00b0"],
    ["sin \u03b8 = 0", "0\u00b0"],
    ["tan \u03b8 = 0", "0\u00b0"],
  ];
  const [cond, angle] = r.pick(data);
  return {
    q: `If ${cond}, where \u03b8 is an acute angle or a right angle, find \u03b8.`,
    correct: angle,
    wrong: ["0\u00b0", "30\u00b0", "45\u00b0", "60\u00b0", "90\u00b0"].filter((x) => x !== angle).slice(0, 3),
    e: `From the standard trigonometric table, ${cond} gives \u03b8 = ${angle}.`,
  };
});

add("Fractions", (r) => {
  const list = [];
  while (list.length < 4) {
    const b = r.range(3, 12);
    const a = r.range(1, b - 1);
    const v = a / b;
    if (list.some((x) => Math.abs(x.v - v) < 0.0001)) continue;
    list.push({ a, b, v });
  }
  const best = list.reduce((m, x) => (x.v > m.v ? x : m));
  return {
    q: `Which of the following fractions is the largest? ${list.map((x) => frac(x.a, x.b)).join(", ")}`,
    correct: frac(best.a, best.b),
    wrong: list.filter((x) => x !== best).map((x) => frac(x.a, x.b)),
    e: `Comparing the decimal values, ${frac(best.a, best.b)} = ${(best.v).toFixed(3)} is the largest.`,
  };
});

add("Partnership", (r) => {
  const x = r.range(2, 9) * 1000;
  const y = r.range(2, 9) * 1000;
  const profit = (x + y) * r.range(1, 8);
  const share = (profit * x) / (x + y);
  return {
    q: `A and B invest ${money(x)} and ${money(y)} respectively in a business. If the annual profit is ${money(profit)}, find A's share.`,
    correct: share,
    wrong: num(r, share, [profit - share, profit / 2, share + 100, share - 100, (profit * y) / (x + y)]),
    e: `Profit is shared in the ratio of investment, ${x} : ${y}. A's share = (${x}/${x + y}) \u00d7 ${profit} = ${money(share)}.`,
  };
});

add("Ages", (r) => {
  const a = r.range(2, 6);
  const b = r.range(a + 1, a + 5);
  const k = r.range(4, 14);
  const A = a * k;
  const B = b * k;
  return {
    q: `The present ages of A and B are in the ratio ${a} : ${b}. If A is ${A} years old, how old is B?`,
    correct: `${B} years`,
    wrong: [`${B + 4} years`, `${B - 2} years`, `${A + b} years`, `${B * 2} years`],
    e: `If A's age is ${A} = ${a} \u00d7 ${k}, then B's age = ${b} \u00d7 ${k} = ${B} years.`,
  };
});

module.exports = { SECTION, fams };

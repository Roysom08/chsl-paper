"use strict";

const { num } = require("./util");

const SECTION = "General Intelligence";
const fams = [];
const add = (topic, fn) => fams.push({ topic, fn });

const NAMES = ["Amit", "Rahul", "Suresh", "Kiran", "Pooja", "Neha", "Ravi", "Anil", "Meena", "Sunita", "Rohit", "Vikas", "Deepa", "Anita", "Manoj", "Priya", "Arjun", "Kavita", "Sanjay", "Rekha"];
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const pickNames = (r, n) => r.sample(NAMES, n);

/* ---------------- series ---------------- */

add("Number Series", (r) => {
  const kind = r.int(6);
  let seq = [];
  let next = 0;
  if (kind === 0) {
    const a = r.range(2, 30);
    const d = r.range(2, 12);
    for (let i = 0; i < 5; i++) seq.push(a + i * d);
    next = a + 5 * d;
  } else if (kind === 1) {
    const a = r.range(1, 6);
    const m = r.range(2, 4);
    for (let i = 0; i < 5; i++) seq.push(a * Math.pow(m, i));
    next = a * Math.pow(m, 5);
  } else if (kind === 2) {
    const a = r.range(1, 9);
    for (let i = 0; i < 5; i++) seq.push((a + i) * (a + i));
    next = (a + 5) * (a + 5);
  } else if (kind === 3) {
    const a = r.range(2, 20);
    let step = r.range(2, 5);
    for (let i = 0; i < 5; i++) {
      seq.push(a + (step * i * (i + 1)) / 2);
    }
    next = a + (step * 5 * 6) / 2;
  } else if (kind === 4) {
    const a = r.range(2, 12);
    const d = r.range(2, 6);
    for (let i = 0; i < 5; i++) seq.push(a + i * i * d);
    next = a + 25 * d;
  } else {
    const a = r.range(3, 40);
    const d = r.range(2, 9);
    for (let i = 0; i < 5; i++) seq.push(a - i * d);
    next = a - 5 * d;
  }
  return {
    q: `Find the next term in the series: ${seq.join(", ")}, ?`,
    correct: next,
    wrong: num(r, next, [next + 1, next - 1, next + 2, next - 2, next * 2, seq[4]]),
    e: `The pattern continues in the same order, so the next term is ${next}.`,
  };
});

add("Letter Series", (r) => {
  const start = r.range(0, 12);
  const step = r.range(2, 5);
  const seq = [];
  for (let i = 0; i < 5; i++) seq.push(LETTERS[start + i * step]);
  const next = LETTERS[start + 5 * step] || "?";
  if (next === "?") return null;
  return {
    q: `Find the next term in the series: ${seq.join(", ")}, ?`,
    correct: next,
    wrong: [-2, -1, 1, 2, 3].map((k) => LETTERS[LETTERS.indexOf(next) + k]).filter(Boolean),
    e: `Each letter moves ${step} places forward in the alphabet, so the next letter is ${next}.`,
  };
});

add("Letter Series", (r) => {
  const start = r.range(0, 12);
  const step = r.range(2, 4);
  const seq = [];
  for (let i = 0; i < 5; i++) seq.push(LETTERS[start + i * step]);
  const missing = (r.int(3) + 1);
  const answer = seq[missing];
  seq[missing] = "?";
  return {
    q: `Find the missing term in the series: ${seq.join(", ")}`,
    correct: answer,
    wrong: [-2, -1, 1, 2, 3].map((k) => LETTERS[LETTERS.indexOf(answer) + k]).filter(Boolean),
    e: `The series moves ${step} letters forward each time, so the missing letter is ${answer}.`,
  };
});

add("Alphanumeric Series", (r) => {
  const a = r.range(1, 9);
  const letterStart = r.range(0, 10);
  const seq = [];
  for (let i = 0; i < 5; i++) seq.push(`${a + 2 * i}${LETTERS[letterStart + 2 * i]}`);
  const nextNum = a + 10;
  const nextLetter = LETTERS[letterStart + 10];
  if (!nextLetter) return null;
  return {
    q: `Find the next term in the series: ${seq.join(", ")}, ?`,
    correct: `${nextNum}${nextLetter}`,
    wrong: [`${nextNum - 1}${nextLetter}`, `${nextNum}${LETTERS[letterStart + 9]}`, `${nextNum + 2}${nextLetter}`, `${nextNum}${LETTERS[letterStart + 11]}`],
    e: `The numbers increase by 2 and the letters move 2 places forward, so the next term is ${nextNum}${nextLetter}.`,
  };
});

/* ---------------- coding ---------------- */

const WORDS = ["CAT", "DOG", "BIRD", "FISH", "LION", "TIGER", "APPLE", "MANGO", "TABLE", "CHAIR", "WATER", "HOUSE", "RIVER", "PLANT", "TRAIN", "PHONE", "PAPER", "LIGHT", "STONE", "CLOUD", "MONEY", "HORSE", "SNAKE", "CROWD", "BRAIN", "GRASS", "SMILE", "STORM", "FRUIT", "BREAD", "MUSIC", "NIGHT", "GREEN", "BLACK", "WHITE", "TEACH", "LEARN", "WRITE", "SPEAK", "THINK", "EARTH", "OCEAN", "FIELD", "SWEET", "BRAVE", "QUICK", "HAPPY", "YOUNG", "WORLD", "PLACE"];

const shiftWord = (word, k) => word.split("").map((ch) => LETTERS[(LETTERS.indexOf(ch) + k + 26) % 26]).join("");

add("Coding-Decoding", (r) => {
  const pair = r.sample(WORDS.filter((w) => w.length <= 5), 2);
  const k = r.range(1, 4);
  const [example, target] = pair;
  return {
    q: `In a certain code language, ${example} is written as ${shiftWord(example, k)}. How will ${target} be written in that code?`,
    correct: shiftWord(target, k),
    wrong: [shiftWord(target, k + 1), shiftWord(target, k - 1), shiftWord(target, Math.min(5, k + 2)), shiftWord(target, 0)],
    e: `Every letter is moved ${k} place${k > 1 ? "s" : ""} forward, so ${target} becomes ${shiftWord(target, k)}.`,
  };
});

add("Coding-Decoding", (r) => {
  const src = r.pick(WORDS.filter((w) => w.length >= 5));
  const k = r.range(1, 3);
  const coded = shiftWord(src, k);
  return {
    q: `In a certain code language, ${coded} is written as ${src}. What is the rule of the code?`,
    correct: `Each letter is moved ${k} place${k > 1 ? "s" : ""} backward`,
    wrong: [
      `Each letter is moved ${k} place${k > 1 ? "s" : ""} forward`,
      `Each letter is replaced by the next vowel`,
      `The letters are written in reverse order`,
      `Each letter is moved ${k + 1} places backward`,
    ],
    e: `Comparing the two words letter by letter, each letter of the code is ${k} place${k > 1 ? "s" : ""} ahead, so the rule is ${k} place${k > 1 ? "s" : ""} backward.`,
  };
});

/* ---------------- analogy ---------------- */

const ANALOGY = [
  { a: "Doctor", b: "Hospital", rel: "profession and workplace", group: ["Teacher", "School", "Chef", "Kitchen", "Farmer", "Field", "Pilot", "Cockpit", "Judge", "Court"] },
  { a: "Fish", b: "Water", rel: "animal and habitat", group: ["Bird", "Sky", "Lion", "Forest", "Camel", "Desert", "Whale", "Ocean", "Frog", "Pond"] },
  { a: "Pen", b: "Write", rel: "tool and its use", group: ["Knife", "Cut", "Hammer", "Hit", "Scissors", "Cut", "Spoon", "Eat", "Needle", "Stitch"] },
  { a: "Cow", b: "Calf", rel: "animal and young one", group: ["Dog", "Puppy", "Cat", "Kitten", "Horse", "Foal", "Sheep", "Lamb", "Goat", "Kid"] },
  { a: "Author", b: "Book", rel: "creator and creation", group: ["Painter", "Painting", "Sculptor", "Statue", "Composer", "Symphony", "Architect", "Building", "Poet", "Poem"] },
  { a: "Bird", b: "Nest", rel: "animal and home", group: ["Bee", "Hive", "Spider", "Web", "Rabbit", "Burrow", "Ant", "Anthill", "Lion", "Den"] },
  { a: "Eye", b: "See", rel: "organ and function", group: ["Ear", "Hear", "Nose", "Smell", "Tongue", "Taste", "Skin", "Touch", "Hand", "Hold"] },
  { a: "Hot", b: "Cold", rel: "opposite pair", group: ["Light", "Dark", "Tall", "Short", "Fast", "Slow", "Rich", "Poor", "Wide", "Narrow"] },
  { a: "Seed", b: "Tree", rel: "source and product", group: ["Egg", "Bird", "Milk", "Butter", "Flour", "Bread", "Grape", "Wine", "Clay", "Pot"] },
  { a: "Teacher", b: "Teach", rel: "person and action", group: ["Singer", "Sing", "Dancer", "Dance", "Driver", "Drive", "Writer", "Write", "Player", "Play"] },
];

const analogyPairs = (g) => {
  const out = [];
  for (let i = 0; i < g.length; i += 2) out.push([g[i], g[i + 1]]);
  return out;
};

add("Analogy", (r) => {
  const set = r.pick(ANALOGY);
  const pairs = analogyPairs(set.group);
  if (pairs.length < 4) return null;
  const correct = r.pick(pairs);
  const others = pairs.filter((p) => p[1] !== correct[1]);
  if (others.length < 3) return null;
  const wrong = r.sample(others, 3).map((p) => p[1]);
  return {
    q: `${set.a} : ${set.b} : : ${correct[0]} : ?`,
    correct: correct[1],
    wrong,
    e: `The relation here is ${set.rel}: ${correct[0]} and ${correct[1]} are connected in the same way as ${set.a} and ${set.b}.`,
  };
});

const CATEGORIES = [
  ["Fruit", ["Apple", "Mango", "Banana", "Orange", "Guava"]],
  ["Bird", ["Parrot", "Sparrow", "Crow", "Peacock", "Eagle"]],
  ["Metal", ["Iron", "Copper", "Zinc", "Gold", "Silver"]],
  ["Colour", ["Red", "Blue", "Green", "Yellow", "Violet"]],
  ["Planet", ["Mars", "Venus", "Jupiter", "Saturn", "Mercury"]],
  ["Vegetable", ["Potato", "Onion", "Carrot", "Cabbage", "Radish"]],
  ["Flower", ["Rose", "Lotus", "Lily", "Jasmine", "Marigold"]],
  ["Instrument", ["Guitar", "Flute", "Violin", "Tabla", "Sitar"]],
  ["River", ["Ganga", "Yamuna", "Godavari", "Krishna", "Narmada"]],
  ["Continent", ["Asia", "Africa", "Europe", "Australia", "Antarctica"]],
  ["Sense Organ", ["Eye", "Ear", "Nose", "Tongue", "Skin"]],
  ["Season", ["Summer", "Winter", "Monsoon", "Spring", "Autumn"]],
  ["Cereal", ["Wheat", "Rice", "Maize", "Barley", "Millet"]],
  ["Currency", ["Rupee", "Dollar", "Yen", "Euro", "Pound"]],
  ["National Park", ["Kaziranga", "Gir", "Sundarbans", "Bandipur", "Ranthambore"]],
  ["Dance Form", ["Kathak", "Bharatanatyam", "Kathakali", "Odissi", "Manipuri"]],
  ["Month", ["January", "March", "June", "August", "October"]],
  ["Ordinal", ["First", "Second", "Third", "Fourth", "Fifth"]],
  ["Game", ["Chess", "Cricket", "Hockey", "Tennis", "Football"]],
  ["Occupation", ["Doctor", "Engineer", "Teacher", "Lawyer", "Farmer"]],
];

add("Odd One Out", (r) => {
  const cats = r.sample(CATEGORIES, 2);
  const [name, members] = cats[0];
  const [otherName, otherMembers] = cats[1];
  const three = r.sample(members, 3);
  const odd = r.pick(otherMembers);
  const options = r.shuffle(three.concat([odd]));
  return {
    q: `Find the odd one out: ${options.join(", ")}`,
    correct: odd,
    wrong: three,
    e: `${three.join(", ")} are ${name.toLowerCase()}s, while ${odd} is a ${otherName.toLowerCase()}.`,
  };
});

add("Odd One Out", (r) => {
  const kind = r.int(4);
  let nums = [];
  let odd = 0;
  let note = "";
  if (kind === 0) {
    const base = r.range(2, 9);
    const ok = [base, base * 2, base * 3];
    odd = base * 3 + 1;
    nums = ok.concat([odd]);
    note = `${ok.join(", ")} are multiples of ${base}, while ${odd} is not.`;
  } else if (kind === 1) {
    const roots = r.sample([4, 5, 6, 7, 8, 9], 3);
    const squares = roots.map((n) => n * n);
    odd = squares[2] + 1;
    nums = squares.concat([odd]);
    note = `${squares.join(", ")} are perfect squares, while ${odd} is not.`;
  } else if (kind === 2) {
    const primes = r.sample([11, 13, 17, 19, 23, 29, 31, 37], 3);
    odd = 21;
    nums = primes.concat([odd]);
    note = `${primes.join(", ")} are prime numbers, while ${odd} is composite.`;
  } else {
    const a = r.range(3, 12);
    const d = r.range(2, 6);
    const seq = [a, a + d, a + 2 * d];
    odd = a + 2 * d + 1;
    nums = seq.concat([odd]);
    note = `${seq.join(", ")} follow a difference of ${d}, while ${odd} does not fit the pattern.`;
  }
  const options = r.shuffle(nums.map(String));
  return {
    q: `Find the odd one out: ${options.join(", ")}`,
    correct: String(odd),
    wrong: nums.filter((n) => n !== odd).map(String),
    e: note,
  };
});

add("Analogy", (r) => {
  const set = r.pick(ANALOGY);
  const pairs = analogyPairs(set.group);
  if (pairs.length < 4) return null;
  const correct = r.pick(pairs);
  const wrong = r.sample(pairs.filter((p) => p[0] !== correct[0]), 3).map((p) => p[0]);
  return {
    q: `? : ${correct[1]} : : ${set.a} : ${set.b}`,
    correct: correct[0],
    wrong,
    e: `The relation is ${set.rel}, so the missing word is ${correct[0]}.`,
  };
});

/* ---------------- relations, direction, rank ---------------- */

const MALES = ["Amit", "Rahul", "Suresh", "Ravi", "Anil", "Rohit", "Vikas", "Manoj", "Arjun", "Sanjay"];
const FEMALES = ["Pooja", "Neha", "Meena", "Sunita", "Deepa", "Anita", "Priya", "Kavita", "Rekha", "Shreya"];

add("Blood Relations", (r) => {
  const [m1, m2] = r.sample(MALES, 2);
  const [f1, f2] = r.sample(FEMALES, 2);
  const data = [
    { q: `${m1} is the son of ${f1}. ${f1} is the sister of ${m2}. How is ${m1} related to ${m2}?`, a: "Nephew", w: ["Niece", "Uncle", "Brother"], e: `${m1} is the son of ${f1}, and ${f1} is ${m2}'s sister, so ${m1} is ${m2}'s nephew.` },
    { q: `${f1} is the daughter of ${m1}. ${m1} is the brother of ${f2}. How is ${f1} related to ${f2}?`, a: "Niece", w: ["Nephew", "Aunt", "Sister"], e: `${f1} is the daughter of ${m1}, and ${m1} is ${f2}'s brother, so ${f1} is ${f2}'s niece.` },
    { q: `${m1} is the father of ${m2}. ${m2} is the son of ${f1}. How is ${m1} related to ${f1}?`, a: "Husband", w: ["Brother", "Father", "Son"], e: `${m2} is the son of both ${m1} and ${f1}, so ${m1} is the husband of ${f1}.` },
    { q: `${f1} is the mother of ${m1}. ${m1} is the brother of ${f2}. How is ${f1} related to ${f2}?`, a: "Mother", w: ["Aunt", "Sister", "Grandmother"], e: `${m1} and ${f2} are siblings, and ${f1} is the mother of ${m1}, so ${f1} is also the mother of ${f2}.` },
    { q: `${m1} is the brother of ${f1}. ${f1} is the daughter of ${m2}. How is ${m1} related to ${m2}?`, a: "Son", w: ["Daughter", "Father", "Brother"], e: `${f1} is the daughter of ${m2}, and ${m1} is her brother, so ${m1} is the son of ${m2}.` },
    { q: `${f1} is the sister of ${m1}. ${m1} is the son of ${f2}. How is ${f1} related to ${f2}?`, a: "Daughter", w: ["Son", "Mother", "Sister"], e: `${m1} is the son of ${f2}, and ${f1} is his sister, so ${f1} is the daughter of ${f2}.` },
  ];
  const d = data[r.int(data.length)];
  return { q: d.q, correct: d.a, wrong: d.w, e: d.e };
});

add("Direction Sense", (r) => {
  const [a, b, c] = r.pick([
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [9, 12, 15],
    [8, 15, 17],
    [7, 24, 25],
  ]);
  const name = r.pick(["A man", "A boy", "Ravi", "A traveller", "A cyclist"]);
  return {
    q: `${name} walks ${a} km towards north, then turns right and walks ${b} km. How far is he from the starting point?`,
    correct: `${c} km`,
    wrong: [`${a + b} km`, `${b - a} km`, `${c + 2} km`, `${a} km`, `${b} km`],
    e: `The two paths are perpendicular, so distance = \u221a(${a}\u00b2 + ${b}\u00b2) = \u221a(${a * a} + ${b * b}) = ${c} km.`,
  };
});

add("Direction Sense", (r) => {
  const dirs = ["North", "East", "South", "West"];
  const start = r.int(4);
  const turn = r.pick([90, 180, 270]);
  const clock = r.pick(["clockwise", "anticlockwise"]);
  const dir = clock === "clockwise" ? 1 : -1;
  const end = (start + (dir * turn) / 90 + 400) % 4;
  return {
    q: `A person facing ${dirs[start]} turns ${turn}\u00b0 ${clock}. Which direction is the person facing now?`,
    correct: dirs[end],
    wrong: dirs.filter((_, i) => i !== end),
    e: `Turning ${turn}\u00b0 ${clock} from ${dirs[start]} gives ${dirs[end]}.`,
  };
});

add("Ranking", (r) => {
  const p = r.range(3, 25);
  const q = r.range(3, 25);
  const total = p + q - 1;
  const name = r.pick(NAMES);
  return {
    q: `In a row of students, ${name} is ${p}th from the left and ${q}th from the right. How many students are there in the row?`,
    correct: total,
    wrong: num(r, total, [p + q, p + q + 1, total + 1, total - 1, Math.abs(p - q)]),
    e: `Total students = position from left + position from right \u2212 1 = ${p} + ${q} \u2212 1 = ${total}.`,
  };
});

add("Ranking", (r) => {
  const p = r.range(5, 25);
  const q = r.range(2, p - 1);
  const between = p - q - 1;
  const name = r.pick(NAMES);
  return {
    q: `In a row of students, ${name} is ${p}th from the left. A student who is ${q}th from the left stands ahead of him. How many students are between them?`,
    correct: between,
    wrong: num(r, between, [between + 1, between + 2, p - q, p + q, between - 1]),
    e: `Students between them = ${p} \u2212 ${q} \u2212 1 = ${between}.`,
  };
});

add("Ordering", (r) => {
  const names = pickNames(r, 4);
  const tallest = names[0];
  const shortest = names[3];
  const ask = r.int(2);
  return {
    q: `${names[0]} is taller than ${names[1]}. ${names[1]} is taller than ${names[2]}. ${names[2]} is taller than ${names[3]}. Who is the ${ask === 0 ? "tallest" : "shortest"}?`,
    correct: ask === 0 ? tallest : shortest,
    wrong: names.filter((n) => n !== (ask === 0 ? tallest : shortest)),
    e: `Arranging them by height gives ${names.join(" > ")}, so ${ask === 0 ? tallest : shortest} is the ${ask === 0 ? "tallest" : "shortest"}.`,
  };
});

/* ---------------- clock, calendar, position ---------------- */

add("Clock", (r) => {
  const h = r.range(1, 12);
  const m = r.range(0, 29) * 2;
  let angle = Math.abs(30 * h - 5.5 * m);
  if (angle > 180) angle = 360 - angle;
  return {
    q: `Find the angle between the hour hand and the minute hand of a clock at ${h}:${String(m).padStart(2, "0")}.`,
    correct: `${angle}\u00b0`,
    wrong: [`${angle + 10}\u00b0`, `${Math.max(0, angle - 10)}\u00b0`, `${Math.min(350, angle + 20)}\u00b0`, `${Math.max(5, 180 - angle)}\u00b0`],
    e: `Angle = |30H \u2212 5.5M| = |30 \u00d7 ${h} \u2212 5.5 \u00d7 ${m}| = ${angle}\u00b0.`,
  };
});

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

add("Calendar", (r) => {
  const year = r.range(1950, 2030);
  const month = r.int(12);
  const day = r.range(1, 28);
  const d = new Date(Date.UTC(year, month, day));
  const ans = DAYS[d.getUTCDay()];
  return {
    q: `What day of the week was ${day} ${MONTHS[month]} ${year}?`,
    correct: ans,
    wrong: DAYS.filter((x) => x !== ans).slice(0, 3),
    e: `According to the calendar, ${day} ${MONTHS[month]} ${year} fell on a ${ans}.`,
  };
});

add("Alphabet Test", (r) => {
  const from = r.range(10, 24);
  const left = r.range(2, 9);
  const idx = from - left - 1;
  if (idx < 0) return null;
  return {
    q: `Which letter is ${left}th to the left of the ${from}th letter from the left in the English alphabet?`,
    correct: LETTERS[idx],
    wrong: [LETTERS[idx + 1], LETTERS[idx - 1], LETTERS[from - 1], LETTERS[from + 1]].filter((c) => c && c !== LETTERS[idx]).slice(0, 3),
    e: `The ${from}th letter from the left is ${LETTERS[from - 1]}. Moving ${left} places to the left gives ${LETTERS[idx]}.`,
  };
});

add("Alphabet Test", (r) => {
  const pos = r.range(5, 22);
  const right = r.range(2, 6);
  const idx = pos + right - 1;
  if (idx > 25) return null;
  return {
    q: `Which letter is ${right}th to the right of the ${pos}th letter from the left in the English alphabet?`,
    correct: LETTERS[idx],
    wrong: [LETTERS[idx + 1], LETTERS[idx - 1], LETTERS[pos - 1], LETTERS[pos]].filter((c) => c && c !== LETTERS[idx]).slice(0, 3),
    e: `The ${pos}th letter is ${LETTERS[pos - 1]}. Moving ${right} places right gives ${LETTERS[idx]}.`,
  };
});

/* ---------------- logic ---------------- */

add("Mathematical Operations", (r) => {
  const rules = [
    { plus: "\u00d7", minus: "\u00f7", times: "\u2212", div: "+" },
    { plus: "\u2212", minus: "\u00d7", times: "\u00f7", div: "+" },
    { plus: "\u00f7", minus: "+", times: "\u00d7", div: "\u2212" },
  ];
  const rule = r.pick(rules);
  const map = { "+": rule.plus, "\u2212": rule.minus, "\u00d7": rule.times, "\u00f7": rule.div };
  const nums = [r.range(2, 15), r.range(2, 12), r.range(2, 9), r.range(2, 9)];
  const ops = ["+", "\u2212", "\u00d7"];
  const real = ops.map((o) => map[o]);
  const n = [nums[0]];
  const o = [];
  for (let i = 0; i < ops.length; i++) {
    if (real[i] === "\u00d7") n[n.length - 1] *= nums[i + 1];
    else if (real[i] === "\u00f7") {
      if (nums[i + 1] === 0 || n[n.length - 1] % nums[i + 1] !== 0) return null;
      n[n.length - 1] /= nums[i + 1];
    } else {
      o.push(real[i]);
      n.push(nums[i + 1]);
    }
  }
  let acc = n[0];
  for (let i = 0; i < o.length; i++) acc = o[i] === "+" ? acc + n[i + 1] : acc - n[i + 1];
  if (!Number.isInteger(acc) || acc <= 0) return null;
  const shown = [nums[0], real[0], nums[1], real[1], nums[2], real[2], nums[3]].join(" ");
  return {
    q: `If '+' means '\u00d7', '\u2212' means '\u00f7', '\u00d7' means '\u2212' and '\u00f7' means '+', then find the value of ${nums[0]} + ${nums[1]} \u2212 ${nums[2]} \u00d7 ${nums[3]}.`,
    correct: acc,
    wrong: num(r, acc, [acc + 1, acc - 1, acc + 2, acc * 2, acc + nums[0]]),
    e: `After replacing the signs the expression becomes ${shown} = ${acc}.`,
  };
});

add("Missing Number", (r) => {
  const kind = r.int(3);
  const rows = [];
  let missing = 0;
  let rule = "";
  if (kind === 0) {
    rule = "the third number is the sum of the first two";
    const a = r.range(2, 9), b = r.range(2, 9);
    const c = r.range(2, 9), d = r.range(2, 9);
    rows.push([a, b, a + b]);
    rows.push([c, d, c + d]);
    const e = r.range(3, 12), f = r.range(3, 12);
    missing = e + f;
    rows.push([e, f, "?"]);
  } else if (kind === 1) {
    rule = "the third number is the product of the first two";
    const a = r.range(2, 9), b = r.range(2, 9);
    const c = r.range(2, 7), d = r.range(2, 7);
    rows.push([a, b, a * b]);
    rows.push([c, d, c * d]);
    const e = r.range(3, 9), f = r.range(3, 9);
    missing = e * f;
    rows.push([e, f, "?"]);
  } else {
    rule = "the third number is the square of the first added to the second";
    const a = r.range(2, 6), b = r.range(2, 6);
    const c = r.range(2, 6), d = r.range(2, 6);
    rows.push([a, b, a * a + b]);
    rows.push([c, d, c * c + d]);
    const e = r.range(2, 6), f = r.range(2, 6);
    missing = e * e + f;
    rows.push([e, f, "?"]);
  }
  return {
    q: `Find the missing number: ${rows.map((row) => row.join(" ")).join(" / ")}`,
    correct: missing,
    wrong: num(r, missing, [missing + 1, missing - 1, missing + 2, missing / 2, missing + 5]),
    e: `In every row ${rule}, so the missing number is ${missing}.`,
  };
});

add("Dictionary Order", (r) => {
  const pool = ["Apple", "Apricot", "Bank", "Bangle", "Candle", "Candy", "Desk", "Doctor", "Eagle", "Engine", "Fabric", "Falcon", "Garden", "Giant", "Habit", "Harbour", "Island", "Ivory", "Jacket", "Jungle", "Kettle", "Kitten", "Ladder", "Lemon", "Machine", "Meadow", "Nation", "Needle", "Object", "Ocean", "Pencil", "Pilot", "Quiet", "Quilt", "Rabbit", "Rocket", "Saddle", "Silver", "Table", "Tiger", "Umbrella", "Union", "Valley", "Village", "Wagon", "Window", "Yellow", "Youth", "Zebra", "Zinc"];
  const words = r.sample(pool, 4);
  const sorted = words.slice().sort((a, b) => a.localeCompare(b));
  const askFirst = r.int(2) === 0;
  return {
    q: `Which word comes ${askFirst ? "first" : "last"} in a dictionary? ${words.join(", ")}`,
    correct: askFirst ? sorted[0] : sorted[3],
    wrong: askFirst ? sorted.slice(1) : sorted.slice(0, 3),
    e: `In dictionary order the words are ${sorted.join(", ")}, so ${askFirst ? sorted[0] : sorted[3]} comes ${askFirst ? "first" : "last"}.`,
  };
});

add("Venn Diagram", (r) => {
  const total = r.range(45, 90);
  const a = r.range(20, 45);
  const b = r.range(18, 40);
  const both = r.range(5, Math.min(a, b) - 2);
  const neither = total - (a + b - both);
  if (neither < 0) return null;
  const ask = r.int(2);
  const only = a - both;
  return {
    q: `In a group of ${total} students, ${a} play cricket, ${b} play football and ${both} play both games. How many students play ${ask === 0 ? "neither game" : "only cricket"}?`,
    correct: ask === 0 ? neither : only,
    wrong: num(r, ask === 0 ? neither : only, [a + b, a - both + 2, total - a, total - b, both]),
    e: ask === 0
      ? `Students playing at least one game = ${a} + ${b} \u2212 ${both} = ${a + b - both}. Neither = ${total} \u2212 ${a + b - both} = ${neither}.`
      : `Only cricket = ${a} \u2212 ${both} = ${only}.`,
  };
});

const TRIPLES = [
  ["cats", "animals", "mammals"],
  ["roses", "flowers", "plants"],
  ["pens", "stationery", "objects"],
  ["doctors", "graduates", "people"],
  ["dogs", "pets", "animals"],
  ["mangoes", "fruits", "foods"],
  ["rivers", "water bodies", "natural resources"],
  ["soldiers", "citizens", "people"],
  ["cars", "vehicles", "machines"],
  ["birds", "animals", "living beings"],
  ["metals", "elements", "substances"],
  ["novels", "books", "publications"],
  ["teachers", "professionals", "people"],
  ["laptops", "computers", "machines"],
  ["trees", "plants", "living beings"],
  ["stars", "celestial bodies", "objects"],
];

add("Syllogism", (r) => {
  const [a, b, c] = r.pick(TRIPLES);
  const kind = r.int(4);
  if (kind === 0) {
    return {
      q: `Statements: All ${a} are ${b}. All ${b} are ${c}. Which conclusion logically follows?`,
      correct: `All ${a} are ${c}`,
      wrong: [`All ${c} are ${a}`, `No ${a} are ${c}`, `Some ${c} are not ${a}`],
      e: `If every ${a} is a ${b} and every ${b} is a ${c}, then every ${a} must be a ${c}.`,
    };
  }
  if (kind === 1) {
    return {
      q: `Statements: Some ${a} are ${b}. All ${b} are ${c}. Which conclusion logically follows?`,
      correct: `Some ${a} are ${c}`,
      wrong: [`All ${a} are ${c}`, `No ${a} are ${c}`, `All ${c} are ${a}`],
      e: `The ${a} that are ${b} are also ${c}, so some ${a} are definitely ${c}.`,
    };
  }
  if (kind === 2) {
    return {
      q: `Statements: No ${a} are ${b}. All ${c} are ${a}. Which conclusion logically follows?`,
      correct: `No ${c} are ${b}`,
      wrong: [`Some ${b} are ${c}`, `All ${b} are ${c}`, `Some ${c} are ${b}`],
      e: `Every ${c} is an ${a}, and no ${a} is a ${b}, so no ${c} can be a ${b}.`,
    };
  }
  return {
    q: `Statements: All ${a} are ${b}. Some ${b} are ${c}. Which conclusion logically follows?`,
    correct: `Some ${b} are ${a}`,
    wrong: [`All ${b} are ${a}`, `Some ${a} are ${c}`, `No ${c} are ${a}`],
    e: `All ${a} are ${b} converts to some ${b} are ${a}. The link between ${a} and ${c} is not certain.`,
  };
});

/* ---------------- word formation ---------------- */

const SOURCES = ["TRANSPORTATION", "CONSTITUTION", "DEMONSTRATION", "ENVIRONMENT", "ADVERTISEMENT", "COMMUNICATION", "CELEBRATION", "INFORMATION", "EDUCATION", "GOVERNMENT"];
const CANDIDATES = ["note", "train", "port", "nation", "station", "action", "ration", "tan", "ant", "ton", "tin", "nation", "count", "coin", "unit", "test", "time", "ment", "event", "vent", "mention", "motion", "crate", "cater", "react", "trace", "tone", "stone", "nest", "rest", "east", "seat", "cart", "rat", "cat", "act", "art", "tap", "pan", "pat", "rot", "nor", "not", "net", "ten", "rent", "tent", "dent", "date", "data", "deal", "mean", "main", "name", "mine", "mind", "mend", "mode", "made", "man", "mane", "meat", "mate", "team", "tear", "rate", "read", "road", "rain", "rail", "nail", "line", "lane", "late", "land", "lead", "lend", "load", "loan", "love", "live", "note", "near", "neat", "net", "node", "norm", "omen", "once", "only", "open", "oven", "over", "part", "past", "path", "pear", "peat", "pent", "poem", "poet", "pore", "port", "post", "pram", "pray", "prey", "race", "raft", "raid", "ramble", "ranch", "range", "rank", "rape", "rare", "rind", "ring", "riot", "rise", "risk", "rite", "roam", "roar", "robe", "rock", "rode", "role", "roof", "room", "root", "rope", "rose", "ruin", "rule", "rung", "runt", "safe", "sage", "sail", "sale", "salt", "same", "sand", "sane", "sang", "save", "scan", "scar", "seal", "seam", "seat", "send", "sent", "shed", "shin", "shoe", "shop", "shot", "side", "sign", "silk", "sine", "sing", "site", "size", "skin", "slid", "slim", "slip", "slot", "slow", "snap", "snow", "soar", "sock", "soft", "soil", "sold", "sole", "some", "song", "soon", "sort", "soul", "soup", "sour", "span", "spar", "spin", "spot", "star", "stay", "stem", "step", "stir", "stop", "stun", "such", "suit", "sure", "swim", "tail", "take", "tale", "tall", "tame", "tank", "tape", "task", "team", "tear", "tell", "tend", "tent", "term", "test", "text", "than", "that", "them", "then", "thin", "this", "tide", "tidy", "tile", "till", "tilt", "time", "tiny", "tire", "toad", "told", "toll", "tomb", "tone", "tool", "tooth", "tore", "torn", "tour", "town", "tree", "trim", "trio", "trip", "true", "tube", "tune", "turn", "twin", "type"];

function canForm(word, source) {
  const count = {};
  for (const ch of source) count[ch] = (count[ch] || 0) + 1;
  for (const ch of word) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}

add("Word Formation", (r) => {
  const source = r.pick(SOURCES);
  const pool = Array.from(new Set(CANDIDATES));
  const formable = pool.filter((w) => w.length >= 3 && canForm(w.toUpperCase(), source));
  const notFormable = pool.filter((w) => w.length >= 3 && !canForm(w.toUpperCase(), source));
  if (formable.length === 0 || notFormable.length < 3) return null;
  const correct = r.pick(formable);
  const wrong = r.sample(notFormable, 3);
  return {
    q: `Which of the following words can be formed using the letters of the word '${source}'?`,
    correct: correct.toUpperCase(),
    wrong: wrong.map((w) => w.toUpperCase()),
    e: `The letters of '${source}' are enough to spell ${correct.toUpperCase()}, while the other options need letters that are not available.`,
  };
});

module.exports = { SECTION, fams };

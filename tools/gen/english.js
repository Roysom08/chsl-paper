"use strict";

const { VOCAB, IDIOMS, ONE_WORD } = require("./data_english");

const SECTION = "English Language";
const fams = [];
const add = (topic, fn) => fams.push({ topic, fn });

const used = new Set();
function take(r, list, tag, keyFn) {
  const pool = list.filter((x) => !used.has(tag + "|" + (keyFn ? keyFn(x) : x[0])));
  if (!pool.length) return null;
  const item = r.pick(pool);
  used.add(tag + "|" + (keyFn ? keyFn(item) : item[0]));
  return item;
}

const STOP = new Set(["to", "the", "a", "an", "of", "in", "with", "or", "and", "for", "that", "someone", "something", "one", "who", "which", "is", "be", "being", "not", "very", "more", "make", "made", "having", "showing", "given"]);
const contentWords = (s) =>
  new Set(
    String(s)
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length > 3 && !STOP.has(w))
  );
const overlaps = (a, b) => {
  const A = contentWords(a);
  for (const w of contentWords(b)) if (A.has(w)) return true;
  return false;
};

function distantSyn(r, entry) {
  const pool = VOCAB.filter((x) => x[0] !== entry[0] && !overlaps(x[3], entry[3]));
  if (!pool.length) return "ordinary";
  return r.pick(pool)[1][0];
}

function distantAnt(r, entry) {
  const pool = VOCAB.filter((x) => x[0] !== entry[0] && !overlaps(x[3], entry[3]));
  if (!pool.length) return "uncommon";
  return r.pick(pool)[2][0];
}

function distantMeaning(r, meaning) {
  const pool = VOCAB.filter((x) => !overlaps(x[3], meaning));
  if (!pool.length) return "something entirely unrelated";
  return r.pick(pool)[3];
}

function distantWord(r, entry) {
  const pool = VOCAB.filter((x) => x[0] !== entry[0] && !overlaps(x[3], entry[3]));
  if (!pool.length) return "harbour";
  return r.pick(pool)[0];
}

/* ---------------- vocabulary ---------------- */

add("Synonym", (r) => {
  const e = take(r, VOCAB, "syn");
  if (!e) return null;
  return {
    q: `Select the most appropriate synonym of the given word: ${e[0]}`,
    correct: e[1][0],
    wrong: [e[2][0], e[2][1], distantSyn(r, e)],
    e: `${e[0]} means ${e[3]}. Its closest synonym here is '${e[1][0]}'.`,
  };
});

add("Antonym", (r) => {
  const e = take(r, VOCAB, "ant");
  if (!e) return null;
  const correct = e[2][0];
  return {
    q: `Select the most appropriate antonym of the given word: ${e[0]}`,
    correct,
    wrong: [e[1][0], e[1][1], distantAnt(r, e)].filter((w) => w !== correct),
    e: `${e[0]} means ${e[3]}. Its opposite is '${correct}'.`,
  };
});

add("Vocabulary", (r) => {
  const e = take(r, VOCAB, "vocabword");
  if (!e) return null;
  return {
    q: `Choose the word that means '${e[3]}'.`,
    correct: e[0],
    wrong: [distantWord(r, e), distantWord(r, e), distantWord(r, e)],
    e: `'${e[0]}' means ${e[3]}.`,
  };
});

add("Vocabulary", (r) => {
  const e = take(r, VOCAB, "vocabmean");
  if (!e) return null;
  return {
    q: `What is the meaning of the word '${e[0]}'?`,
    correct: e[3],
    wrong: [distantMeaning(r, e[3]), distantMeaning(r, e[3]), distantMeaning(r, e[3])],
    e: `'${e[0]}' means ${e[3]}.`,
  };
});

/* ---------------- spelling ---------------- */

const usedSpelling = new Set();

function corrupt(word, r) {
  const letters = word.split("");
  const kind = r.int(4);
  if (kind === 0 && letters.length > 3) {
    const i = r.range(1, letters.length - 2);
    const t = letters[i];
    letters[i] = letters[i + 1];
    letters[i + 1] = t;
  } else if (kind === 1) {
    const i = r.range(2, letters.length - 2);
    if (!/[aeiou]/.test(letters[i])) letters[i] = letters[i] + letters[i];
    else letters.splice(i, 0, letters[i]);
  } else if (kind === 2) {
    const i = r.range(1, letters.length - 2);
    letters.splice(i, 1);
  } else {
    const i = r.range(1, letters.length - 2);
    const swaps = { a: "e", e: "a", i: "e", o: "u", u: "o", y: "i" };
    letters[i] = swaps[letters[i]] || "e";
  }
  return letters.join("");
}

add("Spelling", (r) => {
  const pool = VOCAB.map((v) => v[0]).filter((w) => w.length >= 6 && !usedSpelling.has(w));
  if (!pool.length) return null;
  const word = r.pick(pool);
  const variants = new Set();
  for (let i = 0; i < 8 && variants.size < 3; i++) {
    const c = corrupt(word, r);
    if (c !== word) variants.add(c);
  }
  if (variants.size < 3) return null;
  usedSpelling.add(word);
  return {
    q: "Select the word with the correct spelling.",
    correct: word,
    wrong: Array.from(variants),
    e: `The correct spelling is '${word}'.`,
  };
});

/* ---------------- idioms ---------------- */

add("Idioms", (r) => {
  const e = take(r, IDIOMS, "idiom");
  if (!e) return null;
  const wrong = r.sample(IDIOMS.filter((x) => x[0] !== e[0] && !overlaps(x[1], e[1])), 3).map((x) => x[1]);
  return {
    q: `Select the correct meaning of the idiom: '${e[0]}'`,
    correct: e[1],
    wrong,
    e: `The idiom '${e[0]}' means ${e[1]}.`,
  };
});

add("Idioms", (r) => {
  const e = take(r, IDIOMS, "idiomrev");
  if (!e) return null;
  const others = IDIOMS.filter((x) => x[0] !== e[0] && !overlaps(x[1], e[1]));
  return {
    q: `Which idiom means '${e[1]}'?`,
    correct: e[0],
    wrong: r.sample(others, 3).map((x) => x[0]),
    e: `'${e[0]}' is the idiom that means ${e[1]}.`,
  };
});

/* ---------------- one word substitution ---------------- */

add("One Word Substitution", (r) => {
  const e = take(r, ONE_WORD, "oneword");
  if (!e) return null;
  const pool = ONE_WORD.filter((x) => x[0] !== e[0]);
  return {
    q: `Choose the one word for: ${e[0]}`,
    correct: e[1],
    wrong: r.sample(pool, 3).map((x) => x[1]),
    e: `'${e[1]}' is the one-word substitute for '${e[0]}'.`,
  };
});

add("One Word Substitution", (r) => {
  const e = take(r, ONE_WORD, "onewordrev");
  if (!e) return null;
  const pool = ONE_WORD.filter((x) => x[1] !== e[1]);
  return {
    q: `What does the word '${e[1]}' mean?`,
    correct: e[0],
    wrong: r.sample(pool, 3).map((x) => x[0]),
    e: `'${e[1]}' means ${e[0]}.`,
  };
});

/* ---------------- grammar ---------------- */

const VERBS = [
  ["go", "went", "gone"], ["eat", "ate", "eaten"], ["write", "wrote", "written"], ["take", "took", "taken"],
  ["speak", "spoke", "spoken"], ["break", "broke", "broken"], ["begin", "began", "begun"], ["drink", "drank", "drunk"],
  ["sing", "sang", "sung"], ["swim", "swam", "swum"], ["run", "ran", "run"], ["come", "came", "come"],
  ["see", "saw", "seen"], ["give", "gave", "given"], ["know", "knew", "known"], ["throw", "threw", "thrown"],
  ["fly", "flew", "flown"], ["grow", "grew", "grown"], ["draw", "drew", "drawn"], ["choose", "chose", "chosen"],
  ["forget", "forgot", "forgotten"], ["freeze", "froze", "frozen"], ["hide", "hid", "hidden"], ["ride", "rode", "ridden"],
  ["rise", "rose", "risen"], ["shake", "shook", "shaken"], ["steal", "stole", "stolen"], ["tear", "tore", "torn"],
  ["wear", "wore", "worn"], ["bear", "bore", "borne"], ["beat", "beat", "beaten"], ["bite", "bit", "bitten"],
  ["blow", "blew", "blown"], ["catch", "caught", "caught"], ["teach", "taught", "taught"], ["buy", "bought", "bought"],
  ["bring", "brought", "brought"], ["think", "thought", "thought"], ["fight", "fought", "fought"], ["seek", "sought", "sought"],
  ["sell", "sold", "sold"], ["tell", "told", "told"], ["find", "found", "found"], ["hold", "held", "held"],
  ["lead", "led", "led"], ["leave", "left", "left"], ["lose", "lost", "lost"], ["meet", "met", "met"],
  ["pay", "paid", "paid"], ["say", "said", "said"], ["send", "sent", "sent"], ["spend", "spent", "spent"],
  ["stand", "stood", "stood"], ["understand", "understood", "understood"], ["win", "won", "won"], ["keep", "kept", "kept"],
  ["sleep", "slept", "slept"], ["feel", "felt", "felt"], ["build", "built", "built"], ["lend", "lent", "lent"],
  ["bend", "bent", "bent"], ["burn", "burnt", "burnt"], ["learn", "learnt", "learnt"], ["dream", "dreamt", "dreamt"],
  ["smell", "smelt", "smelt"], ["spell", "spelt", "spelt"], ["spill", "spilt", "spilt"], ["spoil", "spoilt", "spoilt"],
  ["cut", "cut", "cut"], ["put", "put", "put"], ["hit", "hit", "hit"], ["shut", "shut", "shut"],
  ["cost", "cost", "cost"], ["hurt", "hurt", "hurt"], ["let", "let", "let"], ["set", "set", "set"],
  ["spread", "spread", "spread"], ["read", "read", "read"], ["sit", "sat", "sat"], ["dig", "dug", "dug"],
  ["hang", "hung", "hung"], ["strike", "struck", "struck"], ["sweep", "swept", "swept"], ["weep", "wept", "wept"],
  ["wake", "woke", "woken"], ["drive", "drove", "driven"], ["do", "did", "done"], ["have", "had", "had"],
  ["make", "made", "made"], ["write", "wrote", "written"], ["sing", "sang", "sung"], ["take", "took", "taken"],
];

add("Verb Forms", (r) => {
  const v = take(r, VERBS, "verbpast", (x) => x[0]);
  if (!v) return null;
  const [base, past, part] = v;
  return {
    q: `Choose the correct past tense form of the verb '${base}'.`,
    correct: past,
    wrong: [part, base + "ed", base + "ing"],
    e: `The past tense of '${base}' is '${past}', and the past participle is '${part}'.`,
  };
});

add("Verb Forms", (r) => {
  const v = take(r, VERBS, "verbpart", (x) => x[0]);
  if (!v) return null;
  const [base, past, part] = v;
  return {
    q: `Choose the correct past participle form of the verb '${base}'.`,
    correct: part,
    wrong: [past, base + "ed", base + "ing"],
    e: `The past participle of '${base}' is '${part}'.`,
  };
});

const PLURALS = [
  ["child", "children"], ["man", "men"], ["woman", "women"], ["tooth", "teeth"], ["foot", "feet"],
  ["mouse", "mice"], ["goose", "geese"], ["ox", "oxen"], ["sheep", "sheep"], ["deer", "deer"],
  ["series", "series"], ["species", "species"], ["analysis", "analyses"], ["crisis", "crises"], ["thesis", "theses"],
  ["datum", "data"], ["medium", "media"], ["bacterium", "bacteria"], ["criterion", "criteria"], ["phenomenon", "phenomena"],
  ["radius", "radii"], ["syllabus", "syllabi"], ["fungus", "fungi"], ["cactus", "cacti"], ["alumnus", "alumni"],
  ["formula", "formulae"], ["index", "indices"], ["matrix", "matrices"], ["appendix", "appendices"], ["leaf", "leaves"],
  ["knife", "knives"], ["wife", "wives"], ["life", "lives"], ["half", "halves"], ["calf", "calves"],
  ["loaf", "loaves"], ["thief", "thieves"], ["city", "cities"], ["baby", "babies"], ["lady", "ladies"],
  ["army", "armies"], ["story", "stories"], ["hero", "heroes"], ["potato", "potatoes"], ["tomato", "tomatoes"],
  ["mango", "mangoes"], ["photo", "photos"], ["piano", "pianos"], ["radio", "radios"], ["studio", "studios"],
  ["bus", "buses"], ["box", "boxes"], ["church", "churches"], ["brush", "brushes"], ["dish", "dishes"],
  ["match", "matches"], ["watch", "watches"], ["glass", "glasses"], ["class", "classes"], ["bench", "benches"],
  ["branch", "branches"], ["day", "days"], ["key", "keys"], ["boy", "boys"], ["toy", "toys"],
  ["monkey", "monkeys"], ["donkey", "donkeys"], ["valley", "valleys"], ["proof", "proofs"], ["chief", "chiefs"],
  ["roof", "roofs"], ["belief", "beliefs"],
];

add("Plurals", (r) => {
  const item = take(r, PLURALS, "plural", (x) => x[0]);
  if (!item) return null;
  const [sing, plural] = item;
  return {
    q: `Choose the correct plural form of '${sing}'.`,
    correct: plural,
    wrong: [sing + "s", sing + "es", sing.endsWith("y") ? sing.slice(0, -1) + "ys" : sing + "ies"],
    e: `The plural of '${sing}' is '${plural}'.`,
  };
});

const DEGREES = [
  ["good", "better", "best"], ["bad", "worse", "worst"], ["little", "less", "least"], ["much", "more", "most"],
  ["many", "more", "most"], ["far", "farther", "farthest"], ["old", "older", "oldest"], ["big", "bigger", "biggest"],
  ["hot", "hotter", "hottest"], ["happy", "happier", "happiest"], ["beautiful", "more beautiful", "most beautiful"],
  ["difficult", "more difficult", "most difficult"], ["intelligent", "more intelligent", "most intelligent"],
  ["tall", "taller", "tallest"], ["small", "smaller", "smallest"], ["fast", "faster", "fastest"],
  ["slow", "slower", "slowest"], ["strong", "stronger", "strongest"], ["weak", "weaker", "weakest"],
  ["rich", "richer", "richest"], ["careful", "more careful", "most careful"], ["honest", "more honest", "most honest"],
  ["useful", "more useful", "most useful"], ["famous", "more famous", "most famous"], ["easy", "easier", "easiest"],
  ["heavy", "heavier", "heaviest"], ["busy", "busier", "busiest"], ["early", "earlier", "earliest"],
  ["late", "later", "latest"], ["thin", "thinner", "thinnest"], ["fat", "fatter", "fattest"],
  ["sad", "sadder", "saddest"], ["brave", "braver", "bravest"], ["wise", "wiser", "wisest"],
  ["large", "larger", "largest"], ["simple", "simpler", "simplest"], ["noble", "nobler", "noblest"],
  ["gentle", "gentler", "gentlest"], ["narrow", "narrower", "narrowest"], ["clever", "cleverer", "cleverest"],
  ["pleasant", "more pleasant", "most pleasant"], ["dangerous", "more dangerous", "most dangerous"],
  ["important", "more important", "most important"], ["comfortable", "more comfortable", "most comfortable"],
  ["expensive", "more expensive", "most expensive"], ["diligent", "more diligent", "most diligent"],
  ["courageous", "more courageous", "most courageous"], ["sincere", "more sincere", "most sincere"],
  ["cold", "colder", "coldest"], ["hard", "harder", "hardest"],
];

add("Degrees of Comparison", (r) => {
  const item = take(r, DEGREES, "degcomp", (x) => x[0]);
  if (!item) return null;
  const [pos, comp, sup] = item;
  return {
    q: `Choose the correct comparative form of '${pos}'.`,
    correct: comp,
    wrong: [sup, "more " + pos, "most " + pos, pos + "er", pos + "est"],
    e: `The degrees are ${pos} \u2013 ${comp} \u2013 ${sup}.`,
  };
});

add("Degrees of Comparison", (r) => {
  const item = take(r, DEGREES, "degsup", (x) => x[0]);
  if (!item) return null;
  const [pos, comp, sup] = item;
  return {
    q: `Choose the correct superlative form of '${pos}'.`,
    correct: sup,
    wrong: [comp, "most " + pos, "more " + pos, pos + "est", pos + "er"],
    e: `The degrees are ${pos} \u2013 ${comp} \u2013 ${sup}.`,
  };
});

const ARTICLES = [
  ["He is ___ honest man.", "an", "'Honest' begins with a vowel sound, so 'an' is used."],
  ["She is ___ M.A. in English.", "an", "'M' is pronounced 'em', a vowel sound."],
  ["I saw ___ one-eyed man.", "a", "'One' begins with the consonant sound /w/, so 'a'."],
  ["He is ___ European.", "a", "'European' begins with the consonant sound /j/, so 'a'."],
  ["He bought ___ umbrella.", "an", "'Umbrella' begins with a vowel sound."],
  ["___ Ganga is a holy river.", "the", "Names of rivers take the definite article."],
  ["___ gold is a precious metal.", "no article", "Uncountable nouns used in a general sense take no article."],
  ["He plays ___ violin.", "the", "Musical instruments take 'the'."],
  ["She goes to ___ school every day.", "no article", "'Go to school' in the general sense takes no article."],
  ["He is ___ university student.", "a", "'University' begins with the consonant sound /j/."],
  ["___ sun rises in the east.", "the", "Unique objects take 'the'."],
  ["I have ___ hour to spare.", "an", "'Hour' begins with a vowel sound; 'h' is silent."],
  ["He is ___ MLA.", "an", "'M' is pronounced 'em', a vowel sound."],
  ["She is ___ NCC cadet.", "an", "'N' is pronounced 'en', a vowel sound."],
  ["___ Himalayas are in the north.", "the", "Mountain ranges take 'the'."],
  ["He is ___ best student in the class.", "the", "Superlatives take 'the'."],
  ["I bought ___ dozen eggs.", "a", "'Dozen' begins with a consonant sound."],
  ["___ honesty is the best policy.", "no article", "Abstract nouns in a general sense take no article."],
  ["He is ___ heir to the throne.", "an", "'Heir' begins with a vowel sound; 'h' is silent."],
  ["We visited ___ Red Fort.", "the", "Names of famous monuments take 'the'."],
  ["She is ___ untidy girl.", "an", "'Untidy' begins with a vowel sound."],
  ["He is ___ unique person.", "a", "'Unique' begins with the consonant sound /j/."],
  ["It was ___ historical event.", "a", "'Historical' begins with the consonant sound /h/."],
  ["He is ___ MBA graduate.", "an", "'M' is pronounced 'em', a vowel sound."],
  ["He went to ___ bed early.", "no article", "The phrase 'go to bed' takes no article."],
  ["___ Mount Everest is the highest peak.", "no article", "Names of individual peaks take no article."],
  ["I saw ___ elephant in the zoo.", "an", "'Elephant' begins with a vowel sound."],
  ["He is ___ only son of his parents.", "the", "'Only' in this sense takes 'the'."],
  ["I need ___ water.", "no article", "Uncountable nouns take no article in a general sense."],
  ["___ University of Delhi is famous.", "the", "Names with 'of' take 'the'."],
  ["He is ___ NRI.", "an", "'N' is pronounced 'en', a vowel sound."],
  ["She is ___ artist.", "an", "'Artist' begins with a vowel sound."],
  ["He has ___ headache.", "a", "'Headache' begins with a consonant sound."],
  ["He is ___ S.D.O.", "an", "'S' is pronounced 'es', a vowel sound."],
  ["___ rich should help the poor.", "the", "Adjectives used as nouns take 'the'."],
  ["She bought ___ new car.", "a", "'New' begins with a consonant sound."],
  ["He waited for ___ hour.", "an", "'Hour' begins with a vowel sound."],
  ["___ English is spoken in England.", "no article", "Names of languages take no article."],
  ["He is ___ LL.B. student.", "an", "'L' is pronounced 'el', a vowel sound."],
  ["___ Bible is a holy book.", "the", "Names of holy books take 'the'."],
];

add("Articles", (r) => {
  const item = take(r, ARTICLES, "article", (x) => x[0]);
  if (!item) return null;
  const [sentence, answer, rule] = item;
  return {
    q: `Fill in the blank with the correct article: ${sentence}`,
    correct: answer,
    wrong: ["a", "an", "the", "no article"].filter((x) => x !== answer),
    e: rule,
  };
});

const PREPS = [
  ["He is good ___ mathematics.", "at", "'Good at' is the correct collocation."],
  ["She is married ___ a doctor.", "to", "'Married to' is the correct collocation."],
  ["He died ___ cholera.", "of", "'Die of' is used for a disease."],
  ["He died ___ his country.", "for", "'Die for' is used for a cause."],
  ["He is afraid ___ dogs.", "of", "'Afraid of' is the correct collocation."],
  ["I am fond ___ music.", "of", "'Fond of' is the correct collocation."],
  ["He is angry ___ me.", "with", "'Angry with' is used for a person."],
  ["She is angry ___ his behaviour.", "at", "'Angry at' is used for a thing or behaviour."],
  ["He is proud ___ his son.", "of", "'Proud of' is the correct collocation."],
  ["He is jealous ___ his friend.", "of", "'Jealous of' is the correct collocation."],
  ["He is capable ___ doing it.", "of", "'Capable of' takes an -ing form."],
  ["He is addicted ___ drugs.", "to", "'Addicted to' is the correct collocation."],
  ["He is accustomed ___ hard work.", "to", "'Accustomed to' is the correct collocation."],
  ["She is aware ___ the danger.", "of", "'Aware of' is the correct collocation."],
  ["He is busy ___ his work.", "with", "'Busy with' is the correct collocation."],
  ["He is confident ___ success.", "of", "'Confident of' is the correct collocation."],
  ["He is curious ___ everything.", "about", "'Curious about' is the correct collocation."],
  ["He is dependent ___ his parents.", "on", "'Dependent on' is the correct collocation."],
  ["He is different ___ his brother.", "from", "'Different from' is standard."],
  ["He is eligible ___ the post.", "for", "'Eligible for' is the correct collocation."],
  ["He is engaged ___ his work.", "in", "'Engaged in' is used for work."],
  ["He is envious ___ her success.", "of", "'Envious of' is the correct collocation."],
  ["He is faithful ___ his master.", "to", "'Faithful to' is the correct collocation."],
  ["He is famous ___ his novels.", "for", "'Famous for' is the correct collocation."],
  ["He is free ___ blame.", "from", "'Free from' is the correct collocation."],
  ["He is guilty ___ theft.", "of", "'Guilty of' is the correct collocation."],
  ["He is ignorant ___ the facts.", "of", "'Ignorant of' is the correct collocation."],
  ["He is independent ___ his parents.", "of", "'Independent of' is the correct collocation."],
  ["He is indifferent ___ praise.", "to", "'Indifferent to' is the correct collocation."],
  ["He is innocent ___ the charge.", "of", "'Innocent of' is the correct collocation."],
  ["He is intent ___ winning.", "on", "'Intent on' is the correct collocation."],
  ["He is interested ___ music.", "in", "'Interested in' is the correct collocation."],
  ["He is keen ___ sports.", "on", "'Keen on' is the correct collocation."],
  ["He is known ___ his honesty.", "for", "'Known for' is the correct collocation."],
  ["He is liable ___ punishment.", "to", "'Liable to' is the correct collocation."],
  ["He is mad ___ cricket.", "about", "'Mad about' is the correct collocation."],
  ["He is notorious ___ cruelty.", "for", "'Notorious for' is the correct collocation."],
  ["He is obedient ___ his parents.", "to", "'Obedient to' is the correct collocation."],
  ["He is opposed ___ the plan.", "to", "'Opposed to' is the correct collocation."],
  ["He is patient ___ his students.", "with", "'Patient with' is used for people."],
  ["He is popular ___ his friends.", "with", "'Popular with' is the correct collocation."],
  ["He is prejudiced ___ foreigners.", "against", "'Prejudiced against' is the correct collocation."],
  ["He is prepared ___ the exam.", "for", "'Prepared for' is the correct collocation."],
  ["He is quick ___ learning.", "at", "'Quick at' is the correct collocation."],
  ["He is ready ___ the task.", "for", "'Ready for' is the correct collocation."],
  ["He is related ___ me.", "to", "'Related to' is the correct collocation."],
  ["He is responsible ___ the loss.", "for", "'Responsible for' is the correct collocation."],
  ["He is satisfied ___ his marks.", "with", "'Satisfied with' is the correct collocation."],
  ["He is sensitive ___ criticism.", "to", "'Sensitive to' is the correct collocation."],
  ["He is similar ___ his father.", "to", "'Similar to' is the correct collocation."],
  ["He is sorry ___ his mistake.", "for", "'Sorry for' is the correct collocation."],
  ["He is strict ___ his students.", "with", "'Strict with' is used for people."],
  ["He is subject ___ rules.", "to", "'Subject to' is the correct collocation."],
  ["He is superior ___ me.", "to", "'Superior to' is the correct collocation."],
  ["He is sure ___ success.", "of", "'Sure of' is the correct collocation."],
  ["He is surprised ___ the news.", "at", "'Surprised at' is the correct collocation."],
  ["He is tired ___ the work.", "of", "'Tired of' is the correct collocation."],
  ["He is true ___ his word.", "to", "'True to' is the correct collocation."],
  ["He is unaware ___ the fact.", "of", "'Unaware of' is the correct collocation."],
  ["He is used ___ hard work.", "to", "'Used to' is the correct collocation."],
  ["He is weak ___ mathematics.", "in", "'Weak in' is the correct collocation."],
  ["He is worthy ___ praise.", "of", "'Worthy of' is the correct collocation."],
  ["He has been living here ___ 2010.", "since", "'Since' is used with a point of time."],
  ["He will return ___ an hour.", "in", "'In' is used for a period from now."],
  ["He has been ill ___ Monday.", "since", "'Since' is used with a point of time."],
  ["The train arrived ___ time.", "on", "'On time' means punctually."],
  ["He was born ___ 1990.", "in", "'In' is used with a year."],
  ["He goes to office ___ foot.", "on", "'On foot' is the correct phrase."],
  ["He came ___ train.", "by", "'By' is used with means of transport."],
  ["He was accused ___ theft.", "of", "'Accused of' is the correct collocation."],
  ["He was charged ___ murder.", "with", "'Charged with' is the correct collocation."],
  ["He was deprived ___ his rights.", "of", "'Deprived of' is the correct collocation."],
  ["He was found guilty ___ cheating.", "of", "'Guilty of' is the correct collocation."],
  ["He was prevented ___ going.", "from", "'Prevented from' takes an -ing form."],
  ["He was prohibited ___ smoking.", "from", "'Prohibited from' takes an -ing form."],
  ["He was reminded ___ his duty.", "of", "'Reminded of' is the correct collocation."],
  ["He was robbed ___ his money.", "of", "'Robbed of' is the correct collocation."],
  ["He was sentenced ___ life imprisonment.", "to", "'Sentenced to' is the correct collocation."],
  ["He was shocked ___ the news.", "at", "'Shocked at' is the correct collocation."],
  ["He was subjected ___ torture.", "to", "'Subjected to' is the correct collocation."],
  ["He was suspected ___ theft.", "of", "'Suspected of' is the correct collocation."],
  ["He was warned ___ the danger.", "of", "'Warned of' is the correct collocation."],
  ["He was acquitted ___ the charge.", "of", "'Acquitted of' is the correct collocation."],
  ["He was apprised ___ the situation.", "of", "'Apprised of' is the correct collocation."],
  ["He was devoid ___ common sense.", "of", "'Devoid of' is the correct collocation."],
  ["He was oblivious ___ his surroundings.", "of", "'Oblivious of' is the correct collocation."],
  ["She is anxious ___ her results.", "about", "'Anxious about' is the correct collocation."],
  ["He is absorbed ___ his studies.", "in", "'Absorbed in' is the correct collocation."],
  ["He is addicted ___ his phone.", "to", "'Addicted to' is the correct collocation."],
  ["He is ashamed ___ his conduct.", "of", "'Ashamed of' is the correct collocation."],
  ["He is attached ___ his family.", "to", "'Attached to' is the correct collocation."],
  ["He is blessed ___ good health.", "with", "'Blessed with' is the correct collocation."],
  ["He is burdened ___ debt.", "with", "'Burdened with' is the correct collocation."],
  ["He is cautious ___ strangers.", "of", "'Cautious of' is the correct collocation."],
  ["He is concerned ___ his health.", "about", "'Concerned about' is the correct collocation."],
  ["He is conscious ___ his duty.", "of", "'Conscious of' is the correct collocation."],
  ["He is content ___ his salary.", "with", "'Content with' is the correct collocation."],
  ["He is curious ___ her past.", "about", "'Curious about' is the correct collocation."],
  ["He is devoted ___ his work.", "to", "'Devoted to' is the correct collocation."],
  ["He is endowed ___ talent.", "with", "'Endowed with' is the correct collocation."],
  ["He is engrossed ___ his book.", "in", "'Engrossed in' is the correct collocation."],
  ["He is envious ___ her wealth.", "of", "'Envious of' is the correct collocation."],
  ["He is expert ___ chess.", "at", "'Expert at' is the correct collocation."],
  ["He is familiar ___ the subject.", "with", "'Familiar with' is the correct collocation."],
  ["He is grateful ___ his teacher.", "to", "'Grateful to' is used for a person."],
  ["He is hostile ___ strangers.", "to", "'Hostile to' is the correct collocation."],
];

add("Prepositions", (r) => {
  const item = take(r, PREPS, "prep", (x) => x[0]);
  if (!item) return null;
  const [sentence, answer, rule] = item;
  const pool = ["at", "on", "in", "of", "to", "for", "with", "from", "about", "by", "since", "against"].filter((p) => p !== answer);
  return {
    q: `Fill in the blank with the correct preposition: ${sentence}`,
    correct: answer,
    wrong: r.sample(pool, 3),
    e: rule,
  };
});

const ERRORS = [
  ["He is one of the best", "player", "in the team.", 1, "After 'one of the best' a plural noun is needed: players."],
  ["Each of the boys", "have", "done the work.", 1, "'Each' takes a singular verb: has."],
  ["Neither of the two girls", "were", "present.", 1, "'Neither' takes a singular verb: was."],
  ["The news", "are", "very disturbing.", 1, "'News' is singular: is."],
  ["He is married", "with", "a doctor.", 1, "Married takes 'to': married to a doctor."],
  ["She discussed", "about the matter", "with me.", 1, "'Discuss' takes a direct object: discussed the matter."],
  ["He prefers tea", "than", "coffee.", 1, "Prefer takes 'to': prefers tea to coffee."],
  ["He is senior", "than", "me.", 1, "Senior takes 'to': senior to me."],
  ["I have been living here", "since", "five years.", 1, "Use 'for' with a duration: for five years."],
  ["He returned back", "from Delhi", "yesterday.", 0, "'Returned' already means came back, so 'back' is redundant."],
  ["The police", "is", "investigating the case.", 1, "'Police' takes a plural verb: are."],
  ["One of my friend", "lives", "in Mumbai.", 0, "Use the plural: one of my friends."],
  ["He is more taller", "than", "his brother.", 0, "Do not use 'more' with a comparative: taller."],
  ["The scenery", "are", "beautiful.", 1, "'Scenery' is uncountable and takes 'is'."],
  ["He gave me", "an useful book", "yesterday.", 1, "'Useful' begins with a consonant sound, so 'a useful book'."],
  ["He is", "a", "M.A. in History.", 1, "'M.A.' begins with a vowel sound, so 'an M.A.'."],
  ["The furnitures", "in the room", "are new.", 0, "'Furniture' is uncountable: furniture."],
  ["He suggested me", "to take rest", "last week.", 0, "Suggest takes 'that': suggested that I take rest."],
  ["I am looking forward", "to meet you", "next week.", 1, "'Look forward to' is followed by an -ing form: meeting."],
  ["He has", "no any", "money.", 1, "Use 'not any' or 'no': he has no money."],
  ["The number of students", "are", "increasing.", 1, "'The number' takes a singular verb: is."],
  ["A number of students", "is", "absent.", 1, "'A number of' takes a plural verb: are."],
  ["Between you and I,", "the plan", "will fail.", 0, "After 'between', use the object pronoun: between you and me."],
  ["He neither", "came", "nor he called.", 2, "Nor should be followed by the auxiliary: nor did he call."],
  ["Hardly had I", "reached the station", "than the train left.", 2, "Hardly is followed by 'when': when the train left."],
  ["No sooner did he arrive", "when", "it started raining.", 1, "No sooner is followed by 'than'."],
  ["He is", "one of the", "most cleverest boys.", 2, "Avoid the double superlative: most clever or cleverest."],
  ["The teacher", "advised", "me to not go.", 2, "Do not split the infinitive: advised me not to go."],
  ["I have", "two brothers,", "both of them are doctors.", 2, "Use 'both of whom' after a comma."],
  ["He do", "not", "know the answer.", 0, "With 'he' the verb is 'does': he does not know."],
  ["She has been", "working here", "since three years.", 2, "Use 'for' with a period: for three years."],
  ["The both", "boys", "were absent.", 0, "Use 'both the boys' or 'both boys'."],
  ["He is", "very", "intelligent than his brother.", 0, "Use 'more intelligent than'."],
  ["Neither he", "nor his friends", "was present.", 2, "The verb agrees with the nearer subject: were present."],
  ["The gold", "is", "a precious metal.", 0, "In a general sense 'gold' takes no article."],
  ["He has", "been", "to London last year.", 1, "Use the past simple with a finished time: he went."],
  ["If I", "was", "you, I would apologise.", 1, "Use the subjunctive: If I were you."],
  ["He is used", "to work", "late at night.", 1, "'Used to' meaning accustomed takes -ing: used to working."],
  ["I would rather", "to stay", "at home.", 1, "'Would rather' is followed by the bare infinitive: stay."],
  ["He", "is knowing", "the answer.", 1, "State verbs are not used in the continuous: he knows."],
  ["Each student", "have", "a book.", 1, "'Each' takes a singular verb: has."],
  ["The poor", "is", "often neglected.", 1, "'The poor' takes a plural verb: are."],
  ["She sings", "very", "beautifully than her sister.", 0, "Use 'more beautifully than'."],
  ["He", "has went", "to Delhi.", 1, "Use the past participle: has gone."],
  ["I", "am agree", "with you.", 1, "Use 'I agree'; 'agree' is not used in the continuous here."],
  ["The committee", "have", "taken its decision.", 1, "Acting as one body, 'committee' takes 'has'."],
  ["He", "informed", "to me about it.", 1, "'Inform' takes a direct object: informed me."],
  ["She", "explained me", "the rule.", 1, "Explain takes 'to': explained the rule to me."],
  ["He", "insisted", "to come along.", 1, "Insist takes 'on': insisted on coming."],
  ["They", "prevented him to go", "to the fair.", 1, "Prevent takes 'from': prevented him from going."],
  ["He", "cope up with", "the pressure.", 1, "'Cope with' needs no 'up'."],
  ["She", "is having", "two cars.", 1, "Possession is expressed by 'has', not 'is having'."],
  ["The teacher", "told to me", "to sit down.", 1, "'Tell' takes a direct object: told me."],
  ["He", "married with", "a teacher.", 1, "Use 'married a teacher' or 'married to a teacher'."],
  ["I", "have visited", "Delhi last summer.", 1, "Use the past simple with a finished time: visited."],
  ["He is", "enough old", "to drive.", 1, "'Old enough' is the correct order."],
  ["She is", "too much", "kind to refuse.", 1, "Use 'too kind' or 'very kind'."],
  ["He", "did not went", "to school.", 1, "Use the base form after 'did not': go."],
  ["The two first", "chapters", "are difficult.", 0, "Use 'the first two chapters'."],
  ["He", "is living", "here since 2015.", 1, "Use the present perfect continuous: has been living."],
  ["I", "prefer reading", "than writing.", 2, "Prefer takes 'to': prefer reading to writing."],
  ["He", "is elder", "than his cousin.", 1, "Use 'older than' in comparisons."],
  ["She", "has been", "married since ten years.", 2, "Use 'for' with a duration: for ten years."],
  ["The flowers", "smells", "sweet.", 1, "The subject is plural: smell."],
  ["He", "along with his friends", "are coming.", 2, "The verb agrees with the first subject: is coming."],
  ["Every one of the students", "have", "a copy.", 1, "'Every one' takes a singular verb: has."],
  ["He", "is used to", "smoke.", 2, "'Used to' meaning accustomed takes -ing: smoking."],
  ["I", "have finished", "my work yesterday.", 1, "Use the past simple: finished."],
  ["He", "asked me", "that where I lived.", 2, "Use 'where I lived' without 'that'."],
  ["The room", "is enough big", "for us.", 1, "'Big enough' is the correct order."],
  ["He", "was died", "in an accident.", 1, "'Die' is intransitive: he died."],
  ["She", "did not", "came to the party.", 2, "Use the base form after 'did not': come."],
  ["He", "is more better", "than his friend.", 0, "Avoid the double comparative: better."],
  ["The boy", "who is standing", "there are my brother.", 2, "The subject is singular: is my brother."],
];

add("Spot the Error", (r) => {
  const item = take(r, ERRORS, "error", (x) => x[0] + x[1] + x[2]);
  if (!item) return null;
  const [p1, p2, p3, idx, rule] = item;
  const parts = [p1, p2, p3];
  return {
    q: `Find the part of the sentence that contains an error: ${parts.join(" / ")} / No error`,
    correct: parts[idx],
    wrong: parts.filter((_, i) => i !== idx).concat(["No error"]),
    e: rule,
  };
});

module.exports = { SECTION, fams };

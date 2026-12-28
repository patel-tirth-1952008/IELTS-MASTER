// Compares a typed answer with the key the way a marker would. Case, spacing,
// currency signs, accents, hyphens, a leading article, figures or words for
// numbers, and British or American spelling do not matter. Real spelling
// mistakes and singular/plural do, as in the real test.
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const SCALE = { hundred: 100, thousand: 1000, million: 1e6, billion: 1e9 };
const ORDINAL = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12, thirteenth: 13, fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18, nineteenth: 19, twentieth: 20, thirtieth: 30 };

const isNumberWord = (w) => ONES.includes(w) || TENS.indexOf(w) > 1 || w in SCALE;
const suffix = (n) => n + (n % 100 > 10 && n % 100 < 14 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");

function value(words) {
  let total = 0;
  let current = 0;
  for (const w of words) {
    if (ONES.includes(w)) current += ONES.indexOf(w);
    else if (TENS.includes(w)) current += TENS.indexOf(w) * 10;
    else if (w === "hundred") current = (current || 1) * 100;
    else {
      total += (current || 1) * SCALE[w];
      current = 0;
    }
  }
  return total + current;
}

/** "about two hundred and fifty miles" -> "about 250 miles", "twenty first" -> "21st" */
function numbersToFigures(text) {
  const words = text.split(" ");
  const out = [];
  let run = [];
  const flush = () => {
    if (run.length) out.push(String(value(run)));
    run = [];
  };
  words.forEach((w, i) => {
    if (w in SCALE && !run.length && /^\d+(\.\d+)?$/.test(out.at(-1) ?? "")) out.push(String(Math.round(out.pop() * SCALE[w]))); // 2.5 million
    else if (isNumberWord(w)) run.push(w);
    else if (w === "and" && run.length && /^(hundred|thousand|million)$/.test(run.at(-1)) && isNumberWord(words[i + 1] ?? "")) return;
    else if (w in ORDINAL) {
      const tens = run.length && TENS.indexOf(run.at(-1)) > 1 && ORDINAL[w] < 10 ? value(run) : 0;
      if (tens) run = [];
      flush();
      out.push(suffix(tens + ORDINAL[w]));
    } else {
      flush();
      out.push(w);
    }
  });
  flush();
  return out.join(" ");
}

// Both the key and the answer go through this, so it only has to be consistent.
const oneSpelling = (text) =>
  text
    .replace(/ae/g, "e")
    .replace(/sulph/g, "sulf")
    .replace(/(\p{L}{3})our(s|al|ed|ing|ful|hood|hoods)?(?!\p{L})/gu, "$1or$2")
    .replace(/(met|lit|cent|fib|theat)re(s?)(?!\p{L})/g, "$1er$2")
    .replace(/(\p{L}{3})ys(e|ed|es|ing)(?!\p{L})/gu, "$1yz$2")
    .replace(/(\p{L}{3})is(e|ed|es|ing|ation|ations)(?!\p{L})/gu, "$1iz$2")
    .replace(/(lic|def|off)ence/g, "$1ense")
    .replace(/programme/g, "program")
    .replace(/grey/g, "gray")
    .replace(/mould/g, "mold")
    .replace(/travell/g, "travel");

const DATE = /\b(january|february|march|april|may|june|july|august|september|october|november|december|date|deadline|birthday|due|its)\b/i;

export function normalizeAnswer(value) {
  const text = String(value ?? "")
    .slice(0, 200)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[’‘`]/g, "'")
    .replace(/(\d),(?=\d{3})/g, "$1")
    .replace(/[£$€₹]/g, "")
    .replace(/%/g, " percent")
    .replace(/per cent/g, "percent")
    .replace(/[-–—/]/g, " ")
    .replace(/[^\p{L}\p{N}' .]/gu, " ")
    .replace(/\.(?!\d)/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(a|an|the) (?=.)/, "");
  return oneSpelling(numbersToFigures(text));
}

/** @param {string} question The question text; it may already name the unit. */
export function isCorrect(given, key, question = "") {
  const answer = normalizeAnswer(given);
  if (!answer) return false;
  const asked = ` ${normalizeAnswer(question)} `;
  // "15 percent" and "15" both answer a gap that already shows the unit.
  const bare = (s) => {
    const m = s.match(/^(\d+(?:\.\d+)?) (\p{L}+)$/u);
    return m && (m[2] === "percent" || asked.includes(` ${m[2]} `)) ? m[1] : s;
  };
  const squash = (s) => s.replace(/[ ']/g, "");
  return (Array.isArray(key) ? key : [key]).some((k) => {
    const expected = normalizeAnswer(k);
    if (squash(bare(answer)) === squash(bare(expected))) return true;
    // November "14" and "14th" are the same date; "3rd" for a count of 3 is not.
    return /^\d+$/.test(expected) && DATE.test(question) && answer.replace(/^(\d+)(st|nd|rd|th)$/, "$1") === expected;
  });
}

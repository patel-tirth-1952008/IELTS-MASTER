// Checks every practice test: run with `npm test` after editing src/data.
import { ageFrom } from "../src/lib/age.js";
import test from "node:test";
import assert from "node:assert/strict";
import * as exams from "../src/data/exams/index.js";
import { TASK1_DATA } from "../src/data/task1.js";
import { GRAMMAR } from "../src/data/grammar.js";
import { VOCAB } from "../src/data/vocab.js";
import { isCorrect } from "../src/lib/answers.js";
import { bandFromRaw, overallBand } from "../src/lib/bands.js";

const all = exams.default;
const parts = (e) => e.passages ?? e.sections ?? [];
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const TYPED = new Set(["gap", "flowchart", "sentencecompletion", "shortanswer", ""]);
const kindOf = (q) => String(q.kind ?? q.type ?? "").replace(/-/g, "").toLowerCase();

test("exam ids are unique", () => assert.equal(new Set(all.map((e) => e.id)).size, all.length));

for (const e of all.filter((x) => x.type === "reading" || x.type === "listening")) {
  test(`${e.id}: 40 answerable questions`, () => {
    const seen = new Set();
    let n = 0;
    for (const part of parts(e)) {
      assert.ok((part.text ?? part.content ?? part.transcript ?? part.paragraphs)?.length > 0, "has a text");
      for (const q of part.questions) {
        n += 1;
        assert.ok(!seen.has(q.id), `duplicate id ${q.id}`);
        seen.add(q.id);
        assert.ok(q.text ?? q.question, `${q.id} has text`);
        const key = Array.isArray(q.answer) ? q.answer[0] : q.answer;
        assert.ok(key !== undefined && key !== "", `${q.id} has an answer`);
        assert.ok(isCorrect(key, q.answer), `${q.id}: its own key is accepted`);
        const options = q.options ?? (/^(tfng|truefalse)/.test(kindOf(q)) ? ["True", "False", "Not Given"] : part.wordBank);
        if (options && !TYPED.has(kindOf(q))) {
          const values = options.map((o) => (typeof o === "string" ? o : o.label));
          assert.equal(values.filter((v) => isCorrect(v, q.answer)).length, 1, `${q.id}: exactly one option is right`);
        } else if (q.options) {
          assert.ok(q.options.some((o) => isCorrect(typeof o === "string" ? o : o.label, q.answer)), `${q.id}: the key is an option`);
        } else assert.ok(TYPED.has(kindOf(q)), `${q.id}: unknown kind ${kindOf(q)}`);
      }
    }
    assert.equal(n, 40);
  });
}

for (const e of all.filter((x) => x.type === "writing")) {
  test(`${e.id}: tasks, chart and samples`, () => {
    assert.deepEqual(e.tasks.map((t) => t.type), ["task1", "task2"]);
    const visual = TASK1_DATA[e.id];
    assert.ok(visual, "Task 1 has a visual");
    if (visual.kind === "pies") for (const [, s] of visual.charts) assert.equal(s.reduce((a, [, v]) => a + v, 0), 100);
    for (const t of e.tasks) if (t.sampleAnswer) assert.ok(words(t.sampleAnswer) >= t.minWords, `${t.id} sample has ${words(t.sampleAnswer)} words`);
  });
}

test("speaking tests have three parts", () => {
  for (const e of all.filter((x) => x.type === "speaking")) assert.deepEqual(e.parts.map((p) => Number(p.part)), [1, 2, 3]);
});
test("no broken characters", () => assert.ok(!JSON.stringify(all).includes("\uFFFD")));
test("grammar answers are options", () => GRAMMAR.forEach((q) => assert.equal(q.options.filter((o) => o === q.answer).length, 1)));
test("vocabulary words are unique", () => assert.equal(new Set(VOCAB.map((v) => v.word)).size, VOCAB.length));

test("answer matching", () => {
  const yes = [["Harrison.", "harrison"], ["ten", "10"], ["2300", "2,300"], ["£150", "150"], ["89", "89 percent"], ["15%", "15 percent"], ["the garum", "garum"], ["two hundred and fifty", "250"], ["well being", "well-being"], ["don’t", "don't"]];
  for (const [a, b] of yes) assert.ok(isCorrect(a, b), `${a} = ${b}`);
  const no = [["", "x"], ["book", "books"], ["recieve", "receive"], ["10", "100"], ["false", "Not Given"], ["2.5", "25"]];
  for (const [a, b] of no) assert.ok(!isCorrect(a, b), `${a} != ${b}`);
});
test("bands", () => {
  assert.equal(bandFromRaw("reading", 40, 40), 9);
  assert.equal(bandFromRaw("reading", 30, 40), 7);
  assert.equal(bandFromRaw("reading", 32, 40), 7);
  assert.equal(bandFromRaw("listening", 32, 40), 7.5);
  assert.equal(bandFromRaw("reading", 0, 40), 0);
  assert.equal(overallBand([6.5, 6.5, 5, 7]), 6.5);
  assert.equal(overallBand([6.5, 6.5, 6.5, 7.5]), 7);
  assert.equal(overallBand([6, 6, 6, 6.5]), 6);
});

test("answers: fair variants are accepted", () => {
  const yes = [
    ["18th", ["18", "eighteen"], "The report is due by November ____."], ["3rd", "third"], ["twenty-first", "21st"], ["café", "cafe"], ["license", "licence"], ["haemoglobin", "hemoglobin"],
    ["sulphur", "sulfur"], ["behavioural", "behavioral"], ["centimetres", "centimeters"], ["2-day", "two-day"], ["M147HQ", "M14 7HQ"], ["Alzheimers", "Alzheimer's"],
    ["7", "seven miles", "How many miles of filaments are there?"], ["ten", "10 years", "How many years does it take?"], ["1,000", "one thousand"], ["2.5 million", "2500000"], ["48", "48%"],
  ];
  for (const [given, key, question] of yes) assert.ok(isCorrect(given, key, question), `${given} for ${key}`);
});

test("answers: real mistakes are still wrong", () => {
  const no = [["book", "books"], ["15", "50"], ["13th", "30"], ["calender", "calendar"], ["", "one"], ["seven", "seven miles", "How far is it?"], ["4", "4 thousand"], ["third", "3", "How many staff are there?"]];
  for (const [given, key, question] of no) assert.ok(!isCorrect(given, key, question), `${given} for ${key}`);
});

test("choices: no two options of one question are marked alike", () => {
  for (const e of all) for (const p of parts(e)) for (const q of p.questions ?? []) {
    const values = (q.options ?? []).map((o) => (typeof o === "string" ? o : o.label));
    if (values.length) assert.equal(values.filter((v) => isCorrect(v, q.answer, q.text ?? q.question)).length, 1, `${e.id} ${q.id}`);
  }
});

test("age: 18th birthday, leap days and impossible dates", () => {
  const now = new Date("2026-12-29T12:00:00Z");
  const age = (day, month, year) => ageFrom({ day, month, year }, now);
  assert.equal(age("29", "12", "2008"), 18);
  assert.equal(age("30", "12", "2008"), 17);
  assert.equal(age("29", "2", "2004"), 22);
  for (const bad of [["31", "2", "2000"], ["1", "13", "2000"], ["1", "1", "2030"], ["", "1", "2000"], ["1", "1", "99"], ["-1", "1", "2000"]]) assert.equal(age(...bad), null, bad.join("/"));
  assert.equal(ageFrom(undefined, now), null);
});

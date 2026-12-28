"use client";

const optionValue = (o) => (typeof o === "string" ? o : o.label);
const optionText = (o) => (typeof o === "string" ? o : `${o.label}. ${o.text}`);
const TF = ["True", "False", "Not Given"];
const DROPDOWN = new Set(["summarywordbank", "paragraphmatch", "personmatch", "matchingheadings"]);

export default function QuestionInput({ question: q, number, value = "", onChange, wordBank }) {
  const kind = String(q.kind ?? q.type ?? "").replace(/-/g, "").toLowerCase();
  const text = q.text ?? q.question;
  const id = `q-${q.id}`;
  const options = q.options ?? (DROPDOWN.has(kind) ? wordBank : null) ?? (/^(tfng|truefalse)/.test(kind) ? TF : null);

  if (options && !DROPDOWN.has(kind)) {
    return (
      <fieldset className="question" id={id}>
        <legend className="float-left w-full font-semibold text-ink">
          <span className="question-number">{number}</span> {text}
        </legend>
        <div className={`clear-both flex gap-2 pt-3 ${options.some((o) => optionText(o).length > 24) ? "flex-col" : "flex-wrap"}`}>
          {options.map((o) => {
            const v = optionValue(o);
            const checked = value === v;
            return (
              <label key={v} className={`option ${checked ? "option-on" : ""}`}>
                <input type="radio" name={id} value={v} checked={checked} onChange={() => onChange(v)} className="sr-only" />
                {optionText(o)}
              </label>
            );
          })}
        </div>
      </fieldset>
    );
  }

  return (
    <div className="question">
      <label htmlFor={id} className="block font-semibold text-ink">
        <span className="question-number">{number}</span> {text}
      </label>
      {q.hint && <p className="mt-1 text-sm text-muted">{q.hint}</p>}
      {options ? (
        <select id={id} className="warm-input mt-3 max-w-md" value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Choose an answer</option>
          {options.map((o) => <option key={optionValue(o)} value={optionValue(o)}>{optionText(o)}</option>)}
        </select>
      ) : (
        <input
          id={id}
          className="warm-input mt-3 max-w-md"
          placeholder="Type your answer"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          maxLength={100}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

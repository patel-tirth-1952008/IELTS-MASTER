"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Mic, Sound, Spinner, Stop } from "@/components/icons";
import { useUser } from "@/components/UserProvider";
import { questionsOf } from "@/lib/speakingQuestions";
import { apiPost } from "@/lib/client/api";
import { useDraft } from "./useDraft";
import AiResult from "./AiResult";
import SignInPrompt from "./SignInPrompt";

const EMPTY = {};
const PREP_SECONDS = 60;
const LIMIT = { 1: 45, 2: 120, 3: 75 };
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const countWords = (s) => s.split(/\s+/).filter(Boolean).length;
const join = (...parts) => parts.map((p) => p.trim()).filter(Boolean).join(" ");

/** Part 1 and 3 prompts hold a numbered list of questions; Part 2 is one card. */
export default function SpeakingTest({ exam, nextHref, nextLabel, listHref, listLabel }) {
  const { ready, authenticated, applyStats } = useUser();
  const [texts, setTexts] = useDraft(exam.id, EMPTY);
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState({});
  const [phase, setPhase] = useState("idle"); // idle | prep | talk
  const [left, setLeft] = useState(0);
  const [supported, setSupported] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const part = exam.parts[active];
  const partNumber = Number(part.part);
  const questions = questionsOf(part);
  const key = `${part.id}:${index}`;
  const text = texts[key] ?? "";
  const words = countWords(text);
  const result = results[key];

  const recognition = useRef(null);
  const listening = useRef(false);
  const before = useRef("");
  const keyRef = useRef(key);
  keyRef.current = key;

  const write = useCallback((value) => setTexts((t) => ({ ...t, [keyRef.current]: value })), [setTexts]);

  const stop = useCallback(() => {
    listening.current = false;
    try {
      recognition.current?.stop();
    } catch {
      /* already stopped */
    }
    setPhase("idle");
  }, []);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setSupported(false);
      return undefined;
    }
    const rec = new SR();
    // Android repeats earlier words in continuous mode, so restart per phrase there.
    rec.continuous = !/Android/i.test(navigator.userAgent);
    rec.interimResults = true;
    rec.lang = /^en/i.test(navigator.language) ? navigator.language : "en-GB";
    rec.onresult = (e) => {
      if (!listening.current) return;
      const heard = Array.from(e.results, (r) => r[0].transcript).join(" ").replace(/\s+/g, " ");
      write(join(before.current, heard));
    };
    rec.onerror = (e) => {
      if (e.error === "no-speech" || e.error === "aborted") return;
      setError(
        e.error === "not-allowed" || e.error === "service-not-allowed"
          ? "The microphone is blocked. Allow it for this site in your browser settings, or type your answer below."
          : e.error === "audio-capture"
            ? "We could not find a microphone. Plug one in, or type your answer below."
            : "Speech recognition stopped working. You can type your answer below."
      );
      stop();
    };
    // Browsers end recognition after a pause; carry on until the student stops.
    rec.onend = () => {
      if (!listening.current) return;
      before.current = textRef.current;
      try {
        rec.start();
      } catch {
        stop();
      }
    };
    recognition.current = rec;
    return () => {
      listening.current = false;
      rec.abort();
      window.speechSynthesis?.cancel();
    };
  }, [write, stop]);
  const textRef = useRef(text);
  textRef.current = text;

  const talk = useCallback(() => {
    window.speechSynthesis?.cancel();
    setError("");
    setLeft(LIMIT[partNumber] ?? 60);
    setPhase("talk");
    before.current = textRef.current;
    if (!recognition.current) return;
    listening.current = true;
    try {
      recognition.current.start();
    } catch {
      /* already running */
    }
  }, [partNumber]);

  useEffect(() => {
    if (phase === "idle") return undefined;
    const end = Date.now() + left * 1000;
    const id = setInterval(() => {
      const now = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(now);
      if (now > 0) return;
      clearInterval(id);
      if (phase === "prep") talk();
      else stop();
    }, 250);
    return () => clearInterval(id);
    // The clock is set when a phase starts; ticking must not restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function open(nextPart, nextIndex) {
    stop();
    window.speechSynthesis?.cancel();
    setError("");
    setActive(nextPart);
    setIndex(nextIndex);
  }

  function readAloud() {
    if (!window.speechSynthesis) return setError("This browser cannot read the question aloud.");
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(questions[index].replace(/\n+/g, ". "));
    u.lang = "en-GB";
    window.speechSynthesis.speak(u);
    return undefined;
  }

  async function submit() {
    if (submitting) return;
    if (words < 10) return setError("Say or type at least 10 words so there is enough to mark.");
    stop();
    setSubmitting(true);
    setError("");
    try {
      const data = await apiPost("/api/score/speaking", { examId: exam.id, partId: part.id, questionIndex: index, transcript: text });
      setResults((r) => ({ ...r, [key]: { ...data, answer: text } }));
      if (data.stats) applyStats(data.stats);
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  const hasNextQuestion = index < questions.length - 1;
  const hasNextPart = active < exam.parts.length - 1;
  const goNext = () => (hasNextQuestion ? open(active, index + 1) : open(active + 1, 0));
  const limit = clock(LIMIT[partNumber] ?? 60);

  return (
    <div className="mx-auto max-w-3xl">
      <div role="group" aria-label="Choose a part" className="flex gap-1 border-b border-line pb-3">
        {exam.parts.map((p, i) => (
          <button key={p.id} type="button" aria-pressed={active === i} onClick={() => open(i, 0)} className={`chip ${active === i ? "chip-on" : ""}`}>Part {p.part}</button>
        ))}
      </div>

      <section aria-label="Question" className="warm-card mt-5 p-5 sm:p-6">
        <p className="text-sm font-semibold text-muted">{partNumber === 2 ? "Cue card" : `Question ${index + 1} of ${questions.length}`}</p>
        <p className="mt-2 whitespace-pre-line text-lg font-semibold leading-8 text-ink">{questions[index]}</p>
        <button type="button" onClick={readAloud} className="chip mt-4"><Sound size={14} aria-hidden="true" /> Hear the question</button>
      </section>

      {result ? (
        <div className="mt-5">
          <AiResult fresh kind="speaking" result={result}>
            <button type="button" onClick={() => { write(""); setResults((r) => ({ ...r, [key]: null })); }} className="btn-secondary">Answer again</button>
            {hasNextQuestion || hasNextPart
              ? <button type="button" onClick={goNext} className="btn-primary">{hasNextQuestion ? "Next question" : `Go to Part ${exam.parts[active + 1].part}`}</button>
              : <Link href={nextHref ?? listHref} className="btn-primary">{nextHref ? nextLabel : listLabel}</Link>}
          </AiResult>
        </div>
      ) : (
        <section aria-label="Your answer" className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            {phase === "idle" ? (
              <>
                <button type="button" onClick={talk} className="btn-primary"><Mic size={18} aria-hidden="true" /> {text ? "Continue speaking" : "Start speaking"} ({limit})</button>
                {partNumber === 2 && !text && (
                  <button type="button" onClick={() => { setLeft(PREP_SECONDS); setPhase("prep"); }} className="btn-secondary">Take 1 minute to prepare</button>
                )}
              </>
            ) : (
              <>
                <button type="button" onClick={phase === "prep" ? talk : stop} className="btn-primary">
                  {phase === "prep" ? <Mic size={18} aria-hidden="true" /> : <Stop size={16} aria-hidden="true" />}
                  {phase === "prep" ? "Start now" : "Stop"}
                </button>
                <p role="timer" className="font-bold tabular-nums text-ink">{phase === "prep" ? "Prepare" : supported ? "Listening" : "Speaking"} {clock(left)}</p>
              </>
            )}
          </div>
          {!supported && <p className="notice">This browser cannot turn speech into text. Use Chrome, Edge or Safari, or type your answer.</p>}
          <label htmlFor="spoken" className="block pt-2 text-sm font-semibold text-body">What you said (you can correct it)</label>
          <textarea
            id="spoken"
            className="warm-input min-h-[180px] !p-4 text-base leading-7"
            placeholder="Your words appear here as you speak."
            maxLength={5000}
            value={text}
            onChange={(e) => write(e.target.value)}
          />
          <p className="text-sm text-body">{words} words. {partNumber === 2 ? "Aim for 150 to 250." : "Two to five sentences is about right."}</p>
          {error && <p role="alert" className="notice-error">{error}</p>}
          {ready && !authenticated ? (
            <SignInPrompt what="Your answer" />
          ) : (
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={submit} disabled={submitting || !ready} className="btn-primary">
                {submitting && <Spinner size={18} className="animate-spin" aria-hidden="true" />}
                {submitting ? "Marking, usually under 20 seconds" : "Get my estimated band"}
              </button>
              {(hasNextQuestion || hasNextPart) && <button type="button" onClick={goNext} className="btn-secondary">Skip</button>}
            </div>
          )}
        </section>
      )}
      <details className="mt-8 border-t border-line pt-4">
        <summary className="cursor-pointer font-bold text-ink">All questions in this test</summary>
        {exam.parts.map((p) => (
          <section key={p.id} className="mt-4">
            <h2 className="font-bold text-ink">Part {p.part}</h2>
            <p className="mt-1 whitespace-pre-line leading-7 text-body">{p.prompt}</p>
          </section>
        ))}
      </details>
    </div>
  );
}

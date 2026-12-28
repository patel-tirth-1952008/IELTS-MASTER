"use client";

import { useEffect, useMemo, useState } from "react";
import { Shuffle, Sound } from "@/components/icons";
import { VOCAB } from "@/data/vocab";

const KEY = "ielts_vocab_known";
const TOPICS = ["All", ...Array.from(new Set(VOCAB.map((v) => v.topic))).sort()];

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Cards you know leave the pile, and they stay known on this device. */
export default function VocabCards() {
  const [topic, setTopic] = useState("All");
  const [known, setKnown] = useState([]);
  const [order, setOrder] = useState(VOCAB);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      setKnown(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
    } catch {
      /* start with none */
    }
  }, []);

  const inTopic = useMemo(() => order.filter((v) => topic === "All" || v.topic === topic), [order, topic]);
  const pile = useMemo(() => inTopic.filter((v) => !known.includes(v.word)), [inTopic, known]);
  const card = pile[at % Math.max(1, pile.length)];

  function save(next) {
    setKnown(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* kept for this visit only */
    }
  }
  const learning = () => { setOpen(false); setAt((i) => (i + 1) % pile.length); };
  const gotIt = () => { setOpen(false); save([...known, card.word]); setAt((i) => (i >= pile.length - 1 ? 0 : i)); };

  useEffect(() => {
    const onKey = (e) => {
      if (!card || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === " " && e.target.tagName !== "BUTTON") { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === "ArrowRight") learning();
      if (e.key === "ArrowUp" && open) { e.preventDefault(); gotIt(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function speak() {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(card.word);
    u.lang = "en-GB";
    window.speechSynthesis.speak(u);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-ink">Topic
          <select className="warm-input !w-auto" value={topic} onChange={(e) => { setTopic(e.target.value); setAt(0); setOpen(false); }}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <button type="button" onClick={() => { setOrder(shuffled(VOCAB)); setAt(0); setOpen(false); }} className="chip"><Shuffle size={14} aria-hidden="true" /> Shuffle</button>
        <p className="text-sm" aria-live="polite">{inTopic.length - pile.length} of {inTopic.length} known</p>
      </div>

      {card ? (
        <>
          <section aria-label="Word card" className="warm-card mt-4 flex min-h-[300px] flex-col justify-center p-6 text-center sm:p-10">
            <p className="text-sm text-muted">{card.pos}, {card.topic.toLowerCase()}</p>
            <p className="mt-1 break-words text-4xl font-bold text-ink sm:text-5xl">{card.word}</p>
            <div className="mt-3"><button type="button" onClick={speak} className="chip"><Sound size={14} aria-hidden="true" /> Hear it</button></div>
            <div aria-live="polite" className="mt-5 min-h-[5.5rem]">
              {open ? (
                <><p className="text-lg text-ink">{card.meaning}</p><p className="mt-2">{card.example}</p></>
              ) : (
                <button type="button" onClick={() => setOpen(true)} className="btn-secondary">Show the meaning</button>
              )}
            </div>
          </section>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button type="button" onClick={learning} className="btn-secondary">Still learning</button>
            <button type="button" onClick={gotIt} className="btn-primary">I know it</button>
          </div>
          <p className="mt-3 hidden text-sm text-muted lg:block">Keyboard: Space shows the meaning, Right arrow for still learning, Up arrow for I know it.</p>
        </>
      ) : (
        <div className="mt-4 rounded-lg border border-dashed border-line p-8 text-center">
          <p className="text-xl font-bold text-ink">You know every word here</p>
          <p className="mt-1">Choose another topic, or start this one again.</p>
          <button type="button" onClick={() => { const words = inTopic.map((v) => v.word); save(known.filter((w) => !words.includes(w))); setAt(0); }} className="btn-secondary mt-4">Start again</button>
        </div>
      )}
    </div>
  );
}

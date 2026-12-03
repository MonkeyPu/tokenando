"use client";

import { useState } from "react";

/**
 * The hero-level demo: guess what the model says next, then see the odds.
 *
 * It teaches the one idea the whole app rests on — a model picks a likely next
 * token, not a true one — in about eight seconds, with no account. Bars animate
 * with `transform: scaleX` so only the compositor is involved.
 */
const rounds = [
  {
    prompt: "The cat sat on the",
    options: [
      { word: "mat", p: 62 },
      { word: "floor", p: 21 },
      { word: "roof", p: 9 },
    ],
    note: "\u201cRoof\u201d is not wrong grammar. It is just less likely, so the model almost never says it.",
  },
  {
    prompt: "Strawberry has how many r's?",
    options: [
      { word: "2", p: 8 },
      { word: "3", p: 71 },
      { word: "4", p: 2 },
    ],
    note: "Count them yourself and you will beat the model. It never sees the letters.",
  },
  {
    prompt: "Write me a bibliography for my essay",
    options: [
      { word: "a real book", p: 34 },
      { word: "an invented one", p: 61 },
      { word: "\u201cI\u2019m not sure\u201d", p: 4 },
    ],
    note: "A plausible reference is exactly what a next-token model is good at producing. Check every one.",
  },
];

export default function NextTokenGame() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const r = rounds[round];
  const best = r.options.reduce((a, b) => (b.p > a.p ? b : a));

  return (
    <div className="try-panel">
      <div className="try-head">
        <span className="try-badge">Try it · no account</span>
        <span className="try-count">
          {round + 1}/{rounds.length}
        </span>
      </div>

      <p className="try-q">{r.prompt}</p>

      <div className="try-options">
        {r.options.map((o, i) => (
          <button
            key={o.word}
            type="button"
            className={`try-opt${picked === i ? " picked" : ""}${picked !== null && o.word === best.word ? " best" : ""}`}
            onClick={() => setPicked(i)}
            aria-pressed={picked === i}
          >
            <span className="try-word">{o.word}</span>
            <span className="try-track" aria-hidden>
              <i style={{ transform: `scaleX(${picked === null ? 0 : o.p / 100})` }} />
            </span>
            <span className="try-pct">{picked === null ? "" : `${o.p}%`}</span>
          </button>
        ))}
      </div>

      {picked === null ? (
        <p className="try-hint">Pick what you think the model would say next.</p>
      ) : (
        <div className="try-result" role="status">
          <p className="try-note">{r.note}</p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setPicked(null);
              setRound((round + 1) % rounds.length);
            }}
          >
            {round + 1 === rounds.length ? "Play again" : "Next sentence"}
          </button>
        </div>
      )}
    </div>
  );
}

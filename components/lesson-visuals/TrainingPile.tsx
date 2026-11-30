import type { CSSProperties } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";
import StoryBeats, { type Beat } from "./StoryBeats";

// "Trained on a massive pile of text" made literal: the sources slide in with
// their real sizes, get swallowed by the model, and what comes out is patterns —
// never a stored copy. The last item on the right is the honest correction that
// most explanations skip.

const SOURCES = [
  { name: "websites", size: "trillions of words" },
  { name: "books", size: "millions" },
  { name: "articles", size: "news, papers, forums" },
  { name: "code", size: "GitHub, docs" },
];

const LEARNT = [
  "“token” → often followed by “cost”",
  "“thanks” → usually followed by “!”",
  "“once upon a” → “time”",
];

const BEATS: Beat[] = [
  { at: 0.2, text: "Before you type a single word, it reads." },
  { at: 1.4, text: "Websites. Books. Articles. Code." },
  { at: 2.8, text: "Billions of pages — more than you could read in 1,000 lifetimes." },
  { at: 4.4, text: "It doesn't keep the pages." },
  { at: 5.6, text: "It keeps the patterns: which words follow which." },
  { at: 7, text: "Ask it something new and it uses those patterns." },
];

export default function TrainingPile({ look }: { look: Look }) {
  const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

  return (
    <div className="lv lv-story">
      <div className="lv-tp">
        <div className="lv-tp-in">
          <span className="lv-mini">Training text</span>
          {SOURCES.map((s, i) => (
            <span key={s.name} className="lv-src" style={d(0.8 + i * 0.28)}>
              <b>{s.name}</b>
              <em>{s.size}</em>
            </span>
          ))}
        </div>

        <div className="lv-tp-mid">
          <Mascot look={look} mood="point" prop="none" size={78} />
          <div className="lv-box lv-pop" style={d(2.6)}>
            <b>Model</b>
            <span>finds patterns</span>
          </div>
        </div>

        <div className="lv-tp-out">
          <span className="lv-mini">What it keeps</span>
          {LEARNT.map((t, i) => (
            <span key={t} className="lv-learn lv-in" style={d(3.4 + i * 0.4)}>
              {t}
            </span>
          ))}
          <span className="lv-learn lv-learn-warn lv-in" style={d(5.2)}>
            not the pages themselves — it can't look them up again
          </span>
        </div>
      </div>

      <StoryBeats beats={BEATS} />
    </div>
  );
}

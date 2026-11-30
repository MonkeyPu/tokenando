import type { CSSProperties } from "react";
import StoryBeats, { type Beat } from "./StoryBeats";

// The rail draws itself, then each milestone lands in year order, and the beats
// walk the same sequence in words — so the shape of the history (two crashes)
// is visible before anyone reads a sentence.

type Event = { year: string; label: string; icon: string; winter?: boolean };

const EVENTS: Event[] = [
  { year: "1950", label: "Turing asks: can machines think?", icon: "?" },
  { year: "1974–93", label: "AI winters: the money runs out", icon: "❄", winter: true },
  { year: "1997", label: "Deep Blue beats Kasparov at chess", icon: "♟" },
  { year: "2012", label: "a network learns to spot cats", icon: "🐱" },
  { year: "2022", label: "ChatGPT goes mainstream", icon: "💬" },
];

const STEP = 1.1;

const BEATS: Beat[] = [
  { at: 0.3, text: "1950. One man asks one question." },
  { at: 1.5, text: "1974–93. Nothing works. The money stops. Twice." },
  { at: 2.7, text: "1997. A computer beats the world chess champion." },
  { at: 3.9, text: "2012. It learns to spot cats in photos." },
  { at: 5.1, text: "2022. ChatGPT — suddenly everyone has one." },
  { at: 6.4, text: "70 years: huge ideas, two crashes, then a breakthrough." },
];

export default function HistoryTimeline() {
  return (
    <div className="lv lv-story">
      <div className="lv-timeline">
        <div className="lv-rail" aria-hidden="true" />
        <ol className="lv-events">
          {EVENTS.map((e, i) => (
            <li
              key={e.year}
              className={e.winter ? "lv-ev winter lv-pop" : "lv-ev lv-pop"}
              style={{ animationDelay: `${0.4 + i * STEP}s` } as CSSProperties}
            >
              <span className="lv-dot">
                {e.icon}
                {e.winter && (
                  <span className="lv-snow" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </span>
              <b>{e.year}</b>
              <span className="lv-lbl">{e.label}</span>
            </li>
          ))}
        </ol>
      </div>

      <StoryBeats beats={BEATS} />
    </div>
  );
}

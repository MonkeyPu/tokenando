"use client";

import { useEffect, useMemo, useState } from "react";
import { useInstantLesson } from "./context";

// The scene narrates itself. A learner who never reads the card text still gets
// the whole story, because each beat appears in step with what the diagram is
// already doing — one short line at a time, never a paragraph.
//
// Two rules learned from testing:
//   1. Nobody reads at the speed an animation wants to move. Beats are paced
//      slowly and every line is guaranteed a minimum hold.
//   2. Attention wanders. So the learner can step back and re-read a line at any
//      time, and from the moment they touch the arrows the narration stops
//      advancing and waits for them.

export type Beat = { at: number; text: string };

// The scene's own animation was authored against the original timing, so slowing
// the words down lets the diagram land first and the sentence explain it
// afterwards — the right order for reading. `MIN_HOLD` guarantees even a fast
// scene keeps its line on screen long enough to actually be read.
const PACE = 1.5;
const MIN_HOLD = 3.6; // seconds
const TAIL = 3; // seconds the final line would otherwise get

export default function StoryBeats({ beats }: { beats: Beat[] }) {
  const instant = useInstantLesson();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  // Auto-advance until the learner takes over. Stepping back or forward hands
  // control over for good — from then on nothing moves under their eyes.
  const [auto, setAuto] = useState(true);

  const last = beats.length - 1;

  const holds = useMemo(
    () =>
      beats.map((b, i) => {
        const next = beats[i + 1];
        return Math.max(MIN_HOLD, (next ? next.at - b.at : TAIL) * PACE);
      }),
    [beats],
  );

  useEffect(() => {
    if (!auto || reduce || instant || index >= last) return;
    const timer = setTimeout(() => setIndex((i) => i + 1), holds[index] * 1000);
    return () => clearTimeout(timer);
  }, [auto, reduce, instant, index, last, holds]);

  const go = (n: number) => {
    setAuto(false);
    setIndex(Math.min(last, Math.max(0, n)));
  };

  // Revisited card: the diagram is already finished, so show only the takeaway.
  if (instant) {
    return (
      <div className="lv-beats">
        <div className="lv-beat-track">
          <p className="lv-beat-now">{beats[last].text}</p>
        </div>
      </div>
    );
  }

  // No sequencing is possible without motion (and stepping through lines by hand
  // is worse than just showing them), so the narration becomes a short list.
  if (reduce) {
    return (
      <div className="lv-beats lv-beats-plain">
        <div className="lv-beat-track">
          {beats.map((b, i) => (
            <p key={i} className="lv-beat-line">
              {b.text}
            </p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="lv-beats">
      <span className="lv-beat-dots">
        {beats.map((b, i) => (
          <button
            key={i}
            type="button"
            className={`lv-beat-dot${i === index ? " on" : i < index ? " done" : ""}`}
            aria-label={`Line ${i + 1} of ${beats.length}`}
            aria-current={i === index}
            onClick={() => go(i)}
          />
        ))}
      </span>

      <div className="lv-beat-track">
        <p key={index} className="lv-beat-now">
          {beats[index].text}
        </p>
      </div>

      <span className="lv-beat-ctl">
        <button
          type="button"
          className="lv-beat-btn"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous line"
        >
          ‹
        </button>
        <button
          type="button"
          className="lv-beat-btn"
          onClick={() => go(index + 1)}
          disabled={index === last}
          aria-label="Next line"
        >
          ›
        </button>
      </span>
    </div>
  );
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return reduce;
}

import type { CSSProperties } from "react";

// The scene narrates itself. A learner who never reads the card text still gets
// the whole story, because each beat appears in sync with what the diagram is
// already doing — one short line at a time, never a paragraph.
//
// Timing is pure CSS: each beat's duration is the gap to the next one, so it
// fades in at `at` and hands over exactly when the next line starts. The last
// beat stays put as the takeaway.
//
// Both existing states work without extra code: under reduced motion the beats
// collapse into a plain stacked list (see globals.css), and on a revisited card
// the wrapper freezes every animation past its end, which leaves only the final
// takeaway visible.

export type Beat = { at: number; text: string };

export default function StoryBeats({ beats }: { beats: Beat[] }) {
  const lastIndex = beats.length - 1;
  const end = beats[lastIndex].at + 3;

  return (
    <div className="lv-beats">
      <span className="lv-beat-dots" aria-hidden="true">
        {beats.map((b, i) => (
          <i key={i} style={{ animationDelay: `${b.at}s` } as CSSProperties} />
        ))}
      </span>

      <div className="lv-beat-track">
        {beats.map((b, i) => {
          const next = beats[i + 1];
          const duration = next ? Math.max(0.5, next.at - b.at) : Math.max(0.8, end - b.at);
          return (
            <p
              key={i}
              className={next ? "lv-beat" : "lv-beat last"}
              style={{ animationDelay: `${b.at}s`, animationDuration: `${duration}s` } as CSSProperties}
            >
              {b.text}
            </p>
          );
        })}
      </div>
    </div>
  );
}

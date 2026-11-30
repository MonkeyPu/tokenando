import type { CSSProperties } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";
import StoryBeats, { type Beat } from "./StoryBeats";

// Numbered tiles arrive in step with the count in the narration, so the list is
// countable rather than a wall of four facts. Only the last one burns red: a
// hallucination is the failure learners actually meet, and it leads the next card.

const MODES = [
  { t: "False data", s: "a lie in the pile is learned as true", when: 1.2 },
  { t: "Mixed sources", s: "two sites, opposite claims, both learned", when: 2.6 },
  { t: "Out of date", s: "old facts, said with full confidence", when: 4 },
  { t: "Hallucination", s: "it doesn't know — so it makes it up", hot: true, when: 5.4 },
];

const BEATS: Beat[] = [
  { at: 0.2, text: "It gets things wrong in four ways." },
  { at: 1.2, text: "1. False data — someone's lie, learned as fact." },
  { at: 2.6, text: "2. Mixed sources — the sites disagree, it learns both." },
  { at: 4, text: "3. Out of date — old facts, still confident." },
  { at: 5.4, text: "4. Hallucination — no answer, so it invents one." },
  { at: 6.9, text: "Number 4 is the one that catches you out." },
];

export default function FailureModes({ look }: { look: Look }) {
  const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

  return (
    <div className="lv lv-story">
      <div className="lv-fm">
        {MODES.map((m, i) => (
          <div
            key={m.t}
            className={`lv-fm-tile lv-pop${m.hot ? " hot" : ""}`}
            style={d(m.when)}
          >
            <b>
              {i + 1}. {m.t}
            </b>
            <span>{m.s}</span>
          </div>
        ))}

        <div className="lv-fm-mascot lv-in" style={d(6.2)}>
          <Mascot look={look} mood="oops" prop="none" size={76} />
        </div>
      </div>

      <StoryBeats beats={BEATS} />
    </div>
  );
}

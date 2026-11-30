import type { CSSProperties } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";
import StoryBeats, { type Beat } from "./StoryBeats";

// The card is a contrast, so the diagram is a race between two ways of knowing:
// you have lived in the world (a thing actually falls), the model has only read
// about it. The beats alternate sides so the eye follows the comparison.

const SUGGESTIONS = ["pie", "juice", "sweet"];

const BEATS: Beat[] = [
  { at: 0.2, text: "You know the world because you've lived in it." },
  { at: 1.5, text: "Drop a ball — it falls. Nobody had to tell you." },
  { at: 3, text: "The model has never dropped anything." },
  { at: 4.4, text: "It read billions of sentences instead." },
  { at: 5.8, text: "So “the apple tastes ___” gives pie, juice, sweet." },
  { at: 7.2, text: "One learned by doing. One learned by reading." },
];

export default function SmartAutocomplete({ look }: { look: Look }) {
  const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

  return (
    <div className="lv lv-story">
      <div className="lv-ac">
        <div className="lv-ac-card lv-in" style={d(0.2)}>
          <b>You</b>
          <div className="lv-ac-demo">
            <span className="lv-ball" />
            <span className="lv-ground" />
            <span className="lv-ac-tag">it falls</span>
          </div>
          <p className="lv-cap">Lived experience.</p>
        </div>

        <div className="lv-ac-card lv-in" style={d(1)}>
          <b>Model</b>
          <p className="lv-ph">The apple tastes ___</p>
          <div className="lv-sug">
            {SUGGESTIONS.map((s, i) => (
              <span key={s} className="lv-chip lv-pop" style={d(5.2 + i * 0.22)}>
                {s}
              </span>
            ))}
          </div>
          <p className="lv-cap">Read experience.</p>
        </div>

        <div className="lv-ac-mascot lv-in" style={d(3.2)}>
          <Mascot look={look} mood="point" prop="none" size={74} />
        </div>
      </div>

      <StoryBeats beats={BEATS} />
    </div>
  );
}

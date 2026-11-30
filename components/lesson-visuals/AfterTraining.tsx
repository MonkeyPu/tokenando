import type { CSSProperties } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";
import StoryBeats, { type Beat } from "./StoryBeats";

// Two panels make the timing obvious: the training text is shut away, the answer
// is built live one piece at a time, and the strip underneath is the second,
// separate round of training the card is really about.

const TOKENS = ["Because", "each", "word", "costs", "compute"];

const BEATS: Beat[] = [
  { at: 0.2, text: "Training is over. The text is shut away." },
  { at: 1.6, text: "It can't open a book or look anything up." },
  { at: 3.1, text: "Your question goes in…" },
  { at: 4.3, text: "…and the answer is built one piece at a time." },
  { at: 5.7, text: "Then people rate the answer." },
  { at: 7, text: "Good ones get reinforced — that's round two of training." },
];

export default function AfterTraining({ look }: { look: Look }) {
  const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

  return (
    <div className="lv lv-story">
      <div className="lv-at">
        <div className="lv-at-card lv-in" style={d(0.2)}>
          <b>Its training text</b>
          <span className="lv-lock">closed</span>
          <p className="lv-cap">No looking things up.</p>
        </div>

        <div className="lv-at-card lv-in" style={d(1)}>
          <b>Your question</b>
          <p className="lv-ph">“Why do tokens cost money?”</p>
          <div className="lv-tok">
            {TOKENS.map((t, i) => (
              <span key={t} className="lv-chip lv-pop" style={d(2.4 + i * 0.26)}>
                {t}
              </span>
            ))}
          </div>
          <p className="lv-cap">Generated word by word, from patterns.</p>
        </div>

        <div className="lv-at-feedback lv-in" style={d(5.6)}>
          <Mascot look={look} mood="cheer" prop="none" size={58} />
          <span>Humans rate it 👍 / 👎 — that's how it learns to be helpful.</span>
        </div>
      </div>

      <StoryBeats beats={BEATS} />
    </div>
  );
}

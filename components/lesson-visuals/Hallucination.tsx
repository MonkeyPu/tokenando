import type { CSSProperties } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";
import StoryBeats, { type Beat } from "./StoryBeats";

// A convincing fake citation is the clearest possible demo of "plausible is not
// true": it passes the only test people run (does it read well?) and fails the
// one they skip (can it be found?). The stamp lands as the verdict, not the setup.

const BEATS: Beat[] = [
  { at: 0.2, text: "You ask it for a source." },
  { at: 1.3, text: "It gives a book, an author, page 42." },
  { at: 2.7, text: "It reads perfectly well." },
  { at: 4.2, text: "The book does not exist. Nor the author." },
  { at: 5.7, text: "Confident is not the same as correct." },
  { at: 7, text: "So check the fact — every single time." },
];

export default function Hallucination({ look }: { look: Look }) {
  const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

  return (
    <div className="lv lv-story">
      <div className="lv-hal">
        <div className="lv-book lv-in" style={d(0.6)}>
          <b>The Silent Garden</b>
          <span>M. Aldridge · 1987 · quoted on page 42</span>
          <em>This book does not exist.</em>
        </div>

        <div className="lv-checks">
          <span className="lv-check ok lv-in" style={d(2.4)}>
            Reads smoothly, cites a page ✓
          </span>
          <span className="lv-check no lv-in" style={d(4)}>
            In any library or database? Not found ✗
          </span>
        </div>

        <div className="lv-stamp lv-stamp-in" style={d(5.4)}>
          <b>✗</b>
          <span>Made up</span>
          <em>Confident is not the same as correct.</em>
        </div>

        <div className="lv-hal-mascot lv-in" style={d(5.8)}>
          <Mascot look={look} mood="oops" prop="none" size={68} />
        </div>
      </div>

      <StoryBeats beats={BEATS} />
    </div>
  );
}

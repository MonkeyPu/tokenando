import type { CSSProperties } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";
import StoryBeats, { type Beat } from "./StoryBeats";

// The bar lengths *are* the lesson, so the diagram leaves nothing for the text
// to add: one blank, every candidate scored, the winner chosen — then the loop
// repeats with the new word in place, which is the "one token at a time" idea.

const CANDS = [
  { word: "mat", p: 71, win: true },
  { word: "floor", p: 18 },
  { word: "moon", p: 2 },
];

const BEATS: Beat[] = [
  { at: 0.2, text: "Start with a sentence and one missing word." },
  { at: 1.4, text: "It scores every word that could come next." },
  { at: 2.7, text: "mat 71%. floor 18%. moon 2%." },
  { at: 4, text: "It picks the likeliest one — and only that one." },
  { at: 5.3, text: "Then it runs again, with the new word added." },
  { at: 6.6, text: "Repeat. That is the entire engine — no thinking underneath." },
];

export default function NextToken({ look }: { look: Look }) {
  const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

  return (
    <div className="lv lv-story">
      <div className="lv-nt">
        <div className="lv-nt-side">
          <Mascot look={look} mood="think" prop="none" size={82} />
        </div>

        <div className="lv-nt-main">
          <p className="lv-sent">
            The cat sat on the <span className="lv-blank">?</span>
          </p>

          <div className="lv-cands">
            {CANDS.map((c, i) => (
              <div
                key={c.word}
                className={`lv-cand lv-in${c.win ? " win" : ""}`}
                style={d(0.9 + i * 0.22)}
              >
                <span className="lv-word">{c.word}</span>
                <span className="lv-bar">
                  <i style={{ width: `${c.p}%`, animationDelay: `${1.5 + i * 0.22}s` }} />
                </span>
                <span className="lv-pct">{c.p}%</span>
              </div>
            ))}
          </div>

          <div className="lv-nt-done lv-fade" style={d(4.4)}>
            <span className="lv-chip win">picked: mat</span>
            <span className="lv-nt-sent">
              The cat sat on the <b>mat</b>
            </span>
            <span className="lv-loop lv-fade" style={d(5.6)}>
              ↻ again
            </span>
          </div>
        </div>
      </div>

      <StoryBeats beats={BEATS} />
    </div>
  );
}

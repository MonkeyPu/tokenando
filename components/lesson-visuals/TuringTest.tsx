import type { CSSProperties } from "react";
import StoryBeats, { type Beat } from "./StoryBeats";

// The test itself is the story: a year, a question, two answers that look the
// same, and a verdict you can't reach. Everything the card's paragraph used to
// explain now happens on screen in order.

const REPLY = "Nope — I'm a person typing this.";

const BEATS: Beat[] = [
  { at: 0.2, text: "1950. Turing asks: can a machine think?" },
  { at: 1.5, text: "He turns it into a game. Everyone hidden behind a wall." },
  { at: 3, text: "You ask both players anything you like." },
  { at: 4.4, text: "One is a person. One is a computer." },
  { at: 5.9, text: "If you can't tell which — the machine passes." },
];

export default function TuringTest() {
  const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

  return (
    <div className="lv lv-story">
      <div className="lv-turing">
        <div className="lv-chat">
          <div className="lv-tt-head lv-in" style={d(0.2)}>
            <b>1950</b>
            <span>the Turing test</span>
          </div>

          <div className="lv-you lv-in" style={d(1)}>
            <p>Are you a machine?</p>
            <span className="lv-tag">You</span>
          </div>

          <div className="lv-lanes">
            <div className="lv-lane lv-in" style={d(1.8)}>
              <span className="lv-avatar">A</span>
              <p>{REPLY}</p>
              <span className="lv-whotag lv-fade" style={d(4.5)}>
                person?
              </span>
            </div>
            <div className="lv-lane lv-in" style={d(2.5)}>
              <span className="lv-avatar">B</span>
              <p>{REPLY}</p>
              <span className="lv-whotag lv-fade" style={d(4.8)}>
                machine?
              </span>
            </div>
          </div>

          <div className="lv-same lv-fade" style={d(3.6)}>
            both answers are word-for-word the same
          </div>
        </div>

        <div className="lv-stamp lv-stamp-in" style={d(6.1)}>
          <b>?</b>
          <span>Which one is the computer?</span>
          <em>You can't tell — that's the test.</em>
        </div>
      </div>

      <StoryBeats beats={BEATS} />
    </div>
  );
}

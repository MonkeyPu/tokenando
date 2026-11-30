import type { CSSProperties, ReactNode } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";

// Course 5, "Using AI honestly": every scene is a measurement or a comparison,
// because the course is about judging text rather than trusting a label.
// Layout only — the words are in beats.ts.

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

type Mood = "point" | "think" | "hint" | "cheer" | "oops" | "idle" | "wave";

function Stage({ children, look, mood = "point" }: { children: ReactNode; look: Look; mood?: Mood }) {
  return (
    <div className="lv">
      <div className="lv-cm-body">{children}</div>
      <div className="lv-cm-side">
        <Mascot look={look} mood={mood} size={62} />
      </div>
    </div>
  );
}

// ---- Lesson 1: the spectrum of AI use -----------------------------------

const LEVELS = [
  { n: 1, name: "Safe base", note: "outlines, checking you understood", pct: 15, tone: "" },
  { n: 2, name: "Assisted", note: "you draft, AI gives feedback", pct: 40, tone: "warn" },
  { n: 3, name: "High alert", note: "co-writing sentences", pct: 75, tone: "warn" },
  { n: 4, name: "Out of bounds", note: "copying output wholesale", pct: 100, tone: "bad" },
];

export function UseSpectrum({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      {LEVELS.map((l, i) => (
        <div key={l.n} className="lv-cm-stack" style={{ gap: "0.15rem" }}>
          <div className="lv-chain lv-in" style={d(i * 0.26)}>
            <span className="lv-cm-tag">{l.n}</span>
            <b>{l.name}</b>
          </div>
          <div className={`lv-bar ${l.tone}`}>
            <i style={{ width: `${l.pct}%`, animationDelay: `${0.2 + i * 0.26}s` }} />
          </div>
          <span className="lv-note">{l.note}</span>
        </div>
      ))}
    </Stage>
  );
}

export function BlurryLine({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <p className="lv-mini">two questions before you submit</p>
      <div className="lv-box lv-in" style={d(0.2)}>
        <b>“What would I do without AI?”</b>
        <em>if the answer is “nothing”, that&rsquo;s the problem</em>
      </div>
      <div className="lv-box lv-in" style={d(0.7)}>
        <b>“Could I explain every line out loud?”</b>
        <em>if not, it isn&rsquo;t yours yet</em>
      </div>
      <p className="lv-note lv-in" style={d(1.2)}>
        rules differ by school and by teacher
      </p>
    </Stage>
  );
}

// ---- Lesson 2: how detectors work ---------------------------------------

export function DetectorGuess({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-chain lv-in" style={d(0)}>
        <span className="lv-no">✗</span>
        <span className="lv-note">no secret database of “things ChatGPT wrote”</span>
      </div>
      <div className="lv-chain lv-in" style={d(0.5)}>
        <span className="lv-ok">✓</span>
        <span className="lv-note">a program that estimates a probability</span>
      </div>
      <div className="lv-bar warn" style={{ marginTop: "0.35rem" }}>
        <i style={{ width: "87%", animationDelay: "0.9s" }} />
      </div>
      <p className="lv-note strong lv-in" style={d(1.2)}>
        87% machine — a guess, not a proof
      </p>
    </Stage>
  );
}

export function Perplexity({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <p className="lv-ph">“For breakfast, I ate a bowl of ___”</p>
      <div className="lv-cm-stack" style={{ gap: "0.15rem" }}>
        <div className="lv-bar warn">
          <i style={{ width: "94%" }} />
        </div>
        <span className="lv-note">
          <b>cereal</b> — predictable, low perplexity → an AI choice
        </span>
      </div>
      <div className="lv-cm-stack" style={{ gap: "0.15rem" }}>
        <div className="lv-bar">
          <i style={{ width: "18%", animationDelay: "0.5s" }} />
        </div>
        <span className="lv-note">
          <b>jelly beans</b> — surprising, high perplexity → a human choice
        </span>
      </div>
    </Stage>
  );
}

export function FalseFlags({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <div className="lv-split">
        <div className="lv-box bad lv-in" style={d(0)}>
          <b>real human</b>
          <em>flagged as AI</em>
        </div>
        <div className="lv-box bad lv-in" style={d(0.3)}>
          <b>edited AI text</b>
          <em>slipped through</em>
        </div>
      </div>
      <p className="lv-note lv-in" style={d(0.8)}>
        some studies find non-native English writers flagged more often
      </p>
      <p className="lv-note strong lv-in" style={d(1.2)}>
        a score alone proves nothing
      </p>
    </Stage>
  );
}

// ---- Lesson 3: burstiness and AI-sounding words -------------------------

const METRONOME = [8, 8, 8, 8, 8, 8];

export function Burstiness({ look }: { look: Look }) {
  const drum = [6, 3, 11, 2, 9, 4];
  return (
    <Stage look={look} mood="hint">
      <p className="lv-mini">AI: a metronome</p>
      <div className="lv-zrow">
        {METRONOME.map((h, i) => (
          <span key={i} className="lv-cm-tag lv-pop" style={d(i * 0.1)}>
            {h}
          </span>
        ))}
      </div>
      <p className="lv-mini">human: a drum solo</p>
      <div className="lv-zrow">
        {drum.map((h, i) => (
          <span key={i} className="lv-cm-tag hot lv-pop" style={d(0.8 + i * 0.1)}>
            {h}
          </span>
        ))}
      </div>
      <p className="lv-note strong lv-in" style={d(1.6)}>
        same words, very different rhythm
      </p>
    </Stage>
  );
}

export function ExcerptCompare({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-split">
        <div className="lv-box lv-in" style={d(0)}>
          <b>excerpt 1</b>
          <em>four sentences, all the same length</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.4)}>
          <b>excerpt 2</b>
          <em>“Funny.” then a long winding one</em>
        </div>
      </div>
      <div className="lv-zrow" style={{ marginTop: "0.2rem" }}>
        {[7, 7, 7, 7].map((_, i) => (
          <span key={i} className="lv-tk tiny lv-pop" style={d(0.7 + i * 0.1)}>
            ▬
          </span>
        ))}
        {[2, 10, 3, 8].map((_, i) => (
          <span key={`b${i}`} className="lv-tk tiny hot lv-pop" style={d(1.2 + i * 0.1)}>
            {i === 0 ? "▮" : i === 1 ? "▬▬▬" : i === 2 ? "▮▮" : "▬▬▬▬"}
          </span>
        ))}
      </div>
    </Stage>
  );
}

export function AiWords({ look }: { look: Look }) {
  const words = ["delve", "tapestry", "underscores", "transformative"];
  return (
    <Stage look={look} mood="oops">
      <p className="lv-mini">overused by models</p>
      <div className="lv-zrow">
        {words.map((w, i) => (
          <span key={w} className="lv-cm-tag lv-pop" style={d(i * 0.22)}>
            {w}
          </span>
        ))}
      </div>
      <p className="lv-note lv-in" style={d(1)}>
        one of these proves nothing on its own
      </p>
      <p className="lv-note strong lv-in" style={d(1.3)}>
        but rewrite the stock phrases in your own voice
      </p>
    </Stage>
  );
}

// ---- Lesson 4: prove it's yours -----------------------------------------

const TRAIL = ["notes", "outline", "draft 1", "draft 2", "final"];

export function ProcessTrail({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <p className="lv-mini">your defence is your process</p>
      <div className="lv-zrow">
        {TRAIL.map((t, i) => (
          <span key={t} className={`lv-cm-tag lv-pop${i === TRAIL.length - 1 ? " hot" : ""}`} style={d(i * 0.26)}>
            {t}
          </span>
        ))}
      </div>
      <p className="lv-note lv-in" style={d(1.4)}>
        version history in a doc beats any argument
      </p>
      <p className="lv-note strong lv-in" style={d(1.7)}>
        write the first draft yourself and keep it
      </p>
    </Stage>
  );
}

export function SoundLikeYou({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="cheer">
      <div className="lv-split">
        <div className="lv-box good lv-in" style={d(0)}>
          <b>read it out loud</b>
          <em>if it stumbles, rewrite it</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.35)}>
          <b>add what only you know</b>
          <em>a real moment, a real opinion</em>
        </div>
      </div>
      <div className="lv-chain lv-in" style={d(0.9)}>
        <span className="lv-cm-tag">short</span>
        <span className="lv-cm-arrow">·</span>
        <span className="lv-cm-tag">long</span>
        <span className="lv-cm-arrow">·</span>
        <span className="lv-cm-tag">one word</span>
      </div>
      <p className="lv-note strong lv-in" style={d(1.3)}>
        varied rhythm is what makes it yours
      </p>
    </Stage>
  );
}

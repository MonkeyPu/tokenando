import type { CSSProperties, ReactNode } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";

// Course 8, "AI and trust": pictures, feeds, bias and scores — the parts of AI
// people actually meet, and the parts that lie convincingly. Layout only; the
// words are in beats.ts.

export const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

type Mood = "point" | "think" | "hint" | "cheer" | "oops" | "idle" | "wave";

export function Stage({ children, look, mood = "point" }: { children: ReactNode; look: Look; mood?: Mood }) {
  return (
    <div className="lv">
      <div className="lv-cm-body">{children}</div>
      <div className="lv-cm-side">
        <Mascot look={look} mood={mood} size={62} />
      </div>
    </div>
  );
}

// ---- Lesson 1: how images are made --------------------------------------

export function Diffusion({ look }: { look: Look }) {
  const steps = ["noise", "blobs", "a shape", "a cat"];
  return (
    <Stage look={look} mood="think">
      <p className="lv-mini">prompt: “a cat, in watercolour”</p>
      <div className="lv-cm-row">
        {steps.map((s, i) => (
          <span key={s} className={`lv-tile lv-in${i === steps.length - 1 ? " hit" : ""}`} style={d(i * 0.3)}>
            {s}
          </span>
        ))}
      </div>
      <div className="lv-bar">
        <i style={{ width: "100%", animationDelay: "0.2s" }} />
      </div>
      <span className="lv-note">each step removes a little noise</span>
    </Stage>
  );
}

export function NotSearch({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-box bad lv-in" style={d(0.2)}>
        <b>Search</b>
        <span>finds a photo that already exists</span>
      </div>
      <div className="lv-box good lv-in" style={d(0.8)}>
        <b>Generate</b>
        <span>writes new pixels from learned patterns</span>
      </div>
      <span className="lv-note">nothing copied · nothing checked</span>
    </Stage>
  );
}

// ---- Lesson 2: deepfakes and proof --------------------------------------

export function Deepfake({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <div className="lv-box bad lv-in" style={d(0.2)}>
        <b>“Mum, I&rsquo;m in trouble, please don&rsquo;t tell Dad.”</b>
        <em>a familiar voice · an unknown number</em>
      </div>
      <div className="lv-cm-stack">
        <span className="lv-note">voice match</span>
        <div className="lv-bar bad">
          <i style={{ width: "96%", animationDelay: "0.8s" }} />
        </div>
        <span className="lv-note">source checked</span>
        <div className="lv-bar">
          <i style={{ width: "4%", animationDelay: "1.4s" }} />
        </div>
      </div>
    </Stage>
  );
}

export function C2pa({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-box good lv-in" style={d(0.2)}>
        <b>Content Credentials</b>
        <span>signed: camera → retouched → published</span>
      </div>
      <div className="lv-box bad lv-in" style={d(0.9)}>
        <b>Screenshot</b>
        <span>the record is gone — that proves nothing</span>
      </div>
    </Stage>
  );
}

// ---- Lesson 3: who chooses what you see ---------------------------------

export function FeedRank({ look }: { look: Look }) {
  const rows = [
    ["1", "8-second dance clip", 88],
    ["2", "someone shouting at a referee", 74],
    ["3", "a documentary on volcanoes", 21],
  ] as const;
  return (
    <Stage look={look} mood="point">
      <p className="lv-mini">predicted: will you watch to the end?</p>
      {rows.map(([n, label, pct], i) => (
        <div key={n} className="lv-cm-stack" style={{ gap: "0.15rem" }}>
          <div className="lv-chain lv-in" style={d(i * 0.26)}>
            <span className="lv-cm-tag">{n}</span>
            <b>{label}</b>
          </div>
          <div className={`lv-bar${pct < 40 ? " warn" : ""}`}>
            <i style={{ width: `${pct}%`, animationDelay: `${0.2 + i * 0.26}s` }} />
          </div>
        </div>
      ))}
    </Stage>
  );
}

export function Bubble({ look }: { look: Look }) {
  const days = [
    ["day 1", "12 creators", 100],
    ["day 30", "7 creators", 62],
    ["day 90", "4 creators", 34],
  ] as const;
  return (
    <Stage look={look} mood="hint">
      <div className="lv-cm-row top">
        <span className="lv-cm-pill in">you</span>
        <span className="lv-cm-pill out">recommender</span>
      </div>
      {days.map(([day, note, pct], i) => (
        <div key={day} className="lv-cm-stack" style={{ gap: "0.15rem" }}>
          <span className="lv-note">{day} · {note}</span>
          <div className="lv-bar warn">
            <i style={{ width: `${pct}%`, animationDelay: `${0.2 + i * 0.3}s` }} />
          </div>
        </div>
      ))}
      <span className="lv-note">engagement is not the same as what serves you</span>
    </Stage>
  );
}

// ---- Lesson 4: bias is in the data --------------------------------------

export function BiasData({ look }: { look: Look }) {
  const rows = [
    ["nurses in photos", "women", 86],
    ["engineers in photos", "men", 79],
    ["CEOs in photos", "men", 88],
  ] as const;
  return (
    <Stage look={look} mood="think">
      <p className="lv-mini">what the training photos show</p>
      {rows.map(([label, who, pct], i) => (
        <div key={label} className="lv-cm-stack" style={{ gap: "0.15rem" }}>
          <div className="lv-chain lv-in" style={d(i * 0.26)}>
            <b>{label}</b>
            <span className="lv-cm-tag">{who}</span>
          </div>
          <div className="lv-bar warn">
            <i style={{ width: `${pct}%`, animationDelay: `${0.2 + i * 0.26}s` }} />
          </div>
        </div>
      ))}
      <span className="lv-note">nobody wrote the bias in — it came with the examples</span>
    </Stage>
  );
}

export function BiasError({ look }: { look: Look }) {
  const rows = [
    ["group A", 2],
    ["group B", 9],
    ["group C", 24],
  ] as const;
  return (
    <Stage look={look} mood="oops">
      <p className="lv-mini">same system · error rate by group</p>
      {rows.map(([group, pct], i) => (
        <div key={group} className="lv-cm-stack" style={{ gap: "0.15rem" }}>
          <span className="lv-note">{group}</span>
          <div className={`lv-bar${pct > 10 ? " bad" : ""}`}>
            <i style={{ width: `${pct * 4}%`, animationDelay: `${0.2 + i * 0.28}s` }} />
          </div>
        </div>
      ))}
      <span className="lv-note">the average hides the people the error hurts most</span>
    </Stage>
  );
}

// ---- Lesson 5: how good is it, really? ----------------------------------

export function Benchmark({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-chain lv-in" style={d(0.2)}>
        <span className="lv-cm-tag">1</span>
        <b>model A · 92% on the exam</b>
      </div>
      <div className="lv-chain lv-in" style={d(0.7)}>
        <span className="lv-cm-tag">2</span>
        <b>model B · 89% on the exam</b>
      </div>
      <div className="lv-box bad lv-in" style={d(1.3)}>
        <b>your task</b>
        <span>not on the exam · nobody measured it</span>
      </div>
    </Stage>
  );
}

export function ModelCard({ look }: { look: Look }) {
  const fields = ["training cut-off", "what data went in", "known limits", "safety tests"];
  return (
    <Stage look={look} mood="point">
      <div className="lv-box lv-in" style={d(0.2)}>
        <b>Model card</b>
        {fields.map((f, i) => (
          <span key={f} className={`lv-fade${i === 2 ? " good" : ""}`} style={d(0.5 + i * 0.25)}>
            {f}
          </span>
        ))}
      </div>
      <span className="lv-note">read the limitations first</span>
    </Stage>
  );
}

import type { CSSProperties, ReactNode } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";

// Course 3, "Choose a model": the whole course is about trade-offs, so every
// scene is a comparison the eye can make in one second — a ladder, a scale, a
// meter. Layout only lives here; the words are in beats.ts.

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Stage({ children, look, mood = "point" }: { children: ReactNode; look: Look; mood?: "point" | "think" | "hint" | "cheer" | "oops" | "idle" | "wave" }) {
  return (
    <div className="lv">
      <div className="lv-cm-body">{children}</div>
      <div className="lv-cm-side">
        <Mascot look={look} mood={mood} size={62} />
      </div>
    </div>
  );
}

// ---- Lesson 1: the five tiers -------------------------------------------

const TIERS = [
  { name: "Frontier", note: "hardest jobs · slowest · priciest", hot: 1 },
  { name: "Production", note: "code, research, consistent at scale", hot: 1 },
  { name: "Everyday", note: "most day-to-day work, quickly", hot: 0 },
  { name: "Fast", note: "answers in a flash, cheap, shallow", hot: 0 },
  { name: "Value", note: "huge context, very cheap", hot: 0 },
];

export function TierLadder({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-cm-stack">
        {TIERS.map((t, i) => (
          <div key={t.name} className={`lv-cm-step lv-in${t.hot ? " hot" : ""}`} style={d(i * 0.24)}>
            <b>{t.name}</b>
            <em>{t.note}</em>
          </div>
        ))}
      </div>
      <p className="lv-cm-axis lv-in" style={d(1.5)}>
        <span>← cheap &amp; fast</span>
        <span>powerful &amp; costly →</span>
      </p>
    </Stage>
  );
}

const EVERYDAY = [
  { name: "Everyday", note: "reliable for most tasks", w: 78 },
  { name: "Fast / quick", note: "instant, cheap, weak at multi-step", w: 52 },
  { name: "Value", note: "huge context, strong for the price", w: 64 },
];

export function TierSpread({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-cm-stack">
        {EVERYDAY.map((t, i) => (
          <div key={t.name} className="lv-cm-meter lv-in" style={{ ...d(i * 0.3), width: `${t.w}%` }}>
            <b>{t.name}</b>
            <em>{t.note}</em>
          </div>
        ))}
      </div>
      <p className="lv-cm-axis lv-in" style={d(1.1)}>three tiers below production — most work lands here</p>
    </Stage>
  );
}

const VERSIONS = ["Fable", "Opus", "Sonnet", "Haiku", "…next year?"];

export function VersionChurn({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <div className="lv-cm-row">
        {VERSIONS.map((v, i) => (
          <span key={v} className="lv-cm-tag lv-pop" style={d(i * 0.28)}>{v}</span>
        ))}
      </div>
      <p className="lv-cm-note lv-in" style={d(1.5)}>the names churn every few months</p>
      <p className="lv-cm-note strong lv-in" style={d(2)}>remember the tier, not the version</p>
    </Stage>
  );
}

// ---- Lesson 2: pick the right tool ---------------------------------------

const JOBS = [
  { job: "advanced maths, debugging", tier: "frontier" },
  { job: "essays, code, conversation", tier: "everyday" },
  { job: "grammar, summary, translation", tier: "fast" },
];

export function JobRouter({ look }: { look: Look }) {
  return (
    <Stage look={look}>
      <div className="lv-cm-grid">
        {JOBS.map((j, i) => (
          <div key={j.job} className="lv-cm-pair lv-in" style={d(i * 0.34)}>
            <span className="lv-cm-card">{j.job}</span>
            <span className="lv-cm-arrow">→</span>
            <span className="lv-cm-tag hot">{j.tier}</span>
          </div>
        ))}
      </div>
    </Stage>
  );
}

export function RocketBulb({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <div className="lv-cm-pair lv-in">
        <span className="lv-cm-card big">🚀 a rocket scientist</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-card big">💡 a lightbulb</span>
      </div>
      <p className="lv-cm-note lv-in" style={d(0.9)}>oversized for the job: slow and expensive</p>
      <p className="lv-cm-note strong lv-in" style={d(1.5)}>not “which tier is best” — “which tier fits?”</p>
    </Stage>
  );
}

// ---- Lesson 3: open vs closed -------------------------------------------

export function ClosedBox({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-cm-pan lv-in">
        <span className="lv-cm-lock">🔒</span>
        <b>Closed model</b>
        <em>use it through their app or API</em>
      </div>
      <div className="lv-cm-row">
        <span className="lv-cm-tag lv-pop" style={d(0.7)}>no download</span>
        <span className="lv-cm-tag lv-pop" style={d(0.95)}>can’t see inside</span>
        <span className="lv-cm-tag lv-pop" style={d(1.2)}>your messages reach them</span>
      </div>
    </Stage>
  );
}

export function OpenWeights({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="cheer">
      <div className="lv-cm-pan open lv-in">
        <span className="lv-cm-lock">📦</span>
        <b>Open weights</b>
        <em>download it, inspect it, run it yourself</em>
      </div>
      <div className="lv-cm-row">
        {["Llama", "Qwen", "Hugging Face"].map((n, i) => (
          <span key={n} className="lv-cm-tag hot lv-pop" style={d(0.7 + i * 0.3)}>{n}</span>
        ))}
      </div>
    </Stage>
  );
}

export function TradeoffScale({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-cm-row top">
        <span className="lv-cm-tag lv-in" style={d(0)}>strongest</span>
        <span className="lv-cm-tag lv-in" style={d(0.15)}>easiest</span>
      </div>
      <div className="lv-cm-beam lv-in" style={d(0.4)}>
        <span className="lv-cm-pan small left">Closed</span>
        <span className="lv-cm-pivot" />
        <span className="lv-cm-pan small right">Open</span>
      </div>
      <div className="lv-cm-row bottom">
        <span className="lv-cm-tag lv-in" style={d(0.8)}>costs money</span>
        <span className="lv-cm-tag lv-in" style={d(1)}>private</span>
        <span className="lv-cm-tag lv-in" style={d(1.2)}>needs hardware</span>
      </div>
    </Stage>
  );
}

// ---- Lesson 4: cost, speed and tokens ------------------------------------

export function TokenMeter({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-cm-meterline lv-in">
        <span className="lv-cm-pill in">tokens in</span>
        <span className="lv-cm-pill out" style={d(0.4)}>tokens out</span>
      </div>
      <div className="lv-cm-bar"><span className="lv-cm-fill" /></div>
      <div className="lv-cm-row" style={{ marginTop: "0.6rem" }}>
        <span className="lv-cm-tag lv-in" style={d(1.1)}>bigger model = pricier token</span>
        <span className="lv-cm-tag lv-in" style={d(1.35)}>long chats add up</span>
      </div>
    </Stage>
  );
}

export function ThinkMeter({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-cm-row">
        <span className="lv-cm-tag lv-in" style={d(0)}>plain model</span>
        <span className="lv-cm-tag hot lv-in" style={d(0.5)}>reasoning model</span>
      </div>
      <div className="lv-cm-bar"><span className="lv-cm-fill" /></div>
      <div className="lv-cm-bar tall"><span className="lv-cm-fill think" /></div>
      <p className="lv-cm-note lv-in" style={d(1.6)}>extra tokens spent thinking before a single word of answer</p>
    </Stage>
  );
}

export function SpendTips({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="cheer">
      <div className="lv-cm-grid">
        {["Be specific, so it can’t ramble", "New chat for a new topic", "Smaller model for simple jobs"].map((t, i) => (
          <div key={t} className="lv-cm-pair lv-in" style={d(i * 0.3)}>
            <span className="lv-cm-tick">✓</span>
            <span className="lv-cm-card">{t}</span>
          </div>
        ))}
      </div>
    </Stage>
  );
}

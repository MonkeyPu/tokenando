import type { CSSProperties, ReactNode } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";

// Course 7, "Using AI well": the course is a set of habits, so every scene is a
// before/after or a two-route comparison — the picture has to make the choice
// obvious without the card text. Layout only; the words are in beats.ts.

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

// ---- Lesson 1: write a good prompt --------------------------------------

export function PromptLazy({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <div className="lv-split">
        <div className="lv-box bad lv-in" style={d(0)}>
          <b>“Tell me about WW1”</b>
          <em>no context · no job · no limit</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.35)}>
          <b>“Year 10 · causes of WW1 · 150 words”</b>
          <em>who it&rsquo;s for · what you need · how long</em>
        </div>
      </div>
      <div className="lv-chain lv-in" style={d(0.75)}>
        <span className="lv-no">✗</span>
        <span className="lv-note">a textbook blurb you already knew</span>
      </div>
      <div className="lv-chain lv-in" style={d(1.1)}>
        <span className="lv-ok">✓</span>
        <span className="lv-note">an answer aimed at you and your test</span>
      </div>
    </Stage>
  );
}

const INGREDIENTS = [
  { n: 1, k: "Context", v: "who you are, what it’s for" },
  { n: 2, k: "Task", v: "exactly what you want back" },
  { n: 3, k: "Constraints", v: "length, tone, format" },
  { n: 4, k: "Follow-ups", v: "then dig deeper" },
];

export function PromptFour({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      {INGREDIENTS.map((ing, i) => (
        <div key={ing.k} className="lv-chain lv-in" style={d(i * 0.26)}>
          <span className="lv-cm-tag">{ing.n}</span>
          <b>{ing.k}</b>
          <span className="lv-note">{ing.v}</span>
        </div>
      ))}
      <div className="lv-box good lv-in" style={d(1.15)}>
        <b>“I&rsquo;m in Year 10 studying WW1. Explain the alliance system in 150 words, then quiz me.”</b>
      </div>
    </Stage>
  );
}

// ---- Lesson 2: check the answer -----------------------------------------

export function ConfidentClaim({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-split">
        <div className="lv-box lv-in" style={d(0)}>
          <b>“The Bastille fell in 1789.”</b>
          <em>true</em>
        </div>
        <div className="lv-box lv-in" style={d(0.3)}>
          <b>“The Bastille fell in 1889.”</b>
          <em>made up</em>
        </div>
      </div>
      <p className="lv-note lv-in" style={d(0.7)}>
        both sentences are written with identical confidence
      </p>
      <p className="lv-note strong lv-in" style={d(1.05)}>
        it predicts fluent text — it never checks the fact
      </p>
    </Stage>
  );
}

const CHECKS = [
  { ok: true, t: "the quote appears in the source" },
  { ok: true, t: "the source really says that" },
  { ok: false, t: "that page exists at all" },
];

export function HypothesisCheck({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <p className="lv-mini">treat the answer as a first guess</p>
      {CHECKS.map((c, i) => (
        <div key={c.t} className="lv-chain lv-in" style={d(i * 0.32)}>
          <span className={c.ok ? "lv-ok" : "lv-no"}>{c.ok ? "✓" : "✗"}</span>
          <span className="lv-note">{c.t}</span>
        </div>
      ))}
      <p className="lv-note strong lv-in" style={d(1.15)}>
        2 of 3 hold up — keep those two, drop the third
      </p>
    </Stage>
  );
}

// ---- Lesson 3: keep your info private ------------------------------------

export function MessageLeaves({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-zrow">
        <span className="lv-cm-tag lv-pop" style={d(0)}>
          your phone
        </span>
        <span className="lv-cm-arrow lv-in" style={d(0.25)}>
          →
        </span>
        <span className="lv-cm-tag lv-pop" style={d(0.45)}>
          company servers
        </span>
        <span className="lv-cm-arrow lv-in" style={d(0.7)}>
          →
        </span>
        <span className="lv-cm-tag hot lv-pop" style={d(0.9)}>
          stored
        </span>
      </div>
      <div className="lv-box lv-in" style={d(1.2)}>
        <b>may be kept · may train the next model</b>
        <em>it depends on the service and its settings</em>
      </div>
    </Stage>
  );
}

const KEEP_OUT = ["full name + address", "school", "passwords", "ID numbers"];
const SWAP_IN = ["a friend", "my school", "Year 10"];

export function KeepOut({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <p className="lv-mini">keep out</p>
      <div className="lv-zrow">
        {KEEP_OUT.map((k, i) => (
          <span key={k} className="lv-cm-tag hot lv-pop" style={d(i * 0.16)}>
            {k}
          </span>
        ))}
      </div>
      <p className="lv-mini">swap in</p>
      <div className="lv-zrow">
        {SWAP_IN.map((k, i) => (
          <span key={k} className="lv-cm-tag lv-pop" style={d(0.8 + i * 0.16)}>
            {k}
          </span>
        ))}
      </div>
      <p className="lv-note strong lv-in" style={d(1.5)}>
        nothing you wouldn&rsquo;t want out of your control
      </p>
    </Stage>
  );
}

// ---- Lesson 4: give credit ----------------------------------------------

export function PilotChoice({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-split">
        <div className="lv-box bad lv-in" style={d(0)}>
          <b>Autopilot</b>
          <em>hands off · the AI decides · you never judge</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.35)}>
          <b>Co-pilot</b>
          <em>you fly · the AI drafts · you keep the call</em>
        </div>
      </div>
      <div className="lv-chain lv-in" style={d(0.8)}>
        <span className="lv-cm-tag">draft</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag">you check it</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">yours</span>
      </div>
    </Stage>
  );
}

export function Disclosure({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-box good lv-in" style={d(0)}>
        <b>“I used AI to brainstorm the structure, then wrote the essay myself.”</b>
        <em>what the AI did · what you did</em>
      </div>
      <div className="lv-box bad lv-in" style={d(0.5)}>
        <b>“AI helped somehow with some parts of it”</b>
        <em>vague enough to sound like hiding</em>
      </div>
      <p className="lv-note strong lv-in" style={d(1)}>
        name the part, and how much of it
      </p>
    </Stage>
  );
}

// ---- Lesson 5: when not to use AI ---------------------------------------

export function EffortSkill({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-split">
        <div className="lv-cm-stack" style={{ gap: "0.3rem" }}>
          <div className="lv-chain lv-in" style={d(0)}>
            <span className="lv-ok">✓</span>
            <b>you draft it</b>
          </div>
          <span className="lv-note lv-in" style={d(0.25)}>
            messy first version
          </span>
          <span className="lv-note strong lv-in" style={d(0.5)}>
            skill built
          </span>
        </div>
        <div className="lv-cm-stack" style={{ gap: "0.3rem" }}>
          <div className="lv-chain lv-in" style={d(0.3)}>
            <span className="lv-no">✗</span>
            <b>AI drafts it</b>
          </div>
          <span className="lv-note lv-in" style={d(0.55)}>
            you only tidy it
          </span>
          <span className="lv-note strong lv-in" style={d(0.8)}>
            the hard part skipped
          </span>
        </div>
      </div>
      <p className="lv-note lv-in" style={d(1.1)}>
        researchers call it cognitive offloading
      </p>
    </Stage>
  );
}

export function MitStudy({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-cm-stack" style={{ gap: "0.15rem" }}>
        <span className="lv-note">with the tool</span>
        <div className="lv-bar">
          <i style={{ width: "71%", animationDelay: "0.15s" }} />
        </div>
        <span className="lv-note strong">21% better at spotting fakes</span>
      </div>
      <div className="lv-cm-stack" style={{ gap: "0.15rem" }}>
        <span className="lv-note">four weeks later, no tool</span>
        <div className="lv-bar bad">
          <i style={{ width: "42%", animationDelay: "0.6s" }} />
        </div>
        <span className="lv-note strong">15.3% worse than before</span>
      </div>
      <p className="lv-note lv-in" style={d(1.2)}>
        they had stopped practising their own skepticism
      </p>
    </Stage>
  );
}

export function GoodRule({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="cheer">
      <div className="lv-zrow">
        <span className="lv-cm-tag lv-pop" style={d(0)}>
          try it yourself
        </span>
        <span className="lv-cm-arrow lv-in" style={d(0.3)}>
          →
        </span>
        <span className="lv-cm-tag lv-pop" style={d(0.5)}>
          ask AI to critique
        </span>
        <span className="lv-cm-arrow lv-in" style={d(0.8)}>
          →
        </span>
        <span className="lv-cm-tag hot lv-pop" style={d(1)}>
          your version
        </span>
      </div>
      <p className="lv-note strong lv-in" style={d(1.35)}>
        use AI to go further, not to skip the learning
      </p>
    </Stage>
  );
}

import type { CSSProperties, ReactNode } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";

// Course 4, "How AI changes work": the course is about consequences, so the scenes
// are before/after and cause/effect pairs the eye can read in one second.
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

// ---- Lesson 1: will AI take your job? -----------------------------------

const SHARES = [
  { label: "reshaped, not replaced", pct: 55, tone: "warn" },
  { label: "mostly unchanged", pct: 33, tone: "" },
  { label: "at risk of vanishing", pct: 12, tone: "bad" },
];

export function JobReshaped({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <p className="lv-mini">100 jobs · next 2–3 years</p>
      {SHARES.map((s, i) => (
        <div key={s.label} className="lv-cm-stack" style={{ gap: "0.18rem" }}>
          <div className={`lv-bar ${s.tone}`}>
            <i style={{ width: `${s.pct}%`, animationDelay: `${0.15 + i * 0.3}s` }} />
          </div>
          <span className="lv-note">
            <b>{s.pct}%</b> {s.label}
          </span>
        </div>
      ))}
    </Stage>
  );
}

export function TaskSplit({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="cheer">
      <p className="lv-mini">one teacher&rsquo;s week</p>
      <div className="lv-bar">
        <i style={{ width: "100%" }} />
      </div>
      <div className="lv-split" style={{ marginTop: "0.2rem" }}>
        <div className="lv-box bad lv-in" style={d(0.5)}>
          <b>40%</b>
          <em>paperwork → AI</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.9)}>
          <b>60%</b>
          <em>time back with students</em>
        </div>
      </div>
      <p className="lv-note strong lv-in" style={d(1.4)}>
        automating a task ≠ losing the job
      </p>
    </Stage>
  );
}

export function EntryExposed({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-split">
        <div className="lv-box bad lv-in" style={d(0)}>
          <b>most exposed</b>
          <em>entry-level · routine tasks</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.35)}>
          <b>harder to automate</b>
          <em>judgement · trust · empathy</em>
        </div>
      </div>
      <div className="lv-cm-pair lv-in" style={d(1)}>
        <span className="lv-cm-card">person who uses AI</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">replaces the one who doesn&rsquo;t</span>
      </div>
    </Stage>
  );
}

// ---- Lesson 2: the hiring paradox ---------------------------------------

export function BotsLoop({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <div className="lv-chain lv-in" style={d(0)}>
        <span className="lv-cm-tag">applicant + AI</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">500 applications</span>
      </div>
      <div className="lv-chain lv-in" style={d(0.5)}>
        <span className="lv-cm-tag">company + AI</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">filters them out</span>
      </div>
      <p className="lv-note strong lv-in" style={d(1)}>
        ↺ AI writes, AI reads, people are left out
      </p>
    </Stage>
  );
}

export function CloneApplications({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <div className="lv-split">
        {[0, 1, 2].map((i) => (
          <div key={i} className="lv-box lv-in" style={d(i * 0.22)}>
            <b>CV {i + 1}</b>
            <em>“passionate, detail-oriented…”</em>
          </div>
        ))}
      </div>
      <span className="lv-stamp2 lv-stamp-in" style={d(1)}>
        identical
      </span>
      <p className="lv-note lv-in" style={d(1.3)}>
        same tools → same words → personality erased
      </p>
    </Stage>
  );
}

export function HumanRoute({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-chain lv-in" style={d(0)}>
        <span className="lv-cm-tag">300 identical applications</span>
        <span className="lv-no">✗</span>
        <span className="lv-cm-tag">auto-rejected</span>
      </div>
      <div className="lv-chain lv-in" style={d(0.6)}>
        <span className="lv-cm-tag hot">1 message to a real person</span>
        <span className="lv-ok">✓</span>
        <span className="lv-cm-tag hot">answered</span>
      </div>
      <p className="lv-note strong lv-in" style={d(1.2)}>
        ten researched beats 300 blasted
      </p>
    </Stage>
  );
}

// ---- Lesson 3: skills AI can't replace ----------------------------------

const SOURCES = ["report", "article", "study", "post", "essay", "thread"];

export function SynthesisFunnel({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-zrow">
        {SOURCES.map((s, i) => (
          <span key={s} className="lv-cm-tag lv-pop" style={d(i * 0.14)}>
            {s}
          </span>
        ))}
      </div>
      <div className="lv-chain lv-in" style={d(0.9)}>
        <span className="lv-cm-arrow">↓</span>
        <span className="lv-note">spot the contradictions, judge what&rsquo;s true</span>
      </div>
      <div className="lv-box good lv-in" style={d(1.4)}>
        <b>one clear insight</b>
        <em>be the editor, not the generator</em>
      </div>
    </Stage>
  );
}

export function EmpathyPulse({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-split">
        <div className="lv-box lv-in" style={d(0)}>
          <b>the model</b>
          <svg viewBox="0 0 120 30" width="100%" height="28" preserveAspectRatio="none">
            <path className="lv-draw-line flat" pathLength={1} d="M2 15H118" />
          </svg>
          <em>read 1,000 books, felt nothing</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.5)}>
          <b>a person</b>
          <svg viewBox="0 0 120 30" width="100%" height="28" preserveAspectRatio="none">
            <path className="lv-draw-line" pathLength={1} d="M2 15H28l6-10 6 20 6-10H118" />
          </svg>
          <em>lived experience</em>
        </div>
      </div>
      <p className="lv-note strong lv-in" style={d(1.2)}>
        context and empathy need a pulse
      </p>
    </Stage>
  );
}

export function PromptFrame({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-split">
        <div className="lv-box bad lv-in" style={d(0)}>
          <b>“write something”</b>
          <em>vague in → vague out</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.5)}>
          <b>framed question</b>
          <em>context · limits · format</em>
        </div>
      </div>
      <div className="lv-zrow lv-in" style={d(1)}>
        {["who it's for", "how long", "what to use", "what to skip"].map((c, i) => (
          <span key={c} className="lv-cm-tag hot lv-pop" style={d(1 + i * 0.15)}>
            {c}
          </span>
        ))}
      </div>
    </Stage>
  );
}

// ---- Lesson 4: where your tokens go -------------------------------------

const HOPS = [
  { icon: "📱", label: "your phone" },
  { icon: "📶", label: "network" },
  { icon: "🌐", label: "internet" },
  { icon: "🏢", label: "data centre" },
];

export function TokenJourney({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-journey">
        {HOPS.map((h, i) => (
          <span key={h.label} className={`lv-hop lv-in${i === 3 ? " far" : ""}`} style={d(i * 0.28)}>
            <em>{h.icon}</em>
            {h.label}
          </span>
        ))}
      </div>
      <div className="lv-tokens lv-in" style={d(1.2)}>
        <i />
        <i />
        <i />
        <i />
      </div>
      <p className="lv-note strong lv-in" style={d(1.4)}>
        tokens go out, tokens come back — in seconds
      </p>
    </Stage>
  );
}

export function GpuParallel({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-split">
        <div className="lv-box lv-in" style={d(0)}>
          <b>one at a time</b>
          <div className="lv-zrow" style={{ marginTop: "0.3rem" }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="lv-tk tiny lv-pop" style={d(0.2 + i * 0.22)}>
                {i + 1}
              </span>
            ))}
          </div>
          <em>slow</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.6)}>
          <b>thousands at once</b>
          <div className="lv-grid-dots" style={{ marginTop: "0.3rem" }}>
            {Array.from({ length: 36 }).map((_, i) => (
              <i key={i} className="lit" style={d(0.8 + (i % 6) * 0.03)} />
            ))}
          </div>
          <em>GPU</em>
        </div>
      </div>
    </Stage>
  );
}

export function DataCentreSize({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-split">
        {[0, 1, 2].map((i) => (
          <div key={i} className="lv-box lv-in" style={d(i * 0.25)}>
            <b>🏟️ field {i + 1}</b>
            <em>chips · power · cooling</em>
          </div>
        ))}
      </div>
      <p className="lv-note lv-in" style={d(0.9)}>
        some are the size of several football fields
      </p>
      <p className="lv-note strong lv-in" style={d(1.3)}>
        and they run day and night
      </p>
    </Stage>
  );
}

// ---- Lesson 5: water and power ------------------------------------------

export function CoolingCompare({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="oops">
      <div className="lv-split">
        <div className="lv-box bad lv-in" style={d(0)}>
          <b>evaporative</b>
          <em>water rises away, gone for good</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.5)}>
          <b>closed loop</b>
          <em>like a car radiator — same water again</em>
        </div>
      </div>
      <svg viewBox="0 0 120 26" width="100%" height="26" preserveAspectRatio="none" style={{ marginTop: "0.2rem" }}>
        <path className="lv-draw-line" pathLength={1} d="M10 13h22a10 8 0 0 1 0 16H40" />
      </svg>
      <p className="lv-note lv-in" style={d(1.1)}>
        older data centres still evaporate millions of gallons
      </p>
    </Stage>
  );
}

export function ClaimCheck({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-box lv-in" style={d(0)}>
        <b>the claim</b>
        <em>“our new AI data centre uses about as much water a year as a restaurant”</em>
      </div>
      <div className="lv-chain lv-in" style={d(0.6)}>
        <span className="lv-ok">✓</span>
        <span className="lv-note">true for the new closed-loop design</span>
      </div>
      <div className="lv-chain lv-in" style={d(0.9)}>
        <span className="lv-no">✗</span>
        <span className="lv-note">not true for every data centre</span>
      </div>
      <span className="lv-stamp2 lv-stamp-in" style={d(1.4)}>
        somewhat true
      </span>
    </Stage>
  );
}

export function ClaimScope({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-split">
        <div className="lv-box good lv-in" style={d(0)}>
          <b>new design</b>
          <em>fans and chillers instead of water</em>
        </div>
        <div className="lv-box bad lv-in" style={d(0.4)}>
          <b>hundreds of older ones</b>
          <em>still high-water cooling</em>
        </div>
      </div>
      <p className="lv-note lv-in" style={d(0.9)}>
        no evaporation means more electricity
      </p>
      <p className="lv-note strong lv-in" style={d(1.3)}>
        always ask what a claim covers
      </p>
    </Stage>
  );
}

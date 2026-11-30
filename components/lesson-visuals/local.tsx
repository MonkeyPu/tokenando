import type { CSSProperties, ReactNode } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";

// Course 6, "AI on your own computer": the course is about where the work happens,
// so every scene shows a device, a wire or a memory budget.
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

// ---- Lesson 1: AI on your own computer ----------------------------------

export function CloudVsLocal({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-journey">
        <span className="lv-hop lv-in" style={d(0)}>
          <em>📱</em>you
        </span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-hop far lv-in" style={d(0.3)}>
          <em>🏢</em>data centre
        </span>
      </div>
      <p className="lv-note">cloud: every message leaves your device</p>
      <div className="lv-journey" style={{ marginTop: "0.2rem" }}>
        <span className="lv-hop lv-in" style={d(0.7)}>
          <em>💻</em>you
        </span>
        <span className="lv-cm-arrow">↺</span>
        <span className="lv-hop lv-in" style={d(1)}>
          <em>🧠</em>the model
        </span>
      </div>
      <p className="lv-note strong lv-in" style={d(1.3)}>
        local: the answer is made on your own machine
      </p>
    </Stage>
  );
}

export function SmallModels({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-split">
        <div className="lv-box bad lv-in" style={d(0)}>
          <b>biggest models</b>
          <em>far too large for a laptop</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.4)}>
          <b>small models</b>
          <em>fit on a phone or laptop</em>
        </div>
      </div>
      <div className="lv-zrow lv-in" style={d(0.9)}>
        {["sort text", "summarise notes", "fix grammar"].map((t, i) => (
          <span key={t} className="lv-cm-tag hot lv-pop" style={d(0.9 + i * 0.18)}>
            {t}
          </span>
        ))}
      </div>
      <p className="lv-note strong lv-in" style={d(1.5)}>
        fast, focused, good enough for small jobs
      </p>
    </Stage>
  );
}

// ---- Lesson 2: reading a model name -------------------------------------

const PARTS = [
  { part: "meta-llama", means: "creator" },
  { part: "Llama-3", means: "family" },
  { part: "70B", means: "size" },
  { part: "Instruct", means: "purpose" },
];

export function NameParts({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <p className="lv-ph" style={{ marginBottom: "0.2rem" }}>
        meta-llama<span className="lv-no">/</span>Llama-3<span className="lv-no">-</span>70B
        <span className="lv-no">-</span>Instruct
      </p>
      <div className="lv-split">
        {PARTS.map((p, i) => (
          <div key={p.part} className="lv-box lv-in" style={d(0.3 + i * 0.25)}>
            <b>{p.part}</b>
            <em>{p.means}</em>
          </div>
        ))}
      </div>
      <p className="lv-note lv-in" style={d(1.5)}>
        before the slash = who made it
      </p>
    </Stage>
  );
}

export function InstructVsBase({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-split">
        <div className="lv-box good lv-in" style={d(0)}>
          <b>Instruct / Chat</b>
          <em>trained to follow your directions</em>
        </div>
        <div className="lv-box bad lv-in" style={d(0.4)}>
          <b>Base</b>
          <em>a raw text-completer for developers</em>
        </div>
      </div>
      <div className="lv-chain lv-in" style={d(1)}>
        <span className="lv-cm-tag">“explain tides”</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">explanation</span>
      </div>
      <p className="lv-note strong lv-in" style={d(1.3)}>
        want to chat? look for Instruct or Chat
      </p>
    </Stage>
  );
}

// ---- Lesson 3: model sizes and experts ----------------------------------

const SIZES = [
  { label: "8B – 14B", note: "laptop or phone", pct: 20, tone: "" },
  { label: "30B – 70B", note: "powerful server", pct: 60, tone: "warn" },
  { label: "70B +", note: "serious hardware", pct: 100, tone: "bad" },
];

export function ParamSize({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <p className="lv-mini">B = billions of parameters</p>
      {SIZES.map((s, i) => (
        <div key={s.label} className="lv-cm-stack" style={{ gap: "0.15rem" }}>
          <div className={`lv-bar ${s.tone}`}>
            <i style={{ width: `${s.pct}%`, animationDelay: `${0.15 + i * 0.3}s` }} />
          </div>
          <span className="lv-note">
            <b>{s.label}</b> — {s.note}
          </span>
        </div>
      ))}
    </Stage>
  );
}

export function MixtureOfExperts({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <p className="lv-mini">35B-A3B</p>
      <div className="lv-grid-dots">
        {Array.from({ length: 36 }).map((_, i) => (
          <i key={i} className={i < 3 ? "lit" : ""} style={d(0.2 + (i % 12) * 0.02)} />
        ))}
      </div>
      <div className="lv-chain lv-in" style={d(1.2)}>
        <span className="lv-cm-tag">35B in total</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">about 3B working at a time</span>
      </div>
      <p className="lv-note lv-in" style={d(1.6)}>
        big-model quality, small-model speed — but all of it must fit in memory
      </p>
    </Stage>
  );
}

// ---- Lesson 4: install one and chat offline -----------------------------

export function InstallTools({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-split">
        {["Ollama", "LM Studio"].map((t, i) => (
          <div key={t} className="lv-box good lv-in" style={d(i * 0.3)}>
            <b>{t}</b>
            <em>download, no code</em>
          </div>
        ))}
      </div>
      <div className="lv-chain lv-in" style={d(0.8)}>
        <span className="lv-cm-tag">small Instruct model</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">chat</span>
      </div>
      <p className="lv-note lv-in" style={d(1.2)}>
        ask a parent or teacher before installing anything
      </p>
    </Stage>
  );
}

export function Quantize({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="think">
      <div className="lv-split">
        <div className="lv-box lv-in" style={d(0)}>
          <b>full size</b>
          <em>needs a lot of memory</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.5)}>
          <b>quantized</b>
          <em>smaller, slightly less sharp</em>
        </div>
      </div>
      <div className="lv-bar" style={{ marginTop: "0.2rem" }}>
        <i style={{ width: "100%" }} />
      </div>
      <div className="lv-bar good">
        <i style={{ width: "45%", animationDelay: "0.6s" }} />
      </div>
      <p className="lv-note strong lv-in" style={d(1.2)}>
        7B – 8B often runs on 16 GB of RAM
      </p>
    </Stage>
  );
}

export function OfflineProof({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="cheer">
      <div className="lv-split">
        <div className="lv-box bad lv-in" style={d(0)}>
          <b>📶 Wi-Fi</b>
          <em>off</em>
        </div>
        <div className="lv-box good lv-in" style={d(0.5)}>
          <b>🧠 it still answers</b>
          <em>that&rsquo;s the proof</em>
        </div>
      </div>
      <p className="lv-note lv-in" style={d(1)}>
        don&rsquo;t ask it whether it&rsquo;s local — unplug the internet
      </p>
      <p className="lv-note strong lv-in" style={d(1.4)}>
        running entirely on your own computer
      </p>
    </Stage>
  );
}

// ---- Lesson 5: local vs cloud -------------------------------------------

export function LocalTradeoffs({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="hint">
      <div className="lv-zrow">
        {["private", "free after download", "works offline"].map((t, i) => (
          <span key={t} className="lv-cm-tag hot lv-pop" style={d(i * 0.2)}>
            ✓ {t}
          </span>
        ))}
      </div>
      <div className="lv-zrow" style={{ marginTop: "0.2rem" }}>
        {["less capable", "battery", "storage"].map((t, i) => (
          <span key={t} className="lv-cm-tag lv-pop" style={d(0.8 + i * 0.2)}>
            − {t}
          </span>
        ))}
      </div>
      <p className="lv-note strong lv-in" style={d(1.5)}>
        the trade-off is capability for privacy
      </p>
    </Stage>
  );
}

export function CloudWhen({ look }: { look: Look }) {
  return (
    <Stage look={look} mood="point">
      <div className="lv-chain lv-in" style={d(0)}>
        <span className="lv-cm-tag">hard task</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">biggest cloud model</span>
      </div>
      <div className="lv-chain lv-in" style={d(0.5)}>
        <span className="lv-cm-tag">private or simple job</span>
        <span className="lv-cm-arrow">→</span>
        <span className="lv-cm-tag hot">local model</span>
      </div>
      <p className="lv-note lv-in" style={d(1)}>
        the strongest models only run in data centres
      </p>
      <p className="lv-note strong lv-in" style={d(1.4)}>
        most people end up using both
      </p>
    </Stage>
  );
}

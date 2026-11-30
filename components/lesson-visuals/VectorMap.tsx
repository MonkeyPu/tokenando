import type { CSSProperties } from "react";
import type { Look } from "@/lib/assistant";
import Mascot from "@/components/Mascot";

// Words as coordinates: two clusters drift in, and the closeness *is* the similarity.
// No vectors are printed here — the point is the neighbourhood, not the numbers.
//
// Each cluster lives in its own region instead of being absolutely positioned on
// one canvas: previously the labels and the dots could sit on top of each other,
// which made both unreadable. Now a word can never overlap another.

const ROYALTY = ["king", "queen", "monarch", "crown", "castle"];
const FRUIT = ["apple", "fruit", "pear", "banana"];

export default function VectorMap({ look }: { look: Look }) {
  const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });
  const word = (w: string, i: number, tone: string) => (
    <span key={w} className={`lv-word lv-fade${tone}`} style={d(0.3 + i * 0.12)}>
      {w}
    </span>
  );

  return (
    <div className="lv lv-vmw">
      <div className="lv-vm2">
        <div className="lv-zone">
          <h4>royalty</h4>
          <div className="lv-zrow">{ROYALTY.map((w, i) => word(w, i, ""))}</div>
        </div>
        <div className="lv-zone b">
          <h4>fruit</h4>
          <div className="lv-zrow">{FRUIT.map((w, i) => word(w, i, " b"))}</div>
        </div>
      </div>

      <div className="lv-vmw-foot">
        <Mascot look={look} mood="point" prop="none" size={58} />
        <p className="lv-note lv-in" style={d(1.9)}>
          Each token becomes a long list of numbers — its coordinates on this map.
        </p>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress, type Status } from "@/lib/progress";
import Mascot from "./Mascot";
import { useAssistant } from "./AssistantProvider";

// The path is a winding road seen in perspective rather than a flat list. Each
// node sits at its own depth, the lesson you're up to is pulled towards you, and
// the road itself recedes behind the nodes, so the eye reads "here, next" without
// needing an arrow or a second column.
export default function PathNodes({ slug, lessons }: { slug: string; lessons: string[] }) {
  const { look } = useAssistant();
  const [progress, setProgress] = useState<Record<number, Status>>({});

  useEffect(() => {
    loadProgress(slug).then(setProgress);
  }, [slug]);

  // The next lesson that isn't finished yet is the one that comes forward.
  const upNext = lessons.findIndex((_, i) => progress[i] !== "done");
  const focus = upNext < 0 ? lessons.length - 1 : upNext;

  return (
    <div className="path-stage">
      <ol className="path" style={{ listStyle: "none", padding: 0 }}>
        {lessons.map((lesson, i) => {
          const status = progress[i];
          const active = i === focus;
          // Depth falls away from the current lesson, so finished lessons sit
          // back in the picture and the next one is unmistakable.
          const depth = active ? 70 : Math.max(0, 30 - Math.abs(i - focus) * 12);
          const sway = Math.round(Math.sin(i * 1.15) * 52);
          return (
            <li
              key={lesson}
              className={`node${active ? " active" : ""}`}
              style={{
                transform: `translate3d(${sway}px, 0, ${depth}px) rotateY(${Math.round(-sway / 8)}deg)`,
                animationDelay: `${i * 70}ms`,
              }}
            >
              <Link href={`/courses/${slug}/${i + 1}`} className="node-link">
                <div className={`dot ${status ?? "todo"}${active ? " next" : ""}`} aria-hidden>{status === "done" ? (
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  ) : i + 1}</div>
                <div className="node-label">
                  {lesson}
                  <span>{status === "done" ? "Done" : status === "skipped" ? "Skipped" : active ? "Up next" : "Start"}</span>
                </div>
              </Link>
              {active && (
                <span className="node-guide" aria-hidden>
                  <Mascot look={look} mood="point" size={54} lively={false} />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

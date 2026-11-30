"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress, type Status } from "@/lib/progress";
import Mascot from "./Mascot";
import { useAssistant } from "./AssistantProvider";

// The path is a road seen in perspective rather than a flat list: each node sits
// at its own depth, and the lesson you're up to is pulled towards you. That gives
// the eye a clear "here, next" without a second column or an arrow.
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
          const depth = active ? 48 : Math.max(0, 26 - Math.abs(i - focus) * 11);
          return (
            <li
              key={lesson}
              className={`node${active ? " active" : ""}`}
              style={{
                transform: `translate3d(${Math.round(Math.sin(i * 1.3) * 34)}px, 0, ${depth}px)`,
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

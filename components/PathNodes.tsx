"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress, type Status } from "@/lib/progress";
import Mascot from "./Mascot";
import { useAssistant } from "./AssistantProvider";

// A flat column, but the nodes step left and right rather than running down a
// single line, and each one is a small *platform* rather than a coin: a disc
// tilted so you look down onto its top surface, with a solid side wall under
// it. The wall is what makes it read as three-dimensional — even when the
// lesson has never been opened, which a flat circle can never do.
//
// The number lives beside the platform, not on it, so the top surface stays
// clear for the guide mascot to stand on. The mascot is deliberately outside
// the tilt (it is standing on the disc, not painted onto it), and its shadow
// stays put while the body bobs — that counter-motion is what sells "standing".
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
          return (
            <li
              key={lesson}
              className={`node${active ? " active" : ""}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <Link href={`/courses/${slug}/${i + 1}`} className="node-link">
                <span className="node-disc">
                  <span className={`dot ${status ?? "todo"}${active ? " next" : ""}`} aria-hidden />
                  {active && (
                    <span className="node-guide" aria-hidden>
                      <span className="node-guide-shadow" />
                      <span className="node-guide-body">
                        <Mascot look={look} mood="point" size={70} lively={false} />
                      </span>
                    </span>
                  )}
                </span>
                <span className="node-meta">
                  <span className={`node-num ${status ?? "todo"}`} aria-hidden>
                    {status === "done" ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </span>
                  <span className="node-label">
                    {lesson}
                    <span>{status === "done" ? "Done" : status === "skipped" ? "Skipped" : active ? "Up next" : "Start"}</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

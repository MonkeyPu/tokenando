"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress, type Status } from "@/lib/progress";
import Mascot from "./Mascot";
import { useAssistant } from "./AssistantProvider";

// A plain column again — no receding road, no spine down the middle. The depth
// cue lives on the node itself: each lesson disc is a small platform tilted so
// you look slightly down onto it, and the guide mascot stands upright *on* that
// platform. One tilted surface per node is enough to make the picture feel
// three-dimensional without turning the page into a corridor. The mascot never
// inherits the tilt, because it is standing on the disc, not painted onto it.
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
                  <span className={`dot ${status ?? "todo"}${active ? " next" : ""}`} aria-hidden>
                    {status === "done" ? (
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    ) : i + 1}
                  </span>
                  {active && (
                    <span className="node-guide" aria-hidden>
                      <span className="node-guide-shadow" />
                      <span className="node-guide-body">
                        <Mascot look={look} mood="point" size={46} lively={false} />
                      </span>
                    </span>
                  )}
                </span>
                <span className="node-label">
                  {lesson}
                  <span>{status === "done" ? "Done" : status === "skipped" ? "Skipped" : active ? "Up next" : "Start"}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

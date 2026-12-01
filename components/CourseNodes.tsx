"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress } from "@/lib/progress";

export type CourseNode = {
  slug: string;
  title: string;
  blurb: string;
  count: number;
  comingSoon?: boolean;
};

/**
 * The course list as a path, not a grid.
 *
 * Same shape as the lesson path — a flat column whose rows step left and right,
 * each row anchored by a small 3D platform — so picking a course feels like
 * following the same road as playing one. Two deliberate differences:
 *
 *  1. No guide mascot stands on "the next" course. Courses aren't a ladder you
 *     are pushed up; a learner should be able to start with whichever one they
 *     are curious about, so nothing is marked "up next" and nothing is locked.
 *     The path is here to guide, not to gate.
 *  2. Every node is a real button (a link card) that reacts to the cursor — the
 *     platform lifts, the card tilts toward the pointer and lights up under it.
 */
export default function CourseNodes({ items }: { items: CourseNode[] }) {
  const [done, setDone] = useState<Record<string, number>>({});

  // Per-course "x of y done". Only a label — it never affects what is clickable.
  useEffect(() => {
    let alive = true;
    Promise.all(
      items.map(async (c) => {
        try {
          const rows = await loadProgress(c.slug);
          const n = Object.values(rows).filter((s) => s === "done").length;
          return [c.slug, n] as const;
        } catch {
          return [c.slug, 0] as const;
        }
      })
    ).then((pairs) => {
      if (alive) setDone(Object.fromEntries(pairs));
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ol className="path course-path" style={{ listStyle: "none", padding: 0 }}>
      {items.map((c, i) => {
        const finished = done[c.slug] ?? 0;
        const complete = c.count > 0 && finished >= c.count;

        return (
          <li key={c.slug} className={`node course-node${c.comingSoon ? " soon" : ""}`}>
            <div className="node-link">
              <span className="node-disc">
                <span
                  className={`dot${c.comingSoon ? " todo" : ""}${complete ? " filled" : ""}`}
                  aria-hidden
                />
                {complete && (
                  <span className="node-tick" aria-hidden>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                )}
              </span>

              {c.comingSoon ? (
                <div className="course-card soon" data-glow="">
                  <span className="course-title">{c.title}</span>
                  <span className="course-blurb">{c.blurb}</span>
                  <span className="course-meta">Coming soon</span>
                </div>
              ) : (
                <Link href={`/courses/${c.slug}`} className="course-card" data-glow="">
                  <span className="course-title">{c.title}</span>
                  <span className="course-blurb">{c.blurb}</span>
                  <span className="course-meta">
                    <span>
                      {c.count} lessons
                      {finished > 0 && ` · ${finished} done`}
                    </span>
                    <span className="course-go" aria-hidden>→</span>
                  </span>
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatDmy, maskDmy, parseDmy } from "@/lib/birthday";

/**
 * Date of birth, typed or clicked.
 *
 * A native <input type="date"> would be less code, but it displays in the
 * browser's own locale — so on a US-format machine it shows MM/DD/YYYY, which is
 * exactly the confusion this field exists to avoid. Here the text is always
 * DD/MM/YYYY, and the calendar opens from the field, in the field's own
 * little popover.
 *
 * Both routes work: type 12/03/2014 (slashes inserted for you) or click the
 * calendar, step back through months and years, and pick a day.
 */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Mondays, as Europe expects.
const mondayIndex = (d: Date) => (d.getDay() + 6) % 7;

export default function BirthdayField({
  value,
  onChange,
  invalid,
  describedBy,
}: {
  value: string;
  onChange: (next: string) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  const [open, setOpen] = useState(false);
  const parsed = parseDmy(value);
  const today = useMemo(() => new Date(), []);

  // The month the popover is showing. Opens near a plausible birth year rather
  // than on this month, which nobody signing up was born in.
  const [view, setView] = useState(() => {
    const base = parsed ?? new Date(today.getFullYear() - 12, today.getMonth(), 1);
    return { y: base.getFullYear(), m: base.getMonth() };
  });

  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        input.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function toggle() {
    if (!open && parsed) setView({ y: parsed.getFullYear(), m: parsed.getMonth() });
    setOpen(!open);
  }

  function step(months: number) {
    setView((v) => {
      const d = new Date(v.y, v.m + months, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
  }

  function pick(day: Date) {
    onChange(formatDmy(day));
    setOpen(false);
    input.current?.focus();
  }

  const cells = useMemo(() => {
    const first = new Date(view.y, view.m, 1);
    const start = new Date(view.y, view.m, 1 - mondayIndex(first));
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      return { d, other: d.getMonth() !== view.m, future: d.getTime() > today.getTime() };
    });
  }, [view, today]);

  const sel = parsed ? `${parsed.getFullYear()}-${parsed.getMonth()}-${parsed.getDate()}` : null;

  return (
    <div className="dob" ref={wrap}>
      <input
        ref={input}
        type="text"
        inputMode="numeric"
        autoComplete="bday"
        placeholder="DD/MM/YYYY"
        maxLength={10}
        value={value}
        onChange={(e) => onChange(maskDmy(e.target.value))}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      />
      <button
        type="button"
        className="dob-btn"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Close calendar" : "Open calendar"}
        title="Pick from a calendar"
      >
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false">
          <rect x="1.5" y="3" width="13" height="11.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M1.5 6.5h13M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="8" cy="10.5" r="1.4" fill="currentColor" />
        </svg>
      </button>

      {open && (
        <div className="dob-pop" role="dialog" aria-label="Choose your date of birth">
          <div className="dob-head">
            <button type="button" className="dob-nav" onClick={() => step(-12)} aria-label="Previous year">‹‹</button>
            <button type="button" className="dob-nav" onClick={() => step(-1)} aria-label="Previous month">‹</button>
            <span className="dob-title" aria-live="polite">{MONTHS[view.m]} {view.y}</span>
            <button type="button" className="dob-nav" onClick={() => step(1)} aria-label="Next month" disabled={view.y >= today.getFullYear() && view.m >= today.getMonth()}>›</button>
            <button type="button" className="dob-nav" onClick={() => step(12)} aria-label="Next year" disabled={view.y >= today.getFullYear()}>››</button>
          </div>

          <div className="dob-week" aria-hidden="true">
            {WEEK.map((w) => <span key={w}>{w.slice(0, 1)}</span>)}
          </div>

          <div className="dob-grid" role="grid">
            {cells.map(({ d, other, future }) => {
              const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
              const isSel = key === sel;
              const isToday = key === `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
              return (
                <button
                  key={key}
                  type="button"
                  role="gridcell"
                  className={`dob-day${other ? " pad" : ""}${isSel ? " sel" : ""}${isToday ? " today" : ""}`}
                  disabled={future}
                  aria-selected={isSel}
                  aria-label={`${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`}
                  onClick={() => pick(d)}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

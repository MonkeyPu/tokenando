"use client";

import { useState } from "react";
import Link from "next/link";
import type { Question } from "@/lib/types";

/**
 * One real question, lifted straight out of a lesson, playable on the front
 * page. Same shape as the in-app question card, so what you try here is what
 * you get after signing up.
 */
export default function TryQuestion({ question }: { question: Question }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const correct = picked === question.answer;

  return (
    <div className="try-panel">
      <div className="try-head">
        <span className="try-badge">Real lesson question</span>
        <span className="try-count">Tokens · 1.1</span>
      </div>

      <p className="try-q">{question.prompt}</p>

      <div className="try-answers">
        {question.options.map((option, i) => {
          const state = !answered
            ? ""
            : i === question.answer
              ? " right"
              : i === picked
                ? " wrong"
                : " dim";
          return (
            <button
              key={option}
              type="button"
              className={`try-answer${state}`}
              onClick={() => setPicked(i)}
              disabled={answered}
            >
              <span className="try-key">{String.fromCharCode(65 + i)}</span>
              {option}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="try-result" role="status">
          <p className={`try-verdict${correct ? " ok" : " no"}`}>{correct ? "Correct." : "Not quite."}</p>
          <p className="try-note">{question.explanation}</p>
          <Link href="/login" className="btn">Start the course</Link>
        </div>
      )}
      {!answered && <p className="try-hint">Tap an answer — it is checked the same way in the app.</p>}
    </div>
  );
}

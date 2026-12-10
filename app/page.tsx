import Link from "next/link";
import { courses } from "@/lib/courses";
import { lessons as tokenLessons } from "@/lib/content/tokens";
import Reveal from "@/components/Reveal";
import NextTokenGame from "@/components/NextTokenGame";
import TryQuestion from "@/components/TryQuestion";

/**
 * The front page: sell the product, show the shop window, then let people in.
 *
 * Numbered like a real syllabus — 01…09 for courses, 1.1…1.5 for lessons — so a
 * visitor can see the whole path at a glance and jump into the part they care
 * about. Every card is a door: a playable demo, a real question, an expandable
 * lesson list, a course start button.
 */
const pad = (n: number) => String(n).padStart(2, "0");
const lessonCount = courses.reduce((n, c) => n + c.lessons.length, 0);
const firstQuestion = tokenLessons[0].questions[0];

/* ---------- little lesson previews for the deck ---------- */

function VisualNextToken() {
  return (
    <div className="lpv">
      <p className="lpv-sent">The cat sat on the</p>
      <div className="lpv-bars">
        {[
          ["mat", 62],
          ["floor", 21],
          ["roof", 9],
        ].map(([w, p]) => (
          <div className="lpv-bar" key={w as string}>
            <span className="lpv-word">{w}</span>
            <span className="lpv-track">
              <i style={{ width: `${p}%` }} />
            </span>
            <span className="lpv-pct">{p}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualSplit() {
  return (
    <div className="lpv">
      <div className="lpv-split">
        <span className="lpv-tok hot">play</span>
        <span className="lpv-tok hot">ing</span>
      </div>
      <p className="lpv-note">2 tokens · the model never sees the word</p>
    </div>
  );
}

function VisualWindow() {
  return (
    <div className="lpv">
      <div className="lpv-rail">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <i key={i} className={i > 6 ? "out" : i === 6 ? "edge" : ""} />
        ))}
      </div>
      <p className="lpv-note">Older words fall out of the window</p>
    </div>
  );
}

function VisualHallucination() {
  return (
    <div className="lpv">
      <p className="lpv-sent">
        &ldquo;Studies show <s>92% of cats can read</s>.&rdquo;
      </p>
      <p className="lpv-flag">No such study. Checked in 4 seconds.</p>
    </div>
  );
}

function VisualVector() {
  return (
    <div className="lpv lpv-map">
      {[
        [22, 62],
        [34, 40],
        [46, 52],
        [68, 30],
        [78, 56],
      ].map(([x, y], i) => (
        <i key={i} className="lpv-dot" style={{ left: `${x}%`, top: `${y}%` }} />
      ))}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path d="M22 62 L34 40 L46 52" />
        <path d="M68 30 L78 56" />
      </svg>
    </div>
  );
}

const deck = [
  { n: "2.1", title: "Predict the next token", Visual: VisualNextToken },
  { n: "2.0", title: "Split a word in two", Visual: VisualSplit },
  { n: "2.3", title: "Fill the context window", Visual: VisualWindow },
  { n: "3.2", title: "Catch a hallucination", Visual: VisualHallucination },
  { n: "2.2", title: "Map meaning", Visual: VisualVector },
];

const steps = [
  {
    n: "01",
    title: "Try it, don't read about it",
    body: "Every lesson is something you do: guess the model's next word, drag a sentence into its memory, catch it inventing a source. Then you see what it really did.",
    href: "#try",
    cta: "Play the demo",
  },
  {
    n: "02",
    title: "See the machinery",
    body: "Tokens, vectors, attention, temperature — each idea gets a small diagram you can poke at. No screenshots, no hand-waving, no coding.",
    href: "#courses",
    cta: "Browse the lessons",
  },
  {
    n: "03",
    title: "Leave with a habit",
    body: "You finish able to ask better questions, check an answer before you trust it, and notice the moment a model starts making things up.",
    href: "#parents",
    cta: "Why it's safe",
  },
];

export default function Landing() {
  return (
    <main className="lp">
      <Reveal />

      <nav className="lp-nav" aria-label="Site">
        <Link href="#try">Try it</Link>
        <Link href="#courses">Courses</Link>
        <Link href="#parents">For parents</Link>
        <Link href="/login" className="lp-nav-cta">Sign in</Link>
      </nav>

      <section className="lp-hero">
        <p className="lp-eyebrow" data-reveal>
          <span className="lp-dot" aria-hidden /> AI literacy · ages 10 and up
        </p>
        <h1 data-reveal style={{ ["--d" as string]: "60ms" }}>
          Learn how AI <span className="lp-accent">actually</span> works.
        </h1>
        <p className="lp-lede" data-reveal style={{ ["--d" as string]: "120ms" }}>
          Ten-minute lessons where you play with a real language model: predict its next
          word, fill its memory, catch it making things up. No coding — and nothing to
          take on faith.
        </p>
        <div className="lp-actions" data-reveal style={{ ["--d" as string]: "180ms" }}>
          <Link href="/login" className="btn">I&rsquo;m a learner</Link>
          <Link href="#try" className="btn ghost">Try a lesson first</Link>
          <Link href="#parents" className="btn ghost">I&rsquo;m a parent</Link>
        </div>

        {/* The syllabus as a clickable rail: the whole course list, numbered,
            before a single scroll. */}
        <nav className="lp-rail" aria-label="Jump to a course" data-reveal style={{ ["--d" as string]: "240ms" }}>
          {courses.map((c, i) => (
            <a key={c.slug} href={`#course-${c.slug}`} className="lp-rail-item">
              <span className="lp-rail-n">{pad(i + 1)}</span>
              {c.title}
              <span className="lp-rail-count">{c.lessons.length || "new"}</span>
            </a>
          ))}
        </nav>
      </section>

      {/* Two things you can touch, before any sign-up. */}
      <section id="try" className="lp-try" aria-label="Try it">
        <header className="lp-head lp-head-center" data-reveal>
          <p className="lp-eyebrow">Try it now</p>
          <h2>Two minutes, no account.</h2>
          <p className="lp-sub">
            The left one is the core idea of the whole course. The right one is a question
            lifted out of lesson 2.1.
          </p>
        </header>
        <div className="lp-try-grid">
          <div data-reveal><NextTokenGame /></div>
          <div data-reveal style={{ ["--d" as string]: "80ms" }}><TryQuestion question={firstQuestion} /></div>
        </div>
      </section>

      <div className="lp-deck" data-reveal style={{ ["--d" as string]: "120ms" }}>
        {deck.map((card, i) => (
          <article className="lp-card" key={card.title} style={{ ["--i" as string]: i }}>
            <span className="lp-card-tag">Lesson {card.n}</span>
            <div className="lp-visual">
              <card.Visual />
            </div>
            <h3>{card.title}</h3>
          </article>
        ))}
      </div>

      <section className="lp-proof" aria-label="What is inside">
        <div data-reveal><b>{courses.length}</b><span>courses</span></div>
        <div data-reveal style={{ ["--d" as string]: "70ms" }}><b>{lessonCount}</b><span>lessons</span></div>
        <div data-reveal style={{ ["--d" as string]: "140ms" }}><b>{lessonCount * 3}</b><span>questions</span></div>
        <div data-reveal style={{ ["--d" as string]: "210ms" }}><b>0</b><span>lines of code</span></div>
      </section>

      <section id="how" className="lp-section">
        <header className="lp-head" data-reveal>
          <p className="lp-eyebrow">How it works</p>
          <h2>Small steps, real understanding.</h2>
        </header>
        <div className="lp-steps">
          {steps.map((s, i) => (
            <article className="lp-step" key={s.n} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <span className="lp-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <a className="lp-step-link" href={s.href}>{s.cta} →</a>
            </article>
          ))}
        </div>
      </section>

      <section id="courses" className="lp-section">
        <header className="lp-head" data-reveal>
          <p className="lp-eyebrow">The curriculum · {pad(courses.length)} courses</p>
          <h2>One idea at a time, in the right order.</h2>
          <p className="lp-sub">
            Course 01 is the ground floor; 09 is the last. Open any card to read its lesson
            list — every lesson is a card you can read and a question you can answer.
          </p>
        </header>

        <div className="lp-courses">
          {courses.map((c, i) => (
            <article
              id={`course-${c.slug}`}
              className="lp-course"
              key={c.slug}
              data-reveal
              style={{ ["--d" as string]: `${Math.min(i, 8) * 45}ms` }}
            >
              <div className="lp-course-top">
                <span className="lp-course-n">{pad(i + 1)}</span>
                <span className="lp-course-tag">
                  {c.lessons.length ? `${c.lessons.length} lessons` : "coming soon"}
                </span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.blurb}</p>

              {c.lessons.length > 0 ? (
                <details className="lp-lessons">
                  <summary>
                    <span>Lesson list</span>
                    <span className="lp-lessons-count">{String(c.lessons.length).padStart(2, "0")}</span>
                  </summary>
                  <ol className="lp-lesson-list">
                    {c.lessons.map((l, j) => (
                      <li key={l.title}>
                        <span className="lp-lesson-n">{i + 1}.{j + 1}</span>
                        {l.title}
                        <span className="lp-lesson-parts">{l.cards.length} cards · {l.questions.length} Q</span>
                      </li>
                    ))}
                  </ol>
                </details>
              ) : (
                <p className="lp-soon">Being written now.</p>
              )}

              <Link href="/login" className="lp-course-go">
                {c.lessons.length ? `Start course ${pad(i + 1)}` : "Preview"} <span aria-hidden>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="parents" className="lp-parents" data-reveal>
        <div className="lp-parents-copy">
          <p className="lp-eyebrow">For the adult in the room</p>
          <h2>Serious about the subject, careful with the child.</h2>
          <p className="lp-sub">
            Tokenando Junior is built to sit next to a first AI unit at school: vocabulary
            first, tools second, sources on every page. A ten-year-old can follow it, and so
            can the adult helping them.
          </p>
          <Link href="/login" className="btn">Look inside course 01</Link>
        </div>
        <ul className="lp-parents-list">
          <li>
            <b>Every claim has a source.</b> Lessons end with the papers and articles they
            came from, in full.
          </li>
          <li>
            <b>No ads, no feed, no open chat.</b> The in-app assistant answers from a fixed
            set of lesson questions unless a school adds its own key.
          </li>
          <li>
            <b>No photos, no location, no ads.</b> A username, a password and — only
            if you want one — an email for recovery. Nothing else, and never sold.
          </li>
          <li>
            <b>Progress you can see.</b> Each account keeps a lesson trail and a streak, so
            you can look at it together.
          </li>
        </ul>
      </section>

      <section className="lp-final" data-reveal>
        <h2>Start with ten minutes.</h2>
        <p className="lp-sub">No card, no download. Course 01, lesson 1.1 takes about as long as a bus ride.</p>
        <div className="lp-actions">
          <Link href="/login" className="btn">Create an account</Link>
          <Link href="#courses" className="btn ghost">See all {pad(courses.length)} courses</Link>
        </div>
      </section>

      {/* The other half of the brand: live token prices, on the main site. */}
      <section className="lp-price" data-reveal aria-label="Token prices">
        <div>
          <h2>Track Token Prices with Tokenando</h2>
          <p>Live prices for the tokens these lessons are named after — no account, nothing to install.</p>
        </div>
        <a className="btn" href="https://tokenando.ai" target="_blank" rel="noopener noreferrer">
          Open tokenando.ai
        </a>
      </section>

      <footer className="lp-foot">
        <span><b>tokenando</b> junior</span>
        <span className="lp-foot-note">© 2026 Tokenando Junior</span>
      </footer>
    </main>
  );
}

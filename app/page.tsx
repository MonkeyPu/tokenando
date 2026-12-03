import Link from "next/link";
import { courses } from "@/lib/courses";
import Reveal from "@/components/Reveal";

/**
 * The front page: sell the product, then let people sign in.
 *
 * Deliberately closer to Brilliant than to a kids' game site — a clear promise,
 * proof, and two doors ("learner" / "parent or teacher") — while keeping the
 * app's own black-and-green look, Sora headings and the token motif. Children
 * should find it interesting; an adult should be able to learn from it without
 * feeling talked down to.
 */
const lessonCount = courses.reduce((n, c) => n + c.lessons.length, 0);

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
  { tag: "Lesson 2", title: "Predict the next token", Visual: VisualNextToken },
  { tag: "Lesson 4", title: "Split a word in two", Visual: VisualSplit },
  { tag: "Lesson 6", title: "Fill the context window", Visual: VisualWindow },
  { tag: "Lesson 9", title: "Catch a hallucination", Visual: VisualHallucination },
  { tag: "Lesson 12", title: "Map meaning", Visual: VisualVector },
];

const steps = [
  {
    n: "01",
    title: "Try it, don't read about it",
    body: "Every lesson is something you do: guess the model's next word, drag a sentence into its memory, catch it inventing a source. Then you see what it really did.",
  },
  {
    n: "02",
    title: "See the machinery",
    body: "Tokens, vectors, attention, temperature — each idea gets a small diagram you can poke at. No screenshots, no hand-waving, no coding.",
  },
  {
    n: "03",
    title: "Leave with a habit",
    body: "You finish able to ask better questions, check an answer before you trust it, and notice the moment a model starts making things up.",
  },
];

export default function Landing() {
  return (
    <main className="lp">
      <Reveal />

      {/* Floating nav. The wordmark is the global one (top-left); this pill
          carries the section links so the hero can stay centred. */}
      <nav className="lp-nav" aria-label="Site">
        <Link href="#how">How it works</Link>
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
          <Link href="#parents" className="btn ghost">I&rsquo;m a parent or teacher</Link>
        </div>
        <ul className="lp-meta" data-reveal style={{ ["--d" as string]: "240ms" }}>
          <li>Free to start</li>
          <li>No ads, ever</li>
          <li>Laptop or phone</li>
        </ul>
      </section>

      <div className="lp-deck" data-reveal style={{ ["--d" as string]: "300ms" }}>
        {deck.map((card, i) => (
          <article className="lp-card" key={card.title} style={{ ["--i" as string]: i }}>
            <span className="lp-card-tag">{card.tag}</span>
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
        <div data-reveal style={{ ["--d" as string]: "140ms" }}><b>0</b><span>lines of code</span></div>
        <div data-reveal style={{ ["--d" as string]: "210ms" }}><b>~10</b><span>minutes a day</span></div>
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
            </article>
          ))}
        </div>
      </section>

      <section id="courses" className="lp-section">
        <header className="lp-head" data-reveal>
          <p className="lp-eyebrow">The curriculum</p>
          <h2>One idea at a time, in the right order.</h2>
          <p className="lp-sub">
            Start at the beginning — what a model is — and work up to choosing the right
            tool and using it honestly.
          </p>
        </header>
        <div className="lp-courses">
          {courses.map((c, i) => (
            <Link
              href="/login"
              className="lp-course"
              key={c.slug}
              data-reveal
              style={{ ["--d" as string]: `${Math.min(i, 8) * 45}ms` }}
            >
              <h3>{c.title}</h3>
              <p>{c.blurb}</p>
              <span className="lp-course-meta">
                {c.lessons.length} lesson{c.lessons.length === 1 ? "" : "s"}
                <span className="lp-course-go" aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="parents" className="lp-parents" data-reveal>
        <div className="lp-parents-copy">
          <p className="lp-eyebrow">For the adult in the room</p>
          <h2>Serious about the subject, careful with the child.</h2>
          <p className="lp-sub">
            Tokenando Junior is built to sit next to a first AI unit at school: vocabulary
            first, tools second, sources on every page. A ten-year-old can follow it, and
            so can the adult helping them.
          </p>
          <Link href="/login" className="btn">Look inside the first course</Link>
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
            <b>Accounts are pseudonymous.</b> A username and a password — no email address,
            no birthdate, no photos.
          </li>
          <li>
            <b>Progress you can see.</b> Each account keeps a lesson trail and a streak, so
            you can look at it together.
          </li>
        </ul>
      </section>

      <section className="lp-final" data-reveal>
        <h2>Start with ten minutes.</h2>
        <p className="lp-sub">No card, no download. The first lesson takes about as long as a bus ride.</p>
        <div className="lp-actions">
          <Link href="/login" className="btn">Create an account</Link>
          <Link href="/login" className="btn ghost">I already have one</Link>
        </div>
      </section>

      <footer className="lp-foot">
        <span><b>tokenando</b> junior</span>
        <span className="lp-foot-note">© 2026 Tokenando Junior</span>
      </footer>
    </main>
  );
}

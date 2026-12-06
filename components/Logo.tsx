/**
 * The Tokenando wordmark, traced from the supplied artwork (~/Desktop/tokenando.svg):
 * outlined letterforms with a bright-green double slash between TOKE and ANDO.
 *
 * Inline rather than an <img> so the strokes take the current text colour — light on
 * the dark theme, dark ink on the light one — instead of needing a filter. No font is
 * involved: every letter is a path, so it renders identically everywhere.
 *
 * The viewBox is cropped to the ink (the supplied file had empty space above and below),
 * so `height` on this element is the cap height of the letters. Size it with
 * `height` and let the width follow: the mark is about 11.4 units wide per unit tall.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="20 25 352 31"
      role="img"
      aria-label="Tokenando"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Letters: white in the artwork, so they follow the text colour here. */}
      <g stroke="currentColor" strokeWidth={1.8}>
        <path d="M23 28h20M33 28v25" />
        <ellipse cx="72" cy="40.5" rx="10.5" ry="12.5" />
        <path d="M101 28v25m0-13 14-12m-14 12 15 13" />
        <path d="M143 28v25m0-25h17m-17 12h14m-14 13h17" />
        <path d="M222 53l11-25 11 25m-17-11h12" />
        <path d="M261 53V28l19 25V28" />
        <path d="M300 28v25h8c8 0 13-5 13-12.5S316 28 308 28h-8" />
        <ellipse cx="359" cy="40.5" rx="10.5" ry="12.5" />
      </g>
      {/* The brand's green double slash. Fixed colour: it is the accent, not the ink. */}
      <g stroke="#24E58B" strokeWidth={2.4}>
        <path d="M188 53l12-25" />
        <path d="M199 53l12-25" />
      </g>
    </svg>
  );
}

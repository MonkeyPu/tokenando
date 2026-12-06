"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

/**
 * The app's wordmark, pinned to the top-left corner.
 *
 * The parent's name is the supplied artwork, inlined by <Logo> so it inherits the text
 * colour. "junior" stays in the app's display face — the contrast between the two still
 * carries the design.
 *
 * It links back to the front page (the marketing page at / that people see before they
 * sign in), so a signed-in learner can always get back out to it.
 *
 * Hidden on /login, where the hero already shows the wordmark — one logo per screen.
 */
export default function Wordmark() {
  const pathname = usePathname();
  if (pathname === "/login") return null;

  return (
    <Link href="/" className="brand" aria-label="Tokenando Junior — home">
      <Logo className="brand-logo" />
      <span className="brand-junior">junior</span>
    </Link>
  );
}

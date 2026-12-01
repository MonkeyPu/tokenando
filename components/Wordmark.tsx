"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The app's wordmark, pinned to the top-left corner.
 *
 * Two brands in one line, deliberately: "Tokenando" is the parent company, so
 * it keeps the parent's font (Inter, tight tracking, plain weight — the same
 * face tokenando.ai loads). "junior" is the kids' product, so it stays in the
 * app's display face (Fredoka). The contrast is the point: the grown-up name in
 * the grown-up font, the child brand in the playful one.
 *
 * Hidden on /login, where the hero already shows the wordmark — one logo per
 * screen, not two.
 */
export default function Wordmark() {
  const pathname = usePathname();
  if (pathname === "/login") return null;

  return (
    <Link href="/courses" className="brand" aria-label="Tokenando Junior — home">
      <span className="brand-main">Tokenando</span>
      <span className="brand-junior">junior</span>
    </Link>
  );
}

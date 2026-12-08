import type { Metadata } from "next";
import { Inter, Baloo_2 } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";
import PointerGlow from "@/components/PointerGlow";
import Wordmark from "@/components/Wordmark";

// Display: Baloo 2 — rounded, friendly, still geometric enough to hold a headline.
// It replaced Sora: correct and crisp, but it read as enterprise software rather
// than a course for younger teens. Body: Inter, the same face the parent site
// (tokenando.ai) uses, so paragraphs and the wordmark share a skeleton.
const display = Baloo_2({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const brand = Inter({ subsets: ["latin"], variable: "--font-brand" });

export const metadata: Metadata = {
  title: "Tokenando Junior",
  description: "Learn how AI works by playing with it.",
};

// Runs before paint so the saved theme doesn't flash. Dark is the default.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${brand.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <PointerGlow />
        <Wordmark />
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}

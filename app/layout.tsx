import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";
import PointerGlow from "@/components/PointerGlow";
import Wordmark from "@/components/Wordmark";

// Display: Sora — geometric, crisp, reads as a software product rather than a
// toy. Body: Inter, the same face the parent site (tokenando.ai) uses, so text
// and the wordmark share a skeleton.
const display = Sora({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display" });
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

import type { Metadata } from "next";
import { Fredoka, Inter, Nunito } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";
import PointerGlow from "@/components/PointerGlow";
import Wordmark from "@/components/Wordmark";

const display = Fredoka({ subsets: ["latin"], variable: "--font-display" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body" });
// The parent company's face (tokenando.ai loads Inter). Used for the
// "Tokenando" half of the wordmark only — "junior" stays in Fredoka.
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

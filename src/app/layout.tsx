import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import "./studio.css";
import "./reading.css";
import { site } from "@/data/site";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import { ScrollProgress } from "@/components/scroll-progress";

// Downloaded at build time and served from this site, so every visitor sees the same headline type.
const display = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-display", display: "swap" });

// Everything meant to be read: a typeface drawn for the Braille Institute so letters are hard to confuse.
const reading = Atkinson_Hyperlegible_Next({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-reading", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  twitter: { card: "summary_large_image" },
  title: { default: "Edwin Aby - Frames. Feelings. Stories.", template: "%s - Edwin Aby" },
  description: "Edwin Aby is a photographer, videographer and video editor studying Computer Science and Business Systems at RSET.",
  openGraph: { title: "Edwin Aby - Frames. Feelings. Stories.", description: "Photography, videography and visual storytelling by Edwin Aby.", type: "website" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`${display.variable} ${reading.variable}`} data-scroll-behavior="smooth"><body id="top"><a className="skip-link" href="#main">Skip to content</a><ScrollProgress /><Nav /><main id="main"><PageTransition>{children}</PageTransition></main><Footer /></body></html>; }

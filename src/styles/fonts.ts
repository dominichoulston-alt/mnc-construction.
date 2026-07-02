// ─────────────────────────────────────────────────────────────────────────────
//  MNC Construction — Font configuration
//  Manrope for headings/display, Inter for body copy. Self-hosted via
//  next/font/google — no runtime request to Google, no layout shift.
// ─────────────────────────────────────────────────────────────────────────────

import { Manrope, Inter } from "next/font/google";

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

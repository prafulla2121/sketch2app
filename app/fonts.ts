import { Barlow, Barlow_Condensed, Caveat } from "next/font/google";

// All three are SIL Open Font License (Google Fonts), self-hosted by next/font.
export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-ui",
});

export const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-display",
});

// Handwriting, for margin notes and annotations only.
export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-hand",
});

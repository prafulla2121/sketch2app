import type { Metadata } from "next";
import { barlow, barlowCondensed, caveat } from "./fonts";
import "./globals.css";

const title = "Sketch2App — sketch to working React app";
const description =
  "Upload a hand-drawn sketch or describe an idea, and get a working React app running live in your browser.";
const url = "https://sketch2app-prafulla.vercel.app";
const ogimage = "/api/og?prompt=Sketch%20it.%20Ship%20it.";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  openGraph: {
    images: [ogimage],
    title,
    description,
    url,
    siteName: "Sketch2App",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [ogimage],
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${barlow.variable} ${barlowCondensed.variable} ${caveat.variable} h-full antialiased`}
    >
      {children}
    </html>
  );
}

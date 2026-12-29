import Header from "@/components/header";
import { ThemeProvider } from "next-themes";
import Link from "next/link";

export default function Page() {
  return (
    <body className="bp-grid flex min-h-full flex-col text-ink antialiased">
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <div className="flex grow flex-col">
          <Header />
          <main className="flex grow items-center justify-center px-4 pb-16">
            <div className="bp-crop w-full max-w-md">
              <div className="border-2 border-line/70 bg-sheet p-6">
                <p className="font-hand text-2xl text-ink-soft">
                  no drawing on file here
                </p>
                <h1 className="font-display text-6xl font-bold leading-none">
                  404
                </h1>
                <p className="mt-3 text-ink-soft">
                  This page does not exist, or the app was removed.
                </p>
                <Link href="/" className="bp-btn mt-5">
                  Start a new sketch
                </Link>
              </div>
            </div>
          </main>
        </div>
      </ThemeProvider>
    </body>
  );
}

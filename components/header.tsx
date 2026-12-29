import GithubIcon from "@/components/icons/github-icon";
import ThemeToggle from "@/components/theme-toggle";
import Link from "next/link";

// Crop-marked sheet with a pencil squiggle (the sketch) beside a crisp box (the app).
export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path
        d="M2 7V2h5M17 2h5v5M22 17v5h-5M7 22H2v-5"
        stroke="currentColor"
      />
      <path
        d="M5.5 16c.6-2.6 1-6.4 2.4-6.6 1.5-.2.4 4.4 2 4.6 1 .1 1.1-1.4 1.6-2.4"
        className="stroke-pencil"
      />
      <rect x="13.5" y="7.5" width="5" height="9" rx="0.5" stroke="currentColor" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between gap-3 px-4 py-4 sm:px-6">
      <Link
        href="/"
        className="flex items-center gap-2 rounded-sm text-ink"
        aria-label="Sketch2App home"
      >
        <LogoMark />
        <span className="font-display text-2xl font-bold tracking-tight">
          Sketch2App
        </span>
      </Link>

      <div className="flex items-center gap-2">
        <a
          href="https://github.com/prafulla2121/sketch2app"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center gap-2 rounded-sm border border-line/50 px-2.5 text-sm font-medium text-ink transition-colors hover:border-line hover:bg-sheet"
        >
          <GithubIcon className="size-4" aria-hidden />
          <span className="max-sm:sr-only">Source</span>
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}

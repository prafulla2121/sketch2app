"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between drafting paper and blueprint theme"
      title="Switch theme"
      className="inline-flex size-9 items-center justify-center rounded-sm border border-line/50 text-ink transition-colors hover:border-line hover:bg-sheet"
    >
      {/* CSS picks the icon, so server and client render the same markup. */}
      <MoonIcon className="size-4 dark:hidden" aria-hidden />
      <SunIcon className="hidden size-4 dark:block" aria-hidden />
    </button>
  );
}

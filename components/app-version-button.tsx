import { toTitleCase } from "@/lib/utils";
import { ChevronRightIcon } from "lucide-react";

// One revision of the drawing: shown in the chat log, opens that version.
export function AppVersionButton({
  version,
  filename,
  fileCount,
  appTitle,
  generating,
  disabled,
  onClick,
  isActive,
}: {
  version: number;
  filename?: { name: string; extension: string };
  fileCount?: number;
  appTitle?: string;
  generating?: boolean;
  disabled: boolean;
  onClick?: () => void;
  isActive?: boolean;
}) {
  return (
    <div className="my-4">
      <button
        disabled={disabled}
        aria-pressed={isActive}
        className={`group inline-flex w-full items-center gap-3 rounded-sm border bg-sheet p-2 text-left text-ink transition-colors disabled:cursor-default ${
          generating ? "animate-pulse" : ""
        } ${
          isActive
            ? "border-line shadow-[inset_3px_0_0_rgb(var(--pencil))]"
            : "border-line/40 enabled:hover:border-line"
        }`}
        onClick={onClick}
      >
        <div className="flex h-9 min-w-10 shrink-0 items-center justify-center rounded-sm border border-line/60 px-1.5 font-display text-lg font-bold">
          v{version}
        </div>
        <div className="flex min-w-0 flex-col gap-1 leading-none">
          {generating ? (
            <div className="text-sm font-medium">Drafting...</div>
          ) : fileCount ? (
            <>
              <div className="truncate text-sm font-semibold">
                Version {version}
                {appTitle ? ` - ${appTitle}` : ""}
              </div>
              <div className="text-xs text-ink-soft">
                {fileCount} file{fileCount !== 1 ? "s" : ""} edited
              </div>
            </>
          ) : filename ? (
            <>
              <div className="truncate text-sm font-semibold">
                {toTitleCase(filename.name)} {version !== 1 && `v${version}`}
              </div>
              <div className="text-xs text-ink-soft">
                {filename.name}
                {version !== 1 && `-v${version}`}
                {"."}
                {filename.extension}
              </div>
            </>
          ) : null}
        </div>
        {!generating && (
          <span className="ml-auto shrink-0 text-xs text-ink-soft">
            {isActive ? (
              "Open"
            ) : (
              <ChevronRightIcon className="size-4" aria-hidden />
            )}
          </span>
        )}
      </button>
    </div>
  );
}

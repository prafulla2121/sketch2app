"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex grow items-center justify-center p-4">
      <div className="bp-crop w-full max-w-md">
        <div className="border-2 border-line/70 bg-sheet p-6 text-ink">
          <p className="font-hand text-2xl text-ink-soft">this sheet tore</p>
          <h2 className="mt-1 font-display text-3xl font-bold">
            This chat could not load
          </h2>
          <p className="mt-2 text-sm text-ink-soft">
            Something failed while loading it. Your versions are saved, so
            trying again is safe.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className="bp-btn" onClick={() => reset()}>
              Try again
            </button>
            <a href="/" className="bp-btn-ghost px-3 py-1.5">
              Start a new sketch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

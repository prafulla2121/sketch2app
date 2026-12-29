"use client";

import { diffFiles } from "@/lib/diff";
import { useMemo, useState } from "react";

export type Version = {
  id: string;
  number: number;
  createdAt: Date;
  files: { path: string; code: string }[];
};

// Every generation, edit, fix and restore is stored as an assistant message
// with its full file set, so a version is just one of those messages.
export default function VersionHistory({
  versions,
  activeId,
  onPreview,
  onRestore,
}: {
  versions: Version[];
  activeId?: string;
  onPreview: (id: string) => void;
  onRestore: (id: string) => void;
}) {
  const latest = versions.at(-1);
  const activeIndex = Math.max(
    0,
    versions.findIndex((v) => v.id === activeId),
  );
  const [fromId, setFromId] = useState(
    versions[Math.max(0, activeIndex - 1)]?.id,
  );
  const [toId, setToId] = useState(versions[activeIndex]?.id);
  const from = versions.find((v) => v.id === fromId) ?? versions[0];
  const to = versions.find((v) => v.id === toId) ?? latest;

  const fileDiffs = useMemo(
    () => (from && to ? diffFiles(from.files, to.files) : []),
    [from, to],
  );

  return (
    <div className="flex h-full w-full flex-col gap-6 overflow-y-auto p-4 text-sm">
      <section aria-labelledby="versions-heading">
        <h2 id="versions-heading" className="s2a-label mb-2">
          Versions ({versions.length})
        </h2>
        <ol className="flex flex-col gap-2">
          {[...versions].reverse().map((v, i, list) => {
            const prev = list[i + 1];
            const stats = prev ? countChanges(prev.files, v.files) : null;
            const isActive = v.id === activeId;
            return (
              <li
                key={v.id}
                className="s2a-version-row"
                data-active={isActive || undefined}
              >
                <span className="s2a-version-badge">v{v.number}</span>
                <span className="min-w-0 grow">
                  <span className="block truncate">
                    {v.files.length} file{v.files.length === 1 ? "" : "s"}
                    {stats && (
                      <>
                        {" · "}
                        <span className="s2a-add">+{stats.added}</span>{" "}
                        <span className="s2a-del">−{stats.removed}</span>
                      </>
                    )}
                  </span>
                  <span className="s2a-muted block text-xs">
                    {v.createdAt.toLocaleString()}
                  </span>
                </span>
                <button
                  type="button"
                  className="s2a-btn-sm"
                  onClick={() => onPreview(v.id)}
                  aria-label={`Preview version ${v.number}`}
                >
                  Preview
                </button>
                {v.id !== latest?.id && (
                  <button
                    type="button"
                    className="s2a-btn-sm"
                    onClick={() => onRestore(v.id)}
                    aria-label={`Restore version ${v.number}`}
                  >
                    Restore
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {versions.length > 1 && (
        <section aria-labelledby="diff-heading">
          <h2 id="diff-heading" className="s2a-label mb-2">
            Compare
          </h2>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <VersionSelect
              label="From"
              versions={versions}
              value={from?.id}
              onChange={setFromId}
            />
            <span aria-hidden>→</span>
            <VersionSelect
              label="To"
              versions={versions}
              value={to?.id}
              onChange={setToId}
            />
          </div>
          {fileDiffs.every((f) => f.status === "unchanged") ? (
            <p className="s2a-muted">No differences.</p>
          ) : (
            fileDiffs
              .filter((f) => f.status !== "unchanged")
              .map((f) => (
                <details key={f.path} open className="s2a-diff-file mb-3">
                  <summary className="cursor-pointer px-2 py-1 font-mono text-xs">
                    {f.path}{" "}
                    <span className="s2a-muted">({f.status})</span>{" "}
                    <span className="s2a-add">+{f.added}</span>{" "}
                    <span className="s2a-del">−{f.removed}</span>
                  </summary>
                  <pre className="overflow-x-auto text-xs leading-5">
                    {f.lines.map((line, n) => (
                      <div
                        key={n}
                        className={
                          line.type === "add"
                            ? "s2a-diff-add"
                            : line.type === "del"
                              ? "s2a-diff-del"
                              : "s2a-muted"
                        }
                      >
                        {line.type === "add"
                          ? "+ "
                          : line.type === "del"
                            ? "- "
                            : "  "}
                        {line.text}
                      </div>
                    ))}
                  </pre>
                </details>
              ))
          )}
        </section>
      )}
    </div>
  );
}

function VersionSelect({
  label,
  versions,
  value,
  onChange,
}: {
  label: string;
  versions: Version[];
  value?: string;
  onChange: (id: string) => void;
}) {
  return (
    <label className="flex items-center gap-1">
      <span className="s2a-muted text-xs">{label}</span>
      <select
        className="s2a-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {versions.map((v) => (
          <option key={v.id} value={v.id}>
            v{v.number}
          </option>
        ))}
      </select>
    </label>
  );
}

function countChanges(
  before: Version["files"],
  after: Version["files"],
): { added: number; removed: number } {
  return diffFiles(before, after).reduce(
    (sum, f) => ({ added: sum.added + f.added, removed: sum.removed + f.removed }),
    { added: 0, removed: 0 },
  );
}

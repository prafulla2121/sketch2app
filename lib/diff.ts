export type DiffLine = { type: "same" | "add" | "del"; text: string };

export type FileDiff = {
  path: string;
  status: "added" | "removed" | "changed" | "unchanged";
  lines: DiffLine[];
  added: number;
  removed: number;
};

// Line diff via longest common subsequence. Generated files are a few hundred
// lines, so the O(n*m) table is fine.
// shortcut: huge files fall back to "all removed, all added"; switch to Myers
// diff if versions ever get that big.
export function diffLines(before: string, after: string): DiffLine[] {
  const a = before === "" ? [] : before.split("\n");
  const b = after === "" ? [] : after.split("\n");
  if (a.length * b.length > 4_000_000) {
    return [
      ...a.map((text) => ({ type: "del" as const, text })),
      ...b.map((text) => ({ type: "add" as const, text })),
    ];
  }

  const lcs = Array.from(
    { length: a.length + 1 },
    () => new Uint32Array(b.length + 1),
  );
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lcs[i][j] =
        a[i] === b[j]
          ? lcs[i + 1][j + 1] + 1
          : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }

  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      out.push({ type: "same", text: a[i] });
      i++;
      j++;
    } else if (lcs[i + 1][j] >= lcs[i][j + 1]) {
      out.push({ type: "del", text: a[i++] });
    } else {
      out.push({ type: "add", text: b[j++] });
    }
  }
  while (i < a.length) out.push({ type: "del", text: a[i++] });
  while (j < b.length) out.push({ type: "add", text: b[j++] });
  return out;
}

export function diffFiles(
  before: { path: string; code: string }[],
  after: { path: string; code: string }[],
): FileDiff[] {
  const oldByPath = new Map(before.map((f) => [f.path, f.code]));
  const newByPath = new Map(after.map((f) => [f.path, f.code]));
  const paths = [...new Set([...oldByPath.keys(), ...newByPath.keys()])].sort();

  return paths.map((path) => {
    const oldCode = oldByPath.get(path);
    const newCode = newByPath.get(path);
    const lines = diffLines(oldCode ?? "", newCode ?? "");
    const added = lines.filter((l) => l.type === "add").length;
    const removed = lines.filter((l) => l.type === "del").length;
    const status =
      oldCode === undefined
        ? "added"
        : newCode === undefined
          ? "removed"
          : added + removed === 0
            ? "unchanged"
            : "changed";
    return { path, status, lines, added, removed };
  });
}

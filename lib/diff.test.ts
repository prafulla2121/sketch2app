import assert from "node:assert/strict";
import test from "node:test";
import { diffFiles, diffLines } from "./diff";

test("diffLines keeps common lines and marks edits", () => {
  const d = diffLines("a\nb\nc", "a\nB\nc\nd");
  assert.deepEqual(d, [
    { type: "same", text: "a" },
    { type: "del", text: "b" },
    { type: "add", text: "B" },
    { type: "same", text: "c" },
    { type: "add", text: "d" },
  ]);
  assert.deepEqual(diffLines("", ""), []);
  assert.deepEqual(diffLines("x", ""), [{ type: "del", text: "x" }]);
});

test("diffFiles reports added, removed, changed and unchanged files", () => {
  const result = diffFiles(
    [
      { path: "App.tsx", code: "one\ntwo" },
      { path: "old.ts", code: "gone" },
      { path: "same.ts", code: "s" },
    ],
    [
      { path: "App.tsx", code: "one\nthree" },
      { path: "new.ts", code: "hi" },
      { path: "same.ts", code: "s" },
    ],
  );
  const byPath = Object.fromEntries(result.map((f) => [f.path, f]));
  assert.equal(byPath["App.tsx"].status, "changed");
  assert.equal(byPath["App.tsx"].added, 1);
  assert.equal(byPath["App.tsx"].removed, 1);
  assert.equal(byPath["new.ts"].status, "added");
  assert.equal(byPath["old.ts"].status, "removed");
  assert.equal(byPath["same.ts"].status, "unchanged");
});

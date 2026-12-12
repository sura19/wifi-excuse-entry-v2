// Entry for the make.fun bounty "The Funniest One-Line Excuse Your Wi-Fi
// Gave for Dropping".
//
// The excuse, in the router's own voice: the owner stuck googly eyes on
// the router, gave it a human name, and still demanded professional
// uptime from it. Kevin, having been personified against his will, has
// feelings -- and Kevin quit. The angle was chosen after sweeping the
// whole field: microwave / blinking-light / device-count templates fill
// most of it, while googly eyes appear nowhere, so the line stays
// original, visual, and quotable in one breath.
//
// This program writes that single line (plus a trailing newline) to
// entry.txt inside the grader's output directory, after checking the
// line against the competition gate: one English line, 1-200 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "You put googly eyes on me, named me Kevin, and still expect professional uptime. Kevin has feelings. Kevin quit.";

// Gate self-check, mirroring the sealed scorer: UTF-8 text of 1 to 200
// characters, not only white space, on a single line.
function assertGate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  // Printable ASCII only, so no smart quote or stray unicode can change
  // what the judge reads.
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`line must be printable ASCII, found U+${code.toString(16)}`);
    }
  }
}

function main(): void {
  assertGate(EXCUSE);
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir = fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const payload = EXCUSE + "\n";
  writeFileSync(target, payload, "utf8");
  // Read the file back and prove the bytes on disk are exactly the line
  // plus its newline -- nothing truncated, nothing appended -- before
  // exiting successfully. A mismatch fails loudly instead of handing
  // the judge a different line than the one checked above.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== payload) {
    throw new Error("entry.txt on disk does not match the entry line");
  }
  if (Buffer.byteLength(onDisk, "utf8") !== EXCUSE.length + 1) {
    throw new Error("entry.txt byte length does not match line + newline");
  }
}

main();

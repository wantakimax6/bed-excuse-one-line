// The bed speaks for itself: one excuse, one line, no extradition.
//
// The joke is built from a small bedtime incident rather than a generic
// complaint about mornings. A foot escaped the covers in the small hours,
// met the cold floor, and asked the duvet for protection. The bed, having
// granted that protection, now treats getting up as a legal impossibility
// and delivers the refusal in its own voice.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I can't let you up: your foot peeked out at 4 a.m., met the cold floor, and requested asylum under my duvet — and I don't extradite.";

// The bounty gate accepts UTF-8 text of 1 to 280 characters that is not
// only whitespace. The brief is stricter than the gate: exactly one line
// of English, no links, in the bed's own voice. Every rule is checked
// here, before anything is written, so a bad edit fails loudly instead
// of reaching the judge.
function validate(line) {
  const problems = [];

  if (typeof line !== "string" || line.trim().length === 0) {
    problems.push("the excuse is empty");
  }
  if (line.length > 280) {
    problems.push(`the excuse is ${line.length} characters, over the 280 limit`);
  }
  if (/[\r\n]/.test(line)) {
    problems.push("the excuse spans more than one line");
  }
  if (line !== line.trim()) {
    problems.push("the excuse has leading or trailing whitespace");
  }
  if (/https?:\/\/|www\./i.test(line)) {
    problems.push("the excuse contains a link");
  }
  // A template placeholder or markup fragment left in the line would read
  // as an unfinished draft to the judge, so reject those shapes outright
  // even though the length and link gates above would let them through.
  if (/\{\{[^}]*\}\}|\$\{[^}]*\}|<[^>]+>|\bTODO\b|\bTBD\b|\bXXX\b|lorem ipsum/i.test(line)) {
    problems.push("the excuse contains a placeholder or markup fragment");
  }
  // Control characters and stray tabs survive a plain length check but
  // corrupt a one-line text entry; only printable text may be written.
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\t]/.test(line)) {
    problems.push("the excuse contains control characters or tabs");
  }
  if (/ {2,}/.test(line)) {
    problems.push("the excuse contains a run of multiple spaces");
  }
  // The refusal lands as a complete sentence, so the line must close on
  // terminal punctuation rather than trailing off mid-thought.
  if (!/[.!?]$/.test(line)) {
    problems.push("the excuse does not end with terminal punctuation");
  }
  // The bed must be the one talking, and the excuse must stay anchored in
  // concrete bedding rather than drifting into a generic morning gripe.
  if (!/^I\b/.test(line)) {
    problems.push("the excuse does not open in the bed's own voice");
  }
  if (!/duvet|blanket|pillow|sheet|mattress/i.test(line)) {
    problems.push("the excuse names no part of the bed");
  }
  if (!/asylum|extradite/i.test(line)) {
    problems.push("the excuse lost its asylum twist");
  }

  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  return line;
}

function main() {
  const line = validate(EXCUSE);

  // The grader mounts the repository read-only and collects the entry
  // from the output directory, so the path is never resolved against
  // the repository or the current working directory.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  const expected = Buffer.from(`${line}\n`, "utf8");
  writeFileSync(entryPath, expected);

  // Read the file back and compare it byte for byte with what was meant
  // to be written. A short write, an encoding surprise, or a stray extra
  // newline must fail here, not silently reach the grader.
  const written = readFileSync(entryPath);
  if (!written.equals(expected)) {
    throw new Error(
      `entry.txt read-back mismatch: wrote ${expected.length} bytes, read ${written.length} bytes`,
    );
  }
  if (written[written.length - 1] !== 0x0a || written[written.length - 2] === 0x0a) {
    throw new Error("entry.txt must end with exactly one newline");
  }

  console.log(line);
  console.log(`(${line.length} characters, one line, written to ${entryPath})`);
}

main();

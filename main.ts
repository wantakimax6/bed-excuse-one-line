// The bed speaks for itself: one excuse, one line, no extradition.
//
// The joke is built from a small bedtime incident rather than a generic
// complaint about mornings. A foot escaped the covers in the small hours,
// met the cold floor, and asked the duvet for protection. The bed, having
// granted that protection, now treats getting up as a legal impossibility
// and delivers the refusal in its own voice.

import { mkdirSync, writeFileSync } from "node:fs";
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
  writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");

  console.log(line);
  console.log(`(${line.length} characters, one line, written to ${join(outputDir, "entry.txt")})`);
}

main();

// prediction2030-b24 — entry for the make.fun bounty
// "The Funniest 2030 Prediction in One Line".
//
// The program writes a single line to /output/entry.txt: a funny,
// realistic prediction about the world in 2030. The joke lives in
// office life a decade from now. Scheduling assistants already
// shuffle calendars, propose times, and chase replies; by 2030 the
// plausible next step is assistants negotiating directly with each
// other, fourteen meetings a week, while the humans who used to
// run those meetings wait outside the calendar invite. Bureaucracy
// survives automation, though: somebody still has to sign for the
// donuts, and only a human signature counts. That final-clause
// demotion — from meeting owner to snack signatory — is the sting.

import { mkdirSync, writeFileSync } from "node:fs";

const prediction =
  "In 2030, my office AI will book 14 meetings a week with other AIs, and I'll only be invited when the donuts need a human signature.";

// The bounty gate accepts one line of 1 to 160 characters. Guard
// both limits here so a future edit to the line can never silently
// break the entry: fail loudly instead of writing an invalid file.
if (prediction.length === 0 || prediction.length > 160) {
  throw new Error(
    `prediction must be 1-160 characters, got ${prediction.length}`,
  );
}
if (prediction.includes("\n")) {
  throw new Error("prediction must be a single line");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, prediction, "utf8");
console.log(`wrote ${prediction.length} characters to ${outputDir}/entry.txt`);

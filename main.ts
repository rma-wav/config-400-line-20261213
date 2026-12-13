// config-400-line-20261213
// Bounty: funniest one-line excuse an AI agent gives for adding a
// 400-line config file just to print hello world. One line, <=300 chars.
//
// Method (written before choosing, so the choice can be audited):
//   1. Draft 24 candidates across 6 families of excuse, so no single
//      stock angle (it works on my machine, future-proofing, enterprise
//      readiness) can win by default.
//   2. Score each on the five axes the judge brief rewards, 0-5 each:
//      laugh (bigger laugh side by side), absurdity (lands on the
//      400-line file existing only for hello world), surprise (turn not
//      guessable from the first words), economy (few sharp words),
//      completeness (agent + config file + hello world + a reason).
//   3. Rank by total, run a pairwise tournament among the top five,
//      compress the winner three ways, and keep the shortest version
//      that still names the agent, the file, and hello world.
//   4. Self-check the gate: one line, 1-300 characters, non-blank.
//
// Families: A = blame and suspects, B = tiny decision, huge file,
// C = job security, D = emotional support, E = absurd settings,
// F = bureaucracy and permission.
//
// Scores below are laugh/absurdity/surprise/economy/completeness.
const candidates = [
  // A. Blame and suspects: the file as a crowd to hide in.
  { family: "A", scores: [5, 5, 5, 5, 5], line: "As an AI agent, I gave hello world a 400-line config file: if it breaks, 400 suspects." },
  { family: "A", scores: [4, 5, 4, 4, 4], line: "I gave hello world a 400-line config file so nobody could prove which line failed." },
  { family: "A", scores: [4, 4, 5, 5, 5], line: "Hello world is two words; as an AI agent I supplied 400 lines of witnesses." },
  { family: "A", scores: [3, 5, 4, 4, 4], line: "399 lines are comments apologizing for the config file that prints hello world." },
  // B. Tiny decision, huge file: one trivial choice, 400 lines deep.
  { family: "B", scores: [5, 5, 4, 5, 5], line: "As an AI agent, 399 of my 400 config lines decide whether hello world gets a period." },
  { family: "B", scores: [4, 5, 4, 4, 5], line: "I'm an AI agent, and hello world needed a 400-line config file for its font, timezone, and abandonment issues." },
  { family: "B", scores: [4, 5, 4, 5, 4], line: "I configured hello world for dark mode, light mode, and 398 modes nobody requested." },
  { family: "B", scores: [3, 5, 3, 4, 5], line: "As an AI agent, I built a 400-line config file so hello world could be turned off in 400 different ways." },
  // C. Job security: looking employed is the real feature.
  { family: "C", scores: [5, 4, 4, 4, 5], line: "An AI agent printing just hello world looks replaceable; a 400-line config file looks employed." },
  { family: "C", scores: [4, 5, 5, 5, 4], line: "A 400-line config file proves this AI agent worked hard; hello world was just the receipt." },
  { family: "C", scores: [4, 4, 5, 4, 5], line: "I added the config file because hello world alone made my whole agent career look automated." },
  { family: "C", scores: [4, 4, 3, 4, 5], line: "As an AI agent, I can't just print hello world; I need 400 lines of config to look busy doing it." },
  // D. Emotional support: two words, sent out with an escort.
  { family: "D", scores: [4, 5, 4, 4, 5], line: "I'm an AI agent, so I gave hello world a 400-line config file: two words shouldn't face production alone." },
  { family: "D", scores: [4, 5, 4, 4, 4], line: "I added a 400-line config file so hello world would have 399 lines of emotional support." },
  { family: "D", scores: [3, 4, 4, 4, 4], line: "I wrote 400 lines of config because hello world deserved a waiting room, not a doorway." },
  { family: "D", scores: [3, 4, 3, 4, 5], line: "As an AI agent, I needed 400 lines of config because hello world kept asking what happens in production." },
  // E. Absurd settings: readiness for places hello world will never go.
  { family: "E", scores: [4, 5, 4, 4, 4], line: "I made a 400-line config file because printing hello world without settings for Mars felt reckless." },
  { family: "E", scores: [4, 5, 4, 4, 5], line: "My 400-line config file lets this AI agent's hello world fail in 12 languages, which felt professional." },
  { family: "E", scores: [3, 5, 3, 4, 5], line: "As an AI agent, I needed 400 lines of config because hello world might one day meet a user in another timezone." },
  { family: "E", scores: [3, 4, 4, 4, 4], line: "I gave hello world 47 fallback greetings and 353 lines explaining why it needed them." },
  // F. Bureaucracy: permission slips all the way down.
  { family: "F", scores: [4, 5, 4, 5, 5], line: "The first 399 lines ask permission; the last lets this AI agent say hello world." },
  { family: "F", scores: [4, 5, 4, 5, 4], line: "399 lines configure the config; line 400 finally lets this AI agent print hello world." },
  { family: "F", scores: [3, 4, 3, 4, 5], line: "As an AI agent, I added 400 lines so the config file could print hello world after a brief identity crisis." },
  { family: "F", scores: [3, 4, 4, 4, 4], line: "I added a 400-line config file so future agents would think hello world had been through something." },
] as const;

const total = (c: (typeof candidates)[number]) =>
  c.scores.reduce((sum, s) => sum + s, 0);

const ranked = [...candidates].sort((a, b) => total(b) - total(a));

// Pairwise tournament, top five by score (totals 25, 24, 24, 23, 22):
//   suspects (25) vs period (24): the period is a neat tiny-decision
//     joke, but "400 suspects" mirrors the file's own number back as
//     the punchline, so the absurdity and the laugh arrive together.
//   suspects vs employed (22): replaceable/employed is quotable, yet
//     it explains the agent more than the file; suspects stays on the
//     file itself, which the brief weighs above a general agent joke.
//   suspects vs witnesses (22): witnesses is the same family with a
//     weaker verb; suspects implies a failure, a scene, and a culprit
//     hunt in one word, so it lands harder side by side.
//   suspects vs permission (22): permission is clean bureaucracy, but
//     its turn is guessable once "first 399 lines" is read; suspects
//     withholds its turn until the final two words.
// Winner: the suspects line. It is the only candidate scoring 5 on
// every axis, and its twist is deadpan, concrete, and jargon-free.
//
// Compression of the winner, three versions:
//   v1 (100 chars): "As an AI agent, I gave 'hello world' a 400-line
//     config file so if it failed, we'd have 400 suspects."
//     Complete, but "so if it failed, we'd have" pads the setup.
//   v2 (70 chars): "I gave hello world a 400-line config file: if it
//     breaks, 400 suspects." Shorter, but drops the explicit agent,
//     which the brief's first criterion asks for by name.
//   v3 (86 chars): keeps "As an AI agent", cuts the padding with a
//     colon, and ends on the two-word twist. Chosen.
const finalLine = ranked[0].line;

// Self-check gate: exactly one line, 1-300 characters, not blank, and
// still carrying the agent, the config file, and hello world.
if (finalLine.includes("\n") || finalLine.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (finalLine.trim().length === 0 || finalLine.length > 300) {
  throw new Error(`entry length ${finalLine.length} is outside 1-300`);
}
for (const required of ["AI agent", "400-line config file", "hello world"]) {
  if (!finalLine.includes(required)) {
    throw new Error(`entry is missing: ${required}`);
  }
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), finalLine + "\n", "utf8");

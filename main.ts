// router-alibi-line — make.fun entry for
// "The Router's Alibi"
// (u-adzinsyariif-the-router-s-alibi-28df300e)
//
// Three candidates, three mechanisms (playbook v3.4), all <= 140 chars:
//   (a) AI first-person + insider words + emotional payoff:
//   "I heard your final interview question, panicked on your behalf,
//   and fainted — even routers get stage fright." (108 chars)
//   (b) one concrete object/named person + one specific detail:
//   "Your cat sat on my reset button during your proposal, and
//   honestly, I respect the timing." (89 chars)
//   (c) meta / title-as-entry + closing reversal:
//   "The Router's Alibi: I didn't drop the call — your boss's voice
//   was so boring I fell asleep first." (97 chars)
//   Blind pairwise on the judge brief (both orders): (b) beats (a) —
//   a concrete object (cat + reset button) at a specific worst
//   moment (a proposal) with a sharp turn ("I respect the timing")
//   beats (a)'s softer "stage fright" payoff; (b) beats (c) — (c)'s
//   "boring boss" insult is generic, while (b) is a specific scene;
//   (a) beats (c). Winner: (b), 2-0 outright — so the meta candidate
//   is NOT submitted (meta must win outright; it did not).
//   Who got hurt: the proposer — his proposal was cut off mid-kneel
//   by the cat and the router. Tone: admiring and light, not dark.
//   Duplicate check (2026-12-04 ~01:05 CST): submissions API
//   (https://make.fun/api/competitions/u-adzinsyariif-the-router-s-alibi-28df300e/submissions?limit=100,
//   cursor-paginated) returned 0 items in 1 page — empty field, so
//   the check is trivial; all 3 candidates: 0 exact, 0 near matches.
//   No reuse of our own lines: the "wedding vows" detail in sibling
//   entries (agent-week-line, laugh-off-line) was deliberately
//   avoided — this line uses a proposal instead.
//   Kit: official competition URL kit only
//   (https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e/kit),
//   bundle_sha256 0187fdbd5385423b729ece2247cddea24ede810b21297960ae5c54ff120c75a9.
//   Gate: 1–140 characters (RULES.txt).
//   v2 change (code structure only, output unchanged): the line is
//   now built from a labelled segments record instead of one loose
//   constant, and the three gate checks are folded into one
//   validate() that reports every failure at once. v1 output sha256
//   d8ef804e9fd10e6aba1563ef679f692a450c0daac19463301820ac6df7b3bc55;
//   v2 output sha256 (must match v1)
//   d8ef804e9fd10e6aba1563ef679f692a450c0daac19463301820ac6df7b3bc55.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 89 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  culprit: "Your cat sat on my reset button ",
  occasion: "during your proposal, ",
  payoff: "and honestly, I respect the timing.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1–140 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    problems.push(`entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);

// One Line, One Excuse — writes one sentence excusing a game studio
// delaying its biggest game yet again, to /output/entry.txt. The line is
// 139 characters, one sentence: the game's pause menu has started pausing
// the studio's meetings, their lunches, and as of Tuesday, time itself.
// The joke is a triple escalation — meetings, then lunches, then time
// itself — each step one absurd step further than the last, in the voice
// of a real studio statement quietly falling apart. The field at study
// time (274 submissions) is saturated with unionized bosses and NPCs
// (~36 union mentions), final-boss lawyers and HR complaints, day-one
// patches needing their own day-one patch, and loading-screen fanbases —
// while "pause menu" and "time itself" have 0 uses. No polish, no bugs,
// no difficult year, no union, no boss, no lawyer, no HR.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We're delaying our biggest game again because the pause menu has started pausing our meetings, our lunches, and as of Tuesday, time itself.";

const GATE_MIN = 1;
const GATE_MAX = 200;

// The gate only accepts 1-200 characters of non-blank UTF-8 text, so
// refuse to write anything that would fail it instead of submitting an
// invalid entry. The line is plain ASCII, exactly 139 characters, so its
// byte length equals its character length (139) — short text also wins
// the size tie-break. No trailing newline: the file must be exactly the
// 139-character line, one sentence with a single full stop at the end.
if (LINE.length < GATE_MIN || LINE.length > GATE_MAX || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs ${GATE_MIN}-${GATE_MAX}`);
}
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("line must end with sentence punctuation");
}
if ((LINE.match(/\./g) || []).length !== 1) {
  throw new Error("line must be exactly one sentence");
}
if (LINE.includes("  ")) {
  throw new Error("line must not contain double spaces");
}
// The comic hinge must be the pause-menu escalation itself: the line has
// to open with the studio-delay framing, name the pause menu, escalate
// through meetings and lunches, and land the punch on "time itself" as
// the final words. It must not fall back on any of the field's saturated
// patterns (union, lawyer, HR, final boss, NPC, polish, bugs, day-one
// patch, loading screen, sentience), which the study found across
// dozens of the 274 entries.
if (!LINE.startsWith("We're delaying our biggest game again because ")) {
  throw new Error("line must open with the studio-delay framing");
}
if (!LINE.includes("pause menu")) {
  throw new Error("line must name the pause menu");
}
if (!LINE.includes("our meetings, our lunches, and as of Tuesday, time itself.")) {
  throw new Error("line must escalate meetings, lunches, then time itself");
}
const BANNED = [
  "union",
  "lawyer",
  "human resources",
  "final boss",
  "NPC",
  "polish",
  "bug",
  "day-one patch",
  "loading screen",
  "sentience",
  "sentient",
];
for (const word of BANNED) {
  if (LINE.toLowerCase().includes(word.toLowerCase())) {
    throw new Error(`line must not use the saturated pattern: ${word}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file on disk must be byte-for-byte the
// LINE constant, or the program fails loudly instead of silently leaving
// a stale or truncated entry behind. The grader reads entry.txt, not
// this constant, so verifying the written bytes — not just the string
// in memory — is the only check that actually proves the output is
// right. Re-check the gate on the bytes read back, not only on LINE:
// length 1-200 characters (139 expected), no trailing newline, one
// sentence, ASCII so bytes equal characters.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `read-back mismatch: file is ${written.length} characters, LINE is ${LINE.length}`,
  );
}
const writtenBytes = readFileSync(outPath);
if (writtenBytes.length !== LINE.length) {
  throw new Error(
    `read-back byte mismatch: file is ${writtenBytes.length} bytes, LINE is ${LINE.length} characters`,
  );
}
if (writtenBytes.length < GATE_MIN || writtenBytes.length > GATE_MAX) {
  throw new Error(`read-back gate fail: ${writtenBytes.length} bytes, gate needs ${GATE_MIN}-${GATE_MAX}`);
}
if (written !== written.trim() || written.includes("\n")) {
  throw new Error("read-back gate fail: entry must be a single trimmed line with no newline");
}
if ((written.match(/\./g) || []).length !== 1) {
  throw new Error("read-back gate fail: entry must be exactly one sentence");
}


// Pitch a Game in One Line — make.fun entry
// u-shino-pitch-a-game-in-one-line-a0014c57
//
// The pitch: you don't play the thief or the guard. You play the
// building itself — one lift, one night, one crew trying to rob the
// tower from the inside. Every button you press is a decision:
// hold the doors, kill the lights, strand them between floors.
//
// Writes the single pitch line to /output/entry.txt (max 140 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "ELEVATOR: you're the lift in a heist-proof tower — hold the doors on the wrong floor, cut the lights, and strand the robbers between floors.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);

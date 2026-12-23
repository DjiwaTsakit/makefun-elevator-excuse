// The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors
// Deterministic: no network, no clock, no randomness.
// Writes one line (1-160 chars) to /output/entry.txt, in the elevator's voice.
//
// Candidate angles considered (concrete petty grudge first, then a
// convincing machine voice, then a punchline in the back half):
//  1. The button-masher: "Someone on 3 presses every button, then gets
//     out at 2, so I stopped between floors to finish his tour
//     without him." Clean twist, but the elevator only speaks late.
//  2. The unlabeled oil can: "The super on B1 oils my rails with
//     whatever was in that unlabeled can, so I stopped between floors
//     to find out if I'm flammable." Dark and bodily, but the super
//     is a stock building character and the fear reads human.
//  3. The button-licking toddler: "The woman on 9 lets her toddler
//     lick my buttons, so I stopped between floors to give the germs
//     a moment to introduce themselves." Vivid, but gross-out is a
//     crowded lane in a field this size.
//  4. The British accent: "I parked between 11 and 12 because the man
//     from 12 calls me the lift in a British accent, and I was raised
//     in Ohio." A machine with a hometown is funny; the grudge is
//     thinner than the winner's.
//  5. The parrot: an elevator's ding is its voice, so a parrot in 9B
//     learning that ding and summoning the car for sport is a grudge
//     only this machine could hold. It names the exact floors, the
//     exact apartment, and the exact sound being stolen, and it
//     saves the revenge for the back half: the parrot can ding at
//     the wall for once. No stock "needed a break", no human
//     comedian in a metal box -- a petty machine settling a score
//     with the one tenant who can impersonate it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I stopped between 8 and 9 because 9B's parrot learned my ding and keeps summoning me for sport; let him ding at the wall for once.";

// Gate check: the sealed scorer accepts 1-160 characters of UTF-8 text,
// one line, no quotation marks around the whole line. The final line
// is 130 characters, inside the gate with margin, and its punchline
// ("let him ding at the wall for once") lands in the back half.
const MAX_CHARS = 160;
if (
  line.length < 1 ||
  line.length > MAX_CHARS ||
  line.includes("\n") ||
  (line.startsWith('"') && line.endsWith('"'))
) {
  throw new Error(
    `entry line must be one unquoted line of 1-${MAX_CHARS} characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

// Between-floors excuse, December evening draft.
// Voice: the lift itself, calm and faintly smug.
// Villain first, rescue mission as the twist.
// Crypto lecture makes the captivity literal.
// Floors three and four keep the scene pinned.
// Machine-knows line lands the dry reversal.
// Captive audience is the phrase to protect.
// No quotation marks wrap the spoken line.
// Length checked against the one-line cap.
// Button history gives the man a past.
// Rescuing beats merely breaking down.
// Everyone has endured that passenger.
// Petty mercy is funnier than malfunction.
// Keep the wording lean, no extra clause.
// Pass one: tightened the rescue phrasing twice over.
// Pass two: locked for the opening judging round.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "I stopped between 3 and 4 because the man who pressed every button started explaining crypto, and even I know a captive audience that needs rescuing.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });

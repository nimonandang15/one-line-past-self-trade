import * as fs from "node:fs";

// One line to my past self before that trade. The warning names one
// specific moment: the "10x gem" shilled in a Telegram group with 214
// members and one admin, seconds before buying. The turn is that the
// admin is the seller, not a fellow holder — so the line that would
// have stopped the trade is the fact that the counterparty is the
// shill himself, and the concrete thing saved is the rent money.
const text =
  "Past me, that '10x gem' in the Telegram group with 214 members and one admin? He's the one selling it to you. Close the app and keep the rent money.";

// Gate: one line, 1-280 characters, UTF-8, not only whitespace.
// The entry is 148 characters, 148 bytes, no trailing newline.
// ASCII-only is deliberate: byte count equals char count, and a
// smaller text wins an exact tie on the leaderboard.
if (text.includes("\n")) {
  throw new Error("Entry must be exactly one line");
}
if (text.length < 1 || text.length > 280) {
  throw new Error(`Expected 1-280 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");

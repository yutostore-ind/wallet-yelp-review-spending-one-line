// Your Wallet's One-Line Yelp Review of Your Spending
//
// The judge brief, in order: (1) a Yelp-style review where the wallet rates
// its owner's spending, star-rating energy plus a specific impulse buy or
// forgotten subscription; (2) the joke lands, setup and sting; (3) the
// wallet's own tired first-person voice, put-upon and fond at once;
// (4) concrete purchases, amounts and subscription names; (5) a fresh angle,
// warm rather than cruel.
//
// So the line opens with the stars and a fond-but-damning verdict ("Lovely
// owner, terrible menu"), then itemises the evidence only a wallet would
// know: $63 of gas-station sushi, a $29 'emergency' candle, and Duolingo
// Plus still billing for Spanish he quit in March. The sting is the last
// beat: after all that, the wallet still carries his loyalty card. Tired,
// specific, and loyal anyway.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const review =
  "★★☆☆☆ Lovely owner, terrible menu: $63 of gas-station sushi, a $29 'emergency' candle, and Duolingo Plus for Spanish he quit in March. I still carry his loyalty card.";

// The gate wants UTF-8 text of 1 to 199 characters. The stars are single
// UTF-16 code units, so .length is the character count here.
if (review.length < 1 || review.length > 199) {
  throw new Error(`review is ${review.length} characters, outside 1..199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");

// Read it back and demand a byte-exact UTF-8 round trip: the star glyphs
// must survive untouched, with no trailing newline added.
const written = readFileSync("/output/entry.txt");
if (!written.equals(Buffer.from(review, "utf8"))) {
  throw new Error("entry.txt does not round-trip byte-exact");
}
console.log(`wrote ${review.length} characters, ${written.length} bytes`);

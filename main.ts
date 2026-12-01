// One Word for Monday — entrypoint.
//
// Writes a single word to /output/entry.txt: the entry's candidate name
// for Monday. The word is fixed, so every run produces the same output.
//
// The word: "Moonday"
//   - One word, no spaces: it is a name, not a description, a mood or a joke.
//   - It reads as a real weekday name: it keeps Monday's "-day" shape and
//     its moon root (Monday comes from the moon's day), so it sounds like a
//     day that belongs on a calendar.
//   - Easy to say and to remember after hearing it once.
//   - Brisk, not gloomy: a moonlit start to the week, not a groan.
//   - It slides into every sentence Monday goes in: "Moonday morning",
//     "see you Moonday", "next Moonday", "last Moonday".
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Moonday";

// Self-check against the sealed scorer's gate before writing: the entry
// must be UTF-8 text of 1 to 20 characters, not only white space, and the
// judge's first criterion is a single word with no spaces. Fail loudly
// instead of submitting an invalid entry.
if (
  WORD.length < 1 ||
  WORD.length > 20 ||
  WORD.trim().length === 0 ||
  /\s/.test(WORD)
) {
  throw new Error(`Invalid Monday replacement word: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote ${JSON.stringify(WORD)} to /output/entry.txt`);

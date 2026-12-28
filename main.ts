// Read the input file as a byte buffer and walk it once, rewriting each byte in place.
// Bytes from 97 to 122 (`a` to `z`) are lowered by 32.
// Bytes from 65 to 90 (`A` to `Z`) are raised by 32.
// Every other byte is left exactly as it was.
// Working on bytes rather than characters keeps the line structure and every non-ASCII byte untouched, because the bytes of a multi-byte UTF-8 character are all above 127 and never fall in the two ASCII letter ranges.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDirectory).find((name) => name.endsWith(".in"))!;
const data = readFileSync(join(inputDirectory, inputName));

for (let index = 0; index < data.length; index++) {
  const code = data[index];
  if (code >= 97 && code <= 122) {
    data[index] = code - 32;
  } else if (code >= 65 && code <= 90) {
    data[index] = code + 32;
  }
}

const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outputDirectory, outputName), data);

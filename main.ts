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

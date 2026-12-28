import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDirectory).find((name) => name.endsWith(".in"))!;
const inputPath = join(inputDirectory, inputName);
const inputBytes = readFileSync(inputPath);
const outputBytes = Buffer.alloc(inputBytes.length);

for (let index = 0; index < inputBytes.length; index += 1) {
  const byte = inputBytes[index];
  const isLowercaseLetter = byte >= 97 && byte <= 122;
  const isUppercaseLetter = byte >= 65 && byte <= 90;

  outputBytes[index] = isLowercaseLetter || isUppercaseLetter ? byte ^ 32 : byte;
}

const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outputDirectory, outputName), outputBytes);

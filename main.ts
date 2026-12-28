import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDirectory).find((name) => name.endsWith(".in"))!;
const inputPath = join(inputDirectory, inputName);
const inputBytes = readFileSync(inputPath);
const outputBytes = Buffer.alloc(inputBytes.length);

function swapCaseByte(byte: number): number {
  const isLowercaseLetter = byte >= 97 && byte <= 122;
  const isUppercaseLetter = byte >= 65 && byte <= 90;

  return isLowercaseLetter || isUppercaseLetter ? byte ^ 32 : byte;
}

for (let index = 0; index < inputBytes.length; index += 1) {
  outputBytes[index] = swapCaseByte(inputBytes[index]);
}

const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outputDirectory, outputName), outputBytes);

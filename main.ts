import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sentence } from "./sentence.ts";

export const MIN_LEN = 1;
export const MAX_LEN = 199;

/**
 * Validate bounty entry text: present, and within the accepted character window.
 * Returns the text unchanged so callers can chain it.
 */
export function validateEntry(text: unknown): string {
  if (typeof text !== "string") {
    throw new TypeError("entry must be a string");
  }
  const length = text.length;
  if (length < MIN_LEN || length > MAX_LEN || /\s$/.test(text)) {
    throw new RangeError(
      `entry must be ${MIN_LEN}-${MAX_LEN} characters with no trailing whitespace, got ${length}`,
    );
  }
  return text;
}

async function run(): Promise<void> {
  const text = validateEntry(sentence);
  const target = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const absolute = path.resolve(target);
  await mkdir(path.dirname(absolute), { recursive: true });
  await writeFile(absolute, text + "\n", "utf8");
  console.log(`wrote ${absolute}`);
  console.log(`length ${text.length}`);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) {
  await run();
}

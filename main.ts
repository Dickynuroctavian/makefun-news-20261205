// make.fun entry: "Sum up 5 December's world news in one image" (news-image-20261205).
//
// The entry image lives beside this file as entry.png (JPEG bytes, 1024x1024,
// 303479 bytes — inside the gate's 1 MiB / 1024x1024 limits). This program
// copies it to the grader's output directory and reports, on stderr, any
// gate limit it would break, so a local run surfaces problems before submit.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const sourcePath = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

const problems = gateProblems(sourcePath);
if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  // A picture that breaks a gate limit must not pass silently: the grader
  // would reject it, so fail here with a non-zero exit instead.
  process.exit(1);
}
const { size } = statSync(targetPath);
if (size !== statSync(sourcePath).size) {
  console.error("main.ts: copied file size does not match entry.png");
  process.exit(1);
}
console.error(`main.ts: copied entry.png (${size} bytes) to ${targetPath}`);

// Every gate limit the picture breaks, as plain strings. The picture is
// a JPEG (starts FF D8 FF) or a PNG (starts 89 50 4E 47 ... IHDR); anything
// else is not a picture the gate accepts.
function gateProblems(file: URL): string[] {
  const found: string[] = [];
  const bytes = readFileSync(file);
  if (bytes.length > MAX_BYTES) {
    found.push(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`);
  }
  const dims = pictureDimensions(bytes);
  if (dims === null) {
    found.push("entry.png is neither a PNG nor a JPEG");
  } else if (dims.width > MAX_SIDE || dims.height > MAX_SIDE) {
    found.push(`entry.png is ${dims.width}x${dims.height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
  }
  return found;
}

// Width and height from a PNG IHDR chunk or a JPEG frame header, else null.
function pictureDimensions(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number): number =>
    (((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0);

  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngMagic.every((v, i) => b[i] === v)) {
    return { width: u32(16), height: u32(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + u16(at + 2);
    }
  }
  return null;
}

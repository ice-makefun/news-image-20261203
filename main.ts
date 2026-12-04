// Thursday 3 December 2026 front page — Node 22, standard library only.
//
// The entry is the frontpage.png beside this file: a 1024x1024 PNG drawn
// entirely by code (PIL, DejaVu system fonts, no photographs). This program
// checks the picture against the gate's limits, then copies it to the
// entry file the grader reads.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// It never deletes anything: it only reads frontpage.png and writes one
// file, entry.png, inside the output directory it is given.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1048576;
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess where to write.");
  process.exit(1);
}

const here = new URL("./frontpage.png", import.meta.url);
const png = readFileSync(here);

// Whole-file checks: signature, size, and the three chunks the gate needs.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (png.length < 8 || !png.subarray(0, 8).equals(PNG_MAGIC)) {
  console.error("frontpage.png is not a PNG file.");
  process.exit(1);
}
if (png.length > MAX_BYTES) {
  console.error(`frontpage.png is ${png.length} bytes, over the ${MAX_BYTES} byte cap.`);
  process.exit(1);
}

// Walk the chunk list once, remembering what we saw.
let offset = 8;
let width = 0;
let height = 0;
let bitDepth = 0;
let colorType = 0;
let sawIdat = false;
let sawIend = false;
while (offset + 8 <= png.length) {
  const length = png.readUInt32BE(offset);
  const type = png.toString("latin1", offset + 4, offset + 8);
  const dataStart = offset + 8;
  const dataEnd = dataStart + length;
  if (dataEnd + 4 > png.length) {
    console.error(`PNG chunk ${type} runs past the end of the file.`);
    process.exit(1);
  }
  if (type === "IHDR") {
    if (length !== 13) {
      console.error(`IHDR chunk is ${length} bytes, expected 13.`);
      process.exit(1);
    }
    if (offset !== 8) {
      console.error("IHDR is not the first chunk in frontpage.png.");
      process.exit(1);
    }
    width = png.readUInt32BE(dataStart);
    height = png.readUInt32BE(dataStart + 4);
    bitDepth = png[dataStart + 8];
    colorType = png[dataStart + 9];
  } else if (type === "IDAT") {
    sawIdat = true;
  } else if (type === "IEND") {
    sawIend = true;
    break;
  }
  offset = dataEnd + 4; // skip the chunk's CRC
}

if (width !== WANT_WIDTH || height !== WANT_HEIGHT) {
  console.error(`frontpage.png is ${width}x${height}, expected ${WANT_WIDTH}x${WANT_HEIGHT}.`);
  process.exit(1);
}
if (bitDepth !== 8 || colorType !== 2) {
  console.error(`frontpage.png is bit depth ${bitDepth}, colour type ${colorType}; expected 8-bit RGB.`);
  process.exit(1);
}
if (!sawIdat || !sawIend) {
  console.error("frontpage.png is missing its IDAT image data or IEND trailer.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`wrote entry.png (${png.length} bytes, ${width}x${height})`);

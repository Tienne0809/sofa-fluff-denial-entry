// Sofa fluff denial — pairwise image judge entry.
// The picture ships beside this file as entry.png (1024x1024, under 1 MiB):
// a golden retriever sitting innocently amid an exploded sofa, stuffing
// everywhere, fluff on its head, pleading eyes denying everything.
// This program copies that image into the output directory unchanged, so
// every run writes identical bytes. Node standard library only, no network.
//
// Outside the grader container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out bun main.ts
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dst = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
if (resolve(src) !== resolve(dst)) {
  copyFileSync(src, dst);
}
console.log(`entry.png ready (${statSync(dst).size} bytes) -> ${dst}`);

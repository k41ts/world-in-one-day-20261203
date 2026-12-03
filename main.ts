// make.fun news-image-20261203 entry: "The World in One Day", Thursday 3 December 2026.
// The picture is drawn from page.html (HTML + inline SVG) by render.py and committed as entry.png;
// this program only copies those bytes, so every run writes the same file and needs no network.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(src, join(outDir, 'entry.png'));

// Warn early if the picture is past the gate's byte cap (1 MiB).
const bytes = statSync(src).size;
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1,048,576-byte cap`);

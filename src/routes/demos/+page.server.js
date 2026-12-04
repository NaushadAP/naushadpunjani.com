// @ts-nocheck: build-time Node code; the repo has no @types/node and this file needs no new dependency.
// Prerendered at build time, so the screenshot check runs against the repo's static/ folder.
// Drop static/demos/<slug>-desktop.webp (or .png), optionally <slug>-mobile.webp, and rebuild.
import { existsSync, openSync, readSync, closeSync } from 'node:fs';
import { join } from 'node:path';
import { demos } from '$lib/demos.js';

export const prerender = true;

function readHead(file, n) {
  const buf = Buffer.alloc(n);
  const fd = openSync(file, 'r');
  try {
    readSync(fd, buf, 0, n, 0);
  } finally {
    closeSync(fd);
  }
  return buf;
}

// Intrinsic width and height from the file header, so the <img> reserves exact space.
function imageSize(file) {
  const b = readHead(file, 32);
  if (b.toString('ascii', 1, 4) === 'PNG') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = b.toString('ascii', 12, 16);
    if (chunk === 'VP8 ') {
      return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') {
      return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
    }
  }
  return null;
}

function findImage(slug, variant) {
  for (const ext of ['webp', 'png']) {
    const src = `/demos/${slug}-${variant}.${ext}`;
    const file = join('static', src);
    if (!existsSync(file)) continue;
    const size = imageSize(file);
    if (size) return { src, ...size };
  }
  return null;
}

// desktop is required to show an image; mobile (<slug>-mobile.*) is an optional phone crop.
export function load() {
  const shots = {};
  for (const d of demos) {
    const desktop = findImage(d.slug, 'desktop');
    if (desktop) shots[d.slug] = { desktop, mobile: findImage(d.slug, 'mobile') };
  }
  return { shots };
}

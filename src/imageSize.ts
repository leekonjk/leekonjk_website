// =====================================================================
// Intrinsic size of images under /public, read at build time, so <img>
// tags can carry width/height and the browser reserves their space
// before they load (no layout shift).
// =====================================================================
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { imageMetadata } from 'astro/assets/utils';

type Size = { width?: number; height?: number };
const cache = new Map<string, Size>();

/** `{ width, height }` for a site-relative path like "/games/x/cover.webp"; `{}` if it can't be read. */
export async function publicImageSize(src?: string): Promise<Size> {
  if (!src || !src.startsWith('/')) return {};
  const hit = cache.get(src);
  if (hit) return hit;
  let size: Size = {};
  try {
    const { width, height } = await imageMetadata(readFileSync(join(process.cwd(), 'public', decodeURI(src))), src);
    size = { width, height };
  } catch {
    // unknown format or missing file: leave the attributes off
  }
  cache.set(src, size);
  return size;
}

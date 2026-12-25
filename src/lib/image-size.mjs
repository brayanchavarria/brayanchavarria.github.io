import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { imageMetadata } from 'astro/assets/utils';

/** @type {Map<string, Promise<{ width: number, height: number }>>} */
const cache = new Map();

/**
 * Medidas de una imagen de `public/`, para reservar su espacio en la página.
 * @param {string} src Ruta pública, p. ej. "/images/profile/brayan-portrait.webp"
 */
export function imageSize(src) {
  let size = cache.get(src);
  if (!size) {
    size = readFile(path.join(process.cwd(), 'public', decodeURI(src)))
      .then((data) => imageMetadata(data, src))
      .then(({ width, height }) => ({ width, height }));
    cache.set(src, size);
  }
  return size;
}

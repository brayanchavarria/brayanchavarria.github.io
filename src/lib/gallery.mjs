import { imageSize } from './image-size.mjs';

/** Ancho de las miniaturas que genera `src/pages/thumbs/[...file].ts`. */
export const THUMB_WIDTH = 640;

/** @param {string} src "/images/a/b.webp" -> "/thumbs/a/b.webp" */
export const thumbOf = (src) => src.replace(/^\/images\//, '/thumbs/');

// Una foto vertical (3:4) ocupa 1 espacio y una horizontal (3:2) ocupa 2,
// así todas las de una fila tienen la misma altura. Lo ideal son 4 por fila.
/** @type {Record<number, number>} */
const ROW_COST = { 1: 9, 2: 3, 3: 0.4, 4: 0, 5: 1, 6: 2 };

/**
 * Reparte las fotos en filas parejas, sin cambiar su orden.
 * @param {{ src: string, alt: string }[]} photos
 */
export async function galleryRows(photos) {
  const tiles = await Promise.all(
    photos.map(async ({ src, alt }) => {
      const { width, height } = await imageSize(src);
      const wide = width > height;
      return {
        href: src,
        wide,
        units: wide ? 2 : 1,
        lone: false,
        img: {
          src: thumbOf(src),
          srcset: `${thumbOf(src)} ${Math.min(THUMB_WIDTH, width)}w, ${src} ${width}w`,
          sizes: wide ? '(min-width: 40rem) 30rem, 100vw' : '(min-width: 40rem) 20rem, 50vw',
          alt,
          width,
          height,
          loading: /** @type {const} */ ('lazy'),
          decoding: /** @type {const} */ ('async'),
        },
      };
    }),
  );

  // En celular hay dos columnas: si las verticales son impares, la última va centrada.
  const tall = tiles.filter((tile) => !tile.wide);
  if (tall.length % 2 === 1) tall[tall.length - 1].lone = true;

  // best[i]: mejor reparto de las primeras i fotos.
  /** @type {{ cost: number, from: number }[]} */
  const best = [{ cost: 0, from: 0 }];
  for (let end = 1; end <= tiles.length; end++) {
    best[end] = { cost: Infinity, from: end - 1 };
    for (let from = end - 1, units = 0; from >= 0; from--) {
      units += tiles[from].units;
      if (!(units in ROW_COST)) break;
      const cost = best[from].cost + ROW_COST[units];
      if (cost < best[end].cost) best[end] = { cost, from };
    }
  }

  const rows = [];
  for (let end = tiles.length; end > 0; end = best[end].from) {
    const row = tiles.slice(best[end].from, end);
    rows.unshift({ tiles: row, units: row.reduce((sum, tile) => sum + tile.units, 0) });
  }
  return rows;
}

/** @param {{ wide: boolean, lone: boolean }} tile */
export const tileClasses = ({ wide, lone }) => ['photo', wide && 'wide', lone && 'lone'].filter((name) => name !== false);

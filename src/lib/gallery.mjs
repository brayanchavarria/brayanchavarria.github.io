import { imageSize } from './image-size.mjs';
import focus from './photo-focus.json' with { type: 'json' };

/** Ancho de las miniaturas que genera `src/pages/thumbs/[...file].ts`. */
export const THUMB_WIDTH = 640;

/** @param {string} src "/images/a/b.webp" -> "/thumbs/a/b.webp" */
const thumbOf = (src) => src.replace(/^\/images\//, '/thumbs/');

// Altura del encuadre en %. 20 deja ver las caras en la mayoría de las fotos;
// las tomadas de más lejos tienen su propio valor en photo-focus.json.
const DEFAULT_FOCUS = 20;
/** @type {Record<string, number>} */
const focusOf = focus;

/**
 * Columnas en computadora: 1, 2 y 4 fotos van en dos; el resto, en tres.
 * @param {number} count
 */
export const galleryClasses = (count) => ['gallery', count === 3 || count > 4 ? 'three' : 'two'];

/** @param {{ src: string, alt: string }[]} photos */
export const galleryTiles = (photos) =>
  Promise.all(
    photos.map(async ({ src, alt }) => ({
      href: src,
      img: {
        src: thumbOf(src),
        alt,
        ...(await imageSize(src)),
        loading: /** @type {const} */ ('lazy'),
        decoding: /** @type {const} */ ('async'),
        style: `object-position:50% ${focusOf[src] ?? DEFAULT_FOCUS}%`,
      },
    })),
  );

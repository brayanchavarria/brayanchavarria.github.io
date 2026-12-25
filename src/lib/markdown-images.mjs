import { galleryRows, tileClasses } from './gallery.mjs';
import { imageSize } from './image-size.mjs';

/** @typedef {import('hast').Element} Element */

/**
 * La foto de un párrafo que solo contiene una foto de `public/images/`.
 * @param {import('hast').RootContent} node
 * @returns {{ src: string, alt: string } | undefined}
 */
function onlyPhoto(node) {
  if (node.type !== 'element' || node.tagName !== 'p' || node.children.length !== 1) return;
  const [img] = node.children;
  if (img?.type !== 'element' || img.tagName !== 'img') return;
  const { src, alt } = img.properties;
  if (typeof src !== 'string' || !src.startsWith('/images/')) return;
  return { src, alt: String(alt ?? '') };
}

/**
 * @param {string} tagName
 * @param {import('hast').Properties} properties
 * @param {Element[]} children
 * @returns {Element}
 */
const element = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });

/** @param {{ src: string, alt: string }[]} photos */
async function gallery(photos) {
  const rows = await galleryRows(photos);
  return element(
    'div',
    { className: ['gallery'] },
    rows.map(({ tiles, units }) =>
      element(
        'div',
        { className: ['gallery-row'], style: `--units:${units}` },
        tiles.map((tile) => {
          const { srcset, ...img } = tile.img;
          return element('a', { className: tileClasses(tile), href: tile.href }, [
            element('img', { ...img, srcSet: srcset }),
          ]);
        }),
      ),
    ),
  );
}

/**
 * Fotos escritas dentro de los .md. Las seguidas se agrupan en una galería y
 * las que acompañan a un texto cargan de forma diferida, con su espacio reservado.
 * Si una foto no existe en `public/`, la construcción se detiene.
 * @type {import('satteri').HastPluginDefinition}
 */
export const photoGalleries = {
  name: 'photo-galleries',
  async before(root, ctx) {
    /** @type {{ node: import('hast').RootContent, photo: { src: string, alt: string } }[]} */
    let run = [];
    const flush = async () => {
      const [first, ...rest] = run;
      if (!first) return;
      const photos = run.map(({ photo }) => photo);
      run = [];
      ctx.replaceNode(first.node, await gallery(photos));
      for (const { node } of rest) ctx.removeNode(node);
    };

    for (const node of root.children) {
      if (node.type === 'text' && node.value.trim() === '') continue;
      const photo = onlyPhoto(/** @type {import('hast').RootContent} */ (node));
      if (photo) run.push({ node: /** @type {import('hast').RootContent} */ (node), photo });
      else await flush();
    }
    await flush();
  },
  element: {
    filter: ['img'],
    async visit(node, ctx) {
      const src = node.properties?.src;
      if (typeof src !== 'string' || !src.startsWith('/images/')) return;
      const { width, height } = await imageSize(src);
      ctx.setProperty(node, 'width', width);
      ctx.setProperty(node, 'height', height);
      ctx.setProperty(node, 'loading', 'lazy');
      ctx.setProperty(node, 'decoding', 'async');
    },
  },
};

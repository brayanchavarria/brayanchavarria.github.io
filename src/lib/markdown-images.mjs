import { galleryClasses, galleryTiles } from './gallery.mjs';
import { imageSize } from './image-size.mjs';

/** @typedef {import('hast').Element} Element */
/** @typedef {{ src: string, alt: string, full: boolean }} Photo */

/**
 * La foto de un párrafo que solo contiene una foto de `public/images/`.
 * @param {import('hast').RootContent} node
 * @returns {Photo | undefined}
 */
function onlyPhoto(node) {
  if (node.type !== 'element' || node.tagName !== 'p' || node.children.length !== 1) return;
  const [img] = node.children;
  if (img?.type !== 'element' || img.tagName !== 'img') return;
  const { src, alt, title } = img.properties;
  if (typeof src !== 'string' || !src.startsWith('/images/')) return;
  // ![texto](/images/foto.webp "ancho-completo"): una foto sola, tan ancha como el texto.
  return { src, alt: String(alt ?? ''), full: title === 'ancho-completo' };
}

/**
 * @param {string} tagName
 * @param {import('hast').Properties} properties
 * @param {Element[]} children
 * @returns {Element}
 */
const element = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });

/** @param {Photo[]} photos */
async function gallery(photos) {
  const full = photos.length === 1 && photos[0]?.full;
  const tiles = await galleryTiles(photos);
  return element(
    'div',
    { className: full ? ['gallery', 'full'] : galleryClasses(photos.length) },
    tiles.map(({ href, img }) => element('a', { className: ['photo'], href }, [
        // A todo el ancho, la miniatura se vería borrosa.
        element('img', full ? { ...img, src: href } : img),
      ])),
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
    /** @type {{ node: import('hast').RootContent, photo: Photo }[]} */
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

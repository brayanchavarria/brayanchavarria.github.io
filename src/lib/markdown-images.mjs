import { imageSize } from './image-size.mjs';

/**
 * Fotos escritas dentro de los .md: carga diferida y espacio reservado.
 * Si una foto no existe en `public/`, la construcción se detiene.
 * @type {import('satteri').HastPluginDefinition}
 */
export const publicImages = {
  name: 'public-images',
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

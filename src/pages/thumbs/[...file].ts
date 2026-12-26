// Miniaturas para las galerías, creadas al construir el sitio a partir de public/images/.
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { THUMB_WIDTH } from '../../lib/gallery.mjs';

const root = path.join(process.cwd(), 'public', 'images');
const folders = ['education', 'experiences', 'research'];

export async function getStaticPaths() {
  const files = await Promise.all(
    folders.map(async (folder) => {
      const names = await readdir(path.join(root, folder), { recursive: true });
      return names.filter((name) => name.endsWith('.webp')).map((name) => `${folder}/${name.replaceAll('\\', '/')}`);
    }),
  );
  return files.flat().map((file) => ({ params: { file } }));
}

export const GET: APIRoute = async ({ params }) => {
  const image = await sharp(path.join(root, params.file!))
    .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toBuffer();
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/webp' } });
};

import type { Lang } from '../lib/content';

const es = {
  siteName: 'Brayan Chavarría',
  skip: 'Ir al contenido',
  draft: 'Borrador',
  draftNote: 'Solo se ve en local, no se publica',
  experiences: 'Experiencias',
  research: 'Investigación',
  authors: 'Autores',
  organization: 'Organización',
  institution: 'Institución',
  location: 'Lugar',
  role: 'Rol',
  period: 'Periodo',
  recognition: 'Reconocimiento',
  gallery: 'Galería',
};

// Los textos en inglés se añadirán cuando estén revisados.
const ui: Partial<Record<Lang, typeof es>> = { es };

export const t = (lang: Lang) => ui[lang] ?? es;

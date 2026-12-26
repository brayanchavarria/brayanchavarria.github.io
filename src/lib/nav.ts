import { t } from '../i18n/ui';
import { getEducation, getEntries, type Lang } from './content';

export interface NavItem {
  label: string;
  /** Sin ruta: la sección todavía no tiene contenido. */
  href?: string;
}

/** Menú superior. En el sitio publicado solo salen las secciones con contenido. */
export async function getNav(lang: Lang): Promise<NavItem[]> {
  const { nav } = t(lang);
  const has = {
    profile: (await getEntries('profile', lang)).length > 0,
    education: (await getEducation('main', lang)).length > 0,
    highlights: (await getHighlights(lang)).length > 0,
    research: (await getEntries('research', lang)).length > 0,
  };
  const items: NavItem[] = [
    { label: nav.home, href: '/' },
    { label: nav.about, href: has.profile ? '/sobre-mi/' : undefined },
    { label: nav.education, href: has.education ? '/formacion/' : undefined },
    { label: nav.highlights, href: has.highlights ? '/trayectoria/' : undefined },
    { label: nav.research, href: has.research ? '/investigacion/' : undefined },
    { label: nav.projects },
    { label: nav.blog },
    { label: nav.contact, href: '/contacto/' },
  ];
  return items.filter((item) => import.meta.env.DEV || item.href);
}

/** Entradas de «Trayectoria destacada», de la más reciente a la más antigua. */
export async function getHighlights(lang: Lang) {
  const entries = await getEntries('experiences', lang);
  return entries.filter((entry) => entry.data.highlight).sort((a, b) => b.data.year - a.data.year);
}

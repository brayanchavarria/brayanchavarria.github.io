import type { Lang } from '../lib/content';

const es = {
  siteName: 'Brayan Chavarría',
  skip: 'Ir al contenido',
  menu: 'Menú',
  mainNav: 'Navegación principal',
  soon: 'Sección en preparación',
  draft: 'Borrador',
  draftNote: 'Solo se ve en local, no se publica',
  authors: 'Autores',
  organization: 'Organización',
  institution: 'Institución',
  location: 'Lugar',
  role: 'Rol',
  period: 'Periodo',
  recognition: 'Reconocimiento',
  studyFacts: 'Datos del estudio',
  methodology: 'Metodología',
  instrument: 'Instrumento',
  population: 'Población',
  sample: 'Muestra',
  presentation: 'Presentación ante el jurado',
  participants: (count: number) => `${count} participantes`,
  gallery: 'Galería',
  contents: 'En esta página',
  viewer: {
    label: 'Visor de fotos',
    close: 'Cerrar',
    previous: 'Foto anterior',
    next: 'Foto siguiente',
  },
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    education: 'Formación',
    highlights: 'Trayectoria',
    research: 'Investigación',
    projects: 'Proyectos',
    blog: 'Blog',
    contact: 'Contacto',
  },
  // Datos públicos aprobados por Brayan el 2026-12-25. Sin teléfono ni dirección.
  contact: {
    invitation:
      'Escríbeme si tienes una oportunidad académica, un proyecto tecnológico o una idea en la que podamos colaborar. Con gusto te leo.',
    email: 'Correo',
    address: 'brayanchavarriaromero@gmail.com',
    copy: 'Copiar correo',
    copied: 'Correo copiado',
    copyFailed: 'No se pudo copiar. Selecciona el correo y cópialo a mano.',
    profiles: [
      { name: 'LinkedIn', url: 'https://www.linkedin.com/in/brayanchavarria' },
    ],
  },
  education: {
    main: 'Educación principal',
    programs: 'Programas, cursos y certificaciones',
  },
  highlightsTitle: 'Trayectoria destacada',
  home: {
    greeting: 'Hola, soy Brayan',
    degree: 'Ingeniería en Sistemas y Redes Informáticas',
    field: 'Ciberseguridad',
    primary: 'Ver portafolio',
    secondary: 'Saber más',
    tags: {
      place: 'El Salvador',
      schools: 'UGB | ESIT',
      community: 'Tecnología & Comunidad',
      service: 'Trayectoria & Servicio',
    },
    // Banda y tarjetas: textos definidos por Brayan el 2026-12-25.
    pause: 'Pausar movimiento',
    play: 'Reanudar movimiento',
    band: [
      'Ingeniería en Sistemas',
      'Ciberseguridad',
      'Investigación',
      'Diseño Gráfico',
      'Voluntariado',
      'Servicio Comunitario',
      'SUSI 2026',
      'AIESEC en El Salvador',
      'UGB',
      'ESIT',
      'Liderazgo Juvenil',
    ],
    cardsKicker: 'Trayectoria destacada & Proyectos',
    cardsTitle: 'Lo que hago',
    cards: [
      {
        icon: 'code',
        kicker: 'Tecnología & Redes',
        title: 'Desarrollo & Ciberseguridad',
        text: 'Estudio Ingeniería en Sistemas y Redes Informáticas en la UGB y me formo en ciberseguridad en ESIT. Me interesa explorar la programación, el desarrollo web y el hardware.',
      },
      {
        icon: 'books',
        kicker: 'Investigación & Impacto',
        title: 'Investigación Académica',
        text: 'Con mi equipo estudié la salud mental en Sesori, el lugar de donde vengo. Obtuvimos el segundo lugar en el CIE-UGB y presentamos el estudio en Honduras.',
        section: 'research',
        link: 'Ver investigación',
      },
      {
        icon: 'people',
        kicker: 'Liderazgo & Servicio',
        title: 'Liderazgo Comunitario',
        text: 'Representé a El Salvador en SUSI 2026, participo en AIESEC y hago voluntariado. Cada experiencia me deja algo: para mí, todo suma.',
        section: 'highlights',
        link: 'Ver trayectoria',
      },
    ],
    aboutTitle: '¿Quién es Brayan Chavarría?',
    // A partir del primer párrafo aprobado de «Sobre mí».
    aboutText: (age: number) =>
      `Tengo ${age} años y soy originario de Sesori, El Salvador, un lugar al que le tengo mucho cariño y que forma parte importante de quien soy.`,
    trajectory: 'Trayectoria',
    cv: 'Descargar CV',
  },
};

// Los textos en inglés se añadirán cuando estén revisados.
const ui: Partial<Record<Lang, typeof es>> = { es };

export const t = (lang: Lang) => ui[lang] ?? es;

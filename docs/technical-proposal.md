# Propuesta técnica - Astro y GitHub Pages

Estado: **aprobada por Brayan el 2026-12-25**. Etapa 1 (base) implementada en local. Etapa 2 (portada) construida, en revisión final. Las demás, pendientes.
Cada etapa empieza solo con la aprobación de Brayan.

> Los colores de este documento son los de la paleta anterior. La vigente está en `BRAND_GUIDELINES.md` (cambio del 2026-12-25).

## 1. Versiones y dependencias

Versiones consultadas en npm el 2026-12-25. Se volverán a comprobar el día de la instalación.

| Paquete | Versión | Para qué | Tipo |
|---|---|---|---|
| `astro` | 7.5.3 | Genera el sitio estático | Dependencia |
| `@astrojs/sitemap` | 3.7.8 | Crea el mapa del sitio para buscadores | Dependencia |
| `@astrojs/check` | 0.9.12 | Revisa tipos en archivos `.astro` | Solo desarrollo |
| `typescript` | 6.0.3 | Lo necesita `@astrojs/check` | Solo desarrollo |

- **Node:** Astro 7 pide 22.23.4 o superior. Este equipo tiene 24.22.0, así que cumple.
- **TypeScript 6 y no 7:** la última versión es la 7.1.2, pero `@astrojs/check` solo admite la 5 o la 6.
- **No se añade:** Tailwind, MDX, React ni otra librería de interfaz, librerías de animación, analítica o CMS.

## 2. Estructura de carpetas

Lo marcado con `+` es nuevo. Lo demás ya existe y se queda donde está.

```text
brayanchavarria.github.io/
+ astro.config.mjs          configuración del sitio, idiomas y fuentes
+ package.json
+ package-lock.json
+ tsconfig.json
+ .gitignore                excluye node_modules/, dist/ y .astro/
├── .github/workflows/
+   └── deploy.yml          construcción y publicación
├── public/
│   ├── images/             fotos actuales, sin mover
│   ├── documents/cv/       CV descargable
+   └── favicon.svg
├── src/
+   ├── content.config.ts   colecciones y validación de los .md
│   ├── content/            textos actuales, sin mover
│   │   ├── profile/ experiences/ research/ projects/ blog/
│   ├── components/
+   │   ├── Header.astro  Footer.astro  LanguageLink.astro
+   │   ├── home/           Hero, Ticker, Highlights, AboutBand
+   │   └── content/        EntryCard, EntryHeader, Gallery
│   ├── layouts/
+   │   ├── BaseLayout.astro
+   │   └── EntryLayout.astro
│   ├── pages/
+   │   ├── index.astro  formacion.astro  contacto.astro  404.astro
+   │   ├── sobre-mi/  trayectoria/    una página cada una
+   │   ├── investigacion/  listado y [slug].astro
+   │   ├── experiencias/   [slug].astro
+   │   ├── proyectos/      listado y [slug].astro
+   │   ├── blog/           listado y [slug].astro
│   │   └── en/             mismas rutas, cuando haya traducciones
│   ├── styles/
+   │   ├── tokens.css      paleta, tipografía y espacios
+   │   └── global.css
│   └── i18n/
+       └── ui.ts           textos del menú y botones en ES y EN
└── docs/
```

### Menú y rutas

| Menú | Ruta | Al inicio |
|---|---|---|
| Inicio | `/` | Portada |
| Sobre mí | `/sobre-mi/` | Lista con el texto actual |
| Formación | `/formacion/` | Falta aprobar su contenido |
| Trayectoria | `/trayectoria/` | SUSI 2026 y UPNFM 2025 |
| Investigación | `/investigacion/` | Estudio de Sesori |
| Proyectos | `/proyectos/` | Sin entradas |
| Blog | `/blog/` | Sin entradas |
| Contacto | `/contacto/` | Lista (2026-12-25): correo, LinkedIn, GitHub y CV |

Las rutas en español se definieron el 2026-12-25, a partir de `/sobre-mi/`. En local, el menú muestra las ocho secciones y deja en gris las que aún no tienen contenido. En el sitio publicado solo salen las que lo tengan. En celular se convierte en un menú desplegable.

## 3. Integración de los archivos `.md`

1. **Colecciones.** `src/content.config.ts` define una por carpeta con el cargador `glob()`. El patrón `**/[^_]*.md` deja fuera las plantillas.
2. **Validación.** Cada colección declara sus campos. Si falta un título o una fecha tiene otro formato, la construcción se detiene y señala el archivo.
3. **Idioma.** Sale del campo `lang`. `translationKey` une cada texto con su traducción, y el enlace a la otra versión aparece solo si existe y está revisada.
4. **Trayectoria.** Reúne las entradas con `highlight: true`, sin duplicar archivos.
5. **Datos internos.** `approval`, `source` y `evidence` se validan, pero ninguna plantilla los muestra.
6. **Puntuación.** Astro convierte por defecto dos guiones seguidos en un guion largo. Se desactivará con `smartPunctuation: false`.

Ejemplo ilustrativo:

```ts
const research = defineCollection({
  loader: glob({ base: './src/content/research', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    draft: z.boolean(),
    lang: z.enum(['es', 'en']),
    translationKey: z.string(),
  }),
});
```

### Borradores

- En tu computadora los borradores se ven, con una etiqueta «Borrador».
- En el sitio publicado no se genera su página ni aparecen en listas.
- Hoy las cuatro entradas tienen `draft: true`, también `sobre-mi.md`, de donde salen los textos de la portada. Antes de la primera publicación hay que decidir cuáles pasan a `draft: false`.

### Fotografías

- Se quedan en `public/images/`, con las rutas actuales. Astro no procesa esa carpeta, pero las fotos ya están en WebP y sin metadatos.
- SUSI 2026 tiene 74 fotos en el texto y su carpeta pesa unos 16 MB. Se cargarán a medida que la persona baja por la página, con el espacio reservado para que el texto no salte.
- Si en celular resulta lenta, la alternativa es mover las fotos a `src/` para que Astro genere varios tamaños. Eso cambia las rutas en los textos, así que se consultaría antes.

## 4. Portada

| Bloque | Contenido | Fuente |
|---|---|---|
| **Hero** | Retrato sin fondo sobre una forma Muted Sand con líneas Sage, etiquetas flotantes, nombre, carrera y botones | `sobre-mi.md`: `portrait` y `shortBio` |
| **Banda arena** | Áreas y experiencias en movimiento lento, inclinada como en la referencia | `src/i18n/ui.ts` |
| **Tres tarjetas** | Trayectoria destacada & Proyectos: Desarrollo & Ciberseguridad, Investigación Académica, Liderazgo Comunitario | Textos por aprobar |
| **Bloque verde** | Foto circular, frase de cierre, 21 años, 7.º ciclo, 2023-2027 y «Descargar CV» | `sobre-mi.md`: `homePhoto`, `homeFacts`, `closingQuote` y `cv` |

Las formas y los fondos se hacen con CSS y SVG. El movimiento se detiene si la persona pidió menos animaciones en su dispositivo, y la banda se podrá pausar.

### Color y contraste

El texto normal necesita al menos 4.5:1. Valores calculados con la paleta:

| Texto sobre fondo | Contraste | Uso |
|---|---|---|
| Charcoal sobre Ivory | 12.85 | Texto principal |
| Forest sobre Ivory | 10.93 | Títulos y enlaces |
| Charcoal sobre Sand | 8.61 | Banda arena |
| Sand sobre Forest | 7.32 | Datos del bloque verde |
| Sage sobre Forest | 3.46 | Solo líneas y texto grande |
| Sage sobre Ivory | 3.16 | Solo líneas y texto grande |
| Sand sobre Ivory | 1.49 | Solo decoración |

**Cambio respecto a la referencia:** allí la carrera aparece en un dorado que no está en la paleta, y Sand sobre Ivory no se lee bien. Propongo ponerla en Forest Green con un subrayado Sand.

### Tipografía

- **Títulos:** Playfair Display, cercana a la serif de la referencia.
- **Texto:** Source Sans 3.
- La función de fuentes de Astro las descarga al construir y las sirve desde el propio sitio, sin llamadas a Google en cada visita.

## 5. Publicación en GitHub Pages

- **Dirección:** `site: 'https://brayanchavarria.github.io'`. No hace falta `base`, porque el repositorio tiene el nombre especial de usuario.
- **Idiomas:** español en `/` e inglés en `/en/`, con `prefixDefaultLocale: false`.
- **Flujo:** la acción oficial `withastro/action@v6` construye y `actions/deploy-pages@v5` publica.
- **Publicación manual al principio:** el ejemplo oficial publica con cada push a `main`. Propongo empezar solo con el botón manual (`workflow_dispatch`), para que un push no publique nada sin decidirlo.
- **Límites:** GitHub admite sitios de hasta 1 GB. Las imágenes ocupan hoy unos 18 MB.

### Estado actual: ya hay una página pública

Comprobado el 2026-12-25: GitHub Pages está activo y convierte los `.md` del repositorio en páginas. Se pueden abrir los borradores (`/src/content/profile/es/sobre-mi.html`, entre otros) y documentos internos como `/CONTENT_GAPS.html`. `draft: true` no lo impide, porque esa regla solo la aplicará Astro.

- **Para ocultarlas ya:** despublicar el sitio en *Settings > Pages*.
- **Al publicar con Astro:** elegir *GitHub Actions* como origen en esa misma pantalla.
- Los archivos seguirán visibles en el repositorio, porque es público.

## 6. Etapas

| Etapa | Qué incluye | Qué se revisa |
|---|---|---|
| 1. Base | Instalación, configuración y colecciones | Que las cuatro entradas pasen la validación |
| 2. Portada | Hero, banda, tarjetas y bloque verde | Diseño en celular y escritorio |
| 3. Páginas | Sobre mí, Trayectoria, Investigación y entradas, con diseño editorial | Lectura, galerías y enlaces |
| 4. Resto | Formación, Contacto, 404 y buscadores | Textos aprobados |
| 5. Publicación | Flujo de GitHub y elección de entradas públicas | Revisión final |
| 6. Inglés | Rutas `/en/` | Traducciones revisadas |

### Requisitos de la etapa 3 (Brayan, 2026-12-25)

- Diseño editorial cuidado en las páginas internas, sobre todo en SUSI 2026.
- Galerías en cuadrícula, con proporciones uniformes y tamaños controlados. Ninguna foto gigante ni apilada sin formato.
- Todo debe funcionar bien en computadora y en celular.

Cada etapa termina con construcción, revisión de tipos y commit local. El push siempre espera permiso.

## 7. Fuentes oficiales

- Publicar en GitHub Pages: https://docs.astro.build/en/guides/deploy/github/
- Colecciones de contenido: https://docs.astro.build/en/guides/content-collections/
- Markdown: https://docs.astro.build/en/guides/markdown-content/
- Imágenes: https://docs.astro.build/en/guides/images/
- Idiomas: https://docs.astro.build/en/guides/internationalization/
- Fuentes: https://docs.astro.build/en/guides/fonts/
- Cambios de Astro 7: https://docs.astro.build/en/guides/upgrade-to/v7/
- Límites de GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

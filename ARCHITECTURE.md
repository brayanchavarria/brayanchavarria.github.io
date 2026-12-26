# Architecture - Brayan Chavarría Portfolio

## Objetivo
Sitio estático, bilingüe y basado en contenido, mantenido en GitHub y publicado mediante GitHub Pages. No requiere inicialmente base de datos ni servidor propio.

## Stack propuesto
- Astro: framework y generación estática.
- TypeScript: tipado y lógica cuando se necesite.
- CSS propio: variables CSS para la paleta del sitio (`BRAND_GUIDELINES.md`) y estilos por componente. Sin Tailwind CSS (decisión del 2026-12-24).
- Markdown (sin MDX): perfil, proyectos, experiencias, investigaciones y blog.
- GitHub: código, historial y recursos públicos.
- GitHub Pages: alojamiento estático.
- Claude Code: apoyo de planificación, implementación y pruebas.

Verificar versiones y documentación oficial vigente antes de instalar o configurar.

## Idiomas y rutas
- Español: `/`
- Inglés: `/en/`
Las traducciones deben ser equivalentes y revisadas. Si una traducción no existe, no mostrar un enlace roto.

## Mapa del sitio
1. Inicio
2. Sobre mí
3. Trayectoria destacada
4. Proyectos
5. Investigación
6. Experiencias
7. Blog
8. Contacto

**Menú superior** (decisión del 2026-12-25): Inicio · Sobre mí · Formación · Trayectoria · Investigación · Proyectos · Blog · Contacto. «Trayectoria» enlaza a «Trayectoria destacada». «Formación» es una página nueva. «Experiencias» sigue en el mapa, pero no aparece en el menú.

**Trayectoria destacada** (decisión del 2026-12-24): sección propia de la navegación principal, nombre de lo que antes se pensaba como «experiencias internacionales». Agrupará SUSI 2026, la Feria Interuniversitaria Internacional Expociencia 2025 en la Universidad Pedagógica Nacional Francisco Morazán (UPNFM, Honduras) y futuras participaciones.
- En la barra superior puede mostrarse abreviada como **«Trayectoria»** para cuidar el espacio; el título de la sección y de la página sigue siendo **«Trayectoria destacada»**.
- Las entradas pueden vivir en sus colecciones de origen (`experiences`, `research`) y enlazarse desde esta sección, sin duplicar contenido.

Rutas en español (2026-12-25): `/sobre-mi/`, `/formacion/`, `/trayectoria/`, `/investigacion/`, `/proyectos/`, `/blog/`, `/contacto/` y las entradas en `/experiencias/[slug]/` e `/investigacion/[slug]/`. Las rutas en inglés, bajo `/en/`, se definirán con las traducciones.

## Contenido
Colecciones: `projects`, `research`, `experiences`, `blog`.

Campos comunes sugeridos: `title`, `description`, `date/year`, `category`, `featured`, `draft`, `lang`, `translationKey`, `cover`, `alt`.

Campos específicos: proyectos (`technologies`, `role`, `links`); investigación (`methodology`, `sampleSize`, `results`, `recognition`, `documents`); experiencias (`organization`, `location`, `role`, `period`); blog (`tags`).

No completar datos desconocidos por inferencia. Mantener contenido incompleto como borrador.

## Estructura objetivo

```text
brayanchavarria.github.io/
├── public/
│   ├── images/{profile,projects,research,experiences}/
│   └── documents/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── content/{projects,research,experiences,blog}/
│   ├── pages/
│   │   ├── index.astro
│   │   └── en/
│   ├── styles/
│   └── i18n/
├── .github/workflows/
├── README.md
├── BRAND_GUIDELINES.md
├── ARCHITECTURE.md
├── CONTENT_INVENTORY.md
└── CLAUDE.md
```

Claude puede ajustar esta estructura a las convenciones de la versión de Astro instalada, explicando los cambios.

## Imágenes y documentos
El usuario eligió GitHub como almacenamiento de los recursos del sitio.
- GitHub contendrá solo recursos destinados a publicación.
- Conservar copia de seguridad de originales de alta resolución fuera del repositorio.
- Optimizar imágenes; evitar duplicados y archivos pesados.
- No añadir Git LFS sin evaluar necesidad y límites.
- GitHub Pages y los recursos de un repositorio público no son almacenamiento privado.
- No subir secretos, credenciales, documentos de identidad, datos privados ni bases de datos personales.
- Revisar documentos descargables para retirar metadatos sensibles.

## Despliegue
Objetivo: `https://brayanchavarria.github.io`.
1. Confirmar nombre de usuario/repositorio.
2. Verificar documentación vigente de Astro y GitHub Pages.
3. Configurar `site` y `base`.
4. Crear workflow de GitHub Actions.
5. Ejecutar build local y revisar rutas, idiomas e imágenes.
6. Publicar solo con aprobación del usuario.
No afirmar que está desplegado hasta verificarlo.

## Calidad
Antes de publicar: build, enlaces, rutas ES/EN, imágenes, texto alternativo, móvil/escritorio, accesibilidad, SEO y ausencia de borradores o datos privados.

## Fuera del alcance inicial
Sin login, base de datos, comentarios, CMS externo, backend ni analítica invasiva hasta que exista una necesidad concreta.

# Naming Conventions - Fotografías, documentos y contenido

Convención única para todos los recursos del portafolio. Complementa la sección *Imágenes* de `BRAND_GUIDELINES.md` y los ejemplos que allí aparecen.

## 1. Reglas generales (aplican a todo)

| Regla | Correcto | Incorrecto |
|---|---|---|
| Solo minúsculas | `cover.webp` | `Cover.webp` |
| Palabras separadas por guion medio | `amherst-campus.webp` | `amherst_campus.webp`, `amherst campus.webp` |
| Sin tildes, ñ ni símbolos | `programa-oportunidades-fgk` | `programa-oportunidades-fgk-ñ`, `chavarría` |
| Sin espacios ni paréntesis | `gallery-01.webp` | `IMG_2034 (1).jpg` |
| Números con dos dígitos | `gallery-01`, `gallery-02` | `gallery-1` |
| Nombres descriptivos y cortos (máx. ~40 caracteres) | `presentation.webp` | `foto-final-final-v3.webp` |
| Sin nombres de terceros ni de menores en el archivo | `activity-01.webp` | `taller-con-juan-perez.webp` |

**Idioma de los nombres de archivo y carpetas:** inglés, siguiendo los ejemplos de `BRAND_GUIDELINES.md`. Así un mismo recurso sirve para la versión española (`/`) y la inglesa (`/en/`) sin duplicarse.

## 2. Slugs (identificadores de cada experiencia, proyecto o investigación)

- Formato: `nombre-corto` o `nombre-corto-AAAA` cuando el año ayude a distinguir.
- El mismo slug se usa en: carpeta de imágenes, carpeta de documentos, nombre del archivo Markdown y campo `translationKey`.
- Los slugs actuales son **provisionales** (se basan en `CONTENT_INVENTORY.md`) y pueden cambiar cuando confirmes nombres oficiales:

| Sección | Slug provisional | Pendiente de confirmar |
|---|---|---|
| Experiencias | `susi-2026` | Confirmado: SUSI 2026, Institute for Training and Development (ITD) |
| Experiencias | `aiesec` | Si se separa por rol o periodo |
| Experiencias | `programa-oportunidades-fgk` | Nombre oficial |
| Experiencias | `aflatoun` | Si se separa 2024 / 2025 |
| Experiencias | `save-the-children` | Nombre del programa |
| Experiencias | `semillero-ugb` | Nombre oficial |
| Experiencias | `upnfm-2025` | Nombre completo de la universidad (Trayectoria destacada) |
| Investigación | `mental-health-sesori-2025` | Antes `health-study-2025`; título confirmado (ver entrada de investigación) |
| Investigación | `psychology-support-sesori-2026` | Antes `psychology-study-2026`; título confirmado |
| Proyectos | `chibi-animation` | Nombre real del proyecto |

## 3. Fotografías

### Ruta

```text
public/images/{seccion}/{slug}/{descriptor}-{NN}.{ext}
```

- `{seccion}`: `profile`, `experiences`, `research`, `projects`, `blog`, `site`.
- `profile/` y `site/` no llevan subcarpeta de slug.
- Las fotos de la página «Sobre mí» van en `profile/` con el prefijo `about-` (p. ej. `profile/about-sesori.webp`).
- Si una foto ya existe en otra sección (p. ej. SUSI), se **reutiliza su ruta**; no se duplica el archivo.

### Descriptores reservados

| Descriptor | Uso | Ejemplo |
|---|---|---|
| `cover` | Imagen principal de la tarjeta y cabecera. Una por slug. | `experiences/susi-2026/cover.webp` |
| `gallery-NN` | Galería ordenada | `experiences/aflatoun/gallery-01.webp` |
| `activity-NN` | Actividades (voluntariado, talleres) | `experiences/save-the-children/activity-01.webp` |
| `presentation` | Exposición o ponencia | `research/mental-health-sesori-2025/presentation.webp` |
| `poster` | Póster o cartel académico | `research/mental-health-sesori-2025/poster.webp` |
| `diploma` | Diploma o constancia (solo con permiso de publicación) | `experiences/upnfm-2025/diploma.webp` |
| `award` | Fotografía de reconocimiento | `research/psychology-support-sesori-2026/award.webp` |
| `screenshot-NN` | Capturas de proyectos digitales | `projects/chibi-animation/screenshot-01.webp` |
| `{lugar}` | Lugar concreto, cuando aporte contexto | `experiences/susi-2026/amherst-college.webp` |

### Formato y peso

- Formato preferido: **WebP** (AVIF opcional). JPG solo si WebP no es viable. PNG solo para gráficos con transparencia.
- Ancho máximo recomendado: 1600 px para galería; 2000 px para `cover` y retratos.
- Peso orientativo: < 300 KB por imagen (portada hasta ~400 KB).
- Eliminar metadatos EXIF (ubicación GPS, dispositivo) antes de subir.
- Los originales en alta resolución se guardan **fuera del repositorio** (copia de seguridad personal).

## 4. Documentos descargables

### Ruta

```text
public/documents/{tipo}/{slug}-{documento}-{lang}.pdf
```

| Tipo | Ejemplo |
|---|---|
| `cv` | `cv/brayan-chavarria-cv-es.pdf`, `cv/brayan-chavarria-cv-en.pdf` |
| `research` | `research/mental-health-sesori-2025-poster-es.pdf`, `research/psychology-support-sesori-2026-brochure-es.pdf` |

- `{lang}`: `es` o `en`. Omitir solo si el documento no depende del idioma.
- Antes de publicar: revisar metadatos del PDF (autor, ruta local, comentarios) y retirar datos privados.
- **No subir:** documentos de identidad, bases de datos, respuestas individuales de encuestas, certificados con datos personales sensibles, credenciales.

## 5. Archivos de contenido (Markdown)

```text
src/content/{coleccion}/{lang}/{slug}.md
```

- Ejemplo: `src/content/experiences/es/susi-2026.md` y `src/content/experiences/en/susi-2026.md`.
- Ambos archivos comparten `translationKey: "susi-2026"`.
- Archivos que empiezan con `_` (plantillas) no se publican.

## 6. Texto alternativo (alt)

- Describir objetivamente lo que se ve, no interpretarlo.
- No identificar por nombre a terceros sin su permiso.
- Redactar en español y en inglés; registrar ambos en `IMAGE_MANIFEST.md`.

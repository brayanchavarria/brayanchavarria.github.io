# Colecciones de contenido

Este directorio guarda el contenido redactado y aprobado por Brayan. Las colecciones y la validación de sus campos están en `src/content.config.ts`.

## Estructura

```text
src/content/
├── experiences/
│   ├── _TEMPLATE.md              ← plantilla inicial original (se conserva)
│   ├── _TEMPLATE_EXPERIENCE.md   ← plantilla completa
│   ├── es/                       ← entradas en español (fuente)
│   └── en/                       ← traducciones revisadas
├── projects/
│   ├── _TEMPLATE_PROJECT.md
│   ├── es/
│   └── en/
├── research/
│   ├── _TEMPLATE_RESEARCH.md
│   ├── es/
│   └── en/
├── blog/
│   ├── _TEMPLATE_POST.md
│   ├── es/
│   └── en/
├── education/                    ← «Formación»: un archivo por elemento
│   └── es/                       ← section "main": tarjeta y página; "program": fila de la segunda lista
└── profile/                      ← páginas de perfil (no son listados)
    ├── es/
    │   └── sobre-mi.md           ← biografía original de Brayan (borrador)
    └── en/                       ← traducción pendiente
```

> La colección `profile` se añadió el 2026-12-18 para la biografía «Sobre mí». No figura en la lista original de `ARCHITECTURE.md` (`projects`, `research`, `experiences`, `blog`); es una ampliación para separar el texto biográfico del código de las páginas.

## Cómo agregar una entrada

1. Copiar la plantilla de la colección dentro de `es/` con el nombre `{slug}.md` (ver `NAMING_CONVENTIONS.md`).
2. Completar **solo** los datos confirmados. Lo desconocido queda vacío (`""`, `null` o `[]`) - nunca se rellena por suposición.
3. Mantener `draft: true` hasta que Brayan apruebe el texto, los datos y las imágenes.
4. Después de aprobar el español, crear la versión `en/{slug}.md` con el mismo `translationKey`.
5. Registrar las imágenes usadas en `IMAGE_MANIFEST.md`.

## Reglas de publicación

- `draft: true` → se ve en local con la etiqueta «Borrador» y nunca se publica.
- Una página solo muestra enlace al otro idioma si existe la traducción equivalente y revisada.
- Plantillas (`_*.md`) se excluyen del sitio con el patrón `**/[^_]*.md` de `src/content.config.ts`.

## Campos comunes

| Campo | Tipo | Obligatorio para publicar | Notas |
|---|---|---|---|
| `title` | texto | Sí | Nombre oficial cuando exista |
| `description` | texto | Sí | 1-2 frases verificables |
| `year` / `period` | número / texto | Sí | Solo fechas confirmadas |
| `category` | texto | Sí | Nombre de la colección o subcategoría |
| `featured` | booleano | No | Destacar en inicio |
| `draft` | booleano | Sí | `true` hasta aprobación |
| `lang` | `es` \| `en` | Sí | |
| `translationKey` | texto | Sí | Igual al slug |
| `cover` | ruta | No | `/images/{seccion}/{slug}/cover.webp` |
| `coverAlt` | texto | Sí si hay `cover` | |
| `approval` | objeto | Sí | Control interno de revisión (no se muestra) |

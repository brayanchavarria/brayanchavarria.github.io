import { existsSync } from 'node:fs';
import path from 'node:path';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Los archivos que empiezan con "_" son plantillas y no se cargan.
const load = (name: string) => glob({ base: `./src/content/${name}`, pattern: '**/[^_]*.md' });

// En las plantillas, "" significa "sin dato".
const optionalText = z.string().optional().transform((value) => value || undefined);

const publicFile = z.string().refine((src) => existsSync(path.join(process.cwd(), 'public', src)), {
  error: 'El archivo no existe en public/',
});
const optionalFile = z.union([z.literal(''), publicFile]).optional().transform((value) => value || undefined);

const date = z.string().regex(/^\d{4}(-\d{2}){0,2}$/, 'Usar AAAA, AAAA-MM o AAAA-MM-DD, entre comillas');
const period = z.object({ start: date, end: z.union([z.literal(''), date]).optional() }).optional();
const gallery = z.array(z.object({ src: publicFile, alt: z.string().min(1) })).default([]);

// Para la tarjeta de los listados, cuando conviene otra foto o un texto más breve.
const card = z
  .object({ cover: publicFile, coverAlt: z.string().min(1), text: z.string().min(1) })
  .partial()
  .refine((value) => !value.cover || !!value.coverAlt, { error: 'La foto de la tarjeta necesita coverAlt' })
  .optional();

const common = {
  title: z.string().min(1),
  description: z.string(),
  category: z.string(),
  featured: z.boolean().default(false),
  draft: z.boolean(),
  lang: z.enum(['es', 'en']),
  translationKey: z.string().min(1),
  cover: optionalFile,
  coverAlt: optionalText,
  // Control interno: se valida, pero ninguna página lo muestra.
  approval: z.record(z.string(), z.boolean()),
  source: optionalText,
};

type Checked = { draft: boolean; description: string; cover?: string; coverAlt?: string };
const ready = (entry: Checked) => entry.draft || (entry.description !== '' && (!entry.cover || !!entry.coverAlt));
const readyMessage = { error: 'Para publicar hacen falta la descripción y el texto alternativo de la portada' };

const profile = defineCollection({
  loader: load('profile'),
  schema: z.object({
    ...common,
    shortBio: z.string().min(1),
    seoDescription: z.string().min(1),
    portrait: publicFile,
    portraitAlt: z.string().min(1),
    // Foto de «Sobre mí»; si falta, se usa `portrait`.
    aboutPhoto: optionalFile,
    aboutPhotoAlt: optionalText,
    homePhoto: publicFile,
    homePhotoAlt: z.string().min(1),
    homeFacts: z.object({ age: z.number().int(), ugbTerm: z.string(), trajectory: z.string() }),
    cv: optionalFile,
    closingQuote: z.string().min(1),
  }),
});

const education = defineCollection({
  loader: load('education'),
  schema: z
    .object({
      ...common,
      // "main": tarjeta y página propia; "program": fila en la segunda lista de «Formación».
      section: z.enum(['main', 'program']),
      order: z.number().int(),
      institution: optionalText,
      period,
      // Aclaración breve que sigue a las fechas, entre paréntesis.
      periodNote: optionalText,
      logo: optionalFile,
      gallery,
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    })
    .refine(ready, readyMessage),
});

const experiences = defineCollection({
  loader: load('experiences'),
  schema: z
    .object({
      ...common,
      card,
      subcategory: optionalText,
      highlight: z.boolean().default(false),
      organization: z.string(),
      location: optionalText,
      role: z.string(),
      participationType: optionalText,
      period,
      year: z.number().int(),
      relatedResearch: optionalText,
      gallery,
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    })
    .refine(ready, readyMessage),
});

const research = defineCollection({
  loader: load('research'),
  schema: z
    .object({
      ...common,
      card,
      field: optionalText,
      institution: optionalText,
      authors: z.array(z.string()).default([]),
      faculty: z.array(z.object({ name: z.string(), role: z.string() })).default([]),
      role: z.string(),
      year: z.number().int(),
      period,
      methodology: optionalText,
      instrument: optionalText,
      sampleSize: z.number().int().nullable().optional(),
      population: optionalText,
      results: z.array(z.string()).default([]),
      // Quién presentó el estudio ante el jurado, si conviene destacarlo.
      presentation: optionalText,
      presentedAt: z
        .array(
          z.object({
            event: z.string(),
            scope: optionalText,
            location: optionalText,
            related: optionalText,
          }),
        )
        .default([]),
      recognition: z
        .array(
          z.object({
            name: z.string(),
            event: z.string(),
            year: z.number().int(),
            evidence: optionalText, // interno
          }),
        )
        .default([]),
      documents: z.array(z.object({ label: z.string(), file: publicFile })).default([]),
      highlight: z.boolean().default(false),
      gallery,
    })
    .refine(ready, readyMessage),
});

const projects = defineCollection({
  loader: load('projects'),
  schema: z
    .object({
      ...common,
      subcategory: optionalText,
      context: optionalText,
      role: z.string(),
      individualContribution: optionalText,
      team: z.boolean().default(false),
      technologies: z.array(z.string()).default([]),
      year: z.number().int(),
      status: optionalText,
      gallery,
      links: z.object({ repository: optionalText, demo: optionalText, video: optionalText }).optional(),
    })
    .refine(ready, readyMessage),
});

const blog = defineCollection({
  loader: load('blog'),
  schema: z
    .object({
      ...common,
      tags: z.array(z.string()).default([]),
      pubDate: date,
      updatedDate: optionalText,
    })
    .refine(ready, readyMessage),
});

export const collections = { profile, education, experiences, research, projects, blog };

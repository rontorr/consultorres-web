import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Cada colección tiene una carpeta por idioma: src/content/<colección>/es/*.md y /en/*.md */

const iconName = z.string().default('check');

/** Plataformas TorrDesk: una página de detalle por archivo. El nombre del archivo es la URL. */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    description: z.string(),
    order: z.number(),
    icon: iconName,
    eyebrow: z.string(),
    headline: z.string(),
    lead: z.string(),
    cardText: z.string(),
    problems: z.array(z.string()).default([]),
    benefits: z.array(z.object({ title: z.string(), text: z.string(), icon: iconName })),
    steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    compat: z.array(z.string()).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

/** Líneas de consultoría: se muestran todas en /servicios. */
const consulting = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/consulting' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    icon: iconName,
    outcomes: z.array(z.string()),
    deliverables: z.array(z.string()),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    sector: z.string(),
    summary: z.string(),
    services: z.array(z.string()),
    results: z.array(z.object({ value: z.string(), label: z.string() })),
    date: z.coerce.date(),
    featured: z.boolean().default(false),
    /** true = caso ilustrativo; se muestra con la etiqueta "Caso de ejemplo". */
    sample: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Consultorres'),
    tags: z.array(z.string()).default([]),
    /** Slug del mismo artículo en el otro idioma (opcional). */
    translation: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
  }),
});

export const collections = { services, consulting, cases, blog, legal };

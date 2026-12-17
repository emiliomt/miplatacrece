import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TEMAS } from '~/config/temas';

const pais = z.enum(['mx', 'co', 'ar', 'cl', 'pe']).default('mx');

/** Toda fuente citada debe ser verificable: institución + URL. */
const fuente = z.object({
  institucion: z.string(),
  titulo: z.string(),
  url: z.string().url(),
  consultada: z.coerce.date().optional(),
});

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articulos' }),
  schema: z.object({
    titulo: z.string().max(110),
    descripcion: z.string().max(200),
    pais,
    tema: z.enum(TEMAS),
    fecha: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    autor: z.string().default('Equipo editorial'),
    tendencia: z.boolean().default(false),
    destacado: z.boolean().default(false),
    fuentes: z.array(fuente).min(1),
    faq: z.array(z.object({ pregunta: z.string(), respuesta: z.string() })).default([]),
    relacionados: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const glosario = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/glosario' }),
  schema: z.object({
    termino: z.string(),
    pais,
    resumen: z.string().max(220),
    queSignifica: z.string(),
    porQueEstaDeModa: z.string(),
    relacionados: z.array(z.string()).default([]),
    /** Fecha en que se publica como "Palabra del día" (opcional). */
    palabraDelDia: z.coerce.date().optional(),
    fuentes: z.array(fuente).default([]),
    draft: z.boolean().default(false),
  }),
});

const newsletter = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/newsletter' }),
  schema: z.object({
    asunto: z.string(),
    pais,
    fecha: z.coerce.date(),
    resumen: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articulos, glosario, newsletter };

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const now = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/now' }),
  schema: z.object({
    title: z.string(),
    updatedAt: z.coerce.date(),
    summary: z.string(),
    studying: z.array(z.string()),
    building: z.array(z.string()),
    updates: z.array(
      z.object({
        date: z.string(),
        label: z.string(),
      }),
    ),
  }),
});

const math = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/math' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    edition: z.string(),
    status: z.string(),
    summary: z.string(),
    chapters: z.array(
      z.object({
        number: z.string(),
        title: z.string(),
        topic: z.string(),
      }),
    ),
  }),
});

export const collections = { now, math };

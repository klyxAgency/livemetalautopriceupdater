import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    question: z.string(),
    answer: z.string(),
    keywords: z.array(z.string()).default([]),
    published: z.string(),
    updated: z.string(),
    order: z.number().default(99),
    howto: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { guides };

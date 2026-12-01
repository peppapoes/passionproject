import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { outcomeIds } from './data/outcomes';

export const entryTypes = ['research', 'reading', 'conversation', 'visit', 'experiment', 'iteration', 'feedback', 'user test', 'reflection'] as const;

const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(entryTypes),
    summary: z.string().optional(),
    outcomes: z.array(z.enum(outcomeIds)).default([]),
    draft: z.boolean().default(false),
  }),
});
export const collections = { log };

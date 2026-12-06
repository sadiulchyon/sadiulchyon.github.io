import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['research', 'engineering']),
    order: z.number(),
    year: z.string(),
    image: z.string().optional(),
  }),
});

export const collections = { research };

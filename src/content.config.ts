import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

const business = defineCollection({
  loader: file('src/content/business/business.yaml'),
  schema: z.object({
    name: z.string().min(1),
    email: z.email().optional(),
    telephone: z.string().min(1).optional(),
    description: z.string().min(1),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
});

export const collections = { business, services };

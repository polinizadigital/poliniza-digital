import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['Estratégia', 'Vendas', 'Automação']),
    author: z.string().default('Equipe Poliniza'),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    readingMinutes: z.number().positive(),
  }),
});

export const collections = { blog };

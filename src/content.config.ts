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
    readingMinutes: z.number().positive().optional(),
    cover: z.string().refine(value => !value || (value.startsWith('/uploads/') && !value.split('/').includes('..')), 'Selecione uma imagem enviada à biblioteca do painel.').optional(),
    coverAlt: z.string().optional(),
  }).superRefine((data, context) => {
    if (data.cover?.trim() && !data.coverAlt?.trim()) {
      context.addIssue({ code: 'custom', path: ['coverAlt'], message: 'Descreva a imagem de capa para pessoas que usam leitor de tela.' });
    }
  }),
});

export const collections = { blog };

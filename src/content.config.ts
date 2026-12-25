import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const emptyToUndefined = (value: unknown) => typeof value === 'string' && !value.trim() ? undefined : value;
const localVideo = z.preprocess(emptyToUndefined, z.string().regex(/^\/uploads\/videos\/[a-zA-Z0-9_/-]+\.(mp4|webm)$/).refine(value => !value.includes('..')).optional());
const youtubeUrl = z.preprocess(emptyToUndefined, z.string().url().refine(value => {
  const u = new URL(value);
  const id = u.hostname === 'youtu.be' ? u.pathname.slice(1) : u.pathname.startsWith('/shorts/') ? u.pathname.split('/')[2] : u.searchParams.get('v');
  return u.protocol === 'https:' && ['www.youtube.com', 'youtube.com', 'youtu.be'].includes(u.hostname) && /^[\w-]{11}$/.test(id || '');
}, 'Use um link de vÃ­deo do YouTube.').optional());

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['EstratÃ©gia', 'Vendas', 'AutomaÃ§Ã£o']),
    author: z.string().default('Equipe Poliniza'),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    kind: z.enum(['editorial', 'oferta']).default('editorial'),
    featured: z.boolean().default(false),
    ctaLabel: z.string().max(70).optional(),
    videoFile: localVideo,
    videoUrl: youtubeUrl,
    videoTranscript: z.string().optional(),
    videoCaptions: z.preprocess(emptyToUndefined, z.string().regex(/^\/uploads\/videos\/[a-zA-Z0-9_/-]+\.vtt$/).refine(value => !value.includes('..')).optional()),
    readingMinutes: z.number().positive().optional(),
    cover: z.string().refine(value => !value || (value.startsWith('/uploads/') && !value.split('/').includes('..')), 'Selecione uma imagem enviada Ã  biblioteca do painel.').optional(),
    coverAlt: z.string().optional(),
    instagramUrl: z.preprocess(value => value === '' ? undefined : value, z.string().url().refine(value => {
      const url = new URL(value);
      return url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname) && /^\/p\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
    }, 'Informe o link HTTPS da publicaÃ§Ã£o no Instagram.').optional()),
    carousel: z.array(z.object({
      image: z.string().startsWith('/uploads/').refine(value => !value.split('/').includes('..')),
      alt: z.string().trim().min(1, 'Descreva o conteÃºdo desta imagem.'),
    })).max(20).optional(),
  }).superRefine((data, context) => {
    if ((data.videoFile || data.videoUrl) && !data.videoTranscript?.trim()) context.addIssue({code:'custom',path:['videoTranscript'],message:'Inclua a transcriÃ§Ã£o ou o conteÃºdo textual do vÃ­deo.'});
    if (data.videoFile && data.videoUrl) context.addIssue({code:'custom',path:['videoUrl'],message:'Escolha arquivo ou YouTube para o vÃ­deo principal.'});
    if (data.cover?.trim() && !data.coverAlt?.trim()) {
      context.addIssue({ code: 'custom', path: ['coverAlt'], message: 'Descreva a imagem de capa para pessoas que usam leitor de tela.' });
    }
  }),
});

export const collections = { blog };

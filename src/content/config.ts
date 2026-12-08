import { defineCollection, z } from 'astro:content';

const noticias = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    author: z.string().default('Violeta Chang B.'),
    authorRole: z.string().optional(),
    image: z.string().optional(),
    photoCredit: z.string().optional(),
    videoUrl: z.string().optional(),
    sponsored: z.boolean().default(false),
    sponsorName: z.string().optional(),
    // ETIQUETAS - opcional, nunca obligatorio, máximo 5
    // Si no pones ninguna, la noticia se publica igual, no se bloquea
    tags: z.array(z.string()).max(5).optional().default([]),
  }),
});

export const collections = { noticias };

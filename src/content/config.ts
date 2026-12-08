import { defineCollection, z } from 'astro:content';

const noticias = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // Acepta lista de categorías (CMS nuevo) o texto único (notas antiguas)
    category: z.union([z.array(z.string()), z.string()]).optional().default([]),
    slug_personalizado: z.string().optional(),
    author: z.string().default('Violeta Chang'),
    authorRole: z.string().optional(),
    // Etiquetas predefinidas del selector del CMS
    tags_fijas: z.array(z.string()).optional().default([]),
    // Etiquetas libres agregadas manualmente
    tags: z.array(z.string()).optional().default([]),
    image: z.string().optional(),
    photoCredit: z.string().optional(),
    videoUrl: z.string().optional(),
    titular_principal: z.boolean().optional().default(false),
    // Se mantienen por compatibilidad con notas anteriores
    sponsored: z.boolean().optional().default(false),
    sponsorName: z.string().optional(),
  }),
});

export const collections = { noticias };

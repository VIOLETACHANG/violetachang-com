import { defineCollection, z } from 'astro:content';

const noticias = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // Categoría puede ser varias, una o ninguna. Si viene como texto viejo, lo convierte a lista.
    category: z
      .union([z.string(), z.array(z.string())])
      .optional()
      .default([])
      .transform((val) => (Array.isArray(val) ? val : val ? [val] : [])),
    slug_personalizado: z.string().optional(),
    author: z.string().default('Violeta Chang B.'),
    authorRole: z.string().optional(),
    tags_fijas: z.array(z.string()).optional().default([]),
    tags: z.array(z.string()).optional().default([]),
    image: z.string().optional(),
    photoCredit: z.string().optional(),
    videoUrl: z.string().optional(),
    titular_principal: z.boolean().optional().default(false),
    sponsored: z.boolean().optional().default(false),
    sponsorName: z.string().optional(),
  }),
});

export const collections = { noticias };

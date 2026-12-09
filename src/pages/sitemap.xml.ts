import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const CATEGORIAS_BASE = [
  'Política',
  'Judicial',
  'Economía',
  'Medioambiente',
  'Deportes',
  'Cultura',
  'Crónica',
  'Opinión',
  'Sociedad',
  'Ciencia y Tecnología',
  'Patrocinados',
  'Educación',
  'Reportajes',
  'Utilidad Pública',
];

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' y ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function limpiarSlug(valor: string): string {
  return valor
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const GET: APIRoute = async () => {
  const siteUrl = 'https://violetachang.com';
  const noticias = await getCollection('noticias');

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: `${siteUrl}/` },
  ];

  // Categorías
  const categoriasSlugs = new Set<string>(CATEGORIAS_BASE.map(slugify));
  for (const entry of noticias) {
    const cats = Array.isArray(entry.data.category)
      ? entry.data.category
      : entry.data.category
        ? [entry.data.category]
        : [];
    cats.forEach((c) => {
      if (c) categoriasSlugs.add(slugify(c));
    });
  }
  for (const slug of categoriasSlugs) {
    if (slug) urls.push({ loc: `${siteUrl}/categorias/${slug}/` });
  }

  // Noticias
  for (const entry of noticias) {
    const slugNoticia = entry.data.slug_personalizado
      ? limpiarSlug(entry.data.slug_personalizado) || entry.slug
      : entry.slug;
    const lastmod = entry.data.pubDate
      ? new Date(entry.data.pubDate).toISOString()
      : undefined;
    urls.push({
      loc: `${siteUrl}/noticias/${slugNoticia}/`,
      lastmod,
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

function limpiarSlug(valor: string): string {
  return valor
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escaparXml(texto: string): string {
  return String(texto || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const siteUrl = 'https://violetachang.com';
  const noticias = await getCollection('noticias');
  const hace48Horas = new Date(Date.now() - 48 * 60 * 60 * 1000);

  const recientes = noticias
    .filter((entry) => {
      if (!entry.data.pubDate) return false;
      return new Date(entry.data.pubDate) >= hace48Horas;
    })
    .sort((a, b) => {
      const fechaA = new Date(a.data.pubDate).getTime();
      const fechaB = new Date(b.data.pubDate).getTime();
      return fechaB - fechaA;
    });

  const urlsXml = recientes
    .map((entry) => {
      const slugNoticia = entry.data.slug_personalizado
        ? limpiarSlug(entry.data.slug_personalizado) || entry.slug
        : entry.slug;
      const loc = `${siteUrl}/noticias/${slugNoticia}/`;
      const pubDate = new Date(entry.data.pubDate).toISOString();
      const title = escaparXml(entry.data.title);

      return `  <url>
    <loc>${loc}</loc>
    <news:news>
      <news:publication>
        <news:name>Violeta Chang</news:name>
        <news:language>es</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${title}</news:title>
    </news:news>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urlsXml}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

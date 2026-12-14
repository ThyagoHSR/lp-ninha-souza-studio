import type { APIRoute } from 'astro';

/**
 * robots.txt gerado no build, apontando para o sitemap do domínio de produção.
 * Previews ficam fora do Google pela meta noindex (Layout.astro) e pelo header da Vercel:
 * bloquear aqui impediria o Google de ver esse noindex.
 */
export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL('sitemap-index.xml', site).href;
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemapUrl}`, ''].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

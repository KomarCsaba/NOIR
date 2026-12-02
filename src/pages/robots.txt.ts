import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) =>
  new Response(
    'User-agent: *\nDisallow: ' +
      (import.meta.env.PUBLIC_INDEX === 'true' ? '' : '/') +
      '\nSitemap: ' +
      new URL('sitemap-index.xml', site) +
      '\n',
  );

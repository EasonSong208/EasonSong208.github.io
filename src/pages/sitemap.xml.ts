import type { APIRoute } from 'astro';
import { projects } from '../data/content';

export const GET: APIRoute = ({ site }) => {
  const pages = ['/', '/research/', '/cv/'];
  const projectPages = projects
    .filter((project) => project.details?.length)
    .map((project) => `/research/${encodeURIComponent(project.slug)}/`);
  const entries = [...pages, ...projectPages].map((path) => {
    const url = new URL(path, site).href.replaceAll('&', '&amp;');
    return `  <url><loc>${url}</loc></url>`;
  });

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(sitemap, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

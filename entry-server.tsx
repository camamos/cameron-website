import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { LAST_UPDATED, SITE_URL } from './content';
import { head, PAGES } from './seo';

export const paths = Object.keys(PAGES);
export const render = (path: string) => ({ head: head(path), html: renderToString(<React.StrictMode><App path={path} /></React.StrictMode>) });
export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${LAST_UPDATED}</lastmod></url>`).join('\n')}\n</urlset>\n`;
export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;

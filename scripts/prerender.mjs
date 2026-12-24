// Writes every page out as finished HTML, so Google and link previews see the real words without running any code.
import fs from 'node:fs';
import { paths, render, robots, sitemap } from '../dist-ssr/entry-server.js';

const template = fs.readFileSync('dist/index.html', 'utf8');
const write = (path, file) => {
  const { head, html } = render(path);
  fs.writeFileSync(`dist/${file}`, template.replace('<!--head-->', () => head).replace('<div id="root"><!--app--></div>', () => `<div id="root" data-page="${path}">${html}</div>`));
};
for (const p of paths) write(p, p === '/' ? 'index.html' : `${p.slice(1)}.html`);
write('/404', '404.html');
fs.writeFileSync('dist/sitemap.xml', sitemap());
fs.writeFileSync('dist/robots.txt', robots());
fs.rmSync('dist-ssr', { recursive: true });
console.log(`Wrote ${paths.length} pages, 404, sitemap and robots.`);

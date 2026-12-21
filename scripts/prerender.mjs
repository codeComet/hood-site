// After `vite build` and the SSR build: put the rendered home page into dist/index.html.
import {readFile, rm, writeFile} from 'node:fs/promises';

const {render} = await import('../dist-ssr/entry-server.js');
const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
const empty = '<div id="root"></div>';
if (!html.includes(empty)) throw new Error('prerender: #root not found in dist/index.html');
await writeFile(file, html.replace(empty, `<div id="root">${render()}</div>`));
await rm(new URL('../dist-ssr', import.meta.url), {recursive: true, force: true});
console.log('prerendered dist/index.html');

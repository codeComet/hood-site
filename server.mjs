// Serves the built site (dist/) and counts DMG downloads. No dependencies.
//   PORT       port to listen on (default 3000)
//   DATA_DIR   where downloads.json lives; mount a volume here (default ./data)
//   STATS_KEY  password for GET /api/stats (the /stats dashboard)
// Counts only: total, per day (Vienna time) and per version. Nothing about visitors.

import {createReadStream} from 'node:fs';
import {mkdir, readdir, readFile, rename, stat, writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname, join, normalize} from 'node:path';

const ROOT = join(import.meta.dirname, 'dist');
const DATA_DIR = process.env.DATA_DIR ?? join(import.meta.dirname, 'data');
const DATA = join(DATA_DIR, 'downloads.json');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.dmg': 'application/x-apple-diskimage',
};

const day = (d = new Date()) => new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Vienna'}).format(d);

await mkdir(DATA_DIR, {recursive: true});
let counts = await readFile(DATA, 'utf8').then(JSON.parse).catch(() => ({total: 0, days: {}, versions: {}}));
let saving = Promise.resolve();
const save = () =>
  (saving = saving.then(async () => {
    // Write-then-rename, so a crash mid-write never leaves a half file.
    await writeFile(`${DATA}.tmp`, JSON.stringify(counts));
    await rename(`${DATA}.tmp`, DATA);
  }).catch((e) => console.error('saving counts failed', e)));

function count(file) {
  const version = file.slice(5, -4);
  const today = day();
  counts.total += 1;
  counts.days[today] = (counts.days[today] ?? 0) + 1;
  counts.versions[version] = (counts.versions[version] ?? 0) + 1;
  save();
}

function stats(req, res) {
  const key = process.env.STATS_KEY;
  res.setHeader('Cache-Control', 'no-store');
  if (!key || req.headers.authorization !== `Bearer ${key}`) return send(res, 401, {error: 'unauthorized'});
  // Step back from today's Vienna date at UTC noon, so DST changes never skip or repeat a day.
  const today = Date.parse(`${day()}T12:00:00Z`);
  const days = Array.from({length: 30}, (_, i) => {
    const date = new Date(today - (29 - i) * 86400000).toISOString().slice(0, 10);
    return {date, count: counts.days[date] ?? 0};
  });
  send(res, 200, {total: counts.total, days, versions: counts.versions});
}

function send(res, status, body) {
  res.writeHead(status, {'Content-Type': 'application/json'});
  res.end(JSON.stringify(body));
}

async function file(req, res, path, counted = true) {
  let full = join(ROOT, normalize(path).replace(/^(\.\.[/\\])+/, ''));
  let info = await stat(full).catch(() => null);
  if (info?.isDirectory()) {
    full = join(full, 'index.html');
    info = await stat(full).catch(() => null);
  }
  // An old version's DMG (publish.sh keeps only the latest): send links shared earlier to the current one.
  const old = /^\/(download|updates)\/Hood-[\d.]+\.dmg$/.exec(path);
  if (!info && old) {
    const [latest] = (await readdir(join(ROOT, 'download')).catch(() => []))
      .filter((f) => /^Hood-[\d.]+\.dmg$/.test(f))
      .sort((a, b) => b.localeCompare(a, undefined, {numeric: true}));
    if (latest) {
      res.writeHead(302, {Location: `/${old[1]}/${latest}`, 'Cache-Control': 'no-store'});
      return res.end();
    }
  }
  // Unknown paths get the app, which renders /thanks, /stats, /impressum and /privacy itself.
  if (!info) {
    full = join(ROOT, 'index.html');
    info = await stat(full);
  }
  const ext = extname(full);
  const headers = {'Content-Type': TYPES[ext] ?? 'application/octet-stream', 'Content-Length': info.size, 'Accept-Ranges': 'bytes'};
  // The thank-you page and the dashboard stay out of search results.
  if (/^\/(thanks|stats|impressum|privacy)\b/.test(path)) headers['X-Robots-Tag'] = 'noindex';
  if (path.startsWith('/assets/')) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  else if (ext === '.dmg') headers['Cache-Control'] = 'no-store'; // every download must reach this server to be counted
  else headers['Cache-Control'] = 'public, max-age=300';

  // Resumed downloads ask for a byte range; only the request that starts at byte 0 is a new download.
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  const dmg = /^\/download\/(Hood-[\d.]+\.dmg)$/.exec(path);
  if (counted && dmg && req.method === 'GET' && (!range || range[1] === '0' || range[1] === '')) count(dmg[1]);

  if (range && ext === '.dmg') {
    const start = range[1] === '' ? Math.max(0, info.size - Number(range[2])) : Number(range[1]);
    const end = range[1] !== '' && range[2] !== '' ? Math.min(Number(range[2]), info.size - 1) : info.size - 1;
    if (start > end) {
      res.writeHead(416, {'Content-Range': `bytes */${info.size}`});
      return res.end();
    }
    res.writeHead(206, {...headers, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${info.size}`});
    return req.method === 'HEAD' ? res.end() : createReadStream(full, {start, end}).pipe(res);
  }
  res.writeHead(200, headers);
  if (req.method === 'HEAD') return res.end();
  createReadStream(full).pipe(res);
}

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
    if (path === '/api/stats') return stats(req, res);
    // Sparkle downloads updates from /updates/: the same files as /download/, but not counted as new downloads.
    if (/^\/updates\/Hood-[\d.]+\.dmg$/.test(path)) return await file(req, res, path.replace('/updates/', '/download/'), false);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, {error: 'method not allowed'});
    await file(req, res, path);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, 500, {error: 'server error'});
    else res.end();
  }
}).listen(Number(process.env.PORT ?? 3000), () => console.log(`hood-site on :${process.env.PORT ?? 3000}, counts in ${DATA}`));

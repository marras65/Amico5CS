'use strict';

/**
 * AMICO 5 DESKTOP — Server HTTP Statico Multi-Porta Interno (Zero Dipendenze Esterne)
 * Espone le 7 applicazioni su 127.0.0.1:5173..5179 con supporto sub-app /editor..music su 5173.
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const APPS = [
  { id: 'suite',  label: 'Amico 5 Suite', dir: 'suite',  port: 5173 },
  { id: 'editor', label: 'Amico Author',  dir: 'editor', port: 5174 },
  { id: 'paint',  label: 'Paint Studio',  dir: 'paint',  port: 5175 },
  { id: 'sound',  label: 'Sound Studio',  dir: 'sound',  port: 5176 },
  { id: 'motion', label: 'Motion Studio', dir: 'motion', port: 5177 },
  { id: 'map',    label: 'Map Studio',    dir: 'map',    port: 5178 },
  { id: 'music',  label: 'Music Studio',  dir: 'music',  port: 5179 }
];

const SUB_APP_IDS = new Set(['editor', 'paint', 'sound', 'motion', 'map', 'music']);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.mid': 'audio/midi',
  '.midi': 'audio/midi',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8'
};

const activeServers = [];

function isPathInsideRoot(candidate, root) {
  return candidate === root || candidate.startsWith(root + path.sep);
}

function createStaticHandler(appsBaseDir, defaultRootDir, allowSubApps = false) {
  const defaultResolvedRoot = path.resolve(defaultRootDir);

  return (req, res) => {
    const rawUrl = (req.url || '/').split('?')[0];
    let decodedPath = '/';
    try {
      decodedPath = decodeURIComponent(rawUrl);
    } catch {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end('Bad Request');
      return;
    }

    let resolvedRoot = defaultResolvedRoot;
    let relPath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');

    // Sulla porta 5173 (Suite), mappa /editor/*, /paint/*, ecc. verso apps/<id>/*
    if (allowSubApps) {
      const firstSegment = relPath.split('/')[0];
      if (SUB_APP_IDS.has(firstSegment)) {
        resolvedRoot = path.resolve(appsBaseDir, firstSegment);
        const rest = relPath.slice(firstSegment.length).replace(/^\/+/, '');
        relPath = rest === '' ? 'index.html' : rest;
      }
    }

    const indexFile = path.join(resolvedRoot, 'index.html');
    const candidate = path.resolve(resolvedRoot, relPath);

    // Protezione path traversal
    if (!isPathInsideRoot(candidate, resolvedRoot)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end('Forbidden');
      return;
    }

    let fileToServe = candidate;
    const extReq = path.extname(relPath).toLowerCase();
    const hasExtension = extReq !== '';

    if (!fs.existsSync(fileToServe) || fs.statSync(fileToServe).isDirectory()) {
      if (hasExtension && extReq !== '.html') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end('Not Found');
        return;
      }
      fileToServe = indexFile;
    }

    if (!fs.existsSync(fileToServe)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(fileToServe).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-store'
    });
    const stream = fs.createReadStream(fileToServe);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      }
      res.end('Internal Server Error');
    });
    stream.pipe(res);
  };
}

/**
 * Avvia i 7 micro-server HTTP locali su 127.0.0.1:5173..5179.
 * @param {string} appsDir Percorso assoluto della cartella apps/
 * @returns {Promise<Array<{ id: string, port: number, url: string }>>}
 */
async function startLocalServers(appsDir) {
  if (activeServers.length > 0) {
    return activeServers.map((entry) => ({
      id: entry.app.id,
      port: entry.app.port,
      url: `http://127.0.0.1:${entry.app.port}/`
    }));
  }

  const resolvedAppsDir = path.resolve(appsDir);
  const started = [];

  try {
    for (const app of APPS) {
      const rootDir = path.join(resolvedAppsDir, app.dir);
      const allowSubApps = app.id === 'suite';
      const sockets = new Set();
      const server = http.createServer(createStaticHandler(resolvedAppsDir, rootDir, allowSubApps));

      server.on('connection', (socket) => {
        sockets.add(socket);
        socket.on('close', () => sockets.delete(socket));
      });

      await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(app.port, '127.0.0.1', () => {
          server.removeListener('error', reject);
          resolve();
        });
      });

      const entry = { app, server, sockets };
      activeServers.push(entry);
      started.push({
        id: app.id,
        port: app.port,
        url: `http://127.0.0.1:${app.port}/`
      });
    }
  } catch (err) {
    await stopLocalServers();
    throw err;
  }

  return started;
}

/**
 * Arresta tutti i server HTTP interni chiudendo in modo pulito tutti i socket aperti.
 * @returns {Promise<void>}
 */
async function stopLocalServers() {
  if (activeServers.length === 0) return;

  const entries = activeServers.splice(0, activeServers.length);
  await Promise.all(
    entries.map(({ server, sockets }) => new Promise((resolve) => {
      for (const socket of sockets) {
        try {
          socket.destroy();
        } catch {
          // ignore
        }
      }
      sockets.clear();
      try {
        server.close(() => resolve());
      } catch {
        resolve();
      }
    }))
  );
}

module.exports = {
  APPS,
  MIME_TYPES,
  startLocalServers,
  stopLocalServers
};

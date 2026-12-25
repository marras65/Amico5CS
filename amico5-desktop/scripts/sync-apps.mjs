#!/usr/bin/env node
/**
 * Sincronizza le 7 build di produzione da <ROOT>/AMICO5-USB-RELEASE/apps/<modulo>
 * dentro <ROOT>/amico5-desktop/apps/<modulo>.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DESKTOP_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(DESKTOP_DIR, '..');
const SOURCE_APPS_DIR = path.join(WORKSPACE_ROOT, 'AMICO5-USB-RELEASE', 'apps');
const TARGET_APPS_DIR = path.join(DESKTOP_DIR, 'apps');

const MODULES = [
  { id: 'suite', repo: 'amico5-suite' },
  { id: 'editor', repo: 'amico5-editor' },
  { id: 'paint', repo: 'amico5-paint' },
  { id: 'sound', repo: 'amico5-sound' },
  { id: 'motion', repo: 'amico5-motion' },
  { id: 'map', repo: 'amico5-map' },
  { id: 'music', repo: 'amico5-music' }
];

function syncApps() {
  console.log(`[sync-apps] Sorgente: ${SOURCE_APPS_DIR}`);
  console.log(`[sync-apps] Destinazione: ${TARGET_APPS_DIR}`);

  if (!fs.existsSync(SOURCE_APPS_DIR)) {
    console.warn(`[sync-apps] ATTENZIONE: directory sorgente non trovata: ${SOURCE_APPS_DIR}`);
    console.warn('[sync-apps] Compila prima i moduli e popola AMICO5-USB-RELEASE/apps/.');
    process.exitCode = 1;
    return;
  }

  fs.mkdirSync(TARGET_APPS_DIR, { recursive: true });

  let copiedCount = 0;
  const missing = [];

  for (const mod of MODULES) {
    const srcDir = path.join(SOURCE_APPS_DIR, mod.id);
    const dstDir = path.join(TARGET_APPS_DIR, mod.id);

    if (!fs.existsSync(srcDir)) {
      missing.push(mod);
      console.warn(
        `[sync-apps] AVVISO: build mancante per "${mod.id}" (${srcDir}). ` +
        `Compila il modulo "${mod.repo}" e copia il dist in AMICO5-USB-RELEASE/apps/${mod.id}/.`
      );
      continue;
    }

    fs.rmSync(dstDir, { recursive: true, force: true });
    fs.cpSync(srcDir, dstDir, { recursive: true, force: true });
    copiedCount += 1;
    console.log(`[sync-apps] [OK] ${mod.id.padEnd(8)} -> ${dstDir}`);
  }

  console.log(`[sync-apps] Completato: ${copiedCount}/${MODULES.length} moduli sincronizzati.`);
  if (missing.length > 0) {
    console.warn(
      `[sync-apps] Moduli mancanti (${missing.length}): ${missing.map((m) => m.id).join(', ')}`
    );
  }
}

syncApps();

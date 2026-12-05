import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SHARED_UI_DIR = path.resolve(__dirname, '..');
const COMPONENT_PATH = path.join(SHARED_UI_DIR, 'ChildFloatingBar.vue');
const TEST_PATH = __filename;

const rawComponentBytes = fs.readFileSync(COMPONENT_PATH);
const componentSource = rawComponentBytes.toString('utf8');

function extractBlock(source, tagName) {
  const match = source.match(new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`));
  assert.ok(match, `Missing <${tagName}> block in ChildFloatingBar.vue`);
  return match[1];
}

function extractFunction(scriptSource, fnName) {
  const startIdx = scriptSource.indexOf(`function ${fnName}(`);
  assert.notEqual(startIdx, -1, `Missing function ${fnName} in <script setup>`);

  const braceStart = scriptSource.indexOf('{', startIdx);
  assert.notEqual(braceStart, -1, `Malformed function ${fnName}`);

  let depth = 0;
  let endIdx = -1;
  for (let i = braceStart; i < scriptSource.length; i += 1) {
    const ch = scriptSource[i];
    if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        endIdx = i;
        break;
      }
    }
  }
  assert.notEqual(endIdx, -1, `Unclosed braces in function ${fnName}`);
  return scriptSource.slice(startIdx, endIdx + 1);
}

const templateBlock = extractBlock(componentSource, 'template');
const scriptBlock = extractBlock(componentSource, 'script');
const styleBlock = extractBlock(componentSource, 'style');

describe('ChildFloatingBar.vue — Struttura 4 bottoni, Props, Emits & BeOS R5', () => {
  it('espone la plancia flottante .am-child-floating-dock con esattamente 4 bottoni principali', () => {
    assert.match(templateBlock, /class="am-child-floating-dock"/);
    assert.match(templateBlock, /v-if="visible"/);

    const buttonMatches = [...templateBlock.matchAll(/data-cfb-btn="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(buttonMatches, ['file', 'page', 'tools', 'adult']);

    assert.match(templateBlock, />\s*FILE\s*</);
    assert.match(templateBlock, /\{\{\s*pageLabel\s*\}\}/);
    assert.match(templateBlock, />\s*STRUMENTI\s*</);
    assert.match(templateBlock, />\s*ADULTO\s*</);
  });

  it('include la maniglia di trascinamento con grip ⠿, 3 mini cubi BeOS (Blu/Rosso/Giallo) e appTitle', () => {
    assert.match(templateBlock, /class="am-cfb-handle"/);
    assert.match(templateBlock, /⠿/);
    assert.match(templateBlock, /am-cfb-cube-blue/);
    assert.match(templateBlock, /am-cfb-cube-red/);
    assert.match(templateBlock, /am-cfb-cube-yellow/);
    assert.match(templateBlock, /\{\{\s*appTitle\s*\}\}/);
    assert.match(templateBlock, /@pointerdown="onDragPointerDown"/);
  });

  it('definisce tutte le props richieste con i relativi default', () => {
    const requiredProps = [
      'visible',
      'appTitle',
      'pageLabel',
      'fileItems',
      'pageItems',
      'toolItems',
      'activeContextLabel',
      'activeDrawerId',
      'initialX',
      'initialY',
      'autoCloseDrawerOnStageAction',
    ];
    for (const propName of requiredProps) {
      assert.match(
        scriptBlock,
        new RegExp(`\\b${propName}\\s*:\\s*\\{`),
        `Prop "${propName}" mancante in defineProps`,
      );
    }

    assert.match(scriptBlock, /pageLabel:\s*\{[\s\S]*?default:\s*'PAGINA'/);
    assert.match(scriptBlock, /appTitle:\s*\{[\s\S]*?default:\s*'AMICO'/);
    assert.match(scriptBlock, /initialX:\s*\{[\s\S]*?default:\s*16/);
    assert.match(scriptBlock, /initialY:\s*\{[\s\S]*?default:\s*12/);
    assert.match(scriptBlock, /autoCloseDrawerOnStageAction:\s*\{[\s\S]*?default:\s*true/);
  });

  it('dichiara gli emits select, switch-adult, close-drawer e defineExpose', () => {
    assert.match(
      scriptBlock,
      /defineEmits\(\[\s*'select'\s*,\s*'switch-adult'\s*,\s*'close-drawer'\s*\]\)/,
    );
    assert.match(scriptBlock, /emit\('select',\s*\{\s*group,\s*id:\s*item\.id\s*\}\)/);
    assert.match(scriptBlock, /emit\('switch-adult'\)/);
    assert.match(scriptBlock, /emit\('close-drawer'/);
    assert.match(scriptBlock, /defineExpose\(\{\s*closeMenus,\s*closeActiveDrawer,?\s*\}\)/);
  });

  it('gestisce chiusura su click esterno, tasto Escape ed evento globale amico:stage-action-start', () => {
    assert.match(scriptBlock, /const STAGE_ACTION_EVENT = 'amico:stage-action-start'/);
    assert.match(scriptBlock, /window\.addEventListener\(STAGE_ACTION_EVENT,\s*onStageActionStart\)/);
    assert.match(scriptBlock, /window\.removeEventListener\(STAGE_ACTION_EVENT,\s*onStageActionStart\)/);
    assert.match(scriptBlock, /window\.addEventListener\('pointerdown',\s*onWindowPointerDown/);
    assert.match(scriptBlock, /event\.key !== 'Escape'/);
    assert.match(scriptBlock, /window\.addEventListener\('pointermove',\s*onDragPointerMove\)/);
    assert.match(scriptBlock, /window\.addEventListener\('pointerup',\s*onDragPointerUp\)/);
  });

  it('supporta activeContextLabel (Segnalibro Luminoso) e stile BeOS R5 con bottone ADULTO giallo', () => {
    assert.match(templateBlock, /data-cfb-context-pill/);
    assert.match(templateBlock, /•\s*\{\{\s*activeContextLabel\s*\}\}/);
    assert.match(styleBlock, /var\(--am-font-family,\s*'Chicago'/);
    assert.match(styleBlock, /min-height:\s*38px;/);
    assert.match(styleBlock, /width:\s*var\(--am-icon-sm-size,\s*20px\);/);
    assert.match(styleBlock, /height:\s*var\(--am-icon-sm-size,\s*20px\);/);
    assert.match(styleBlock, /\.am-cfb-btn-adult\s*\{[\s\S]*?background:\s*#FFD800;/i);
    assert.match(styleBlock, /\.am-cfb-btn-adult\s*\{[\s\S]*?color:\s*#111111;/i);
    assert.match(styleBlock, /\.am-cfb-btn-adult\s*\{[\s\S]*?border:\s*1px solid #B59900;/i);
  });
});

describe('ChildFloatingBar.vue — Logica clamping drag, dropdown e ordinamento contestuale', () => {
  const clampDockSource = extractFunction(scriptBlock, 'clampDockPosition');
  const clampDropdownSource = extractFunction(scriptBlock, 'clampDropdownPosition');
  const organizeToolsSource = extractFunction(scriptBlock, 'organizeToolItems');

  const clampDockPosition = new Function(
    'VIEWPORT_MARGIN',
    `${clampDockSource}; return clampDockPosition;`,
  )(8);
  const clampDropdownPosition = new Function(
    'VIEWPORT_MARGIN',
    `${clampDropdownSource}; return clampDropdownPosition;`,
  )(8);
  const organizeToolItems = new Function(`${organizeToolsSource}; return organizeToolItems;`)();

  it('clampa le coordinate drag dentro window.innerWidth x window.innerHeight', () => {
    // Coordinate negative -> bloccate al margine sinistro/superiore
    assert.deepEqual(clampDockPosition(-120, -40, 520, 48, 1280, 720), { x: 8, y: 8 });

    // Coordinate oltre bordo destro/inferiore -> bloccate dentro viewport
    assert.deepEqual(clampDockPosition(2000, 1200, 520, 48, 1280, 720), { x: 752, y: 664 });

    // Coordinate valide dentro viewport -> preservate (arrotondate)
    assert.deepEqual(clampDockPosition(210.4, 95.6, 520, 48, 1280, 720), { x: 210, y: 96 });

    // Viewport più stretto della barra -> mai coordinate negative
    assert.deepEqual(clampDockPosition(30, 20, 600, 48, 480, 320), { x: 0, y: 20 });
  });

  it('clampa la posizione del dropdown evitando overflow a destra e in basso', () => {
    // Vicino al bordo destro -> shifta a sinistra entro viewport
    const rightEdge = clampDropdownPosition(
      { left: 1180, top: 20, bottom: 68 },
      240,
      200,
      1280,
      720,
    );
    assert.ok(rightEdge.left <= 1280 - 240 - 8, `Expected left clamped, got ${rightEdge.left}`);
    assert.equal(rightEdge.top, 72);

    // Vicino al bordo inferiore -> apre sopra la barra
    const bottomEdge = clampDropdownPosition(
      { left: 40, top: 650, bottom: 698 },
      240,
      220,
      1280,
      720,
    );
    assert.ok(bottomEdge.top < 650, `Expected upward flip, got top=${bottomEdge.top}`);
    assert.ok(bottomEdge.top >= 8);
  });

  it('mette in cima al menu STRUMENTI le voci contextual: true con separatore', () => {
    const tools = [
      { id: 'brush', label: 'Pennello' },
      { id: 'text-font', label: 'Font Testo', contextual: true },
      { id: 'eraser', label: 'Gomma' },
      { id: 'text-color', label: 'Colore Testo', contextual: true },
    ];
    const ordered = organizeToolItems(tools);
    assert.equal(ordered[0].id, 'text-font');
    assert.equal(ordered[1].id, 'text-color');
    assert.equal(ordered[2].separator, true);
    assert.equal(ordered[3].id, 'brush');
    assert.equal(ordered[4].id, 'eraser');
  });
});

describe('ChildFloatingBar.vue — Zero dipendenze esterne, icone BeOS locali e BOM=0', () => {
  it('non importa alcuna dipendenza esterna oltre a vue e asset locali esistenti', () => {
    const imports = [...scriptBlock.matchAll(/import\s+[\s\S]*?\s+from\s+['"]([^'"]+)['"]/g)].map(
      (m) => m[1],
    );
    assert.ok(imports.length >= 5, 'Attesi import di vue e 4 icone BeOS');

    for (const specifier of imports) {
      if (specifier === 'vue') continue;
      assert.ok(
        specifier.startsWith('./icons/beos/'),
        `Dipendenza esterna o path non consentito rilevato: ${specifier}`,
      );
      const resolvedIcon = path.resolve(SHARED_UI_DIR, specifier);
      assert.ok(fs.existsSync(resolvedIcon), `Icona BeOS non trovata su disco: ${resolvedIcon}`);
    }
  });

  it('garantisce UTF-8 senza BOM (primi 3 byte != EF BB BF) su tutti i file creati', () => {
    for (const filePath of [COMPONENT_PATH, TEST_PATH]) {
      const bytes = fs.readFileSync(filePath);
      const hasBom = bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf;
      assert.equal(hasBom, false, `Rilevato UTF-8 BOM in ${path.basename(filePath)}`);
    }
  });
});

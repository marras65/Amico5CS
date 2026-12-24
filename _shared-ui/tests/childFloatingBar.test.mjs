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

describe('ChildFloatingBar.vue — Barra Titolo Senza Testi & 4 Bottoni Quadrati Solo Icona', () => {
  it('espone la plancia flottante .am-child-floating-dock con 4 bottoni quadrati senza testi visibili', () => {
    assert.match(templateBlock, /class="am-child-floating-dock"/);
    assert.match(templateBlock, /v-if="visible"/);

    const buttonMatches = [...templateBlock.matchAll(/data-cfb-btn="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(buttonMatches, ['file', 'page', 'tools', 'adult']);

    // Zero etichette testuali o freccette dropdown dentro i 4 bottoni
    const buttonsStart = templateBlock.indexOf('<div class="am-cfb-buttons">');
    const dropdownStart = templateBlock.indexOf('<!-- Dropdown a singolo livello');
    const buttonsSection = templateBlock.slice(buttonsStart, dropdownStart);

    assert.doesNotMatch(buttonsSection, />\s*(FILE|PAGINA|STRUMENTI|ADULTO|AUTHOR)\s*</);
    assert.doesNotMatch(buttonsSection, /\{\{\s*pageLabel\s*\}\}/);
    assert.doesNotMatch(buttonsSection, /▾/);
    assert.doesNotMatch(buttonsSection, /am-cfb-btn-label/);

    // Accessibilità via attributi HTML title e aria-label
    assert.match(buttonsSection, /title="File e Progetto"/);
    assert.match(buttonsSection, /aria-label="File e Progetto"/);
    assert.match(buttonsSection, /:title="pageLabel"/);
    assert.match(buttonsSection, /:aria-label="pageLabel"/);
    assert.match(buttonsSection, /title="Passa alla modalità Adulto"/);
    assert.match(buttonsSection, /aria-label="Passa alla modalità Adulto"/);
  });

  it('ripristina la barra titolo BeOS in font Chicago grande a sinistra senza icona app e con pallini token Suite', () => {
    const titlebarStart = templateBlock.indexOf('class="am-cfb-titlebar"');
    const buttonsStart = templateBlock.indexOf('<div class="am-cfb-buttons">');
    assert.ok(titlebarStart > 0 && buttonsStart > titlebarStart);

    const titlebarSection = templateBlock.slice(titlebarStart, buttonsStart);
    assert.doesNotMatch(titlebarSection, /am-cfb-titlebar-icon/);
    assert.doesNotMatch(titlebarSection, /am-cfb-titlebar-studio-mod-icon/);
    assert.match(titlebarSection, /am-cfb-studio-left-icon/);
    assert.match(titlebarSection, /data-cfb-titlebar-text/);
    assert.match(titlebarSection, /\{\{\s*resolvedTitlebarText\s*\}\}/);
    assert.match(titlebarSection, /am-cfb-status-dot/);
    assert.match(titlebarSection, /@pointerdown="onDragPointerDown"/);

    // Titoli Chicago 16px allineati a sinistra, senza sintesi bold
    assert.match(styleBlock, /\.am-cfb-titlebar\s*\{[\s\S]*?font-family:\s*'Chicago'/);
    assert.match(styleBlock, /\.am-cfb-titlebar\s*\{[\s\S]*?font-synthesis:\s*none;/);
    assert.match(styleBlock, /\.am-cfb-titlebar-center\s*\{[\s\S]*?justify-content:\s*flex-start;/);
    assert.match(styleBlock, /\.am-cfb-titlebar-text\s*\{[\s\S]*?font-size:\s*13px;[\s\S]*?font-weight:\s*normal;[\s\S]*?font-synthesis:\s*none;/);
    assert.match(styleBlock, /\.am-cfb-status-dot\s*\{[\s\S]*?width:\s*10px;[\s\S]*?height:\s*10px;[\s\S]*?margin-left:\s*auto;/);

    // Author blu sfumato (#000080 -> #0066CC) con testo bianco e fallback Comandi — Pag. 1 di 1
    assert.match(styleBlock, /\.am-cfb-titlebar\.is-author-bar\s*\{[\s\S]*?background:\s*#FFD800;[\s\S]*?color:\s*#111111;/i);
    // Fase 1.uib.001: quadratino chiusura 12x12 con area hit 24x24 e prop appDotColor
    assert.match(titlebarSection, /data-cfb-close/);
    assert.match(styleBlock, /\.am-cfb-studio-left-icon\s*\{[\s\S]*?width:\s*12px;[\s\S]*?height:\s*12px;/);
    assert.match(styleBlock, /\.am-cfb-studio-left-icon::before\s*\{[\s\S]*?width:\s*24px;[\s\S]*?height:\s*24px;/);
    assert.match(scriptBlock, /appDotColor/);
    assert.match(scriptBlock, /return 'Comandi — Pag\. 1 di 1'/);

    // Studio giallo BeOS (#FFD800) con titoli e token pallino dedicati
    assert.match(styleBlock, /\.am-cfb-titlebar\.is-studio-bar\s*\{[\s\S]*?background:\s*#FFD800;[\s\S]*?color:\s*#111111;/i);
    for (const studioTitle of ['PAINT STUDIO', 'SOUND STUDIO', 'MOTION STUDIO', 'MAP STUDIO', 'MUSIC STUDIO']) {
      assert.ok(scriptBlock.includes(`'${studioTitle}'`), `Titolo Studio mancante: ${studioTitle}`);
    }
    assert.match(scriptBlock, /key\.includes\('PAINT'\)\)\s*return 'var\(--am-app-dot-paint,\s*#FF0000\)'/);
    assert.match(scriptBlock, /key\.includes\('SOUND'\)\)\s*return 'var\(--am-app-dot-sound,\s*#800080\)'/);
    assert.match(scriptBlock, /key\.includes\('MOTION'\)\)\s*return 'var\(--am-app-dot-motion,\s*#000000\)'/);
    assert.match(scriptBlock, /key\.includes\('MAP'\)\)\s*return 'var\(--am-app-dot-map,\s*#0000FF\)'/);
    assert.match(scriptBlock, /key\.includes\('MUSIC'\)\)\s*return 'var\(--am-app-dot-music,\s*#00FF00\)'/);
    assert.match(scriptBlock, /return 'var\(--am-app-dot-author,\s*#FFD800\)'/);

    // 4 bottoni perfettamente quadrati grigio BeOS #C0C0C0 con bevel 3D
    assert.match(styleBlock, /\.am-cfb-btn\s*\{[\s\S]*?aspect-ratio:\s*1 \/ 1;/);
    assert.match(styleBlock, /\.am-cfb-btn\s*\{[\s\S]*?background-color:\s*#C0C0C0;/i);
  });

  it('definisce tutte le props richieste, emits e defineExpose', () => {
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

    assert.match(
      scriptBlock,
      /defineEmits\(\[\s*'select'\s*,\s*'switch-adult'\s*,\s*'close-drawer'\s*,\s*'dropdown-geometry'\s*\]\)/,
    );
    assert.match(scriptBlock, /defineExpose\(\{\s*closeMenus,\s*closeActiveDrawer,?\s*\}\)/);
    assert.match(scriptBlock, /const STAGE_ACTION_EVENT = 'amico:stage-action-start'/);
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
    assert.deepEqual(clampDockPosition(-120, -40, 220, 84, 1280, 720), { x: 8, y: 8 });
    assert.deepEqual(clampDockPosition(2000, 1200, 220, 84, 1280, 720), { x: 1052, y: 628 });
    assert.deepEqual(clampDockPosition(210.4, 95.6, 220, 84, 1280, 720), { x: 210, y: 96 });
  });

  it('clampa la posizione del dropdown evitando overflow e apre verso il basso/alto rispetto al 52% viewport', () => {
    const rightEdge = clampDropdownPosition(
      { left: 1180, top: 20, bottom: 68 },
      240,
      200,
      1280,
      720,
    );
    assert.ok(rightEdge.left <= 1280 - 240 - 8);
    assert.equal(rightEdge.top, 72);
    assert.equal(rightEdge.direction, 'down');
    assert.equal(rightEdge.right, rightEdge.left + 240);

    const bottomEdge = clampDropdownPosition(
      { left: 40, top: 650, bottom: 698 },
      240,
      220,
      1280,
      720,
    );
    assert.ok(bottomEdge.top < 650 && bottomEdge.top >= 8);
    assert.equal(bottomEdge.direction, 'up');
    assert.ok(bottomEdge.bottom >= 8);
  });

  it('mette in cima al menu STRUMENTI le voci contextual: true con separatore', () => {
    const tools = [
      { id: 'brush', label: 'Pennello' },
      { id: 'text-font', label: 'Font Testo', contextual: true },
      { id: 'eraser', label: 'Gomma' },
    ];
    const ordered = organizeToolItems(tools);
    assert.equal(ordered[0].id, 'text-font');
    assert.equal(ordered[1].separator, true);
    assert.equal(ordered[2].id, 'brush');
  });
});

describe('ChildFloatingBar.vue — Icone BeOS locali esistenti, Zero dipendenze esterne e BOM=0', () => {
  it('usa le 4 icone BeOS canoniche (Floppy, Cartella, 3 Cubi, Be_MAB) presenti su disco senza dipendenze esterne', () => {
    const imports = [...scriptBlock.matchAll(/import\s+[\s\S]*?\s+from\s+['"]([^'"]+)['"]/g)].map(
      (m) => m[1],
    );
    assert.ok(imports.includes('./icons/beos/BeOS_Floppy-64X64.png'));
    assert.ok(imports.includes('./icons/beos/BeOS_Documents_Folder_2_64X64.png'));
    assert.ok(imports.includes('./icons/beos/BeOS_blocks-64X64.png'));
    assert.ok(imports.includes('./icons/beos/Be_MAB-64X64.png'));

    for (const specifier of imports) {
      if (specifier === 'vue') continue;
      assert.ok(specifier.startsWith('./icons/beos/'), `Path non consentito: ${specifier}`);
      const resolvedIcon = path.resolve(SHARED_UI_DIR, specifier);
      assert.ok(fs.existsSync(resolvedIcon), `Icona BeOS non trovata su disco: ${resolvedIcon}`);
    }
  });

  it('garantisce UTF-8 senza BOM (primi 3 byte != EF BB BF) su tutti i file modificati', () => {
    for (const filePath of [COMPONENT_PATH, TEST_PATH]) {
      const bytes = fs.readFileSync(filePath);
      const hasBom = bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf;
      assert.equal(hasBom, false, `Rilevato UTF-8 BOM in ${path.basename(filePath)}`);
    }
  });
});


describe('ChildFloatingBar.vue — Posizione iniziale per modulo (initialPosition)', () => {
  const buildFn = (name) => new Function(`${extractFunction(scriptBlock, name)}; return ${name};`)();

  it('espone la prop initialPosition con default top-left e valori top-left | top-center | bottom-left', () => {
    assert.match(scriptBlock, /initialPosition:\s*\{[\s\S]*?type:\s*String,[\s\S]*?default:\s*'top-left'/);
    assert.match(scriptBlock, /\['top-left',\s*'top-center',\s*'bottom-left'\]/);
  });

  it('top-center: x centrato orizzontalmente e y === 14', () => {
    const compute = buildFn('computeInitialDockCoords');
    const { x, y } = compute('top-center', 340, 96, 1280, 720);
    assert.equal(x, Math.round((1280 - 340) / 2));
    assert.equal(y, 14);
    assert.equal(compute('top-center', 2000, 96, 800, 600).x, 12);
  });

  it('bottom-left: x === 16 e y ancorato al bordo inferiore', () => {
    const compute = buildFn('computeInitialDockCoords');
    const { x, y } = compute('bottom-left', 340, 96, 1280, 720);
    assert.equal(x, 16);
    assert.equal(y, 720 - 96 - 16);
    assert.equal(compute('bottom-left', 340, 900, 1280, 720).y, 12);
  });

  it('top-left (default): x === 16 e y === 14, con fallback sicuro 340x96 se le misure mancano', () => {
    const compute = buildFn('computeInitialDockCoords');
    assert.deepEqual(compute('top-left', 340, 96, 1280, 720), { x: 16, y: 14 });
    assert.deepEqual(compute(undefined, 0, 0, 1280, 720), { x: 16, y: 14 });
    assert.deepEqual(compute('bottom-left', 0, 0, 1280, 720), { x: 16, y: 720 - 96 - 16 });
  });

  it('hasUserDragged: il drag blocca il ricalcolo, resize e visibilita ricalcolano solo se non trascinata', () => {
    assert.match(scriptBlock, /const hasUserDragged = ref\(false\)/);
    assert.match(extractFunction(scriptBlock, 'onDragPointerDown'), /hasUserDragged\.value = true/);
    assert.match(extractFunction(scriptBlock, 'applyInitialPosition'), /if \(hasUserDragged\.value\) return/);
    assert.match(extractFunction(scriptBlock, 'onWindowResize'), /!hasUserDragged\.value[\s\S]*?applyInitialPosition\(\)/);
    assert.match(scriptBlock, /onMounted\([\s\S]*?hasUserDragged\.value = false;[\s\S]*?applyInitialPosition\(\)/);
  });

  it('menu: si apre verso l alto quando la plancia e nella meta inferiore (bottom-left) e verso il basso in alto', () => {
    const clampDropdown = buildFn('clampDropdownPosition');
    const bar = { top: 720 - 96 - 16, bottom: 720 - 16, left: 16, right: 356 };
    const up = clampDropdown({ left: 16, top: bar.top, bottom: bar.bottom }, 240, 400, 1280, 720, 8, bar);
    assert.equal(up.direction, 'up');
    assert.ok(up.bottom !== null);
    assert.ok(up.top >= 8, 'il menu non deve uscire dal bordo superiore');
    const topBar = { top: 14, bottom: 110, left: 16, right: 356 };
    const down = clampDropdown({ left: 16, top: topBar.top, bottom: topBar.bottom }, 240, 400, 1280, 720, 8, topBar);
    assert.equal(down.direction, 'down');
  });
});

describe('ChildFloatingBar.vue — Safe-Zone e snap morbido (Fase 1.uib.002)', () => {
  const clampSrc = extractFunction(scriptBlock, 'clampDockPosition');
  const snapSrc = extractFunction(scriptBlock, 'snapDockPosition');
  const { clampDockPosition, snapDockPosition } = new Function(
    'VIEWPORT_MARGIN',
    `${clampSrc}; ${snapSrc}; return { clampDockPosition, snapDockPosition };`,
  )(8);

  const zone = { top: 8, left: 8, right: 84, bottom: 8 };

  it('dichiara le props Safe-Zone con default sicuri', () => {
    assert.match(scriptBlock, /safeMarginTop:\s*\{\s*type:\s*Number,\s*default:\s*8\s*\}/);
    assert.match(scriptBlock, /safeMarginLeft:\s*\{\s*type:\s*Number,\s*default:\s*8\s*\}/);
    assert.match(scriptBlock, /safeMarginRight:\s*\{\s*type:\s*Number,\s*default:\s*8\s*\}/);
    assert.match(scriptBlock, /safeMarginBottom:\s*\{\s*type:\s*Number,\s*default:\s*8\s*\}/);
    assert.match(scriptBlock, /snapThreshold:\s*\{\s*type:\s*Number,\s*default:\s*12\s*\}/);
  });

  it('rispetta i 4 margini Safe-Zone, incluso safeMarginRight per il Dock NeXTSTEP', () => {
    assert.deepEqual(clampDockPosition(-500, -500, 220, 84, 1280, 720, zone), { x: 8, y: 8 });
    // maxX = 1280 - 220 - 84 = 976 ; maxY = 720 - 84 - 8 = 628
    assert.deepEqual(clampDockPosition(5000, 5000, 220, 84, 1280, 720, zone), { x: 976, y: 628 });
    // La modalita numerica resta retrocompatibile
    assert.deepEqual(clampDockPosition(5000, 5000, 220, 84, 1280, 720, 8), { x: 1052, y: 628 });
  });

  it('usa la Safe-Zone nel clamping iniziale, drag, tastiera e resize', () => {
    assert.match(scriptBlock, /const safeZone = computed\(/);
    const uses = scriptBlock.match(/safeZone\.value/g) || [];
    assert.ok(uses.length >= 5, `safeZone.value atteso in >=5 punti, trovato ${uses.length}`);
    const initial = extractFunction(scriptBlock, 'computeInitialCoords');
    assert.match(initial, /safeZone\.value/);
  });

  it('snap morbido: aggancia ai bordi entro snapThreshold e non oltre', () => {
    assert.deepEqual(snapDockPosition(15, 17, 220, 84, 1280, 720, zone, 12), { x: 8, y: 8 });
    assert.deepEqual(snapDockPosition(970, 620, 220, 84, 1280, 720, zone, 12), { x: 976, y: 628 });
    // oltre la soglia: nessun aggancio
    assert.deepEqual(snapDockPosition(30, 100, 220, 84, 1280, 720, zone, 12), { x: 30, y: 100 });
    // soglia 0: solo coordinate gia sul bordo
    assert.deepEqual(snapDockPosition(9, 9, 220, 84, 1280, 720, zone, 0), { x: 9, y: 9 });
  });

  it('applica lo snap su pointerup e mantiene hasUserDragged / initialPosition', () => {
    const up = extractFunction(scriptBlock, 'onDragPointerUp');
    assert.match(up, /snapDockPosition\(/);
    assert.match(up, /props\.snapThreshold/);
    assert.match(scriptBlock, /initialPosition:\s*\{/);
    assert.match(extractFunction(scriptBlock, 'onDragPointerDown'), /hasUserDragged\.value = true/);
  });
});

describe('ChildFloatingBar.vue — Tendine viewport-aware (Fase 1.uib.003)', () => {
  const clampSrc = extractFunction(scriptBlock, 'clampDropdownPosition');
  const clampDropdown = new Function('VIEWPORT_MARGIN', `${clampSrc}; return clampDropdownPosition;`)(8);
  const trig = (bar) => ({ left: bar.left, top: bar.top, bottom: bar.bottom });

  it('contiene il calcolo di flip verticale (openUpward) su meta viewport e spazio disponibile', () => {
    assert.match(clampSrc, /let openUpward = anchorTop >= vh \* 0\.52/);
    assert.match(clampSrc, /spaceBelow/);
    assert.match(clampSrc, /spaceAbove/);
  });

  it('plancia in alto: apre verso il basso; in basso: verso l alto', () => {
    const top = { top: 14, bottom: 110, left: 16, right: 356 };
    const bottom = { top: 600, bottom: 696, left: 16, right: 356 };
    assert.equal(clampDropdown(trig(top), 240, 300, 1280, 720, 8, top).direction, 'down');
    assert.equal(clampDropdown(trig(bottom), 240, 300, 1280, 720, 8, bottom).direction, 'up');
  });

  it('inverte se la tendina non entra nel lato preferito ma entra nell altro', () => {
    // Plancia poco sopra la meta (anchor 300 < 374): sotto restano ~300px, sopra ~290: tendina 600 non entra, vince il lato piu ampio
    const bar = { top: 330, bottom: 360, left: 16, right: 356 };
    const r = clampDropdown(trig(bar), 240, 600, 1280, 720, 8, bar);
    assert.equal(r.direction, 'down');
    // Plancia in alto ma viewport bassissimo (LIM/finestra ridotta): meno spazio sotto che sopra
    const low = { top: 200, bottom: 400, left: 16, right: 356 };
    const f = clampDropdown(trig(low), 240, 300, 1280, 500, 8, low);
    assert.equal(f.direction, 'up');
  });

  it('non esce mai dal viewport (sinistra/destra/alto/basso) su 1280x720', () => {
    const cases = [
      { top: 14, bottom: 110, left: -50, right: 290 },
      { top: 14, bottom: 110, left: 1200, right: 1540 },
      { top: 620, bottom: 716, left: 1100, right: 1440 },
      { top: 2, bottom: 40, left: 0, right: 300 },
    ];
    for (const bar of cases) {
      const r = clampDropdown(trig(bar), 240, 500, 1280, 720, 8, bar);
      assert.ok(r.left >= 8, `left ${r.left}`);
      assert.ok(r.right <= 1280 - 8, `right ${r.right}`);
      assert.ok(r.top >= 8, `top ${r.top}`);
      assert.ok(r.top + r.height <= 720 - 8 + 1, `bottom ${r.top + r.height}`);
    }
  });

  it('riposiziona la tendina dopo drag, snap e resize', () => {
    assert.match(extractFunction(scriptBlock, 'onDragPointerMove'), /updateDropdownPosition\(\)/);
    assert.match(extractFunction(scriptBlock, 'onDragPointerUp'), /updateDropdownPosition\(\)/);
    assert.match(extractFunction(scriptBlock, 'clampCurrentDockPosition'), /updateDropdownPosition\(\)/);
    assert.match(extractFunction(scriptBlock, 'onWindowResize'), /clampCurrentDockPosition\(\)/);
  });
});

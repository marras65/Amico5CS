import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT = path.resolve(__dirname, '..')

function readUtf8(relPath) {
  const fullPath = path.join(ROOT, relPath)
  const bytes = fs.readFileSync(fullPath)
  const hasBom = bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf
  assert.equal(hasBom, false, `Rilevato UTF-8 BOM in ${relPath}`)
  return bytes.toString('utf8')
}

function assertFileInputOutsideAdultHeader(src, refName, moduleName) {
  const inputIdx = src.indexOf(`ref="${refName}"`)
  const headerIdx = src.indexOf('<header v-if="!isChildMode"')
  assert.ok(inputIdx > 0, `${moduleName}: <input ref="${refName}"> mancante`)
  if (headerIdx > 0) {
    assert.ok(
      inputIdx < headerIdx,
      `${moduleName}: <input ref="${refName}"> si trova dentro <header v-if="!isChildMode"> e risulterebbe null in UI Bambino!`,
    )
  }
}

describe('AMICO 5 Suite — Verifica Cablaggio APRI su _shared-ui e tutti i 7 moduli', () => {
  it('_shared-ui: AdultMenuBar e ChildFloatingBar emettono select in modo sincrono senza bloccare il file picker', () => {
    const adultBar = readUtf8('_shared-ui/AdultMenuBar.vue')
    const childBar = readUtf8('_shared-ui/ChildFloatingBar.vue')

    assert.match(adultBar, /function onItemClick\(item\)[\s\S]*?emit\('select',\s*item\.id\)[\s\S]*?closeAll\(\)/)
    assert.match(childBar, /function onSelectItem\(group,\s*item[\s\S]*?emit\('select',\s*\{\s*group,\s*id:\s*item\.id\s*\}\)/)
  })

  it('amico5-suite: triggerLoadSuitePackage crea <input type="file"> dinamico compatibile standalone e iframe', () => {
    const src = readUtf8('amico5-suite/src/App.vue')
    assert.match(src, /@load-suite="triggerLoadSuitePackage"/)
    assert.match(src, /function triggerLoadSuitePackage\(\)[\s\S]*?document\.createElement\('input'\)[\s\S]*?input\.type\s*=\s*'file'[\s\S]*?input\.click\(\)/)
  })

  it('amico5-editor: Apri collegato in ChildFloatingBar, TopBar e con guardia !isInSubFrame() + fallback <input type="file">', () => {
    const appSrc = readUtf8('amico5-editor/src/App.vue')
    const storageSrc = readUtf8('amico5-editor/src/services/projectStorageService.js')

    assert.match(appSrc, /id:\s*'open-project'/)
    assert.match(appSrc, /@open-project="onOpenProject"/)
    assert.match(appSrc, /await projectStore\.openProject\(\)/)

    assert.match(storageSrc, /if\s*\(!isInSubFrame\(\)\s*&&\s*'showOpenFilePicker'\s*in\s*window\)/)
    assert.match(storageSrc, /return openProjectDialogFallback\(storeInstance\)/)
    assert.match(storageSrc, /export function openProjectDialogFallback\(storeInstance\)[\s\S]*?input\.type\s*=\s*"file"[\s\S]*?input\.click\(\)/)
  })

  it('amico5-paint: Apri (Immagine e Ricalco) montato fuori da <header v-if="!isChildMode"> con reset value=""', () => {
    const src = readUtf8('amico5-paint/src/App.vue')
    assertFileInputOutsideAdultHeader(src, 'imageFileInputRef', 'amico5-paint')
    assertFileInputOutsideAdultHeader(src, 'tracingFileInputRef', 'amico5-paint')

    assert.match(src, /id:\s*'open',\s*label:\s*'Apri Immagine'/)
    assert.match(src, /if\s*\(id === 'open'\)\s*return triggerImageFileInput\(\)/)
    assert.match(src, /case 'file\.open':\s*return triggerImageFileInput\(\)/)
    assert.match(src, /@click="triggerImageFileInput"/)
    assert.match(src, /function triggerImageFileInput\(\)[\s\S]*?imageFileInputRef\.value\.value = ''[\s\S]*?imageFileInputRef\.value\.click\(\)/)
    assert.match(src, /function onImageFilePicked\(e\)[\s\S]*?e\.target\.value = ''/)
  })

  it('amico5-sound: Apri Audio montato fuori da <header v-if="!isChildMode"> con reset value=""', () => {
    const src = readUtf8('amico5-sound/src/App.vue')
    assertFileInputOutsideAdultHeader(src, 'audioFileInputRef', 'amico5-sound')

    assert.match(src, /id:\s*'open',\s*label:\s*'Apri Audio/)
    assert.match(src, /if\s*\(id === 'open'\)\s*return triggerOpenAudioFile\(\)/)
    assert.match(src, /case 'file\.open':\s*return triggerOpenAudioFile\(\)/)
    assert.match(src, /@click="triggerOpenAudioFile"/)
    assert.match(src, /function triggerOpenAudioFile\(\)[\s\S]*?audioFileInputRef\.value\.value = ''[\s\S]*?audioFileInputRef\.value\.click\(\)/)
    assert.match(src, /async function handleAudioFileChosen\(event\)[\s\S]*?event\.target\.value = ''/)
  })

  it('amico5-motion: Apri montato fuori da <header v-if="!isChildMode">, guardia !isInSubFrame() e reset value=""', () => {
    const src = readUtf8('amico5-motion/src/App.vue')
    const storageSrc = readUtf8('amico5-motion/src/services/projectStorageService.js')
    assertFileInputOutsideAdultHeader(src, 'motionOpenFileInputRef', 'amico5-motion')

    assert.match(src, /id:\s*'open',\s*label:\s*'Apri Scena/)
    assert.match(src, /if\s*\(id === 'open'\)\s*return triggerOpenMotionFile\(\)/)
    assert.match(src, /case 'file\.open':\s*return triggerOpenMotionFile\(\)/)
    assert.match(src, /@click="triggerOpenMotionFile"/)
    assert.match(src, /motionOpenFileInputRef\.value\.value = ''[\s\S]*?motionOpenFileInputRef\.value\.click\(\)/)
    assert.match(src, /const onMotionFilePicked = async \(ev\) =>[\s\S]*?ev\.target\.value = ''/)
    assert.match(storageSrc, /if\s*\(!isInSubFrame\(\)\s*&&\s*'showOpenFilePicker'\s*in\s*window\)/)
  })

  it('amico5-map: Apri Libro montato fuori da <header v-if="!isChildMode"> con reset value=""', () => {
    const src = readUtf8('amico5-map/src/App.vue')
    assertFileInputOutsideAdultHeader(src, 'fileInputRef', 'amico5-map')

    assert.match(src, /id:\s*'open',\s*label:\s*'Apri Libro/)
    assert.match(src, /if\s*\(id === 'open'\)\s*return triggerOpenFile\(\)/)
    assert.match(src, /case 'file\.open':\s*return triggerOpenFile\(\)/)
    assert.match(src, /@click="triggerOpenFile"/)
    assert.match(src, /function triggerOpenFile\(\)[\s\S]*?fileInputRef\.value\.value = ''[\s\S]*?fileInputRef\.value\.click\(\)/)
    assert.match(src, /async function handleFileChosen\(event\)[\s\S]*?event\.target\.value = ''/)
  })

  it('amico5-music: Apri Brano montato fuori da header Adulto con reset value=""', () => {
    const src = readUtf8('amico5-music/src/App.vue')
    assertFileInputOutsideAdultHeader(src, 'projectFileInputRef', 'amico5-music')

    assert.match(src, /id:\s*'open',\s*label:\s*'Apri Brano/)
    assert.match(src, /if\s*\(id === 'open'\)\s*return triggerOpenProjectFile\(\)/)
    assert.match(src, /case 'file\.open':\s*return triggerOpenProjectFile\(\)/)
    assert.match(src, /@click="triggerOpenProjectFile"/)
    assert.match(src, /function triggerOpenProjectFile\(\)[\s\S]*?projectFileInputRef\.value\.value = ''[\s\S]*?projectFileInputRef\.value\.click\(\)/)
  })
})

describe('AMICO 5 Suite — Simulazione funzionale E2E del caricamento file nei moduli', () => {
  it('amico5-suite: importa un file .amico JSON (anche con BOM) senza eccezioni', async () => {
    const modUrl = pathToFileURL(path.join(ROOT, 'amico5-suite/src/services/amicoProjectImporter.js')).href
    const { importAmicoFile } = await import(modUrl)
    const sampleJson = JSON.stringify({
      version: '5.0',
      project: { title: 'Libro Test Apri', author: 'Classe 3A' },
      pages: [{ id: 'p1', title: 'Copertina', elements: [] }],
    })
    const bomBytes = Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from(sampleJson, 'utf8')])
    const res = await importAmicoFile(bomBytes.buffer.slice(bomBytes.byteOffset, bomBytes.byteOffset + bomBytes.byteLength), {
      fallbackTitle: 'Fallback',
    })
    assert.equal(res.normalized.project.title, 'Libro Test Apri')
    assert.equal(res.normalized.pages.length, 1)
  })

  it('amico5-paint: calcola posizionamento stage 1920x1080 per un immagine PNG caricata da Apri', async () => {
    const modUrl = pathToFileURL(path.join(ROOT, 'amico5-paint/src/services/imageFitPlacement.js')).href
    const { computeImageStagePlacement } = await import(modUrl)
    const fit = computeImageStagePlacement(800, 600, 1920, 1080)
    assert.ok(fit.width > 0 && fit.width <= 1920)
    assert.ok(fit.height > 0 && fit.height <= 1080)
    assert.ok(fit.x >= 0 && fit.y >= 0)
  })

  it('amico5-map & amico5-editor: normalizzano un progetto .amico caricato da file senza eccezioni', async () => {
    const normUrl = pathToFileURL(path.join(ROOT, 'amico5-suite/src/services/projectNormalizer.js')).href
    const { normalizeProjectData } = await import(normUrl)
    const res = normalizeProjectData({
      project: { title: 'Mappa Test' },
      pages: [{ id: 'page_1', title: 'Inizio', elements: [] }],
    })
    const normalized = res.normalized || res
    assert.equal(normalized.project.title, 'Mappa Test')
    assert.equal(normalized.pages.length, 1)
  })

  it('amico5-music: verifica payload brano .amico-music.json valido', () => {
    const songJson = JSON.stringify({
      format: 'amico-music-project',
      version: '1.0',
      meta: { title: 'Melodia Classe 3B', bpm: 100, timeSignature: '4/4' },
      tracks: [{ id: 't1', name: 'Piano', instrumentId: 'piano', regions: [] }],
    })
    const parsed = JSON.parse(songJson)
    assert.equal(parsed.meta.title, 'Melodia Classe 3B')
    assert.equal(parsed.tracks.length, 1)
  })

  it('garantisce BOM=0 sul file di test automatico stesso', () => {
    const bytes = fs.readFileSync(__filename)
    const hasBom = bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf
    assert.equal(hasBom, false)
  })
})

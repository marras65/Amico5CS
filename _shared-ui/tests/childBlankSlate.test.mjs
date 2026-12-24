import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');

describe('Foglio Bianco standalone UI Bambino (Fase 1.uib.006)', () => {
  const slate = read('_shared-ui', 'ChildBlankSlate.vue');
  const sound = read('amico5-sound', 'src', 'App.vue');
  const music = read('amico5-music', 'src', 'App.vue');
  const motionWs = read('amico5-motion', 'src', 'components', 'scene', 'SceneMotionWorkspace.vue');
  const motionStore = read('amico5-motion', 'src', 'stores', 'sceneMotionStore.js');

  it('ChildBlankSlate espone i bottoni Nuova/Apri, tooltip e target tattile grande', () => {
    assert.match(slate, /data-cbs-new/);
    assert.match(slate, /data-cbs-open/);
    assert.match(slate, /aria-label/);
    assert.match(slate, /min-height:\s*56px/);
    assert.match(slate, /z-index:\s*1000/);
  });

  for (const [name, src, newLabel, openLabel] of [
    ['sound', sound, 'Nuovo Suono', 'Apri Audio'],
    ['music', music, 'Nuova Musica', 'Apri Musica'],
  ]) {
    it(`${name}: monta ChildBlankSlate solo in UI Bambino standalone, senza toccare il Dynamic Link`, () => {
      assert.match(src, /import ChildBlankSlate from '@shared-ui\/ChildBlankSlate\.vue'/);
      assert.ok(src.includes(`new-label="${newLabel}"`));
      assert.ok(src.includes(`open-label="${openLabel}"`));
      const m = src.match(/const showChildBlankSlate = computed\(\(\) =>([\s\S]*?)\n\)/);
      assert.ok(m, 'computed showChildBlankSlate mancante');
      assert.match(m[1], /isChildMode\.value/);
      assert.match(m[1], /!authorEditSession\.value/);
      assert.match(m[1], /!hasEditSessionParam/);
      assert.match(m[1], /!liveBookTarget\.value\.pageId/);
      assert.match(m[1], /!activeChildDrawer\.value/);
      assert.match(src, /editSession=/);
    });
  }

  it('motion: partenza vuota gia presente + nuovo bottone Personaggio Pronto (Stella Amica)', () => {
    assert.match(motionWs, /empty-stage-new-btn/);
    assert.match(motionWs, /empty-stage-open-btn/);
    assert.match(motionWs, /empty-stage-ready-actor-btn/);
    assert.match(motionWs, /Personaggio Pronto \(Stella Amica\)/);
    assert.match(motionWs, /store\.startNewSceneWithStarterActor\(\)/);
    assert.match(motionStore, /startNewSceneWithStarterActor\(\)/);
    assert.match(motionStore, /id: 'actor_stella_01'/);
  });
});

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');

describe('Scaffolding Narrativo — ChildCreativeSpark (Fase 1.uib.008)', () => {
  const spark = read('_shared-ui', 'ChildCreativeSpark.vue');
  const motion = read('amico5-motion', 'src', 'App.vue');
  const sound = read('amico5-sound', 'src', 'App.vue');

  it('ChildCreativeSpark espone bottone BeOS, popover giallo, ciclo idee e chiusura quadrata 28x28', () => {
    assert.match(spark, /Cosa posso fare adesso\?/);
    assert.match(spark, /Un'altra idea/);
    assert.match(spark, /data-ccs-trigger/);
    assert.match(spark, /data-ccs-popover/);
    assert.match(spark, /data-ccs-next/);
    assert.match(spark, /data-ccs-close/);
    assert.match(spark, /background:\s*#FFD800;/);
    assert.match(spark, /background:\s*#FFFBEA;/);
    assert.match(spark, /\.am-ccs-close\s*\{[\s\S]*?width:\s*28px;[\s\S]*?height:\s*28px;[\s\S]*?aspect-ratio:\s*1 \/ 1;/);
    assert.match(spark, /currentIndex\.value = \(currentIndex\.value \+ 1\) % total/);
  });

  it('ChildCreativeSpark non usa emoji nei pulsanti di comando', () => {
    const template = spark.slice(0, spark.indexOf('<script'));
    assert.doesNotMatch(template, /[\uD83C-\uDBFF][\uDC00-\uDFFF]/);
  });

  it('amico5-motion monta ChildCreativeSpark solo in UI Bambino con 5 spunti brevi', () => {
    assert.match(motion, /import ChildCreativeSpark from '@shared-ui\/ChildCreativeSpark\.vue'/);
    assert.match(motion, /<ChildCreativeSpark[\s\S]*?:visible="isChildMode"/);
    assert.match(motion, /const motionCreativeSparkPrompts = \[/);
    const block = motion.match(/const motionCreativeSparkPrompts = \[([\s\S]*?)\]/);
    assert.ok(block, 'array motionCreativeSparkPrompts mancante');
    const items = block[1].match(/'[^']+'/g) || [];
    assert.ok(items.length >= 5, `attesi almeno 5 spunti motion, trovati ${items.length}`);
  });

  it('amico5-sound monta ChildCreativeSpark solo in UI Bambino con 5 spunti brevi', () => {
    assert.match(sound, /import ChildCreativeSpark from '@shared-ui\/ChildCreativeSpark\.vue'/);
    assert.match(sound, /<ChildCreativeSpark[\s\S]*?:visible="isChildMode && !showChildBlankSlate"/);
    assert.match(sound, /const soundCreativeSparkPrompts = \[/);
    const block = sound.match(/const soundCreativeSparkPrompts = \[([\s\S]*?)\]/);
    assert.ok(block, 'array soundCreativeSparkPrompts mancante');
    const items = block[1].match(/'[^']+'/g) || [];
    assert.ok(items.length >= 5, `attesi almeno 5 spunti sound, trovati ${items.length}`);
  });
});

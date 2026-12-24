import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  clampAndRoundNumeric,
  resetNumericValue,
  startNumericScrub,
} from '../useNumericScrub.js';

describe('useNumericScrub.js — Micro-affordance numeriche Pro (Fase 2.uia.004)', () => {
  it('clampAndRoundNumeric rispetta min/max e arrotonda allo step', () => {
    assert.equal(clampAndRoundNumeric(150, { min: 0, max: 100, step: 1 }), 100);
    assert.equal(clampAndRoundNumeric(-20, { min: 0, max: 100, step: 1 }), 0);
    assert.equal(clampAndRoundNumeric(0.37, { min: 0, max: 1, step: 0.05 }), 0.35);
    assert.equal(clampAndRoundNumeric(1.24, { min: 0.1, max: 3, step: 0.1 }), 1.2);
  });

  it('resetNumericValue ripristina il valore di default invocando onChange', () => {
    let received = null;
    const res = resetNumericValue(100, (v) => { received = v; });
    assert.equal(res, 100);
    assert.equal(received, 100);
  });

  it('startNumericScrub aggiorna il valore su pointermove e pulisce i listener su pointerup', () => {
    const listeners = new Map();
    const prevWindow = globalThis.window;
    globalThis.window = {
      addEventListener(type, fn) { listeners.set(type, fn); },
      removeEventListener(type, fn) { if (listeners.get(type) === fn) listeners.delete(type); },
    };
    try {
      const updates = [];
      startNumericScrub({ button: 0, clientX: 100 }, {
        value: 50,
        min: 0,
        max: 100,
        step: 1,
        pixelsPerStep: 2,
        onChange: (v) => updates.push(v),
      });
      assert.ok(listeners.has('pointermove'));
      assert.ok(listeners.has('pointerup'));

      // Movimento sotto soglia (1px): ignorato per non interferire con dblclick
      listeners.get('pointermove')({ clientX: 101 });
      assert.equal(updates.length, 0);

      // +20px con pixelsPerStep=2 -> +10 -> 60
      listeners.get('pointermove')({ clientX: 120 });
      assert.equal(updates[updates.length - 1], 60);

      // Oltre max -> clamped a 100
      listeners.get('pointermove')({ clientX: 500 });
      assert.equal(updates[updates.length - 1], 100);

      // Rilascio -> pulizia listener
      listeners.get('pointerup')();
      assert.equal(listeners.size, 0);
    } finally {
      globalThis.window = prevWindow;
    }
  });
});

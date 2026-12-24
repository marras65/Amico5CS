// Helper puro per micro-affordance numeriche Pro (solo UI Adulto — Fase 2.uia.004).
// - Scrubbing orizzontale su etichetta (pointerdown -> pointermove -> pointerup)
// - Doppio clic su etichetta per reset al valore di default

export function clampAndRoundNumeric(rawValue, { min = -Infinity, max = Infinity, step = 1 } = {}) {
  const safeStep = Number(step) > 0 ? Number(step) : 1;
  const safeMin = Number.isFinite(min) ? min : -Infinity;
  const safeMax = Number.isFinite(max) ? max : Infinity;
  const clamped = Math.min(safeMax, Math.max(safeMin, Number(rawValue) || 0));
  const decimals = (String(safeStep).split('.')[1] || '').length;
  const snapped = Math.round(clamped / safeStep) * safeStep;
  const finalClamped = Math.min(safeMax, Math.max(safeMin, snapped));
  return Number(finalClamped.toFixed(Math.min(6, decimals)));
}

export function resetNumericValue(defaultValue, onChange) {
  if (typeof onChange !== 'function') return defaultValue;
  const val = Number(defaultValue);
  if (!Number.isFinite(val)) return defaultValue;
  onChange(val);
  return val;
}

export function startNumericScrub(event, options = {}) {
  if (!event || (event.button !== undefined && event.button !== 0)) return () => {};
  const {
    value = 0,
    min = -Infinity,
    max = Infinity,
    step = 1,
    pixelsPerStep = 2,
    onChange,
  } = options;
  if (typeof onChange !== 'function') return () => {};

  const startX = Number(event.clientX) || 0;
  const startValue = Number(value) || 0;
  const pxPerStep = Math.max(1, Number(pixelsPerStep) || 2);
  let moved = false;

  const onMove = (moveEvt) => {
    const dx = (Number(moveEvt.clientX) || 0) - startX;
    if (!moved && Math.abs(dx) < 2) return;
    moved = true;
    const fineFactor = moveEvt.shiftKey ? 0.25 : 1;
    const delta = (dx / pxPerStep) * step * fineFactor;
    const next = clampAndRoundNumeric(startValue + delta, { min, max, step });
    onChange(next);
  };

  const cleanup = () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', cleanup);
      window.removeEventListener('pointercancel', cleanup);
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', cleanup);
    window.addEventListener('pointercancel', cleanup);
  }

  return cleanup;
}

# Cantiere 3 — Presidio Artigianale Iconografia BeOS & Studio in Affinity

## Obiettivo
Dove il CSS procedurale non basta, armonizzare in **Affinity** la griglia isometrica BeOS R5 (`16×16` → `128×128`, coerenza della fonte luminosa a 45° dall'alto a sinistra, palette, bordo nero nitido e anti-aliasing controllato) per la UI Bambino e creare/rifinire icone vettoriali/raster ad alta precisione per le toolbar dense della UI Adulto (`.theme-pubcoderlike`).

## Deliverable
- Inventario completo di tutte le icone PNG/SVG/WEBP nei 7 moduli.
- Checklist operativa per intervento mirato in Affinity.
- Script `.mjs` di verifica dimensioni/deduplicazione e commit atomici cross-repo.

## Prompt di Avvio Chat 3

Contesto: AMICO 5 Creative Suite (ACS 2.0) — 7 repository in C:\Users\Max\Documents\AMICO5\.
Stiamo rifinendo l'identità visiva dual-mode: UI Bambino (.theme-amico4like, estetica tattile BeOS R5 con icone isometriche 16x16..128x128) e UI Adulto (.theme-pubcoderlike, dark studio stile PubCoder/DaVinci Resolve).

Obiettivo di questa chat (Cantiere 3):
1. Censire con uno script Node ESM tutte le icone PNG/SVG/WEBP presenti nei 7 repository (dimensioni in pixel, peso KB, path, duplicati tra moduli e stato di utilizzo).
2. Generare una checklist strutturata per l'intervento manuale mirato in Affinity:
   - Uniformazione luce a 45 gradi, contrasto bordi e griglia isometrica (16x16, 32x32, 48x48, 64x64, 128x128) per le icone BeOS UI Bambino.
   - Set di icone pulite ad alto contrasto per le toolbar della UI Adulto (.theme-pubcoderlike).
3. Creare uno script .mjs di deduplicazione/sincronizzazione e verifica dimensioni asset prima del commit atomico cross-repo.

Iniziamo con lo script PowerShell/Node di censimento completo delle icone nei 7 repository.
# Cantiere 4 — Orchestrazione Micro-Mattoncini `.mjs` & Allineamento Refactoring 3.1

## Obiettivo
Consolidare la catena di esecuzione atomica (micro-mattoncini `.mjs` in UTF-8 senza BOM) che traduce gli output di `rea`, Google Stitch e Affinity nei 7 repository mantenendo intatto lo strato logico/state di **Piano Refactoring 3.1**, proteggendo il formato `.amico` v5.0 e garantendo il sigillo finale di test e build.

## Deliverable
- Script orchestratore `scripts/orchestrate-visual-polish.mjs` con check AST zero-regressioni sulla logica Vue/JS.
- Micro-mattoncini `.mjs` di integrazione finale.
- Sigillo finale di release visiva con commit atomici e stato `CLEAN` su tutti e 7 i repository.

## Prompt di Avvio Chat 4

Contesto: AMICO 5 Creative Suite (ACS 2.0) — 7 repository in C:\Users\Max\Documents\AMICO5\ avanzati attraverso Piano Refactoring 3.1 e il piano Visual Polish [VP-01..VP-09].
Abbiamo già attivi in amico5-suite: npm run tokens:sync, npm run test:vp-all, npm run audit:visual:post e npm run audit:visual:diff.

Obiettivo di questa chat (Cantiere 4):
1. Costruire un orchestratore Node ESM cross-repo (scripts/orchestrate-visual-polish.mjs) che esegua in sequenza sicura: sync fogli condivisi, verifica AST che nessuna modifica CSS/template abbia alterato script/logica di Refactoring 3.1, test node:test, build Vite dei 7 moduli e audit Playwright.
2. Predisporre i micro-mattoncini .mjs di integrazione finale per consolidare le modifiche provenienti da rea, Google Stitch e Affinity.
3. Generare il sigillo finale di release visiva con commit atomici e stato CLEAN su tutti e 7 i repository.

Iniziamo ispezionando lo stato attuale dei test e degli script in amico5-suite e nei 6 moduli satelliti per progettare l'orchestratore unificato.
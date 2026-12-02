# Cantiere 2 — Riprogettazione Layout Critici con Google Stitch (`1366×768` & `1920×1080`)

## Obiettivo
Sbloccare i colli di bottiglia compositivi (distribuzione spazi tra canvas, timeline, stage e inspector, specialmente su laptop aula `1366×768` e in `.theme-pubcoderlike`) partendo dagli screenshot reali già catturati da Playwright in `docs/audit-visual/post-refactoring/`, prototipando su **Google Stitch** e traducendo le proporzioni vincenti nel CSS scoped dei componenti Vue.

## Deliverable
- Layout rifiniti nei `.vue` dei moduli critici (`amico5-editor`, `amico5-motion`, `amico5-music`, `amico5-sound`).
- Verifica visiva con `npm run audit:visual:post` + `npm run audit:visual:diff` (zero regressioni ergonomiche).
- Commit atomici cross-repo.

## Prompt di Avvio Chat 2

Contesto: AMICO 5 Creative Suite (ACS 2.0) — 7 repository in C:\Users\Max\Documents\AMICO5\.
Abbiamo già catturato tutti i 112 screenshot Playwright (1920x1080 e 1366x768, UI Bambino .theme-amico4like e UI Adulto .theme-pubcoderlike) in amico5-suite/docs/audit-visual/post-refactoring/ e abbiamo attiva la suite contrattuale npm run test:vp-all.

Obiettivo di questa chat (Cantiere 2):
1. Selezionare e raggruppare gli screenshot 1366x768 (laptop aula) e 1920x1080 (LIM) con maggiore densità visiva (canvas + timeline + inspector in UI Adulto e aree operative in UI Bambino).
2. Preparare i brief visivi e i vincoli ergonomici (target touch >= 44px per bambini 8-9 anni, pulsante esplicito di conferma, zero regressioni sulla logica Vue/Pinia/state di Refactoring 3.1) da dare in pasto a Google Stitch.
3. Tradurre le soluzioni compositive validate su Stitch in micro-mattoncini .mjs per aggiornare layout e scoped CSS dei componenti .vue nei 7 moduli, verificando il risultato con npm run audit:visual:post e npm run audit:visual:diff.

Partiamo con uno script PowerShell/Node che estragga e apra i candidati prioritari da docs/audit-visual/post-refactoring/ per il passaggio su Google Stitch.
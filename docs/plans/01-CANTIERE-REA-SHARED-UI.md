# Cantiere 1 — Distillazione Grammatica Visiva (`rea` & Craft Anything → `_shared-ui`)

## Obiettivo
Estrarre i rapporti reali di contrasto, curve luce/ombra dei bevel BeOS R5, densità delle toolbar di DaVinci Resolve/PubCoder e gerarchia grigi caldi vs neutri tramite **Reverse Engineer Anything (`rea`)** e **Craft Anything**, distillandoli nei design token condivisi (`_shared-ui` / `amico5-tokens.css`) e propagandoli su tutti e 7 i moduli con `npm run tokens:sync`.

## Deliverable
- Token canonici aggiornati in `_shared-ui` / `amico5-tokens.css`.
- Sincronizzazione e verifica `npm run test:vp-all` + `npm run audit:visual:diff`.
- Commit atomici cross-repo.

## Prompt di Avvio Chat 1

Contesto: AMICO 5 Creative Suite (ACS 2.0) — 7 repository offline-first in C:\Users\Max\Documents\AMICO5\ (amico5-suite + 6 moduli satelliti: editor, motion, paint, sound, music, map).
Abbiamo appena completato l'infrastruttura CSS e l'audit Playwright [VP-01..VP-09] (report in amico5-suite/docs/audit-visual/VP-COMPLETION-REPORT.md) con i fogli sincronizzati amico5-tokens.css, amico5-primitives.css, amico5-theme-bridge.css e amico5-guardrails.css.

Obiettivo di questa chat (Cantiere 1):
1. Allineare la struttura condivisa (_shared-ui / src/styles/) come Single Source of Truth.
2. Preparare i pacchetti di analisi e i prompt operativi per Reverse Engineer Anything (rea) e Craft Anything al fine di distillare:
   - Rapporti esatti di contrasto e bevel luce/ombra 1px/2px di BeOS R5 reale per UI Bambino (.theme-amico4like, linguette #FFCB00/#FFD800).
   - Densità toolbar e gerarchia grigi neutri/caldi stile DaVinci Resolve e PubCoder per UI Adulto (.theme-pubcoderlike).
3. Tradurre i valori estratti in micro-mattoncini .mjs atomici, aggiornare i token, sincronizzare i 7 repo con npm run tokens:sync, verificare con npm run test:vp-all e preparare i commit atomici.

Iniziamo verificando l'eventuale cartella _shared-ui nel workspace e predisponendo il primo micro-mattoncino per rea / Craft Anything (dammi comandi PowerShell/Node pronti da eseguire).
# PIANO OPERATIVO: VisualAdjust.md (Rifinitura Estetica e UX "UI Bambino")
**Percorso target:** `/docs/plans/VisualAdjust.md`  
**Stato:** Allineato a `_shared-ui/` e `docs/stile-ui-temi.md` (Regola 0) — Parallelo a Refactoring 3.1 (`[V31-G8]`)  
**Obiettivo:** Portare l'interfaccia di **AMICO 5 Creative Suite** (con focus prioritario sulla *UI Bambino*) a livello semi-pro, eliminando le emoji segnaposto, unificando il caricamento dei font condivisi e rifinendo ergonomia, spaziature e finitura BeOS R5 / Amico4Like senza interferire con Antigravity.

---

## 1. Stato Reale Rilevato nell'Audit (`_shared-ui/`)
1. **Alias `@shared-ui` e Token già agganciati:** Tutti e 7 i moduli importano già `@shared-ui/amico5-tokens.css` e `@shared-ui/amico5-controls.css` nei rispettivi `src/main.js` e mappano `@shared-ui` in `vite.config.js`.
2. **Gap Font Condiviso (`amico5-fonts.css`):** Nessun `main.js` importa ancora `@shared-ui/amico5-fonts.css` (in particolare `amico5-suite` è completamente privo di `@font-face` per `ChicagoKare-Regular`).
3. **Gap Iconografia (473 Emoji in `<template>` + 365 in `<script>`):** Molti pulsanti della *UI Bambino* usano ancora emoji invece delle icone BeOS isometriche già pronte in `_shared-ui/icons/beos/` (mappate in `_shared-ui/AUDIT-VISIVO-SUITE.md` §3).
4. **Regola 0 (`docs/stile-ui-temi.md`):**
   - **UI Bambino (`[data-ui-mode="child"]` / `.theme-amico4like`):** `border-radius: 0`, font `Chicago` (no antialiasing, pavimento leggibilità), bordi 3D bevel, linguette/hover giallo BeOS `#FFD800` / `#FFCC00`, bottoni grandi ben distanziati per LIM e mouse (8-9 anni).
   - **UI Adulto (`[data-ui-mode="adult"]` / `.theme-pubcoderlike`):** Dark `#252526` / `#1E1E1E`, accento fucsia `#FF4A60`, font `Segoe UI` / `Inter` antialiased, angoli `4px`/`8px`.
   - **Direttiva Icone:** Qualsiasi cambio di stile grafico delle icone esistenti va discusso prima; la sostituzione delle **emoji** con le icone BeOS canoniche di `_shared-ui/icons/beos/` è invece approvata e prioritaria.

---

## 2. Regole Auree di Isolamento (Zero Conflitti con Antigravity)
1. **Perimetro File Consentito:**
   - Cartella `_shared-ui/` (`amico5-tokens.css`, `amico5-controls.css`, `amico5-fonts.css`, `icons/`).
   - Fogli di stile CSS (`src/style.css`, `src/styles/*.css`, `src/assets/retro-fonts.css`).
   - Markup `<template>` / attributi visivi nei componenti `.vue` **solo** per sostituire emoji con `<img>` BeOS o applicare classi `.am-*` (vietato toccare `<script>` logico, store Pinia, IPC o parser `.amico`).
2. **Divieto di Rinomina Asset Esistenti:** Non rinominare i file PNG già presenti nelle cartelle locali `src/assets/icons/` dei moduli durante il Refactoring 3.1 (rimandato a Post-3.1). Usare gli import da `@shared-ui/icons/beos/...` per le nuove sostituzioni.
3. **Commit Atomici:** Prefisso `[VA-XX]` + verifica UTF-8 senza BOM (`EF BB BF` assente).

---

## 3. Roadmap Operativa a Micro-Mattoni (Eseguibile con Regia + DeepSeek)

### Fase 1: Fondamenta Condivise (`[VA-01]` – `[VA-02]`)
- [x] **`[VA-02]` Audit Asset & CSS:** Completato con `tools/audit-assets.ps1` + incrocio con `_shared-ui/AUDIT-VISIVO-SUITE.md`.
- [x] **`[VA-01]` Aggancio `@shared-ui/amico5-fonts.css` & Fix `amico5-suite`:** Importare `@shared-ui/amico5-fonts.css` nei `main.js` dei 7 moduli (a partire da `amico5-suite` che oggi non carica `Chicago`) e riallineare i fallback font in `retro-fonts.css` secondo `stile-ui-temi.md` §14 D1 (`Segoe UI` prima di `Inter` in Adulto).

### Fase 2: Ergonomia & Rifinitura "UI Bambino" nei CSS (`[VA-03]` – `[VA-05]`)
- [x] **`[VA-03]` Potenziamento `_shared-ui/amico5-controls.css` (Target Tattili Bambino):** Garantire altezze minime generose (`min-height: 38px–44px` per pulsanti barra strumenti Bambino), spaziature nette (`gap: 8px`), contrasto testo `#111111` su pannelli `#D8D8D8` e tab `#FFD800`, stato `:active` meccanico netto.
- [x] **`[VA-04]` Audit & Pulizia CSS `amico5-editor` e `amico5-motion`:** Allineare `.amico-modal-titlebar` al gradient `#000080 → #1084D0` (`stile-ui-temi.md` §14 D2) e rimuovere override locali ridondanti che confliggono con `amico5-tokens.css`.
- [ ] **`[VA-05]` Audit & Pulizia CSS `amico5-paint`, `amico5-sound`, `amico5-music`, `amico5-map`, `amico5-suite`:** Uniformare dimensioni pulsanti, barre strumenti e pannelli della *UI Bambino* alle classi `.am-*` di `_shared-ui`.

### Fase 3: Sostituzione Emoji → Icone BeOS Canoniche (`[VA-06]` – `[VA-09]`)
*(Usando la tabella canonica di `_shared-ui/AUDIT-VISIVO-SUITE.md` §3.1 e importando da `@shared-ui/icons/beos/`)*
- [ ] **`[VA-06]` `amico5-suite` & `amico5-paint`:** Sostituire le emoji nei `<template>` (`ClassroomCatalog.vue`, `App.vue`, `GuidedTourOverlay.vue`, `VectorMagicModal.vue`).
- [ ] **`[VA-07]` `amico5-music`:** Sostituire le 55 emoji in `ChildSoundBrowser.vue`, `ChildChordStrips.vue`, `ChildBrickTimeline.vue` e barra principale con le icone BeOS (`REC.png`, `PLAY.png`, `STOP.png`, `LUCCHETTO_chiuso.png`, ecc.).
- [ ] **`[VA-08]` `amico5-sound` & `amico5-map`:** Sostituire le emoji nei controlli principali Bambino e `TeleprompterOverlay.vue`.
- [ ] **`[VA-09]` `amico5-editor` & `amico5-motion` (UI Bambino):** Sostituire le emoji in `FloatingComandi.vue`, `BookIconPickerModal.vue`, `SceneKidDock.vue`, `ScrollyKidDock.vue`.

---

## 4. Ticket Rimandati a Post-Refactoring 3.1
- `[POST-3.1-A]` Sostituzione array emoji negli `<script>` (`DrawToolsModal.vue`, `ChildBrickTimeline.vue`, ecc.) e dedup dei 251 file duplicati tra `editor` e `motion`.
- `[POST-3.1-B]` Normalizzazione nomi file PNG legacy con spazi/maiuscole in `src/assets/icons/`.
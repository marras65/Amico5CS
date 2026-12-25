# Amico 5.0 Creative Suite (ACS 2.0)

**Amico 5.0 Creative Suite** è un ecosistema desktop e web **100% offline-first** dedicato alla creazione di libri ipermediali, narrazioni interattive, illustrazioni, animazioni, sound design e colonne sonore per la scuola primaria, secondaria e la didattica inclusiva[cite: 2, 3, 4, 15].

La suite è composta da un **orchestratore desktop** (`amico5-suite`) e da **6 studi creativi specializzati** (`Author`, `Paint`, `Sound`, `Motion`, `Map`, `Music`) che condividono un design system unificato (`_shared-ui/`), il motore di stato sincronizzato **Libro Vivo** e il formato contenitore non distruttivo **`.amico v5.0`**.

---

## I 7 Moduli dell'Ecosistema

| Modulo | Cartella | Porta Dev | Ruolo & Ispirazione |
| :--- | :--- | :---: | :--- |
| **Suite Hub** | `amico5-suite` | `5173` | Scrivania virtuale con Dock verticale **NeXTSTEP / OPENSTEP**, gestione finestre in stile **BeOS R5** con safe-zone anti-sovrapposizione icone, **Catalogo d'Aula** (IndexedDB), boot animato stile Haiku con jingle Web Audio e orchestrazione del **Libro Vivo**. |
| **Amico Author** | `amico5-editor` | `5174` | Editor principale di libri ipermediali (stage logico 16:9 `1920×1080`), pagine, layer sovrapposto (`overlayLayer`), hotword, hotspot, azioni e compilatore **HTML5/ZIP standalone offline**. |
| **Amico Paint Studio** | `amico5-paint` | `5175` | Studio grafico ibrido raster + vettoriale (ispirato a *Photoshop* e *Illustrator*): livelli, maschere, metodi di fusione, penna Bézier, *Matita Magica*, *Foglio da Lucido*, operazioni booleane ed export PNG/SVG. |
| **Amico Sound Studio** | `amico5-sound` | `5176` | Sound design scenico, foley e registrazione vocale (ispirato a *Audition* e *Nuendo*): *Quadrato Magico XY*, *Scatola dei Passi*, *Bruco Sonoro*, *Pentagramma dei Rumori*, sintetizzatore procedurale, DSP (EQ 3 bande, WSOLA, riverbero, limiter) e Teleprompter anti-Larsen. |
| **Amico Motion Studio** | `amico5-motion` | `5177` | Animazione e regia a 3 livelli (ispirato a *Tumult Hype*, *After Effects* e *DaVinci Resolve*): modulo *Frame-by-Frame* (con Onion Skin e lip-sync), *Animazione Scene & Oggetti* (Bone IK 2D, fisica RK4, macchina a stati, Graph Editor Bézier) e *Scrollytelling 3D*. |
| **Amico Map Studio** | `amico5-map` | `5178` | Mappatura narrativa e regia strutturale (ispirato a *Figma/FigJam* e *Twine*): nodi 16:9 live, capitoli/sub-flow, auto-layout BFS, diagnostica automatica con audit a 6 anomalie (pagine orfane, vicoli ciechi, link rotti, loop infiniti) e auto-fix in 1 clic. |
| **Amico Music Studio** | `amico5-music` | `5179` | Composizione musicale accessibile *"a zero stecche"* (ispirato a *GarageBand* e *Logic Pro*): *Smart Chords*, *Beat Sequencer*, *Live Loops*, *Piano Roll MIDI*, curve di automazione SVG, import/export `.mid` (SMF 0/1) e rendering offline WAV PCM 16/24-bit.[cite: 2, 3, 4, 6, 8, 10] |

---

## Caratteristiche Architetturali Principali

### 1. Doppia Interfaccia Adattiva (`_shared-ui/`)
Tutti i 7 moduli importano il design system condiviso tramite l'alias `@shared-ui` e supportano la commutazione dinamica tra due binari visivi sincronizzati via `postMessage` (`AMICO_THEME_CHANGE`):
* **UI Bambino (`[data-ui-mode="child"]`):** interfaccia tattile e semplificata in stile retrò **BeOS R5 / Haiku**, icone isometriche PNG/SVG e font bitmap **Chicago** (`ChicagoKare-Regular.woff2`) ospitato localmente.
* **UI Adulto / Docente (`[data-ui-mode="adult"]`):** interfaccia workstation professionale in stile **PubCoder Dark**, con **Menu Bar Pro** unificata (`AdultMenuBar.vue`), Inspector parametrici, Timeline e accesso completo agli strumenti avanzati.[cite: 2, 6]

### 2. Il Motore "Libro Vivo" & Dynamic Link
La Suite trasforma i 7 moduli da app isolate in un ambiente di authoring continuo basato su **Single Source of Truth**:
* **`activeBookStore.js` (`amico5-suite`):** mantiene il progetto attivo in **IndexedDB** (`Amico5ActiveBookDB`) con versioning monotono (`revision`), controllo ottimistico (`STALE_REVISION`), patch incrementali (`full | page | object | backpack`) e **Zainetto condiviso**.
* **`contextStackService.js`:** stack di navigazione contestuale **LIFO** per passare da un modulo all'altro (es. *Map → Author → Motion → Music → Sound*) rientrando automaticamente al chiamante al salvataggio.
* **`amicoBookClient.js`:** protocollo `postMessage` v2 (`AMICO_APP_READY`, `AMICO_BOOK_SYNC`, `AMICO_BOOK_COMMIT`, `AMICO_CONTEXT_ENTER`, `AMICO_CONTEXT_COMMIT_AND_RETURN`) con retrocompatibilità completa v1 e fallback standalone trasparente (`?editSession=<base64-utf8>`).[cite: 2]

### 3. Formato `.amico v5.0` (ZIP Non Distruttivo)
I progetti sono archivi **ZIP standard** (gestiti con `JSZip`) codificati rigorosamente in **UTF-8 senza BOM**, leggibili e scrivibili simmetricamente da *Suite*, *Author*, *Motion* e *Map*:
* **`project.json`:** metadati, `pages[]`, `overlayLayer` (sfondo condiviso) e array canonico `assets[]`.
* **`assets/`:** risorse binarie incorporate con logica *embed on-demand / tree-shaking* (immagini PNG/SVG, audio WAV, font WOFF2 con subsetting).
* **Separazione non distruttiva:** ogni oggetto separa le azioni interattive (`actions[]`) dalla cinematica (`motion{}`: percorsi Bézier, fisica RK4, macchina a stati, timeline, soundSync). Tutti i normalizzatori applicano il **passthrough difensivo** dei campi sconosciuti per preservare dati creati da altri moduli.[cite: 2, 3]

### 4. Stack Tecnologico
* **Frontend:** Vue 3 (`<script setup>` / Composition API), Vite 6, Pinia (`amico5-editor`).
* **Grafica & Audio:** Canvas 2D, SVG vettoriale, Web Audio API nativa (`AudioContext`, `OfflineAudioContext`, zero dipendenze audio esterne).
* **Persistenza & Packaging:** IndexedDB, JSZip, Electron (`amico5-desktop`).
* **Testing:** Vitest + `node:test`.[cite: 3, 10]

---

## Esecuzione e Distribuzione

### Versione Desktop Compilata (`amico5-desktop/`)
Il wrapper Electron incapsula le 7 build statiche di produzione (`base: './'`) con un micro-server HTTP interno zero-dipendenze (`127.0.0.1:5173..5179`), abilitando permessi nativi per microfono (`Sound`/`Music`), appunti (`Paint`) e finestre di salvataggio file.

```bash
cd amico5-desktop
npm install
npm start          # Sincronizza le 7 app da AMICO5-USB-RELEASE/apps/ e avvia Electron

# PIANO OPERATIVO `TUTORIAL.MD` — Sistema Didattico Integrato AMICO 5 Creative Suite

> **Documento Master — Stato: Completato `[TUT-01]` → `[TUT-07]` | `[TUT-08]` pronto / opzionale**  
> **Architettura:** *Single Source of Truth* (`tutorials-data/`) → 3 output sincronizzati (PDF A4 Fronte/Retro plastificabili, Guida HTML offline integrata nella Suite, Video-guide 1080p con copione **VoiceBox**).  
> **Target primario:** Bambini 6–10 anni (*UI Bambino* stile BeOS R5) + Scheda di supporto docenti (*UI Adulto* PubCoder Dark).

---

## 1. Architettura *Single Source of Truth* (`tutorials-data/`)

Ogni tutorial nasce **una sola volta** come file JSON validato contro `tutorials-data/schema/tutorial.schema.json` e alimenta deterministicamente **3 canali sincronizzati**:

```text
tutorials-data/
├── schema/tutorial.schema.json     # Contratto formale validato (6 passi, max 15 parole/passo)
├── index-70.json                   # Catalogo master dei 70 tutorial base (.01)
├── screenshots/                    # Catture Playwright automatiche 1920x1080 (UI Bambino)
└── cards/<ID>.json                 # Schede singole (es. Ed001.01.json ... Su010.01.json)
        │
        ├──▶ [1] PDF A4 Fronte/Retro Stile BeOS (2 pagine plastificabili per aula/LIM)
        │        • Fronte (Pag. 1): Titolo BeOS, Obiettivo Bambino, Passi 1–4 con screenshot + highlightBox
        │        • Retro  (Pag. 2): Passi 5–6, Trucco BeOS, Sfida Lampo (3 mosse), Scheda Docente
        │
        ├──▶ [2] Guida Operativa .html Offline-First (icona Libro Rosso in amico5-suite)
        │        • Navigabile 100% offline, filtro per modulo/ID, ricerca istantanea, stampa A4 diretta
        │
        └──▶ [3] Video-Guide Animate .mp4 1080p (YouTube / Archivio Scuola)
                 • Copione voiceover strutturato per scene con marker [PAUSA] pronto per VoiceBox
                 • Animazione callout + frecce sui frame Playwright ad alta risoluzione
```

### Vincoli Editoriali & Didattici
- **Linguaggio Bambino:** frasi brevi e concrete (massimo **15 parole** per passo in `textChild`), coerenti con la barra superiore unificata (`APRI`, `SALVA`, `INVIA AD AMICO`, `CREAZIONE GUIDATA`) e con gli strumenti reali della *UI Bambino*.
- **Doppia Voce:** ogni scheda affianca al percorso semplificato per l'alunno una `teacherSheet` (obiettivo didattico, prerequisiti, collegamenti cross-modulo, checklist d'aula in 3 punti) e note `teacherNoteAdult` per il docente.
- **Encoding & Integrità:** tutti i file sorgente (`.md`, `.json`, `.html`) sono rigorosamente **UTF-8 senza BOM (`BOM=0`)**.

---

## 2. Sistema di Codifica ID Univoco ed Espandibile

Ogni scheda è identificata dal codice `<Modulo><001..010>.<01..99>`:
- **`<Modulo>`** (2 lettere): identifica uno dei 7 moduli della Suite.
- **`<001..010>`**: i 10 nuclei operativi progressivi del modulo (dalla prima apertura al flusso completo *Libro Vivo*).
- **`.<01..99>`**: livello/variante espandibile (`.01` = scheda base obbligatoria del catalogo 70; `.02..99` = approfondimenti, sfide avanzate o varianti per classe quarta/quinta).

| Prefisso | Modulo | Repository | Range Base (`.01`) |
| :---: | :--- | :--- | :---: |
| **`Ed`** | **Amico Author** | `amico5-editor` | `Ed001.01` .. `Ed010.01` |
| **`Pt`** | **Amico Paint Studio** | `amico5-paint` | `Pt001.01` .. `Pt010.01` |
| **`Sd`** | **Amico Sound Studio** | `amico5-sound` | `Sd001.01` .. `Sd010.01` |
| **`Mt`** | **Amico Motion Studio** | `amico5-motion` | `Mt001.01` .. `Mt010.01` |
| **`Mu`** | **Amico Music Studio** | `amico5-music` | `Mu001.01` .. `Mu010.01` |
| **`Mp`** | **Amico Map Studio** | `amico5-map` | `Mp001.01` .. `Mp010.01` |
| **`Su`** | **Amico Suite Hub** | `amico5-suite` | `Su001.01` .. `Su010.01` |

---

## 3. Roadmap Operativa a Micro-Mattoni (`[TUT-01]` → `[TUT-08]`) & Checklist di Chiusura

| Stato | Step | Descrizione | Output Reale su Disco |
| :---: | :---: | :--- | :--- |
| `[x]` | **`[TUT-01]`** | Creazione Piano Master, JSON Schema formale e catalogo completo dei 70 tutorial `.01` | `docs/plans/Tutorial.md`, `tutorials-data/schema/tutorial.schema.json`, `tutorials-data/index-70.json` |
| `[x]` | **`[TUT-02]`** | Motore Guida Operativa interattiva HTML offline (`file:///`) + generatore PDF A4 Fronte/Retro stile BeOS + cablaggio icona Libro rosso in `amico5-suite` | `guida-operativa/index.html`, `tools/tutorial-builder/{import-notebooklm,bundle-data,build-pdfs}.mjs`, `amico5-suite` (`main` @ `94dfe1e`) |
| `[x]` | **`[TUT-03]`** | Agente Playwright di cattura automatica screenshot reali `16:9` (`1280×720 @2x`) in *UI Bambino* sui 7 moduli con evidenziazione BeOS gialla `#FFD800` | `tools/tutorial-builder/cattura-screenshots.mjs`, `tutorials-data/screenshots/` (**420/420 PNG**), `CATTURA_SCREENSHOT.{bat,command}` |
| `[x]` | **`[TUT-04]`** | Estrazione e validazione database JSON primi moduli (`Ed`, `Pt`, `Su`) con pulizia automatica marcatori `cite:` | `tutorials-data/cards/{ed,pt,su}*.json` (30/30 JSON validi, `0` residui `cite:`) |
| `[x]` | **`[TUT-05]`** | Estrazione e validazione database JSON restanti moduli (`Sd`, `Mt`, `Mu`, `Mp`) e completamento 70/70 schede | `tutorials-data/cards/{sd,mt,mu,mp}*.json` (**70/70 JSON** completi) |
| `[x]` | **`[TUT-06]`** | Compilazione unificata offline-first della Guida Operativa HTML (con lightbox click-to-zoom e copione VoiceBox) e dei 77 PDF A4 con screenshot reali | `tools/tutorial-builder/compila-tutto.mjs`, `guida-operativa/data/tutorials-bundle.js`, `output-pdf/` (**70 PDF singoli** + **7 `FASCICOLO-*.pdf`**), `COMPILA_TUTORIAL.{bat,command}` |
| `[x]` | **`[TUT-07]`** | Sincronizzazione dei 70 copioni VoiceBox (`INTRO`, `PASSI 1-4`, `PASSI 5-6`) con pulsante *Copia testo per Teleprompter* e audit integrità `BOM=0` | Copioni integrati nei 70 JSON e nella vista *Docente / LIM* della Guida HTML + verifica `BOM=0` su tutti i file testuali |
| `[ ]` | **`[TUT-08]`** | *(Pronto / Opzionale)* Assemblaggio Video-Guide `.mp4` 1080p per YouTube / Archivio Scuola con tracce audio VoiceBox | Tutti i 70 copioni VoiceBox (`INTRO`, `PASSI 1-4`, `PASSI 5-6`) e i 420 frame visivi `16:9` sono già pronti e sincronizzati su disco, in attesa delle registrazioni vocali |

---

## 4. Catalogo Completo dei 70 Tutorial Base (`.01`)

### A. Amico Author (`Ed001.01` – `Ed010.01` | `amico5-editor`)
| ID | Titolo Bambino | Titolo Docente |
| :---: | :--- | :--- |
| `Ed001.01` | Crea il tuo primo Libro Vivo | Nuovo progetto `.amico v5.0`, titolo e copertina |
| `Ed002.01` | Scrivi una storia con i caratteri grandi | Inserimento caselle di testo, font leggibili e colori |
| `Ed003.01` | Metti un disegno o una foto sulla pagina | Importazione immagini, ridimensionamento e cornici |
| `Ed004.01` | Disegna forme colorate e frecce | Forme geometriche, linee e ordine davanti/dietro |
| `Ed005.01` | Fai leggere il testo ad alta voce | Azioni interattive: pulsante parlante (TTS) e hotword |
| `Ed006.01` | Aggiungi nuove pagine e girale con magia | Gestione pagine e 15 transizioni animate |
| `Ed007.01` | Crea un pulsante che porta a un'altra pagina | Collegamenti ipertestuali e bivi narrativi (`goto-page`) |
| `Ed008.01` | Inserisci un quiz o un gioco Memory | Widget didattici interattivi (Quiz, Vero/Falso, Memory) |
| `Ed009.01` | Guarda il tuo libro in Anteprima F2 | Modalità Lettore F2 e controllo interazioni |
| `Ed010.01` | Salva il libro e portalo su chiavetta | Salvataggio `.amico` e export HTML5 Standalone / EPUB3 |

### B. Amico Paint Studio (`Pt001.01` – `Pt010.01` | `amico5-paint`)
| ID | Titolo Bambino | Titolo Docente |
| :---: | :--- | :--- |
| `Pt001.01` | Scegli matita, pennarello e colori | Barra strumenti BeOS, palette 16 colori e dimensioni tratto |
| `Pt002.01` | Colora dentro i bordi con il Secchiello | Riempimento Flood-Fill e sinergia "Libro da Colorare" |
| `Pt003.01` | Cancella e torna indietro senza paura | Gomma, Undo/Redo per livello e zoom con Manina |
| `Pt004.01` | Decora con i 96 timbri magici | Catalogo timbri emoticon, ricerca e posizionamento |
| `Pt005.01` | Disegna linee lisce con la Matita Magica | Modalità Vettoriale e Smart Smoothing automatico |
| `Pt006.01` | Usa le forme pronte e girale come vuoi | 6 forme vettoriali, rotazione, specchio e modifica nodi |
| `Pt007.01` | Ricalca un disegno col Foglio da Lucido | Stage Dual-Layer e attivazione `tracingLayer` al 35% |
| `Pt008.01` | Ritaglia, sposta e duplica un pezzo di disegno | Selezione rettangolare/lasso, barra flottante e Crop |
| `Pt009.01` | Trasforma un disegno in vettori con Vector Magic | Vettorializzazione guidata RASTER → VECTOR |
| `Pt010.01` | Invia il disegno trasparente ad Amico Author | Salvataggio PNG trasparente e `INVIA AD AMICO` (`.paint.json`) |

### C. Amico Sound Studio (`Sd001.01` – `Sd010.01` | `amico5-sound`)
| ID | Titolo Bambino | Titolo Docente |
| :---: | :--- | :--- |
| `Sd001.01` | Suona i 10 effetti magici istantanei | Preset magici procedurali con Round-Robin organico |
| `Sd002.01` | Disegna suoni nel Quadrato Magico | Performance Pad XY e cattura automatica al tocco |
| `Sd003.01` | Fai camminare il personaggio nella Scatola dei Passi | Foley dinamico a doppio pad (4 calzature × 5 superfici) |
| `Sd004.01` | Crea il meteo nella Ruota del Tempo e Natura | Generatore ambientale (Bosco, Temporale, Cortile) |
| `Sd005.01` | Registra la tua voce come in radio | Registrazione vocale con VU-Meter e controllo livello |
| `Sd006.01` | Leggi la storia con il Teleprompter | Gobbo elettronico, velocità scorrimento e `Avvia con REC` |
| `Sd007.01` | Taglia gli errori con il Bruco Sonoro | Editing non distruttivo Top & Tail, fade in/out e volume |
| `Sd008.01` | Rendi la voce più chiara e pulita | Filtri voce didattici (`Pulisci Soffio`, `Voce Forte`) |
| `Sd009.01` | Metti i suoni in fila nel Pentagramma dei Rumori | Timeline multi-corsia, mattoncini illustrati e calamita |
| `Sd010.01` | Invia voce e rumori al tuo Libro Vivo | Export WAV 16-bit e `INVIA AD AMICO` (`.sound.json`) |

### D. Amico Motion Studio (`Mt001.01` – `Mt010.01` | `amico5-motion`)
| ID | Titolo Bambino | Titolo Docente |
| :---: | :--- | :--- |
| `Mt001.01` | Fai muovere Stella Amica sullo stage | Workspace Attore `1920×1080` e anteprima immediata |
| `Mt002.01` | Scegli l'umore del personaggio | I 4 Umori automatici (`riposo`, `curiosità`, `tocco`, `volta_pagina`) |
| `Mt003.01` | Disegna il percorso che deve seguire | Tracciamento traiettoria fluida con curve Bézier |
| `Mt004.01` | Fallo rimbalzare come gelatina o palla | Materiali fisici a molla (`spugna`, `tennis`, `gelatina`, `pietra`) |
| `Mt005.01` | Crea un piccolo cartone Frame by Frame | Animazione fotogramma per fotogramma e carta velina (Onion Skin) |
| `Mt006.01` | Fai parlare il personaggio a ritmo di voce | Lip-Sync guidato dall'audio in Frame by Frame |
| `Mt007.01` | Metti in scena più attori nella Regia | Workspace Regia Scena e barra laterale attori |
| `Mt008.01` | Scegli una transizione spettacolare tra le pagine | Effetti di ingresso/uscita e transizioni DeckCraft |
| `Mt009.01` | Sincronizza i movimenti con musica e rumori | Handoff contestuale verso Sound Studio e Music Studio |
| `Mt010.01` | Invia l'animazione pronta ad Amico Author | Commit `INVIA AD AMICO` e verifica in Anteprima F2 |

### E. Amico Music Studio (`Mu001.01` – `Mu010.01` | `amico5-music`)
| ID | Titolo Bambino | Titolo Docente |
| :---: | :--- | :--- |
| `Mu001.01` | Scegli lo strumento musicale preferito | Browser strumenti illustrati BeOS e anteprima timbri |
| `Mu002.01` | Suona senza stecche con le Strisce Accordi | Smart Chords diatonici (Alto, Centro, Basso) e scala guidata |
| `Mu003.01` | Attiva l'Autoplay con 1, 2 o 3 dita | Pattern arpeggio automatici (4 posizioni × intensità) |
| `Mu004.01` | Cambia l'umore della tua musica | Scelta tonalità/scala e lucchetto Pentatonica "Zero Stecche" |
| `Mu005.01` | Accendi il ritmo nel Beat Sequencer | Griglia ritmica a lucine per batteria e percussioni |
| `Mu006.01` | Registra una melodia sulla pista dei mattoncini | Count-in *Pronti... Via!* e registrazione a battute |
| `Mu007.01` | Sposta o duplica i mattoncini musicali | Timeline a blocchi con snap rigoroso a battuta |
| `Mu008.01` | Scegli la velocità: tartaruga, lepre o razzo | Controllo BPM figurato (`80 / 100 / 130 BPM`) |
| `Mu009.01` | Riprendi un blocco dal Cestino Recuperabile | Annulla gigante e recupero sicuro da `trashBin` |
| `Mu010.01` | Invia la colonna sonora al tuo Libro Vivo | Salvataggio `.amico-music.json` e `INVIA AD AMICO` (WAV) |

### F. Amico Map Studio (`Mp001.01` – `Mp010.01` | `amico5-map`)
| ID | Titolo Bambino | Titolo Docente |
| :---: | :--- | :--- |
| `Mp001.01` | Crea la mappa della tua storia | Infinite Canvas, aggiunta pagine e navigazione zoom/pan |
| `Mp002.01` | Scegli un modello pronto per ogni pagina | Applicazione dei 4 template 16:9 (`Copertina`, `Doppia Colonna`, `Bivio`, `Quiz`) |
| `Mp003.01` | Aggiungi blocchi di testo, immagini e suoni | Inserimento e riordino dei 4 blocchi wireframe sulla card |
| `Mp004.01` | Collega una pagina all'altra con una freccia | Drag-to-connect tra porte ingresso/uscita e archi Bézier |
| `Mp005.01` | Costruisci un bivio: scelta A o scelta B | Struttura libro-game con rami multipli e pulsanti collegati |
| `Mp006.01` | Riordina tutta la mappa con un clic | Auto-Layout ad albero automatico e centratura vista |
| `Mp007.01` | Raggruppa le pagine in capitoli ordinati | Sub-Flows collassabili per storie lunghe |
| `Mp008.01` | Controlla se ci sono errori con Verifica Libro | Diagnostica integrità e risoluzione rapida Auto-Fix |
| `Mp009.01` | Stampa la mappa della storia su foglio | Export vettoriale nativo SVG e PDF 1.4 |
| `Mp010.01` | Apri subito la pagina in Author per finirla | Salvataggio `.amico` e passaggio diretto a Editor / Motion |

### G. Amico Suite Hub (`Su001.01` – `Su010.01` | `amico5-suite`)
| ID | Titolo Bambino | Titolo Docente |
| :---: | :--- | :--- |
| `Su001.01` | Scopri la scrivania magica di Amico 5 | Desktop BeOS R5, icone dei 7 studi e Menu "Be" |
| `Su002.01` | Apri, sposta e arrotola le finestre gialle | Window Manager, linguetta gialla, Rollup e 6 Workspaces |
| `Su003.01` | Passa da Modalità Bambino a Modalità Adulto | Doppia Unità Visuale sincronizzata tra tutti i moduli |
| `Su004.01` | Segui la scia del Libro Vivo nella barra in alto | Navigazione contestuale LIFO con `SuiteBreadcrumbBar` |
| `Su005.01` | Metti disegni e suoni nello Zainetto condiviso | Uso del Backpack condiviso tra Paint, Sound, Music e Author |
| `Su006.01` | Torna indietro anche tra app diverse | Undo / Redo globale cross-modulo (fino a 30 step) |
| `Su007.01` | Recupera il lavoro se si spegne il computer | Crash Recovery automatico su IndexedDB al riavvio |
| `Su008.01` | Esplora e organizza il Catalogo d'Aula | Importazione, ricerca e apertura libri in `ClassroomCatalogModal` |
| `Su009.01` | Esporta tutti i libri della classe su USB | Export flessibile archivio classe `.zip` e Raccolta USB |
| `Su010.01` | Avvia Amico 5 offline dalla chiavetta USB | Uso del pacchetto portabile `AMICO5-USB-RELEASE/` |

---

## 5. Riepilogo Verifica Finale su Disco (`[TUT-01]` → `[TUT-07]` Chiusi)

| Componente | Percorso Reale | Conteggio Verificato | Stato |
| :--- | :--- | :---: | :---: |
| **Database Schede JSON** | `tutorials-data/cards/*.json` | **70 / 70 JSON** (`Ed001.01`–`Su010.01`, `0` residui `cite:`) | `BOM=0` • OK |
| **Screenshot Reali UI Bambino** | `tutorials-data/screenshots/*.png` | **420 / 420 PNG** (`1280×720 @2x`, 16:9, media 191,8 KB) | 100% Validi |
| **Guida Operativa Offline HTML** | `guida-operativa/index.html` + `data/tutorials-bundle.js` | **1 App HTML offline** (`file:///`, switcher Bambino/Docente, zoom, teleprompter) | `BOM=0` • OK |
| **PDF Singoli A4 Fronte/Retro** | `output-pdf/<ID>-<modulo>.pdf` | **70 / 70 PDF** (2 pagine plastificabili ciascuno con screenshot reali) | 100% Validi |
| **Fascicoli Completi di Modulo** | `output-pdf/FASCICOLO-<modulo>.pdf` | **7 / 7 PDF** (20 pagine A4 ciascuno, totale **77 PDF**) | 100% Validi |
| **Motori & Launcher Rapidi** | `tools/tutorial-builder/{compila-tutto,cattura-screenshots}.mjs`, `COMPILA_TUTORIAL.{bat,command}`, `CATTURA_SCREENSHOT.{bat,command}` | **2 script `.mjs` + 4 launcher root** | `BOM=0` • OK |
| **Step `[TUT-08]` Video `.mp4`** | Copioni VoiceBox in `tutorials-data/cards/` + frame in `tutorials-data/screenshots/` | **70 copioni + 420 frame pronti** | Opzionale (in attesa audio VoiceBox) |


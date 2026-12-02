# PIANO OPERATIVO: VisualAdjust.md (Rifinitura Estetica e UX "UI Bambino")
**Percorso target:** `/docs/plans/VisualAdjust.md`  
**Stato:** Pronto per esecuzione parallela a Refactoring 3.1 (`[V31-G8] Ondata 3.1b`)  
**Obiettivo:** Elevare la qualità visiva, la coerenza ergonomica e la finitura tattile di **AMICO 5 Creative Suite** a livello semi-pro, mantenendo rigorosamente l'identità **BeOS R5** per la *UI Bambino* e l'isolamento dalla *UI Adulto*.

---

## 1. Regole Auree di Isolamento (Zero Conflitti con Antigravity)
Per lavorare in totale sicurezza mentre Antigravity opera sul refactoring strutturale:
1. **Perimetro File Consentito:** Questo piano interviene **esclusivamente** su:
   - Fogli di stile CSS dedicati ai temi (`*.css`, variabili `--beos-*`, fogli di stile UI Bambino).
   - Asset grafici statici (`/assets/icons/`, `/assets/ui/`, sprite, cursori, timbri).
   - File di configurazione layout puramente dichiarativi (se separati dalla logica `.js`/`.vue`).
2. **Divieto di Modifica Logica:** Nessuna modifica a file `.js`, `.vue`, store, IPC Dynamic Link o parser `.amico`. Se un miglioramento visivo richiede un cambiamento nel DOM di un componente Vue, va annotato come **Ticket Post-3.1** in fondo a questo file.
3. **Commit Atomici Dedicati:** Ogni intervento segue il prefisso `[VA-XX]` (es. `[VA-01] Uniformazione tab gialle BeOS`).

---

## 2. Stack Strumenti (No-Antigravity Workflow)
- **Prototipazione Layout & Gerarchie:** **Google Stitch** (alimentato con screenshot dei moduli attuali per generare varianti pulite delle barre strumenti).
- **Iconografia Isometrica & Asset UI:** **Affinity** (esportazione PNG/SVG a risoluzioni fisse: `16x16`, `24x24`, `32x32`, `64x64`).
- **Automazione & Controllo Qualità Asset:** **PowerShell** (script locali per verifiche dimensioni, pulizia metadati, audit palette e controllo UTF-8 senza BOM).
- **Scrittura & Refactoring CSS Isolato:** **LM Studio (Qwen2.5-Coder-14B-Instruct)** o **OpenCode** puntato esclusivamente sulle cartelle `/styles/` o `/themes/`.

---

## 3. Specifiche Design System "UI Bambino" (BeOS R5 Semi-Pro)

### A. Tavolozza Cromatica e Contrasto
- **Tab Finestra BeOS:** Giallo primario `#FFCB00`, stato attivo/focus `#FFD800`, bordo superiore luce `#FFF099`, ombra inferiore `#B38E00`.
- **Superfici Pannelli:** Grigio neutro caldo `#DCDCDC` (sfondo base), `#EFEFEF` (aree in rilievo), `#BDBDBD` (aree incassate / canvas frame).
- **Regola Contrasto:** Tutti i testi su tab gialle o pannelli grigi devono usare nero pieno `#111111` (mai grigi chiari) per garantire leggibilità immediata sulla LIM in classe anche con luce ambientale forte.

### B. Ergonomia per Bambini (8-9 anni / Terza Primaria)
- **Target Tattile Minimo:** Ogni pulsante cliccabile nella *UI Bambino* deve avere un'area minima di **`40x40 px`** (ideale `44x44 px` per uso su LIM touch e mouse).
- **Spaziatura (Gap):** Minimo `6px` tra due pulsanti adiacenti per evitare click accidentali (es. eliminare invece di salvare).
- **Regola della Conferma Esplicita:** Nessuna azione distruttiva o di verifica esercizio avviene al semplice click/rilascio; mantenere sempre pulsanti dedicati ben visibili (es. `"Verifica Risposta"`, `"Svuota Foglio"`).
- **Zero Anglicismi:** Etichette e tooltip in *UI Bambino* esclusivamente in italiano naturale e diretto.

### C. Trattamento Bordi (Bevel Tattile BeOS)
Standardizzare tre classi CSS globali riutilizzabili su tutti e 7 i moduli:
- `.beos-raised`: Bordo 2px con luce (`#FFFFFF`) in alto/sinistra e ombra (`#808080`) in basso/destra.
- `.beos-sunken`: Bordo 2px invertito (ombra in alto/sinistra, luce in basso/destra) per aree di lavoro, timeline e input.
- `.beos-pressed`: Stato `:active` con traslazione `translate(1px, 1px)` e inversione luce/ombra per feedback meccanico immediato.

---

## 4. Roadmap Operativa a Micro-Mattoni (7 Moduli)

### Fase 1: Token CSS Globali & Audit Asset (`[VA-01]` – `[VA-02]`)
- [ ] **`[VA-01]` Creazione/Pulizia `beos-tokens.css`:** Centralizzare colori, raggi di curvatura (`0px` o max `2px` sulle tab), ombre bevel e font stack (Chicago / pixel-clean per intestazioni, sans-serif ad alta leggibilità per istruzioni brevi).
- [ ] **`[VA-02]` Script PowerShell Audit Icone:** Eseguire uno script in `/tools/audit-assets.ps1` che scansioni tutte le cartelle `/assets/` dei 7 repository verificando dimensioni esatte, assenza di file corrotti e coerenza dei nomi.

### Fase 2: Allineamento Moduli Creativi (`[VA-03]` – `[VA-06]`)
- [ ] **`[VA-03]` `amico5-paint`:** Aumentare padding barra strumenti sinistra, migliorare distinzione visiva tra strumento attivo (incassato + bordo giallo) e inattivo, pulire griglia dei 96 timbri.
- [ ] **`[VA-04]` `amico5-motion`:** Rendere più leggibili i fotogrammi chiave nella timeline semplificata; ingrandire i controlli Play/Stop/Loop con icone isometriche ad alto contrasto.
- [ ] **`[VA-05]` `amico5-sound` & `amico5-music`:** Uniformare le tracce della *Noise Staff* e le strip degli accordi ispirate a GarageBand; differenziare cromaticamente le categorie sonore per riconoscimento a colpo d'occhio.
- [ ] **`[VA-06]` `amico5-editor` & `amico5-map`:** Rifinire le cornici delle pagine del libro `.amico` e le icone personalizzabili delle copertine; migliorare la leggibilità dei nodi/percorsi in `Map`.

### Fase 3: Shell & Schermata Principale (`[VA-07]`)
- [ ] **`[VA-07]` `amico5-suite` (Launcher):** Rifinire il desktop BeOS d'ingresso con icone dei 7 moduli ben distanziate, effetto selezione nitido e finestra di benvenuto/progetti recenti immediata.

---

## 5. Ticket Post-Refactoring 3.1 (Modifiche Strutturali Rimandate)
*Annotare qui eventuali interventi che richiedono di toccare template `.vue` o logica `.js`, da sottoporre ad Antigravity solo a Ondata 3.1b conclusa:*
- *(Esempio)* `[POST-3.1]` Aggiungere attributo `aria-label` e tooltip nativo BeOS su tutti i pulsanti icona privi di testo.

---

## 6. Criteri di Verifica Finale ("Definition of Done")
1. Apertura affiancata dei 7 moduli su risoluzione **1920x1080** (LIM di classe) e **1366x768** (notebook): nessuna barra tagliata o sovrapposta.
2. Coerenza al 100% delle tab gialle (`#FFCB00` / `#FFD800`) e dei bordi bevel tra tutti i moduli.
3. Nessun file `.js` o `.vue` modificato nei commit `[VA-XX]`.
# PIANO OPERATIVO: Tutorials.md (Ecosistema Didattico, Schede A4 e Video-Guide)
**Percorso target:** `/docs/plans/Tutorials.md`  
**Stato:** Pronto per esecuzione parallela (Zero impatto sul codice sorgente)  
**Obiettivo:** Costruire la manualistica ufficiale, le schede operative plastificabili da banco e i video-tutorial di **AMICO 5 Creative Suite** con un approccio a doppio binario (*Bambini 8-9 anni* / *Docenti*), portando l'esperienza d'uso a livello semi-pro.

---

## 1. Regole Auree di Isolamento
1. **Perimetro File Consentito:** Tutti i materiali risiedono esclusivamente in `/docs/manual/`, `/docs/cards-a4/`, `/docs/videos/` e nella cartella di distribuzione offline `/help/` integrabile via static hosting o chiavetta USB.
2. **Zero Dipendenze Cloud:** La guida offline HTML/CSS e i video MP4 devono funzionare al 100% in locale (`file://` o server statico locale) senza CDN esterni, font remoti o player online.
3. **Commit Atomici Dedicati:** Prefisso `[TUT-XX]` (es. `[TUT-01] Setup Knowledge Base NotebookLM`).

---

## 2. Pipeline Strumenti (No-Antigravity Workflow)
- **Motore Conoscenza & Scalette:** **NotebookLM** (alimentato con `README.md`, `REGOLE-FISSE.md`, specifiche `.amico v5.0` e changelog Fase A).
- **Narrazione Video-Pillole:** **VoiceBox** (doppiaggio offline da script puliti: registro caldo/scandito per alunni, registro tecnico-didattico per insegnanti).
- **Cattura Schermo & Montaggio:** Registrazione finestre a risoluzione fissa (`1280x720` o `1920x1080`) con clip brevi (45–90 secondi).
- **Impaginazione Schede A4 & Manuale Offline:** **HTML5 + CSS `@media print`** compilati localmente tramite script **PowerShell** (esportazione PDF diretta via browser headless o stampa PDF nativa).

---

## 3. Architettura a Doppio Binario

### Binario A: Percorso Bambini ("Impara Giocando" — Classe 3ª Primaria)
*Filosofia: 1 concetto = 1 facciata A4. Pochissimo testo, frasi brevi in italiano naturale, icone reali dell'interfaccia, zero gergo tecnico.*
- **Formato:** Schede A4 orizzontali o verticali con bordo stile finestra **BeOS R5** (tab gialla `#FFCB00` in alto con titolo scheda e numero progressivo), pronte per essere stampate e plastificate per il laboratorio.
- **Struttura standard di ogni scheda:**
  1. **Cosa facciamo oggi** (1 frase + anteprima visiva del risultato).
  2. **Gli strumenti che ti servono** (2-4 icone estratte direttamente da `/assets/`).
  3. **Passi da seguire** (massimo 4 passaggi numerati con catture schermata cerchiate).
  4. **Sfida lampo** (piccolo esercizio creativo autonomo di 3 minuti).

### Binario B: Percorso Docenti ("Guida Regia e Didattica")
*Filosofia: Operatività in classe, gestione dei flussi tra moduli e risoluzione rapida dei problemi.*
- **Manuale di Riferimento dei 7 Moduli:** Funzioni principali, scorciatoie da tastiera, gestione *UI Bambino* vs *UI Adulto*.
- **Guida al Dynamic Link & Formato `.amico v5.0`:** Come combinare i moduli (es. disegnare in `Paint`, animare in `Motion`, registrare la voce con il Teleprompter in `Sound`, impaginare il libro in `Editor`).
- **Gestione Laboratorio & LIM:** Salvataggio su chiavetta USB, organizzazione cartelle di classe, esportazione e backup.

---

## 4. Piano Editoriale a Micro-Mattoni

### Fase 1: Setup Fonte Unica di Verità (`[TUT-01]`)
- [ ] **`[TUT-01]` Creazione Notebook su NotebookLM:** Caricare la documentazione tecnica esistente dei 7 repository e generare l'indice master dei 12 micro-argomenti (8 per bambini, 4 per docenti).

### Fase 2: Serie Schede A4 Bambini (`[TUT-02]` – `[TUT-05]`)
- [ ] **`[TUT-02]` Template HTML/CSS Print BeOS:** Creare `/docs/cards-a4/template-scheda.html` con stili `@media print` perfetti su A4 (margini 10mm, colori ad alto contrasto).
- [ ] **`[TUT-03]` Schede Base (1-4):**
  - *Scheda 01:* Aprire AMICO 5, scegliere il progetto e salvare il proprio libro.
  - *Scheda 02 (`Paint`):* Disegnare uno sfondo e usare i timbri senza pasticciare i livelli.
  - *Scheda 03 (`Motion`):* Far muovere un personaggio da sinistra a destra (2 fotogrammi chiave).
  - *Scheda 04 (`Sound`):* Registrare la propria voce leggendo dal gobbo (Teleprompter).
- [ ] **`[TUT-04]` Schede Creative (5-8):**
  - *Scheda 05 (`Music`):* Creare una base musicale con le strisce degli accordi.
  - *Scheda 06 (`Editor`):* Mettere insieme disegno, animazione e musica nella stessa pagina.
  - *Scheda 07 (`Map`):* Costruire una mappa interattiva con luoghi da cliccare.
  - *Scheda 08 (Progetto Finale):
// Generato automaticamente da tools/tutorial-builder/compila-tutto.mjs (UTF-8 senza BOM, offline file:///)
window.AMICO5_TUTORIALS_META = {
  "generatedAt": "2026-12-24T11:06:47.659Z",
  "total": 70,
  "readyCount": 70,
  "byModule": {
    "amico5-editor": {
      "total": 10,
      "ready": 10
    },
    "amico5-paint": {
      "total": 10,
      "ready": 10
    },
    "amico5-sound": {
      "total": 10,
      "ready": 10
    },
    "amico5-motion": {
      "total": 10,
      "ready": 10
    },
    "amico5-music": {
      "total": 10,
      "ready": 10
    },
    "amico5-map": {
      "total": 10,
      "ready": 10
    },
    "amico5-suite": {
      "total": 10,
      "ready": 10
    }
  }
};
window.AMICO5_TUTORIALS = [
  {
    "id": "Ed001.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Costruisci le Pagine del tuo Libro e Scegli lo Sfondo!",
    "titleTeacher": "Architettura delle Pagine 16:9 (1920×1080), Sequenziatore Pagine, Configurazione Sfondo Singolo/Globale e Livello Overlay Condiviso",
    "goalChild": "Impara ad aggiungere nuove pagine al tuo libro e a scegliere il colore dello sfondo!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Grande Foglio Bianco",
        "textChild": "All'avvio di Author compare la prima pagina bianca del tuo libro, grande e spaziosa.",
        "screenDesc": "Area di lavoro centrale rettangolare 16:9 con bordo grigio BeOS e foglio bianco vuoto evidenziato in giallo.",
        "teacherNoteAdult": "Viewport a proporzioni fisse 16:9 calibrate su matrice 1920×1080; nella UI Adulto l'Inspector laterale mostra le coordinate e i metadati di pagina.",
        "screenshotRef": "tutorials-data/screenshots/ed001.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Area di lavoro centrale rettangolare 16:9 con bordo grigio BeOS e foglio bianco vuoto evidenziato in giallo."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Barra delle Pagine",
        "textChild": "Guarda in basso: c'è la pellicola con le tessere numerate di tutte le pagine.",
        "screenDesc": "Barra orizzontale inferiore PagesTimeline.vue con le miniature delle pagine e i numeri progressivi evidenziati in giallo.",
        "teacherNoteAdult": "Sequenziatore cronologico delle pagine; permette la navigazione lineare e la marcatura di inizio capitolo per l'esportazione.",
        "screenshotRef": "tutorials-data/screenshots/ed001.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra orizzontale inferiore PagesTimeline.vue con le miniature delle pagine e i numeri progressivi evidenziati in giallo."
        }
      },
      {
        "stepNumber": 3,
        "title": "Aggiungi Pagina col Più",
        "textChild": "Clicca sul pulsante verde Nuova Pagina per far nascere un altro foglio bianco.",
        "screenDesc": "Grande pulsante BeOS in rilievo ➕ Nuova Pagina con il cursore a manina evidenziato in giallo.",
        "teacherNoteAdult": "Invocazione del metodo addPage() nello store di progetto; la pagina viene registrata nell'array pages con UUID univoco.",
        "screenshotRef": "tutorials-data/screenshots/ed001.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Grande pulsante BeOS in rilievo ➕ Nuova Pagina con il cursore a manina evidenziato in giallo."
        }
      },
      {
        "stepNumber": 4,
        "title": "Scegli il Colore Sfondo",
        "textChild": "Tocca il barattolo di vernice e scegli se fare il cielo azzurro o il prato.",
        "screenDesc": "Finestra a comparsa della tavolozza BeOS con campioni colore ad alto contrasto evidenziati in giallo.",
        "teacherNoteAdult": "Impostazione della proprietà bgColor per la singola scena; supporta colori esadecimali standard e gradienti CSS.",
        "screenshotRef": "tutorials-data/screenshots/ed001.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra a comparsa della tavolozza BeOS con campioni colore ad alto contrasto evidenziati in giallo."
        }
      },
      {
        "stepNumber": 5,
        "title": "Lo Sfondo per Tutti",
        "textChild": "Vuoi una cornice uguale per tutto il libro? Accendi la casella Sfondo Condiviso!",
        "screenDesc": "Linguetta superiore Overlay / Sfondo Condiviso evidenziata in giallo sopra la pellicola delle pagine.",
        "teacherNoteAdult": "Livello globale overlayLayer sovrapposto a tutte le schermate; evita la ridondanza di asset per loghi, cornici e bottoni fissi.",
        "screenshotRef": "tutorials-data/screenshots/ed001.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta superiore Overlay / Sfondo Condiviso evidenziata in giallo sopra la pellicola delle pagine."
        }
      },
      {
        "stepNumber": 6,
        "title": "Riordina le Miniature",
        "textChild": "Trascina la miniatura di una pagina col mouse per metterla prima o dopo.",
        "screenDesc": "Miniatura trascinata tra due pagine con comparsa della barra di inserimento azzurra.",
        "teacherNoteAdult": "Riordino dell'array reattivo delle pagine con aggiornamento automatico degli indici e salvataggio nello stack Undo.",
        "screenshotRef": "tutorials-data/screenshots/ed001.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Miniatura trascinata tra due pagine con comparsa della barra di inserimento azzurra."
        }
      }
    ],
    "beosTip": "Fai doppio clic sul numero della pagina in basso per scriverle un titolo segreto, come «La Torre del Drago»!",
    "flashChallenge": [
      "Crea 3 pagine nuove nel tuo libro con il tasto Nuova Pagina.",
      "Colora la prima pagina di giallo sole e la seconda di blu notte.",
      "Trascina la terza pagina all'inizio per farla diventare la copertina del libro!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla prima missione con Amico Author! PAUSA Oggi apriamo il nostro primo libro digitale! PAUSA Davanti a noi c'è un grande foglio bianco e spazioso, PAUSA pronto ad accogliere i nostri racconti fantastici!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA all'avvio troviamo il nostro tavolo da disegno a schermo intero! PAUSA Passo due: PAUSA guardate in basso la pellicola con le tessere numerate! PAUSA Passo tre: PAUSA cliccate sul pulsante verde Nuova Pagina per aggiungere un foglio pulito! PAUSA Passo quattro: PAUSA toccate il barattolo di vernice per scegliere un bel colore di sfondo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA usate lo Sfondo Condiviso se volete una cornice dorata uguale su tutte le pagine! PAUSA Passo sei: PAUSA trascinate le miniature per mettere le scene nell'ordine che preferite! PAUSA Ora tocca a voi con la sfida delle tre pagine colorate! PAUSA Buon lavoro!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Impara ad aggiungere nuove pagine al tuo libro e a scegliere il colore dello sfondo!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed002.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Scrivi Parole Grandi, Titoli Colorati e Fumetti Parlanti!",
    "titleTeacher": "Componente Oggetto Testo (type: 'text'), Tipografia Digitale Accessibile (Font Chicago/Inter), Dimensionamento Relativo (>14pt/18pt), Interlinea e Trattamento Cromatico Ad Alto Contrasto",
    "goalChild": "Scrivi titoli giganti e frasi colorate per raccontare la tua storia a tutti i compagni!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Prendi la Penna Testo",
        "textChild": "Clicca sulla grande lettera A nella barra sinistra: ecco la penna degli scrittori!",
        "screenDesc": "Barra sinistra degli strumenti con riquadro giallo sul pulsante in rilievo BeOS 🅰️ Testo.",
        "teacherNoteAdult": "Selezione dello strumento testo; nell'interfaccia Adulto attiva il pannello tipografico con famiglie di font, pesi e interlinea.",
        "screenshotRef": "tutorials-data/screenshots/ed002.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra sinistra degli strumenti con riquadro giallo sul pulsante in rilievo BeOS 🅰️ Testo."
        }
      },
      {
        "stepNumber": 2,
        "title": "Traccia la Scatola Parole",
        "textChild": "Trascina il mouse sul foglio: compare un rettangolo azzurro pronto per ricevere le parole.",
        "screenDesc": "Rettangolo tratteggiato azzurro sullo Stage con cursore di testo lampeggiante al centro.",
        "teacherNoteAdult": "Definizione del bounding box con coordinate logiche; il testo attiva la modalità inline contenteditable al doppio clic.",
        "screenshotRef": "tutorials-data/screenshots/ed002.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Rettangolo tratteggiato azzurro sullo Stage con cursore di testo lampeggiante al centro."
        }
      },
      {
        "stepNumber": 3,
        "title": "Scrivi la Tua Storia",
        "textChild": "Digita il titolo del tuo racconto: le lettere compaiono grandi, chiare e leggibili.",
        "screenDesc": "Frase digitata all'interno del riquadro in carattere Chicago BeOS a corpo 24px.",
        "teacherNoteAdult": "Rispetto delle linee guida UDL: font ad alta leggibilità con corpo predefinito superiore a 18pt per prevenire affaticamento visivo alla LIM.",
        "screenshotRef": "tutorials-data/screenshots/ed002.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Frase digitata all'interno del riquadro in carattere Chicago BeOS a corpo 24px."
        }
      },
      {
        "stepNumber": 4,
        "title": "Cambia Colore e Misura",
        "textChild": "Usa i bottoni in alto per ingrandire le lettere o tingerle di rosso e blu.",
        "screenDesc": "Barra rapida sopra il testo con bottoni A+, A- e tavolozza colori evidenziati in giallo.",
        "teacherNoteAdult": "Regolazione reattiva dei parametri fontSize e textColor; i contrasti cromatici sono verificati per soddisfare i criteri WCAG AA.",
        "screenshotRef": "tutorials-data/screenshots/ed002.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra rapida sopra il testo con bottoni A+, A- e tavolozza colori evidenziati in giallo."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Carattere Chiarissimo",
        "textChild": "Il carattere speciale di Amico fa leggere bene le parole anche dall'ultimo banco!",
        "screenDesc": "Dettaglio del testo ingrandito che mostra la nitidezza dei contorni senza scalettature.",
        "teacherNoteAdult": "Rendering vettoriale dei glifi tipografici ottimizzato per display interattivi touch e proiettori d'aula.",
        "screenshotRef": "tutorials-data/screenshots/ed002.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio del testo ingrandito che mostra la nitidezza dei contorni senza scalettature."
        }
      },
      {
        "stepNumber": 6,
        "title": "Centra il Tuo Titolo",
        "textChild": "Premi il tastino con le righe al centro per posizionare il titolo a metà pagina.",
        "screenDesc": "Icona di allineamento centrato selezionata con il testo che si dispone simmetricamente nel box.",
        "teacherNoteAdult": "Impostazione del parametro textAlign: 'center' salvato nell'oggetto JSON del documento di progetto.",
        "screenshotRef": "tutorials-data/screenshots/ed002.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona di allineamento centrato selezionata con il testo che si dispone simmetricamente nel box."
        }
      }
    ],
    "beosTip": "Metti uno sfondo bianco alla scatola del testo e arrotonda gli angoli per creare un bellissimo fumetto per i personaggi!",
    "flashChallenge": [
      "Crea una scatola di testo in cima alla pagina e scrivi il titolo della tua favola.",
      "Rendi il titolo grandissimo premendo il tasto A+ e coloralo di rosso fuoco.",
      "Allinea il titolo al centro e togli il bordo per farlo brillare sul foglio!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla seconda missione di Amico Author! PAUSA Oggi diamo voce ai nostri pensieri PAUSA con lo strumento Testo! PAUSA Cliccate sulla grande lettera A: PAUSA si apre una scatola magica sul foglio!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA prendete la penna del Testo nella barra a sinistra! PAUSA Passo due: PAUSA tracciate un bel rettangolo spazioso sulla pagina! PAUSA Passo tre: PAUSA digitate il titolo della vostra storia sulla tastiera! PAUSA Passo quattro: PAUSA premete il tasto A+ per fare le lettere grandi e scegliete il vostro colore preferito!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA con il carattere chiaro di Amico le parole si leggono benissimo anche da lontano! PAUSA Passo sei: PAUSA premete il pulsante Centra per posizionare il titolo al centro della scena! PAUSA Provate la sfida del titolo gigante! PAUSA Buon lavoro!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Scrivi titoli giganti e frasi colorate per raccontare la tua storia a tutti i compagni!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed003.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Fai Entrare le Tue Figure Senza Schiacciarle (Autoscaling)!",
    "titleTeacher": "Componente Oggetto Immagine (type: 'image'), Supporto Formati Raster/Vettoriali (PNG-32 trasparente, SVG), Vincolo Rigido di Proporzione (Aspect-Ratio Lock) e Autoscaling Proporzionale al Viewport 16:9",
    "goalChild": "Inserisci immagini nel tuo libro mantenendo le proporzioni perfette senza schiacciarle o tagliarle!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Tasto Immagine",
        "textChild": "Tocca il disegno con la montagnetta nella barra sinistra: si apre la porta delle figure!",
        "screenDesc": "Barra sinistra degli strumenti con riquadro giallo sul pulsante BeOS 🖼️ Immagine.",
        "teacherNoteAdult": "Creazione dell'istanza immagine; nella UI Adulto apre il selettore asset o permette il drag-and-drop diretto da cartella.",
        "screenshotRef": "tutorials-data/screenshots/ed003.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra sinistra degli strumenti con riquadro giallo sul pulsante BeOS 🖼️ Immagine."
        }
      },
      {
        "stepNumber": 2,
        "title": "Scegli dal Computer",
        "textChild": "Seleziona un disegno salvato sul computer: Author lo carica all'istante sullo schermo.",
        "screenDesc": "Finestra di selezione file con anteprima dell'immagine scelta e pulsante blu Apri evidenziato.",
        "teacherNoteAdult": "Acquisizione dell'asset tramite File API; generazione di URL temporaneo Blob e registrazione in projectStore.assets.",
        "screenshotRef": "tutorials-data/screenshots/ed003.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di selezione file con anteprima dell'immagine scelta e pulsante blu Apri evidenziato."
        }
      },
      {
        "stepNumber": 3,
        "title": "La Magia dell'Autoscaling",
        "textChild": "Anche se l'immagine è gigante, il computer la rimpicciolisce da solo senza deformarla!",
        "screenDesc": "Immagine ad altissima risoluzione inserita che si adatta automaticamente all'interno del riquadro 16:9.",
        "teacherNoteAdult": "Algoritmo di autoscaling viewport-aware con calcolo automatico della scala conservativa min(vw/imgW, vh/imgH).",
        "screenshotRef": "tutorials-data/screenshots/ed003.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Immagine ad altissima risoluzione inserita che si adatta automaticamente all'interno del riquadro 16:9."
        }
      },
      {
        "stepNumber": 4,
        "title": "Maniglie per Ingrandire",
        "textChild": "Clicca sulla figura e tira i quadratini gialli agli angoli per scegliere la grandezza.",
        "screenDesc": "Bounding box di selezione attorno alla figura con 4 quadratini evidenziati in giallo agli angoli.",
        "teacherNoteAdult": "Ridimensionamento con aspect-ratio lock nativo; impedisce distorsioni asimmetriche tipiche dell'editing non guidato.",
        "screenshotRef": "tutorials-data/screenshots/ed003.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Bounding box di selezione attorno alla figura con 4 quadratini evidenziati in giallo agli angoli."
        }
      },
      {
        "stepNumber": 5,
        "title": "Sposta con il Dito",
        "textChild": "Afferra il centro del disegno col mouse o col dito e posizionalo dove preferisci.",
        "screenDesc": "Cursore a quattro frecce che trascina l'immagine accanto a una colonna di testo.",
        "teacherNoteAdult": "Traslazione bidimensionale con snapping magnetico opzionale alla griglia di impaginazione 16:9.",
        "screenshotRef": "tutorials-data/screenshots/ed003.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a quattro frecce che trascina l'immagine accanto a una colonna di testo."
        }
      },
      {
        "stepNumber": 6,
        "title": "Zero Riquadri Bianchi",
        "textChild": "I disegni trasparenti PNG si fondono con la pagina senza nessun brutto quadrato attorno!",
        "screenDesc": "Disegno sagomato di un drago appoggiato su uno sfondo colorato senza bordi bianchi opachi.",
        "teacherNoteAdult": "Pieno supporto del canale Alpha a 8-bit (RGBA) per grafica raster e tracciati vettoriali SVG scalabili.",
        "screenshotRef": "tutorials-data/screenshots/ed003.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Disegno sagomato di un drago appoggiato su uno sfondo colorato senza bordi bianchi opachi."
        }
      }
    ],
    "beosTip": "Fai clic destro sull'immagine e scegli Taglia Bordi per ritagliare solo il particolare che ti interessa!",
    "flashChallenge": [
      "Inserisci un'illustrazione o una foto nella pagina usando il tasto Immagine.",
      "Afferra un quadratino all'angolo e ingrandisci la figura fino a coprire metà schermo.",
      "Sposta la figura a destra e scrivi una frase di spiegazione a sinistra!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla terza missione di Amico Author! PAUSA Cosa sarebbe un bel libro senza le sue splendide figure? PAUSA Cliccate sull'icona della montagnetta: PAUSA ecco che il vostro disegno entra in scena!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA toccate il pulsante Immagine nella barra a sinistra! PAUSA Passo due: PAUSA scegliete un disegno dal vostro computer! PAUSA Passo tre: PAUSA niente figure allungate come spaghetti o schiacciate come frittelle: PAUSA il computer calcola da solo le proporzioni perfette! PAUSA Passo quattro: PAUSA tirate i quadratini agli angoli per decidere quanto farla grande!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA prendete il disegno al centro e posizionatelo accanto alle vostre parole! PAUSA Passo sei: PAUSA con lo sfondo trasparente le figure sembrano dipinte a mano sul foglio! PAUSA Provate la sfida del disegno perfetto! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Inserisci immagini nel tuo libro mantenendo le proporzioni perfette senza schiacciarle o tagliarle!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed004.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Disegna i Tuoi Personaggi e Falli Entrare nel Libro con Paint Studio!",
    "titleTeacher": "Integrazione Inter-Processo Dynamic Link (Livello Oggetto), Apertura Contestuale del Modulo Satellite (amico5-paint), Canale Alpha Trasparente e Commit Immediato ad Author",
    "goalChild": "Disegna al volo i tuoi personaggi su Paint e falli atterrare direttamente dentro il tuo libro!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Serve un Personaggio",
        "textChild": "Stai scrivendo la storia e ti serve un castello? Disegnalo subito senza cambiare programma!",
        "screenDesc": "Schermata di Author con un foglio pronto per accogliere un disegno originale.",
        "teacherNoteAdult": "Riconoscimento del bisogno espressivo iconico integrato nel flusso narrativo; attiva l'orchestrazione inter-modulo.",
        "screenshotRef": "tutorials-data/screenshots/ed004.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Author con un foglio pronto per accogliere un disegno originale."
        }
      },
      {
        "stepNumber": 2,
        "title": "Clic Destro Magico",
        "textChild": "Fai clic destro su uno spazio vuoto e scegli Disegna con Paint nel menu!",
        "screenDesc": "Menu contestuale grigio BeOS aperto sul foglio con riquadro giallo su 🖌️ Disegna con Amico Paint.",
        "teacherNoteAdult": "Invocazione del bridge IPC AMICO_NAVIGATE_MODULE con payload di sessione contestuale verso la porta 5175.",
        "screenshotRef": "tutorials-data/screenshots/ed004.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu contestuale grigio BeOS aperto sul foglio con riquadro giallo su 🖌️ Disegna con Amico Paint."
        }
      },
      {
        "stepNumber": 3,
        "title": "Il Volo in Paint",
        "textChild": "In un lampo si apre il banco dei colori di Paint Studio pronto per dipingere!",
        "screenDesc": "Finestra di Amico Paint Studio in primo piano con la tavolozza BeOS e il foglio trasparente.",
        "teacherNoteAdult": "Switch automatico dello spazio di lavoro (Workspace 2) senza ricaricamento dell'applicazione centrale.",
        "screenshotRef": "tutorials-data/screenshots/ed004.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di Amico Paint Studio in primo piano con la tavolozza BeOS e il foglio trasparente."
        }
      },
      {
        "stepNumber": 4,
        "title": "Dipingi la Tua Figura",
        "textChild": "Prendi la Matita Magica e il Secchiello e crea la tua figura bella e colorata.",
        "screenDesc": "Tavola da disegno di Paint con un castello colorato completato sulla scacchiera trasparente.",
        "teacherNoteAdult": "Creazione raster/vettoriale a canale alpha nativo; l'assenza di sfondo opaco garantisce l'isolamento della silhouette.",
        "screenshotRef": "tutorials-data/screenshots/ed004.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tavola da disegno di Paint con un castello colorato completato sulla scacchiera trasparente."
        }
      },
      {
        "stepNumber": 5,
        "title": "Tasto Azzurro Invia",
        "textChild": "Clicca sul grande pulsante azzurro in alto INVIA AD AMICO: il disegno vola via!",
        "screenDesc": "Barra superiore di Paint con evidenziatore giallo sul pulsante BeOS 🔷 INVIA AD AMICO.",
        "teacherNoteAdult": "Commit atomico della sessione: compressione PNG-32 composita, salvataggio metadati.paint.json e callback postMessage.",
        "screenshotRef": "tutorials-data/screenshots/ed004.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore di Paint con evidenziatore giallo sul pulsante BeOS 🔷 INVIA AD AMICO."
        }
      },
      {
        "stepNumber": 6,
        "title": "Eccolo sul Foglio!",
        "textChild": "Author torna davanti ai tuoi occhi: il disegno è atterrato al centro della pagina!",
        "screenDesc": "Schermata di Author con il disegno appena dipinto posizionato sullo Stage senza bordi bianchi.",
        "teacherNoteAdult": "Bring-to-front della finestra chiamante; Author crea automaticamente l'oggetto immagine associandovi l'assetId ricevuto.",
        "screenshotRef": "tutorials-data/screenshots/ed004.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Author con il disegno appena dipinto posizionato sullo Stage senza bordi bianchi."
        }
      }
    ],
    "beosTip": "Se domani vuoi cambiare colore al castello, cliccaci sopra con il tasto destro e scegli Modifica con Paint: ritroverai tutti i tuoi livelli!",
    "flashChallenge": [
      "Fai clic destro sul foglio di Author e apri Paint Studio.",
      "Disegna una corona reale con una gemma rossa al centro.",
      "Premi INVIA AD AMICO e sistema la corona sopra la testa del protagonista del tuo racconto!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quarta missione di Amico Author! PAUSA Oggi scopriamo una delle meraviglie più grandi della nostra bottega: PAUSA il ponte volante tra la scrittura e la pittura!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA state scrivendo e avete bisogno di una figura speciale? PAUSA Passo due: PAUSA cliccate con il tasto destro e scegliete Disegna con Paint! PAUSA Passo tre: PAUSA zac! Si apre all'istante il banco dei colori di Paint Studio! PAUSA Passo quattro: PAUSA prendete la matita e il secchiello e dipingete la vostra figura!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA guardate in alto e toccate il grande tasto azzurro: Invia ad Amico! PAUSA Passo sei: PAUSA rieccoci dentro il libro: il vostro disegno è già lì sul foglio, pronto e brillante! PAUSA Provate la sfida della corona reale! PAUSA Buona pittura a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Disegna al volo i tuoi personaggi su Paint e falli atterrare direttamente dentro il tuo libro!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed005.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Fai Parlare il tuo Libro e Crea Rumori con Sound Studio!",
    "titleTeacher": "Integrazione Dynamic Link Autore-Audio (Porta 5176), Registrazione con Teleprompter VoiceTrack, Oggetto Suono ed Eventi di Pagina (enterPage / onClick)",
    "goalChild": "Registra la tua voce al microfono o inventa rumori magici per far parlare il tuo libro!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Tasto del Suono",
        "textChild": "Nella barra a sinistra clicca sull'icona dell'Altoparlante con le onde sonore.",
        "screenDesc": "Barra sinistra degli strumenti con riquadro giallo sul pulsante 🔊 Audio.",
        "teacherNoteAdult": "Istanziazione dell'oggetto sonoro; nell'interfaccia Adulto consente di scegliere se legare l'audio a un evento click o caricarlo come colonna di pagina.",
        "screenshotRef": "tutorials-data/screenshots/ed005.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra sinistra degli strumenti con riquadro giallo sul pulsante 🔊 Audio."
        }
      },
      {
        "stepNumber": 2,
        "title": "Apri Sound Studio",
        "textChild": "Fai clic col tasto destro e scegli Registra con Sound per entrare nella cabina vocale!",
        "screenDesc": "Menu contestuale aperto con evidenziazione su 🎙️ Apri con Amico Sound Studio.",
        "teacherNoteAdult": "Handshake IPC bidirezionale con amico5-sound (porta 5176); passaggio del testo della pagina per il Teleprompter.",
        "screenshotRef": "tutorials-data/screenshots/ed005.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu contestuale aperto con evidenziazione su 🎙️ Apri con Amico Sound Studio."
        }
      },
      {
        "stepNumber": 3,
        "title": "Leggi col Teleprompter",
        "textChild": "Le parole scorrono grandi sullo schermo: leggi al microfono senza paura di sbagliare!",
        "screenDesc": "Finestra di Sound Studio con il testo che scorre evidenziato in giallo a tempo con la voce.",
        "teacherNoteAdult": "Funzione VoiceTrack con inseguimento sillabico euristico; azzera l'ansia da prestazione nella lettura ad alta voce.",
        "screenshotRef": "tutorials-data/screenshots/ed005.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di Sound Studio con il testo che scorre evidenziato in giallo a tempo con la voce."
        }
      },
      {
        "stepNumber": 4,
        "title": "Inventa Effetti Buffi",
        "textChild": "Premi il tasto del Boing, del Laser o della Pioggia per aggiungere rumori divertenti.",
        "screenDesc": "Griglia dei 10 suoni procedurali One-Shot di Sound Studio con anteprima d'onda.",
        "teacherNoteAdult": "Generazione audio procedurale via Web Audio API; sintesi pura senza dipendenza da file audio esterni.",
        "screenshotRef": "tutorials-data/screenshots/ed005.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Griglia dei 10 suoni procedurali One-Shot di Sound Studio con anteprima d'onda."
        }
      },
      {
        "stepNumber": 5,
        "title": "Spedisci al Libro",
        "textChild": "Clicca sul tasto azzurro INVIA AD AMICO: la tua registrazione entra nella pagina.",
        "screenDesc": "Tasto azzurro in alto a destra premuto con notifica verde di avvenuto trasferimento.",
        "teacherNoteAdult": "Esportazione WAV a 16-bit PCM 44.1 kHz memorizzata in assets/ e collegata all'oggetto audio della pagina.",
        "screenshotRef": "tutorials-data/screenshots/ed005.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tasto azzurro in alto a destra premuto con notifica verde di avvenuto trasferimento."
        }
      },
      {
        "stepNumber": 6,
        "title": "Ascolta con un Clic",
        "textChild": "Tocca l'altoparlante sul foglio: la tua voce racconta la storia a tutta la classe!",
        "screenDesc": "Oggetto altoparlante sulla pagina di Author con onde sonore animate durante la riproduzione.",
        "teacherNoteAdult": "Binding reattivo trigger onClick; configurabile anche con enterPage per avviare la voce all'apertura della pagina.",
        "screenshotRef": "tutorials-data/screenshots/ed005.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Oggetto altoparlante sulla pagina di Author con onde sonore animate durante la riproduzione."
        }
      }
    ],
    "beosTip": "Se attivi la casella Voce Automatica, la storia comincerà a parlare da sola non appena il lettore gira pagina!",
    "flashChallenge": [
      "Crea un oggetto Audio sulla pagina del tuo libro.",
      "Apri Sound Studio e registra con la tua voce la frase: «C'era una volta un castello magico».",
      "Spedisci la voce col tasto azzurro e clicca sull'altoparlante per riascoltarti!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quinta missione di Amico Author! PAUSA Oggi impariamo a fare una magia straordinaria: PAUSA dare una voce vera al nostro libro PAUSA e riempirlo di rumori spettacolari!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA toccate il pulsante dell'Audio nella barra a sinistra! PAUSA Passo due: PAUSA fate clic destro e aprite Amico Sound Studio! PAUSA Passo tre: PAUSA leggete la vostra storia davanti al microfono con il gobbo elettronico che scorre a tempo! PAUSA Passo quattro: PAUSA aggiungete un bel rumore buffo come un boing o un tuono!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA toccate il tasto azzurro Invia ad Amico per spedire la traccia nel libro! PAUSA Passo sei: PAUSA fate clic sull'altoparlante sul foglio per riascoltare la vostra voce! PAUSA Provate la sfida del castello parlante! PAUSA Buon ascolto a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Registra la tua voce al microfono o inventa rumori magici per far parlare il tuo libro!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed006.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Fai Muovere, Saltare e Correre i Personaggi con Motion!",
    "titleTeacher": "Integrazione Dynamic Link Autore-Motion (Porta 5177), Regia Oggetto (Actor Workspace), Macchina a Stati Emotivi, Fisica a Molle RK4 e Traiettorie Vettoriali",
    "goalChild": "Trasforma i disegni fermi in veri cartoni animati che saltano, corrono e rimbalzano sul foglio!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Seleziona la Figura",
        "textChild": "Clicca col tasto destro sul tuo personaggio e scegli Anima con Motion Studio!",
        "screenDesc": "Menu contestuale aperto sul disegno con riquadro giallo su 🎬 Anima con Amico Motion.",
        "teacherNoteAdult": "Routing contestuale a tre livelli (Progetto, Scena, Oggetto); apre Motion Studio impostando il target sull'attore selezionato.",
        "screenshotRef": "tutorials-data/screenshots/ed006.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu contestuale aperto sul disegno con riquadro giallo su 🎬 Anima con Amico Motion."
        }
      },
      {
        "stepNumber": 2,
        "title": "Scegli la Consistenza",
        "textChild": "Decidi se farlo rimbalzare come una palla da tennis o tremolare come gelatina!",
        "screenDesc": "Pannello dei materiali fisici con icone di Pallina da Tennis, Gelatina, Spugna e Pietra evidenziate.",
        "teacherNoteAdult": "Assegnazione di coefficienti fisici nel risolutore RK4 (massa, elasticità k, smorzamento c e gravità).",
        "screenshotRef": "tutorials-data/screenshots/ed006.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pannello dei materiali fisici con icone di Pallina da Tennis, Gelatina, Spugna e Pietra evidenziate."
        }
      },
      {
        "stepNumber": 3,
        "title": "Disegna il Percorso",
        "textChild": "Prendi la penna della traiettoria e traccia con il dito la strada del salto nell'aria!",
        "screenDesc": "Curva a linea tratteggiata verde con maniglie Bézier che attraversa lo schermo dal basso verso l'alto.",
        "teacherNoteAdult": "Campionamento traiettoria vettoriale Catmull-Rom con smoothing RDP e parametro di orientamento tangenziale.",
        "screenshotRef": "tutorials-data/screenshots/ed006.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Curva a linea tratteggiata verde con maniglie Bézier che attraversa lo schermo dal basso verso l'alto."
        }
      },
      {
        "stepNumber": 4,
        "title": "Prova il Movimento",
        "textChild": "Premi il tasto Play di prova: guarda il personaggio compiere il suo balzo volante!",
        "screenDesc": "Personaggio che scorre fluido lungo la linea curva con scia luminosa verde acqua.",
        "teacherNoteAdult": "Collaudo cinematico a 60 fps; verifica della durata temporale in millisecondi (durationMs).",
        "screenshotRef": "tutorials-data/screenshots/ed006.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Personaggio che scorre fluido lungo la linea curva con scia luminosa verde acqua."
        }
      },
      {
        "stepNumber": 5,
        "title": "Tasto Azzurro Invia",
        "textChild": "Clicca sul grande pulsante azzurro INVIA AD AMICO: la mossa è registrata nel libro!",
        "screenDesc": "Barra superiore di Motion con clic sul pulsante 🔷 INVIA AD AMICO.",
        "teacherNoteAdult": "Serializzazione dual-layer non distruttiva: aggiornamento del blocco motion in project.json e salvataggio.motion.json.",
        "screenshotRef": "tutorials-data/screenshots/ed006.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore di Motion con clic sul pulsante 🔷 INVIA AD AMICO."
        }
      },
      {
        "stepNumber": 6,
        "title": "Guarda che Salto!",
        "textChild": "Sul disegno compare una pellicola dorata: toccalo per vederlo saltare sul foglio!",
        "screenDesc": "Personaggio sulla pagina di Author con il piccolo badge dorato della pellicola cinematografica in alto a destra.",
        "teacherNoteAdult": "Esecuzione tramite motionRuntime.js inlinato; supporta trigger al tocco, in ingresso pagina o su messaggio di sistema.",
        "screenshotRef": "tutorials-data/screenshots/ed006.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Personaggio sulla pagina di Author con il piccolo badge dorato della pellicola cinematografica in alto a destra."
        }
      }
    ],
    "beosTip": "Scegli l'umore Curiosità se vuoi che il personaggio muova gli occhietti furbi a destra e a sinistra mentre aspetta il lettore!",
    "flashChallenge": [
      "Seleziona un disegno sul tuo foglio e aprilo in Motion Studio.",
      "Scegli la consistenza Gelatina e traccia una curva ad arco con il dito.",
      "Spedisci l'animazione col tasto azzurro e premi F2 per vederlo rimbalzare a tutto schermo!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla sesta missione di Amico Author! PAUSA Oggi impariamo il trucco più divertente del cinema: PAUSA dare vita ai nostri disegni PAUSA e farli muovere, saltare e correre sul foglio come nei veri cartoni animati!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA fate clic destro sul disegno e scegliete Anima con Motion Studio! PAUSA Passo due: PAUSA scegliete se farlo rimbalzare come una pallina da tennis o tremolare come un budino di gelatina! PAUSA Passo tre: PAUSA disegnate con il dito la strada del salto nell'aria! PAUSA Passo quattro: PAUSA premete Play per vedere la figura volare morbida lungo la pista!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA cliccate sul grande pulsante azzurro Invia ad Amico! PAUSA Passo sei: PAUSA rieccoci nel libro: toccate il personaggio per ammirare il suo balzo spettacolare! PAUSA Provate la sfida del salto gelatinoso! PAUSA Buona animazione!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Trasforma i disegni fermi in veri cartoni animati che saltano, corrono e rimbalzano sul foglio!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed007.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Costruisci i Bottoni Magici per Saltare tra le Pagine e i Bivi!",
    "titleTeacher": "Oggetto Pulsante (type: 'button'), Modello Evento-Azione (trigger: 'click', action: 'goto-page'), Bivi Decisionali per Storie a Scelta Multipla (Libro-Game) e Transizioni di Pagina",
    "goalChild": "Crea pulsanti colorati che voltano pagina o fanno scegliere al lettore quale sentiero percorrere!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Tasto del Bottone",
        "textChild": "Clicca sull'icona rettangolare del Bottone nella barra degli strumenti a sinistra.",
        "screenDesc": "Barra sinistra degli strumenti con riquadro giallo sul pulsante in rilievo 3D 🔘 Bottone.",
        "teacherNoteAdult": "Creazione dell'entità interattiva; genera un elemento UI con stile BeOS bevelled (bordo grigio a rilievo 3D).",
        "screenshotRef": "tutorials-data/screenshots/ed007.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra sinistra degli strumenti con riquadro giallo sul pulsante in rilievo 3D 🔘 Bottone."
        }
      },
      {
        "stepNumber": 2,
        "title": "Scrivi Cosa Fa",
        "textChild": "Fai doppio clic sul bottone e scrivi un comando chiaro, come «Entra nel Castello».",
        "screenDesc": "Bottone attivo con testo editabile evidenziato in giallo in font Chicago BeOS.",
        "teacherNoteAdult": "Assegnazione dell'etichetta testuale label; nella UI Adulto è possibile configurare icona, colore e raggio di curvatura.",
        "screenshotRef": "tutorials-data/screenshots/ed007.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Bottone attivo con testo editabile evidenziato in giallo in font Chicago BeOS."
        }
      },
      {
        "stepNumber": 3,
        "title": "Apri le Azioni",
        "textChild": "Guarda a destra: nel pannello giallo compaiono le azioni magiche del pulsante!",
        "screenDesc": "Inspector laterale destro aperto sulla scheda INTERATTIVITÀ con linguetta gialla BeOS.",
        "teacherNoteAdult": "Configurazione dell'array actions dell'oggetto; supporta trigger multipli (click, hover, enterPage).",
        "screenshotRef": "tutorials-data/screenshots/ed007.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Inspector laterale destro aperto sulla scheda INTERATTIVITÀ con linguetta gialla BeOS."
        }
      },
      {
        "stepNumber": 4,
        "title": "Scegli la Destinazione",
        "textChild": "Scegli l'azione Vai a Pagina e clicca sul numero della pagina in cui vuoi andare.",
        "screenDesc": "Menu a tendina con opzioni Pagina Successiva, Pagina Precedente e Vai a Pagina... evidenziata in giallo.",
        "teacherNoteAdult": "Impostazione dell'azione goto-page con parametro targetPageId; previene errori di navigazione con validazione a runtime.",
        "screenshotRef": "tutorials-data/screenshots/ed007.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu a tendina con opzioni Pagina Successiva, Pagina Precedente e Vai a Pagina... evidenziata in giallo."
        }
      },
      {
        "stepNumber": 5,
        "title": "La Transizione Magica",
        "textChild": "Scegli se la pagina deve sfogliare come un libro, scivolare di lato o apparire piano.",
        "screenDesc": "Griglia delle transizioni con icone animate di Scorrimento, Dissolvenza e Sfoglia Pagina.",
        "teacherNoteAdult": "Assegnazione del parametro transition con velocità calibrata (300ms, 600ms, 1000ms) gestita da pageTransitions.js.",
        "screenshotRef": "tutorials-data/screenshots/ed007.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Griglia delle transizioni con icone animate di Scorrimento, Dissolvenza e Sfoglia Pagina."
        }
      },
      {
        "stepNumber": 6,
        "title": "Crea un Bivio Vero",
        "textChild": "Metti due bottoni affiancati: uno va alla grotta buia, l'altro al sentiero fiorito!",
        "screenDesc": "Due bottoni 3D affiancati in fondo alla pagina: 🔘 Entra nella Grotta e 🔘 Sali sulla Collina.",
        "teacherNoteAdult": "Costruzione della diramazione ipertestuale; le rotte vengono tracciate e sincronizzate su Amico Map Studio.",
        "screenshotRef": "tutorials-data/screenshots/ed007.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Due bottoni 3D affiancati in fondo alla pagina: 🔘 Entra nella Grotta e 🔘 Sali sulla Collina."
        }
      }
    ],
    "beosTip": "Puoi trasformare anche qualsiasi disegno o scritta in un bottone magico: basta cliccarci sopra e assegnargli un'azione!",
    "flashChallenge": [
      "Crea un bottone in fondo alla Pagina 1 e scrivi sopra «Inizia l'Avventura».",
      "Collega il bottone alla Pagina 2 con la transizione a Scorrimento.",
      "Vai alla Pagina 2, crea un bottone «Torna Indietro» collegato alla Pagina 1 e collaudali con F2!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla settima missione di Amico Author! PAUSA Oggi impariamo a costruire i veri motori del nostro libro: PAUSA i bottoni interattivi che voltano pagina PAUSA e permettono a chi legge di scegliere la propria strada!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA cliccate sul pulsante del Bottone nella barra a sinistra! PAUSA Passo due: PAUSA fate doppio clic e scrivete dove porta il bottone, come Entra nel Castello! PAUSA Passo tre: PAUSA aprite il pannello delle azioni a destra! PAUSA Passo quattro: PAUSA scegliete l'azione Vai a Pagina e selezionate il numero della pagina d'arrivo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA scegliete una bella transizione per far scivolare la pagina con eleganza! PAUSA Passo sei: PAUSA mettete due bottoni diversi per creare il vostro primo bivio della storia! PAUSA Provate la sfida del libro a bivi! PAUSA Buon viaggio tra le pagine!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Crea pulsanti colorati che voltano pagina o fanno scegliere al lettore quale sentiero percorrere!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed008.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Accendi le Parole Magiche (Hotwords) per Finestre a Sorpresa!",
    "titleTeacher": "Meccanismo di Ancoraggio Testuale Ipertestuale (Hotwords / Inline Tokens), Finestre Pop-Up Contestuali, Sintesi Vocale e Glossario d'Aula Interattivo",
    "goalChild": "Trasforma le parole difficili in bottoni segreti che aprono finestre di spiegazione al tocco!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Trova la Parola",
        "textChild": "Nel testo della tua storia cerca una parola misteriosa, come «Astronave» o «Bacchetta».",
        "screenDesc": "Casella di testo sullo Stage con una parola selezionata evidenziata in giallo.",
        "teacherNoteAdult": "Individuazione del lessema da valorizzare come ancora ipertestuale; favorisce la metacognizione e l'arricchimento lessicale.",
        "screenshotRef": "tutorials-data/screenshots/ed008.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Casella di testo sullo Stage con una parola selezionata evidenziata in giallo."
        }
      },
      {
        "stepNumber": 2,
        "title": "Seleziona col Mouse",
        "textChild": "Trascina il mouse sopra la parola per evidenziarla: compare la bacchetta magica!",
        "screenDesc": "Parola evidenziata di azzurro con piccolo menu contestuale fluttuante sopra la selezione.",
        "teacherNoteAdult": "Cattura del range di testo nel DOM contenteditable; isolamento dell'inline token identificato con span univoco.",
        "screenshotRef": "tutorials-data/screenshots/ed008.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Parola evidenziata di azzurro con piccolo menu contestuale fluttuante sopra la selezione."
        }
      },
      {
        "stepNumber": 3,
        "title": "La Parola si Accende",
        "textChild": "Clicca sull'icona della Fiamma o della Bacchetta: la parola diventa blu e sottolineata!",
        "screenDesc": "Parola evidenziata in blu mare BeOS con sottolineatura punteggiata dorata.",
        "teacherNoteAdult": "Conversione in Hotword; lo schema dati assegna l'attributo hotwordId e associa il blocco azioni contestuale.",
        "screenshotRef": "tutorials-data/screenshots/ed008.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Parola evidenziata in blu mare BeOS con sottolineatura punteggiata dorata."
        }
      },
      {
        "stepNumber": 4,
        "title": "Scrivi il Segreto",
        "textChild": "Nella finestrella grigia che appare, scrivi la spiegazione del significato della parola.",
        "screenDesc": "Finestra di dialogo BeOS con campo testo per la spiegazione e tasto Salva evidenziato in giallo.",
        "teacherNoteAdult": "Definizione del payload popup: testo descrittivo del glossario, con supporto a formattazione e collegamenti.",
        "screenshotRef": "tutorials-data/screenshots/ed008.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di dialogo BeOS con campo testo per la spiegazione e tasto Salva evidenziato in giallo."
        }
      },
      {
        "stepNumber": 5,
        "title": "Aggiungi una Figura",
        "textChild": "Puoi inserire anche un piccolo disegno che appare a sorpresa dentro la finestra!",
        "screenDesc": "Riquadro pop-up con miniatura grafica inserita accanto alla frase descrittiva.",
        "teacherNoteAdult": "Attivazione del flag includeImage con binding dell'assetId da visualizzare nella finestra flottante.",
        "screenshotRef": "tutorials-data/screenshots/ed008.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Riquadro pop-up con miniatura grafica inserita accanto alla frase descrittiva."
        }
      },
      {
        "stepNumber": 6,
        "title": "Collauda al Clic",
        "textChild": "Fai clic sulla parola blu: compare la finestrella con la spiegazione e la figura!",
        "screenDesc": "Pop-up BeOS aperto al centro dello schermo sopra la pagina con pulsante di chiusura X.",
        "teacherNoteAdult": "Esecuzione dell'azione show-popup a runtime; il pop-up si apre con animazione leggera senza abbandonare la pagina.",
        "screenshotRef": "tutorials-data/screenshots/ed008.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pop-up BeOS aperto al centro dello schermo sopra la pagina con pulsante di chiusura X."
        }
      }
    ],
    "beosTip": "Puoi far pronunciare la spiegazione a voce dal computer attivando il tastino Parla con la Sintesi Vocale!",
    "flashChallenge": [
      "Trova una parola difficile nel testo del tuo racconto e selezionala col mouse.",
      "Trasformala in Parola Calda toccando l'icona della fiamma e scrivi la sua spiegazione.",
      "Premi F2 e tocca la parola blu con il dito per vedere la finestra a sorpresa aprirsi da sola!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti all'ottava missione di Amico Author! PAUSA Oggi impariamo uno dei trucchi più intelligenti dei libri digitali: PAUSA nascondere spiegazioni e segreti dietro le parole, PAUSA creando un vero dizionario interattivo!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA cercate una parola misteriosa o difficile nel vostro racconto! PAUSA Passo due: PAUSA selezionatela trascinando il mouse sopra le lettere! PAUSA Passo tre: PAUSA toccate il pulsante con la Fiamma: PAUSA la parola si accende di blu! PAUSA Passo quattro: PAUSA scrivete la spiegazione segreta nella finestrella grigia!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA potete aggiungere anche un piccolo disegno che compare insieme alla spiegazione! PAUSA Passo sei: PAUSA fate clic sulla parola blu e guardate la finestra aprirsi come per magia! PAUSA Mettetevi alla prova con la sfida delle Parole Calde! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Trasforma le parole difficili in bottoni segreti che aprono finestre di spiegazione al tocco!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed009.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Sposta, Allarga e Metti Sopra o Sotto le Figure (Z-Index)!",
    "titleTeacher": "Manipolazione Spaziale degli Elementi sullo Stage 16:9, Bounding Box con Maniglie BeOS, Spostamento Relativo/Assoluto, Ordinamento Gerarchico dei Piani (Z-Index) e Raggruppamento",
    "goalChild": "Sposta, ingrandisci e metti le figure davanti o dietro le scritte per ordinare il tuo foglio!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Seleziona l'Oggetto",
        "textChild": "Fai un clic sul disegno o sulla scritta: compaiono i quadratini blu di selezione.",
        "screenDesc": "Oggetto sullo Stage incorniciato da una linea tratteggiata con 8 maniglie quadrate blu evidenziate.",
        "teacherNoteAdult": "Attivazione dell'interazione diretta sullo Stage; nell'Inspector Adulto vengono visualizzate le coordinate X, Y, W, H e Z-Index.",
        "screenshotRef": "tutorials-data/screenshots/ed009.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Oggetto sullo Stage incorniciato da una linea tratteggiata con 8 maniglie quadrate blu evidenziate."
        }
      },
      {
        "stepNumber": 2,
        "title": "Sposta sul Foglio",
        "textChild": "Afferra la figura al centro col mouse e trascinala dove sta meglio nella scena.",
        "screenDesc": "Cursore a quattro frecce ✥ mentre trascina l'elemento con linee guida di allineamento arancioni.",
        "teacherNoteAdult": "Traslazione geometrica su coordinate cartesiane; snapping automatico ai bordi della pagina e agli oggetti contigui.",
        "screenshotRef": "tutorials-data/screenshots/ed009.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a quattro frecce ✥ mentre trascina l'elemento con linee guida di allineamento arancioni."
        }
      },
      {
        "stepNumber": 3,
        "title": "Allarga dall'Angolo",
        "textChild": "Tira un quadratino all'angolo: allarga verso l'esterno o rimpicciolisci verso l'interno.",
        "screenDesc": "Cursore a doppia freccia diagonale ⤢ mentre scala l'oggetto mantenendo le proporzioni.",
        "teacherNoteAdult": "Ridimensionamento vincolato in scala; nella UI Adulto il lucchetto permette di disabilitare il vincolo per scalature libere.",
        "screenshotRef": "tutorials-data/screenshots/ed009.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a doppia freccia diagonale ⤢ mentre scala l'oggetto mantenendo le proporzioni."
        }
      },
      {
        "stepNumber": 4,
        "title": "Il Tasto Porta Sotto",
        "textChild": "La figura copre le parole scritte? Clicca sul tasto Manda Sotto nella barra!",
        "screenDesc": "Barra superiore rapida con riquadro giallo sul pulsante BeOS 🔽 Porta Sotto.",
        "teacherNoteAdult": "Modifica dell'ordinamento z-index nell'array objects; decrementa il valore di profondità dell'oggetto selezionato.",
        "screenshotRef": "tutorials-data/screenshots/ed009.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore rapida con riquadro giallo sul pulsante BeOS 🔽 Porta Sotto."
        }
      },
      {
        "stepNumber": 5,
        "title": "La Scritta Torna Davanti",
        "textChild": "Magia! Il disegno scivola sullo sfondo e il testo riappare chiaro e leggibile davanti.",
        "screenDesc": "Il disegno si posiziona dietro alla casella di testo, che torna perfettamente leggibile in primo piano.",
        "teacherNoteAdult": "Risoluzione visiva del conflitto di stratificazione; principio propedeutico alla gestione dei piani prospettici.",
        "screenshotRef": "tutorials-data/screenshots/ed009.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il disegno si posiziona dietro alla casella di testo, che torna perfettamente leggibile in primo piano."
        }
      },
      {
        "stepNumber": 6,
        "title": "Unisci con il Gruppo",
        "textChild": "Seleziona due figure insieme e premi Raggruppa: si muoveranno sempre abbracciate!",
        "screenDesc": "Due elementi racchiusi da un'unica grande cornice blu con pulsante 🔗 Raggruppa evidenziato.",
        "teacherNoteAdult": "Creazione di un componente di tipo group; permette la manipolazione solidale di più elementi e l'animazione d'insieme.",
        "screenshotRef": "tutorials-data/screenshots/ed009.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Due elementi racchiusi da un'unica grande cornice blu con pulsante 🔗 Raggruppa evidenziato."
        }
      }
    ],
    "beosTip": "Chiudi il piccolo Lucchetto nella barra delle proprietà per bloccare la figura ed evitare di spostarla per sbaglio!",
    "flashChallenge": [
      "Inserisci una figura grande e una casella di testo sullo stesso foglio.",
      "Metti la figura sopra la scritta in modo che la copra completamente.",
      "Premi il tasto Manda Sotto per far riaffiorare tutte le parole scritte davanti all'immagine!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla nona missione di Amico Author! PAUSA Oggi impariamo a fare ordine sul nostro foglio di lavoro PAUSA come veri registi di scena: PAUSA spostando le figure, ingrandendole e decidendo chi sta davanti e chi dietro!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA fate un clic sul disegno: vedete i quadratini blu agli angoli? PAUSA Passo due: PAUSA afferratelo al centro e trascinatelo dove preferite! PAUSA Passo tre: PAUSA tirate gli angolini per decidere se farlo grande o piccino! PAUSA Passo quattro: PAUSA se il disegno copre la scritta, premete il tasto Manda Sotto!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA zac! Il disegno scivola dietro e tutte le parole tornano chiarissime in primo piano! PAUSA Passo sei: PAUSA selezionate due figure insieme e premete Raggruppa per farle viaggiare in coppia! PAUSA Risolvete la sfida delle parole nascoste! PAUSA Buon lavoro!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Sposta, ingrandisci e metti le figure davanti o dietro le scritte per ordinare il tuo foglio!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Ed010.01",
    "module": "amico5-editor",
    "status": "ready",
    "titleChild": "Diventa un Lettore e Guarda la Tua Storia a Schermo Intero con il Tasto F2!",
    "titleTeacher": "Collaudo Funzionale a Schermo Intero, Switch Modale Autore/Lettore (isReaderMode via Tasto F2), Esecuzione Real-Time di Azioni, Audio e Runtime Motion (motionRuntime.js), Isolamento Protetto e Rientro in Editing",
    "goalChild": "Prova il tuo libro finito a tutto schermo come al cinema e controlla che tutti i bottoni funzionino!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Grande Collaudo",
        "textChild": "Il libro è finito con parole, disegni, bottoni e suoni: è tempo di provarlo da lettore!",
        "screenDesc": "Schermata completa di Author con tutte le barre degli strumenti visibili prima del collaudo.",
        "teacherNoteAdult": "Transizione dalla fase di authoring compositivo alla fase di testing ergonomico e validazione dell'esperienza utente.",
        "screenshotRef": "tutorials-data/screenshots/ed010.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata completa di Author con tutte le barre degli strumenti visibili prima del collaudo."
        }
      },
      {
        "stepNumber": 2,
        "title": "Premi il Tasto F2",
        "textChild": "Premi il tasto F2 in cima alla tastiera: tutti i comandi spariscono all'istante!",
        "screenDesc": "Dettaglio della tastiera con evidenziato il tasto F2 (oppure icona con gli occhiali 👓 Prova Lettura).",
        "teacherNoteAdult": "Attivazione della modalità isReaderMode; isola lo Stage a schermo intero bloccando maniglie e menu contestuali.",
        "screenshotRef": "tutorials-data/screenshots/ed010.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio della tastiera con evidenziato il tasto F2 (oppure icona con gli occhiali 👓 Prova Lettura)."
        }
      },
      {
        "stepNumber": 3,
        "title": "Si Accende il Cinema!",
        "textChild": "Lo schermo diventa pulito e la tua pagina brilla grande al centro, proprio come al cinema.",
        "screenDesc": "Visualizzazione a tutto schermo con letterboxing BeOS e la pagina del libro protagonista assoluta.",
        "teacherNoteAdult": "Rendering a risoluzione nativa scalata (letterbox/pillarbox) con esecuzione in sandbox sicura priva di modifiche accidentali.",
        "screenshotRef": "tutorials-data/screenshots/ed010.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Visualizzazione a tutto schermo con letterboxing BeOS e la pagina del libro protagonista assoluta."
        }
      },
      {
        "stepNumber": 4,
        "title": "Tocca i Bottoni e i Bivi",
        "textChild": "Clicca sui bottoni per voltare pagina, tocca le Parole Calde e ascolta i suoni.",
        "screenDesc": "Cursore a manina mentre clicca su un bottone con la pagina che sfoglia con animazione fluida.",
        "teacherNoteAdult": "Verifica del motore actionEngine.js: esecuzione deterministica delle azioni goto-page, popup e play-sound.",
        "screenshotRef": "tutorials-data/screenshots/ed010.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a manina mentre clicca su un bottone con la pagina che sfoglia con animazione fluida."
        }
      },
      {
        "stepNumber": 5,
        "title": "Guarda i Cartoni Volare",
        "textChild": "I personaggi di Motion Studio corrono lungo le piste e rimbalzano felici sul pavimento!",
        "screenDesc": "Personaggio che compie l'animazione fisica e il salto parabolico a 60 fotogrammi al secondo.",
        "teacherNoteAdult": "Esecuzione del runtime motionRuntime.js in anteprima reale, con fisica RK4 e campionamento uniforme.",
        "screenshotRef": "tutorials-data/screenshots/ed010.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Personaggio che compie l'animazione fisica e il salto parabolico a 60 fotogrammi al secondo."
        }
      },
      {
        "stepNumber": 6,
        "title": "Premi F2 per Tornare",
        "textChild": "Vuoi cambiare una parola? Premi di nuovo F2 e ritroverai subito tutti i tuoi attrezzi!",
        "screenDesc": "Rientro immediato nella schermata di editing di Author con le barre degli strumenti riapparse.",
        "teacherNoteAdult": "Disattivazione della modalità lettore e ripristino istantaneo dello stato di modifica senza perdita di dati o ricaricamenti.",
        "screenshotRef": "tutorials-data/screenshots/ed010.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Rientro immediato nella schermata di editing di Author con le barre degli strumenti riapparse."
        }
      }
    ],
    "beosTip": "In modalità Lettore puoi usare anche le frecce Destra e Sinistra della tastiera per sfogliare le pagine al volo!",
    "flashChallenge": [
      "Crea una pagina con un titolo, un disegno animato e un bottone per voltare pagina.",
      "Premi il tasto F2 per accendere la modalità cinema a schermo intero.",
      "Clicca sul disegno per farlo saltare, premi il bottone per cambiare pagina e torna indietro con F2!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla decima missione di Amico Author! PAUSA Oggi viviamo il momento più emozionante di tutti: PAUSA ci togliamo il cappello da scrittori PAUSA e ci mettiamo comodi sulla poltrona da lettori per ammirare il nostro capolavoro!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA il libro è pronto con testi, disegni, bottoni e musiche! PAUSA Passo due: PAUSA premete il tasto magico F2 in cima alla tastiera! PAUSA Passo tre: PAUSA zac! Tutte le barrette degli attrezzi spariscono, PAUSA e la storia si apre a schermo intero come al cinema! PAUSA Passo quattro: PAUSA cliccate sui pulsanti per voltare pagina e toccate le Parole Calde!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA guardate i vostri personaggi muoversi, correre e saltare sul foglio! PAUSA Passo sei: PAUSA se notate qualcosa da correggere, un altro tocco su F2 e tornate subito alla scrivania! PAUSA Completate la sfida del grande collaudo! PAUSA Evviva i giovani autori di Amico Cinque!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Prova il tuo libro finito a tutto schermo come al cinema e controlla che tutti i bottoni funzionino!",
      "prerequisites": [
        "Aver aperto Amico Editor Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt001.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Il Foglio a Quadretti Trasparenti e i Colori BeOS",
    "titleTeacher": "Inizializzazione del Canvas RGBA, Canale Alpha Trasparente (Trame Checkerboard), Spazio Colore e Palette Scolastica BeOS R5",
    "goalChild": "Scopri il foglio trasparente magico e impara a scegliere i colori per dipingere!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Apri Paint Studio",
        "textChild": "Entra nel banco di Paint: ecco il tuo tavolo da disegno grande e luminoso!",
        "screenDesc": "Schermata di Amico Paint Studio in UI Bambino con cornice chiara BeOS ed evidenziatore giallo attorno alla tela.",
        "teacherNoteAdult": "Canvas HTML5 accelerato a coordinate logiche 1920×1080; nella UI Adulto sono disponibili righelli e zoom continuo fino all'800%.",
        "screenshotRef": "tutorials-data/screenshots/pt001.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Amico Paint Studio in UI Bambino con cornice chiara BeOS ed evidenziatore giallo attorno alla tela."
        }
      },
      {
        "stepNumber": 2,
        "title": "Guarda i Quadretti Grigi",
        "textChild": "La scacchiera a quadretti non è un muro: è un vetro invisibile e trasparente!",
        "screenDesc": "Primo piano della trama a scacchi bianchi e grigio chiaro del canvas con lente d'ingrandimento.",
        "teacherNoteAdult": "Spiegare il significato del canale Alpha (A = 0); le aree non dipinte si fondono con lo sfondo delle pagine del libro.",
        "screenshotRef": "tutorials-data/screenshots/pt001.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Primo piano della trama a scacchi bianchi e grigio chiaro del canvas con lente d'ingrandimento."
        }
      },
      {
        "stepNumber": 3,
        "title": "Guarda la Tavolozza",
        "textChild": "In basso trovi la fila dei colori BeOS: rosso rubino, blu oceano, giallo e verde!",
        "screenDesc": "Barra orizzontale della tavolozza BeOS sul fondo con bottoni colorati in rilievo 3D evidenziati in giallo.",
        "teacherNoteAdult": "Palette sRGB con valori esadecimali calibrati per monitor e LIM scolastiche (#CC0000, #003399, #FFD800, #008800).",
        "screenshotRef": "tutorials-data/screenshots/pt001.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra orizzontale della tavolozza BeOS sul fondo con bottoni colorati in rilievo 3D evidenziati in giallo."
        }
      },
      {
        "stepNumber": 4,
        "title": "Tocca un Colore",
        "textChild": "Fai clic sul rosso: il secchiello e la matita si tingono subito di quel colore!",
        "screenDesc": "Cursore a manina che preme il tassello rosso; la casella attiva assume un bordo dorato concavo.",
        "teacherNoteAdult": "Aggiornamento dello stato reattivo activeColor propagato al contesto 2D del canvas.",
        "screenshotRef": "tutorials-data/screenshots/pt001.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a manina che preme il tassello rosso; la casella attiva assume un bordo dorato concavo."
        }
      },
      {
        "stepNumber": 5,
        "title": "Fai un Segno",
        "textChild": "Traccia una riga col mouse o col dito: guarda come scivola morbida e colorata!",
        "screenDesc": "Pennellata curva rossa al centro del foglio a scacchi con cursore a pennellino inclinato.",
        "teacherNoteAdult": "Campionamento con interpolazione Bézier per compensare il micro-tremolio motorio della mano degli allievi.",
        "screenshotRef": "tutorials-data/screenshots/pt001.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pennellata curva rossa al centro del foglio a scacchi con cursore a pennellino inclinato."
        }
      },
      {
        "stepNumber": 6,
        "title": "Pulisci il Foglio",
        "textChild": "Vuoi un foglio nuovo? Tocca il secchio Pulisci Tutto e ritrova il vetro pulito!",
        "screenDesc": "Pulsante di pulizia canvas con popup BeOS di conferma: «Vuoi davvero cancellare tutto il foglio?».",
        "teacherNoteAdult": "Azzeramento del buffer pixel con registrazione nello stack Undo: rassicurare che Ctrl+Z annulla la cancellazione.",
        "screenshotRef": "tutorials-data/screenshots/pt001.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante di pulizia canvas con popup BeOS di conferma: «Vuoi davvero cancellare tutto il foglio?»."
        }
      }
    ],
    "beosTip": "Se vuoi un foglio bianco classico, premi Sfondo Bianco per coprire i quadretti con una mano di vernice chiara!",
    "flashChallenge": [
      "Apri Paint Studio e osserva la scacchiera a quadretti del foglio trasparente.",
      "Scegli il colore blu mare e imposta il tratto sulla misura Grande.",
      "Disegna un'onda del mare e premi Ctrl+Z per farla sparire e riapparire subito!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Ciao a tutti! PAUSA Benvenuti alla prima missione di Amico Paint Studio! PAUSA Oggi entriamo nel grande laboratorio dei colori PAUSA per scoprire dove nascono i disegni più belli dei nostri libri!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite Paint Studio per trovare il vostro tavolo da disegno grande e luminoso! PAUSA Passo due: PAUSA guardate i quadretti grigi e bianchi sul foglio! PAUSA Non sono un muro, PAUSA ma un vetro trasparente e invisibile! PAUSA Tutto ciò che non colorate lascerà vedere lo sfondo della storia! PAUSA Passo tre: PAUSA guardate in basso la fila dei barattoli di colore BeOS! PAUSA Passo quattro: PAUSA toccate il rosso per intingere la punta del pennello!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA tracciate una bella riga colorata con il dito o con il mouse! PAUSA Passo sei: PAUSA e se volete ricominciare da capo, PAUSA toccate il tasto Pulisci Tutto! PAUSA Ora tocca a voi: PAUSA scegliete il blu, disegnate un'onda del mare e provate la magia! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Scopri il foglio trasparente magico e impara a scegliere i colori per dipingere!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt002.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Disegna Libero con la Matita Magica e la Gomma Morbida",
    "titleTeacher": "Tracciamento Raster a Mano Libera (Canvas 2D), Algoritmo di Stabilizzazione Tratto (Smart Smoothing con Interpolazione Bézier), Spessore Parametrico Tratto e Gomma con Ripristino Canale Alpha",
    "goalChild": "Disegna contorni perfetti a mano libera e cancella le sbavature con la gomma morbida!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Prendi la Matita",
        "textChild": "Clicca sull'icona della Matita Magica nella colonna di sinistra: la punta è pronta!",
        "screenDesc": "Dock sinistro degli strumenti BeOS con riquadro giallo sul pulsante in rilievo della Matita Magica.",
        "teacherNoteAdult": "Attivazione del controller raster freehand; nell'Inspector Adulto è regolabile lo slider di Stabilizzazione Tratto.",
        "screenshotRef": "tutorials-data/screenshots/pt002.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dock sinistro degli strumenti BeOS con riquadro giallo sul pulsante in rilievo della Matita Magica."
        }
      },
      {
        "stepNumber": 2,
        "title": "Disegna a Mano",
        "textChild": "Tieni premuto il mouse o il dito e traccia i contorni del tuo personaggio!",
        "screenDesc": "Tratto nero continuo nitido tracciato sul canvas a scacchi che delinea la testa di un animaletto.",
        "teacherNoteAdult": "Acquisizione pointerdown, pointermove e pointerup con curve quadratiche per prevenire tratti scalettati.",
        "screenshotRef": "tutorials-data/screenshots/pt002.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tratto nero continuo nitido tracciato sul canvas a scacchi che delinea la testa di un animaletto."
        }
      },
      {
        "stepNumber": 3,
        "title": "Scegli lo Spessore",
        "textChild": "Tocca i cerchietti per scegliere se fare linee sottili come capelli o spesse!",
        "screenDesc": "Flyout dei calibri del tratto (Fine 1px, Medio 3px, Grosso 6px) con selezione evidenziata in giallo.",
        "teacherNoteAdult": "Gestione dinamica del parametro lineWidth nel contesto 2D con round cap per giunzioni morbide.",
        "screenshotRef": "tutorials-data/screenshots/pt002.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Flyout dei calibri del tratto (Fine 1px, Medio 3px, Grosso 6px) con selezione evidenziata in giallo."
        }
      },
      {
        "stepNumber": 4,
        "title": "Prendi la Gomma",
        "textChild": "Hai fatto un segno storto? Clicca sulla Gomma Morbida per togliere l'errore!",
        "screenDesc": "Cursore circolare della gomma che cancella un tratto isolato lasciando intatto lo sfondo a quadretti.",
        "teacherNoteAdult": "Operazione grafica con destination-out che ripristina la trasparenza nativa senza sovrascrivere pigmento bianco.",
        "screenshotRef": "tutorials-data/screenshots/pt002.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore circolare della gomma che cancella un tratto isolato lasciando intatto lo sfondo a quadretti."
        }
      },
      {
        "stepNumber": 5,
        "title": "Chiudi i Contorni",
        "textChild": "Fai toccare bene le punte delle linee: servirà per non far scappare il colore!",
        "screenDesc": "Dettaglio ingrandito al 200% sul contorno del disegno che mostra la chiusura ermetica delle linee.",
        "teacherNoteAdult": "Fondamento propedeutico per il Flood Fill: un perimetro chiuso impedisce la dispersione del colore sul canvas.",
        "screenshotRef": "tutorials-data/screenshots/pt002.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio ingrandito al 200% sul contorno del disegno che mostra la chiusura ermetica delle linee."
        }
      },
      {
        "stepNumber": 6,
        "title": "Prova Annulla",
        "textChild": "Hai cancellato troppo? Premi subito la freccia curva Indietro in fondo alla barra!",
        "screenDesc": "Pulsante 3D BeOS Annulla evidenziato in giallo mentre il tratto appena cancellato ricompare sulla tela.",
        "teacherNoteAdult": "Gestione della cronologia LIFO isolata sul livello corrente, richiamabile rapidamente con la scorciatoia Ctrl+Z.",
        "screenshotRef": "tutorials-data/screenshots/pt002.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante 3D BeOS Annulla evidenziato in giallo mentre il tratto appena cancellato ricompare sulla tela."
        }
      }
    ],
    "beosTip": "Tieni premuto Maiusc mentre usi la matita magica: potrai tirare una riga dritta come con un righello!",
    "flashChallenge": [
      "Prendi la Matita Magica con tratto Medio e colore nero.",
      "Disegna la sagoma di una mela chiudendo con cura tutte le linee di contorno.",
      "Usa la gomma morbida per fare un piccolo morso sul fianco e verifica il buco trasparente!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Ciao disegnatori! PAUSA Oggi scopriamo la Matita Magica di Amico Paint Studio PAUSA e la Gomma Morbida, PAUSA per tracciare linee fluide e cancellare senza mai rovinare lo sfondo!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA prendete la Matita Magica nella barra degli strumenti a sinistra! PAUSA Passo due: PAUSA tenete premuto il mouse o il dito e disegnate la sagoma del vostro personaggio! PAUSA Passo tre: PAUSA scegliete lo spessore della linea: sottile per i particolari, PAUSA grossa per i contorni forti! PAUSA Passo quattro: PAUSA se una riga viene storta, prendete la gomma morbida e cancellatela in un attimo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA ricordate di far toccare bene le estremità delle linee per chiudere la figura! PAUSA Passo sei: PAUSA se cancellate troppo, premete la freccia Indietro per viaggiare nel tempo! PAUSA Ora provate voi la sfida della mela col morso! PAUSA Buon lavoro!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Disegna contorni perfetti a mano libera e cancella le sbavature con la gomma morbida!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt003.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Riempi con il Secchiello Intelligente (Zero Buchi di Colore)",
    "titleTeacher": "Algoritmo Flood Fill Vettoriale-Guidato, Tolleranza di Riempimento Cromatico, Barriera Contorno Vettoriale e Prevenzione della Dispersione del Colore (Anti-Leakage Protection)",
    "goalChild": "Colora le figure in un lampo con il secchiello magico senza sbavature!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Prendi il Secchiello",
        "textChild": "Clicca sul Secchiello Magico a sinistra: è pronto a versare una cascata di colore!",
        "screenDesc": "Dock sinistro con riquadro giallo sul pulsante in rilievo del Secchiello con cursore a barattolo inclinato.",
        "teacherNoteAdult": "Attivazione del controller floodFill operante su buffer ImageData; nella UI Adulto è esposta la tolleranza cromatica.",
        "screenshotRef": "tutorials-data/screenshots/pt003.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dock sinistro con riquadro giallo sul pulsante in rilievo del Secchiello con cursore a barattolo inclinato."
        }
      },
      {
        "stepNumber": 2,
        "title": "Scegli la Tinta",
        "textChild": "Scegli un colore brillante nella tavolozza: rosso rubino, giallo limone o verde smeraldo!",
        "screenDesc": "Evidenziazione del tassello cromatico attivo con anteprima del colore nella punta del beccuccio del secchiello.",
        "teacherNoteAdult": "Calcolo dei valori RGBA di destinazione confrontati con i pixel contigui a 4 o 8 vie.",
        "screenshotRef": "tutorials-data/screenshots/pt003.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Evidenziazione del tassello cromatico attivo con anteprima del colore nella punta del beccuccio del secchiello."
        }
      },
      {
        "stepNumber": 3,
        "title": "Tocca Dentro",
        "textChild": "Porta la punta del secchiello dentro la sagoma e fai clic: il colore riempie tutto!",
        "screenDesc": "La sagoma interna del disegno si colora istantaneamente fino ai bordi neri, lasciando trasparente l'esterno.",
        "teacherNoteAdult": "Espansione dello stack di propagazione con barriera protettiva anti-aliasing sul contorno.",
        "screenshotRef": "tutorials-data/screenshots/pt003.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "La sagoma interna del disegno si colora istantaneamente fino ai bordi neri, lasciando trasparente l'esterno."
        }
      },
      {
        "stepNumber": 4,
        "title": "Scopri il Buco",
        "textChild": "Il colore è scappato fuori? C'è un piccolo buchino nel tuo recinto nero!",
        "screenDesc": "Vista ingrandita con freccia gialla che indica una micro-fessura di 3 pixel da cui fuoriesce la tinta.",
        "teacherNoteAdult": "Diagnosi dell'errore di leaking: momento cardine di comprensione geometrica di perimetro chiuso e regione finita.",
        "screenshotRef": "tutorials-data/screenshots/pt003.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Vista ingrandita con freccia gialla che indica una micro-fessura di 3 pixel da cui fuoriesce la tinta."
        }
      },
      {
        "stepNumber": 5,
        "title": "Chiudi la Fessura",
        "textChild": "Premi Annulla, prendi la Matita Magica e chiudi il buco con un puntino nero!",
        "screenDesc": "Cursore a matita che unisce i due capi del contorno spezzato dopo aver premuto il tasto Undo.",
        "teacherNoteAdult": "La funzione Gap-Closure nell'Inspector Adulto consente di colmare automaticamente le micro-interruzioni da 2 a 4px.",
        "screenshotRef": "tutorials-data/screenshots/pt003.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a matita che unisce i due capi del contorno spezzato dopo aver premuto il tasto Undo."
        }
      },
      {
        "stepNumber": 6,
        "title": "Ricolora Sicuro",
        "textChild": "Tocca di nuovo con il secchiello: ora il colore resta docile dentro il recinto!",
        "screenDesc": "Secondo riempimento perfetto con i bordi esterni a quadretti perfettamente trasparenti e puliti.",
        "teacherNoteAdult": "Garanzia di isolamento alpha: la campitura uniforme facilita maschere e collisioni nei moduli successivi.",
        "screenshotRef": "tutorials-data/screenshots/pt003.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Secondo riempimento perfetto con i bordi esterni a quadretti perfettamente trasparenti e puliti."
        }
      }
    ],
    "beosTip": "Tieni premuto Alt mentre clicchi col secchiello: potrai colorare tutte le parti dello stesso colore con un colpo solo!",
    "flashChallenge": [
      "Disegna una grande stella a 5 punte con la matita nera, facendo toccare bene le punte.",
      "Prendi il secchiello e tingila di giallo oro con un solo clic.",
      "Traccia una linea che taglia la stella a metà e colora la seconda parte di azzurro mare!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Ciao campioni! PAUSA Oggi impariamo a colorare intere figure in un attimo PAUSA con il Secchiello Intelligente di Paint Studio! PAUSA Niente fatica, PAUSA solo grandi campiture perfette!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA cliccate sul pulsante con il Secchiello nella colonna a sinistra! PAUSA Passo due: PAUSA scegliete un bel colore acceso dalla tavolozza! PAUSA Passo tre: PAUSA portate la punta dentro il vostro disegno e fate clic: PAUSA splash! Tutto si colora in un millesimo di secondo! PAUSA Passo quattro: PAUSA se il colore scappa fuori, vuol dire che c'è un piccolo passaggio segreto nel contorno nero!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA premete Annulla, prendete la matita e chiudete subito la fessura! PAUSA Passo sei: PAUSA riprendete il secchiello e colorate senza paura: PAUSA ora il colore rimane al suo posto! PAUSA Completate la sfida della stella a due colori!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Colora le figure in un lampo con il secchiello magico senza sbavature!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt004.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Costruisci Figure Geometriche Perfette con Forme e Timbri",
    "titleTeacher": "Primitivi Geometrici Parametrici (Rettangoli, Ellissi, Triangoli, Stelle, Callout Fumetti), Gestione Bordo/Riempimento Separato, Catalogo Integrato 96 Emoticons e Timbro con Anteprima Cursore",
    "goalChild": "Costruisci castelli, robot e veicoli perfetti usando forme geometriche e timbri decorativi!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Apri le Forme",
        "textChild": "Clicca sull'icona delle Forme Geometriche a sinistra: ecco apparire quadrati, cerchi e stelle!",
        "screenDesc": "Dock sinistro degli strumenti BeOS con riquadro giallo sul pulsante in rilievo delle Forme Geometriche.",
        "teacherNoteAdult": "Attivazione del modulo primitive vettoriali con calcolo dinamico del bounding box su scratch canvas.",
        "screenshotRef": "tutorials-data/screenshots/pt004.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dock sinistro degli strumenti BeOS con riquadro giallo sul pulsante in rilievo delle Forme Geometriche."
        }
      },
      {
        "stepNumber": 2,
        "title": "Scegli la Figura",
        "textChild": "Tocca il Rettangolo per i palazzi, il Cerchio per il sole o la Stella splendente!",
        "screenDesc": "Menu flyout con icone grafiche di Rettangolo, Cerchio, Stella a 5 punte e Triangolo evidenziate.",
        "teacherNoteAdult": "Primitive parametriche modificabili prima del commit finale o della conversione in nodi Bézier.",
        "screenshotRef": "tutorials-data/screenshots/pt004.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu flyout con icone grafiche di Rettangolo, Cerchio, Stella a 5 punte e Triangolo evidenziate."
        }
      },
      {
        "stepNumber": 3,
        "title": "Trascina la Forma",
        "textChild": "Tieni premuto il mouse sul foglio e tira in diagonale: la figura cresce perfetta!",
        "screenDesc": "Cursore a croce che trascina una forma ellittica con linea guida elastica arancione in anteprima.",
        "teacherNoteAdult": "Anteprima non distruttiva che preserva i pixel sottostanti fino all'evento pointerup.",
        "screenshotRef": "tutorials-data/screenshots/pt004.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a croce che trascina una forma ellittica con linea guida elastica arancione in anteprima."
        }
      },
      {
        "stepNumber": 4,
        "title": "Tasto Proporzioni",
        "textChild": "Tieni premuto Maiusc sulla tastiera mentre tiri: l'uovo diventa una ruota perfettamente tonda!",
        "screenDesc": "Dettaglio del tasto Maiusc con icona di trasformazione immediata da ellisse schiacciata a cerchio 1:1.",
        "teacherNoteAdult": "Vincolo geometrico dei semiassi che forza il cerchio perfetto o il quadrato equilatero.",
        "screenshotRef": "tutorials-data/screenshots/pt004.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio del tasto Maiusc con icona di trasformazione immediata da ellisse schiacciata a cerchio 1:1."
        }
      },
      {
        "stepNumber": 5,
        "title": "Applica i Timbri",
        "textChild": "Apri il cassetto del Timbro e scegli una faccina o un cuore da stampare al volo!",
        "screenDesc": "Catalogo BeOS delle emoticons aperto con anteprima fluttuante del timbro sotto il cursore.",
        "teacherNoteAdult": "Render raster nitido ad alta risoluzione ancorato alla coordinata del clic sul livello attivo.",
        "screenshotRef": "tutorials-data/screenshots/pt004.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Catalogo BeOS delle emoticons aperto con anteprima fluttuante del timbro sotto il cursore."
        }
      },
      {
        "stepNumber": 6,
        "title": "Costruisci il Robot",
        "textChild": "Metti un triangolo sopra un quadrato: ecco una casetta solida senza nessuna linea storta!",
        "screenDesc": "Composizione modulare sullo Stage con corpo quadrato, tetto a triangolo e timbro a stella sul petto.",
        "teacherNoteAdult": "Attività di tangram digitale che allena alla scomposizione della realtà in forme geometriche pure.",
        "screenshotRef": "tutorials-data/screenshots/pt004.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Composizione modulare sullo Stage con corpo quadrato, tetto a triangolo e timbro a stella sul petto."
        }
      }
    ],
    "beosTip": "Tieni premuto Spazio mentre trascini una forma: potrai spostarla sul foglio prima di confermarne la grandezza!",
    "flashChallenge": [
      "Seleziona lo strumento Rettangolo pieno e disegna il corpo argentato di un robot.",
      "Prendi il Cerchio tenendo premuto Maiusc e crea una testa rotonda in cima al corpo.",
      "Apri i timbri, scegli la stella dorata e stampala sul petto come medaglia dell'avventura!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Ciao piccoli architetti! PAUSA Oggi impariamo a costruire figure perfette con le Forme Geometriche PAUSA e la scatola dei Timbri di Amico Paint Studio!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA toccate il pulsante delle Forme a sinistra! PAUSA Passo due: PAUSA scegliete il rettangolo, il cerchio o la stella splendente! PAUSA Passo tre: PAUSA trascinate il mouse sul foglio trasparente per veder crescere la figura! PAUSA Passo quattro: PAUSA tenete premuto Maiusc per fare cerchi tondi come monete e quadrati perfetti!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA aprite il cassetto dei Timbri per timbrare cuoricini, faccine e stelle decorate! PAUSA Passo sei: PAUSA unite più forme insieme per costruire robot, case e castelli senza sbavature! PAUSA Provate la sfida del robot d'argento! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Costruisci castelli, robot e veicoli perfetti usando forme geometriche e timbri decorativi!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt005.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Soffia Colori Leggeri come Nuvole con il Pennello d'Aria",
    "titleTeacher": "Strumento Aerografo (Airbrush Tool), Generazione Procedurale di Particelle/Spray Casuali, Gradiente Radiale con Dissolvenza Esponenziale dell'Alpha e Compositing Atmosferico",
    "goalChild": "Dipingi cieli, nebbie e aloni luminosi soffiando morbide nuvole di colore!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Prendi l'Aerografo",
        "textChild": "Clicca sul pulsante con l'icona del soffio d'aria: ecco la tua bomboletta magica!",
        "screenDesc": "Dock sinistro BeOS con riquadro giallo sul pulsante dell'Aerografo con cursore a cerchio spray.",
        "teacherNoteAdult": "Attivazione dell'airbrushEngine operante a campionamento ciclico tramite requestAnimationFrame.",
        "screenshotRef": "tutorials-data/screenshots/pt005.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dock sinistro BeOS con riquadro giallo sul pulsante dell'Aerografo con cursore a cerchio spray."
        }
      },
      {
        "stepNumber": 2,
        "title": "Regola il Soffio",
        "textChild": "Scegli la punta grande per fare cieli immensi o la punta piccola per soffiare stelline!",
        "screenDesc": "Pannello di selezione del raggio del getto (Stretto 15px, Ampio 60px) con densità particelle.",
        "teacherNoteAdult": "Parametri raggio spray e tasso di emissione particellare con curva di caduta gaussiana.",
        "screenshotRef": "tutorials-data/screenshots/pt005.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pannello di selezione del raggio del getto (Stretto 15px, Ampio 60px) con densità particelle."
        }
      },
      {
        "stepNumber": 3,
        "title": "Spruzza Leggero",
        "textChild": "Muovi la mano lentamente: guarda la nebbia colorata posarsi morbida sul foglio trasparente!",
        "screenDesc": "Scia morbida sfumata azzurro cielo che si adagia sul canvas a quadretti senza contorni duri.",
        "teacherNoteAdult": "Distribuzione particellare Monte Carlo casuale che crea gradienti naturali privi di scalettature di banda.",
        "screenshotRef": "tutorials-data/screenshots/pt005.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Scia morbida sfumata azzurro cielo che si adagia sul canvas a quadretti senza contorni duri."
        }
      },
      {
        "stepNumber": 4,
        "title": "Insisti sui Punti",
        "textChild": "Più rimani fermo nello stesso posto, più il colore diventa denso, vivo e brillante!",
        "screenDesc": "Zona centrale dello spruzzo che diventa progressivamente opaca e satura lasciando l'alone trasparente.",
        "teacherNoteAdult": "Sovrapposizione cumulativa del canale alpha: da trasparenza parziale a saturazione piena.",
        "screenshotRef": "tutorials-data/screenshots/pt005.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Zona centrale dello spruzzo che diventa progressivamente opaca e satura lasciando l'alone trasparente."
        }
      },
      {
        "stepNumber": 5,
        "title": "Crea Tramonti",
        "textChild": "Sovrapponi il giallo con il rosso: otterrai un cielo d'arancia caldo e vellutato!",
        "screenDesc": "Sfumatura bicolore continua che mostra la fusione graduale tra campiture spray senza linee di stacco.",
        "teacherNoteAdult": "Fusione cromatico-ottica per sintesi sottrattiva simulata su texture semi-trasparente.",
        "screenshotRef": "tutorials-data/screenshots/pt005.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Sfumatura bicolore continua che mostra la fusione graduale tra campiture spray senza linee di stacco."
        }
      },
      {
        "stepNumber": 6,
        "title": "Fai l'Aura Magica",
        "textChild": "Spruzza un alone dorato dietro alla tua figura: sembrerà avvolta da una luce magica!",
        "screenDesc": "Personaggio disegnato con linee nere circondato da un bagliore giallo luminoso diffuso attorno.",
        "teacherNoteAdult": "Composizione atmosferica propedeutica all'uso dei livelli grafici multipli nel modulo Pt006.01.",
        "screenshotRef": "tutorials-data/screenshots/pt005.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Personaggio disegnato con linee nere circondato da un bagliore giallo luminoso diffuso attorno."
        }
      }
    ],
    "beosTip": "Se spruzzi a colpi veloci senza trascinare, puoi creare facilmente una spolverata di stelle lucenti nel cielo!",
    "flashChallenge": [
      "Scegli l'Aerografo con punta Grande e seleziona il colore blu notte.",
      "Spruzza una fascia scura in cima al foglio per fare il cielo della notte.",
      "Con la punta Piccola e il giallo chiaro soffia una luna splendente con il suo alone dorato!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Ciao poeti del colore! PAUSA Oggi impariamo a usare il Pennello d'Aria di Amico Paint Studio, PAUSA lo strumento più soffice e leggero per creare cieli, nebbie e sogni colorati!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA prendete la bomboletta dell'Aerografo dalla barra a sinistra! PAUSA Passo due: PAUSA scegliete il soffio largo per i paesaggi o stretto per i dettagli! PAUSA Passo tre: PAUSA muovete la mano sul foglio: PAUSA il colore si posa come una nuvola soffice senza linee rigide! PAUSA Passo quattro: PAUSA se vi fermate nello stesso punto, il colore diventa via via più forte e profondo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA mescolate il giallo e il rosso per creare magnifici tramonti dorati! PAUSA Passo sei: PAUSA soffiate una luce magica attorno ai vostri personaggi per farli risplendere! PAUSA Mettetevi alla prova con la sfida del cielo notturno! PAUSA Buon viaggio tra le nuvole!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Dipingi cieli, nebbie e aloni luminosi soffiando morbide nuvole di colore!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt006.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Disegna sui Fogli Trasparenti Impilati (I Livelli)",
    "titleTeacher": "Architettura a Livelli Multipli (LayerStackEngine), Isolamento Trasparente Alpha, Gestione Visibilità/Blocco (eye, lock), Ordinamento Z-Stack, Fusione Offscreen (mergeDown) e Undo Isolato per Livello",
    "goalChild": "Disegna su più fogli trasparenti sovrapposti per colorare senza mai rovinare i contorni!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Apri i Livelli",
        "textChild": "Tocca la linguetta dei Fogli Impilati a destra: ecco la torre dei tuoi livelli!",
        "screenDesc": "Riquadro giallo attorno al pannello dei Livelli nel dock destro con il primo livello attivo evidenziato.",
        "teacherNoteAdult": "Apertura del controller LayerStackEngine con composizione a buffer multipli indipendenti.",
        "screenshotRef": "tutorials-data/screenshots/pt006.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Riquadro giallo attorno al pannello dei Livelli nel dock destro con il primo livello attivo evidenziato."
        }
      },
      {
        "stepNumber": 2,
        "title": "Aggiungi un Foglio",
        "textChild": "Premi il pulsante con il Più: un foglio di vetro nuovo si appoggia sopra!",
        "screenDesc": "Dettaglio del pulsante Nuovo Livello (+) con comparsa del Livello 2 sopra il Livello 1.",
        "teacherNoteAdult": "Allocazione di un nuovo canvas offscreen trasparente inserito al vertice dell'array composito.",
        "screenshotRef": "tutorials-data/screenshots/pt006.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio del pulsante Nuovo Livello (+) con comparsa del Livello 2 sopra il Livello 1."
        }
      },
      {
        "stepNumber": 3,
        "title": "Rinomina i Fogli",
        "textChild": "Fai doppio clic sul nome e scrivi Sfondo per il prato e Personaggio per il protagonista!",
        "screenDesc": "Campo di testo editabile nella card livello con etichetta rinominata in font Chicago BeOS.",
        "teacherNoteAdult": "Assegnazione di identificatori semantici per favorire ordine mentale e metacognizione organizzativa.",
        "screenshotRef": "tutorials-data/screenshots/pt006.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Campo di testo editabile nella card livello con etichetta rinominata in font Chicago BeOS."
        }
      },
      {
        "stepNumber": 4,
        "title": "Cancella Protetto",
        "textChild": "Disegna il vestito sul foglio in alto: se cancelli, il corpo sotto rimane perfetto!",
        "screenDesc": "Cursore gomma che cancella un tratto sul Livello 2 senza minimamente alterare il Livello 1 sottostante.",
        "teacherNoteAdult": "Principio di isolamento esecutivo: ogni livello riceve comandi di disegno senza toccare i pixel adiacenti.",
        "screenshotRef": "tutorials-data/screenshots/pt006.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore gomma che cancella un tratto sul Livello 2 senza minimamente alterare il Livello 1 sottostante."
        }
      },
      {
        "stepNumber": 5,
        "title": "Occhio Magico",
        "textChild": "Clicca sull'icona dell'Occhio per nascondere un livello e riaccendilo quando vuoi!",
        "screenDesc": "Icona occhietto commutata su spento con il relativo elemento grafico che scompare all'istante dalla vista.",
        "teacherNoteAdult": "Proprietà layer.visible = false con soppressione del livello nel rendering composito finale.",
        "screenshotRef": "tutorials-data/screenshots/pt006.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona occhietto commutata su spento con il relativo elemento grafico che scompare all'istante dalla vista."
        }
      },
      {
        "stepNumber": 6,
        "title": "Sposta i Livelli",
        "textChild": "Trascina un livello in cima alla pila: il cappello salterà davanti a tutta la testa!",
        "screenDesc": "Livello trascinato con il mouse sopra un altro livello con aggiornamento istantaneo dell'ordine visivo.",
        "teacherNoteAdult": "Modifica dinamica dello Z-Stack: propedeutico alla gestione gerarchica degli oggetti in Author e Motion.",
        "screenshotRef": "tutorials-data/screenshots/pt006.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Livello trascinato con il mouse sopra un altro livello con aggiornamento istantaneo dell'ordine visivo."
        }
      }
    ],
    "beosTip": "Chiudi il piccolo Lucchetto accanto al nome del livello per proteggere il disegno da cancellature accidentali!",
    "flashChallenge": [
      "Crea un primo livello chiamato «Cielo» e coloralo di azzurro con il Secchiello.",
      "Aggiungi un secondo livello chiamato «Albero» e disegna tronco e chioma verde.",
      "Crea un terzo livello «Mele», disegna i frutti e spegni l'occhio per vederli sparire e riapparire!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Ciao disegnatori provetti! PAUSA Oggi impariamo il segreto dei grandi studi d'animazione: PAUSA i Livelli! PAUSA Tanti fogli trasparenti impilati uno sopra l'altro per disegnare senza pasticci!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite il cassetto dei Livelli a destra dello schermo! PAUSA Passo due: PAUSA toccate il pulsante Più per appoggiare un nuovo foglio trasparente! PAUSA Passo tre: PAUSA scrivete il nome del foglio: Sfondo per la casa e Protagonista per l'eroe! PAUSA Passo quattro: PAUSA colorate sul livello in alto: PAUSA se usate la gomma, cancellerete solo quello strato, PAUSA lasciando protetto il disegno sotto!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA toccate l'Occhietto magico per far sparire e riapparire i dettagli! PAUSA Passo sei: PAUSA trascinate i fogli nella pila per decidere cosa sta davanti e cosa dietro! PAUSA Provate la sfida dei tre livelli con cielo, albero e mele! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Disegna su più fogli trasparenti sovrapposti per colorare senza mai rovinare i contorni!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt007.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Cattura, Ritaglia e Moltiplica le Figure con il Laccio Magico",
    "titleTeacher": "Strumenti di Selezione Rettangolare e a Mano Libera (Lasso Tool), Pillola Flottante BeOS, Marcia delle Formiche Bicolore, Copia su Clipboard di Sistema (PNG Trasparente), Duplicazione, Spostamento e Ritaglio (Crop Selection)",
    "goalChild": "Cattura porzioni di disegno, spostale ovunque e moltiplica gli oggetti all'istante!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Prendi il Laccio",
        "textChild": "Clicca sull'icona della Corda del Laccio a sinistra: ecco la corda per acchiappare i disegni!",
        "screenDesc": "Dock sinistro con riquadro giallo sul pulsante del Laccio Magico con cursore a cappio.",
        "teacherNoteAdult": "Attivazione del controller lassoSelectionTool; nella UI Adulto è selezionabile il feathering di bordo.",
        "screenshotRef": "tutorials-data/screenshots/pt007.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dock sinistro con riquadro giallo sul pulsante del Laccio Magico con cursore a cappio."
        }
      },
      {
        "stepNumber": 2,
        "title": "Circonda la Figura",
        "textChild": "Tieni premuto il mouse e disegna un cerchio morbido attorno all'oggetto che vuoi catturare!",
        "screenDesc": "Linea curva tratteggiata animata a formiche in marcia che racchiude completamente la figura.",
        "teacherNoteAdult": "Campionamento di un poligono chiuso memorizzato come maschera booleana 1-bit senza alterare i pixel.",
        "screenshotRef": "tutorials-data/screenshots/pt007.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linea curva tratteggiata animata a formiche in marcia che racchiude completamente la figura."
        }
      },
      {
        "stepNumber": 3,
        "title": "Sposta la Figura",
        "textChild": "Metti il mouse dentro la linea tratteggiata e trascina: la figura cammina da sola!",
        "screenDesc": "Cursore a quattro frecce che trascina l'oggetto selezionato, lasciando sotto la scacchiera trasparente.",
        "teacherNoteAdult": "Estrazione del buffer su canvas flottante temporaneo con preservazione dei valori RGBA originali.",
        "screenshotRef": "tutorials-data/screenshots/pt007.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a quattro frecce che trascina l'oggetto selezionato, lasciando sotto la scacchiera trasparente."
        }
      },
      {
        "stepNumber": 4,
        "title": "Tasto Moltiplica",
        "textChild": "Premi il pulsante Duplica: ecco comparire un gemello identico della tua figura!",
        "screenDesc": "Barra comandi flottante sopra la selezione con evidenziato il pulsante Duplica e comparsa della copia.",
        "teacherNoteAdult": "Esecuzione atomica di clonazione buffer senza dover ripetere la procedura di disegno manuale.",
        "screenshotRef": "tutorials-data/screenshots/pt007.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra comandi flottante sopra la selezione con evidenziato il pulsante Duplica e comparsa della copia."
        }
      },
      {
        "stepNumber": 5,
        "title": "Ritaglia Selezione",
        "textChild": "Vuoi salvare solo quel personaggio? Clicca su Ritaglia per stringere il foglio attorno a lui!",
        "screenDesc": "Il canvas globale 1920×1080 si adatta automaticamente al rettangolo della figura isolata.",
        "teacherNoteAdult": "Operazione di Crop con centraggio automatico dell'asset e azzeramento dello spazio vuoto periferico.",
        "screenshotRef": "tutorials-data/screenshots/pt007.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il canvas globale 1920×1080 si adatta automaticamente al rettangolo della figura isolata."
        }
      },
      {
        "stepNumber": 6,
        "title": "Fissa il Lavoro",
        "textChild": "Fai un clic sul foglio vuoto: la linea tratteggiata scompare e la figura si incolla per bene!",
        "screenDesc": "Clic all'esterno della selezione; le formiche spariscono e i pixel vengono consolidati sul layer.",
        "teacherNoteAdult": "Chiusura della selezione (Deselect / Ctrl+D) e fusione del floating canvas nel livello attivo.",
        "screenshotRef": "tutorials-data/screenshots/pt007.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Clic all'esterno della selezione; le formiche spariscono e i pixel vengono consolidati sul layer."
        }
      }
    ],
    "beosTip": "Se premi Ctrl e C puoi copiare la figura e incollarla direttamente dentro le pagine di Amico Author!",
    "flashChallenge": [
      "Disegna una moneta d'oro rotonda e colorala con il secchiello giallo.",
      "Prendi il Laccio Magico e fai un giro completo attorno alla moneta per catturarla.",
      "Usa il tasto Duplica per creare 5 monete identiche e costruire un piccolo tesoro!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Ciao maghi del computer! PAUSA Oggi scopriamo uno strumento prodigioso: PAUSA il Laccio Magico di Amico Paint Studio, PAUSA capace di catturare qualsiasi disegno, spostarlo e moltiplicarlo al volo!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA selezionate la corda del Laccio nella colonna degli strumenti! PAUSA Passo due: PAUSA fate un giro morbido attorno alla figura da catturare: PAUSA vedrete comparire una fila di formichine tratteggiate! PAUSA Passo tre: PAUSA afferrate la figura al centro e spostatela dove volete! PAUSA Passo quattro: PAUSA schiacciate il pulsante Duplica per far nascere un gemello identico in un secondo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA se volete tenere solo quel personaggio, premete il tasto Ritaglia! PAUSA Passo sei: PAUSA fate un clic sul foglio vuoto per incollare la figura al suo posto! PAUSA Raccogliete la sfida delle monete d'oro duplicate! PAUSA Buona magia a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Cattura porzioni di disegno, spostale ovunque e moltiplica gli oggetti all'istante!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt008.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Disegna con i Punti Magnetici (Grafica Vettoriale)",
    "titleTeacher": "Architettura del Motore Vettoriale (VectorEngine.js), Nodi e Punti di Controllo Bézier (Algoritmo De Casteljau), Manipolazione Tangenti, Barra Flottante Vettoriale BeOS, Rotazione Libera/Scatti e Modalità Ricalco (Foglio da Lucido al 35%)",
    "goalChild": "Disegna con linee matematiche perfette che puoi curvare, spostare e allargare senza sgranare mai!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Passa a Vettoriale",
        "textChild": "Clicca sulla Penna dei Punti a sinistra: ecco la penna per unire i puntini magici!",
        "screenDesc": "Linguetta arancione VETTORIALE selezionata con cursore a pennino di precisione e mirino guida.",
        "teacherNoteAdult": "Attivazione del motore vectorPathTool operante a coordinate analitiche float su layer SVG dedicato.",
        "screenshotRef": "tutorials-data/screenshots/pt008.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta arancione VETTORIALE selezionata con cursore a pennino di precisione e mirino guida."
        }
      },
      {
        "stepNumber": 2,
        "title": "Pianta i Paletti",
        "textChild": "Fai clic sul foglio per piantare il primo puntino, poi clicca più in là per tirare una corda tesa!",
        "screenDesc": "Tre piccoli nodi quadrati blu visualizzati sulla tela collegati da un segmento arancione teso.",
        "teacherNoteAdult": "Registrazione di vertici analitici P(x, y) serializzati in formato vettoriale conforme allo schema di progetto.",
        "screenshotRef": "tutorials-data/screenshots/pt008.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tre piccoli nodi quadrati blu visualizzati sulla tela collegati da un segmento arancione teso."
        }
      },
      {
        "stepNumber": 3,
        "title": "Curva la Corda",
        "textChild": "Trascina un pallino rotondo che spunta dal punto: la corda si piega morbida come un arco!",
        "screenDesc": "Nodo selezionato con maniglie tangenti azzurre che vengono inclinate per formare una collina curva.",
        "teacherNoteAdult": "Manipolazione visuale dei punti di controllo Bézier C1 e C2 determinanti direzione e raggio di curvatura.",
        "screenshotRef": "tutorials-data/screenshots/pt008.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Nodo selezionato con maniglie tangenti azzurre che vengono inclinate per formare una collina curva."
        }
      },
      {
        "stepNumber": 4,
        "title": "Chiudi la Forma",
        "textChild": "Torna sul primissimo punto e fai clic: la forma si chiude e si riempie di colore!",
        "screenDesc": "Cursore che tocca il punto di inizio; comparsa del cerchietto di chiusura e riempimento vettoriale pieno.",
        "teacherNoteAdult": "Invocazione di path.closePath() con generazione di tracciato poligonale chiuso privo di leaking.",
        "screenshotRef": "tutorials-data/screenshots/pt008.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore che tocca il punto di inizio; comparsa del cerchietto di chiusura e riempimento vettoriale pieno."
        }
      },
      {
        "stepNumber": 5,
        "title": "Sposta i Punti",
        "textChild": "Prendi la Freccia Bianca: tocca un punto e spostalo per cambiare la forma in ogni momento!",
        "screenDesc": "Cursore con la freccia di modifica nodi che deforma la sagoma in modo elastico trascinando un vertice.",
        "teacherNoteAdult": "Principio cardine del disegno parametrico: geometria continuamente editabile modificando la tabella nodi.",
        "screenshotRef": "tutorials-data/screenshots/pt008.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore con la freccia di modifica nodi che deforma la sagoma in modo elastico trascinando un vertice."
        }
      },
      {
        "stepNumber": 6,
        "title": "Ruota e Ricalca",
        "textChild": "Falla gigante quanto tutto lo schermo: le linee resteranno sempre lisce e nitide come il vetro!",
        "screenDesc": "Confronto visivo ingrandito al 400% tra bordo sgranato raster e linea vettoriale affilata e perfetta.",
        "teacherNoteAdult": "Indipendenza assoluta dalla risoluzione dello schermo: ideale per proiezioni ad altissima definizione.",
        "screenshotRef": "tutorials-data/screenshots/pt008.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Confronto visivo ingrandito al 400% tra bordo sgranato raster e linea vettoriale affilata e perfetta."
        }
      }
    ],
    "beosTip": "Se fai doppio clic lungo un tratto puoi aggiungere un nuovo punto per piegare la linea ancora meglio!",
    "flashChallenge": [
      "Prendi la Penna dei Punti e piazza 3 punti per formare un triangolo chiuso.",
      "Prendi la Freccia Bianca, tocca il punto in alto e tira la maniglia per fare una collina morbida.",
      "Riempi la forma di verde e ingrandiscila a tutto schermo: guarda come resta nitida senza sgranare!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti artisti digitali! PAUSA Oggi impariamo a disegnare con i Punti Magnetici e le curve vettoriali, PAUSA figure speciali che non diventano mai sgranate!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA cliccate sulla Penna dei Punti nella barra a sinistra! PAUSA Passo due: PAUSA fate clic sul foglio per piantare il primo paletto, poi un altro clic: PAUSA ecco una corda tesa e perfetta! PAUSA Passo tre: PAUSA tirate la maniglia azzurra per incurvare la linea come una collina d'erba! PAUSA Passo quattro: PAUSA tornate sul puntino iniziale: la forma si chiude e si colora all'istante!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA con la Freccia Bianca potete toccare qualsiasi punto e spostarlo quando volete! PAUSA Passo sei: PAUSA potete allargare il disegno fino al soffitto: PAUSA resterà sempre liscio e perfetto come uno specchio! PAUSA Provate la sfida del triangolo magico!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Disegna con linee matematiche perfette che puoi curvare, spostare e allargare senza sgranare mai!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt009.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Sbagliare non fa paura! Cancella con la Gomma e Viaggia nel Tempo con la Freccia Indietro",
    "titleTeacher": "Pipeline di Preparazione Asset Dinamici (Paint ➔ Motion), Isolamento Sfondo Alpha, Calcolo Baricentro/Centroide (pivotPoint), Salvataggio Dual-Layer PNG-32 + Descrittore JSON e Routing a Satellite",
    "goalChild": "Cancella con precisione gli errori e viaggia indietro nel tempo senza paura di sbagliare!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Scegli la Gomma",
        "textChild": "Clicca sull'icona della gomma nella barra degli strumenti a sinistra del tuo foglio.",
        "screenDesc": "Icona della Gomma BeOS evidenziata in giallo nella barra laterale sinistra degli strumenti.",
        "teacherNoteAdult": "Nella UI Adulto l'Inspector permette di regolare raggio e durezza della punta di cancellazione.",
        "screenshotRef": "tutorials-data/screenshots/pt009.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona della Gomma BeOS evidenziata in giallo nella barra laterale sinistra degli strumenti."
        }
      },
      {
        "stepNumber": 2,
        "title": "Cancella il Tratto",
        "textChild": "Tieni premuto il mouse e passa il cerchietto sopra il segno da togliere.",
        "screenDesc": "Cursore circolare della gomma mentre cancella una linea sul disegno lasciando la scacchiera trasparente.",
        "teacherNoteAdult": "Operazione con destination-out che ripristina la trasparenza del canale alpha del livello.",
        "screenshotRef": "tutorials-data/screenshots/pt009.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore circolare della gomma mentre cancella una linea sul disegno lasciando la scacchiera trasparente."
        }
      },
      {
        "stepNumber": 3,
        "title": "Premi Annulla",
        "textChild": "Hai cancellato troppo? Tocca la freccia curva Indietro in fondo alla barra sinistra!",
        "screenDesc": "Pulsante BeOS 3D Annulla (freccia curva ↶) evidenziato in giallo in fondo alla barra degli strumenti.",
        "teacherNoteAdult": "Lo stack cronologico memorizza fino a 20 snapshot; introduzione alla scorciatoia Ctrl+Z.",
        "screenshotRef": "tutorials-data/screenshots/pt009.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante BeOS 3D Annulla (freccia curva ↶) evidenziato in giallo in fondo alla barra degli strumenti."
        }
      },
      {
        "stepNumber": 4,
        "title": "Guarda il Recupero",
        "textChild": "Magia! Il disegno torna subito identico a prima, come con una macchina del tempo.",
        "screenDesc": "Il tratto cancellato che ricompare istantaneamente sulla tela nella sua esatta posizione.",
        "teacherNoteAdult": "L'annullamento agisce esclusivamente sul livello attivo senza toccare gli altri strati grafici.",
        "screenshotRef": "tutorials-data/screenshots/pt009.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il tratto cancellato che ricompare istantaneamente sulla tela nella sua esatta posizione."
        }
      },
      {
        "stepNumber": 5,
        "title": "Freccia Ripeti",
        "textChild": "Hai cambiato idea? Clicca sulla freccia Avanti per rimettere subito il tuo disegno.",
        "screenDesc": "Pulsante BeOS 3D Ripristina (freccia curva ↷) accanto al comando Annulla.",
        "teacherNoteAdult": "Il comando Redo (Ctrl+Y) ripristina lo stato successivo fino a nuovo input grafico.",
        "screenshotRef": "tutorials-data/screenshots/pt009.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante BeOS 3D Ripristina (freccia curva ↷) accanto al comando Annulla."
        }
      },
      {
        "stepNumber": 6,
        "title": "Invia a Motion",
        "textChild": "Posiziona lo Spillo al centro e premi Invia a Motion per far muovere il burattino!",
        "screenDesc": "Comparsa dello spillo rosso di centroide e passaggio fluido alla schermata di Motion Studio.",
        "teacherNoteAdult": "Calcolo automatico del pivot point per le rotazioni fisiche e cinematica nel modulo satellite.",
        "screenshotRef": "tutorials-data/screenshots/pt009.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Comparsa dello spillo rosso di centroide e passaggio fluido alla schermata di Motion Studio."
        }
      }
    ],
    "beosTip": "Premi insieme i tasti Ctrl e Z sulla tastiera: farai tornare il disegno senza toccare i bottoni col mouse!",
    "flashChallenge": [
      "Disegna una grande stella gialla con la matita al centro del foglio trasparente.",
      "Prendi la gomma e cancella una delle cinque punte della stella.",
      "Premi la freccia Indietro per far riapparire la punta all'istante come nuova!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Ciao a tutti! PAUSA Quante volte capita di fare un segno fuori posto PAUSA e avere paura di aver rovinato tutto? PAUSA In Paint Studio sbagliare non fa paura: PAUSA oggi impariamo a cancellare e a viaggiare indietro nel tempo!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA cliccate sull'icona della gomma nella colonna degli strumenti! PAUSA Passo due: PAUSA tenete premuto il mouse e passate il cerchietto sul segno da togliere! PAUSA La gomma pulisce solo il tratto senza sporcare lo sfondo trasparente! PAUSA Passo tre: PAUSA avete cancellato troppo? PAUSA Premete subito la freccia Indietro oppure i tasti Control e Z! PAUSA Passo quattro: PAUSA magia! Il disegno torna indietro di un passo, bello come prima!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA se cambiate idea, cliccate sulla freccia Avanti per rimettere quello che avevate tolto! PAUSA Passo sei: PAUSA posizionate lo spillo al centro e spedite il personaggio a Motion Studio! PAUSA Ora tocca a voi con la sfida della stella riparata! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Cancella con precisione gli errori e viaggia indietro nel tempo senza paura di sbagliare!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Pt010.01",
    "module": "amico5-paint",
    "status": "ready",
    "titleChild": "Il Tasto Azzurro Magico: Fai Volare il Disegno nel Libro Senza Perdere i Pezzi",
    "titleTeacher": "Commit Bidirezionale Dynamic Link (AMICO_ASSET_UPDATED), Serializzazione Dual-Layer Non Distruttiva (PNG-32 rasterizzato + assets/sources/.paint.json), Rientro Context-Aware e Riapertura Ciclica Senza Perdita di Livelli",
    "goalChild": "Invia il disegno terminato dentro il libro e riaprilo quando vuoi senza perdere i livelli!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Guarda in Alto",
        "textChild": "Il tuo disegno è pronto e colorato? Guarda in alto a destra: c'è un grande pulsante azzurro!",
        "screenDesc": "Barra superiore BeOS con riquadro giallo evidenziatore sul tasto azzurro 🔷 INVIA AD AMICO.",
        "teacherNoteAdult": "Chiara distinzione tra export locale su disco e commit interattivo della Suite verso lo store di progetto.",
        "screenshotRef": "tutorials-data/screenshots/pt010.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore BeOS con riquadro giallo evidenziatore sul tasto azzurro 🔷 INVIA AD AMICO."
        }
      },
      {
        "stepNumber": 2,
        "title": "Clicca e Spedisci",
        "textChild": "Fai clic su INVIA AD AMICO: vedrai una scia di stelline e il disegno entrerà nella tua pagina!",
        "screenDesc": "Cursore che preme il tasto azzurro con comparsa della notifica verde BeOS di invio riuscito.",
        "teacherNoteAdult": "Invio postMessage con render composito PNG-32 trasparente e metadati sorgente.paint.json.",
        "screenshotRef": "tutorials-data/screenshots/pt010.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore che preme il tasto azzurro con comparsa della notifica verde BeOS di invio riuscito."
        }
      },
      {
        "stepNumber": 3,
        "title": "Torna ad Author",
        "textChild": "La finestra di Author torna subito davanti: il tuo personaggio è lì sulla pagina, trasparente e perfetto!",
        "screenDesc": "Schermata di Amico Author in primo piano con il disegno appena inserito perfettamente integrato.",
        "teacherNoteAdult": "Meccanismo Bring-to-Front della Suite: Author riprende il focus senza ricaricare l'iframe.",
        "screenshotRef": "tutorials-data/screenshots/pt010.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Amico Author in primo piano con il disegno appena inserito perfettamente integrato."
        }
      },
      {
        "stepNumber": 4,
        "title": "Nessun Rettangolo",
        "textChild": "Guarda attorno alla figura: non c'è nessun rettangolo bianco brutto, solo il tuo disegno vivo!",
        "screenDesc": "Confronto sullo Stage del libro: la sagoma dipinta si appoggia allo sfondo senza alcun bordo coprente.",
        "teacherNoteAdult": "Conferma visiva del canale alpha preservato attraverso il container ZIP del Libro Vivo (.amico).",
        "screenshotRef": "tutorials-data/screenshots/pt010.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Confronto sullo Stage del libro: la sagoma dipinta si appoggia allo sfondo senza alcun bordo coprente."
        }
      },
      {
        "stepNumber": 5,
        "title": "Modifica con Paint",
        "textChild": "Vuoi cambiare un colore? Fai clic destro sul disegno nel libro e scegli Modifica con Paint!",
        "screenDesc": "Menu contestuale di Author aperto sopra l'immagine con evidenziata la voce «Modifica con Paint Studio».",
        "teacherNoteAdult": "Chiamata retroattiva bidirezionale che carica lo snapshot sorgente originale senza perdita di dati.",
        "screenshotRef": "tutorials-data/screenshots/pt010.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu contestuale di Author aperto sopra l'immagine con evidenziata la voce «Modifica con Paint Studio»."
        }
      },
      {
        "stepNumber": 6,
        "title": "Ritrova i Livelli",
        "textChild": "Apri la torre dei livelli: il cielo, il corpo e gli occhi sono ancora separati, pronti per essere ritoccati!",
        "screenDesc": "Finestra di Paint riaperta con tutti i livelli e i tracciati vettoriali ancora editabili al 100%.",
        "teacherNoteAdult": "Reidratazione completa di LayerStackEngine e VectorEngine da assets/sources/.paint.json.",
        "screenshotRef": "tutorials-data/screenshots/pt010.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di Paint riaperta con tutti i livelli e i tracciati vettoriali ancora editabili al 100%."
        }
      }
    ],
    "beosTip": "Se disegni una figura troppo grande, non preoccuparti: in Author basterà tirare le maniglie per rimpicciolirla!",
    "flashChallenge": [
      "Disegna un mostriciattolo su due livelli (corpo sul Livello 1, cappello sul Livello 2).",
      "Premi il pulsante azzurro INVIA AD AMICO e ammiralo comparire nella pagina del libro.",
      "Fai clic destro in Author, scegli Modifica con Paint, cambia il colore del cappello e rispediscilo aggiornato!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti al gran finale di Paint Studio! PAUSA Oggi scopriamo il ponte magico più potente di tutta la Suite: PAUSA come spedire i nostri disegni direttamente dentro le pagine del libro!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA quando il vostro disegno è finito, guardate la barra in alto a destra! PAUSA Passo due: PAUSA fate un bel clic sul grande pulsante azzurro: Invia ad Amico! PAUSA Passo tre: PAUSA zac! Lo scrittoio di Author torna in primo piano e il vostro disegno è già lì pronto sul foglio! PAUSA Passo quattro: PAUSA notate come non c'è nessun riquadro bianco attorno: la figura si fonde perfetta con la storia!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA e se domani volete cambiare un colore? Clic destro sul disegno e scegliete Modifica con Paint! PAUSA Passo sei: PAUSA il tavolo da disegno si riapre PAUSA con tutti i vostri livelli e le vostre linee intatte come le avevate lasciate! PAUSA Completate la sfida del mostriciattolo e festeggiate il diploma di artisti di Amico Cinque!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Invia il disegno terminato dentro il libro e riaprilo quando vuoi senza perdere i livelli!",
      "prerequisites": [
        "Aver aperto Amico Paint Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd001.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "La Cabina del Silenzio e la Luce Verde del Microfono!",
    "titleTeacher": "Inizializzazione AudioContext (Sblocco Autoplay Browser), Taratura del Guadagno Microfonico (Gain Node), Analizzatore Spettrale FFT e Taratura del VU-Meter Dinamico a 60 fps (Prevenzione del Clipping)",
    "goalChild": "Impara a controllare la tua voce al microfono con le luci del VU-Meter senza mai far gracchiare il suono!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Entra nella Cabina",
        "textChild": "Apri Sound Studio: ti trovi in una cabina radiofonica blu cobalto con un grande microfono argentato al centro.",
        "screenDesc": "Workspace centrale di Sound Studio con interfaccia BeOS blu cobalto (#2B4C7E), icona microfono 3D e barre di livello a riposo.",
        "teacherNoteAdult": "Inizializzazione dell'interfaccia audio; il primo tocco dell'alunno sblocca programmaticamente l'AudioContext del browser (politiche Autoplay).",
        "screenshotRef": "tutorials-data/screenshots/sd001.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Workspace centrale di Sound Studio con interfaccia BeOS blu cobalto (#2B4C7E), icona microfono 3D e barre di livello a riposo."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Barra dei Livelli (VU-Meter)",
        "textChild": "Guarda la barra con le lucine verdi, gialle e rosse: misura la forza e il calore della tua voce nell'aria!",
        "screenDesc": "Indicatore stereo a segmenti LED orizzontali graduati da -48dB a 0dB (verde fino a -12dB, giallo fino a -3dB, rosso a 0dB).",
        "teacherNoteAdult": "Visualizzatore RMS/Peak reattivo renderizzato su canvas a 60 fps; traduce visivamente l'ampiezza dell'onda acustica.",
        "screenshotRef": "tutorials-data/screenshots/sd001.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Indicatore stereo a segmenti LED orizzontali graduati da -48dB a 0dB (verde fino a -12dB, giallo fino a -3dB, rosso a 0dB)."
        }
      },
      {
        "stepNumber": 3,
        "title": "Prova della Voce",
        "textChild": "Parla normalmente al microfono: le lucine verdi salgono allegre e danzano a tempo con le tue parole!",
        "screenDesc": "Segmenti verdi che pulsano dinamicamente seguendo le inflessioni sillabiche della voce dell'allievo.",
        "teacherNoteAdult": "Rilevamento in tempo reale tramite AnalyserNode (FFT size 2048); verifica del corretto accoppiamento del microfono di sistema.",
        "screenshotRef": "tutorials-data/screenshots/sd001.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Segmenti verdi che pulsano dinamicamente seguendo le inflessioni sillabiche della voce dell'allievo."
        }
      },
      {
        "stepNumber": 4,
        "title": "La Regola d'Oro del Verde",
        "textChild": "Le luci devono restare nel verde e nel giallo: se si accende il rosso stai urlando troppo vicino e il suono gracchia!",
        "screenDesc": "Spia rossa di picco CLIP evidenziata con fumetto di avviso BeOS: «Attenzione, voce troppo forte!».",
        "teacherNoteAdult": "Prevenzione della distorsione non lineare da clipping digitale (superamento di 0 dBFS); educazione all'igiene vocale.",
        "screenshotRef": "tutorials-data/screenshots/sd001.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Spia rossa di picco CLIP evidenziata con fumetto di avviso BeOS: «Attenzione, voce troppo forte!»."
        }
      },
      {
        "stepNumber": 5,
        "title": "Allontana il Microfono",
        "textChild": "Se vedi la luce rossa, fai due passi indietro o abbassa un pochino la manopola del volume a sinistra.",
        "screenDesc": "Manopola rotativa Guadagno / Gain regolata dolcemente verso sinistra con riduzione del livello di ingresso.",
        "teacherNoteAdult": "Taratura del GainNode di pre-amplificazione; allena alla calibrazione strumentale prima della fase di registrazione attiva.",
        "screenshotRef": "tutorials-data/screenshots/sd001.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Manopola rotativa Guadagno / Gain regolata dolcemente verso sinistra con riduzione del livello di ingresso."
        }
      },
      {
        "stepNumber": 6,
        "title": "Il Silenzio Perfetto",
        "textChild": "Fai un bel respiro profondo: quando la classe fa silenzio, le luci scendono a zero. Siamo pronti per registrare!",
        "screenDesc": "VU-Meter completamente a riposo sui toni scuri con dicitura verde brillante Studio Silenzioso: Pronto!.",
        "teacherNoteAdult": "Verifica del rumore di fondo ambientale (noise floor < -45dB); abilita la concentrazione e l'ascolto consapevole dell'aula.",
        "screenshotRef": "tutorials-data/screenshots/sd001.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "VU-Meter completamente a riposo sui toni scuri con dicitura verde brillante Studio Silenzioso: Pronto!."
        }
      }
    ],
    "beosTip": "Indossa le cuffie prima di parlare: sentirai la tua voce limpida e calda come i veri conduttori radiofonici, senza fischi o echi nella stanza!",
    "flashChallenge": [
      "Dì una frase sottovoce come un segreto e controlla che si accendano esattamente tre lucine verdi.",
      "Parla a voce normale e mantieni le lucine stabili nell'area gialla senza mai toccare il rosso.",
      "Fai fare un secondo di silenzio assoluto a tutto il banco e verifica che le lucine tornino completamente a zero!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla prima missione di Amico Sound Studio! PAUSA Oggi entriamo nella cabina del silenzio, PAUSA dove nascono le voci e le colonne sonore più belle! PAUSA Pronti a scoprire i segreti dei grandi registi del suono?"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite Sound Studio: ecco la nostra cabina radiofonica blu! PAUSA Passo due: PAUSA guardate il nostro misuratore di luce: si chiama VU-Meter! PAUSA Passo tre: PAUSA dite «Uno, due, tre... prova!»: le lucine verdi danzano a tempo con voi! PAUSA Passo quattro: PAUSA ricordate la regola d'oro: verdi e gialle vanno benissimo, ma attenti alla luce rossa!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA se vedete il rosso, allontanatevi di due dita per non far gracchiare la registrazione! PAUSA Passo sei: PAUSA un bel respiro, silenzio in studio... PAUSA si va in onda! PAUSA Buona registrazione a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Impara a controllare la tua voce al microfono con le luci del VU-Meter senza mai far gracchiare il suono!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd002.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "Leggi Come al Telegiornale con il Gobbo Elettronico che Ti Aspetta!",
    "titleTeacher": "Componente TeleprompterOverlay.vue ed Engine teleprompterEngine.js, Algoritmo Euristico di Riconoscimento Sillabico e Tracciamento Adattivo VoiceTrack, Sincronizzazione \"Avvia con REC\"",
    "goalChild": "Leggi la tua storia al microfono guardando lo schermo con il Teleprompter che scorre al tuo ritmo!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Come in Televisione",
        "textChild": "Come fanno i giornalisti a parlare guardando la telecamera senza sbagliare mai? Usano il Teleprompter!",
        "screenDesc": "Schermata introduttiva con icona di una telecamera e il gobbo elettronico pronto all'uso.",
        "teacherNoteAdult": "Introduzione all'ausilio compensativo di lettura; riduce il carico cognitivo integrando testo e registrazione vocale.",
        "screenshotRef": "tutorials-data/screenshots/sd002.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata introduttiva con icona di una telecamera e il gobbo elettronico pronto all'uso."
        }
      },
      {
        "stepNumber": 2,
        "title": "Apri il Gobbo",
        "textChild": "Clicca sul pulsante con il rotolo di pergamena: sullo schermo compaiono le parole scritte giganti!",
        "screenDesc": "Finestra di dialogo in overlay scuro ad alto contrasto BeOS con testo a corpo 36pt font sans-serif leggibile.",
        "teacherNoteAdult": "Attivazione di TeleprompterOverlay.vue; imposta layout ottimizzato per alunni con DSA o difficoltà visuospaziali.",
        "screenshotRef": "tutorials-data/screenshots/sd002.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di dialogo in overlay scuro ad alto contrasto BeOS con testo a corpo 36pt font sans-serif leggibile."
        }
      },
      {
        "stepNumber": 3,
        "title": "Incolla la Tua Storia",
        "textChild": "Premi Incolla da Author: il racconto scritto nella tua pagina si posiziona al centro dello schermo.",
        "screenDesc": "Il testo della pagina attiva di Author caricato automaticamente al centro del campo di lettura.",
        "teacherNoteAdult": "Recupero del blocco testuale tramite suiteBridgeService; elimina il copia-incolla manuale tra i banchi di lavoro.",
        "screenshotRef": "tutorials-data/screenshots/sd002.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il testo della pagina attiva di Author caricato automaticamente al centro del campo di lettura."
        }
      },
      {
        "stepNumber": 4,
        "title": "Avvia con REC (3.. 2.. 1..)",
        "textChild": "Clicca sul tasto rosso: un conto alla rovescia (3... 2... 1...) ti dà il tempo di respirare, e la registrazione parte!",
        "screenDesc": "Animazione circolare del countdown a centro schermo 3 ➔ 2 ➔ 1 seguita dall'accensione della spia rossa REC.",
        "teacherNoteAdult": "Trigger combinato teleprompter-registratore; sincronizza l'avvio della cattura audio con l'animazione di scorrimento.",
        "screenshotRef": "tutorials-data/screenshots/sd002.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Animazione circolare del countdown a centro schermo 3 ➔ 2 ➔ 1 seguita dall'accensione della spia rossa REC."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Testo Ti Aspetta (VoiceTrack)",
        "textChild": "Se ti fermi a bere un goccio o a prendere fiato, il testo si ferma; appena riparti, ricomincia a scorrere con te!",
        "screenDesc": "Riga gialla centrale di traguardo con la parola corrente evidenziata che attende l'emissione vocale dell'alunno.",
        "teacherNoteAdult": "Algoritmo euristico VoiceTrack: correla l'energia dei picchi vocali con il flusso sillabico stimato, pausando il moto in caso di silenzio prolungato.",
        "screenshotRef": "tutorials-data/screenshots/sd002.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Riga gialla centrale di traguardo con la parola corrente evidenziata che attende l'emissione vocale dell'alunno."
        }
      },
      {
        "stepNumber": 6,
        "title": "Stop: Lettura Perfetta!",
        "textChild": "Quando leggi l'ultima parola, premi il quadratino Stop: la voce è registrata senza intoppi o pause noiose!",
        "screenDesc": "Finestra di conferma con la forma d'onda catturata e il pulsante verde di ascolto immediato ▶️ Ascolta la Prova.",
        "teacherNoteAdult": "Chiusura del buffer PCM WAV; consolidamento della prima traccia recitata con verifica di leggibilità.",
        "screenshotRef": "tutorials-data/screenshots/sd002.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di conferma con la forma d'onda catturata e il pulsante verde di ascolto immediato ▶️ Ascolta la Prova."
        }
      }
    ],
    "beosTip": "Premi i tasti + e - accanto alla lepre e alla tartaruga per regolare la velocità dello scorrimento del testo a misura dei tuoi occhi!",
    "flashChallenge": [
      "Carica una breve filastrocca di quattro righe nel Teleprompter.",
      "Premi Avvia con REC e leggi al microfono tenendo gli occhi sulla riga gialla centrale.",
      "Fai una pausa apposta di due secondi nel mezzo per verificare che il testo si fermi ad aspettarti con pazienza!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla seconda missione di Amico Sound Studio! PAUSA Oggi diventiamo veri conduttori del telegiornale! PAUSA Niente fogli di carta che frusciano sotto le dita, PAUSA niente parole dimenticate a metà frase!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA scopriamo il trucco dei presentatori televisivi! PAUSA Passo due: PAUSA aprite il Teleprompter col pulsante della pergamena! PAUSA Passo tre: PAUSA toccate Incolla da Author per veder apparire il vostro racconto a caratteri grandi e luminosi! PAUSA Passo quattro: PAUSA premete il tasto rosso: tre, due, uno... si parte!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA leggete con calma: se vi fermate a prendere fiato, il testo vi aspetta con pazienza! PAUSA Passo sei: PAUSA premete Stop sull'ultima parola: PAUSA ecco una lettura limpida e perfetta da veri attori! PAUSA Provate la sfida del telegiornale! PAUSA Buona lettura a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Leggi la tua storia al microfono guardando lo schermo con il Teleprompter che scorre al tuo ritmo!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd003.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "Inventa Rumori Buffi e Spaziali sul Quadrato Magico (Pad XY)!",
    "titleTeacher": "Sintesi Sonora Procedurale Vettoriale (Performance Pad XY a 4 Vertici), Interpolazione Bilineare di Parametri Web Audio (Oscillatori FM, Filtri Biquad, Inviluppi ADSR) e \"Cattura Automatica al Tocco\"",
    "goalChild": "Crea effetti sonori inediti e buffi muovendo il dito tra i 4 angoli magici del Pad XY!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Quadrato Magico",
        "textChild": "Clicca sulla prima linguetta Il Quadrato Magico: compare un grande pannello blu con 4 disegni agli angoli!",
        "screenDesc": "Linguetta attiva 🎛️ Il Quadrato Magico con grande piano cartesiano 2D BeOS e quattro icone illustrative sui vertici.",
        "teacherNoteAdult": "Inizializzazione del performance pad 2D; consente l'esplorazione parametrica multidimensionale tramite coordinata vettoriale (X, Y).",
        "screenshotRef": "tutorials-data/screenshots/sd003.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🎛️ Il Quadrato Magico con grande piano cartesiano 2D BeOS e quattro icone illustrative sui vertici."
        }
      },
      {
        "stepNumber": 2,
        "title": "I 4 Angoli dei Suoni",
        "textChild": "In alto a sinistra Chiptune videogioco, in alto a destra Boing rimbalzo, in basso a sinistra Toc legno, in basso a destra Whoosh vento!",
        "screenDesc": "I 4 vertici contrassegnati: 🎮 Chiptune (0,0), 🌀 Boing (1,0), 🪵 Toc (0,1), 💨 Whoosh (1,1).",
        "teacherNoteAdult": "Mappatura ai quattro poli acustici: modulazione a onda quadra retro, modulazione di frequenza esponenziale, percussione acustica filtrata e generatore di rumore con passa-banda.",
        "screenshotRef": "tutorials-data/screenshots/sd003.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "I 4 vertici contrassegnati: 🎮 Chiptune (0,0), 🌀 Boing (1,0), 🪵 Toc (0,1), 💨 Whoosh (1,1)."
        }
      },
      {
        "stepNumber": 3,
        "title": "Viaggia col Dito",
        "textChild": "Muovi il mouse o il dito sul quadrato: più ti avvicini a un angolo, più il suono assume quel timbro speciale!",
        "screenDesc": "Puntatore a mirino luminoso con scia dorata che si sposta sulla griglia variando la frequenza e la risonanza del timbro.",
        "teacherNoteAdult": "Interpolazione bilineare continua dei coefficienti audio a 60 fps; trasforma il gesto motorio in modulazione spettrale.",
        "screenshotRef": "tutorials-data/screenshots/sd003.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Puntatore a mirino luminoso con scia dorata che si sposta sulla griglia variando la frequenza e la risonanza del timbro."
        }
      },
      {
        "stepNumber": 4,
        "title": "Suoni Ibridi Impossibili",
        "textChild": "Mettiti a metà strada tra videogioco e salto: ecco nascere un Boing Spaziale che non esiste in nessun archivio del mondo!",
        "screenDesc": "Punto centrale del pad illuminato con miscela sonora ibrida sintetizzata in tempo reale.",
        "teacherNoteAdult": "Stimolazione della curiosità timbrica; dimostra che la sintesi procedurale supera i limiti rigidi delle librerie precampionate.",
        "screenshotRef": "tutorials-data/screenshots/sd003.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Punto centrale del pad illuminato con miscela sonora ibrida sintetizzata in tempo reale."
        }
      },
      {
        "stepNumber": 5,
        "title": "Registra al Tocco",
        "textChild": "Accendi il pulsante rosso Registra al Tocco: ogni gesto che compi sul quadrato viene salvato subito come suono!",
        "screenDesc": "Pulsante 🔴 Registra al Tocco acceso con cattura automatica del gesto gestita da puntatore down/up.",
        "teacherNoteAdult": "Funzione \"Auto-Capture on Touch\": registra direttamente l'output del synthesis node su un buffer audio temporaneo.",
        "screenshotRef": "tutorials-data/screenshots/sd003.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante 🔴 Registra al Tocco acceso con cattura automatica del gesto gestita da puntatore down/up."
        }
      },
      {
        "stepNumber": 6,
        "title": "Ascolta la Tua Opera",
        "textChild": "Rilascia il dito: la forma d'onda del tuo effetto sonoro compare in basso, pronta per saltare nella storia!",
        "screenDesc": "Forma d'onda ciano generata nella timeline di anteprima con pulsante di ascolto immediato ▶️ Riascolta.",
        "teacherNoteAdult": "Convalida dell'artefatto sonoro generato; il file viene archiviato nello stack degli asset provvisori del progetto.",
        "screenshotRef": "tutorials-data/screenshots/sd003.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Forma d'onda ciano generata nella timeline di anteprima con pulsante di ascolto immediato ▶️ Riascolta."
        }
      }
    ],
    "beosTip": "Muovi il dito velocissimo dal centro verso l'angolo del Whoosh e rilascia di scatto: otterrai il sibilo di una cometa che fende il cielo!",
    "flashChallenge": [
      "Crea un suono comico muovendo il cursore nell'angolo del Boing.",
      "Posizionati a metà strada tra Chiptune e Toc per inventare il passo di un robottino meccanico.",
      "Attiva Registra al Tocco, disegna un cerchio veloce sul quadrato e ascolta il suono rotante che hai appena inventato!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla terza missione di Amico Sound Studio! PAUSA Oggi non usiamo microfoni e non cerchiamo suoni già fatti: PAUSA oggi i rumori li inventiamo da zero PAUSA con la magia del Quadrato Magico!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite il Quadrato Magico nella prima linguetta in alto! PAUSA Passo due: PAUSA guardate i quattro angoli: videogiochi vintage, salti a molla, PAUSA colpi di legno e folate di vento! PAUSA Passo tre: PAUSA muovete il dito sullo schermo come se dipingeste con la musica! PAUSA Passo quattro: PAUSA fermatevi a metà strada per creare suoni ibridi spaziali che nessuno ha mai sentito prima!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA accendete Registra al Tocco per catturare ogni vostra mossa! PAUSA Passo sei: PAUSA rilasciate il dito: ecco il vostro effetto speciale pronto per la storia! PAUSA Provate la sfida del robot spaziale! PAUSA Buona invenzione a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Crea effetti sonori inediti e buffi muovendo il dito tra i 4 angoli magici del Pad XY!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd004.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "La Scatola dei Passi: Fai Camminare Zampe, Scarpe e Stivali!",
    "titleTeacher": "Foley Art Dinamico Procedurale, Matrice Bimodale (4 Calzature × 5 Superfici), Decomposizione a 3 Stems (Transiente, Corpo, Coda), Controllo Ritmico Bimanuale (Tasti F/J) e Riconoscimento Passo/Trotto",
    "goalChild": "Crea il rumore dei passi dei tuoi personaggi scegliendo scarpe, terreni e camminando con le dita sui tasti F e J!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Bottega dei Passi",
        "textChild": "Clicca sulla seconda linguetta La Scatola dei Passi: ecco la bottega del rumorista del cinema!",
        "screenDesc": "Linguetta attiva 🐾 La Scatola dei Passi con interfaccia BeOS divisa in Selettore Calzature e Selettore Terreni.",
        "teacherNoteAdult": "Introduzione all'arte del Foley (creazione manuale di rumori diegetici); stimola l'analisi sonora del movimento fisico.",
        "screenshotRef": "tutorials-data/screenshots/sd004.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🐾 La Scatola dei Passi con interfaccia BeOS divisa in Selettore Calzature e Selettore Terreni."
        }
      },
      {
        "stepNumber": 2,
        "title": "Scegli Chi Cammina",
        "textChild": "Scegli Scarpe da ginnastica, Zampe morbide di lupo, Zoccoli di legno da cavallino o Stivali da cavaliere!",
        "screenDesc": "Quattro tessere in rilievo: 👟 Scarpe Ginnastica, 🐾 Zampe Morbide, 🪵 Zoccoli Legno, 🥾 Stivali Pesanti.",
        "teacherNoteAdult": "Selezione del transiente primario d'impatto (Attack transient); modula la risonanza e la durezza dell'urto iniziale.",
        "screenshotRef": "tutorials-data/screenshots/sd004.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Quattro tessere in rilievo: 👟 Scarpe Ginnastica, 🐾 Zampe Morbide, 🪵 Zoccoli Legno, 🥾 Stivali Pesanti."
        }
      },
      {
        "stepNumber": 3,
        "title": "Scegli Dove Cammina",
        "textChild": "Scegli il terreno: Erba fresca del bosco, Pavimento di legno, Fango scivoloso, Ghiaia croccante o Metallo!",
        "screenDesc": "Cinque tessere orizzontali: 🌿 Erba, 🪵 Legno, 🌧️ Fango, 🪨 Ghiaia, ⚙️ Metallo.",
        "teacherNoteAdult": "Assegnazione della coda risonante e dello scattering di frequenza (Body + Tail); applica filtraggio convolutivo realistico.",
        "screenshotRef": "tutorials-data/screenshots/sd004.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cinque tessere orizzontali: 🌿 Erba, 🪵 Legno, 🌧️ Fango, 🪨 Ghiaia, ⚙️ Metallo."
        }
      },
      {
        "stepNumber": 4,
        "title": "Cammina coi Tasti F e J",
        "textChild": "Metti l'indice sinistro sul tasto F e il destro sul tasto J: tamburella a tempo: F... J... F... J...!",
        "screenDesc": "Indicatore grafico con due tasti di pianoforte virtuali etichettati F - Piede Sinistro e J - Piede Destro.",
        "teacherNoteAdult": "Modalità bimanuale alternata; sviluppa la coordinazione motoria fine e la percezione del tempo binario nel passo umano/animale.",
        "screenshotRef": "tutorials-data/screenshots/sd004.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Indicatore grafico con due tasti di pianoforte virtuali etichettati F - Piede Sinistro e J - Piede Destro."
        }
      },
      {
        "stepNumber": 5,
        "title": "Le Impronte Colorate",
        "textChild": "A ogni tocco, un'orma colorata si accende sullo schermo e senti il rumore perfetto del passo sul terreno!",
        "screenDesc": "Pista centrale con orme verdi o marroni che si accendono in sequenza alternata al ritmo della digitazione.",
        "teacherNoteAdult": "Feedback cinestesico e visivo istantaneo; rafforza il legame tra gesto corporeo sulla tastiera e suono prodotto.",
        "screenshotRef": "tutorials-data/screenshots/sd004.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pista centrale con orme verdi o marroni che si accendono in sequenza alternata al ritmo della digitazione."
        }
      },
      {
        "stepNumber": 6,
        "title": "Corsa o Saltello a Due Piedi",
        "textChild": "Più premi veloce, più corre; se premi F e J insieme sentirai il tonfo a piedi pari nel fango: Ciaff!",
        "screenDesc": "Grafico di cadenza con indicatore di andatura: Passo Lento ➔ Trotto ➔ Corsa Piena ➔ Salto Unisono.",
        "teacherNoteAdult": "Riconoscimento intelligente della frequenza di ripetizione: variazione organica di volume e pitch per evitare ripetizioni statiche.",
        "screenshotRef": "tutorials-data/screenshots/sd004.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Grafico di cadenza con indicatore di andatura: Passo Lento ➔ Trotto ➔ Corsa Piena ➔ Salto Unisono."
        }
      }
    ],
    "beosTip": "Scegli gli stivali pesanti sul fango e premi molto lentamente: sentirai il risucchio bagnato della melma che si stacca dalla suola!",
    "flashChallenge": [
      "Fai camminare un lupo con zampe morbide sull'erba per 6 passi lenti e silenziosi.",
      "Fai scappare un cavaliere con stivali pesanti sulla ghiaia premendo velocissimo i tasti F e J.",
      "Premi F e J contemporaneamente sul fango per far fare un grande salto a piedi uniti dentro una pozzanghera!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quarta missione di Amico Sound Studio! PAUSA Oggi diventiamo rumoristi del cinema: PAUSA quegli artisti straordinari che creano i passi di tutti i personaggi! PAUSA Pronti a mettervi in cammino con le dita?"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA entrate nella Scatola dei Passi! PAUSA Passo due: PAUSA scegliete chi si muove: zampe felpate di lupo, stivali pesanti di gigante o scarpe da tennis? PAUSA Passo tre: PAUSA scegliete il terreno: erba, legno scricchiolante, fango o metallo! PAUSA Passo quattro: PAUSA mettete le dita sui tasti F e J della tastiera: sinistro, destro, sinistro, destro!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA a ogni tocco un'orma si illumina e risuona il passo perfetto! PAUSA Passo sei: PAUSA correte veloci o premete i due tasti insieme per un magnifico salto a piedi pari! PAUSA Provate la sfida del cavaliere nel fango! PAUSA Buon cammino a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Crea il rumore dei passi dei tuoi personaggi scegliendo scarpe, terreni e camminando con le dita sui tasti F e J!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd005.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "Gira la Ruota del Tempo: Fai Piovere, Soffiare il Vento e Tuonare!",
    "titleTeacher": "Generazione Sonora Procedurale di Paesaggi Acustici (Soundscapes), Filtri Dinamici su Rumore Rosa/Browniano (Wind/Rain Engine), Trigger Stocastico dei Tuoni ed Esportazione in Loop Continuo",
    "goalChild": "Ricrea il vento che fischia, la pioggia e i tuoni girando la ruota del tempo per dare un'atmosfera magica alla tua pagina!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Stazione Meteo",
        "textChild": "Tocca la terza linguetta La Ruota del Tempo: ecco il pannello di controllo delle atmosfere della natura!",
        "screenDesc": "Linguetta attiva 🌦️ La Ruota del Tempo con grande manopola circolare centrale e selettore degli scenari meteo.",
        "teacherNoteAdult": "Introduzione all'ecologia acustica e ai paesaggi sonori d'ambiente (soundscapes); comprensione della funzione scenica del rumore di fondo.",
        "screenshotRef": "tutorials-data/screenshots/sd005.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🌦️ La Ruota del Tempo con grande manopola circolare centrale e selettore degli scenari meteo."
        }
      },
      {
        "stepNumber": 2,
        "title": "Scegli il Tuo Clima",
        "textChild": "Scegli Bosco Tranquillo con foglie e uccellini, Grande Temporale con pioggia e lampi, o Città e Cortile!",
        "screenDesc": "Tre tessere panoramiche illustrate: 🌲 Bosco Tranquillo, ⛈️ Grande Temporale, 🏰 Città e Cortile.",
        "teacherNoteAdult": "Banchi procedurali di rumore: rumore rosa filtrato a passa-basso per il vento, rumore browniano con modulatore d'ampiezza per la pioggia.",
        "screenshotRef": "tutorials-data/screenshots/sd005.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tre tessere panoramiche illustrate: 🌲 Bosco Tranquillo, ⛈️ Grande Temporale, 🏰 Città e Cortile."
        }
      },
      {
        "stepNumber": 3,
        "title": "Gira la Ruota Dorata",
        "textChild": "Gira la manopola verso destra: una pioggerella leggera si trasforma all'istante in un nubifragio maestoso!",
        "screenDesc": "Manopola dorata BeOS che ruota da 0% a 100% con animazione di gocce d'acqua che aumentano di densità.",
        "teacherNoteAdult": "Modulazione continua dei parametri cut-off ed emivita del rumore; consente il controllo drammaturgico dell'intensità climatica.",
        "screenshotRef": "tutorials-data/screenshots/sd005.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Manopola dorata BeOS che ruota da 0% a 100% con animazione di gocce d'acqua che aumentano di densità."
        }
      },
      {
        "stepNumber": 4,
        "title": "Fai Scattare il Tuono!",
        "textChild": "Premi il pulsante dorato Tuono/Boom: un brontolio profondo attraversa la stanza e fa tremare le casse!",
        "screenDesc": "Pulsante a forma di fulmine ⚡ Tuono / Boom che lampeggia di giallo acceso mentre l'onda del tuono decade dolcemente.",
        "teacherNoteAdult": "Generazione stocastica dell'impulso di tuono: sintesi combinata a bassa frequenza (40-120 Hz) con riverbero a lunga decadenza.",
        "screenshotRef": "tutorials-data/screenshots/sd005.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante a forma di fulmine ⚡ Tuono / Boom che lampeggia di giallo acceso mentre l'onda del tuono decade dolcemente."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Suono Infinito (Loop)",
        "textChild": "Questa pioggia non finisce mai: è generata dal vivo dal computer e può suonare per ore senza mai ripetersi!",
        "screenDesc": "Icona del loop continuo infinito ♾️ Loop Naturale attiva con flusso costante senza interruzioni o scatti.",
        "teacherNoteAdult": "Generazione algoritmica real-time (senza file campionati pre-registrati); elimina l'artificio del salto di loop delle tracce audio brevi.",
        "screenshotRef": "tutorials-data/screenshots/sd005.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona del loop continuo infinito ♾️ Loop Naturale attiva con flusso costante senza interruzioni o scatti."
        }
      },
      {
        "stepNumber": 6,
        "title": "Sfondo Sonoro per la Pagina",
        "textChild": "Clicca su Metti come Sfondo Sonoro: la natura accompagnerà il tuo racconto come una vera colonna sonora!",
        "screenDesc": "Notifica verde BeOS: «Atmosfera impostata come sfondo sonoro continuo per la Pagina Corrente».",
        "teacherNoteAdult": "Assegnazione automatica della proprietà pageAudioBackground in Author; prepara l'immersione sensoriale del lettore.",
        "screenshotRef": "tutorials-data/screenshots/sd005.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Notifica verde BeOS: «Atmosfera impostata come sfondo sonoro continuo per la Pagina Corrente»."
        }
      }
    ],
    "beosTip": "Se unisci il Bosco Tranquillo a una pioggerella leggera, otterrai l'atmosfera più rilassante del mondo per raccontare fiabe della buonanotte!",
    "flashChallenge": [
      "Imposta il Grande Temporale e ruota la manopola a metà per creare una pioggia autunnale costante.",
      "Premi il pulsante del tuono due volte a distanza di 4 secondi simulando un lampo vicino e uno lontano.",
      "Assegna l'atmosfera del bosco alla prima pagina del tuo libro e verificala all'ascolto!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quinta missione di Amico Sound Studio! PAUSA Oggi diventiamo signori della pioggia, del vento e del temporale! PAUSA Con la Ruota della Natura PAUSA potete creare qualsiasi atmosfera per le vostre storie!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite la Ruota del Tempo nella terza linguetta! PAUSA Passo due: PAUSA scegliete il bosco tranquillo, il cortile di festa o il grande temporale! PAUSA Passo tre: PAUSA girate la grande ruota verso destra: sentite la pioggia farsi fitta e il vento fischiare? PAUSA Passo quattro: PAUSA tocco sul tasto del fulmine: Boom! Un rombo magnifico attraversa la stanza!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA il suono è infinito e non scatta mai, vivo e naturale! PAUSA Passo sei: PAUSA premete Metti come Sfondo Sonoro per far respirare la vostra pagina! PAUSA Provate la sfida della notte di tempesta! PAUSA Buona atmosfera a tutti i registi!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Ricrea il vento che fischia, la pioggia e i tuoni girando la ruota del tempo per dare un'atmosfera magica alla tua pagina!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd006.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "I 10 Tasti Magici dei Suoni Istantanei (Round-Robin)!",
    "titleTeacher": "Generatori Procedurali One-Shot Istantanei, Algoritmo Organic Round-Robin (8 Step Ciclici con Micro-Jitter su Pitch e Filtro per Evitare l'Effetto Mitragliatrice) e Routing al Pentagramma",
    "goalChild": "Suona boing, laser, monete d'oro e fanfare all'istante con 10 tasti colorati sempre vivi e mai uguali!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Cassettiera dei Suoni",
        "textChild": "Guarda la colonna a sinistra: c'è una tastiera con 10 grandi pulsanti colorati in rilievo BeOS!",
        "screenDesc": "Colonna sinistra di Sound Studio con 10 pulsanti a mattonella colorata in stile BeOS R5 con icone e diciture nitide.",
        "teacherNoteAdult": "Introduzione al soundboard procedurale One-Shot a bassissima latenza (<10ms); accesso immediato a un kit di feedback sonori standard.",
        "screenshotRef": "tutorials-data/screenshots/sd006.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Colonna sinistra di Sound Studio con 10 pulsanti a mattonella colorata in stile BeOS R5 con icone e diciture nitide."
        }
      },
      {
        "stepNumber": 2,
        "title": "Clic a Latenza Zero",
        "textChild": "Clicca sul tasto giallo: Boing! Nessuna attesa, nessuna clessidra: il suono esplode all'istante preciso del clic!",
        "screenDesc": "Pulsante giallo Boing compresso in 3D con comparsa immediata di onde concentriche e riproduzione acustica istantanea.",
        "teacherNoteAdult": "Esecuzione tramite Web Audio API diretta senza caricamento asincrono da disco; azzera l'input lag percettivo.",
        "screenshotRef": "tutorials-data/screenshots/sd006.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante giallo Boing compresso in 3D con comparsa immediata di onde concentriche e riproduzione acustica istantanea."
        }
      },
      {
        "stepNumber": 3,
        "title": "I 10 Suoni Più Belli",
        "textChild": "Boing salto, Moneta chiptune, Laser, Fanfara, Scintilla magica, Campanello, Colpo comico, Bolla d'acqua, Tuono e Bussata!",
        "screenDesc": "Griglia completa con le 10 icone: 🌀 Boing, 🪙 Moneta, 🚀 Laser, 🎺 Fanfara, ✨ Scintilla, 🔔 Campanello, 💥 Colpo, 🫧 Bolla, ⛈️ Tuono, 🪵 Bussata.",
        "teacherNoteAdult": "Tassonomia dei suoni diegetici ed extra-diegetici più frequenti nella narrazione infantile e nei videogiochi educativi.",
        "screenshotRef": "tutorials-data/screenshots/sd006.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Griglia completa con le 10 icone: 🌀 Boing, 🪙 Moneta, 🚀 Laser, 🎺 Fanfara, ✨ Scintilla, 🔔 Campanello, 💥 Colpo, 🫧 Bolla, ⛈️ Tuono, 🪵 Bussata."
        }
      },
      {
        "stepNumber": 4,
        "title": "Il Segreto del Round-Robin",
        "textChild": "Clicca sul Boing 5 volte di fila: noti che ogni salto è leggermente diverso? Uno più morbido, uno più squillante!",
        "screenDesc": "Dettaglio del generatore che mostra una rotella a 8 posizioni che ruota a ogni clic cambiando micro-parametri.",
        "teacherNoteAdult": "Algoritmo Organic Round-Robin a 8 step con micro-jitter casuale (+/- 3% pitch, +/- 5% cutoff); replica la variabilità della realtà.",
        "screenshotRef": "tutorials-data/screenshots/sd006.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio del generatore che mostra una rotella a 8 posizioni che ruota a ogni clic cambiando micro-parametri."
        }
      },
      {
        "stepNumber": 5,
        "title": "Mai Più Mitragliatrice",
        "textChild": "Questo trucco elimina l'effetto noioso dei vecchi computer: i suoni rimangono sempre vivi e naturali!",
        "screenDesc": "Grafico di comparazione tra suoni identici a mitragliatrice (linea piatta) e suoni organici Round-Robin (curva viva).",
        "teacherNoteAdult": "Comprensione del concetto di Humanization acustica; previene l'affaticamento uditivo dovuto a ripetizioni statiche identiche.",
        "screenshotRef": "tutorials-data/screenshots/sd006.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Grafico di comparazione tra suoni identici a mitragliatrice (linea piatta) e suoni organici Round-Robin (curva viva)."
        }
      },
      {
        "stepNumber": 6,
        "title": "Trascina nel Libro",
        "textChild": "Tieni premuto un tasto magico e trascinalo verso la pagina: il suono si incolla subito pronto per essere ascoltato!",
        "screenDesc": "Mattonella del suono trascinata via drag-and-drop verso la timeline multitraccia o la pagina del progetto.",
        "teacherNoteAdult": "Esportazione diretta del generatore procedurale come blocco audio autonomo riutilizzabile nella Suite.",
        "screenshotRef": "tutorials-data/screenshots/sd006.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Mattonella del suono trascinata via drag-and-drop verso la timeline multitraccia o la pagina del progetto."
        }
      }
    ],
    "beosTip": "Clicca velocissimo sulla Scintilla Magica: creerai una vera pioggia di polvere fatata scintillante perfetta per una bacchetta magica!",
    "flashChallenge": [
      "Ascolta tutti e 10 i suoni magici uno alla volta per scoprire il tuo preferito.",
      "Clicca per tre volte sul tasto Moneta e ascolta le piccole differenze di tintinnio tra un colpo e l'altro.",
      "Scegli la Fanfara per la vittoria e il Colpo comico per una caduta buffa, incollandoli sulla scena!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla sesta missione di Amico Sound Studio! PAUSA Oggi apriamo la cassettiera dei suoni istantanei! PAUSA Dieci tasti colorati pronti a scattare al millesimo di secondo, PAUSA più veloci del battito d'ali di un colibrì!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA guardate la colonna a sinistra con i dieci grandi pulsanti colorati! PAUSA Passo due: PAUSA toccate il tasto giallo: Boing! Il suono scatta all'istante senza nessuna attesa! PAUSA Passo tre: PAUSA abbiamo monete d'oro, raggi laser, fanfare trionfali, bolle d'acqua e bussate misteriose! PAUSA Passo quattro: PAUSA cliccate più volte sullo stesso tasto: ogni volta suona vivo e con una sfumatura diversa!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA niente suoni noiosi e finti, qui la musica respira come nel mondo reale! PAUSA Passo sei: PAUSA prendete il vostro suono preferito e trascinatelo nella pagina del libro! PAUSA Provate la sfida dei dieci suoni! PAUSA Buoni clic a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Suona boing, laser, monete d'oro e fanfare all'istante con 10 tasti colorati sempre vivi e mai uguali!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd007.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "Accarezza e Ritaglia i Silenzi con il Bruco Sonoro Azzurro!",
    "titleTeacher": "Editing di Forme d'Onda su Canvas (AudioBuffer Slicing), Guide di Taglio Mobili Top & Tail (Trimming di Inizio/Fine), Analisi Spettrale della Soglia di Rumore e Normalizzazione a 0 dBFS",
    "goalChild": "Guarda la forma della tua voce nel Bruco Sonoro e ritaglia via i respiri e i silenzi vuoti all'inizio e alla fine!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Tana del Bruco Sonoro",
        "textChild": "Clicca sulla quarta linguetta Il Bruco Sonoro: compare una splendida onda azzurra ciano brillante su fondo nero!",
        "screenDesc": "Linguetta attiva 🐛 Il Bruco Sonoro con grande canvas nero e forma d'onda ciano elettrico (#38F2D6) disegnata a tutto schermo.",
        "teacherNoteAdult": "Rappresentazione grafica vettoriale del segnale sonoro campionato (Waveform Display); permette l'ispezione visiva del dominio temporale.",
        "screenshotRef": "tutorials-data/screenshots/sd007.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🐛 Il Bruco Sonoro con grande canvas nero e forma d'onda ciano elettrico (#38F2D6) disegnata a tutto schermo."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Schiena dell'Onda",
        "textChild": "Dove la voce è forte il bruco è cicciotto con alte colline; dove c'era silenzio diventa sottile come un filo!",
        "screenDesc": "Dettaglio della forma d'onda che evidenzia i picchi ampi delle parole e le valli piatte dei silenzi e dei respiri.",
        "teacherNoteAdult": "Comprensione del grafico ampiezza/tempo; educa gli alunni a decodificare visivamente il parlato prima dell'ascolto.",
        "screenshotRef": "tutorials-data/screenshots/sd007.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio della forma d'onda che evidenzia i picchi ampi delle parole e le valli piatte dei silenzi e dei respiri."
        }
      },
      {
        "stepNumber": 3,
        "title": "Trova il Silenzio Iniziale",
        "textChild": "All'inizio c'è sempre un pezzetto piatto dove stavi prendendo fiato? Quello spazio vuoto va tagliato via!",
        "screenDesc": "Cursore di riproduzione posizionato sul segmento iniziale piatto prima dell'attacco della prima parola.",
        "teacherNoteAdult": "Riconoscimento del tempo morto di pre-roll; causa comune di ritardo e disallineamento nei progetti multimediali.",
        "screenshotRef": "tutorials-data/screenshots/sd007.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore di riproduzione posizionato sul segmento iniziale piatto prima dell'attacco della prima parola."
        }
      },
      {
        "stepNumber": 4,
        "title": "Sposta la Linea Verde (Inizio)",
        "textChild": "Afferra la linea verde a sinistra e trascinala verso destra, fermandoti subito prima che cominci la parola!",
        "screenDesc": "Linea verticale verde Top Guide trascinata a filo dell'attacco dell'onda con indicatore millesimale (es. 0.42s).",
        "teacherNoteAdult": "Impostazione del punto di Start/Inpoint; snapping facilitato alla soglia di silenzio (zero-crossing detection).",
        "screenshotRef": "tutorials-data/screenshots/sd007.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linea verticale verde Top Guide trascinata a filo dell'attacco dell'onda con indicatore millesimale (es. 0.42s)."
        }
      },
      {
        "stepNumber": 5,
        "title": "Sposta la Linea Gialla (Fine)",
        "textChild": "Afferra la linea gialla a destra e portala verso sinistra, togliendo il respiro dopo l'ultima parola.",
        "screenDesc": "Linea verticale gialla Tail Guide trascinata a filo della chiusura dell'onda con indicatore millesimale (es. 3.15s).",
        "teacherNoteAdult": "Impostazione del punto di End/Outpoint; previene code mute inutili e ottimizza la memoria del buffer.",
        "screenshotRef": "tutorials-data/screenshots/sd007.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linea verticale gialla Tail Guide trascinata a filo della chiusura dell'onda con indicatore millesimale (es. 3.15s)."
        }
      },
      {
        "stepNumber": 6,
        "title": "Forbici: Ritaglia!",
        "textChild": "Clicca sul pulsante con le forbici RITAGLIA: zac! I silenzi morti spariscono e la voce scatta istantanea al tocco!",
        "screenDesc": "Pulsante BeOS in rilievo ✂️ RITAGLIA premuto con ricompressione visiva dell'onda ed eliminazione delle zone ombreggiate.",
        "teacherNoteAdult": "Esecuzione non distruttiva dell'AudioBuffer Slicing; aggiorna le proprietà startTime e duration dell'asset.",
        "screenshotRef": "tutorials-data/screenshots/sd007.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante BeOS in rilievo ✂️ RITAGLIA premuto con ricompressione visiva dell'onda ed eliminazione delle zone ombreggiate."
        }
      }
    ],
    "beosTip": "Premi il tasto Voce Forte: il bruco sonoro si gonfierà da solo fino alla misura perfetta (normalizzazione a 0 dBFS), rendendo la voce chiarissima!",
    "flashChallenge": [
      "Registra la parola «Buongiorno!» al microfono e aprila nel Bruco Sonoro.",
      "Sposta la linea verde per togliere il respiro iniziale e la linea gialla per togliere il silenzio finale.",
      "Premi il tasto RITAGLIA e ascolta come la tua parola parte all'istante preciso in cui premi Play!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla settima missione di Amico Sound Studio! PAUSA Oggi facciamo la conoscenza dell'animale più musicale del mondo: PAUSA il Bruco Sonoro! PAUSA Guardate la sua schiena azzurra e scintillante: PAUSA è il disegno reale della vostra voce!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite la tana del Bruco Sonoro nella quarta linguetta! PAUSA Passo due: PAUSA dove avete parlato forte il bruco è cicciotto, PAUSA dove c'era silenzio diventa magro e sottile! PAUSA Passo tre: PAUSA cercate il pezzetto piatto all'inizio dove stavate prendendo fiato! PAUSA Passo quattro: PAUSA prendete la linea verde e spostatela subito prima della prima parola!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA portate la linea gialla a chiudere subito dopo l'ultima sillaba! PAUSA Passo sei: PAUSA un bel tocco sulle forbici di Ritaglia: zac! PAUSA Silenzi spariti e la voce scatta immediata e squillante! PAUSA Provate la sfida del buongiorno ritagliato! PAUSA Buon montaggio a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Guarda la forma della tua voce nel Bruco Sonoro e ritaglia via i respiri e i silenzi vuoti all'inizio e alla fine!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd008.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "Disegna la Linea Rossa del Volume e le Dissolvenze Morbide!",
    "titleTeacher": "Inviluppo Dinamico di Guadagno (Gain Automation Envelope), Curvature di Dissolvenza (Fade In / Fade Out Esponenziali), Nodi Chiave B-Spline e Algoritmo di Auto-Ducking della Voce Narrante",
    "goalChild": "Disegna colline di volume con la linea rossa e crea ingressi e uscite morbide con le dissolvenze!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Linea Rossa del Bruco",
        "textChild": "Attraverso l'onda azzurra del Bruco Sonoro corre una linea rossa orizzontale: è la guida del volume nel tempo!",
        "screenDesc": "Linea rossa orizzontale al 100% di altezza sovrapposta alla forma d'onda azzurra nel canvas dell'editor.",
        "teacherNoteAdult": "Rappresentazione visiva dell'inviluppo di automazione del guadagno (Gain Automation Curve); introduce il controllo temporale della dinamica.",
        "screenshotRef": "tutorials-data/screenshots/sd008.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linea rossa orizzontale al 100% di altezza sovrapposta alla forma d'onda azzurra nel canvas dell'editor."
        }
      },
      {
        "stepNumber": 2,
        "title": "Crea i Pallini (Punti Chiave)",
        "textChild": "Clicca sulla linea rossa col mouse: compare un pallino rotondo! Puoi metterne quanti ne vuoi lungo la pista.",
        "screenDesc": "Due nodi circolari rossi generati lungo la linea con coordinate temporali e percentuali di volume associate.",
        "teacherNoteAdult": "Inserimento di keyframe d'inviluppo; permette la variazione non lineare del segnale audio tramite interpolazione lineare o spline.",
        "screenshotRef": "tutorials-data/screenshots/sd008.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Due nodi circolari rossi generati lungo la linea con coordinate temporali e percentuali di volume associate."
        }
      },
      {
        "stepNumber": 3,
        "title": "Alza e Abbassa con il Dito",
        "textChild": "Trascina il pallino in basso per abbassare il suono, o tiralo in alto per farlo risuonare forte come una fanfara!",
        "screenDesc": "Nodo trascinato verso il fondo della pista al 30% di altezza con rimodellamento morbido della linea rossa circostante.",
        "teacherNoteAdult": "Manipolazione diretta del guadagno puntuale; allena alla regolazione fine dell'espressività drammatica.",
        "screenshotRef": "tutorials-data/screenshots/sd008.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Nodo trascinato verso il fondo della pista al 30% di altezza con rimodellamento morbido della linea rossa circostante."
        }
      },
      {
        "stepNumber": 4,
        "title": "Tasto Dissolvenze (Fade)",
        "textChild": "Clicca sul tasto FADE IN / OUT: le linee ai bordi si piegano creando due morbidi scivoli diagonali!",
        "screenDesc": "Tasto BeOS 📉 FADE IN / OUT attivo con comparsa delle rampe di dissolvenza agli estremi della traccia.",
        "teacherNoteAdult": "Attivazione delle curve di dissolvenza esponenziale standard; previene attacchi acustici bruschi o interruzioni nette.",
        "screenshotRef": "tutorials-data/screenshots/sd008.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tasto BeOS 📉 FADE IN / OUT attivo con comparsa delle rampe di dissolvenza agli estremi della traccia."
        }
      },
      {
        "stepNumber": 5,
        "title": "Ingresso in Punta di Piedi",
        "textChild": "Guarda lo scivolo a sinistra: fa entrare la musica pianissimo, crescendo piano senza spaventare chi ascolta!",
        "screenDesc": "Rampa ascendente morbida da 0 a 1000 millisecondi con curva concava naturale di Fade In.",
        "teacherNoteAdult": "Calibrazione dell'attacco graduale; favorisce l'accoglienza uditiva e l'eleganza dell'esposizione narrativa.",
        "screenshotRef": "tutorials-data/screenshots/sd008.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Rampa ascendente morbida da 0 a 1000 millisecondi con curva concava naturale di Fade In."
        }
      },
      {
        "stepNumber": 6,
        "title": "Musica Gentile (Auto-Ducking)",
        "textChild": "Quando incontra la tua voce parlata, la musica si abbassa da sola per non coprire le parole, e poi risale!",
        "screenDesc": "Tracciato rosso che si incurva verso il basso in corrispondenza dei blocchi di parlato e risale nelle pause.",
        "teacherNoteAdult": "Algoritmo di abbattimento automatico del sottofondo (Auto-Ducking); garantisce la perfetta intelligibilità del testo letto.",
        "screenshotRef": "tutorials-data/screenshots/sd008.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tracciato rosso che si incurva verso il basso in corrispondenza dei blocchi di parlato e risale nelle pause."
        }
      }
    ],
    "beosTip": "Metti uno scivolo di Fade Out lungo alla fine di una canzone: la musica sfumerà piano piano verso il silenzio come nei film del cinema!",
    "flashChallenge": [
      "Crea uno scivolo di entrata dolce su un brano musicale attivando il Fade In.",
      "Aggiungi due punti rossi a metà canzone e abbassa il volume creando una valle silenziosa.",
      "Ascolta come la musica si abbassa dolcemente e risale senza mai dare scatti alle orecchie!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti all'ottava missione di Amico Sound Studio! PAUSA Oggi impariamo a guidare il volume della musica PAUSA con una pista magica: PAUSA la linea rossa del Bruco Sonoro! PAUSA Niente scatti bruschi che fanno sobbalzare sulla sedia!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA guardate la linea rossa che attraversa tutta l'onda azzurra! PAUSA Passo due: PAUSA toccate la linea col mouse per far nascere i pallini delle curve! PAUSA Passo tre: PAUSA tirate un pallino in basso per creare un sussurro o in alto per un boato trionfale! PAUSA Passo quattro: PAUSA accendete il tasto Fade In e Out per piegare i bordi in morbidi scivoli!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA la musica entra in punta di piedi senza spaventare nessuno! PAUSA Passo sei: PAUSA e quando arriva la vostra voce narrante, la musica si abbassa da sola con grazia per farvi parlare! PAUSA Provate la sfida delle colline di volume! PAUSA Buon missaggio a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Disegna colline di volume con la linea rossa e crea ingressi e uscite morbide con le dissolvenze!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd009.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "Componi la Scena sul Pentagramma dei Rumori con la Calamita Magica!",
    "titleTeacher": "Timeline Audio Multitraccia a 4 Corsie, Collision Detection tra Blocchi Sonori, Sincronizzazione Magnetica su Keyframe Fisici di Motion Studio (Snap con Tolleranza a 80 ms) e Rendering Polifonico Deterministico",
    "goalChild": "Disponi voci, passi e rumori sulle 4 corsie del Pentagramma e incollali ai salti dell'animazione con la calamita!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Pentagramma dei Rumori",
        "textChild": "Clicca sulla quinta linguetta Il Pentagramma dei Rumori: compaiono 4 grandi corsie orizzontali colorate!",
        "screenDesc": "Linguetta attiva 🎼 Il Pentagramma dei Rumori con timeline multitraccia BeOS a 4 corsie parallele e testina di scorrimento.",
        "teacherNoteAdult": "Attivazione del modulo noiseStaffEngine.js; interfaccia multitraccia orizzontale semplificata per il montaggio sincronizzato.",
        "screenshotRef": "tutorials-data/screenshots/sd009.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🎼 Il Pentagramma dei Rumori con timeline multitraccia BeOS a 4 corsie parallele e testina di scorrimento."
        }
      },
      {
        "stepNumber": 2,
        "title": "Le 4 Corsie dei Mestieri",
        "textChild": "Corsia 1 azzurra per la Voce, 2 verde per i Passi, 3 arancione per gli Impatti e i Botti, 4 viola per il Clima!",
        "screenDesc": "Le quattro intestazioni traccia colorate: 🎙️ Voce, 🐾 Passi, 💥 Impatti, 🌦️ Clima.",
        "teacherNoteAdult": "Specializzazione funzionale delle tracce; previene la commistione disordinata tra parlato diegetico, foley ed effetti di fondo.",
        "screenshotRef": "tutorials-data/screenshots/sd009.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Le quattro intestazioni traccia colorate: 🎙️ Voce, 🐾 Passi, 💥 Impatti, 🌦️ Clima."
        }
      },
      {
        "stepNumber": 3,
        "title": "Mattoncini da Muovere",
        "textChild": "Ogni suono diventa un mattoncino colorato con la sua icona: afferralo e spostalo avanti o indietro nel tempo!",
        "screenDesc": "Blocchi sonori rettangolari colorati manipolabili via drag-and-drop lungo l'asse temporale dei secondi.",
        "teacherNoteAdult": "Metafora visiva a blocchi discreti; allena alla strutturazione temporale lineare degli eventi acustici.",
        "screenshotRef": "tutorials-data/screenshots/sd009.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Blocchi sonori rettangolari colorati manipolabili via drag-and-drop lungo l'asse temporale dei secondi."
        }
      },
      {
        "stepNumber": 4,
        "title": "I Rombi Dorati di Motion",
        "textChild": "Guarda in cima alla corsia: vedi quei piccoli rombi dorati? Indicano il momento esatto in cui il draghetto tocca terra!",
        "screenDesc": "Riga superiore della timeline arricchita da piccoli marcatori a rombo dorato importati dal modulo Motion Studio.",
        "teacherNoteAdult": "Ricezione inter-processo dei contact-marker fisici da amico5-motion via BroadcastChannel('amico5_sync_bus').",
        "screenshotRef": "tutorials-data/screenshots/sd009.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Riga superiore della timeline arricchita da piccoli marcatori a rombo dorato importati dal modulo Motion Studio."
        }
      },
      {
        "stepNumber": 5,
        "title": "La Calamita Intelligente",
        "textChild": "Trascina il mattoncino del Boing vicino al rombo dorato: clack! La calamita lo incolla nel millesimo di secondo perfetto!",
        "screenDesc": "Effetto snap magnetico evidenziato da scintille dorate con allineamento millimetrico tra blocco sonoro e marcatore visivo.",
        "teacherNoteAdult": "Snapping magnetico con finestra di tolleranza a +/- 80ms; garantisce la perfetta congruenza audiovisiva senza tentativi manuali.",
        "screenshotRef": "tutorials-data/screenshots/sd009.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Effetto snap magnetico evidenziato da scintille dorate con allineamento millimetrico tra blocco sonoro e marcatore visivo."
        }
      },
      {
        "stepNumber": 6,
        "title": "Sincronia Totale",
        "textChild": "Premi Spazio: il cursore corre sul pentagramma e tutti i suoni scattano in armonia perfetta con il cartone animato!",
        "screenDesc": "Riproduzione polifonica a 4 canali con meter audio sincroni e anteprima del cartone animato perfettamente fusa.",
        "teacherNoteAdult": "Rendering deterministico a 60 fps; validazione dell'esperienza audiovisiva integrata della pagina del libro.",
        "screenshotRef": "tutorials-data/screenshots/sd009.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Riproduzione polifonica a 4 canali con meter audio sincroni e anteprima del cartone animato perfettamente fusa."
        }
      }
    ],
    "beosTip": "Se due suoni sulla stessa corsia rischiano di scontrarsi, la barriera protettiva li distanzia da sola per evitare pasticci nel racconto!",
    "flashChallenge": [
      "Metti la voce sulla prima corsia azzurra all'inizio della scena.",
      "Inserisci tre passi sulla corsia verde mentre il personaggio cammina.",
      "Aggancia il mattoncino del Boing sulla corsia arancione esattamente sotto il marcatore dorato del salto!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla nona missione di Amico Sound Studio! PAUSA Oggi diventiamo veri compositori di colonne sonore per il cinema PAUSA con il Pentagramma dei Rumori! PAUSA Quattro strade ordinate dove ogni suono trova il suo posto perfetto!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite il Pentagramma dei Rumori nella quinta linguetta! PAUSA Passo due: PAUSA quattro corsie ordinate: le parole in alto, i passi subito sotto, i rumori buffi al centro e il vento a fare da tappeto sul fondo! PAUSA Passo tre: PAUSA ogni suono è un mattoncino colorato che potete spostare avanti e indietro col dito! PAUSA Passo quattro: PAUSA guardate quei piccoli rombi dorati in cima: indicano quando il nostro cartone animato tocca terra!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA avvicinate il suono del salto... clack! La calamita lo aggancia all'istante esatto! PAUSA Passo sei: PAUSA premete Spazio: immagine e suono sposati per sempre in una sincronia perfetta! PAUSA Provate la sfida del salto calamitato! PAUSA Bravi rumoristi di classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Disponi voci, passi e rumori sulle 4 corsie del Pentagramma e incollali ai salti dell'animazione con la calamita!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Sd010.01",
    "module": "amico5-sound",
    "status": "ready",
    "titleChild": "Il Tasto Azzurro Magico: Fai Volare la Voce e i Rumori nel Tuo Libro Senza Perdere i Pezzi!",
    "titleTeacher": "Commit Bidirezionale Dynamic Link (AMICO_ASSET_UPDATED), Rendering Master WAV PCM 16-bit 44.1 kHz, Serializzazione Dual-Layer Non Distruttiva (assets/sources/.sound.json) e Riapertura dello Stato Pentagramma/Bruco",
    "goalChild": "Invia la colonna sonora completa nel libro con il tasto azzurro e riaprila quando vuoi per modificarla senza perdere nulla!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Colonna Sonora è Pronta",
        "textChild": "La voce è pulita, i passi camminano a tempo e il vento soffia: è ora di portare questo capolavoro nel libro!",
        "screenDesc": "Schermata riassuntiva di Sound Studio con tutte le corsie del Pentagramma allineate e pronte per il salvataggio master.",
        "teacherNoteAdult": "Chiusura formale del ciclo autoriale acustico; consolidamento delle sorgenti vocali e procedurali in asset unitario.",
        "screenshotRef": "tutorials-data/screenshots/sd010.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata riassuntiva di Sound Studio con tutte le corsie del Pentagramma allineate e pronte per il salvataggio master."
        }
      },
      {
        "stepNumber": 2,
        "title": "Guarda in Alto a Destra",
        "textChild": "Nella barra superiore a destra trovi il grande pulsante azzurro brillante: INVIA AD AMICO!",
        "screenDesc": "Barra superiore BeOS di Sound Studio con riquadro giallo sul pulsante in rilievo 🔷 INVIA AD AMICO.",
        "teacherNoteAdult": "Localizzazione del comando unificato di commit inter-modulo della Suite Amico 5.",
        "screenshotRef": "tutorials-data/screenshots/sd010.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore BeOS di Sound Studio con riquadro giallo sul pulsante in rilievo 🔷 INVIA AD AMICO."
        }
      },
      {
        "stepNumber": 3,
        "title": "Clicca il Tasto Azzurro",
        "textChild": "Fai clic sul tasto azzurro: Sound Studio crea un file audio pulitissimo a qualità CD (WAV 16-bit 44.1 kHz)!",
        "screenDesc": "Finestra di progresso BeOS a comparsa rapida: «Fusione Master ad Alta Fedeltà in corso...».",
        "teacherNoteAdult": "Rendering non-realtime tramite OfflineAudioContext; fusione polifonica a 4 canali con limiter di picco integrato.",
        "screenshotRef": "tutorials-data/screenshots/sd010.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di progresso BeOS a comparsa rapida: «Fusione Master ad Alta Fedeltà in corso...»."
        }
      },
      {
        "stepNumber": 4,
        "title": "Atterra nella Pagina",
        "textChild": "Author si risveglia in primo piano: l'oggetto audio della pagina incorpora tutta la colonna sonora con i suoi tempi precisi!",
        "screenDesc": "Schermata di Amico Author con la pagina arricchita dall'icona dell'altoparlante dorato pronto a suonare.",
        "teacherNoteAdult": "Ricezione atomica dell'evento AMICO_ASSET_UPDATED; aggiornamento dell'istanza audio nel manifest di progetto.",
        "screenshotRef": "tutorials-data/screenshots/sd010.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Amico Author con la pagina arricchita dall'icona dell'altoparlante dorato pronto a suonare."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Miracolo Non Distruttivo",
        "textChild": "Nel libro non c'è solo il suono finale: è salvata anche tutta la struttura del Pentagramma con le sue 4 corsie!",
        "screenDesc": "Diagramma che mostra il salvataggio combinato dell'onda master renderizzata (WAV) e del file sorgente modificabile (.sound.json).",
        "teacherNoteAdult": "Archiviazione a doppio livello (Dual-Layer Storage); preserva la modificabilità didattica nel tempo.",
        "screenshotRef": "tutorials-data/screenshots/sd010.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Diagramma che mostra il salvataggio combinato dell'onda master renderizzata (WAV) e del file sorgente modificabile (.sound.json)."
        }
      },
      {
        "stepNumber": 6,
        "title": "La Prova del Giorno Dopo",
        "textChild": "Domani fai clic destro sull'audio nel libro e scegli Modifica con Sound: ritroverai ogni mattoncino pronto da ritoccare!",
        "screenDesc": "Menu contestuale di Author aperto sull'oggetto audio con la voce 🎙️ Modifica con Sound Studio evidenziata in giallo.",
        "teacherNoteAdult": "Riapertura ciclica garantita; reidrata completamente il canvas, il Bruco Sonoro e il Pentagramma senza alcuna perdita.",
        "screenshotRef": "tutorials-data/screenshots/sd010.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu contestuale di Author aperto sull'oggetto audio con la voce 🎙️ Modifica con Sound Studio evidenziata in giallo."
        }
      }
    ],
    "beosTip": "Clicca sul tasto blu Salva e scegli Scarica File WAV se vuoi salvare una copia del tuo audio su una chiavetta USB per ascoltarlo sul telefono o a casa!",
    "flashChallenge": [
      "Premi il pulsante azzurro INVIA AD AMICO per consegnare il lavoro ad Author.",
      "Premi il tasto F2 sulla tastiera per sfogliare il libro in modalità cinema a schermo intero.",
      "Tocca il disegno o voltati di pagina con le cuffie per goderti la tua colonna sonora esattamente come la sentiranno i lettori!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla decima missione di Amico Sound Studio! PAUSA Oggi compiamo il gesto più importante: PAUSA portiamo tutte le nostre voci, PAUSA i passi felpati e i rombi di tuono PAUSA dentro le pagine del nostro libro illustrato!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA la nostra colonna sonora è ricca, pulita e perfetta! PAUSA Passo due: PAUSA guardate in alto a destra: ecco il grande pulsante azzurro brillante! PAUSA Passo tre: PAUSA un bel tocco su Invia ad Amico: il computer fonde tutto in una registrazione master purissima a qualità CD! PAUSA Passo quattro: PAUSA zac! Rientriamo in Author e l'oggetto sonoro risplende sulla pagina!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA nel libro abbiamo messo al sicuro sia il suono finito sia il nostro cantiere di lavoro! PAUSA Passo sei: PAUSA e domani basterà un clic destro per riaprire il Pentagramma e ritoccare qualsiasi cosa! PAUSA Siete diventati dei veri maestri del suono di Amico Cinque! PAUSA Complimenti a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Invia la colonna sonora completa nel libro con il tasto azzurro e riaprila quando vuoi per modificarla senza perdere nulla!",
      "prerequisites": [
        "Aver aperto Amico Sound Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt001.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "Entra nel Teatro dei Cartoni e Scopri i 4 Umori della Stella Amica!",
    "titleTeacher": "Inizializzazione Workspace Attore 2D, Personaggio Vettoriale Nativo (actor_stella_01), Macchina a Stati Finiti degli Umori/Comportamenti Reattivi (mood: 'riposo' | 'curiosita' | 'tocco' | 'volta_pagina') e Serializzazione SVG/JSON",
    "goalChild": "Scopri i 4 umori segreti dei personaggi e impara a farli reagire al tocco del lettore!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Entra nel Palcoscenico",
        "textChild": "Apri Motion Studio: davanti a te c'è il grande palcoscenico con la Stella Amica che sorride.",
        "screenDesc": "Workspace centrale di Motion Studio con fondale a teatro scuro BeOS e la Stella Amica vettoriale al centro.",
        "teacherNoteAdult": "Inizializzazione dell'Actor Workspace; il canvas SVG gestisce l'attore selezionato con isolamento grafico a 60 fps.",
        "screenshotRef": "tutorials-data/screenshots/mt001.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Workspace centrale di Motion Studio con fondale a teatro scuro BeOS e la Stella Amica vettoriale al centro."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Macchina degli Umori",
        "textChild": "Un vero personaggio non è una statua: ha sentimenti e reagisce a quello che fa chi legge!",
        "screenDesc": "Pannello orizzontale superiore con le 4 tessere degli stati: Riposo, Curiosità, Tocco, Volta Pagina.",
        "teacherNoteAdult": "Modello a stati finiti (FSM); ciascun comportamento definisce trasformazioni affini, opacità e deformazioni cicliche.",
        "screenshotRef": "tutorials-data/screenshots/mt001.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pannello orizzontale superiore con le 4 tessere degli stati: Riposo, Curiosità, Tocco, Volta Pagina."
        }
      },
      {
        "stepNumber": 3,
        "title": "Lo Stato di Riposo",
        "textChild": "Anche quando nessuno tocca lo schermo, la Stella respira piano e galleggia su e giù nell'aria.",
        "screenDesc": "Tessera Riposo / Idle attiva con animazione di fluttuazione sinusoidale e respiro continuo.",
        "teacherNoteAdult": "Loop cinematico deterministico basato su oscillatore armonico; previene la staticità degli elementi a riposo.",
        "screenshotRef": "tutorials-data/screenshots/mt001.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tessera Riposo / Idle attiva con animazione di fluttuazione sinusoidale e respiro continuo."
        }
      },
      {
        "stepNumber": 4,
        "title": "Lo Stato di Curiosità",
        "textChild": "Avvicina il mouse: la Stella alza lo sguardo curiosa, accende gli occhi e piega la testa!",
        "screenDesc": "Tessera Curiosità / Hover evidenziata in giallo mentre la Stella orienta lo sguardo verso il puntatore.",
        "teacherNoteAdult": "Evento di prossimità puntatore; calcolo dell'angolo di look-at per orientare il volto verso le coordinate mouse.",
        "screenshotRef": "tutorials-data/screenshots/mt001.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tessera Curiosità / Hover evidenziata in giallo mentre la Stella orienta lo sguardo verso il puntatore."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Salto al Tocco",
        "textChild": "Fai clic sulla Stella col dito: fa un saltello allegro, ride e lancia una stellina dorata!",
        "screenDesc": "Tessera Tocco / Click selezionata con la Stella che si comprime e schizza verso l'alto con particelle.",
        "teacherNoteAdult": "Trigger interattivo principale con transizione elastica e dispatch dell'evento sonoro sincronizzato.",
        "screenshotRef": "tutorials-data/screenshots/mt001.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tessera Tocco / Click selezionata con la Stella che si comprime e schizza verso l'alto con particelle."
        }
      },
      {
        "stepNumber": 6,
        "title": "Il Saluto Finale",
        "textChild": "Quando si volta pagina, la Stella fa un inchino festoso o saluta con la mano prima di uscire!",
        "screenDesc": "Tessera Volta Pagina / Exit con animazione di congedo scenico verso il margine destro dello schermo.",
        "teacherNoteAdult": "Handler di uscita scena; garantisce continuità narrativa prima dell'avvio della transizione di pagina.",
        "screenshotRef": "tutorials-data/screenshots/mt001.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tessera Volta Pagina / Exit con animazione di congedo scenico verso il margine destro dello schermo."
        }
      }
    ],
    "beosTip": "Fai clic su Stato Riposo e scegli se far galleggiare il disegno, farlo tremare di freddo o dondolare come una campana!",
    "flashChallenge": [
      "Tocca la Stella Amica con il mouse e osserva il passaggio istantaneo tra riposo e salto.",
      "Sposta il puntatore vicino agli occhi della Stella per vederla incuriosita.",
      "Cambia l'umore di riposo impostando il dondolio a campana e guarda come si muove dolce!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla prima missione di Amico Motion Studio! PAUSA Oggi entriamo nel grande teatro dei cartoni animati! PAUSA Davanti a voi c'è la Stella Amica: PAUSA guardatela bene, non è una figurina statica!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite Motion Studio per scoprire il palcoscenico illuminato! PAUSA Passo due: PAUSA guardate le quattro tessere degli umori in cima allo schermo! PAUSA Passo tre: PAUSA quando nessuno la tocca, la Stella respira dolcemente e galleggia nell'aria! PAUSA Passo quattro: PAUSA avvicinate la mano col mouse: PAUSA si sveglia incuriosita e vi guarda negli occhi!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA fate clic sul personaggio: PAUSA salta di gioia ed emette un suono fatato! PAUSA Passo sei: PAUSA e quando voltate pagina, vi saluta con un inchino festoso! PAUSA Benvenuti registi del movimento! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Scopri i 4 umori segreti dei personaggi e impara a farli reagire al tocco del lettore!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt002.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "Disegna la Scia: Fai Volare il Personaggio con un Gesto del Dito!",
    "titleTeacher": "Tracciamento Traiettorie a Mano Libera (Motion Path), Algoritmo di Semplificazione Ramer-Douglas-Peucker (RDP), Interpolazione Spline Cubica Catmull-Rom (Bézier SVG), Campionamento Arc-Length e Orientamento Tangenziale",
    "goalChild": "Traccia con il dito la rotta nel cielo e fai volare il tuo personaggio lungo la pista!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Tasto della Scia",
        "textChild": "Nella barra a sinistra clicca sull'icona della cometa con la coda: ecco lo strumento Percorso!",
        "screenDesc": "Barra sinistra degli strumenti con riquadro giallo sul pulsante in rilievo BeOS 🚀 Traccia Percorso.",
        "teacherNoteAdult": "Attivazione del controller motionPathEngine; abilita l'acquisizione continua dei punti di campionamento sullo Stage.",
        "screenshotRef": "tutorials-data/screenshots/mt002.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra sinistra degli strumenti con riquadro giallo sul pulsante in rilievo BeOS 🚀 Traccia Percorso."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Sagoma Fantasma",
        "textChild": "Sopra il personaggio compare un'ombra trasparente: è il fantasma guida pronto a partire!",
        "screenDesc": "Sagoma semitrasparente al 40% sovrapposta all'attore con mirino centrale di trascinamento.",
        "teacherNoteAdult": "Ghosting visivo dell'attore; fornisce feedback immediato sulla posizione di partenza della traiettoria.",
        "screenshotRef": "tutorials-data/screenshots/mt002.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Sagoma semitrasparente al 40% sovrapposta all'attore con mirino centrale di trascinamento."
        }
      },
      {
        "stepNumber": 3,
        "title": "Muovi il Fantasma",
        "textChild": "Tieni premuto il mouse e viaggia sullo schermo: disegna curve, salite e discese mozzafiato!",
        "screenDesc": "Tracciamento fluido della traiettoria con scia azzurra che segue i movimenti del cursore.",
        "teacherNoteAdult": "Registrazione dei punti grezzi con filtraggio RDP per eliminare il tremolio della mano dell'alunno.",
        "screenshotRef": "tutorials-data/screenshots/mt002.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tracciamento fluido della traiettoria con scia azzurra che segue i movimenti del cursore."
        }
      },
      {
        "stepNumber": 4,
        "title": "La Scia si Illumina",
        "textChild": "Dietro al dito compare una linea tratteggiata dorata con piccole frecce che indicano la direzione!",
        "screenDesc": "Traiettoria vettoriale curva stabilizzata con frecce direzionali gialle e nodi di controllo Bézier.",
        "teacherNoteAdult": "Interpolazione Catmull-Rom convertita in path SVG cubico con calcolo delle tangenti d'ingresso e uscita.",
        "screenshotRef": "tutorials-data/screenshots/mt002.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Traiettoria vettoriale curva stabilizzata con frecce direzionali gialle e nodi di controllo Bézier."
        }
      },
      {
        "stepNumber": 5,
        "title": "Scegli l'Animale",
        "textChild": "Scegli la Tartaruga per volare piano o il Ghepardo per scattare come un fulmine!",
        "screenDesc": "Levetta di regolazione della velocità con tre icone graduate: 🐢 Lento, 🚶 Normale, 🐆 Veloce.",
        "teacherNoteAdult": "Calibrazione parametrica di durationMs; rimappatura del tempo su curva di velocità normalizzata (0..1).",
        "screenshotRef": "tutorials-data/screenshots/mt002.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Levetta di regolazione della velocità con tre icone graduate: 🐢 Lento, 🚶 Normale, 🐆 Veloce."
        }
      },
      {
        "stepNumber": 6,
        "title": "Premi Play e Ammira",
        "textChild": "Premi il triangolino verde Play: guarda il personaggio compiere il suo volo spettacolare!",
        "screenDesc": "L'attore scorre lungo la pista a 60 fps con rotazione fluida inclinata nella direzione del moto.",
        "teacherNoteAdult": "Riproduzione basata su arc-length parameterization a passo costante per evitare accelerazioni innaturali.",
        "screenshotRef": "tutorials-data/screenshots/mt002.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "L'attore scorre lungo la pista a 60 fps con rotazione fluida inclinata nella direzione del moto."
        }
      }
    ],
    "beosTip": "Attiva l'interruttore Gira con la Scia per far guardare il musetto del personaggio sempre dritto in avanti come un vero pilota!",
    "flashChallenge": [
      "Traccia un percorso a forma di grande onda marina con il pulsante della cometa.",
      "Imposta la velocità sulla levetta del Ghepardo e accendi l'interruttore Gira con la Scia.",
      "Premi Play e osserva il personaggio sfrecciare a testa in giù lungo la curva senza uscire dalla pista!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla seconda missione di Amico Motion Studio! PAUSA Avete mai sognato di far volare un personaggio con un solo gesto della mano? PAUSA Con lo strumento Traccia Percorso PAUSA il vostro dito diventa una vera bacchetta magica!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA toccate il pulsante della cometa nella barra a sinistra! PAUSA Passo due: PAUSA compare la sagoma fantasma del vostro personaggio! PAUSA Passo tre: PAUSA trascinatela sullo schermo disegnando salite, discese e curve spettacolari! PAUSA Passo quattro: PAUSA una scia dorata tratteggiata segna la rotta del volo tra le stelle!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA scegliete se viaggiare lenti come una tartaruga o scattare veloci come un ghepardo! PAUSA Passo sei: PAUSA premete il tasto Play e ammirate il volo a tutto schermo! PAUSA Provate la sfida dell'onda supersonica! PAUSA Buona rotta a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Traccia con il dito la rotta nel cielo e fai volare il tuo personaggio lungo la pista!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt003.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "La Fisica a Molle: Fai Rimbalzare il Personaggio come Tennis, Gelatina, Spugna o Pietra!",
    "titleTeacher": "Simulazione Dinamica dei Materiali (Risolutore Runge-Kutta RK4 a 60 FPS), Costanti di Rigidità Molla (k), Smorzamento Viscoso (c), Massa (m), Deformazione Elastica Squash & Stretch e Collisione con il Suolo",
    "goalChild": "Assegna materiali fisici reali ai disegni per farli rimbalzare, tremolare o cadere con forza!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Di Cosa è Fatto?",
        "textChild": "Un sasso cade secco, una palla rimbalza e una mollica è soffice: dai una materia al disegno!",
        "screenDesc": "Schermata dell'Ispettore Fisico con le quattro grandi tessere dei materiali evidenziate in giallo.",
        "teacherNoteAdult": "Integrazione del modulo numerico springPhysics.js; simula comportamenti dinamici realistici senza keyframe manuali.",
        "screenshotRef": "tutorials-data/screenshots/mt003.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata dell'Ispettore Fisico con le quattro grandi tessere dei materiali evidenziate in giallo."
        }
      },
      {
        "stepNumber": 2,
        "title": "I 4 Materiali Tattili",
        "textChild": "Scegli Palla da Tennis per i rimbalzi, Gelatina per tremolare, Spugna morbida o Pietra pesante!",
        "screenDesc": "Quattro card con icone BeOS: 🎾 Tennis, 🍮 Gelatina, 🧽 Spugna, 🪨 Pietra.",
        "teacherNoteAdult": "Preset fisici preconfigurati: Tennis (k: 180, c: 12), Gelatina (k: 240, c: 6), Spugna (k: 90, c: 24), Pietra (k: 400, c: 50).",
        "screenshotRef": "tutorials-data/screenshots/mt003.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Quattro card con icone BeOS: 🎾 Tennis, 🍮 Gelatina, 🧽 Spugna, 🪨 Pietra."
        }
      },
      {
        "stepNumber": 3,
        "title": "Assegna con un Clic",
        "textChild": "Clicca sulla tessera della Palla da Tennis: il personaggio riceve all'istante l'anima della gomma!",
        "screenDesc": "Card Tennis selezionata con bordo dorato in rilievo e badge di conferma attiva sull'attore.",
        "teacherNoteAdult": "Iniezione dei parametri fisici nell'istanza reattiva dell'attore; aggiornamento del modello cinematico.",
        "screenshotRef": "tutorials-data/screenshots/mt003.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Card Tennis selezionata con bordo dorato in rilievo e badge di conferma attiva sull'attore."
        }
      },
      {
        "stepNumber": 4,
        "title": "Alza e Lascia Cadere",
        "textChild": "Afferra il personaggio col mouse, portalo in alto e lascialo andare: guarda la caduta!",
        "screenDesc": "Attore trascinato in cima allo Stage che precipita verso il piano di collisione inferiore.",
        "teacherNoteAdult": "Attivazione del solutore RK4 a 60 fps con gravità accelerata e rilevamento del suolo (floor collision).",
        "screenshotRef": "tutorials-data/screenshots/mt003.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Attore trascinato in cima allo Stage che precipita verso il piano di collisione inferiore."
        }
      },
      {
        "stepNumber": 5,
        "title": "Squash & Stretch",
        "textChild": "Quando tocca terra, si schiaccia come una frittella e poi si allunga tornando su!",
        "screenDesc": "Dettaglio dell'impatto a terra: compressione asimmetrica sull'asse Y ed espansione compensativa sull'asse X.",
        "teacherNoteAdult": "Applicazione del principio fondamentale dell'animazione Squash & Stretch a volume costante (scaleX * scaleY = 1).",
        "screenshotRef": "tutorials-data/screenshots/mt003.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio dell'impatto a terra: compressione asimmetrica sull'asse Y ed espansione compensativa sull'asse X."
        }
      },
      {
        "stepNumber": 6,
        "title": "Prova la Gelatina",
        "textChild": "Cambia materiale toccando Gelatina: il pupazzo molleggerà e vibrerà facendo ridere tutti!",
        "screenDesc": "Il personaggio tocca terra e continua a oscillare morbidamente a destra e a sinistra prima di fermarsi.",
        "teacherNoteAdult": "Sotto-smorzamento (underdamped spring): genera oscillazioni residue visibili altamente espressive e comiche.",
        "screenshotRef": "tutorials-data/screenshots/mt003.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il personaggio tocca terra e continua a oscillare morbidamente a destra e a sinistra prima di fermarsi."
        }
      }
    ],
    "beosTip": "Assegna la Gelatina e dai una spinta diagonale: il personaggio molleggerà buffo contro ogni parete che tocca!",
    "flashChallenge": [
      "Assegna il materiale Pietra al personaggio e fallo cadere per sentire il tonfo secco a terra.",
      "Commuta sulla Palla da Tennis e conta quanti rimbalzi compie prima di fermarsi.",
      "Seleziona la Gelatina e divertiti a guardare come trema dopo essere atterrato sul pavimento!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla terza missione di Amico Motion Studio! PAUSA Oggi diventiamo scienziati pazzi della fisica dei cartoni animati! PAUSA Avete mai visto un sasso rimbalzare come un palloncino? PAUSA Certo che no!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA decidiamo di cosa sono fatti i nostri personaggi! PAUSA Passo due: PAUSA guardate le quattro consistenze: PAUSA palla da tennis scattante, gelatina tremolante, PAUSA spugna soffice o pietra pesante! PAUSA Passo tre: PAUSA fate clic sulla palla da tennis! PAUSA Passo quattro: PAUSA alzate il personaggio in alto e lasciatelo cadere!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA guardate come si schiaccia sul pavimento e schizza verso il cielo! PAUSA Passo sei: PAUSA provate la gelatina per vederlo vibrare come un budino ballerino! PAUSA Risolvete la sfida dei tre materiali! PAUSA Buoni rimbalzi a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Assegna materiali fisici reali ai disegni per farli rimbalzare, tremolare o cadere con forza!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt004.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "Il Tavolo dei Cartoni: Anima con la Carta da Lucido (Onion Skin)!",
    "titleTeacher": "Animazione Tradizionale Frame-by-Frame Vettoriale/Raster, Modulo FrameByFrameModal.vue, DopeSheet ed Esposizione dei Fotogrammi (Hold Ticks a 6, 12 e 24 fps), Onion Skinning Cromatico (Buccia di Cipolla)",
    "goalChild": "Disegna cartoni animati veri fotogramma per fotogramma usando la carta da lucido per non sbagliare!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Tavolo dei Cartoni",
        "textChild": "Clicca sulla linguetta ambra Frame by Frame: ecco il tavolo luminoso dei grandi disegnatori!",
        "screenDesc": "Barra superiore di Motion con linguetta attiva 🎞️ FRAME BY FRAME e foglio luminoso bianco centrale.",
        "teacherNoteAdult": "Apertura del modulo FrameByFrameModal.vue; isola l'ambiente di disegno tradizionale a strati trasparenti.",
        "screenshotRef": "tutorials-data/screenshots/mt004.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore di Motion con linguetta attiva 🎞️ FRAME BY FRAME e foglio luminoso bianco centrale."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Pellicola in Basso",
        "textChild": "Guarda in basso: c'è la striscia con i quadratini della pellicola del film numerati in fila.",
        "screenDesc": "Timeline inferiore DopeSheet con caselle dei fotogrammi (F1, F2, F3...) e cursore rosso di testina.",
        "teacherNoteAdult": "Struttura a fotogrammi discreti; consente la gestione del timing tramite parametro holdTicks per fotogramma.",
        "screenshotRef": "tutorials-data/screenshots/mt004.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Timeline inferiore DopeSheet con caselle dei fotogrammi (F1, F2, F3...) e cursore rosso di testina."
        }
      },
      {
        "stepNumber": 3,
        "title": "Disegna la Prima Posa",
        "textChild": "Sul foglio bianco disegna il tuo personaggio fermo con le braccia stese lungo i fianchi.",
        "screenDesc": "Canvas di disegno con un omino stilizzato disegnato con tratto nero nitido al fotogramma 1.",
        "teacherNoteAdult": "Acquisizione del primo keyframe vettoriale/raster salvato nell'array fbfFrames0.",
        "screenshotRef": "tutorials-data/screenshots/mt004.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Canvas di disegno con un omino stilizzato disegnato con tratto nero nitido al fotogramma 1."
        }
      },
      {
        "stepNumber": 4,
        "title": "Nuovo Fotogramma (+)",
        "textChild": "Clicca sul tasto Nuovo Fotogramma: ecco un foglio pulito per disegnare la seconda mossa!",
        "screenDesc": "Pulsante BeOS in rilievo ➕ Nuovo Fotogramma premuto con avanzamento della testina al riquadro F2.",
        "teacherNoteAdult": "Inserimento di una nuova cella di animazione con duplicazione opzionale o canvas vergine inizializzato.",
        "screenshotRef": "tutorials-data/screenshots/mt004.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante BeOS in rilievo ➕ Nuovo Fotogramma premuto con avanzamento della testina al riquadro F2."
        }
      },
      {
        "stepNumber": 5,
        "title": "La Carta da Lucido",
        "textChild": "Sul foglio compare un'ombra rossa del disegno prima: ricalcalo alzando un pochino le braccia!",
        "screenDesc": "Ombra semitrasparente rossa del fotogramma 1 visibile sotto al nuovo disegno tracciato in nero.",
        "teacherNoteAdult": "Onion Skinning retroattivo a codice cromatico (rosso per il fotogramma precedente, verde per il successivo).",
        "screenshotRef": "tutorials-data/screenshots/mt004.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Ombra semitrasparente rossa del fotogramma 1 visibile sotto al nuovo disegno tracciato in nero."
        }
      },
      {
        "stepNumber": 6,
        "title": "Premi Play: Prende Vita!",
        "textChild": "Premi il triangolo verde Play: i disegni scorrono veloci e l'omino saluta come per magia!",
        "screenDesc": "Animazione riprodotta a 12 fps con il personaggio che muove le braccia fluidamente in loop continuo.",
        "teacherNoteAdult": "Riproduzione temporizzata con requestAnimationFrame; collaudo della cadenza cinetica a 12 o 24 fps.",
        "screenshotRef": "tutorials-data/screenshots/mt004.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Animazione riprodotta a 12 fps con il personaggio che muove le braccia fluidamente in loop continuo."
        }
      }
    ],
    "beosTip": "Disegna 4 fotogrammi in fila e accendi il tasto Loop: il personaggio continuerà a correre o ballare all'infinito!",
    "flashChallenge": [
      "Disegna una pallina in cima al foglio nel fotogramma 1.",
      "Aggiungi tre fotogrammi usando la buccia di cipolla per disegnarla sempre più vicina a terra.",
      "Premi Play e ammira la pallina cadere fluida come in un vero cartone animato!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quarta missione di Amico Motion Studio! PAUSA Oggi scopriamo il segreto più antico del cinema: PAUSA il disegno fotogramma per fotogramma! PAUSA Avete presente la carta da lucido dei grandi animatori? PAUSA Si chiama Buccia di Cipolla!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA entrate nel tavolo luminoso di Frame by Frame! PAUSA Passo due: PAUSA guardate in basso la pellicola con le caselle dei fotogrammi! PAUSA Passo tre: PAUSA disegnate la prima posa del vostro personaggio! PAUSA Passo quattro: PAUSA premete il tasto Più per aprire il secondo foglio pulito!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA ecco la carta da lucido rossa: PAUSA vi mostra dove si trovava il disegno un secondo prima, PAUSA così potete spostare le braccia senza sbagliare le misure! PAUSA Passo sei: PAUSA tocco su Play: ed ecco il vostro cartone muoversi per davvero! PAUSA Buona animazione a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Disegna cartoni animati veri fotogramma per fotogramma usando la carta da lucido per non sbagliare!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt005.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "I Burattini con lo Snodo: Piazza lo Spillo e Gira il Braccio!",
    "titleTeacher": "Cinematica Diretta Semplificata (Cut-out Rigging 2D), Gestione del Centroide/Pivot Point (framePivotRig.js), Vincolo Gerarchico Genitore-Figlio e Rotazione Vettoriale Senza Ridisegno",
    "goalChild": "Costruisci marionette con braccia e gambe snodate piantando spilli magici per farle muovere!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Marionetta a Pezzi",
        "textChild": "Non hai tempo di ridisegnare tutto l'omino? Creiamo una marionetta con le giunture snodate!",
        "screenDesc": "Schermata di lavoro con personaggio scomposto in parti autonome (busto, braccio, avambraccio).",
        "teacherNoteAdult": "Concetto di animazione cut-out; separazione anatomica degli arti per consentire trasformazioni affini indipendenti.",
        "screenshotRef": "tutorials-data/screenshots/mt005.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di lavoro con personaggio scomposto in parti autonome (busto, braccio, avambraccio)."
        }
      },
      {
        "stepNumber": 2,
        "title": "Disegna Parti Separate",
        "textChild": "Disegna il corpo sul primo foglio e il braccio sul secondo foglio trasparente.",
        "screenDesc": "Pannello parti con il livello Busto e il livello Braccio posizionati uno accanto all'altro.",
        "teacherNoteAdult": "Isolamento delle geometrie su sub-layer dedicati; preserva i pixel dei contorni durante le rotazioni.",
        "screenshotRef": "tutorials-data/screenshots/mt005.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pannello parti con il livello Busto e il livello Braccio posizionati uno accanto all'altro."
        }
      },
      {
        "stepNumber": 3,
        "title": "Prendi lo Spillo Perno",
        "textChild": "Clicca sullo strumento con lo spillo giallo Punto di Perno per creare lo snodo magico!",
        "screenDesc": "Barra strumenti con evidenziatore giallo sul pulsante BeOS 📍 Punto di Perno / Pivot.",
        "teacherNoteAdult": "Attivazione del controller framePivotRig.js; permette il riposizionamento del centro di rotazione (origin point).",
        "screenshotRef": "tutorials-data/screenshots/mt005.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra strumenti con evidenziatore giallo sul pulsante BeOS 📍 Punto di Perno / Pivot."
        }
      },
      {
        "stepNumber": 4,
        "title": "Pianta lo Spillo",
        "textChild": "Metti lo spillo giallo esattamente sulla spalla, dove il braccio si attacca al corpo.",
        "screenDesc": "Spillo giallo con cerchietto bersaglio collocato all'incrocio tra la spalla e l'attaccatura del braccio.",
        "teacherNoteAdult": "Assegnazione delle coordinate pivotX e pivotY; il punto diventa l'ancora fissa per la matrice di rotazione.",
        "screenshotRef": "tutorials-data/screenshots/mt005.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Spillo giallo con cerchietto bersaglio collocato all'incrocio tra la spalla e l'attaccatura del braccio."
        }
      },
      {
        "stepNumber": 5,
        "title": "Gira la Mano",
        "textChild": "Afferra la mano col mouse e ruota: il braccio gira perfetto attorno alla spalla senza staccarsi!",
        "screenDesc": "Maniglia circolare di rotazione attorno al braccio che compie un arco di 45 gradi attorno al perno.",
        "teacherNoteAdult": "Rotazione angolare 2D (transform: rotate(deg)) calcolata sull'angolo del puntatore rispetto al pivot.",
        "screenshotRef": "tutorials-data/screenshots/mt005.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Maniglia circolare di rotazione attorno al braccio che compie un arco di 45 gradi attorno al perno."
        }
      },
      {
        "stepNumber": 6,
        "title": "Fai Salutare in 1 Minuto",
        "textChild": "Braccio in alto al fotogramma 1 e in basso al fotogramma 2: ecco un saluto perfetto in 60 secondi!",
        "screenDesc": "Sequenza a due pose riprodotta a video con il braccio che oscilla ritmicamente salutando la classe.",
        "teacherNoteAdult": "Interpolazione automatica tra pose chiave (keyframe tweening) senza necessità di ridisegno manuale del frame.",
        "screenshotRef": "tutorials-data/screenshots/mt005.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Sequenza a due pose riprodotta a video con il braccio che oscilla ritmicamente salutando la classe."
        }
      }
    ],
    "beosTip": "Metti lo spillo al centro delle ruote di una bicicletta o di un'auto: gireranno all'infinito senza mai sbandare!",
    "flashChallenge": [
      "Disegna un corpo e una testa separata su due fogli diversi.",
      "Pianta lo spillo del perno al centro del collo.",
      "Ruota la testa a destra e a sinistra per far dire di no al tuo personaggio in modo simpatico!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quinta missione di Amico Motion Studio! PAUSA Chi ha detto che per fare un cartone animato bisogna ridisegnare tutto mille volte? PAUSA Oggi costruiamo una splendida marionetta digitale!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA scomponiamo il personaggio in parti snodate come un burattino di legno! PAUSA Passo due: PAUSA disegnate il corpo e il braccio su due fogli separati! PAUSA Passo tre: PAUSA prendete lo spillo magico del perno! PAUSA Passo quattro: PAUSA piantatelo esattamente sulla spalla del vostro pupazzo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA afferrate la mano e ruotatela: PAUSA il braccio gira docile senza staccarsi mai dal corpo! PAUSA Passo sei: PAUSA braccio in alto, braccio in basso... PAUSA ed ecco un saluto perfetto realizzato in un minuto solo! PAUSA Buon divertimento con le marionette digitali!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Costruisci marionette con braccia e gambe snodate piantando spilli magici per farle muovere!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt006.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "Fai Parlare la Bocca del Tuo Personaggio a Tempo con la Tua Voce!",
    "titleTeacher": "Sincronizzazione Labiale Procedurale (Lip-Sync Audio-Driven via frameAudioLipSync.js), Analisi Spettrale dell'Inviluppo su AudioBuffer, Mappatura Automatica delle Forme Labiali (LIPSYNC_MOUTH_SHAPES) e Rigenerazione Vettoriale",
    "goalChild": "Collega la tua registrazione di voce al personaggio e guarda la bocca aprirsi a tempo da sola!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Pupazzo Vuole Parlare",
        "textChild": "Hai registrato una voce in Sound Studio? Facciamo muovere le labbra a tempo con le parole!",
        "screenDesc": "Schermata con il viso del personaggio pronto e riquadro audio in attesa di collegamento.",
        "teacherNoteAdult": "Integrazione inter-modulo; recupera la traccia vocale registrata in Sound Studio per l'analisi acustica.",
        "screenshotRef": "tutorials-data/screenshots/mt006.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con il viso del personaggio pronto e riquadro audio in attesa di collegamento."
        }
      },
      {
        "stepNumber": 2,
        "title": "Tasto Collega Voce",
        "textChild": "Nel modulo dei cartoni clicca sul pulsante col microfono giallo Collega Voce!",
        "screenDesc": "Barra degli strumenti con riquadro giallo sul pulsante BeOS 🎙️ Collega Voce.",
        "teacherNoteAdult": "Invocazione del modulo frameAudioLipSync.js; decodifica del buffer audio WAV PCM campionato a 44.1 kHz.",
        "screenshotRef": "tutorials-data/screenshots/mt006.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra degli strumenti con riquadro giallo sul pulsante BeOS 🎙️ Collega Voce."
        }
      },
      {
        "stepNumber": 3,
        "title": "L'Onda Viola sullo Schermo",
        "textChild": "Seleziona la tua voce: sopra i disegni compare una corsia viola con le onde sonore delle parole!",
        "screenDesc": "Timeline con traccia audio visualizzata come forma d'onda viola con picchi di volume e pause.",
        "teacherNoteAdult": "Rappresentazione visiva dell'inviluppo RMS; mostra all'alunno i momenti di emissione sonora e le pause di respiro.",
        "screenshotRef": "tutorials-data/screenshots/mt006.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Timeline con traccia audio visualizzata come forma d'onda viola con picchi di volume e pause."
        }
      },
      {
        "stepNumber": 4,
        "title": "Disegna le Due Bocche",
        "textChild": "Disegna la bocca chiusa (un trattino) e la bocca aperta (un bel cerchio a O).",
        "screenDesc": "Riquadro con due tessere di forma labiale: ➖ Bocca Chiusa e ⭕ Bocca Aperta.",
        "teacherNoteAdult": "Definizione dei visemi primari; associazione delle geometrie vettoriali agli stati di silenzio e parlato.",
        "screenshotRef": "tutorials-data/screenshots/mt006.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Riquadro con due tessere di forma labiale: ➖ Bocca Chiusa e ⭕ Bocca Aperta."
        }
      },
      {
        "stepNumber": 5,
        "title": "Tasto Sincronizza (LipSync)",
        "textChild": "Clicca sul tasto con il fulmine LipSync: il computer ascolta e collega le parole alle labbra!",
        "screenDesc": "Pulsante azzurro ⚡ Sincronizza Bocca (LipSync) premuto con barra di elaborazione rapida.",
        "teacherNoteAdult": "Calcolo dell'inviluppo di ampiezza con soglia adattiva; mappa automaticamente i frame audio sui visemi.",
        "screenshotRef": "tutorials-data/screenshots/mt006.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante azzurro ⚡ Sincronizza Bocca (LipSync) premuto con barra di elaborazione rapida."
        }
      },
      {
        "stepNumber": 6,
        "title": "Premi Play: Parla Davvero!",
        "textChild": "Premi Play: il mostriciattolo parla aprendo e chiudendo la bocca a ritmo perfetto con te!",
        "screenDesc": "Il personaggio parla a video con perfetta corrispondenza tra emissione della voce e movimento delle labbra.",
        "teacherNoteAdult": "Esecuzione sincronizzata a 60 fps; validazione dell'esperienza audiovisiva coerente per i lettori.",
        "screenshotRef": "tutorials-data/screenshots/mt006.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il personaggio parla a video con perfetta corrispondenza tra emissione della voce e movimento delle labbra."
        }
      }
    ],
    "beosTip": "Disegna tre bocche diverse (chiusa, sorriso stretto e grande O): il parlato sembrerà ancora più fluido e vero!",
    "flashChallenge": [
      "Registra una risata buffa («Ah ah ah!») dentro Sound Studio.",
      "Carica la traccia in Motion e assegna le due bocche chiusa e aperta.",
      "Premi il tasto LipSync e guarda il personaggio sganasciarsi dalle risate a tempo perfetto!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla sesta missione di Amico Motion Studio! PAUSA Oggi facciamo una magia straordinaria: PAUSA insegniamo al nostro personaggio a parlare proprio con la nostra voce! PAUSA Niente calcoli difficili: PAUSA fa tutto il nostro amico computer!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA prendiamo la voce registrata poco fa in Sound Studio! PAUSA Passo due: PAUSA toccate il pulsante con il microfono Collega Voce! PAUSA Passo tre: PAUSA ecco apparire la forma d'onda viola con i suoni delle vostre parole! PAUSA Passo quattro: PAUSA disegnate una bocca chiusa e una bella bocca aperta a cerchio!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA premete il tasto del fulmine Sincronizza LipSync! PAUSA Passo sei: PAUSA schiacciate Play: PAUSA la bocca si apre e si chiude a tempo perfetto con la vostra voce, PAUSA proprio come nei cartoni della televisione! PAUSA Provate la sfida della risata! PAUSA Buon cinema parlante!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Collega la tua registrazione di voce al personaggio e guarda la bocca aprirsi a tempo da sola!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt007.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "Il Palco della Regia: Diventa il Direttore del Film e Muovi Tanti Attori Insieme sulla Pista!",
    "titleTeacher": "Director Workspace a 3 Livelli Gerarchici (directorLevel: 'project' | 'scene' | 'object'), Timeline Multi-Traccia a Corsie Parallele per Attori, Taglio Clip al Playhead (splitActorAtPlayhead) e Auto-Fit Dinamico della Durata di Scena",
    "goalChild": "Dirigi tutti i personaggi della scena decidendo chi entra prima e chi dopo come un vero regista!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Cabina del Regista",
        "textChild": "Clicca sulla scheda Regia Scena: ecco il teatro con tutti gli attori della pagina insieme!",
        "screenDesc": "Finestra di Motion con linguetta blu scuro attiva 🎬 REGIA SCENA e stage panoramico con più personaggi.",
        "teacherNoteAdult": "Attivazione del Director Workspace di livello Scena; visualizza l'insieme degli attori per il coordinamento corale.",
        "screenshotRef": "tutorials-data/screenshots/mt007.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di Motion con linguetta blu scuro attiva 🎬 REGIA SCENA e stage panoramico con più personaggi."
        }
      },
      {
        "stepNumber": 2,
        "title": "Le Corsie dei Personaggi",
        "textChild": "In basso trovi le corsie colorate: una per il Cavaliere, una per il Draghetto e una per il Sole!",
        "screenDesc": "Timeline multitraccia orizzontale con barre colorate parallele etichettate col nome di ogni attore.",
        "teacherNoteAdult": "Rappresentazione a corsie parallele non sovrapposte; garantisce il controllo visivo degli intervalli di attività.",
        "screenshotRef": "tutorials-data/screenshots/mt007.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Timeline multitraccia orizzontale con barre colorate parallele etichettate col nome di ogni attore."
        }
      },
      {
        "stepNumber": 3,
        "title": "Chi Entra Prima?",
        "textChild": "Sposta la barra del Draghetto a destra: il Cavaliere entra subito, il Drago arriva dopo tre secondi!",
        "screenDesc": "Clip temporale del Draghetto trascinata in avanti sull'asse dei secondi con indicatore numerico 3.0s.",
        "teacherNoteAdult": "Sfasamento temporale dell'avvio (startTimeMs); introduce il concetto di sincronizzazione e contrappunto scenico.",
        "screenshotRef": "tutorials-data/screenshots/mt007.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Clip temporale del Draghetto trascinata in avanti sull'asse dei secondi con indicatore numerico 3.0s."
        }
      },
      {
        "stepNumber": 4,
        "title": "Allunga le Strisce",
        "textChild": "Tira i bordi delle barre per decidere se l'attore deve restare a lungo o sparire in fretta.",
        "screenDesc": "Cursore a doppia freccia orizzontale che espande la barra di un personaggio da 2 a 5 secondi.",
        "teacherNoteAdult": "Regolazione della durata scenica (durationMs); calcolo dinamico dell'ingresso e dell'uscita dal viewport.",
        "screenshotRef": "tutorials-data/screenshots/mt007.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a doppia freccia orizzontale che espande la barra di un personaggio da 2 a 5 secondi."
        }
      },
      {
        "stepNumber": 5,
        "title": "Forbici per Tagliare",
        "textChild": "Vuoi che il drago cambi volo a metà? Metti la riga rossa al secondo 4 e premi le forbicine!",
        "screenDesc": "Playhead rosso posizionato sul secondo 4 con riquadro giallo sul comando ✂️ Taglia Clip.",
        "teacherNoteAdult": "Funzione splitActorAtPlayhead; divide la traccia in due sub-clip indipendenti con parametri di moto differenti.",
        "screenshotRef": "tutorials-data/screenshots/mt007.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Playhead rosso posizionato sul secondo 4 con riquadro giallo sul comando ✂️ Taglia Clip."
        }
      },
      {
        "stepNumber": 6,
        "title": "Durata Automatica",
        "textChild": "La scena si allarga da sola per accogliere tutti i movimenti e la musica senza tagliare nessuno!",
        "screenDesc": "Timeline che adatta automaticamente i margini estremi con etichetta verde Auto-Fit: Scena Perfetta.",
        "teacherNoteAdult": "Calcolo automatico della durata complessiva basata sul massimo temporale max(actorEndMs, audioEndMs).",
        "screenshotRef": "tutorials-data/screenshots/mt007.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Timeline che adatta automaticamente i margini estremi con etichetta verde Auto-Fit: Scena Perfetta."
        }
      }
    ],
    "beosTip": "Clicca sull'icona dell'Occhietto accanto a un attore per nasconderlo un attimo e concentrarti sugli altri!",
    "flashChallenge": [
      "Metti due personaggi sulla scena nella scheda Regia Scena.",
      "Fai partire il primo al secondo 0 e sposta il secondo in modo che entri al secondo 3.",
      "Premi Play ed esclama «Azione!» per goderti l'ingresso trionfale in sequenza!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla settima missione di Amico Motion Studio! PAUSA Oggi ci sediamo sulla poltrona più importante di Hollywood: PAUSA la sedia del grande Regista! PAUSA Quando sul palco ci sono tanti attori insieme, PAUSA bisogna decidere chi entra per primo e chi aspetta dietro le quinte!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA cliccate sulla scheda Regia Scena! PAUSA Passo due: PAUSA guardate in basso le corsie colorate: PAUSA ogni personaggio ha la sua pista personale! PAUSA Passo tre: PAUSA spostate la barra del draghetto a destra per farlo arrivare dopo il cavaliere! PAUSA Passo quattro: PAUSA allungate o accorciate le barre tirando i bordi laterali!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA usate le forbicine per tagliare una scena a metà e cambiare ritmo al film! PAUSA Passo sei: PAUSA la durata si adatta da sola per non lasciare fuori nessun rumore o salto! PAUSA Motore... PAUSA ciak, azione! PAUSA Buona regia a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Dirigi tutti i personaggi della scena decidendo chi entra prima e chi dopo come un vero regista!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt008.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "Le 49 Transizioni Magiche: Volta Pagina come nei Film con Tendine, Sfumature e il Morphing!",
    "titleTeacher": "Motore di Transizione di Scena DeckCraft (pageTransitionEngine.js), Catalogo di 49 Shader/Effetti Compositi su Layer Outgoing/Incoming, Trasformazione Morfica Dinamica (Shape Morphing) ed Esecuzione Hardware Accelerated WAAPI/WebGL",
    "goalChild": "Scegli effetti cinematografici spettacolari per voltare pagina con onde, cubi 3D e forme magiche!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Cambio Scena",
        "textChild": "Come passa la tua storia dal giorno alla notte nella grotta buia? Con una transizione da film!",
        "screenDesc": "Schermata con Pagina 1 e Pagina 2 affiancate con freccia centrale di transizione.",
        "teacherNoteAdult": "Concetto di punteggiatura cinematografica; passaggio dallo stacco netto (cut) alla dissolvenza semantica.",
        "screenshotRef": "tutorials-data/screenshots/mt008.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con Pagina 1 e Pagina 2 affiancate con freccia centrale di transizione."
        }
      },
      {
        "stepNumber": 2,
        "title": "Apri le 49 Transizioni",
        "textChild": "Tocca il pulsante con i due fogli incrociati: ecco la scatola con 49 effetti cinematografici!",
        "screenDesc": "Barra delle proprietà di scena con riquadro giallo su 🔀 Transizioni Scena (49).",
        "teacherNoteAdult": "Apertura del catalogo integrato in pageTransitionEngine.js; organizzato in categorie (Fade, Slide, 3D, Special, Morph).",
        "screenshotRef": "tutorials-data/screenshots/mt008.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra delle proprietà di scena con riquadro giallo su 🔀 Transizioni Scena (49)."
        }
      },
      {
        "stepNumber": 3,
        "title": "Scegli il Tuo Effetto",
        "textChild": "Scegli l'Onda del mare, la Dissolvenza di fumo, il Cubo 3D rotante o il Vortice buco nero!",
        "screenDesc": "Griglia delle anteprime con tessere animate di 🌊 Onda, 🌫️ Dissolvenza, 📦 Cubo 3D, 🌀 Vortice.",
        "teacherNoteAdult": "Selezione del modello di rendering grafico; esecuzione accelerata tramite Web Animations API e WebGL.",
        "screenshotRef": "tutorials-data/screenshots/mt008.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Griglia delle anteprime con tessere animate di 🌊 Onda, 🌫️ Dissolvenza, 📦 Cubo 3D, 🌀 Vortice."
        }
      },
      {
        "stepNumber": 4,
        "title": "Il Miracolo del Morphing",
        "textChild": "Attiva il Morphing: la piccola casetta si allarga da sola e si trasforma nel grande castello!",
        "screenDesc": "La sagoma della casetta della Pagina 1 che si deforma fluidamente diventando il castello di Pagina 2.",
        "teacherNoteAdult": "Interpolazione morfica tra tracciati vettoriali con corrispondenza automatica dei punti di Bézier.",
        "screenshotRef": "tutorials-data/screenshots/mt008.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "La sagoma della casetta della Pagina 1 che si deforma fluidamente diventando il castello di Pagina 2."
        }
      },
      {
        "stepNumber": 5,
        "title": "Regola la Durata",
        "textChild": "Scegli se fare il cambio in un battito di ciglia veloce o lento e misterioso come nei film!",
        "screenDesc": "Cursore del tempo con opzioni rapide: Veloce 300ms, Normale 600ms, Lento 1200ms.",
        "teacherNoteAdult": "Configurazione di transitionDuration; calibrazione dei tempi percettivi per garantire comfort visivo UDL.",
        "screenshotRef": "tutorials-data/screenshots/mt008.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore del tempo con opzioni rapide: Veloce 300ms, Normale 600ms, Lento 1200ms."
        }
      },
      {
        "stepNumber": 6,
        "title": "Collauda il Salto",
        "textChild": "Clicca su Collauda Salto: guarda lo schermo trasformarsi con una bellezza impeccabile a 60 fps!",
        "screenDesc": "Anteprima a schermo intero della transizione in esecuzione fluida tra le due schermate.",
        "teacherNoteAdult": "Verifica prestazionale del frame-rate; garantisce assenza di microscatti su tablet e PC scolastici.",
        "screenshotRef": "tutorials-data/screenshots/mt008.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Anteprima a schermo intero della transizione in esecuzione fluida tra le due schermate."
        }
      }
    ],
    "beosTip": "Nelle scene di mistero usa l'effetto Iris a cerchio: lo schermo si restringerà attorno agli occhi prima del buio!",
    "flashChallenge": [
      "Apri il catalogo delle 49 transizioni per il passaggio tra due pagine.",
      "Seleziona l'effetto Cubo 3D rotante e imposta la durata su Lento.",
      "Premi Collauda Salto e ammira l'intera pagina ruotare come una scatola magica!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti all'ottava missione di Amico Motion Studio! PAUSA Avete presente al cinema quando finisce una scena PAUSA e si passa a un altro mondo? PAUSA Non c'è mai uno stacco nero improvviso: PAUSA c'è una transizione magica!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA rendiamo indimenticabile il momento in cui si volta pagina! PAUSA Passo due: PAUSA aprite la scatola speciale con quarantanove transizioni da sogno! PAUSA Passo tre: PAUSA scegliete tra onde marine, cubi tridimensionali rotanti o vortici galattici! PAUSA Passo quattro: PAUSA con la magia del Morphing, una casetta si trasforma da sola in un castello!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA scegliete se fare il cambio veloce come un lampo o lento e misterioso! PAUSA Passo sei: PAUSA toccate Collauda Salto e godetevi lo spettacolo a sessanta fotogrammi al secondo! PAUSA Provate la sfida del Cubo magico! PAUSA Buon cinema a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Scegli effetti cinematografici spettacolari per voltare pagina con onde, cubi 3D e forme magiche!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt009.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "La Scatola dei Trucchi: Salva e Riusa le Tue Mosse Preferite in Tutti i Libri!",
    "titleTeacher": "Libreria Frammenti Oggetto/Movimento (.amico-obj.json), Esportazione Parametrica Atomica, Preservazione dello Stack Azioni Preesistenti (actions) e Importazione Cross-Project",
    "goalChild": "Salva i salti e le mosse più belle nella tua scatola dei trucchi per riusarli in tutte le storie!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Mossa Perfetta",
        "textChild": "Hai creato un salto perfetto con rimbalzo a molla ed effetti sonori? Mettilo al sicuro!",
        "screenDesc": "Schermata con personaggio animato e animazione completata pronta per il salvataggio.",
        "teacherNoteAdult": "Concetto di frammento riusabile (prefab asset); valorizza il lavoro certosino evitando duplicazioni faticose.",
        "screenshotRef": "tutorials-data/screenshots/mt009.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con personaggio animato e animazione completata pronta per il salvataggio."
        }
      },
      {
        "stepNumber": 2,
        "title": "Apri la Libreria",
        "textChild": "Nella colonna a sinistra clicca sulla linguetta con il bauletto dorato Libreria Trucchi!",
        "screenDesc": "Dock sinistro con evidenziazione sulla scheda 🧰 LIBRERIA / PREFAB.",
        "teacherNoteAdult": "Apertura del servizio motionFragmentLibraryService.js; gestisce la collezione dei preset salvati localmente.",
        "screenshotRef": "tutorials-data/screenshots/mt009.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dock sinistro con evidenziazione sulla scheda 🧰 LIBRERIA / PREFAB."
        }
      },
      {
        "stepNumber": 3,
        "title": "Salva come Trucco",
        "textChild": "Clicca sul pulsante Salva come Frammento e scrivi il nome della mossa, come «SuperSalto»!",
        "screenDesc": "Finestra di dialogo BeOS con campo testo per il nome del trucco e tasto Salva evidenziato in giallo.",
        "teacherNoteAdult": "Serializzazione atomica in formato.amico-obj.json contenente curve, parametri fisici ed eventi sonori.",
        "screenshotRef": "tutorials-data/screenshots/mt009.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di dialogo BeOS con campo testo per il nome del trucco e tasto Salva evidenziato in giallo."
        }
      },
      {
        "stepNumber": 4,
        "title": "Il Trucco nel Baule",
        "textChild": "Ecco comparire la tessera col nome del tuo salto dentro la scatola degli attrezzi pronta all'uso!",
        "screenDesc": "Nuova icona aggiunta nella griglia della libreria con miniatura animata in anteprima ciclica.",
        "teacherNoteAdult": "Registrazione nel catalogo locale con generazione automatica della thumbnail vettoriale.",
        "screenshotRef": "tutorials-data/screenshots/mt009.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Nuova icona aggiunta nella griglia della libreria con miniatura animata in anteprima ciclica."
        }
      },
      {
        "stepNumber": 5,
        "title": "Trascina su Altri",
        "textChild": "Apri un'altra storia con un robottino: prendi il trucco SuperSalto e trascinalo sopra di lui!",
        "screenDesc": "Cursore che trascina l'icona del frammento dalla libreria rilasciandola sopra un nuovo personaggio.",
        "teacherNoteAdult": "Operazione di drag-and-drop con binding non distruttivo; applica lo stack cinematico preservando la grafica target.",
        "screenshotRef": "tutorials-data/screenshots/mt009.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore che trascina l'icona del frammento dalla libreria rilasciandola sopra un nuovo personaggio."
        }
      },
      {
        "stepNumber": 6,
        "title": "Salta Uguale!",
        "textChild": "Clack! Il robottino acquisisce all'istante lo stesso salto elastico del gattino senza rifare nulla!",
        "screenDesc": "Il nuovo personaggio che esegue immediatamente l'animazione clonata con la stessa fisica a 60 fps.",
        "teacherNoteAdult": "Risparmio di tempo produttivo e rinforzo del concetto informatico di modularità e riuso del codice.",
        "screenshotRef": "tutorials-data/screenshots/mt009.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il nuovo personaggio che esegue immediatamente l'animazione clonata con la stessa fisica a 60 fps."
        }
      }
    ],
    "beosTip": "Puoi condividere i tuoi trucchi salvati con i compagni passandogli il file.amico-obj.json su chiavetta USB!",
    "flashChallenge": [
      "Crea una mossa a molla speciale e salvala nella libreria col nome «SuperSalto».",
      "Inserisci un personaggio completamente diverso sulla scena.",
      "Trascina il trucco sul nuovo personaggio e verifica che compia lo stesso identico balzo!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla nona missione di Amico Motion Studio! PAUSA Avete presente quando inventate una mossa così bella, PAUSA così divertente e perfetta PAUSA che vorreste usarla in tutte le vostre storie? PAUSA Nel nostro studio c'è un trucco straordinario: PAUSA la Scatola dei Trucchi magica!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA non perdete tempo a rifare le cose da capo! PAUSA Passo due: PAUSA aprite il cassetto con il bauletto dorato della Libreria! PAUSA Passo tre: PAUSA cliccate su Salva come Frammento e date un bel nome al vostro trucco! PAUSA Passo quattro: PAUSA ecco la mossa al sicuro nella vostra collezione!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA domani disegnate un alieno spaziale: PAUSA afferrate il trucco salvato e trascinatelo sopra di lui! PAUSA Passo sei: PAUSA zac! L'alieno salta subito come il gattino! PAUSA Provate la sfida del SuperSalto condiviso! PAUSA Bravi animatori ingegnosi!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Salva i salti e le mosse più belle nella tua scatola dei trucchi per riusarli in tutte le storie!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mt010.01",
    "module": "amico5-motion",
    "status": "ready",
    "titleChild": "Il Tasto Azzurro Magico: Fai Volare il Tuo Cartone Animato nel Libro e Guardalo con F2!",
    "titleTeacher": "Commit Bidirezionale Dynamic Link (AMICO_ASSET_UPDATED, category: 'motions'), Generazione Fallback SVG/DataURL per Personaggi Vettoriali, Parità Runtime in Modalità Lettore F2 / HTML5 Standalone e Riapertura Contestuale Non Distruttiva",
    "goalChild": "Invia il tuo cartone animato dentro la pagina del libro e guardalo muoversi a schermo intero con F2!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Pronto per la Prima",
        "textChild": "Il volo è tracciato, la fisica rimbalza e la bocca parla: è ora di portare il cartone nel libro!",
        "screenDesc": "Schermata di Motion Studio con tutte le animazioni completate pronte per il passaggio finale.",
        "teacherNoteAdult": "Chiusura formale del ciclo produttivo cinetico; preparazione del pacchetto dati per l'authoring primario.",
        "screenshotRef": "tutorials-data/screenshots/mt010.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Motion Studio con tutte le animazioni completate pronte per il passaggio finale."
        }
      },
      {
        "stepNumber": 2,
        "title": "Guarda in Alto a Destra",
        "textChild": "Nella barra superiore a destra trovi il grande pulsante azzurro brillante: INVIA AD AMICO!",
        "screenDesc": "Barra superiore BeOS di Motion con evidenziatore giallo sul pulsante in rilievo 🔷 INVIA AD AMICO.",
        "teacherNoteAdult": "Localizzazione del comando di commit interattivo della Suite per la categoria 'motions'.",
        "screenshotRef": "tutorials-data/screenshots/mt010.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore BeOS di Motion con evidenziatore giallo sul pulsante in rilievo 🔷 INVIA AD AMICO."
        }
      },
      {
        "stepNumber": 3,
        "title": "Clicca il Tasto Azzurro",
        "textChild": "Fai clic sul tasto azzurro: Motion compila le traiettorie e le trasmette al comando centrale!",
        "screenDesc": "Notifica verde a scomparsa BeOS: «Animazione trasferita con successo al Libro Vivo!».",
        "teacherNoteAdult": "Spedizione del messaggio IPC con payload JSON contenente curve, molle, DopeSheet e fallback vettoriale.",
        "screenshotRef": "tutorials-data/screenshots/mt010.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Notifica verde a scomparsa BeOS: «Animazione trasferita con successo al Libro Vivo!»."
        }
      },
      {
        "stepNumber": 4,
        "title": "Atterra nella Pagina",
        "textChild": "Author si risveglia: sul personaggio nella pagina compare il distintivo dorato della pellicola!",
        "screenDesc": "Schermata di Amico Author con la figura arricchita dal piccolo badge cinematografico dorato.",
        "teacherNoteAdult": "Ricezione atomica in projectStore; associazione dell'attributo motion all'oggetto immagine/vettore.",
        "screenshotRef": "tutorials-data/screenshots/mt010.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Amico Author con la figura arricchita dal piccolo badge cinematografico dorato."
        }
      },
      {
        "stepNumber": 5,
        "title": "Premi F2 e Guarda il Film",
        "textChild": "Premi F2 sulla tastiera: il libro si apre a schermo intero! Tocca la figura e guardala volare a 60 fps!",
        "screenDesc": "Modalità Lettore F2 a schermo intero con il personaggio che compie l'animazione fluida al tocco.",
        "teacherNoteAdult": "Esecuzione garantita da motionRuntime.js identica tra anteprima F2 e player esportato standalone.",
        "screenshotRef": "tutorials-data/screenshots/mt010.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Modalità Lettore F2 a schermo intero con il personaggio che compie l'animazione fluida al tocco."
        }
      },
      {
        "stepNumber": 6,
        "title": "Modifica Quando Vuoi",
        "textChild": "Vuoi cambiare un salto? Fai clic destro sul personaggio nel libro e scegli Modifica con Motion!",
        "screenDesc": "Menu contestuale di Author aperto sul personaggio con evidenziata la voce 🎬 Modifica con Motion Studio.",
        "teacherNoteAdult": "Riapertura non distruttiva: reidratazione completa di curve, molle e timeline dal file sorgente.motion.json.",
        "screenshotRef": "tutorials-data/screenshots/mt010.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu contestuale di Author aperto sul personaggio con evidenziata la voce 🎬 Modifica con Motion Studio."
        }
      }
    ],
    "beosTip": "Puoi salvare il cartone animato anche come video MP4 o GIF trasparente dal menu Esporta di Motion Studio!",
    "flashChallenge": [
      "Premi il pulsante azzurro INVIA AD AMICO per trasferire l'animazione nel libro.",
      "Premi il tasto F2 della tastiera per far partire la modalità cinema a schermo intero.",
      "Fai clic sul personaggio per vederlo saltare e mostra lo spettacolo ai compagni di classe!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla decima e ultima missione di Amico Motion Studio! PAUSA Oggi compiamo il gesto più importante di tutti: PAUSA prendiamo i nostri personaggi animati, PAUSA le traiettorie di volo e i salti elastici a molla, PAUSA e li facciamo entrare per sempre nelle pagine del nostro libro illustrato!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA il cartone è pronto con salti, rimbalzi e voci! PAUSA Passo due: PAUSA guardate in alto a destra: ecco il grande pulsante azzurro brillante! PAUSA Passo tre: PAUSA un bel tocco su Invia ad Amico! PAUSA Passo quattro: PAUSA zac! Rientriamo in Author e sulla figura brilla il distintivo del cinema!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA premete il tasto magico F2 sulla tastiera PAUSA e godetevi lo spettacolo del vostro film a schermo intero! PAUSA Passo sei: PAUSA e se vorrete ritoccare una mossa, clic destro e si torna subito qui senza perdere nulla! PAUSA Siete diventati dei veri registi d'animazione! PAUSA Complimenti a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Invia il tuo cartone animato dentro la pagina del libro e guardalo muoversi a schermo intero con F2!",
      "prerequisites": [
        "Aver aperto Amico Motion Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu001.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "La Tastiera a Zero Stecche e gli Umori delle Canzoni!",
    "titleTeacher": "Inizializzazione del Motore di Sintesi Procedurale (musicSynthEngine.js), Quantizzazione Armonica di Scala (scaleQuantizer.js), Mappatura delle Emozioni (Maggiore, Minore, Pentatonica) e Prevenzione della Dissonanza",
    "goalChild": "Suona melodie perfette e intonate senza mai sbagliare una nota scegliendo l'umore della tua storia!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "L'Orchestra Senza Paura",
        "textChild": "Apri Music Studio: davanti a te c'è una tastiera colorata dove nessuno può sbagliare nota!",
        "screenDesc": "Schermata centrale di Music Studio con tastiera interattiva BeOS a 8 tasti colorati e barra superiore degli umori.",
        "teacherNoteAdult": "Inizializzazione del motore Web Audio API musicSynthEngine.js; la tastiera applica quantizzazione continua di frequenza eliminando le dissonanze.",
        "screenshotRef": "tutorials-data/screenshots/mu001.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata centrale di Music Studio con tastiera interattiva BeOS a 8 tasti colorati e barra superiore degli umori."
        }
      },
      {
        "stepNumber": 2,
        "title": "Zero Stecche per Tutti",
        "textChild": "Qualsiasi tasto premi, il computer corregge la nota al volo facendola suonare intonatissima!",
        "screenDesc": "Tasto premuto con comparsa di una stellina dorata e indicazione della nota quantizzata nel pentagramma virtuale.",
        "teacherNoteAdult": "Intervento a runtime di scaleQuantizer.js: mapping deterministico degli input tastiera/touch sul pitch diatonico più vicino.",
        "screenshotRef": "tutorials-data/screenshots/mu001.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tasto premuto con comparsa di una stellina dorata e indicazione della nota quantizzata nel pentagramma virtuale."
        }
      },
      {
        "stepNumber": 3,
        "title": "Scegli l'Umore",
        "textChild": "Scegli Sole per la gioia, Luna per i castelli di notte e Stella per le fate e i draghi gentili!",
        "screenDesc": "Tre grandi pulsanti BeOS in rilievo in alto: ☀️ Maggiore / Gioia, 🌙 Minore / Mistero, ✨ Pentatonica / Fiaba.",
        "teacherNoteAdult": "Selezione del modo scalare: Maggiore naturale (gioioso), Minore naturale (introspettivo/drammatico), Pentatonica anemitonica (fiabesco/etereo).",
        "screenshotRef": "tutorials-data/screenshots/mu001.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tre grandi pulsanti BeOS in rilievo in alto: ☀️ Maggiore / Gioia, 🌙 Minore / Mistero, ✨ Pentatonica / Fiaba."
        }
      },
      {
        "stepNumber": 4,
        "title": "Scegli lo Strumento",
        "textChild": "Tocca il pianoforte a coda, la marimba di legno dolce, il flauto fatato o i campanellini!",
        "screenDesc": "Griglia di selezione timbrica con 4 icone illustrate e indicatore dello strumento attivo evidenziato in giallo.",
        "teacherNoteAdult": "Assegnazione del preset di sintesi additiva/sottrattiva (forme d'onda sinusoidali, triangolari e inviluppi ADSR differenziati).",
        "screenshotRef": "tutorials-data/screenshots/mu001.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Griglia di selezione timbrica con 4 icone illustrate e indicatore dello strumento attivo evidenziato in giallo."
        }
      },
      {
        "stepNumber": 5,
        "title": "Suona coi Tasti da 1 a 8",
        "textChild": "Premi i tasti da 1 a 8 sulla tastiera del computer: ascolta le note salire come una cascata!",
        "screenDesc": "Numeri da 1 a 8 disegnati sui tasti della tastiera con evidenziazione del tasto attualmente premuto.",
        "teacherNoteAdult": "Mappatura ergonomica della scala sui tasti numerici della tastiera fisica per facilitare l'accessibilità motoria alla LIM.",
        "screenshotRef": "tutorials-data/screenshots/mu001.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Numeri da 1 a 8 disegnati sui tasti della tastiera con evidenziazione del tasto attualmente premuto."
        }
      },
      {
        "stepNumber": 6,
        "title": "La Melodia è Pronta",
        "textChild": "Anche premendo tasti a caso, il risultato suonerà sempre come una dolce melodia da cartone animato!",
        "screenDesc": "Flusso di note colorate che si animano fluttuando verso l'alto durante l'esecuzione melodica.",
        "teacherNoteAdult": "Eliminazione della barriera tecnica e della paura dell'errore; sviluppo dell'intuizione melodica e del senso estetico tonale.",
        "screenshotRef": "tutorials-data/screenshots/mu001.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Flusso di note colorate che si animano fluttuando verso l'alto durante l'esecuzione melodica."
        }
      }
    ],
    "beosTip": "Se scegli l'umore Fiabesco (la stella ✨), puoi suonare velocissimo avanti e indietro: sembrerà una vera arpa fatata!",
    "flashChallenge": [
      "Seleziona l'umore Misterioso della Luna 🌙 e suona una melodia lenta di 6 note per descrivere una caverna buia.",
      "Commuta sull'umore del Sole ☀️ e riproduci la stessa melodia per sentire come cambia subito atmosfera!",
      "Prova a suonare con i campanellini d'argento e ascolta il magico riverbero che lasciano nell'aria."
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla prima missione di Amico Music Studio! PAUSA Quante volte avete desiderato comporre una bella melodia, PAUSA ma avevate paura di fare una stecca stonata? PAUSA Qui da noi le stecche non esistono!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA entrate nel nostro studio musicale: PAUSA ecco la splendida tastiera colorata a zero stecche! PAUSA Passo due: PAUSA qualunque tasto premiate, il suono sarà sempre intonato e melodioso! PAUSA Passo tre: PAUSA scegliete l'umore: il Sole per le feste gioiose, la Luna per i misteri della notte, PAUSA o la Stella per i mondi incantati! PAUSA Passo quattro: PAUSA scegliete il pianoforte, la marimba di legno dolce o i campanelli fatati!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA premete i tasti da uno a otto sulla tastiera del computer! PAUSA Passo sei: PAUSA sentite che incanto? Ogni frase suona limpida e armoniosa! PAUSA Provate la sfida della melodia misteriosa! PAUSA Buona musica a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Suona melodie perfette e intonate senza mai sbagliare una nota scegliendo l'umore della tua storia!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu002.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "Le Strisce degli Accordi: Suona con un Dito Senza Sbagliare Mai!",
    "titleTeacher": "Interfaccia a Strisce Armoniche Intelligenti (Smart Chords), Riconoscimento Diatonico Automatico dei Gradi della Scala (I–vii°), Partizione a 3 Zone Tattili (Root Bass, Triade Piena, Arpeggio), Sintesi Multivoice Web Audio e Prevenzione della Dissonanza",
    "goalChild": "Suona accompagnamenti ricchi e potenti con un solo tocco del dito usando le strisce degli accordi!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Note che si Abbracciano",
        "textChild": "Una nota da sola è una vocina sottile; tre note suonate insieme sono un accordo pieno e maestoso!",
        "screenDesc": "Schema illustrativo che mostra la differenza tra una nota singola e un accordo a tre voci unite.",
        "teacherNoteAdult": "Introduzione intuitiva all'armonia polifonica triadica; passaggio dalla dimensione orizzontale (melodia) a quella verticale (accordo).",
        "screenshotRef": "tutorials-data/screenshots/mu002.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schema illustrativo che mostra la differenza tra una nota singola e un accordo a tre voci unite."
        }
      },
      {
        "stepNumber": 2,
        "title": "Le 6 Strisce Colorate",
        "textChild": "Clicca sulla linguetta Strisce Accordi: compaiono sei grandi rettangoli verticali colorati in rilievo!",
        "screenDesc": "Linguetta attiva 🎸 Strisce Accordi con 6 grandi strisce verticali BeOS etichettate (Do, Sol, La-, Fa, Re-, Mi).",
        "teacherNoteAdult": "Generazione dinamica dei gradi armonici diatonici basata sull'armatura di chiave selezionata in smartChordsEngine.js.",
        "screenshotRef": "tutorials-data/screenshots/mu002.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🎸 Strisce Accordi con 6 grandi strisce verticali BeOS etichettate (Do, Sol, La-, Fa, Re-, Mi)."
        }
      },
      {
        "stepNumber": 3,
        "title": "I 3 Piani della Striscia",
        "textChild": "Ogni rettangolo ha tre piani: il Basso profondo in basso, l'Accordo pieno al centro e l'Arpeggio in alto!",
        "screenDesc": "Dettaglio di una singola striscia divisa in tre zone orizzontali: Arpeggio (alto), Triade (centro), Basso (basso).",
        "teacherNoteAdult": "Tripartizione della superficie di interazione: trigger di nota fondamentale a ottava -2, triade simultanea o arpeggio sincrono.",
        "screenshotRef": "tutorials-data/screenshots/mu002.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio di una singola striscia divisa in tre zone orizzontali: Arpeggio (alto), Triade (centro), Basso (basso)."
        }
      },
      {
        "stepNumber": 4,
        "title": "Un Tocco al Centro",
        "textChild": "Tocca il centro della striscia del Do: senti che pienezza? Hai suonato un accordo con un solo tocco!",
        "screenDesc": "Zona centrale della striscia evidenziata con animazione a cerchi concentrici e riproduzione polifonica a 3 voci.",
        "teacherNoteAdult": "Sintesi polifonica simultanea a 3 oscillatori intonati; applicazione di micro-timing per simulare la pennata naturale della chitarra.",
        "screenshotRef": "tutorials-data/screenshots/mu002.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Zona centrale della striscia evidenziata con animazione a cerchi concentrici e riproduzione polifonica a 3 voci."
        }
      },
      {
        "stepNumber": 5,
        "title": "Fai Ballare le Dita",
        "textChild": "Tocca la striscia del Do, poi passa al Sol e torna al Do: hai già composto il ritornello di una canzone!",
        "screenDesc": "Sequenza di strisce alternate con barre di livello audio che si illuminano a tempo.",
        "teacherNoteAdult": "Esecuzione di cadenze funzionali perfette (I-V-I); rinforzo dell'orecchio armonico senza notazione complessa.",
        "screenshotRef": "tutorials-data/screenshots/mu002.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Sequenza di strisce alternate con barre di livello audio che si illuminano a tempo."
        }
      },
      {
        "stepNumber": 6,
        "title": "Basso e Arpeggio Insieme",
        "textChild": "Premi il basso sotto con la mano sinistra e l'arpeggio sopra con la destra: sembrerà una vera band!",
        "screenDesc": "Due dita che toccano contemporaneamente la zona inferiore e superiore della striscia con onde sonore incrociate.",
        "teacherNoteAdult": "Coordinamento bimanuale facilitato; scomposizione funzionale tra registro grave ritmico e registro acuto ornamentale.",
        "screenshotRef": "tutorials-data/screenshots/mu002.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Due dita che toccano contemporaneamente la zona inferiore e superiore della striscia con onde sonore incrociate."
        }
      }
    ],
    "beosTip": "Tieni premuto il centro della striscia e trascina il dito verso l'alto per far suonare le note a ventaglio come una chitarra vera!",
    "flashChallenge": [
      "Suona la sequenza delle canzoni famose: tocca prima Do, poi La minore, poi Fa e infine Sol!",
      "Premi tre volte il basso in basso e fai seguire un arpeggio in alto sulla stessa striscia.",
      "Trova la combinazione di due accordi che sta meglio con la scena del tuo libro e memorizzala!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla seconda missione di Amico Music Studio! PAUSA Sapete qual è la differenza tra suonare con un ditino solo PAUSA e suonare come un'intera orchestra? PAUSA Gli Accordi! PAUSA Tre note amiche che si danno la mano per creare una magia potente!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA tre note insieme creano un accordo pieno e maestoso! PAUSA Passo due: PAUSA aprite le nostre sei strisce intelligenti! PAUSA Passo tre: PAUSA ogni striscia ha tre piani segreti: in basso il basso profondo che fa tremare il pavimento, PAUSA al centro l'accordo solenne e in alto l'arpeggio fatato! PAUSA Passo quattro: PAUSA toccate il centro: basta un tocco per far cantare l'orchestra!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA saltate tra la striscia del Do e quella del Sol per creare una bella melodia! PAUSA Passo sei: PAUSA usate due dita insieme per suonare basso e arpeggio come veri professionisti! PAUSA Provate la sfida del giro di Do! PAUSA Buona armonia a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Suona accompagnamenti ricchi e potenti con un solo tocco del dito usando le strisce degli accordi!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu003.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "La Scatola del Ritmo: Costruisci la Batteria Accendendo le Lucine Magiche!",
    "titleTeacher": "Programmazione Ritmo a Passi (Step Sequencer a 16 Step su Metro 4/4), Banco Percussivo Procedurale Web Audio API (Kick FM, Snare Noise, Hi-Hat Risonante, Woodblock), Quantizzazione del Tempo e Velocità Isocrona Figurata",
    "goalChild": "Programma il battito della batteria accendendo le caselle luminose sulla griglia del ritmo!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Cuore della Canzone",
        "textChild": "Cosa fa muovere i piedi e battere le mani quando ascoltiamo la musica? Il ritmo della batteria!",
        "screenDesc": "Illustrazione di una batteria acustica con i 4 elementi principali contrassegnati da tessere colorate.",
        "teacherNoteAdult": "Concetto propedeutico di pulsazione ritmica, battito isocrono (beat) e misura musicale in tempo quaternario (4/4).",
        "screenshotRef": "tutorials-data/screenshots/mu003.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Illustrazione di una batteria acustica con i 4 elementi principali contrassegnati da tessere colorate."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Scatola del Ritmo",
        "textChild": "Clicca sulla linguetta La Scatola del Ritmo: compare una griglia meccanica con 16 quadratini numerati!",
        "screenDesc": "Linguetta attiva 🥁 La Scatola del Ritmo con matrice 4×16 caselle quadrate in rilievo BeOS.",
        "teacherNoteAdult": "Step Sequencer a 16 sedicesimi basato su beatSequencerEngine.js; scansione temporizzata tramite lookahead scheduler.",
        "screenshotRef": "tutorials-data/screenshots/mu003.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🥁 La Scatola del Ritmo con matrice 4×16 caselle quadrate in rilievo BeOS."
        }
      },
      {
        "stepNumber": 3,
        "title": "I 4 Tamburi Magici",
        "textChild": "Cassa rossa per il tonfo al suolo (Tum!), Rullante giallo (Ciak!), Piatti blu (Tss!) e Legnetti verdi (Toc!).",
        "screenDesc": "Le 4 righe della griglia con icona e colore dedicato: 🔴 Cassa, 🟡 Rullante, 🔵 Piatti, 🟢 Legnetti.",
        "teacherNoteAdult": "Generazione procedurale di suoni percussivi senza campioni esterni (sintesi FM per kick, rumore bianco filtrato per snare e hi-hat).",
        "screenshotRef": "tutorials-data/screenshots/mu003.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Le 4 righe della griglia con icona e colore dedicato: 🔴 Cassa, 🟡 Rullante, 🔵 Piatti, 🟢 Legnetti."
        }
      },
      {
        "stepNumber": 4,
        "title": "Accendi le Lucine",
        "textChild": "Clicca sui quadrati 1 e 9 della Cassa rossa e sui quadrati 5 e 13 del Rullante giallo: si accendono!",
        "screenDesc": "Caselle 1 e 9 della riga Cassa accese di rosso brillante; caselle 5 e 13 della riga Rullante accese di giallo.",
        "teacherNoteAdult": "Assegnazione dei trigger ritmici sui tempi forti (1 e 3) e deboli (2 e 4) del metro 4/4; struttura classica del ritmo rock/pop.",
        "screenshotRef": "tutorials-data/screenshots/mu003.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Caselle 1 e 9 della riga Cassa accese di rosso brillante; caselle 5 e 13 della riga Rullante accese di giallo."
        }
      },
      {
        "stepNumber": 5,
        "title": "La Luce Bianca Corre",
        "textChild": "Premi Play: una luce bianca scorre da sinistra a destra e spara i colpi con precisione millimetrica!",
        "screenDesc": "Barra verticale bianca di playhead che attraversa i 16 step evidenziando i colpi sonori ad ogni passo attivo.",
        "teacherNoteAdult": "Feedback visivo sincrono a 60 fps; aiuta gli studenti a correlare la posizione spaziale della lucina con l'evento sonoro.",
        "screenshotRef": "tutorials-data/screenshots/mu003.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra verticale bianca di playhead che attraversa i 16 step evidenziando i colpi sonori ad ogni passo attivo."
        }
      },
      {
        "stepNumber": 6,
        "title": "Regola la Velocità",
        "textChild": "Sposta la levetta: scegli il passo di marcia dell'omino (110 battiti) o lo scatto del ghepardo (140 battiti)!",
        "screenDesc": "Cursore del tempo BPM con tre preset iconici: 🐢 80 BPM, 🚶 110 BPM, 🐆 140 BPM.",
        "teacherNoteAdult": "Modifica del parametro tempoBpm; aggiornamento immediato della frequenza di clock del sequencer senza interruzione audio.",
        "screenshotRef": "tutorials-data/screenshots/mu003.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore del tempo BPM con tre preset iconici: 🐢 80 BPM, 🚶 110 BPM, 🐆 140 BPM."
        }
      }
    ],
    "beosTip": "Accendi tutti i 16 quadratini dei Piatti blu: creerai il ritmo velocissimo e trascinante delle canzoni moderne!",
    "flashChallenge": [
      "Costruisci il ritmo rock classico: Cassa su 1 e 9, Rullante su 5 e 13.",
      "Accendi i Piatti sui quadratini dispari (1, 3, 5, 7, 9, 11, 13, 15) per dare brillantezza alla batteria.",
      "Sposta il tempo sulla levetta del Ghepardo e ascolta la batteria correre senza perdere un colpo!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla terza missione di Amico Music Studio! PAUSA Oggi diventiamo i batteristi della nostra band! PAUSA La batteria è il motore della musica: PAUSA è lei che fa ballare tutti e dà la carica alla scena!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA sentiamo battere il cuore della musica! PAUSA Passo due: PAUSA aprite la Scatola del Ritmo con i suoi sedici quadratini numerati! PAUSA Passo tre: PAUSA abbiamo il tamburo grosso rosso, il rullante giallo squillante, i piattini blu e i legnetti verdi! PAUSA Passo quattro: PAUSA accendete le lucine rosse sull'uno e sul nove, e quelle gialle sul cinque e sul tredici!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA premete Play: la luce bianca corre veloce PAUSA e la batteria comincia a scandire il tempo con precisione svizzera! PAUSA Tum, ciak, tum, ciak! PAUSA Passo sei: PAUSA scegliete se marciare tranquilli o correre veloci col ghepardo! PAUSA Provate la sfida del ritmo rock! PAUSA Buon ritmo a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Programma il battito della batteria accendendo le caselle luminose sulla griglia del ritmo!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu004.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "La Scacchiera dei Loop: Suona dal Vivo come un Vero DJ con le Tessere Musicali!",
    "titleTeacher": "Matrice Polifonica di Clip Audio e Pattern Procedurali (Live Loops Matrix 4×4), Lancio Sincronizzato con Quantizzazione a Inizio Battuta (Quantized Bar Launch), Attivazione Monofonica per Colonna e Jam Session dal Vivo",
    "goalChild": "Improvvisa musica dal vivo come un vero DJ attivando tessere colorate sempre sincronizzate a tempo!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Console da DJ",
        "textChild": "Clicca sulla linguetta La Scacchiera dei Loop: compare una splendida griglia di tessere 4×4!",
        "screenDesc": "Linguetta attiva 🎛️ La Scacchiera dei Loop con matrice 4×4 di grandi tessere quadrate BeOS illuminate.",
        "teacherNoteAdult": "Attivazione del modulo liveLoopsEngine.js; matrice per l'esecuzione musicale non lineare e improvvisazione controllata.",
        "screenshotRef": "tutorials-data/screenshots/mu004.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🎛️ La Scacchiera dei Loop con matrice 4×4 di grandi tessere quadrate BeOS illuminate."
        }
      },
      {
        "stepNumber": 2,
        "title": "Le 4 Colonne Famiglia",
        "textChild": "Colonna 1 rossa per la Batteria, 2 blu per il Basso, 3 gialla per gli Accordi e 4 verde per la Melodia!",
        "screenDesc": "Le 4 colonne identificate da colori diversi: 🔴 Batteria, 🔵 Basso, 🟡 Accordi, 🟢 Melodia.",
        "teacherNoteAdult": "Organizzazione a corsie polifoniche mutualmente esclusive; su ogni colonna può suonare solo una clip alla volta.",
        "screenshotRef": "tutorials-data/screenshots/mu004.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Le 4 colonne identificate da colori diversi: 🔴 Batteria, 🔵 Basso, 🟡 Accordi, 🟢 Melodia."
        }
      },
      {
        "stepNumber": 3,
        "title": "Tocca la Prima Tessera",
        "textChild": "Clicca sulla prima tessera della batteria: comincia a lampeggiare aspettando il momento di partire!",
        "screenDesc": "Tessera quadrata che pulsa di giallo tenue con icona di orologio in attesa del cambio di battuta.",
        "teacherNoteAdult": "Stato di armed-for-playback; la clip entra in coda di scheduling e attende il primo downbeat utile.",
        "screenshotRef": "tutorials-data/screenshots/mu004.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tessera quadrata che pulsa di giallo tenue con icona di orologio in attesa del cambio di battuta."
        }
      },
      {
        "stepNumber": 4,
        "title": "Partenza Sempre a Tempo",
        "textChild": "Non importa se tocchi in anticipo o in ritardo: la tessera aspetta il battito ed entra perfetta da sola!",
        "screenDesc": "La tessera diventa verde brillante a inizio battuta e l'audio parte con sincronizzazione perfetta.",
        "teacherNoteAdult": "Quantizzazione metrica automatica (Quantized Bar Launch); elimina completamente il rischio di partenze fuori tempo.",
        "screenshotRef": "tutorials-data/screenshots/mu004.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "La tessera diventa verde brillante a inizio battuta e l'audio parte con sincronizzazione perfetta."
        }
      },
      {
        "stepNumber": 5,
        "title": "Somma Basso e Canto",
        "textChild": "Tocca una tessera blu del basso e una verde della melodia: gli strumenti si fondono senza stonare!",
        "screenDesc": "Tre tessere accese contemporaneamente su tre colonne diverse con indicatori di livello sincronizzati.",
        "teacherNoteAdult": "Sovrapposizione di strati polifonici coerenti; arricchimento della texture sonora d'ambiente.",
        "screenshotRef": "tutorials-data/screenshots/mu004.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tre tessere accese contemporaneamente su tre colonne diverse con indicatori di livello sincronizzati."
        }
      },
      {
        "stepNumber": 6,
        "title": "Cambia Tessera al Volo",
        "textChild": "Tocca un'altra tessera della stessa colonna: la vecchia sfuma e la nuova entra liscia come l'olio!",
        "screenDesc": "Transizione morbida tra due clip della stessa colonna senza clic o interruzioni acustiche.",
        "teacherNoteAdult": "Chiusura con crossfade di 20ms della clip uscente e avvio sincrono della clip subentrante sulla medesima traccia.",
        "screenshotRef": "tutorials-data/screenshots/mu004.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Transizione morbida tra due clip della stessa colonna senza clic o interruzioni acustiche."
        }
      }
    ],
    "beosTip": "Premi il pulsante Registra Jam Session: Music Studio salverà tutti i tuoi cambi di tessera trasformandoli in una canzone finita!",
    "flashChallenge": [
      "Fai partire la batteria della prima colonna e aspetta che finisca il primo giro.",
      "Fai entrare il basso della seconda colonna e ascolta come la musica diventa subito più calda.",
      "Aggiungi la melodia verde e divertiti a cambiare stile toccando le tessere vicine a tempo di musica!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quarta missione di Amico Music Studio! PAUSA Oggi ci mettiamo le cuffie da veri DJ PAUSA davanti alla Scacchiera dei Loop! PAUSA Niente spartiti complicati: PAUSA sedici tessere colorate pronte a scattare al vostro comando!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite la Scacchiera dei Loop con le sue tessere illuminate! PAUSA Passo due: PAUSA quattro famiglie: batteria rossa, basso blu, accordi gialli e melodia verde! PAUSA Passo tre: PAUSA toccate una tessera: la vedete lampeggiare? Sta aspettando il momento giusto! PAUSA Passo quattro: PAUSA non potete sbagliare: la musica aspetta il battito perfetto e parte da sola a tempo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA accendete il basso e la melodia per creare una festa di suoni! PAUSA Passo sei: PAUSA toccate una nuova tessera per cambiare ritmo dal vivo come a un grande concerto! PAUSA Raccogliete la sfida della jam session da DJ! PAUSA Buona festa a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Improvvisa musica dal vivo come un vero DJ attivando tessere colorate sempre sincronizzate a tempo!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu005.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "La Tastiera Buffa: Suona la Melodia Usando la Tua Voce e i Rumori Registrati!",
    "titleTeacher": "Campionatore Cromatico a 1 Ottava (Mini-Sampler su Web Audio API), Pitch-Shifting tramite AudioBufferSourceNode.playbackRate, Mappatura Timbrica Utente (Importazione Asset PCM da Sound Studio / Microfono), Quantizzazione Modale Ereditata e Inviluppo ADSR",
    "goalChild": "Trasforma la tua voce registrata o il verso di un animale in uno strumento musicale suonabile sulla tastiera!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Suonare con un Miagolio?",
        "textChild": "Hai registrato un verso buffo o la parola «Ciao» in Sound Studio? Facciamoli diventare uno strumento!",
        "screenDesc": "Schermata con finestra di dialogo per il caricamento di una registrazione audio campionata.",
        "teacherNoteAdult": "Principio del campionamento acustico (sampling); trasformazione di un frammento sonoro arbitrario in sorgente melodica.",
        "screenshotRef": "tutorials-data/screenshots/mu005.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con finestra di dialogo per il caricamento di una registrazione audio campionata."
        }
      },
      {
        "stepNumber": 2,
        "title": "Apri la Tastiera Buffa",
        "textChild": "Clicca sulla quinta linguetta Tastiera Buffa: compare una simpatica tastiera BeOS con 8 tasti colorati!",
        "screenDesc": "Linguetta attiva 🐱 Tastiera Buffa / Sampler con tastiera a 8 tasti grandi a fumetto.",
        "teacherNoteAdult": "Apertura del modulo miniSamplerEngine.js; predispone la mappatura cromatica lungo un'estensione di un'ottava (8 note).",
        "screenshotRef": "tutorials-data/screenshots/mu005.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🐱 Tastiera Buffa / Sampler con tastiera a 8 tasti grandi a fumetto."
        }
      },
      {
        "stepNumber": 3,
        "title": "Carica la Registrazione",
        "textChild": "Clicca sul tasto giallo Carica Suono da Sound e scegli la tua voce registrata o un rumore buffo.",
        "screenDesc": "Finestra BeOS con elenco delle registrazioni recenti di Sound Studio e tasto 📥 Importa Campione.",
        "teacherNoteAdult": "Recupero dell'asset PCM WAV dallo store comune; decodifica in AudioBuffer in memoria locale.",
        "screenshotRef": "tutorials-data/screenshots/mu005.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra BeOS con elenco delle registrazioni recenti di Sound Studio e tasto 📥 Importa Campione."
        }
      },
      {
        "stepNumber": 4,
        "title": "La Voce si Distende",
        "textChild": "Il computer spalma la voce su tutti gli 8 tasti, facendola diventare grave in basso e acuta in alto!",
        "screenDesc": "Visualizzazione dell'onda sonora replicata sui tasti con curve di intonazione graduate.",
        "teacherNoteAdult": "Mappatura dell'AudioBuffer sui tasti con fattore di playbackRate calcolato sulla formula f = f0 * 2^(semitoni/12).",
        "screenshotRef": "tutorials-data/screenshots/mu005.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Visualizzazione dell'onda sonora replicata sui tasti con curve di intonazione graduate."
        }
      },
      {
        "stepNumber": 5,
        "title": "Dal Gigante allo Scoiattolo",
        "textChild": "Premi il tasto 1: la tua parola suona profonda come un orso! Premi il tasto 8: canta come uno scoiattolo!",
        "screenDesc": "Tasto 1 premuto con icona di un orso bruno; tasto 8 premuto con icona di un piccolo scoiattolo canterino.",
        "teacherNoteAdult": "Sperimentazione del pitch-shifting: comprensione intuitiva del rapporto tra velocità di scansione e altezza tonale.",
        "screenshotRef": "tutorials-data/screenshots/mu005.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tasto 1 premuto con icona di un orso bruno; tasto 8 premuto con icona di un piccolo scoiattolo canterino."
        }
      },
      {
        "stepNumber": 6,
        "title": "Componi Canzoni Buffe",
        "textChild": "Suona «Fra Martino» usando la tua voce o la risata del tuo compagno: risate assicurate per tutta la classe!",
        "screenDesc": "Melodia suonata a video con note animate che cantano la parola campionata a tempo di musica.",
        "teacherNoteAdult": "Esecuzione melodica quantizzata; lo strumento adotta la tonalità del progetto garantendo perfetta consonanza.",
        "screenshotRef": "tutorials-data/screenshots/mu005.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Melodia suonata a video con note animate che cantano la parola campionata a tempo di musica."
        }
      }
    ],
    "beosTip": "Carica il tintinnio di un bicchiere di cristallo percosso da una matita: otterrai uno strumento magico per le fiabe!",
    "flashChallenge": [
      "Registra la sillaba «Ba-ba-ba» in Sound Studio e caricala nella Tastiera Buffa.",
      "Suona una scala completa dal tasto 1 al tasto 8 ascoltando come cambia voce il tuo campione.",
      "Suona una breve marcetta con la voce campionata e falla ascoltare ai compagni di banco!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quinta missione di Amico Music Studio! PAUSA Oggi facciamo la magia più simpatica di tutte: PAUSA trasformiamo qualsiasi rumore del mondo in uno strumento musicale! PAUSA Anche la nostra voce che ride o il miagolio di un gattino!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA avete registrato un suono buffo in Sound Studio? PAUSA Passo due: PAUSA aprite la Tastiera Buffa con i suoi otto tastoni colorati! PAUSA Passo tre: PAUSA toccate il tasto giallo Carica Suono per pescare la vostra registrazione! PAUSA Passo quattro: PAUSA il computer la distende subito su tutta la scala musicale!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA il primo tasto parla con la voce profonda di un orso gigante, PAUSA mentre l'ultimo fischia acuto come uno scoiattolino! PAUSA Passo sei: PAUSA provate a suonare una canzone usando le risate o i passi sul pavimento! PAUSA Provate la sfida della voce campionata! PAUSA Buon divertimento a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Trasforma la tua voce registrata o il verso di un animale in uno strumento musicale suonabile sulla tastiera!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu006.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "La Pista a Mattoncini: Componi la Canzone Incastrando i Pezzi sulla Pista Orizzontale!",
    "titleTeacher": "Arrangiamento Orizzontale Multitraccia (Digital Audio Workstation Timeline Semplificata), Architettura a 4 Tracce Fisse (Ritmo, Basso, Accordi, Melodia), Manipolazione di Blocchi Audio/Midi con Maniglie di Estensione e Loop, Righello Metrico a Misure",
    "goalChild": "Incastra i mattoncini musicali sulle corsie orizzontali per costruire una canzone completa dall'inizio alla fine!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Fabbrica dei Brani",
        "textChild": "Clicca sulla sesta linguetta La Pista a Mattoncini: ecco una grande pista di montaggio a 4 corsie!",
        "screenDesc": "Linguetta attiva 🧱 La Pista a Mattoncini con timeline orizzontale BeOS divisa in 4 tracce parallele.",
        "teacherNoteAdult": "Attivazione del modulo timelineArrangerEngine.js; interfaccia DAW semplificata per la composizione strutturata.",
        "screenshotRef": "tutorials-data/screenshots/mu006.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linguetta attiva 🧱 La Pista a Mattoncini con timeline orizzontale BeOS divisa in 4 tracce parallele."
        }
      },
      {
        "stepNumber": 2,
        "title": "Le 4 Corsie Fisse",
        "textChild": "Corsia 1 rossa per la Batteria, 2 blu per il Basso, 3 gialla per gli Accordi e 4 verde per la Melodia!",
        "screenDesc": "Le quattro intestazioni traccia con controlli di Volume, M Mute e S Solo colorate a tema BeOS.",
        "teacherNoteAdult": "Architettura a canali dedicati; evita la dispersione cognitiva fissando i ruoli canonici dell'arrangiamento pop/orchestrale.",
        "screenshotRef": "tutorials-data/screenshots/mu006.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Le quattro intestazioni traccia con controlli di Volume, M Mute e S Solo colorate a tema BeOS."
        }
      },
      {
        "stepNumber": 3,
        "title": "Posiziona i Mattoncini",
        "textChild": "Trascina il mattoncino della batteria sulla corsia rossa e fallo scattare all'inizio della misura 1!",
        "screenDesc": "Blocco rettangolare rosso posizionato sulla prima misura con aggancio magnetico alla griglia temporale.",
        "teacherNoteAdult": "Operazione di drag-and-drop con snapping alla griglia delle misure (grid snap a 1 misura = 4 quarti).",
        "screenshotRef": "tutorials-data/screenshots/mu006.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Blocco rettangolare rosso posizionato sulla prima misura con aggancio magnetico alla griglia temporale."
        }
      },
      {
        "stepNumber": 4,
        "title": "Allunga con la Maniglia",
        "textChild": "Afferra il bordo destro del mattoncino e tiralo: si allungherà per 4 o 8 misure ripetendo il ritmo!",
        "screenDesc": "Cursore a doppia freccia orizzontale che estende il blocco mostrando le tacche di ripetizione del loop.",
        "teacherNoteAdult": "Estensione parametrica del loop; evita duplicazioni ridondanti di blocchi semplificando la leggibilità della timeline.",
        "screenshotRef": "tutorials-data/screenshots/mu006.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a doppia freccia orizzontale che estende il blocco mostrando le tacche di ripetizione del loop."
        }
      },
      {
        "stepNumber": 5,
        "title": "L'Ingresso degli Strumenti",
        "textChild": "Metti la batteria alla misura 1, fai entrare il basso alla 3 e gli accordi alla 5: ecco una vera canzone!",
        "screenDesc": "Schema a gradini della timeline che mostra l'ingresso progressivo degli strumenti verso il pieno orchestrale.",
        "teacherNoteAdult": "Comprensione del crescendo strutturale (Intro ➔ Strofa ➔ Ritornello); organizza la narrazione musicale per tappe.",
        "screenshotRef": "tutorials-data/screenshots/mu006.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schema a gradini della timeline che mostra l'ingresso progressivo degli strumenti verso il pieno orchestrale."
        }
      },
      {
        "stepNumber": 6,
        "title": "Guarda la Riga che Avanza",
        "textChild": "Premi Spazio: la riga verticale viaggia sulla pista e gli strumenti si sommano con grande energia!",
        "screenDesc": "Linea rossa di playhead che scorre lungo le misure con meter audio che pulsano all'unisono.",
        "teacherNoteAdult": "Riproduzione multitraccia sincronizzata; verifica dell'equilibrio polifonico e della coerenza temporale del brano.",
        "screenshotRef": "tutorials-data/screenshots/mu006.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linea rossa di playhead che scorre lungo le misure con meter audio che pulsano all'unisono."
        }
      }
    ],
    "beosTip": "Tocca il tastino S (Solo) sulla corsia verde della melodia: tutti gli altri strumenti faranno silenzio per farti sentire solo il canto!",
    "flashChallenge": [
      "Crea una canzone di 8 misure mettendo la batteria dall'inizio alla fine.",
      "Fai entrare il basso a misura 3 e la melodia degli accordi a misura 5.",
      "Premi Play e ascolta l'energia della musica crescere man mano che gli strumenti si uniscono!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla sesta missione di Amico Music Studio! PAUSA Oggi diventiamo veri produttori discografici PAUSA sulla Pista a Mattoncini! PAUSA Avete presente quando costruite un castello con i mattoncini delle costruzioni? PAUSA Con la musica si fa esattamente la stessa cosa!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite la Pista a Mattoncini con le sue quattro corsie colorate! PAUSA Passo due: PAUSA batteria in alto, basso sotto, poi gli accordi e la melodia! PAUSA Passo tre: PAUSA appoggiate il primo mattoncino rosso all'inizio della pista! PAUSA Passo quattro: PAUSA tiratelo per il bordo destro per farlo suonare per quattro misure di fila!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA fate entrare il basso alla misura tre e la melodia alla misura cinque! PAUSA Passo sei: PAUSA premete Spazio: la riga corre veloce e sentite la musica crescere ed esplodere di gioia! PAUSA Risolvete la sfida della sigla a otto misure! PAUSA Bravi produttori di classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Incastra i mattoncini musicali sulle corsie orizzontali per costruire una canzone completa dall'inizio alla fine!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu007.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "La Canzone su Misura: Fai Durare la Musica Esattamente Quanto il Tuo Cartone Animato!",
    "titleTeacher": "Adattamento Metrico Automatico alla Scena Visiva (computeRecommendedBarsForDuration(durationMs, bpm)), Calcolo Dinamico delle Battute su Metro 4/4, Ricezione Context-Hint da Motion Studio / Author ed Evidenziazione del Traguardo Finale con Auto-Fit dei Loop",
    "goalChild": "Taglia e allunga la musica su misura per farla finire esattamente insieme all'animazione del personaggio!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Cartone Dura 8 Secondi",
        "textChild": "Il draghetto vola per 8 secondi esatti in Motion Studio: la musica deve finire insieme a lui!",
        "screenDesc": "Schermata con indicazione della durata della scena visiva (8.0 secondi) comunicata da Motion Studio.",
        "teacherNoteAdult": "Ricezione del context-hint di scena via postMessage; stabilisce l'obiettivo temporale target per la colonna sonora.",
        "screenshotRef": "tutorials-data/screenshots/mu007.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con indicazione della durata della scena visiva (8.0 secondi) comunicata da Motion Studio."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Bandierina Rossa",
        "textChild": "Guarda la Pista a Mattoncini: è comparsa una bandierina rossa a scacchi col traguardo degli 8 secondi!",
        "screenDesc": "Timeline con linea verticale rossa tratteggiata e bandierina BeOS a scacchi etichettata Fine Scena: 8s.",
        "teacherNoteAdult": "Visualizzazione del marcatore visivo di sincronizzazione; delimita la zona utile della partitura per la scena.",
        "screenshotRef": "tutorials-data/screenshots/mu007.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Timeline con linea verticale rossa tratteggiata e bandierina BeOS a scacchi etichettata Fine Scena: 8s."
        }
      },
      {
        "stepNumber": 3,
        "title": "Il Calcolo Matematico",
        "textChild": "Il computer ha calcolato che a 110 battiti al minuto, 8 secondi equivalgono a 4 battute perfette!",
        "screenDesc": "Notifica informativa che indica la corrispondenza metrica: 8 Secondi = 4 Misure a 110 BPM.",
        "teacherNoteAdult": "Esecuzione di computeRecommendedBarsForDuration(); calcolo della quadratura musicale senza approssimazioni sgradevoli.",
        "screenshotRef": "tutorials-data/screenshots/mu007.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Notifica informativa che indica la corrispondenza metrica: 8 Secondi = 4 Misure a 110 BPM."
        }
      },
      {
        "stepNumber": 4,
        "title": "Tira Fino al Traguardo",
        "textChild": "Tira i mattoncini verso destra: clack! Si agganciano da soli perfettamente a filo della bandierina rossa!",
        "screenDesc": "I blocchi musicali delle 4 tracce che scattano magneticamente sulla linea della bandierina rossa.",
        "teacherNoteAdult": "Snapping automatico al marcatore di scena; impedisce code audio orfane o troncamenti improvvisi della forma d'onda.",
        "screenshotRef": "tutorials-data/screenshots/mu007.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "I blocchi musicali delle 4 tracce che scattano magneticamente sulla linea della bandierina rossa."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Colpo di Gong Finale",
        "textChild": "Metti un bel piatto sospeso o un accordo pieno proprio sull'ultimo secondo per chiudere in trionfo!",
        "screenDesc": "Icona di piatto dorato posizionata sull'ultima battuta con inviluppo di decadimento dolce.",
        "teacherNoteAdult": "Chiusura cadenzale perfetta; conferisce compiutezza estetica evitando l'effetto di dissolvenza muta forzata.",
        "screenshotRef": "tutorials-data/screenshots/mu007.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona di piatto dorato posizionata sull'ultima battuta con inviluppo di decadimento dolce."
        }
      },
      {
        "stepNumber": 6,
        "title": "Occhi e Orecchie in Festa",
        "textChild": "Prova la scena: il draghetto vola al primo secondo e tocca terra all'ultima nota della canzone!",
        "screenDesc": "Schermata sdoppiata che mostra l'atterraggio del draghetto perfettamente coincidente con l'accordo finale.",
        "teacherNoteAdult": "Validazione audio-visiva d'insieme; sincronizzazione ritmica naturale (Mickey-Mousing educativo).",
        "screenshotRef": "tutorials-data/screenshots/mu007.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata sdoppiata che mostra l'atterraggio del draghetto perfettamente coincidente con l'accordo finale."
        }
      }
    ],
    "beosTip": "Se allunghi la scena in Motion Studio, la bandierina rossa si sposterà da sola sulla pista, aiutandoti a riadattare la musica!",
    "flashChallenge": [
      "Crea una colonna sonora che duri esattamente 4 battute fino alla bandierina rossa.",
      "Allinea tutti e quattro gli strumenti in modo che finiscano nello stesso identico istante.",
      "Ascolta il passaggio finale con il colpo di piatto e verifica la perfetta sincronia con il movimento!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla settima missione di Amico Music Studio! PAUSA Quante volte nei film brutti PAUSA la musica finisce di colpo a metà nota mentre la scena continua, PAUSA oppure il video finisce e la musica continua a suonare da sola nel buio? SCENA 2: IL TRAGUARDO DELLA BANDIERINA Con Amico questo non succede mai! PAUSA Guardate la bandierina rossa a scacchi sulla pista: PAUSA è il traguardo esatto del vostro cartone animato!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA il nostro draghetto vola per otto secondi esatti! PAUSA Passo due: PAUSA ecco la bandierina rossa che segna il traguardo sulla pista! PAUSA Passo tre: PAUSA il computer calcola che otto secondi sono esattamente quattro battute complete! PAUSA Passo quattro: PAUSA allunghiamo i mattoncini: clack! Si agganciano da soli al traguardo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA mettiamo un bel piatto finale per chiudere in trionfo! PAUSA Passo sei: PAUSA proviamo tutto insieme: PAUSA il drago vola, atterra... e la musica finisce nello stesso identico istante! PAUSA Provate la sfida della musica su misura! PAUSA Sincronia perfetta a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Taglia e allunga la musica su misura per farla finire esattamente insieme all'animazione del personaggio!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu008.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "Il Mixer dei Volumi: Sfuma e Bilancia gli Strumenti come un Fonico!",
    "titleTeacher": "Console di Missaggio a 4 Canali (Fader Verticali BeOS R5), Gestione Pan Stereofonico (StereoPannerNode), Mandata Riverbero Convolutivo d'Ambiente, Limiter Anti-Clipping Master e Mute/Solo",
    "goalChild": "Regola i volumi, sposta gli strumenti a destra e sinistra nelle cuffie e aggiungi il riverbero da castello!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Gli Strumenti Urlano?",
        "textChild": "La batteria suona troppo forte e la melodia non si sente bene? Usiamo il Mixer per fare ordine!",
        "screenDesc": "Schermata con indicatore di volume rosso lampeggiante che segnala uno strumento troppo alto.",
        "teacherNoteAdult": "Introduzione al missaggio audio; comprensione dell'equilibrio dinamico e della mascheratura acustica tra frequenze.",
        "screenshotRef": "tutorials-data/screenshots/mu008.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con indicatore di volume rosso lampeggiante che segnala uno strumento troppo alto."
        }
      },
      {
        "stepNumber": 2,
        "title": "Apri il Mixer",
        "textChild": "Clicca sul pulsante con le quattro levette verticali: compare la console dei grandi studi discografici!",
        "screenDesc": "Finestra BeOS aperta sul pannello 🎚️ Mixer dei Volumi con 4 canali verticali e il modulo Master Bus.",
        "teacherNoteAdult": "Inizializzazione della console di missaggio virtuale con fader calibrati in decibel da -infinito a +6dB.",
        "screenshotRef": "tutorials-data/screenshots/mu008.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra BeOS aperta sul pannello 🎚️ Mixer dei Volumi con 4 canali verticali e il modulo Master Bus."
        }
      },
      {
        "stepNumber": 3,
        "title": "Le 4 Levette Verticali",
        "textChild": "Ogni strumento ha la sua levetta: Levetta 1 Batteria, 2 Basso, 3 Accordi e 4 Melodia!",
        "screenDesc": "I 4 fader verticali con corsa graduata e pomelli scorrevoli in rilievo grigio chiaro BeOS.",
        "teacherNoteAdult": "Controllo dei nodi GainNode dedicati a ciascuna corsia della timeline; regolazione fine del guadagno d'ingresso.",
        "screenshotRef": "tutorials-data/screenshots/mu008.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "I 4 fader verticali con corsa graduata e pomelli scorrevoli in rilievo grigio chiaro BeOS."
        }
      },
      {
        "stepNumber": 4,
        "title": "L'Equilibrio Perfetto",
        "textChild": "Abbassa un pochino la batteria e alza la melodia: ora ogni voce si distingue con chiarezza cristallina!",
        "screenDesc": "Fader della batteria posizionato a -3dB e fader della melodia posizionato a +2dB con suono equilibrato.",
        "teacherNoteAdult": "Ottimizzazione del bilanciamento spettrale; previene la saturazione del bus principale e valorizza la linea guida.",
        "screenshotRef": "tutorials-data/screenshots/mu008.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Fader della batteria posizionato a -3dB e fader della melodia posizionato a +2dB con suono equilibrato."
        }
      },
      {
        "stepNumber": 5,
        "title": "Destra e Sinistra (Pan)",
        "textChild": "Gira la manopola: metti la chitarra nella cuffia sinistra e il pianoforte a destra per un suono 3D!",
        "screenDesc": "Manopola rotativa rotonda girata a sinistra (-40%) per la traccia accordi e a destra (+40%) per la traccia arpeggio.",
        "teacherNoteAdult": "Regolazione dello StereoPannerNode; crea spazialità acustica evitando l'accumulo di energia sonora al centro.",
        "screenshotRef": "tutorials-data/screenshots/mu008.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Manopola rotativa rotonda girata a sinistra (-40%) per la traccia accordi e a destra (+40%) per la traccia arpeggio."
        }
      },
      {
        "stepNumber": 6,
        "title": "Il Riverbero del Castello",
        "textChild": "Alza la levetta dorata Ambiente: sembrerà che la tua band stia suonando dentro un grande castello!",
        "screenDesc": "Slider dorato Ambiente / Reverb alzato con comparsa di una leggera aura luminosa azzurra sui canali.",
        "teacherNoteAdult": "Mandata ausiliaria verso ConvolverNode con risposta all'impulso di sala spaziosa; aggiunge profondità alla traccia.",
        "screenshotRef": "tutorials-data/screenshots/mu008.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Slider dorato Ambiente / Reverb alzato con comparsa di una leggera aura luminosa azzurra sui canali."
        }
      }
    ],
    "beosTip": "Guarda la spia rossa Master: se lampeggia significa che il volume totale è troppo forte; abbassa un pizzico il fader generale!",
    "flashChallenge": [
      "Apri il Mixer e porta la levetta della melodia più in alto di tutte le altre.",
      "Sposta la chitarra verso sinistra e la batteria leggermente a destra usando le manopole del Pan.",
      "Alza il riverbero dorato a metà e ascolta come la musica diventa subito magica e avvolgente!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti all'ottava missione di Amico Music Studio! PAUSA Oggi diventiamo i fonici dello studio di registrazione! PAUSA Sapete cosa fa un bravo fonico? PAUSA Fa in modo che nessun musicista urli più forte degli altri, PAUSA creando una magica armonia dove ogni voce si sente limpida e distinta!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA se gli strumenti suonano tutti insieme alla rinfusa, ci pensa il Mixer! PAUSA Passo due: PAUSA aprite il banco delle quattro levette scorrevoli! PAUSA Passo tre: PAUSA abbiamo una levetta per la batteria, una per il basso, una per gli accordi e una per la melodia! PAUSA Passo quattro: PAUSA abbassiamo un pizzico la batteria e alziamo la melodia per farla brillare come il sole!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA spostiamo la chitarra a sinistra e il piano a destra per un magnifico suono tridimensionale nelle cuffie! PAUSA Passo sei: PAUSA alziamo la levetta dorata del riverbero: PAUSA sembrerà di suonare dentro un castello incantato! PAUSA Risolvete la sfida del perfetto equilibrio sonoro! PAUSA Buon missaggio a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Regola i volumi, sposta gli strumenti a destra e sinistra nelle cuffie e aggiungi il riverbero da castello!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu009.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "Salva il Tuo Spartito Magico: Conserva Tutte le Note per Modificarle Quando Vuoi!",
    "titleTeacher": "Persistenza Vettoriale della Sessione Musicale (sourcePayload), Serializzazione dello Schema JSON di Progetto (version, bpm, scale, instrument, chords, beatSequencer, tracks, clips), Download Standalone (.amico-music.json) e Archiviazione Non Distruttiva nel Pacchetto ZIP del Libro Vivo",
    "goalChild": "Salva la tua composizione come spartito modificabile per poter cambiare strumenti e note anche tra un mese!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Disco Cotto o Spartito Vivo?",
        "textChild": "Una canzone registrata è come una torta già cotta; lo Spartito Magico invece ti fa cambiare ogni nota quando vuoi!",
        "screenDesc": "Illustrazione di confronto tra una torta finita (file audio bloccato) e una ricetta modificabile (spartito vivo).",
        "teacherNoteAdult": "Concetto fondamentale di dato parametrico/simbolico (JSON) contrapposto al dato campionato renderizzato (WAV).",
        "screenshotRef": "tutorials-data/screenshots/mu009.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Illustrazione di confronto tra una torta finita (file audio bloccato) e una ricetta modificabile (spartito vivo)."
        }
      },
      {
        "stepNumber": 2,
        "title": "Il Dischetto Blu Salva",
        "textChild": "Guarda in alto accanto al tasto Apri: trovi il pulsante con il dischetto blu BeOS SALVA!",
        "screenDesc": "Barra superiore di Music Studio con riquadro giallo sul pulsante in rilievo 💾 SALVA.",
        "teacherNoteAdult": "Invocazione del modulo musicProjectSerializer.js; prepara il payload di sessione per l'archiviazione strutturata.",
        "screenshotRef": "tutorials-data/screenshots/mu009.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore di Music Studio con riquadro giallo sul pulsante in rilievo 💾 SALVA."
        }
      },
      {
        "stepNumber": 3,
        "title": "Salva Progetto Musicale",
        "textChild": "Clicca sul dischetto: si apre la finestrella per dare un nome al brano, come «Sigla_Cavalieri»!",
        "screenDesc": "Finestra di dialogo BeOS con campo di testo [ Sigla_Cavalieri.amico-music.json ] e pulsante Salva su Disco.",
        "teacherNoteAdult": "Generazione del file JSON canonico conforme allo schema di progetto della Creative Suite.",
        "screenshotRef": "tutorials-data/screenshots/mu009.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di dialogo BeOS con campo di testo [ Sigla_Cavalieri.amico-music.json ] e pulsante Salva su Disco."
        }
      },
      {
        "stepNumber": 4,
        "title": "Tutti i Tuoi Segreti Dentro",
        "textChild": "Questo piccolo file leggero ricorda la scala, il ritmo della batteria, i mattoncini e i volumi del mixer!",
        "screenDesc": "Schematizzazione grafica dei dati contenuti nel file: scala, BPM, pattern percussivi e posizioni dei blocchi.",
        "teacherNoteAdult": "Archiviazione non distruttiva a ingombro minimo (<10 KB); preserva l'intero albero di composizione.",
        "screenshotRef": "tutorials-data/screenshots/mu009.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schematizzazione grafica dei dati contenuti nel file: scala, BPM, pattern percussivi e posizioni dei blocchi."
        }
      },
      {
        "stepNumber": 5,
        "title": "Riapri dal Tasto Rosso",
        "textChild": "La settimana dopo clicca sul tasto rosso APRI e scegli il tuo file: la console si risveglia identica!",
        "screenDesc": "Pulsante 📂 APRI premuto con ricaricamento istantaneo di tutte le tracce, blocchi e fader sulla timeline.",
        "teacherNoteAdult": "Deserializzazione e ripristino istantaneo dello stato nello store Vue; nessuna perdita di precisione o informazioni.",
        "screenshotRef": "tutorials-data/screenshots/mu009.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante 📂 APRI premuto con ricaricamento istantaneo di tutte le tracce, blocchi e fader sulla timeline."
        }
      },
      {
        "stepNumber": 6,
        "title": "Cambia Strumento con un Clic",
        "textChild": "Vuoi sentire la canzone con la chitarra elettrica al posto del flauto? Un tocco e tutto il brano si trasforma!",
        "screenDesc": "Selettore timbrico modificato al volo con la traccia melodica che suona all'istante con il nuovo timbro scelto.",
        "teacherNoteAdult": "Flessibilità dell'orchestrazione parametrica; stimola l'esplorazione timbrica retroattiva senza dover riscrivere le parti.",
        "screenshotRef": "tutorials-data/screenshots/mu009.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Selettore timbrico modificato al volo con la traccia melodica che suona all'istante con il nuovo timbro scelto."
        }
      }
    ],
    "beosTip": "Puoi salvare diverse versioni della canzone: «Sigla_Allegra» con la batteria veloce per la festa, e «Sigla_Lenta» per i titoli di coda!",
    "flashChallenge": [
      "Salva il tuo brano musicale con il dischetto blu sul computer col nome «Canzone_Scuola».",
      "Chiudi Music Studio, premi il tasto rosso APRI e seleziona il file appena salvato.",
      "Cambia lo strumento della melodia passando dal pianoforte al flauto e ascolta la tua musica rinascere!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla nona missione di Amico Music Studio! PAUSA Avete presente la differenza tra una fotografia stampata PAUSA e una statuina di cera che potete rimodellare quando volete? PAUSA Con il nostro Spartito Magico PAUSA la musica rimane sempre viva e modificabile!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA con Amico la musica non invecchia mai! PAUSA Passo due: PAUSA guardate in alto e toccate il dischetto blu Salva! PAUSA Passo tre: PAUSA date un bel nome al vostro brano, come Sigla dei Cavalieri! PAUSA Passo quattro: PAUSA questo file leggerissimo come una piuma custodisce ogni singola nota, ogni colpo di batteria e ogni accordo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA il mese prossimo volete ritoccare il brano? Tasto rosso Apri e la vostra orchestra si risveglia in un secondo! PAUSA Passo sei: PAUSA provate a cambiare strumento con un clic: da flauto a chitarra spaziale! PAUSA Provate la sfida del salvataggio magico! PAUSA Buona custodia a tutti i compositori!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Salva la tua composizione come spartito modificabile per poter cambiare strumenti e note anche tra un mese!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mu010.01",
    "module": "amico5-music",
    "status": "ready",
    "titleChild": "Il Tasto Azzurro \"INVIA AD AMICO\": Porta la Colonna Sonora nel Tuo Libro e Suona per Tutti!",
    "titleTeacher": "Pipeline di Rendering Audio Non-Realtime (OfflineAudioContext a 44.1 kHz / 16-bit PCM WAV), Commit Atomico Multiparte (bookClient.commitAndReturn({ category: 'sounds', sourcePayload })), Archiviazione del Progetto Modificabile, Sincronizzazione Scena e Collaudo a Schermo Intero F2",
    "goalChild": "Invia la tua colonna sonora originale dentro la pagina del libro e ascoltala a schermo intero con il tasto F2!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Gran Concerto è Pronto",
        "textChild": "La batteria batte, gli accordi riempiono e la durata combacia col cartone: portiamo la musica nel libro!",
        "screenDesc": "Schermata finale di Music Studio con tutte le 4 tracce arrangiate e pronte per la registrazione master.",
        "teacherNoteAdult": "Chiusura formale della fase di composizione; consolidamento dell'asset sonoro destinato all'esperienza di lettura.",
        "screenshotRef": "tutorials-data/screenshots/mu010.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata finale di Music Studio con tutte le 4 tracce arrangiate e pronte per la registrazione master."
        }
      },
      {
        "stepNumber": 2,
        "title": "Il Diamante Azzurro in Alto",
        "textChild": "Nella barra superiore a destra trovi il grande pulsante azzurro con il diamante BeOS: INVIA AD AMICO!",
        "screenDesc": "Barra superiore BeOS di Music Studio con riquadro giallo sul pulsante in rilievo 🔷 INVIA AD AMICO.",
        "teacherNoteAdult": "Localizzazione del comando unificato di commit inter-modulo della Suite Amico 5.",
        "screenshotRef": "tutorials-data/screenshots/mu010.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore BeOS di Music Studio con riquadro giallo sul pulsante in rilievo 🔷 INVIA AD AMICO."
        }
      },
      {
        "stepNumber": 3,
        "title": "Il Rendering ad Alta Fedeltà",
        "textChild": "Clicca sul tasto azzurro: Music Studio compie un rendering purissimo e registra la traccia a 44.100 Hertz!",
        "screenDesc": "Barra di progresso azzurra a scomparsa con messaggio BeOS: «Registrazione Master ad Alta Fedeltà in corso...».",
        "teacherNoteAdult": "Bouncing non-realtime tramite OfflineAudioContext; compressione a 16-bit PCM WAV stereofonico privo di distorsioni.",
        "screenshotRef": "tutorials-data/screenshots/mu010.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra di progresso azzurra a scomparsa con messaggio BeOS: «Registrazione Master ad Alta Fedeltà in corso...»."
        }
      },
      {
        "stepNumber": 4,
        "title": "La Musica Entra in Author",
        "textChild": "Author si risveglia in primo piano: la colonna sonora si collega alla pagina con un distintivo dorato!",
        "screenDesc": "Schermata di Amico Author con la pagina arricchita dall'etichetta musicale dorata collegata allo sfondo.",
        "teacherNoteAdult": "Commit multiparte: trasferimento del master WAV in assets/ e salvataggio del descrittore.music.json in assets/sources/.",
        "screenshotRef": "tutorials-data/screenshots/mu010.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Amico Author con la pagina arricchita dall'etichetta musicale dorata collegata allo sfondo."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Doppio Regalo di Amico",
        "textChild": "Nel libro finiscono sia la canzone pronta da sentire per chi legge, sia lo spartito modificabile per te!",
        "screenDesc": "Diagramma che mostra il salvataggio simultaneo della musica finita (audio) e della ricetta modificabile (spartito).",
        "teacherNoteAdult": "Preservazione del principio di trasparenza digitale e ispezionabilità continua del patrimonio creativo degli allievi.",
        "screenshotRef": "tutorials-data/screenshots/mu010.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Diagramma che mostra il salvataggio simultaneo della musica finita (audio) e della ricetta modificabile (spartito)."
        }
      },
      {
        "stepNumber": 6,
        "title": "Premi F2 e Ascolta il Libro!",
        "textChild": "Premi F2: mettiti comodo e sfoglia la storia! La tua musica accompagna le pagine come in una vera fiaba!",
        "screenDesc": "Modalità Lettore F2 a schermo intero con la musica che risuona avvolgente mentre le pagine scorrono fluide.",
        "teacherNoteAdult": "Collaudo funzionale in ambiente protetto; verifica della perfetta amalgama tra testo, grafica, animazioni e audio.",
        "screenshotRef": "tutorials-data/screenshots/mu010.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Modalità Lettore F2 a schermo intero con la musica che risuona avvolgente mentre le pagine scorrono fluide."
        }
      }
    ],
    "beosTip": "Trascina la tua musica nello Zainetto Condiviso della Suite: potrai incollarla in tutti i capitoli del libro che desideri!",
    "flashChallenge": [
      "Premi il pulsante azzurro INVIA AD AMICO per consegnare la tua colonna sonora ad Author.",
      "Premi il tasto F2 per avviare la modalità cinema a schermo intero.",
      "Sfoglia il tuo libro e invita un compagno di classe ad ascoltare la musica che hai composto con le tue mani!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla decima e conclusiva missione di Amico Music Studio! PAUSA Oggi viviamo un momento indimenticabile: PAUSA la nostra colonna sonora originale PAUSA lascia la sala prove ed entra per sempre tra le pagine del nostro libro illustrato!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA la musica è accordata e perfetta in ogni secondo! PAUSA Passo due: PAUSA guardate in alto a destra: ecco il grande diamante azzurro Invia ad Amico! PAUSA Passo tre: PAUSA un tocco con il dito: il computer esegue la registrazione master ad altissima fedeltà! PAUSA Passo quattro: PAUSA zac! Rientriamo in Author e la nostra musica è già collegata alla pagina del libro!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA nel libro abbiamo sia la musica pronta per i lettori, sia lo spartito modificabile per noi! PAUSA Passo sei: PAUSA premiamo il tasto magico F2 sulla tastiera PAUSA e godiamoci lo spettacolo del nostro libro che canta a tutto schermo! PAUSA Siete diventati dei veri maestri compositori di Amico Cinque! PAUSA Un applauso grandissimo a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Invia la tua colonna sonora originale dentro la pagina del libro e ascoltala a schermo intero con il tasto F2!",
      "prerequisites": [
        "Aver aperto Amico Music Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp001.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "La Grande Mappa dall'Elicottero e le Pagine-Pergamena!",
    "titleTeacher": "Inizializzazione del Canvas a Grafo Infinito Vettoriale (Pan & Zoom Viewport 2D), Nodi-Pagina a Scheda BeOS, Minimap Radar e Identificazione del Nodo Radice (Pagina 1)",
    "goalChild": "Guarda tutte le pagine della tua storia dall'alto come da un elicottero ed esplora la mappa!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Vola con l'Elicottero",
        "textChild": "Apri Map Studio: ecco una lavagna azzurra infinita dove le tue pagine galleggiano ordinate!",
        "screenDesc": "Canvas a griglia punteggiata BeOS azzurro cielo (#336698) con le schede delle pagine collocate come isole.",
        "teacherNoteAdult": "Inizializzazione del grafo visuale orientato su canvas SVG/HTML5 accelerato; supporto pan/zoom infinito a coordinate logiche globali.",
        "screenshotRef": "tutorials-data/screenshots/mp001.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Canvas a griglia punteggiata BeOS azzurro cielo (#336698) con le schede delle pagine collocate come isole."
        }
      },
      {
        "stepNumber": 2,
        "title": "Le Pagine Pergamene",
        "textChild": "Ogni pagina del tuo libro è una scheda rettangolare con dentro il disegno e il testo vero.",
        "screenDesc": "Schede dei nodi pagina con cornice chiara BeOS, miniatura reale dei contenuti e numero progressivo in alto a sinistra.",
        "teacherNoteAdult": "Componente GraphNode.vue reidratato direttamente dall'array pages del project.json; rendering thumbnail a 60 fps.",
        "screenshotRef": "tutorials-data/screenshots/mp001.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schede dei nodi pagina con cornice chiara BeOS, miniatura reale dei contenuti e numero progressivo in alto a sinistra."
        }
      },
      {
        "stepNumber": 3,
        "title": "Sposta con la Mano",
        "textChild": "Tieni premuta la barra Spazio e trascina: puoi volare ed esplorare ogni angolo della mappa!",
        "screenDesc": "Cursore a manina aperta che diventa manina chiusa afferrando e traslando l'intera superficie della lavagna.",
        "teacherNoteAdult": "Funzionalità di Pan continuo bidirezionale: traslazione degli assi X/Y del viewport senza alterare le coordinate logiche dei nodi.",
        "screenshotRef": "tutorials-data/screenshots/mp001.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a manina aperta che diventa manina chiusa afferrando e traslando l'intera superficie della lavagna."
        }
      },
      {
        "stepNumber": 4,
        "title": "Gira la Rotellina",
        "textChild": "Ruota la rotellina del mouse: allontanati per vedere tutto o avvicinati per leggere i particolari.",
        "screenDesc": "Livello di zoom visualizzato in basso a destra (es. 25%, 50%, 100%, 200%) con slider e tasti BeOS + e -.",
        "teacherNoteAdult": "Zoom semantico centrato sul cursore: a livelli inferiori al 40% le miniature passano a rappresentazione compatta a etichetta.",
        "screenshotRef": "tutorials-data/screenshots/mp001.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Livello di zoom visualizzato in basso a destra (es. 25%, 50%, 100%, 200%) con slider e tasti BeOS + e -."
        }
      },
      {
        "stepNumber": 5,
        "title": "Sposta le Schede",
        "textChild": "Afferra una pergamena con il mouse e spostala: posiziona le stanze dove ti piace di più!",
        "screenDesc": "Scheda trascinata con evidenziazione dorata sui bordi e aggiornamento delle linee di connessione in tempo reale.",
        "teacherNoteAdult": "Modifica delle proprietà node.x e node.y memorizzate nella sessione; preservazione della topologia logica dei collegamenti.",
        "screenshotRef": "tutorials-data/screenshots/mp001.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Scheda trascinata con evidenziazione dorata sui bordi e aggiornamento delle linee di connessione in tempo reale."
        }
      },
      {
        "stepNumber": 6,
        "title": "La Bandierina Verde",
        "textChild": "La Pagina 1 ha una simpatica bandierina verde: è la porta d'ingresso da dove comincia il racconto!",
        "screenDesc": "Scheda della Pagina 1 con piccola bandierina verde BeOS e badge dorato INIZIO STORIA.",
        "teacherNoteAdult": "Marcatura visiva del Root Node dell'ipertesto; garantisce l'individuazione immediata della pagina iniziale di bootstrap.",
        "screenshotRef": "tutorials-data/screenshots/mp001.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Scheda della Pagina 1 con piccola bandierina verde BeOS e badge dorato INIZIO STORIA."
        }
      }
    ],
    "beosTip": "Se ti perdi nella mappa infinita, premi il tasto con il mirino Centra Tutto per ritrovare subito tutte le pagine!",
    "flashChallenge": [
      "Apri Map Studio e usa la rotellina del mouse per allontanarti fino a vedere tutte le pagine insieme.",
      "Tieni premuto Spazio e sposta la mappa verso l'angolo in alto a destra.",
      "Sposta la scheda della Pagina 2 sotto alla Pagina 1 e premi il tasto Centra Tutto!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla prima missione di Amico Map Studio! PAUSA Oggi saliamo a bordo di un elicottero magico PAUSA per guardare il nostro libro dall'alto! PAUSA Non più una sola pagina alla volta, PAUSA ma tutta la storia distesa davanti a noi come una mappa del tesoro!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite Map Studio: ecco la grande lavagna blu infinita! PAUSA Passo due: PAUSA ogni pagina è una pergamena colorata che mostra i disegni che avete fatto! PAUSA Passo tre: PAUSA tenete premuta la barra Spazio per volare da una parte all'altra della mappa! PAUSA Passo quattro: PAUSA girate la rotellina del mouse per allontanarvi o avvicinarvi come con un cannocchiale!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA prendete le pergamene con il mouse e disponetele sul tavolo come preferite! PAUSA Passo sei: PAUSA cercate la bandierina verde sulla Pagina Uno: PAUSA è la porta d'inizio della vostra avventura! PAUSA Ora provate la sfida del volo panoramico! PAUSA Buon viaggio tra le mappe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Guarda tutte le pagine della tua storia dall'alto come da un elicottero ed esplora la mappa!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp002.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "Aggiungi Nuove Stanze con un Clic e Collegale in Fila!",
    "titleTeacher": "Generazione Atomica Nodi Pagina nel Grafo, Calcolo Automatico Coordinate sullo Spazio 2D, Tracciamento Connettori Vettoriali e Navigazione Lineare Sequenziale",
    "goalChild": "Fai nascere nuove pagine direttamente sulla mappa e collegale con frecce ordinate!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Tasto Nuova Stanza",
        "textChild": "Clicca sul grande pulsante verde con la stella Nuova Pagina in alto a sinistra.",
        "screenDesc": "Barra superiore di Map Studio con riquadro giallo sul pulsante BeOS in rilievo ➕ Nuova Pagina.",
        "teacherNoteAdult": "Creazione istantanea del record di pagina nello store; calcolo dell'offset (x+240, y) per prevenire sovrapposizioni tra nodi.",
        "screenshotRef": "tutorials-data/screenshots/mp002.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore di Map Studio con riquadro giallo sul pulsante BeOS in rilievo ➕ Nuova Pagina."
        }
      },
      {
        "stepNumber": 2,
        "title": "Ecco la Pergamena",
        "textChild": "Zac! Una nuova pergamena bianca numerata compare subito accanto alle altre sul tavolo blu.",
        "screenDesc": "Nuova scheda visualizzata sulla griglia con il numero progressivo successivo e cornice azzurra di selezione attiva.",
        "teacherNoteAdult": "Registrazione nel manifest di progetto; la pagina viene immediatamente sincronizzata con la timeline di Amico Author.",
        "screenshotRef": "tutorials-data/screenshots/mp002.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Nuova scheda visualizzata sulla griglia con il numero progressivo successivo e cornice azzurra di selezione attiva."
        }
      },
      {
        "stepNumber": 3,
        "title": "Dai un Nome Chiaro",
        "textChild": "Fai clic sull'etichetta bianca e scrivi il nome della scena, come «La Riva del Fiume».",
        "screenDesc": "Campo di testo editabile nella testata della pergamena con cursore attivo e scritta in font Chicago BeOS.",
        "teacherNoteAdult": "Assegnazione della proprietà title/label del nodo; facilita l'indicizzazione e la comprensione della struttura narrativa.",
        "screenshotRef": "tutorials-data/screenshots/mp002.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Campo di testo editabile nella testata della pergamena con cursore attivo e scritta in font Chicago BeOS."
        }
      },
      {
        "stepNumber": 4,
        "title": "Prendi il Pallino",
        "textChild": "Guarda il cerchietto azzurro sul lato destro della pagina: è la presa della corda!",
        "screenDesc": "Evidenziatore giallo sul connettore circolare di output (Porta Destra) della scheda della Pagina 1.",
        "teacherNoteAdult": "Anchor port di uscita; attiva l'ascolto dell'evento pointerdown per l'estrazione del connettore elastico.",
        "screenshotRef": "tutorials-data/screenshots/mp002.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Evidenziatore giallo sul connettore circolare di output (Porta Destra) della scheda della Pagina 1."
        }
      },
      {
        "stepNumber": 5,
        "title": "Tira la Freccia",
        "textChild": "Trascina la corda verso la Pagina 2 finché non si aggancia con un bel clic magnetico!",
        "screenDesc": "Linea arancione curva Bézier che si allunga dal cerchietto di Pagina 1 ed entra nel connettore sinistro di Pagina 2.",
        "teacherNoteAdult": "Generazione della relazione orientata (sourceId ➔ targetId); snapping magnetico al connettore di input entro 20px.",
        "screenshotRef": "tutorials-data/screenshots/mp002.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Linea arancione curva Bézier che si allunga dal cerchietto di Pagina 1 ed entra nel connettore sinistro di Pagina 2."
        }
      },
      {
        "stepNumber": 6,
        "title": "Il Sentiero è Pronto",
        "textChild": "Compare una bella freccia arancione: il libro ora sa esattamente dove deve andare!",
        "screenDesc": "Connettore vettoriale stabilizzato con freccia direzionale orientata da sinistra verso destra.",
        "teacherNoteAdult": "Scrittura automatica dell'azione di navigazione predefinita; Author predispone il salto sequenziale alla pagina successiva.",
        "screenshotRef": "tutorials-data/screenshots/mp002.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Connettore vettoriale stabilizzato con freccia direzionale orientata da sinistra verso destra."
        }
      }
    ],
    "beosTip": "Tieni premuto Ctrl mentre clicchi sul tasto Nuova Pagina: ne creerai tre in fila già collegate tra loro con le frecce!",
    "flashChallenge": [
      "Crea una nuova pagina sulla mappa e nominala «Il Bosco delle Querce».",
      "Prendi il pallino azzurro della Pagina 1 e tiralo fino alla nuova pagina per collegarla.",
      "Sposta la nuova pagina più in basso e guarda la freccia curvarsi morbida senza mai staccarsi!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla seconda missione di Amico Map Studio! PAUSA Oggi impariamo a far crescere il nostro racconto direttamente dalla mappa! PAUSA Aggiungere nuove stanze e collegarle con sentieri precisi PAUSA è facile come unire i puntini di un disegno magico!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA guardate in alto a sinistra e premete il tasto verde Nuova Pagina! PAUSA Passo due: PAUSA ecco apparire una nuova pergamena pulita e numerata! PAUSA Passo tre: PAUSA toccate il titolo e scrivete il nome della scena, come Il Fiume Incantato! PAUSA Passo quattro: PAUSA guardate il cerchietto azzurro sul fianco destro della scheda!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA trascinate il filo verso la pagina successiva finché non sentite il clic magnetico! PAUSA Passo sei: PAUSA ecco tracciato il vostro primo sentiero narrativo! PAUSA Provate la sfida del Bosco delle Querce! PAUSA Buona costruzione a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Fai nascere nuove pagine direttamente sulla mappa e collegale con frecce ordinate!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp003.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "I Sentieri a Bivio: Crea le Scelte per il Lettore (Bivio del Cavaliere)!",
    "titleTeacher": "Architettura a Grafo Orientato Ipertestuale (Directed Graph Branching), Bivi Narrativi Decisionali a Y, Etichettatura degli Archi e Generazione Automatica di Bottoni Scelta in Author",
    "goalChild": "Disegna bivi a due o tre strade per far scegliere al lettore dove far proseguire la storia!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Grande Scelta",
        "textChild": "Le storie più belle hanno percorsi segreti: vuoi entrare nella grotta buia o salire sul monte?",
        "screenDesc": "Schermata con una pagina di bivio da cui si diramano due percorsi alternativi sulla mappa.",
        "teacherNoteAdult": "Introduzione al modello ipertestuale non lineare; trasformazione del lettore passivo in co-autore delle decisioni narrative.",
        "screenshotRef": "tutorials-data/screenshots/mp003.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con una pagina di bivio da cui si diramano due percorsi alternativi sulla mappa."
        }
      },
      {
        "stepNumber": 2,
        "title": "Posiziona le Strade",
        "textChild": "Metti la scheda della Grotta in alto e quella della Montagna in basso sulla mappa.",
        "screenDesc": "Due schede separate collocate verticalmente a destra della scheda di partenza (Pagina 2).",
        "teacherNoteAdult": "Disposizione spaziale a forcella (bivio a Y); allena alla visualizzazione geometrica delle ramificazioni logiche.",
        "screenshotRef": "tutorials-data/screenshots/mp003.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Due schede separate collocate verticalmente a destra della scheda di partenza (Pagina 2)."
        }
      },
      {
        "stepNumber": 3,
        "title": "Tira Due Frecce",
        "textChild": "Dalla Pagina di partenza tira una freccia verso la Grotta e una seconda freccia verso il Monte!",
        "screenDesc": "Due linee connettore arancioni che partono dalla stessa maniglia di uscita di Pagina 2 e raggiungono le due mete distinte.",
        "teacherNoteAdult": "Configurazione di multiple outgoing edges dal medesimo nodo; il sistema associa a ciascun arco un branchId univoco.",
        "screenshotRef": "tutorials-data/screenshots/mp003.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Due linee connettore arancioni che partono dalla stessa maniglia di uscita di Pagina 2 e raggiungono le due mete distinte."
        }
      },
      {
        "stepNumber": 4,
        "title": "Guarda il Bivio a Y",
        "textChild": "Sulla mappa si apre uno splendido bivio a forma di Y: la strada si sdoppia davvero!",
        "screenDesc": "Nodo a forcella con le due frecce divergenti chiaramente visibili sulla lavagna azzurra.",
        "teacherNoteAdult": "Rappresentazione canonica del grafo ad albero decisionale; previene ambiguità sui flussi di lettura possibili.",
        "screenshotRef": "tutorials-data/screenshots/mp003.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Nodo a forcella con le due frecce divergenti chiaramente visibili sulla lavagna azzurra."
        }
      },
      {
        "stepNumber": 5,
        "title": "Scrivi i Cartelli",
        "textChild": "Fai clic sulla prima freccia e scrivi «Scendi nella Grotta», poi sulla seconda «Sali sul Monte».",
        "screenDesc": "Etichette gialle BeOS posizionate a metà delle frecce con testo editabile per il cartello indicatore.",
        "teacherNoteAdult": "Attributo label dell'arco; questo testo definisce la dicitura predefinita per l'interazione del lettore.",
        "screenshotRef": "tutorials-data/screenshots/mp003.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Etichette gialle BeOS posizionate a metà delle frecce con testo editabile per il cartello indicatore."
        }
      },
      {
        "stepNumber": 6,
        "title": "Bottoni Pronti da Soli",
        "textChild": "Quando torni in Author, troverai già due pulsanti perfetti pronti da premere sulla pagina!",
        "screenDesc": "Schermata di Author con i due pulsanti 3D generati automaticamente con i testi dei cartelli della mappa.",
        "teacherNoteAdult": "Sincronizzazione automatica Dynamic Link: Map genera istantaneamente i componenti button con azione goto-page associata.",
        "screenshotRef": "tutorials-data/screenshots/mp003.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata di Author con i due pulsanti 3D generati automaticamente con i testi dei cartelli della mappa."
        }
      }
    ],
    "beosTip": "Puoi far ricongiungere le due strade diverse facendole entrare entrambe nella stessa pagina finale del castello!",
    "flashChallenge": [
      "Crea una pagina di partenza chiamata «Il Bivio nel Bosco».",
      "Aggiungi due nuove pagine e tira due frecce separate dalla partenza per creare una Y.",
      "Scrivi i cartelli sulle due frecce e controlla che portino a due finali diversi!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla terza missione di Amico Map Studio! PAUSA Oggi diventiamo veri maestri dei bivi narrativi! PAUSA Le storie a bivi sono speciali, PAUSA perché permettono al lettore di decidere cosa fare: PAUSA aprire la porta segreta o scappare a gambe levate? PAUSA Costruiamo la grande scelta sulla nostra mappa!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA pensate a una scena con una scelta difficile! PAUSA Passo due: PAUSA mettete le due pergamene di arrivo una sopra e una sotto! PAUSA Passo tre: PAUSA tirate due frecce separate che partono dalla stessa pagina! PAUSA Passo quattro: PAUSA guardate che meraviglia: la strada si divide in una grande ipsilon!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA cliccate sulle frecce e scrivete i cartelli per indicare la direzione! PAUSA Passo sei: PAUSA riaprendo il libro in Author troverete già i due pulsanti pronti per saltare! PAUSA Raccogliete la sfida del Bivio nel Bosco! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Disegna bivi a due o tre strade per far scegliere al lettore dove far proseguire la storia!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp004.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "Colora i Mondi della Storia: Bosco, Castello e Caverna!",
    "titleTeacher": "Color-Coding Semantico dei Nodi del Grafo, Raggruppamento Tematico dei Regni Narrativi, Filtri di Visualizzazione per Capitolo e Navigazione Cromatica Facilitata",
    "goalChild": "Colora le schede delle pagine per riconoscere a colpo d'occhio i diversi regni della tua storia!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "I Colori dei Luoghi",
        "textChild": "Nelle storie si cambia spesso posto: il verde per il bosco, il grigio per il castello!",
        "screenDesc": "Mappa con schede pagina contraddistinte da testate e bordi di colori diversi.",
        "teacherNoteAdult": "Semantica visiva basata su codifica cromatica; supporta l'orientamento cognitivo e la categorizzazione spaziale.",
        "screenshotRef": "tutorials-data/screenshots/mp004.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Mappa con schede pagina contraddistinte da testate e bordi di colori diversi."
        }
      },
      {
        "stepNumber": 2,
        "title": "Seleziona la Pagina",
        "textChild": "Fai clic sulla pergamena che parla del bosco per accendere il suo riquadro.",
        "screenDesc": "Scheda pagina selezionata con evidenziatore giallo brillante lungo tutto il perimetro BeOS.",
        "teacherNoteAdult": "Attivazione dello stato di focus sul nodo; visualizzazione delle proprietà tematiche nell'Inspector laterale.",
        "screenshotRef": "tutorials-data/screenshots/mp004.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Scheda pagina selezionata con evidenziatore giallo brillante lungo tutto il perimetro BeOS."
        }
      },
      {
        "stepNumber": 3,
        "title": "Apri il Barattolo Colori",
        "textChild": "Clicca sul quadratino colorato in alto sulla scheda: ecco i barattoli della tavolozza!",
        "screenDesc": "Flyout con palette BeOS a 8 colori vivaci (Verde Bosco, Blu Notte, Giallo Sole, Grigio Pietra).",
        "teacherNoteAdult": "Menu rapido nodeColor; assegna una classe stilistica memorizzata nei metadati del capitolo narrativo.",
        "screenshotRef": "tutorials-data/screenshots/mp004.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Flyout con palette BeOS a 8 colori vivaci (Verde Bosco, Blu Notte, Giallo Sole, Grigio Pietra)."
        }
      },
      {
        "stepNumber": 4,
        "title": "Assegna il Colore",
        "textChild": "Tocca il verde smeraldo: tutta la testata della pagina si veste subito del colore degli alberi!",
        "screenDesc": "La barra superiore della scheda assume una colorazione verde brillante con testo a contrasto bianco.",
        "teacherNoteAdult": "Aggiornamento della proprietà headerColor propagata istantaneamente al canvas e alla minimap radar.",
        "screenshotRef": "tutorials-data/screenshots/mp004.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "La barra superiore della scheda assume una colorazione verde brillante con testo a contrasto bianco."
        }
      },
      {
        "stepNumber": 5,
        "title": "Colora Tutto il Regno",
        "textChild": "Colora di verde tutte le stanze del bosco e di viola scuro quelle della caverna magica.",
        "screenDesc": "Grafo organizzato in due gruppi cromatici distinti: grappolo verde a sinistra e grappolo viola a destra.",
        "teacherNoteAdult": "Raggruppamento visivo senza barriere rigide; allena gli allievi al riconoscimento delle macro-aree dell'intreccio.",
        "screenshotRef": "tutorials-data/screenshots/mp004.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Grafo organizzato in due gruppi cromatici distinti: grappolo verde a sinistra e grappolo viola a destra."
        }
      },
      {
        "stepNumber": 6,
        "title": "Trova Subito la Scena",
        "textChild": "Allontanati con la rotellina: riconoscerai all'istante dove si trova ogni capitolo della favola!",
        "screenDesc": "Vista panoramica rimpicciolita al 30% con i regni cromatici perfettamente identificabili a colpo d'occhio.",
        "teacherNoteAdult": "Funzione radar visivo: la codifica cromatica preserva la leggibilità della struttura anche a bassi livelli di zoom.",
        "screenshotRef": "tutorials-data/screenshots/mp004.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Vista panoramica rimpicciolita al 30% con i regni cromatici perfettamente identificabili a colpo d'occhio."
        }
      }
    ],
    "beosTip": "Seleziona tre pagine insieme tenendo premuto Maiusc: potrai colorarle tutte dello stesso colore con un solo clic!",
    "flashChallenge": [
      "Scegli due pagine del tuo racconto ambientate all'aperto e colorale di verde smeraldo.",
      "Prendi la pagina ambientata di notte e tingila di blu oceano.",
      "Guarda la minimap radar in basso a destra e controlla come brillano i colori dei tuoi regni!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quarta missione di Amico Map Studio! PAUSA Oggi impariamo a dipingere la geografia delle nostre storie! PAUSA Quando un cavaliere attraversa una foresta ed entra in un castello buio, PAUSA i colori ci aiutano a non perderci mai PAUSA e a riconoscere ogni regno a colpo d'occhio!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA pensate ai luoghi della vostra storia: il verde per i boschi, PAUSA l'azzurro per il mare, PAUSA il grigio per i castelli! PAUSA Passo due: PAUSA toccate la pergamena della pagina che volete colorare! PAUSA Passo tre: PAUSA aprite il piccolo barattolo dei colori in cima alla scheda! PAUSA Passo quattro: PAUSA scegliete il verde per tingere il tetto della vostra stanza!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA colorate tutte le pagine dello stesso capitolo con lo stesso colore! PAUSA Passo sei: PAUSA allontanatevi con la rotellina del mouse: PAUSA ecco la mappa del vostro regno splendere luminosa! PAUSA Provate la sfida dei regni colorati! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Colora le schede delle pagine per riconoscere a colpo d'occhio i diversi regni della tua storia!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp005.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "Il Radar delle Pagine Sole: Trova e Salva i Vicoli Ciechi!",
    "titleTeacher": "Diagnostica Strutturale dell'Ipertesto, Rilevamento Automatico Nodi Orfani (Orphan Nodes) e Vicoli Ciechi (Dead Ends), Badge di Alert BeOS e Sincronizzazione Correttiva",
    "goalChild": "Trova le pagine dimenticate senza uscite e aggiungi una strada per non bloccare il lettore!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Cos'è una Pagina Sola?",
        "textChild": "Hai mai letto una storia dove arrivi in una stanza e non puoi più uscire? È un vicolo cieco!",
        "screenDesc": "Scheda pagina isolata senza alcuna freccia in uscita posizionata in un angolo della mappa.",
        "teacherNoteAdult": "Definizione di vicolo cieco (nodo pozzo privo di archi uscenti); causa comune di frustrazione nella fruizione ipertestuale.",
        "screenshotRef": "tutorials-data/screenshots/mp005.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Scheda pagina isolata senza alcuna freccia in uscita posizionata in un angolo della mappa."
        }
      },
      {
        "stepNumber": 2,
        "title": "Accendi il Radar",
        "textChild": "Clicca sul pulsante con il binocolo Ispezione: il computer cerca le pagine abbandonate.",
        "screenDesc": "Barra superiore con riquadro giallo sul pulsante BeOS in rilievo 🔍 Ispezione Struttura.",
        "teacherNoteAdult": "Esecuzione dell'algoritmo di analisi topologica (DFS/BFS traversal) alla ricerca di nodi non raggiungibili o privi di uscita.",
        "screenshotRef": "tutorials-data/screenshots/mp005.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore con riquadro giallo sul pulsante BeOS in rilievo 🔍 Ispezione Struttura."
        }
      },
      {
        "stepNumber": 3,
        "title": "Guarda il Triangolino Giallo",
        "textChild": "Sulla pergamena dimenticata si accende un triangolino giallo con punto esclamativo di pericolo!",
        "screenDesc": "Dettaglio del nodo evidenziato con contorno rosso lampeggiante e badge di allerta ⚠️ Pagina senza Uscita.",
        "teacherNoteAdult": "Notifica visuale non bloccante; segnala che la pagina non permette al lettore di proseguire la navigazione.",
        "screenshotRef": "tutorials-data/screenshots/mp005.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio del nodo evidenziato con contorno rosso lampeggiante e badge di allerta ⚠️ Pagina senza Uscita."
        }
      },
      {
        "stepNumber": 4,
        "title": "Tira la Freccia di Salvezza",
        "textChild": "Prendi il cerchietto azzurro della pagina sola e tiralo verso il gran finale della storia!",
        "screenDesc": "Freccia connettore trascinata dalla pagina isolata verso il nodo finale del racconto.",
        "teacherNoteAdult": "Creazione dell'arco di raccordo risolutivo; ripristino della connettività globale dell'ipertesto.",
        "screenshotRef": "tutorials-data/screenshots/mp005.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Freccia connettore trascinata dalla pagina isolata verso il nodo finale del racconto."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Triangolo Sparisce",
        "textChild": "Appena la freccia si aggancia, il segnale di pericolo si spegne felice: la strada è libera!",
        "screenDesc": "Il triangolo giallo scompare e il bordo del nodo torna del colore normale BeOS.",
        "teacherNoteAdult": "Ricalcolo deterministico in tempo reale; la chiusura del percorso valida formalmente la pagina.",
        "screenshotRef": "tutorials-data/screenshots/mp005.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il triangolo giallo scompare e il bordo del nodo torna del colore normale BeOS."
        }
      },
      {
        "stepNumber": 6,
        "title": "Collaudo col Semaforo Verde",
        "textChild": "Guarda il radar in alto: la luce diventa verde brillante! Nessun lettore resterà più intrappolato!",
        "screenDesc": "Indicatore generale della barra di stato commutato su ✅ Mappa Perfetta: Nessun Vicolo Cieco!.",
        "teacherNoteAdult": "Feedback formativo di auto-valutazione; garantisce che il libro sia pronto per l'esportazione finale senza errori.",
        "screenshotRef": "tutorials-data/screenshots/mp005.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Indicatore generale della barra di stato commutato su ✅ Mappa Perfetta: Nessun Vicolo Cieco!."
        }
      }
    ],
    "beosTip": "Se una pagina è proprio l'ultima della storia, tocca l'opzione «Traguardo Finale»: il computer saprà che lì il libro è finito!",
    "flashChallenge": [
      "Crea una pagina nuova e lasciala da sola senza frecce collegate.",
      "Premi il tasto Ispezione e osserva il triangolino giallo di pericolo accendersi sulla scheda.",
      "Collega la pagina alla copertina con una freccia e verifica che il semaforo torni verde!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quinta missione di Amico Map Studio! PAUSA Oggi diventiamo veri controllori del traffico narrativo! PAUSA Vi è mai capitato di finire in una via senza uscita PAUSA dove non si può più andare avanti né tornare indietro? PAUSA Con il Radar delle Pagine Sole, PAUSA nessun lettore si troverà mai bloccato dentro la vostra storia!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA una pagina sola è una stanza dove non c'è nessuna porta per uscire! PAUSA Passo due: PAUSA premete il pulsante del Binocolo per avviare il radar di controllo! PAUSA Passo tre: PAUSA guardate quel triangolino giallo di pericolo: PAUSA ci avvisa subito che manca una via di fuga! PAUSA Passo quattro: PAUSA prendete il filo della pagina e tiratelo verso la scena successiva!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA appena la freccia si aggancia, il segnale di allarme sparisce felice! PAUSA Passo sei: PAUSA guardate la spunta verde in cima allo schermo: PAUSA il vostro racconto scorre liscio e perfetto senza intoppi! PAUSA Provate la sfida del radar di salvezza! PAUSA Buon collaudo!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Trova le pagine dimenticate senza uscite e aggiungi una strada per non bloccare il lettore!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp006.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "Le Porte con il Lucchetto: Blocca un Sentiero finché non Trovi la Chiave!",
    "titleTeacher": "Gestione di Condizioni Logiche e Variabili di Stato (Flag Conditionals), Archi Vincolati nel Grafo Ipertestuale, Integrazione con l'Oggetto Contatore/Chiave e Bivi Condizionati",
    "goalChild": "Crea sentieri segreti che si aprono solo quando il lettore ha raccolto l'oggetto magico!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Porta Chiusa",
        "textChild": "Vuoi che il tesoro si apra solo se il cavaliere ha trovato la spada? Metti un lucchetto!",
        "screenDesc": "Mappa che mostra un sentiero verso il forziere dorato con icona di un lucchetto chiuso.",
        "teacherNoteAdult": "Concetto propedeutico di logica booleana: esecuzione condizionale (if/then) applicata alla navigazione ipertestuale.",
        "screenshotRef": "tutorials-data/screenshots/mp006.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Mappa che mostra un sentiero verso il forziere dorato con icona di un lucchetto chiuso."
        }
      },
      {
        "stepNumber": 2,
        "title": "Seleziona la Freccia",
        "textChild": "Clicca sulla freccia che porta al tesoro per far apparire la sua maniglia dorata.",
        "screenDesc": "Freccia connettore selezionata evidenziata di giallo con menu rapido contestuale sovrastante.",
        "teacherNoteAdult": "Accesso alle proprietà dell'arco relazionale; apertura del pannello di configurazione delle guardie logiche.",
        "screenshotRef": "tutorials-data/screenshots/mp006.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Freccia connettore selezionata evidenziata di giallo con menu rapido contestuale sovrastante."
        }
      },
      {
        "stepNumber": 3,
        "title": "Tasto con il Lucchetto",
        "textChild": "Clicca sull'icona del Lucchetto nella barra rapida: la freccia cambia forma e si protegge.",
        "screenDesc": "Riquadro giallo sul comando 🔒 Metti Lucchetto con comparsa del lucchetto a metà freccia.",
        "teacherNoteAdult": "Attivazione del flag conditional: true sull'arco; impedisce la navigazione predefinita se la condizione non è soddisfatta.",
        "screenshotRef": "tutorials-data/screenshots/mp006.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Riquadro giallo sul comando 🔒 Metti Lucchetto con comparsa del lucchetto a metà freccia."
        }
      },
      {
        "stepNumber": 4,
        "title": "Scegli la Chiave",
        "textChild": "Scegli quale oggetto serve: ad esempio la «Chiave Dorata» raccolta nella Pagina del Bosco!",
        "screenDesc": "Menu a tendina con elenco degli oggetti e contatori definiti nel progetto, con selezione su Chiave Dorata.",
        "teacherNoteAdult": "Associazione della variabile richiesta (requiredVariable === 'chiave_oro'); binding con lo stato globale del libro.",
        "screenshotRef": "tutorials-data/screenshots/mp006.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu a tendina con elenco degli oggetti e contatori definiti nel progetto, con selezione su Chiave Dorata."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Messaggio di Stop",
        "textChild": "Scrivi cosa dice il gioco se non hai la chiave: «La porta è sprangata, cerca la chiave nel bosco!»",
        "screenDesc": "Campo di testo editabile per il messaggio di feedback negativo visualizzato in un fumetto BeOS.",
        "teacherNoteAdult": "Definizione del fallbackMessage per l'utente; previene blocchi muti comunicando l'obiettivo da compiere.",
        "screenshotRef": "tutorials-data/screenshots/mp006.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Campo di testo editabile per il messaggio di feedback negativo visualizzato in un fumetto BeOS."
        }
      },
      {
        "stepNumber": 6,
        "title": "La Prova Magica",
        "textChild": "Quando il lettore tocca la chiave, il lucchetto si apre con un tintinnio e la porta si spalanca!",
        "screenDesc": "Il lucchetto a metà freccia che si apre diventando verde brillante con scintille dorate.",
        "teacherNoteAdult": "Risoluzione della condizione a runtime: il motore actionEngine.js valida il possesso del flag e sblocca il salto di pagina.",
        "screenshotRef": "tutorials-data/screenshots/mp006.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Il lucchetto a metà freccia che si apre diventando verde brillante con scintille dorate."
        }
      }
    ],
    "beosTip": "Puoi mettere anche un contatore di monete: il sentiero si aprirà solo se il lettore ne ha raccolte almeno tre!",
    "flashChallenge": [
      "Crea una pagina chiamata «Il Forziere del Tesoro» e collegala con una freccia.",
      "Metti il lucchetto sulla freccia e scrivi che serve la «Chiave d'Argento».",
      "Prova il libro: controlla che senza chiave la porta rimanga chiusa e ti chieda di cercarla!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla sesta missione di Amico Map Studio! PAUSA Oggi impariamo uno dei trucchi più appassionanti dei giochi di ruolo: PAUSA le porte con il lucchetto segreto! PAUSA Immaginate una grotta misteriosa PAUSA che si apre soltanto se avete trovato la chiave d'oro nel bosco! PAUSA Creiamo questa magia sulla nostra mappa!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA pensate a una stanza speciale dove si può entrare solo con un oggetto magico! PAUSA Passo due: PAUSA toccate la freccia che porta a quella stanza! PAUSA Passo tre: PAUSA premete il pulsante con il Lucchetto: PAUSA ecco apparire un bel lucchetto dorato sulla strada! PAUSA Passo quattro: PAUSA scegliete l'oggetto necessario, come la Chiave Magica o la Spada d'Argento!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA scrivete la frase che avvisa il lettore se non ha ancora trovato la chiave! PAUSA Passo sei: PAUSA appena raccoglierà l'oggetto giusto, il lucchetto scatterà e la porta si aprirà da sola! PAUSA Raccogliete la sfida del forziere segreto! PAUSA Buona avventura!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Crea sentieri segreti che si aprono solo quando il lettore ha raccolto l'oggetto magico!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp007.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "Il Trasloco degli Oggetti sulla Mappa: Sposta Cose da una Pagina all'Altra!",
    "titleTeacher": "Riorganizzazione Spaziale Inter-Pagina degli Asset, Drag & Drop di Oggetti sullo Schema a Grafo, Ispezione Rapida del Contenuto Nodi e Manutenzione Non Distruttiva",
    "goalChild": "Prendi un disegno o un testo e traslocalo in un'altra pagina direttamente dalla mappa!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Disegno nel Posto Sbagliato",
        "textChild": "Hai disegnato una splendida lanterna nella Pagina 1 ma ti serve nella Pagina 3? Nessun problema!",
        "screenDesc": "Due pergamene sulla mappa: la prima contiene la miniatura di una lanterna, la seconda è vuota.",
        "teacherNoteAdult": "Riconoscimento del bisogno di rifattorizzazione dell'impaginazione senza dover cancellare e ridisegnare l'asset.",
        "screenshotRef": "tutorials-data/screenshots/mp007.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Due pergamene sulla mappa: la prima contiene la miniatura di una lanterna, la seconda è vuota."
        }
      },
      {
        "stepNumber": 2,
        "title": "Guarda Dentro la Pagina",
        "textChild": "Clicca sulla linguetta gialla della pergamena: compaiono tutti gli oggetti che ci sono dentro!",
        "screenDesc": "La scheda pagina si allarga mostrando l'elenco degli elementi interni: 🖼️ Lanterna, 🅰️ Titolo, 🔘 Bottone.",
        "teacherNoteAdult": "Espansione del nodo in modalità Node-Inspector interno; visualizzazione analitica dell'array objects.",
        "screenshotRef": "tutorials-data/screenshots/mp007.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "La scheda pagina si allarga mostrando l'elenco degli elementi interni: 🖼️ Lanterna, 🅰️ Titolo, 🔘 Bottone."
        }
      },
      {
        "stepNumber": 3,
        "title": "Afferra l'Oggetto",
        "textChild": "Fai clic sul nome dell'oggetto con il mouse e tienilo premuto con decisione.",
        "screenDesc": "Cursore a manina chiusa che aggancia l'icona della Lanterna facendola fluttuare sulla mappa.",
        "teacherNoteAdult": "Inizio dell'operazione di drag-and-drop inter-nodo; estrazione del riferimento ID dell'oggetto selezionato.",
        "screenshotRef": "tutorials-data/screenshots/mp007.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a manina chiusa che aggancia l'icona della Lanterna facendola fluttuare sulla mappa."
        }
      },
      {
        "stepNumber": 4,
        "title": "Vola Sopra la Nuova Pagina",
        "textChild": "Trascina la lanterna attraverso la mappa fino a portarla sopra la scheda della Pagina 3!",
        "screenDesc": "Icona della lanterna trascinata con scia azzurra che sorvola il canvas verso la scheda di destinazione.",
        "teacherNoteAdult": "Rilevamento collisione puntatore con il bounding box del nodo target; feedback visivo di ricezione attiva.",
        "screenshotRef": "tutorials-data/screenshots/mp007.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona della lanterna trascinata con scia azzurra che sorvola il canvas verso la scheda di destinazione."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Bordo si Accende",
        "textChild": "Quando arrivi sopra la Pagina 3, la sua pergamena si illumina con un bordo dorato accogliente!",
        "screenDesc": "Scheda della Pagina 3 contornata da una linea dorata brillante con etichetta Rilascia Qui per Inserire.",
        "teacherNoteAdult": "Indicatore visivo di drop consentito; convalida di compatibilità tra formato dell'oggetto e pagina di destinazione.",
        "screenshotRef": "tutorials-data/screenshots/mp007.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Scheda della Pagina 3 contornata da una linea dorata brillante con etichetta Rilascia Qui per Inserire."
        }
      },
      {
        "stepNumber": 6,
        "title": "Trasloco Completato!",
        "textChild": "Rilascia il tasto del mouse: la lanterna è atterrata nella nuova pagina sana e salva!",
        "screenDesc": "La miniatura della lanterna compare all'interno della Pagina 3 scomparendo istantaneamente dalla Pagina 1.",
        "teacherNoteAdult": "Esecuzione atomica del trasferimento: rimozione dall'array objects sorgente e push nell'array target con Undo registrato.",
        "screenshotRef": "tutorials-data/screenshots/mp007.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "La miniatura della lanterna compare all'interno della Pagina 3 scomparendo istantaneamente dalla Pagina 1."
        }
      }
    ],
    "beosTip": "Puoi traslocare anche interi brani di testo o registrazioni di voce senza dover mai fare copia e incolla!",
    "flashChallenge": [
      "Apri una pagina con un disegno e tocca la sua linguetta per vedere gli oggetti dentro.",
      "Afferra il disegno col mouse e trascinalo sopra la scheda di un'altra pagina della mappa.",
      "Rilascia quando vedi il bordo oro e apri quella pagina in Author per verificare che sia atterrato!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla settima missione di Amico Map Studio! PAUSA Oggi scopriamo una comodità straordinaria: PAUSA il furgoncino dei traslochi delle pagine! PAUSA Vi è mai capitato di disegnare un personaggio o una pozione magica PAUSA e poi rendervi conto che serviva due pagine più avanti? PAUSA Con la mappa possiamo spostarlo in un solo secondo!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA guardate le cose disegnate dentro una pagina! PAUSA Passo due: PAUSA toccate la linguetta per aprire l'elenco degli oggetti! PAUSA Passo tre: PAUSA afferrate il disegno della lanterna con il mouse! PAUSA Passo quattro: PAUSA trascinatelo in volo sopra la mappa verso la pagina dove volete spostarlo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA aspettate che il bordo della nuova pagina diventi d'oro brillante! PAUSA Passo sei: PAUSA rilasciate il dito: PAUSA trasloco riuscito senza rifare nulla da capo! PAUSA Mettetevi alla prova con la sfida del trasloco volante! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Prendi un disegno o un testo e traslocalo in un'altra pagina direttamente dalla mappa!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp008.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "La Vista a Stella e la Vista ad Albero: Riordina la Scena in un Secondo!",
    "titleTeacher": "Algoritmi di Disposizione Automatica a Grafo (Auto-Layout Engine), Topologia Gerarchica ad Albero (Tree Layout) vs Topologia Radiale a Stella (Radial Star Layout) e Risoluzione Sovrapposizioni",
    "goalChild": "Riordina tutte le pagine sparpagliate con un solo tocco scegliendo la forma ad albero o a stella!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Mappa Disordinata",
        "textChild": "Hai creato 15 pagine, spostato schede e ora la mappa sembra un piatto di spaghetti intrecciati?",
        "screenDesc": "Grafo disordinato con frecce incrociate e schede pagina disposte a casaccio sulla lavagna.",
        "teacherNoteAdult": "Entropia visuale tipica della fase di ideazione libera; necessità di ricondurre la struttura a forme geometriche canoniche.",
        "screenshotRef": "tutorials-data/screenshots/mp008.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Grafo disordinato con frecce incrociate e schede pagina disposte a casaccio sulla lavagna."
        }
      },
      {
        "stepNumber": 2,
        "title": "I Due Tasti Magici",
        "textChild": "Guarda in alto a destra: trovi due pulsanti speciali con l'icona dell'Albero e della Stella!",
        "screenDesc": "Barra superiore destra con evidenziati i due pulsanti BeOS 🌲 Vista Albero e 🌟 Vista Stella.",
        "teacherNoteAdult": "Selettori dell'algoritmo di auto-layout; calcolano istantaneamente la nuova matrice di coordinate dei nodi.",
        "screenshotRef": "tutorials-data/screenshots/mp008.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore destra con evidenziati i due pulsanti BeOS 🌲 Vista Albero e 🌟 Vista Stella."
        }
      },
      {
        "stepNumber": 3,
        "title": "Premi Vista ad Albero",
        "textChild": "Clicca sull'Albero: in un batter d'occhio tutte le pagine si allineano in file perfette dall'alto in basso!",
        "screenDesc": "Le schede si dispongono a cascata gerarchica piramidale con frecce ortogonali nitide senza incroci.",
        "teacherNoteAdult": "Applicazione del layout gerarchico di Reingold-Tilford; ordina i nodi per livello di profondità rispetto alla radice.",
        "screenshotRef": "tutorials-data/screenshots/mp008.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Le schede si dispongono a cascata gerarchica piramidale con frecce ortogonali nitide senza incroci."
        }
      },
      {
        "stepNumber": 4,
        "title": "Perfetta per i Bivi",
        "textChild": "Con l'albero vedi subito come si allargano i rami delle scelte e dove portano i sentieri!",
        "screenDesc": "Dettaglio dei rami decisionali che divergono in modo simmetrico e chiaro verso i rispettivi finali.",
        "teacherNoteAdult": "Ideale per libri-game e favole ramificate: rende evidente l'equilibrio narrativo tra i diversi rami dell'avventura.",
        "screenshotRef": "tutorials-data/screenshots/mp008.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio dei rami decisionali che divergono in modo simmetrico e chiaro verso i rispettivi finali."
        }
      },
      {
        "stepNumber": 5,
        "title": "Premi Vista a Stella",
        "textChild": "Clicca sulla Stella: la pagina principale si piazza al centro e tutte le altre le girano attorno a cerchio!",
        "screenDesc": "Disposizione radiale con il nodo centrale circondato a corona circolare dagli altri nodi connessi.",
        "teacherNoteAdult": "Applicazione dell'algoritmo di disposizione circolare radiale; calcola angoli e raggi euclidei a passo costante.",
        "screenshotRef": "tutorials-data/screenshots/mp008.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Disposizione radiale con il nodo centrale circondato a corona circolare dagli altri nodi connessi."
        }
      },
      {
        "stepNumber": 6,
        "title": "Perfetta per le Guide",
        "textChild": "La stella è fantastica per le enciclopedie, dove dall'indice centrale puoi andare a esplorare ogni capitolo!",
        "screenDesc": "Mappa a raggiera perfetta per ipertesti informativi o guide tematiche scolastiche.",
        "teacherNoteAdult": "Ottimale per modelli a hub-and-spoke; evidenzia la centralità del menu o della dashboard rispetto ai contenuti satellite.",
        "screenshotRef": "tutorials-data/screenshots/mp008.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Mappa a raggiera perfetta per ipertesti informativi o guide tematiche scolastiche."
        }
      }
    ],
    "beosTip": "Se dopo il riordino vuoi spostare una singola pagina, puoi farlo liberamente: la mappa ricorderà la tua personalizzazione!",
    "flashChallenge": [
      "Metti le pagine della tua mappa tutte storte e sparpagliate a casaccio sul tavolo blu.",
      "Premi il pulsante Vista ad Albero e osserva le frecce raddrizzarsi da sole in un secondo.",
      "Premi il tasto Vista a Stella per trasformare la tua storia in un fiore rotondo con la copertina al centro!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti all'ottava missione di Amico Map Studio! PAUSA Oggi impariamo la magia dell'ordine istantaneo! PAUSA Quando inventiamo tante pagine nuove, PAUSA la mappa può diventare un po' pasticciata, PAUSA piena di frecce incrociate come un labirinto! PAUSA Ma con due pulsanti magici possiamo riordinare tutto in un solo batter d'occhio!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA niente paura se le pagine sembrano un piatto di spaghetti aggrovigliati! PAUSA Passo due: PAUSA guardate in alto a destra i pulsanti con l'Albero e la Stella! PAUSA Passo tre: PAUSA cliccate sulla Vista ad Albero: PAUSA zac! Le stanze si mettono in fila ordinata dall'alto verso il basso! PAUSA Passo quattro: PAUSA questa vista è perfetta per le storie a bivi, PAUSA per vedere come si aprono i rami dell'avventura!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA toccate ora la Vista a Stella: PAUSA la copertina va al centro e le altre pagine le fanno un girotondo attorno! PAUSA Passo sei: PAUSA fantastica per le enciclopedie e i musei digitali! PAUSA Provate la sfida del riordino ad albero e a stella! PAUSA Buon divertimento!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Riordina tutte le pagine sparpagliate con un solo tocco scegliendo la forma ad albero o a stella!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp009.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "I Portali Dimensionali: Collega Due Libri Diversi della Classe!",
    "titleTeacher": "Architettura Ipertestuale Multi-Libro Distribuita (open-external-book), Nodi Portale Federati nel Grafo, Risoluzione Relativa Path USB (libri/.html) e Saghe Cooperative d'Aula",
    "goalChild": "Crea portali magici per saltare dal tuo libro al libro scritto dai compagni di banco!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Grande Saga",
        "textChild": "Tu hai scritto il Capitolo 1 e il tuo amico il Capitolo 2? Uniteli insieme con un portale!",
        "screenDesc": "Mappa che mostra la fine del primo libro con un nodo speciale a forma di portale magico.",
        "teacherNoteAdult": "Comprensione del modello a federazione di ipertesti cooperativi; valorizzazione del lavoro di gruppo a puntate.",
        "screenshotRef": "tutorials-data/screenshots/mp009.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Mappa che mostra la fine del primo libro con un nodo speciale a forma di portale magico."
        }
      },
      {
        "stepNumber": 2,
        "title": "Lo Strumento Portale",
        "textChild": "Nella barra a sinistra clicca sull'icona della Porta delle Dimensioni col vortice dorato.",
        "screenDesc": "Barra laterale con evidenziatore giallo sul pulsante BeOS in rilievo 🌀 Portale tra Libri.",
        "teacherNoteAdult": "Istanziazione di un nodo di tipo external-book-portal; attiva il protocollo di navigazione inter-volume.",
        "screenshotRef": "tutorials-data/screenshots/mp009.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra laterale con evidenziatore giallo sul pulsante BeOS in rilievo 🌀 Portale tra Libri."
        }
      },
      {
        "stepNumber": 3,
        "title": "Scegli il Secondo Libro",
        "textChild": "Si apre il catalogo della classe: scegli il libro del tuo compagno con un clic!",
        "screenDesc": "Finestra di selezione con le copertine dei libri salvati nel catalogo d'aula e tasto Collega Libro.",
        "teacherNoteAdult": "Selezione del target dal database di classe (IndexedDB); salvataggio del targetBookSlug e della pagina d'ingresso.",
        "screenshotRef": "tutorials-data/screenshots/mp009.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di selezione con le copertine dei libri salvati nel catalogo d'aula e tasto Collega Libro."
        }
      },
      {
        "stepNumber": 4,
        "title": "La Pergamena Dorata",
        "textChild": "Sulla mappa nasce una scheda dorata speciale con il titolo del libro del tuo amico!",
        "screenDesc": "Nodo portale visualizzato sulla mappa con bordo dorato scintillante, icona a vortice e copertina del secondo volume.",
        "teacherNoteAdult": "Rappresentazione visiva differenziata dei nodi federati; chiara indicazione che l'approdo appartiene a un altro file.amico.",
        "screenshotRef": "tutorials-data/screenshots/mp009.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Nodo portale visualizzato sulla mappa con bordo dorato scintillante, icona a vortice e copertina del secondo volume."
        }
      },
      {
        "stepNumber": 5,
        "title": "Tira la Freccia al Portale",
        "textChild": "Collega l'ultima pagina del tuo racconto al portale dorato con la solita freccia!",
        "screenDesc": "Freccia connettore viola brillante che unisce l'ultima stanza del proprio racconto al portale del secondo libro.",
        "teacherNoteAdult": "Assegnazione dell'azione open-external-book con risoluzione deterministica del percorso relativo per la distribuzione USB.",
        "screenshotRef": "tutorials-data/screenshots/mp009.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Freccia connettore viola brillante che unisce l'ultima stanza del proprio racconto al portale del secondo libro."
        }
      },
      {
        "stepNumber": 6,
        "title": "Il Salto Dimensionale",
        "textChild": "Quando il lettore tocca il pulsante finale, il computer chiude il tuo libro e apre quello dell'amico!",
        "screenDesc": "Transizione scenica con effetto vortice e apertura immediata del capitolo successivo nel visualizzatore.",
        "teacherNoteAdult": "Esecuzione a runtime: navigazione continua verso./libri/.html#page=1 garantita sia in locale sia su supporto rimovibile.",
        "screenshotRef": "tutorials-data/screenshots/mp009.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Transizione scenica con effetto vortice e apertura immediata del capitolo successivo nel visualizzatore."
        }
      }
    ],
    "beosTip": "Potete creare una grande enciclopedia di classe dove ogni studente scrive un capitolo diverso collegato agli altri!",
    "flashChallenge": [
      "Crea un nodo Portale nella tua mappa usando lo strumento Porta col vortice.",
      "Scegli un secondo libro dalla lista della classe e collegagli l'ultima pagina della tua storia.",
      "Prova il salto con il tasto F2 e verifica che la pagina del tuo compagno si apra al tocco!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla nona missione di Amico Map Studio! PAUSA Oggi compiamo l'azione più grande di tutta la classe: PAUSA costruire un portale magico per viaggiare da un libro all'altro! PAUSA Immaginate che il vostro racconto finisca su un'astronave spaziale, PAUSA e che il libro del vostro compagno di banco PAUSA racconti cosa succede sul pianeta alieno! PAUSA Uniamo le nostre storie in un'unica gigantesca saga!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA parlate con i vostri compagni per decidere come unire i due capitoli! PAUSA Passo due: PAUSA toccate il pulsante con il vortice dorato del Portale tra Libri! PAUSA Passo tre: PAUSA scegliete il libro del vostro compagno dall'archivio della scuola! PAUSA Passo quattro: PAUSA ecco comparire sulla mappa una pergamena dorata con la copertina dell'altro libro!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA tirate la freccia dall'ultima pagina della vostra storia dritta dentro il portale! PAUSA Passo sei: PAUSA quando il lettore tocca il pulsante finale, PAUSA il libro vola dentro il racconto dell'amico senza mai fermarsi! PAUSA Raccogliete la sfida della grande saga di classe! PAUSA Buon viaggio tra le dimensioni!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Crea portali magici per saltare dal tuo libro al libro scritto dai compagni di banco!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Mp010.01",
    "module": "amico5-map",
    "status": "ready",
    "titleChild": "Il Teletrasporto col Doppio Clic e il Tasto Azzurro \"INVIA AD AMICO\"!",
    "titleTeacher": "Integrazione Bidirezionale \"Libro Vivo\" (@shared-ui/amicoBar.vue), Sincronizzazione Topologica Mappa-Editor, Azione Teletrasporto Double-Click ed Esportazione Vettoriale del Grafo",
    "goalChild": "Salta dentro qualsiasi pagina con un doppio clic e salva la nuova mappa nel libro con il tasto azzurro!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Volo e l'Atterraggio",
        "textChild": "Stai guardando la mappa e vuoi andare a scrivere subito nella Pagina 4? Usa il teletrasporto!",
        "screenDesc": "Schermata panoramica della mappa con il cursore posizionato sopra la pergamena della Pagina 4.",
        "teacherNoteAdult": "Transizione dall'overview strategica macro (Map) alla modifica microscopica del contenuto (Author).",
        "screenshotRef": "tutorials-data/screenshots/mp010.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata panoramica della mappa con il cursore posizionato sopra la pergamena della Pagina 4."
        }
      },
      {
        "stepNumber": 2,
        "title": "Doppio Clic Veloce",
        "textChild": "Fai doppio clic svelto col mouse o con il dito al centro della pergamena che vuoi aprire!",
        "screenDesc": "Due piccoli cerchi d'onda concentrici (effetto doppio clic) disegnati al centro della scheda selezionata.",
        "teacherNoteAdult": "Intercettazione dell'evento dblclick; invoca l'azione navigateToPageId con payload dell'ID di pagina.",
        "screenshotRef": "tutorials-data/screenshots/mp010.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Due piccoli cerchi d'onda concentrici (effetto doppio clic) disegnati al centro della scheda selezionata."
        }
      },
      {
        "stepNumber": 3,
        "title": "Atterraggio in Author",
        "textChild": "Magia! Map Studio si fa da parte e ti trovi già seduto nello scrittoio di Author sulla Pagina 4!",
        "screenDesc": "Finestra di Amico Author aperta istantaneamente in primo piano con la Pagina 4 pronta per essere scritta e colorata.",
        "teacherNoteAdult": "Switch contestuale di workspace; Author carica la pagina richiesta senza ricaricare l'applicazione o perdere lo stato.",
        "screenshotRef": "tutorials-data/screenshots/mp010.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di Amico Author aperta istantaneamente in primo piano con la Pagina 4 pronta per essere scritta e colorata."
        }
      },
      {
        "stepNumber": 4,
        "title": "Guarda la Barra in Alto",
        "textChild": "Quando hai finito di spostare frecce e bivi su Map, guarda la barra superiore a destra!",
        "screenDesc": "Barra superiore BeOS di Map Studio con riquadro giallo sul pulsante in rilievo 🔷 INVIA AD AMICO.",
        "teacherNoteAdult": "Localizzazione del comando di sincronizzazione atomica condiviso da tutti i moduli satellite della Suite.",
        "screenshotRef": "tutorials-data/screenshots/mp010.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore BeOS di Map Studio con riquadro giallo sul pulsante in rilievo 🔷 INVIA AD AMICO."
        }
      },
      {
        "stepNumber": 5,
        "title": "Clicca il Tasto Azzurro",
        "textChild": "Clicca su INVIA AD AMICO: la nuova mappa e tutti i suoi collegamenti entrano per sempre nel libro!",
        "screenDesc": "Cursore che preme il tasto azzurro con comparsa della notifica verde BeOS: «Struttura Mappa Aggiornata con Successo!».",
        "teacherNoteAdult": "Commit della topologia: salvataggio dei nodi e dei connettori nel formato canonico.amico e sincronizzazione delle azioni pulsante.",
        "screenshotRef": "tutorials-data/screenshots/mp010.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore che preme il tasto azzurro con comparsa della notifica verde BeOS: «Struttura Mappa Aggiornata con Successo!»."
        }
      },
      {
        "stepNumber": 6,
        "title": "L'Ipertesto Canta",
        "textChild": "Ora la mappa e il libro cantano insieme all'unisono: la tua favola interattiva è pronta da leggere!",
        "screenDesc": "Schermata con Author e Map affiancati sul desktop BeOS che mostrano la perfetta corrispondenza tra bottoni e frecce.",
        "teacherNoteAdult": "Chiusura formale dell'architettura circolare della Suite: i banchi satellite arricchiscono il Libro Vivo in modo continuo e non distruttivo.",
        "screenshotRef": "tutorials-data/screenshots/mp010.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con Author e Map affiancati sul desktop BeOS che mostrano la perfetta corrispondenza tra bottoni e frecce."
        }
      }
    ],
    "beosTip": "Se tieni Author e Map Studio aperti affiancati sul desktop, vedrai i bottoni nascere nella pagina nello stesso istante in cui tiri le frecce sulla mappa!",
    "flashChallenge": [
      "Dalla mappa fai doppio clic sulla Pagina 2 per atterrare al volo dentro Author.",
      "Scrivi una parola nella pagina, torna su Map e cambia la posizione di una freccia.",
      "Premi il tasto azzurro INVIA AD AMICO e prova il libro con F2 per ammirare la perfezione dei tuoi bivi!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla decima e ultima missione di Amico Map Studio! PAUSA Oggi impariamo a usare il potere più veloce di tutti: PAUSA il teletrasporto tra la mappa e la pagina scritta, PAUSA e la chiave d'oro per salvare la nostra avventura PAUSA con il grande pulsante azzurro Invia ad Amico!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA state guardando tutta la storia dall'alto come da un elicottero! PAUSA Passo due: PAUSA fate un bel doppio clic sulla pergamena dove volete andare a scrivere! PAUSA Passo tre: PAUSA zac! Atterrate al volo dentro Author, PAUSA con la penna in mano esattamente sulla pagina desiderata! PAUSA Passo quattro: PAUSA dopo aver sistemato le strade e i bivi sulla mappa, PAUSA guardate in alto a destra!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA toccate il grande pulsante azzurro: Invia ad Amico! PAUSA Passo sei: PAUSA tutti i collegamenti, i cartelli e i bivi PAUSA sono ora al sicuro dentro il vostro Libro Vivo! PAUSA Complimenti a tutti i piccoli e grandi cartografi di Amico Cinque!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Salta dentro qualsiasi pagina con un doppio clic e salva la nuova mappa nel libro con il tasto azzurro!",
      "prerequisites": [
        "Aver aperto Amico Map Studio dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-suite"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su001.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "Il Desktop Blu e il Dock NeXTSTEP: Benvenuti nella Grande Cabina di Regia di Amico 5!",
    "titleTeacher": "Inizializzazione della Shell Desktop BeOS R5, Dock NeXTSTEP Verticale a Destra (72px, 6 Tile scolpiti: Informazioni su Amico 5 con tab Il Progetto, Sistema/5 Spazi, Libro Vivo, Moduli, Catalogo, Guida Operativa), Layout Responsivo a Colonne delle Icone Desktop (desktopLayoutEngine.js) con Clamping al Viewport e Persistenza in LocalStorage",
    "goalChild": "Esplora il desktop blu BeOS, scopri il Dock NeXTSTEP a destra e impara ad aprire i 6 laboratori, il Catalogo e la Guida Operativa senza confusione!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Grande Mare Blu",
        "textChild": "Fai doppio clic su AVVIA AMICO 5: davanti a te si apre una grande scrivania blu pulita e rilassante!",
        "screenDesc": "Schermata desktop blu cobalto BeOS R5 (#336698), priva di elementi di disturbo o notifiche browser.",
        "teacherNoteAdult": "Inizializzazione della shell desktop integrata; riduzione del carico attentivo tramite ambiente WIMP protetto.",
        "screenshotRef": "tutorials-data/screenshots/su001.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata desktop blu cobalto BeOS R5 (#336698), priva di elementi di disturbo o notifiche browser."
        }
      },
      {
        "stepNumber": 2,
        "title": "Il Dock NeXTSTEP a Destra",
        "textChild": "Guarda sul lato destro dello schermo: c'è il Dock verticale con 6 mattonelle scolpite, il Coniglio Rosso di Informazioni su Amico 5, i 5 Spazi, i Moduli e la Guida!",
        "screenDesc": "Dock verticale NeXTSTEP a destra (larghezza 72px) con 6 tile scolpiti (Coniglio Rosso Informazioni su Amico 5, Sistema/5 Spazi, Libro Vivo, Moduli, Libri/Catalogo, Guida).",
        "teacherNoteAdult": "Dock laterale destro ancorato al viewport con safe-zone dedicata; centralizza la navigazione, i 5 spazi di lavoro, il Libro Vivo e la finestra Informazioni su Amico 5 (tab Il Progetto).",
        "screenshotRef": "tutorials-data/screenshots/su001.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dock verticale NeXTSTEP a destra (larghezza 72px) con 6 tile scolpiti (Coniglio Rosso Informazioni su Amico 5, Sistema/5 Spazi, Libro Vivo, Moduli, Libri/Catalogo, Guida)."
        }
      },
      {
        "stepNumber": 3,
        "title": "I Menu a Comparsa del Dock",
        "textChild": "Clicca sulle mattonelle del Dock: si aprono i cassetti per lanciare i 6 laboratori, il Catalogo dei libri e la Guida Operativa in una finestra BeOS interna!",
        "screenDesc": "Popover laterale del Dock NeXTSTEP aperto con accesso a Moduli (6 studi), Catalogo d'Aula, Informazioni su Amico 5 e Guida Operativa interna.",
        "teacherNoteAdult": "Router di sistema a popover; permette l'invocazione diretta dei 6 satelliti, della Guida Operativa interna e dei servizi d'aula senza aprire nuove schede browser.",
        "screenshotRef": "tutorials-data/screenshots/su001.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Popover laterale del Dock NeXTSTEP aperto con accesso a Moduli (6 studi), Catalogo d'Aula, Informazioni su Amico 5 e Guida Operativa interna."
        }
      },
      {
        "stepNumber": 4,
        "title": "Le Icone a Sinistra",
        "textChild": "Guarda a sinistra: le 8 icone colorate dei 6 banchi di lavoro, del Catalogo Aula e della Guida Operativa sono ordinate in fila insieme al Cestino!",
        "screenDesc": "Colonna sinistra con 8 icone BeOS (Author, Paint, Sound, Motion, Map, Music, Catalogo Aula, Guida Operativa) e icona Cestino in basso.",
        "teacherNoteAdult": "Disposizione automatica guidata da desktopLayoutEngine.js (1 colonna in Full HD, 2 colonne su 720p); garantisce allineamento su griglia ortogonale senza sovrapposizioni.",
        "screenshotRef": "tutorials-data/screenshots/su001.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Colonna sinistra con 8 icone BeOS (Author, Paint, Sound, Motion, Map, Music, Catalogo Aula, Guida Operativa) e icona Cestino in basso."
        }
      },
      {
        "stepNumber": 5,
        "title": "La Calamita delle Icone",
        "textChild": "Trascina un'icona con il mouse: se la rilasci, trova da sola il suo posto senza mai scappare fuori dallo schermo!",
        "screenDesc": "Icona trascinata che evidenzia l'effetto calamita con clamping automatico ai bordi visibili del monitor.",
        "teacherNoteAdult": "Gestione drag con coordinate limitate al viewport (clamping) e salvataggio dello stato in LocalStorage.",
        "screenshotRef": "tutorials-data/screenshots/su001.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona trascinata che evidenzia l'effetto calamita con clamping automatico ai bordi visibili del monitor."
        }
      },
      {
        "stepNumber": 6,
        "title": "Apri il Tuo Primo Banco",
        "textChild": "Fai doppio clic veloce su Author: ecco apparire la finestra grigia con la linguetta gialla sul tetto!",
        "screenDesc": "Finestra di Amico Author aperta al centro del desktop con linguetta gialla canarino e canvas di lavoro pronto.",
        "teacherNoteAdult": "Istanziazione del primo satellite iframe su porta 5174 (Zero Auto-Open all'avvio); verifica del binding bidirezionale con la shell.",
        "screenshotRef": "tutorials-data/screenshots/su001.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di Amico Author aperta al centro del desktop con linguetta gialla canarino e canvas di lavoro pronto."
        }
      }
    ],
    "beosTip": "Clicca sul Coniglio Rosso in cima al Dock a destra per aprire Informazioni su Amico 5 e leggere il manifesto del Progetto!",
    "flashChallenge": [
      "Conta le 8 icone sulla scrivania blu e trova l'icona di Author e il libro rosso della Guida Operativa.",
      "Apri il tile MODULI nel Dock a destra per leggere i nomi di tutti i sei laboratori d'arte e scrittura.",
      "Fai doppio clic su Author per aprire il tuo primo banco di lavoro e osservare il tetto giallo!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla prima missione di Amico Suite Hub! PAUSA Oggi entriamo nella grande cabina di regia PAUSA di tutta la nostra scuola digitale! PAUSA Avete presente la bottega di un grande mastro artigiano? PAUSA C'è una stanza spaziosa e ordinata, PAUSA con tutti i tavoli pronti per fare cose meravigliose!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA ecco la nostra scrivania blu rilassante e pulita! PAUSA Passo due: PAUSA guardate sul lato destro: ecco il Dock con sei mattonelle scolpite, il Coniglio Rosso, i cinque spazi e la Guida! PAUSA Passo tre: PAUSA cliccate sulle mattonelle del Dock: si aprono i cassetti per volare in tutti i laboratori! PAUSA Passo quattro: PAUSA a sinistra ci sono le otto icone dei mestieri, del Catalogo e della Guida Operativa, ordinate in fila come bravi soldatini!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA spostate un'icona: la calamita intelligente la tiene sempre in riga! PAUSA Passo sei: PAUSA doppio clic su Author: zac! Ecco la prima finestra col suo tetto giallo pronta per scrivere! PAUSA Provate la sfida del primo laboratorio! PAUSA Buona esplorazione a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Esplora il desktop blu BeOS, scopri il Dock NeXTSTEP a destra e impara ad aprire i 6 laboratori, il Catalogo e la Guida Operativa senza confusione!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su002.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "I 5 Spazi di Lavoro: Un Banco Pulito per Ogni Laboratorio Senza Chiudere Mai Nulla!",
    "titleTeacher": "Architettura a Desktop Multipli Virtuali (BeOS Workspaces 1–5), Isolamento Spaziale dei Processi Satellite, Preservazione dello Stato DOM/Wasm/AudioContext via v-show=\"win.workspace === activeWorkspace\" (Zero-Reload / Hot-Preservation) e Commutazione Rapida dal Tile Sistema del Dock NeXTSTEP o Scorciatoia da Tastiera",
    "goalChild": "Organizza il lavoro scolastico su 5 tavoli virtuali separati passando da uno all'altro senza ricaricare o perdere dati!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "I 5 Numerini Magici",
        "textChild": "Apri il tile Sistema nel Dock a destra e guarda i pulsanti numerati da 1 a 5: sono cinque grandi stanze separate della tua bottega!",
        "screenDesc": "Popover del tile Sistema nel Dock NeXTSTEP con selettore dei 5 Spazi di Lavoro (1–5) e numero 1 evidenziato attivo.",
        "teacherNoteAdult": "Attivazione del controller dei desktop virtuali BeOS; suddivide l'ambiente di lavoro in 5 contesti spaziali isolati.",
        "screenshotRef": "tutorials-data/screenshots/su002.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Popover del tile Sistema nel Dock NeXTSTEP con selettore dei 5 Spazi di Lavoro (1–5) e numero 1 evidenziato attivo."
        }
      },
      {
        "stepNumber": 2,
        "title": "La Mappa delle 5 Stanze",
        "textChild": "Spazio 1 Scrittura e Guida, 2 Pittura, 3 Suono e Musica, 4 Cartoni animati, 5 Mappe dei bivi!",
        "screenDesc": "Schema illustrativo che mostra la corrispondenza consigliata tra gli Spazi 1–5 e i laboratori della Suite.",
        "teacherNoteAdult": "Convenzione didattica consigliata per l'assegnazione dei processi nei 5 spazi: 1:Author/Guida, 2:Paint, 3:Sound/Music, 4:Motion, 5:Map.",
        "screenshotRef": "tutorials-data/screenshots/su002.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schema illustrativo che mostra la corrispondenza consigliata tra gli Spazi 1–5 e i laboratori della Suite."
        }
      },
      {
        "stepNumber": 3,
        "title": "Salta nella Stanza 2",
        "textChild": "Clicca sul tastino 2: lo scrittoio scompare dolcemente e ti trovi davanti al tavolo pulito del pittore!",
        "screenDesc": "Desktop commutato sullo Spazio 2 con finestra di Paint Studio in primo piano e scomparsa temporanea di Author.",
        "teacherNoteAdult": "Transizione di workspace gestita via CSS display/v-show; de-renderizza visivamente senza distruggere i processi DOM.",
        "screenshotRef": "tutorials-data/screenshots/su002.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Desktop commutato sullo Spazio 2 con finestra di Paint Studio in primo piano e scomparsa temporanea di Author."
        }
      },
      {
        "stepNumber": 4,
        "title": "Zero Memoria Persa!",
        "textChild": "Niente si cancella e niente si ricarica: torna al Tavolo 1 e ritroverai la penna sull'ultima parola scritta!",
        "screenDesc": "Ritorno allo Spazio 1 con testo, cursore e stato di Author intatti al 100% senza alcuna clessidra di attesa.",
        "teacherNoteAdult": "Preservazione Hot-State dello stack applicativo (AudioContext, Wasm canvas, DopeSheet); previene la perdita di dati per freeze.",
        "screenshotRef": "tutorials-data/screenshots/su002.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Ritorno allo Spazio 1 con testo, cursore e stato di Author intatti al 100% senza alcuna clessidra di attesa."
        }
      },
      {
        "stepNumber": 5,
        "title": "Sposta una Finestra",
        "textChild": "Fai clic destro sulla linguetta gialla e scegli Manda allo Spazio 1: porta la tavolozza vicino al testo!",
        "screenDesc": "Menu contestuale della linguetta con opzione ➡️ Sposta a Spazio... ➔ Spazio 1 selezionata con il mouse.",
        "teacherNoteAdult": "Riassegnazione dinamica dell'attributo window.workspace; consente il riordino agile degli applicativi in esecuzione.",
        "screenshotRef": "tutorials-data/screenshots/su002.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Menu contestuale della linguetta con opzione ➡️ Sposta a Spazio... ➔ Spazio 1 selezionata con il mouse."
        }
      },
      {
        "stepNumber": 6,
        "title": "Il Volo Rapido con Alt",
        "textChild": "Tieni premuto Alt e premi 1, 2, 3, 4 o 5 sulla tastiera: volerai tra le stanze alla velocità della luce senza mouse!",
        "screenDesc": "Indicatore numerico sul tile Sistema del Dock che segnala la commutazione istantanea del workspace via tastiera.",
        "teacherNoteAdult": "Abilitazione delle scorciatoie globali Alt+1..5; stimola la destrezza operativa e velocizza il passaggio tra codici.",
        "screenshotRef": "tutorials-data/screenshots/su002.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Indicatore numerico sul tile Sistema del Dock che segnala la commutazione istantanea del workspace via tastiera."
        }
      }
    ],
    "beosTip": "Se lo schermo ti sembra troppo pieno, non chiudere le finestre: mandane una nello Spazio 2 per fare subito spazio pulito!",
    "flashChallenge": [
      "Seleziona lo Spazio 1 dal Dock e scrivi una frase su Author.",
      "Salta allo Spazio 2 con un clic e fai un disegno con le tempere su Paint.",
      "Usa i tasti Alt+1 e Alt+2 per saltare avanti e indietro verificando che niente sia andato perso!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla seconda missione di Amico Suite Hub! PAUSA Avete presente quando a scuola PAUSA dovete fare tanti compiti diversi insieme? PAUSA Scrivere una poesia, dipingere un disegno, registrare una voce e suonare il flauto? PAUSA Se mettete tutto sullo stesso banco, PAUSA i fogli si sporcano e si fa una gran confusione! PAUSA BeOS ha la soluzione magica: i cinque Spazi di Lavoro!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA aprite il tile Sistema nel Dock a destra e guardate i cinque tastini numerati! PAUSA Passo due: PAUSA cinque stanze pulite per tutti i nostri mestieri: scrittura, disegno, suoni e musica, cartoni e mappe! PAUSA Passo tre: PAUSA cliccate sul numero due per volare subito nello studio di pittura! PAUSA Passo quattro: PAUSA e sapete qual è la meraviglia? Niente si cancella e niente si ricarica: tornate all'uno e il vostro testo è lì ad aspettarvi!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA clic destro sul tetto giallo per spostare una finestra nella stanza che volete! PAUSA Passo sei: PAUSA e con il tasto Alt più i numeri da uno a cinque, volate tra i tavoli come veri maghi dello spazio! PAUSA Provate la sfida del salto tra i banchi! PAUSA Buon lavoro a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Organizza il lavoro scolastico su 5 tavoli virtuali separati passando da uno all'altro senza ricaricare o perdere dati!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su003.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "La Linguetta Gialla e le Finestre: Sposta, Ingrandisci e Arrotola a Tapparella sul Tetto!",
    "titleTeacher": "Architettura del Window Manager BeOS R5 in Vue 3: Manipolazione Finestre con Cattura del Puntatore (setPointerCapture), Meccanismo di Arrotolamento/Compressione Verticale a 24px (Window Shade / Rollup via dblclick), Massimizzazione Adattiva nella safe-zone (getMaximizedSafeRect tra icone sinistra e Dock NeXTSTEP a destra), 5 Maniglie di Resize Vettoriale e Disattivazione Interferenze tramite Scudo Trasparente (.beos-drag-shield con overlay a z-index: 999999)",
    "goalChild": "Impara a muovere, ridimensionare, massimizzare e arrotolare a tapparella le finestre usando la linguetta gialla BeOS!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Tetto Giallo Canarino",
        "textChild": "Guarda la finestra: ha una splendida linguetta gialla canarino brillante sul tetto col suo nome scritto sopra!",
        "screenDesc": "Finestra BeOS con linguetta gialla (#FFD800) sfalsata a sinistra, bordo grigio 3D e titolo in grassetto scuro.",
        "teacherNoteAdult": "Design storico BeOS R5; la linguetta (tab) funge da elemento di trascinamento e identificatore visivo non ostruente.",
        "screenshotRef": "tutorials-data/screenshots/su003.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra BeOS con linguetta gialla (#FFD800) sfalsata a sinistra, bordo grigio 3D e titolo in grassetto scuro."
        }
      },
      {
        "stepNumber": 2,
        "title": "Afferra e Trascina",
        "textChild": "Metti la freccia del mouse sul giallo, tieni premuto e trascina: la finestra vola ovunque sul mare blu!",
        "screenDesc": "Finestra trascinata dolcemente sul desktop con contorno evidenziato e risposta immediata al puntatore.",
        "teacherNoteAdult": "Gestione drag tramite setPointerCapture; garantisce il tracciamento fluido del movimento anche ad alta velocità.",
        "screenshotRef": "tutorials-data/screenshots/su003.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra trascinata dolcemente sul desktop con contorno evidenziato e risposta immediata al puntatore."
        }
      },
      {
        "stepNumber": 3,
        "title": "Lo Scudo Invisibile",
        "textChild": "Mentre sposti la finestra, un vetro invisibile protegge i disegni sotto per evitare che il mouse si incastri!",
        "screenDesc": "Strato trasparente protettivo che ricopre l'iframe sottostante durante il movimento della finestra attiva.",
        "teacherNoteAdult": "Attivazione dinamica di.beos-drag-shield (overlay a z-index elevato); neutralizza l'inghiottimento degli eventi mouse da parte degli iframe.",
        "screenshotRef": "tutorials-data/screenshots/su003.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Strato trasparente protettivo che ricopre l'iframe sottostante durante il movimento della finestra attiva."
        }
      },
      {
        "stepNumber": 4,
        "title": "Doppio Clic: La Tapparella!",
        "textChild": "Fai doppio clic veloce sulla linguetta gialla: zac! La finestra si arrotola diventando una barretta sottile da 24 pixel!",
        "screenDesc": "Finestra arrotolata (Window Shade / Rollup) che mostra solo la barretta superiore col titolo, lasciando libero il banco.",
        "teacherNoteAdult": "Toggle dell'altezza finestra a 24px con overflow hidden; libera spazio utile senza minimizzare nella barra.",
        "screenshotRef": "tutorials-data/screenshots/su003.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra arrotolata (Window Shade / Rollup) che mostra solo la barretta superiore col titolo, lasciando libero il banco."
        }
      },
      {
        "stepNumber": 5,
        "title": "Tasto Zoom a Destra",
        "textChild": "Clicca sul quadratino a destra della linguetta: la finestra si allarga nella safe-zone centrale lasciando libere le icone a sinistra e il Dock a destra!",
        "screenDesc": "Pulsante di zoom BeOS premuto con la finestra che si espande esattamente nella safe-zone tra la colonna icone e il Dock NeXTSTEP.",
        "teacherNoteAdult": "Esecuzione di SYS_ZOOM tramite getMaximizedSafeRect; preserva sempre visibili le icone desktop a sinistra e il Dock NeXTSTEP a destra.",
        "screenshotRef": "tutorials-data/screenshots/su003.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante di zoom BeOS premuto con la finestra che si espande esattamente nella safe-zone tra la colonna icone e il Dock NeXTSTEP."
        }
      },
      {
        "stepNumber": 6,
        "title": "Tira gli Angoli (Resize)",
        "textChild": "Afferra l'angolino in basso a destra per allargare o stringere la finestra a tuo piacimento senza rompere i tasti!",
        "screenDesc": "Cursore a doppia freccia diagonale sull'angolino inferiore con limiti minimi di sicurezza visibili.",
        "teacherNoteAdult": "Ridimensionamento vincolato con soglie minime minWidth e minHeight; impedisce la corruzione del layout dei controlli interni.",
        "screenshotRef": "tutorials-data/screenshots/su003.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Cursore a doppia freccia diagonale sull'angolino inferiore con limiti minimi di sicurezza visibili."
        }
      }
    ],
    "beosTip": "Tieni tre finestre arrotolate a tapparella sul desktop come tre righelli colorati: clicchi due volte e riapri solo quella che ti serve!",
    "flashChallenge": [
      "Fai doppio clic sulla linguetta gialla di Author per arrotolarla a tapparella e vedere il mare blu.",
      "Fai di nuovo doppio clic per srotolarla e clicca sul quadratino di zoom per ingrandirla a tutto schermo.",
      "Afferra l'angolo in basso a destra e ridimensionala alla misura esatta del tuo quaderno!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla terza missione di Amico Suite Hub! PAUSA Oggi impariamo a governare le finestre del computer PAUSA come veri piloti dello spazio! PAUSA Guardate le nostre finestre: PAUSA hanno una splendida linguetta gialla solare come una fetta di formaggio dorato! PAUSA Non è lì solo per bellezza: PAUSA è la maniglia magica per fare meraviglie!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA guardate il tetto giallo col nome del programma! PAUSA Passo due: PAUSA afferrate il giallo e trascinate: la finestra si sposta docile e leggera ovunque volete! PAUSA Passo tre: PAUSA uno scudo trasparente invisibile protegge i disegni sottostanti da ogni inciampo! PAUSA Passo quattro: PAUSA doppio clic veloce sul giallo: zac! La finestra si arrotola a tapparella come una tendina da sole!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA toccate il quadratino a destra per ingrandirla a tutto schermo! PAUSA Passo sei: PAUSA tirate l'angolino in basso a destra per darle la misura perfetta che piace a voi! PAUSA Provate la sfida della tapparella magica! PAUSA Buon divertimento con le finestre!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Impara a muovere, ridimensionare, massimizzare e arrotolare a tapparella le finestre usando la linguetta gialla BeOS!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su004.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "Le Finestre Affiancate: Lavora con Due Banchi Insieme per Disegnare e Scrivere a Occhi Aperti!",
    "titleTeacher": "Co-Location Visiva e Tiling Parziale Multi-Modulo nello Stesso Spazio Virtuale (Author + Paint affiancati 50/50 o 60/40), Sincronizzazione Dynamic Link Locale e Monitoraggio del Carico RAM/Rendering",
    "goalChild": "Affianca la finestra di scrittura e quella di disegno sullo stesso schermo per creare e vedere i risultati in tempo reale!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Due Quaderni Aperti",
        "textChild": "Con Amico puoi mettere Author a sinistra e Paint a destra per scrivere la storia e dipingere nello stesso momento!",
        "screenDesc": "Schermata desktop con due finestre affiancate simmetricamente che occupano ciascuna metà display.",
        "teacherNoteAdult": "Concetto di co-location visiva; riduce l'affaticamento della memoria di lavoro visuo-spaziale negli allievi.",
        "screenshotRef": "tutorials-data/screenshots/su004.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata desktop con due finestre affiancate simmetricamente che occupano ciascuna metà display."
        }
      },
      {
        "stepNumber": 2,
        "title": "Sposta la Prima a Sinistra",
        "textChild": "Prendi la linguetta gialla di Author, spostala a filo del bordo sinistro e stringi la finestra a metà schermo.",
        "screenDesc": "Finestra di Author posizionata a sinistra (larghezza 50% viewport, altezza 100% meno safe-area).",
        "teacherNoteAdult": "Layout a mezza vista; calibrazione dei margini per mantenere leggibile l'editor di testo e i pulsanti di pagina.",
        "screenshotRef": "tutorials-data/screenshots/su004.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di Author posizionata a sinistra (larghezza 50% viewport, altezza 100% meno safe-area)."
        }
      },
      {
        "stepNumber": 3,
        "title": "Chiama il Secondo Banco",
        "textChild": "Apri Paint Studio nello stesso Spazio 1: la nuova finestra compare docile pronta per essere sistemata!",
        "screenDesc": "Finestra di Paint Studio sovrapposta parzialmente con i suoi strumenti di disegno visibili.",
        "teacherNoteAdult": "Coesistenza di due processi satellite attivi nello stesso workspace senza collisioni di risorse.",
        "screenshotRef": "tutorials-data/screenshots/su004.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di Paint Studio sovrapposta parzialmente con i suoi strumenti di disegno visibili."
        }
      },
      {
        "stepNumber": 4,
        "title": "Sistema il Secondo a Destra",
        "textChild": "Trascina la linguetta di Paint a destra: ecco fatto! Ora hai lo scrittore a sinistra e il pittore a destra!",
        "screenDesc": "Desktop diviso perfettamente in due metà operative ordinate: Author a sinistra e Paint a destra.",
        "teacherNoteAdult": "Disposizione a tessere (tiling manuale assistito); favorisce l'approccio laboratoriale cooperativo a coppie sulla stessa postazione.",
        "screenshotRef": "tutorials-data/screenshots/su004.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Desktop diviso perfettamente in due metà operative ordinate: Author a sinistra e Paint a destra."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Teletrasporto in Diretta",
        "textChild": "Disegna un castello su Paint e premi INVIA AD AMICO: guarda a sinistra, il castello atterra subito nel libro!",
        "screenDesc": "Disegno appena completato in Paint che si materializza istantaneamente sulla pagina aperta di Author.",
        "teacherNoteAdult": "Verifica immediata del Dynamic Link; il commit inter-modulo si manifesta visivamente senza cambiare finestra.",
        "screenshotRef": "tutorials-data/screenshots/su004.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Disegno appena completato in Paint che si materializza istantaneamente sulla pagina aperta di Author."
        }
      },
      {
        "stepNumber": 6,
        "title": "La Coppia degli Esploratori",
        "textChild": "Puoi fare la stessa cosa mettendo Author a sinistra e Map Studio a destra per costruire la mappa dei bivi!",
        "screenDesc": "Variante con Author affiancato al grafo ad albero di Map Studio per il controllo dei collegamenti ipertestuali.",
        "teacherNoteAdult": "Flessibilità dell'accoppiamento multi-modulo; supporta sia compiti grafici (Paint/Motion) sia compiti logico-strutturali (Map).",
        "screenshotRef": "tutorials-data/screenshots/su004.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Variante con Author affiancato al grafo ad albero di Map Studio per il controllo dei collegamenti ipertestuali."
        }
      }
    ],
    "beosTip": "Se ti serve tutto lo spazio su Paint per colorare un grande cielo, fai doppio clic su Author per arrotolarlo e allarga Paint!",
    "flashChallenge": [
      "Metti Author a sinistra e Paint a destra occupando ciascuno metà scrivania.",
      "Disegna una mela rossa su Paint e premi il tasto azzurro INVIA AD AMICO.",
      "Guarda la mela apparire nel libro a sinistra senza toccare nessun altro tasto!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quarta missione di Amico Suite Hub! PAUSA Avete presente quando a scuola PAUSA appoggiate sul banco due quaderni aperti insieme? PAUSA A sinistra il quaderno di italiano col racconto dei cavalieri, PAUSA e a destra il foglio con le matite e i colori a cera! PAUSA Potete guardare le parole con la coda dell'occhio mentre disegnate lo scudo del drago! PAUSA Oggi impariamo a fare proprio questo sul computer!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA apriamo Author e Paint insieme sullo stesso mare blu! PAUSA Passo due: PAUSA prendete il tetto giallo di Author e mettetelo comodo a sinistra! PAUSA Passo tre: PAUSA aprite Paint nello stesso tavolo! PAUSA Passo quattro: PAUSA portate Paint a destra: ecco lo scrittore e il pittore che si guardano negli occhi come grandi amici!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA disegnate una bella stella su Paint e tocco sul tasto azzurro Invia ad Amico: zac! La stella atterra all'istante sulla pagina a sinistra! PAUSA Passo sei: PAUSA potete fare lo stesso con la mappa dei bivi! PAUSA Provate la sfida dei due banchi affiancati! PAUSA Buon lavoro a quattro mani!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Affianca la finestra di scrittura e quella di disegno sullo stesso schermo per creare e vedere i risultati in tempo reale!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su005.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "La Scia di Briciole e lo Zainetto Magico: Viaggia tra i Laboratori Senza Perdere la Strada!",
    "titleTeacher": "Tracciamento della Navigazione Contestuale Gerarchica (LIFO Context Stack Router via contextBreadcrumbService.js), Breadcrumb Bar a Pillole Interattive, Storage Condiviso Cross-Module (Lo Zainetto / Shared Inventory) e Ritorno Atomico Guidato (\"Consegna e Torna\")",
    "goalChild": "Segui la scia di briciole per non perderti mai e usa lo Zainetto per portare disegni e suoni da un laboratorio all'altro!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Scia di Pollicino",
        "textChild": "Quando salti tra i laboratori, apri il tile del Libro Vivo nel Dock a destra: c'è la scia di tappe che segna la strada e ti riporta indietro con un clic!",
        "screenDesc": "Popover del tile Libro Vivo nel Dock NeXTSTEP con la scia di navigazione contestuale ([ 🧭 Mappa ] ➔ [ ✍️ Pagina 3 ] ➔ [ 🖌️ Paint ]) e il tasto Torna indietro.",
        "teacherNoteAdult": "Stack di contesto gerarchico LIFO gestito da contextStackService.js e integrato nel popover Libro Vivo di NextStepDock.vue.",
        "screenshotRef": "tutorials-data/screenshots/su005.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Popover del tile Libro Vivo nel Dock NeXTSTEP con la scia di navigazione contestuale ([ 🧭 Mappa ] ➔ [ ✍️ Pagina 3 ] ➔ [ 🖌️ Paint ]) e il tasto Torna indietro."
        }
      },
      {
        "stepNumber": 2,
        "title": "Sai Sempre Dove Sei",
        "textChild": "La scia ti dice da dove sei partito e dove ti trovi: non avrai mai paura di perderti nel castello della storia!",
        "screenDesc": "Evidenziazione visiva dell'ultima tessera attiva con bordo dorato e indicazione chiara del contesto di lavoro corrente.",
        "teacherNoteAdult": "Riduzione del disorientamento ipertestuale; fornisce ancoraggio cognitivo costante tra macro-struttura e micro-contenuto.",
        "screenshotRef": "tutorials-data/screenshots/su005.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Evidenziazione visiva dell'ultima tessera attiva con bordo dorato e indicazione chiara del contesto di lavoro corrente."
        }
      },
      {
        "stepNumber": 3,
        "title": "Salto nel Passato",
        "textChild": "Vuoi tornare subito alla mappa intera? Clicca sulla tessera con la bussola: ci voli in un battito di ciglia!",
        "screenDesc": "Clic sulla prima pillola 🧭 Mappa con chiusura del satellite e ripristino immediato della vista globale.",
        "teacherNoteAdult": "Navigazione a ritroso nello stack di contesto; dealloca i livelli intermedi ripristinando il focus primario.",
        "screenshotRef": "tutorials-data/screenshots/su005.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Clic sulla prima pillola 🧭 Mappa con chiusura del satellite e ripristino immediato della vista globale."
        }
      },
      {
        "stepNumber": 4,
        "title": "Lo Zainetto Magico",
        "textChild": "Clicca sull'icona dello zainetto a destra della barra: compare la tasca magica comune a tutti i laboratori!",
        "screenDesc": "Finestra a comparsa con icona dello zaino BeOS contenente la griglia delle creazioni recenti condivise.",
        "teacherNoteAdult": "Shared Inventory accessibile globalmente; archivio temporaneo di passaggio per risorse multimediali eterogenee.",
        "screenshotRef": "tutorials-data/screenshots/su005.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra a comparsa con icona dello zaino BeOS contenente la griglia delle creazioni recenti condivise."
        }
      },
      {
        "stepNumber": 5,
        "title": "Infila un Tesoro",
        "textChild": "Hai dipinto un fungo magico su Paint? Trascinalo dentro lo Zainetto: rimarrà al sicuro pronto per essere incollato ovunque!",
        "screenDesc": "Immagine del fungo trascinata nello slot dello Zainetto con comparsa di una miniatura e nome risorsa.",
        "teacherNoteAdult": "Memorizzazione dell'asset nel descrittore condiviso; rende la risorsa disponibile a tutti i satelliti senza commit finale.",
        "screenshotRef": "tutorials-data/screenshots/su005.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Immagine del fungo trascinata nello slot dello Zainetto con comparsa di una miniatura e nome risorsa."
        }
      },
      {
        "stepNumber": 6,
        "title": "Consegna e Torna!",
        "textChild": "Quando finisci il disegno, premi il pulsante verde Consegna e Torna: il disegno entra nel libro e tu torni alla pagina!",
        "screenDesc": "Pulsante verde con spunta ✅ Consegna e Torna ad Author che salva, chiude il satellite e riattiva la pagina.",
        "teacherNoteAdult": "Chiusura atomica del flusso contestuale; esegue il commit dei dati e srotola lo stack LIFO riportando l'allievo al chiamante.",
        "screenshotRef": "tutorials-data/screenshots/su005.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante verde con spunta ✅ Consegna e Torna ad Author che salva, chiude il satellite e riattiva la pagina."
        }
      }
    ],
    "beosTip": "Lo Zainetto viaggia con te ovunque: puoi infilarci una musica da Music Studio e tirarla fuori in Motion per far ballare il tuo pupazzo!",
    "flashChallenge": [
      "Guarda la scia di briciole in alto e leggi ad alta voce le tre tappe del tuo viaggio.",
      "Apri lo Zainetto Magico e infilaci dentro un disegno fatto con Paint Studio.",
      "Apri un'altra pagina di Author, apri lo Zainetto e incolla il disegno con un semplice trascinamento!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla quinta missione di Amico Suite Hub! PAUSA Avete presente la fiaba di Pollicino? PAUSA Per non perdersi nel fitto del bosco incantato, PAUSA il piccolo eroe lasciava cadere a terra PAUSA dei piccoli sassolini bianchi e luminosi! PAUSA Così, quando voleva tornare a casa, PAUSA bastava seguire la scia a ritroso! PAUSA Nella nostra scuola digitale abbiamo inventato la stessa meraviglia: PAUSA la Scia di Briciole!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA guardate in alto la barra delle briciole che segna ogni vostro passo! PAUSA Passo due: PAUSA sapete sempre da dove siete partiti e dove state lavorando! PAUSA Passo tre: PAUSA tocco sulla tessera della bussola: ed eccovi tornati alla mappa con un balzo! PAUSA Passo quattro: PAUSA e guardate a destra: c'è lo Zainetto Magico pronto ad aprirsi per voi!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA infilateci dentro un disegno, una musica o un rumore: viaggeranno con voi in tutte le stanze! PAUSA Passo sei: PAUSA premete il tasto verde Consegna e Torna: il lavoro si salva e voi tornate alla pagina come un lampo! PAUSA Provate la sfida dello Zainetto viaggiatore! PAUSA Buona avventura a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Segui la scia di briciole per non perderti mai e usa lo Zainetto per portare disegni e suoni da un laboratorio all'altro!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su006.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "Il Catalogo della Classe: La Grande Biblioteca Digitale con i Libri di Tutti!",
    "titleTeacher": "Gestione dell'Archivio Progetti d'Aula Locale (Zero-Cloud IndexedDB Persistence), Finestra Modale ClassroomCatalogModal.vue, Ricerca Full-Text e Filtraggio per Tag/Materia/Autore, Importazione/Esportazione Standalone.amico e Supporto Dual-Mode (\"Modifica\" vs \"Leggi\")",
    "goalChild": "Apri la biblioteca digitale della classe per cercare, leggere e modificare i libri scritti da te e dai tuoi compagni!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Trova la Libreria",
        "textChild": "Clicca sull'icona Catalogo Aula sul desktop oppure sulla mattonella LIBRI nel Dock a destra!",
        "screenDesc": "Icona BeOS Catalogo Aula sul desktop e tile LIBRI evidenziato nel Dock NeXTSTEP a destra.",
        "teacherNoteAdult": "Apertura del componente ClassroomCatalogModal.vue; centralizza la gestione dei file di progetto d'aula.",
        "screenshotRef": "tutorials-data/screenshots/su006.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona BeOS Catalogo Aula sul desktop e tile LIBRI evidenziato nel Dock NeXTSTEP a destra."
        }
      },
      {
        "stepNumber": 2,
        "title": "Gli Scaffali della Classe",
        "textChild": "Davanti a te si apre la biblioteca con tutte le copertine illustrate dei libri scritti da te e dai tuoi compagni!",
        "screenDesc": "Griglia di schede libro con copertina, titolo, nome dell'alunno autore, data e numero di pagine.",
        "teacherNoteAdult": "Visualizzazione del registro locale su IndexedDB; operatività zero-cloud e totale conformità alla privacy scolastica.",
        "screenshotRef": "tutorials-data/screenshots/su006.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Griglia di schede libro con copertina, titolo, nome dell'alunno autore, data e numero di pagine."
        }
      },
      {
        "stepNumber": 3,
        "title": "Cerca con una Parola",
        "textChild": "Ci sono tanti libri? Scrivi il tuo nome o la parola «Drago» nella casella di ricerca per trovare subito la storia!",
        "screenDesc": "Barra di ricerca in alto con testo digitato e filtraggio istantaneo delle schede corrispondenti.",
        "teacherNoteAdult": "Filtro reattivo su stringhe multiple (titolo, autore, tag tematico); facilita il reperimento rapido dei lavori d'aula.",
        "screenshotRef": "tutorials-data/screenshots/su006.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra di ricerca in alto con testo digitato e filtraggio istantaneo delle schede corrispondenti."
        }
      },
      {
        "stepNumber": 4,
        "title": "Importa da Chiavetta",
        "textChild": "Il maestro ti ha dato una storia su chiavetta? Clicca su 📥 Importa Libro: entra subito sullo scaffale!",
        "screenDesc": "Finestra di caricamento file che accetta archivi.amico con barra di scompattamento e verifica integrità.",
        "teacherNoteAdult": "Decompressione client-side del pacchetto ZIP.amico e registrazione dell'entità nel database locale del browser.",
        "screenshotRef": "tutorials-data/screenshots/su006.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di caricamento file che accetta archivi.amico con barra di scompattamento e verifica integrità."
        }
      },
      {
        "stepNumber": 5,
        "title": "Modifica o Leggi?",
        "textChild": "Sulla scheda trovi due tasti: la matita ✏️ Modifica per continuare a creare, o il libro verde 📖 Leggi per sfogliare!",
        "screenDesc": "Dettaglio della card del libro con pulsante giallo Modifica e pulsante verde Leggi ben distinti.",
        "teacherNoteAdult": "Separazione concettuale tra modalità di editing autoriale e modalità di fruizione protetta in sola lettura.",
        "screenshotRef": "tutorials-data/screenshots/su006.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Dettaglio della card del libro con pulsante giallo Modifica e pulsante verde Leggi ben distinti."
        }
      },
      {
        "stepNumber": 6,
        "title": "Il Libro si Apre",
        "textChild": "Clicca su Modifica: il catalogo si chiude e il tuo libro compare all'istante sullo scrittoio di Author pronto per te!",
        "screenDesc": "Transizione fluida con caricamento del progetto in Author e apertura immediata della prima pagina di lavoro.",
        "teacherNoteAdult": "Invocazione del loader di progetto in projectStore; reidratazione dell'intero albero di pagine, grafiche e suoni.",
        "screenshotRef": "tutorials-data/screenshots/su006.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Transizione fluida con caricamento del progetto in Author e apertura immediata della prima pagina di lavoro."
        }
      }
    ],
    "beosTip": "Se un libro vecchio non ti serve più, clicca sul cestino della sua scheda: sparirà dallo scaffale lasciando la biblioteca ordinata!",
    "flashChallenge": [
      "Apri il Catalogo della classe e conta quanti libri hanno scritto i tuoi compagni.",
      "Scrivi una parola nella barra di ricerca e trova la storia del castello incantato.",
      "Premi il tasto verde Leggi per goderti il libro a tutto schermo senza paura di cancellare le frasi!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla sesta missione di Amico Suite Hub! PAUSA Avete presente la biblioteca della nostra scuola? PAUSA Ci sono tanti scaffali di legno ordinati, PAUSA pieni zeppi di libri illustrati, fumetti e racconti avventurosi! PAUSA E sapete qual è la biblioteca più bella del mondo? PAUSA Quella dove i libri li avete scritti e disegnati proprio voi!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA cliccate sui libri colorati del Catalogo d'Aula! PAUSA Passo due: PAUSA guardate le copertine delle storie scritte da tutta la classe! PAUSA Passo tre: PAUSA digitate una parolina nella casella di ricerca per trovare il vostro libro al volo! PAUSA Passo quattro: PAUSA volete caricare un libro da chiavetta USB? Tasto Importa ed entra subito nello scaffale!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA scegliete se volete continuare a lavorare con la matita di Modifica, PAUSA o godervi la lettura col libro verde di Leggi! PAUSA Passo sei: PAUSA un clic e il vostro capolavoro si apre nello scrittoio! PAUSA Provate la sfida della biblioteca magica! PAUSA Buona lettura a tutti!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Apri la biblioteca digitale della classe per cercare, leggere e modificare i libri scritti da te e dai tuoi compagni!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su007.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "Lo Scrigno della Suite: Metti al Sicuro Tutti i Tuoi Banchi Aperti in un Solo File!",
    "titleTeacher": "Persistenza e Serializzazione dello Stato Desktop Multitasking (amicosuite-v1.0), Esportazione Parametrica della Disposizione Finestre (Posizioni, Dimensioni, Workspace di Assegnazione, Stato Rollup) e Ripristino Idempotente della Sessione Laboratoriale",
    "goalChild": "Salva la disposizione di tutte le finestre aperte in uno scrigno.amicosuite per ritrovare la tua bottega intatta la settimana dopo!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Quando il Tempo Stringe",
        "textChild": "Manca poco alla fine dell'ora: hai Author aperto, Paint a metà e la musica accesa: salviamo tutto insieme!",
        "screenDesc": "Schermata desktop con più finestre aperte su diversi spazi di lavoro prima della chiusura della lezione.",
        "teacherNoteAdult": "Problema didattico tipico dell'ora di informatica; necessità di salvare non solo i file, ma l'intera postazione di lavoro.",
        "screenshotRef": "tutorials-data/screenshots/su007.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata desktop con più finestre aperte su diversi spazi di lavoro prima della chiusura della lezione."
        }
      },
      {
        "stepNumber": 2,
        "title": "Apri il Tile Sistema nel Dock",
        "textChild": "Clicca sul tile Sistema nel Dock a destra per aprire i comandi della scrivania e lo Scrigno!",
        "screenDesc": "Popover del tile Sistema nel Dock NeXTSTEP aperto con evidenziazione sulla voce 💾 Salva Scrivania (.amicosuite).",
        "teacherNoteAdult": "Accesso alla funzione di snapshot del desktop; prepara la cattura dello stato geometrico e funzionale del Window Manager.",
        "screenshotRef": "tutorials-data/screenshots/su007.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Popover del tile Sistema nel Dock NeXTSTEP aperto con evidenziazione sulla voce 💾 Salva Scrivania (.amicosuite)."
        }
      },
      {
        "stepNumber": 3,
        "title": "Salva Scrivania",
        "textChild": "Clicca su Salva Scrivania (.amicosuite): compare la finestra dello scrigno magico pronto per custodire i banchi!",
        "screenDesc": "Finestra di dialogo BeOS con campo nome file e riepilogo delle finestre attive che verranno conservate.",
        "teacherNoteAdult": "Serializzazione in formato JSON schema amicosuite-v1.0 (array di finestre con coordinate X/Y/W/H, workspace, rollup, zIndex).",
        "screenshotRef": "tutorials-data/screenshots/su007.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di dialogo BeOS con campo nome file e riepilogo delle finestre attive che verranno conservate."
        }
      },
      {
        "stepNumber": 4,
        "title": "Dai un Nome allo Scrigno",
        "textChild": "Scrivi il nome, come «Scrivania_Gruppo_Giallo», e clicca Salva: si scarica un piccolo file leggero come una piuma!",
        "screenDesc": "File scaricato sul computer: Scrivania_Gruppo_Giallo.amicosuite con icona a bauletto BeOS dorato.",
        "teacherNoteAdult": "Generazione del payload salvato localmente; ingombro minimo (<5 KB) ideale per il salvataggio su chiavetta di classe.",
        "screenshotRef": "tutorials-data/screenshots/su007.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "File scaricato sul computer: Scrivania_Gruppo_Giallo.amicosuite con icona a bauletto BeOS dorato."
        }
      },
      {
        "stepNumber": 5,
        "title": "Riapri la Settimana Dopo",
        "textChild": "La lezione successiva accendi la Suite, apri il tile Sistema nel Dock a destra e scegli Apri Scrivania (.amicosuite) caricando il tuo file!",
        "screenDesc": "Selezione del file.amicosuite dal popover Sistema del Dock NeXTSTEP con indicatore di caricamento e riordino istantaneo.",
        "teacherNoteAdult": "Deserializzazione del layout; ripristino delle coordinate spaziali, dei workspace e dello stato di roll-up di ogni finestra.",
        "screenshotRef": "tutorials-data/screenshots/su007.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Selezione del file.amicosuite dal popover Sistema del Dock NeXTSTEP con indicatore di caricamento e riordino istantaneo."
        }
      },
      {
        "stepNumber": 6,
        "title": "Il Risveglio Istantaneo",
        "textChild": "Clack, clack, clack! Author riappare a sinistra, Paint a destra e la musica riparte: come se il tempo non fosse mai passato!",
        "screenDesc": "Desktop che si riconfigura perfettamente nella configurazione originaria con tutti i banchi pronti all'istante.",
        "teacherNoteAdult": "Idempotenza del ripristino; elimina il tempo morto di riallestimento dell'ambiente all'inizio della lezione successiva.",
        "screenshotRef": "tutorials-data/screenshots/su007.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Desktop che si riconfigura perfettamente nella configurazione originaria con tutti i banchi pronti all'istante."
        }
      }
    ],
    "beosTip": "Salva una scrivania speciale per ogni progetto: «Scrivania_Fiaba» per i cavalieri e «Scrivania_Scienze» per lo spazio!",
    "flashChallenge": [
      "Disponi due finestre sul desktop e arrotolane una a tapparella.",
      "Salva la scrivania dal tile Sistema nel Dock a destra dandole il nome «MiaBottega».",
      "Chiudi le finestre, riapri lo scrigno e guarda la tua bottega risvegliarsi identica in un secondo!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla settima missione di Amico Suite Hub! PAUSA Quante volte vi è capitato in aula di informatica PAUSA di sentire la campanella che suona all'improvviso? PAUSA Il maestro dice: ragazzi, dobbiamo spegnere tutto! PAUSA E voi avete tre finestre aperte insieme: il racconto, il disegno e la musica! PAUSA Niente panico: abbiamo lo Scrigno della Suite!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA non lasciate indietro nessun pezzetto della vostra fatica! PAUSA Passo due: PAUSA aprite il tile Sistema nel Dock a destra! PAUSA Passo tre: PAUSA toccate Salva Scrivania con il dischetto magico! PAUSA Passo quattro: PAUSA date un bel nome al vostro scrigno, come Scrivania del Gruppo Giallo!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA la settimana dopo basterà un clic su Apri Scrivania! PAUSA Passo sei: PAUSA clack, clack, clack: Author a sinistra, Paint a destra e la musica pronta: PAUSA esattamente come l'avevate lasciata sette giorni fa! PAUSA Provate la sfida dello scrigno magico! PAUSA Buona custodia a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Salva la disposizione di tutte le finestre aperte in uno scrigno.amicosuite per ritrovare la tua bottega intatta la settimana dopo!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su008.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "La Raccolta per Chiavetta USB: Prepara la Mostra dei Libri per Mamma e Papà con un Solo Clic!",
    "titleTeacher": "Esportazione della Raccolta Ipermediale d'Aula (classroomExportService.js), Generazione del Manifest Relazionale (indice_aula.json), Delegazione della Compilazione Standalone ad Amico Author (AMICO_EXPORT_CATALOG_USB), Struttura del Volume USB Portabile (CLICCA_QUI_PER_INIZIARE.html + libri/*.html) e Distribuzione Zero-Server Cross-Platform",
    "goalChild": "Esporta tutti i libri della classe in una chiavetta USB con il portale di benvenuto per fare la mostra a casa con le famiglie!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Il Giorno della Mostra",
        "textChild": "Tutti i compagni hanno finito i libri: come facciamo a farli leggere a mamma e papà a casa senza installare nulla?",
        "screenDesc": "Schermata con il catalogo d'aula gremito di copertine e l'illustrazione di una chiavetta USB pronta.",
        "teacherNoteAdult": "Fase conclusiva del percorso didattico; finalizzazione dell'opera ipermediale per la restituzione pubblica e familiare.",
        "screenshotRef": "tutorials-data/screenshots/su008.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schermata con il catalogo d'aula gremito di copertine e l'illustrazione di una chiavetta USB pronta."
        }
      },
      {
        "stepNumber": 2,
        "title": "Il Tasto Dorato della USB",
        "textChild": "Nel Catalogo della classe clicca sul grande pulsante dorato 💽 Prepara Raccolta per Chiavetta USB!",
        "screenDesc": "Barra superiore del Catalogo con grande pulsante dorato BeOS in rilievo 3D accompagnato dall'icona floppy/disco.",
        "teacherNoteAdult": "Invocazione del classroomExportService.js; avvia la procedura guidata di packaging dell'archivio d'aula.",
        "screenshotRef": "tutorials-data/screenshots/su008.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra superiore del Catalogo con grande pulsante dorato BeOS in rilievo 3D accompagnato dall'icona floppy/disco."
        }
      },
      {
        "stepNumber": 3,
        "title": "Scegli i Libri da Esporre",
        "textChild": "Spunta la casella ✅ Seleziona Tutti i Libri per impacchettare i capolavori di tutta la classe in un colpo solo!",
        "screenDesc": "Elenco dei libri con caselle di selezione spuntate e contatore: «24 libri pronti per la mostra».",
        "teacherNoteAdult": "Selezione batch dei progetti; consente l'esclusione di bozze incomplete e la valorizzazione delle opere finite.",
        "screenshotRef": "tutorials-data/screenshots/su008.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Elenco dei libri con caselle di selezione spuntate e contatore: «24 libri pronti per la mostra»."
        }
      },
      {
        "stepNumber": 4,
        "title": "La Scatola Magica si Chiude",
        "textChild": "Clicca su Crea Raccolta: la Suite compila i libri leggeri e prepara l'indice segreto dell'aula (indice_aula.json)!",
        "screenDesc": "Barra di avanzamento con animazione di libri che entrano in una scatola regalo e messaggio di successo.",
        "teacherNoteAdult": "Generazione dell'archivio compresso ZIP contenente il manifest relazionale e i volumi HTML5 standalone.",
        "screenshotRef": "tutorials-data/screenshots/su008.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra di avanzamento con animazione di libri che entrano in una scatola regalo e messaggio di successo."
        }
      },
      {
        "stepNumber": 5,
        "title": "La Chiavetta coi Libri",
        "textChild": "Apri la chiavetta USB: dentro trovi la cartella dei libri e il file con la stella: CLICCA_QUI_PER_INIZIARE.html!",
        "screenDesc": "Finestra del file manager con cartella libri/ e il file CLICCA_QUI_PER_INIZIARE.html in primo piano.",
        "teacherNoteAdult": "Struttura portabile standard zero-server; funziona tramite protocollo locale file:/// senza blocchi CORS.",
        "screenshotRef": "tutorials-data/screenshots/su008.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra del file manager con cartella libri/ e il file CLICCA_QUI_PER_INIZIARE.html in primo piano."
        }
      },
      {
        "stepNumber": 6,
        "title": "Si Apre la Mostra a Casa!",
        "textChild": "A casa fai doppio clic su CLICCA QUI PER INIZIARE: si apre lo scaffale di legno con tutti i libri pronti da sfogliare!",
        "screenDesc": "Browser a tutto schermo con lo scaffale digitale d'aula, ricerca per autore e apertura istantanea dei libri al tocco.",
        "teacherNoteAdult": "Fruizione universale cross-platform su PC Windows, Mac, Linux, Chromebook e tablet senza connessione internet.",
        "screenshotRef": "tutorials-data/screenshots/su008.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Browser a tutto schermo con lo scaffale digitale d'aula, ricerca per autore e apertura istantanea dei libri al tocco."
        }
      }
    ],
    "beosTip": "Insieme alla chiavetta USB, stampa su cartoncino il titolo della tua storia e regalalo ai genitori come vero biglietto da cinema!",
    "flashChallenge": [
      "Seleziona due libri della classe dal Catalogo e clicca sul tasto dorato della Raccolta USB.",
      "Apri la cartella creata e trova il file con la stella CLICCA_QUI_PER_INIZIARE.html.",
      "Fai doppio clic sul file per vedere lo scaffale dei libri aprirsi nel browser come per magia!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti all'ottava missione di Amico Suite Hub! PAUSA Oggi è un giorno di grande festa! PAUSA Nelle scorse settimane abbiamo scritto storie, dipinto draghi, PAUSA animato personaggi e composto musiche meravigliose! PAUSA Ora tutti questi capolavori sono pronti PAUSA per uscire dalla scuola e farsi ammirare a casa dalle famiglie! PAUSA Ma come portarli a casa? Con la Raccolta USB!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA prepariamo la mostra dei libri per mamma e papà! PAUSA Passo due: PAUSA toccate il grande pulsante dorato Prepara Raccolta USB! PAUSA Passo tre: PAUSA spuntate la casella Seleziona Tutti i Libri per fare una festa di classe completa! PAUSA Passo quattro: PAUSA la Suite compila tutto e prepara la scatola magica in pochi secondi!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA dentro la chiavetta trovate il file con la stella: Clicca Qui Per Iniziare! PAUSA Passo sei: PAUSA a casa doppio clic: ed ecco aprirsi lo scaffale di legno dei nostri libri senza bisogno di Internet! PAUSA Provate la sfida della mostra su chiavetta! PAUSA Buona festa a tutti i giovani autori!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Esporta tutti i libri della classe in una chiavetta USB con il portale di benvenuto per fare la mostra a casa con le famiglie!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su009.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "Il Libro Libero (HTML5): Guarda la Tua Storia su Qualsiasi Computer, Tablet o Telefono Senza Installare Nulla!",
    "titleTeacher": "Pipeline di Compilazione HTML5 Standalone Zero-Server (Single-File / Self-Contained Web Runtime), Incapsulamento Inline degli Asset (Base64 Data-URI / ArrayBuffer per Web Audio e Sprite Animati), Esecuzione Cross-Platform su Protocollo Locale file:/// e Compatibilità Nativa con Monitor Interattivi Touch/LIM, ChromeOS, iOS e Android",
    "goalChild": "Trasforma il tuo libro in un unico file HTML5 libero da inviare a chiunque e da sfogliare su qualsiasi schermo senza programmi aggiuntivi!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "Cantiere e Libro Finito",
        "textChild": "Il file.amico è il tuo cantiere di lavoro; il Libro Libero HTML5 è il volume rilegato pronto per viaggiare nel mondo!",
        "screenDesc": "Schema illustrativo che mostra la differenza tra il cantiere aperto (.amico) e il libro finito pronto (.html).",
        "teacherNoteAdult": "Concetto fondamentale di compilazione autonoma; separa l'ambiente di authoring dal runtime fruitivo finale.",
        "screenshotRef": "tutorials-data/screenshots/su009.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Schema illustrativo che mostra la differenza tra il cantiere aperto (.amico) e il libro finito pronto (.html)."
        }
      },
      {
        "stepNumber": 2,
        "title": "Il Mappamondo nel Catalogo",
        "textChild": "Sulla scheda del tuo libro clicca sul pulsante azzurro con il mondo: 🌐 Esporta HTML5 Standalone!",
        "screenDesc": "Pulsante BeOS azzurro con icona mappamondo 3D premuto sulla card del libro selezionato nel catalogo.",
        "teacherNoteAdult": "Innesco della pipeline di bundling; compila codice, stili, logica interattiva e asset in un singolo file monolitico.",
        "screenshotRef": "tutorials-data/screenshots/su009.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Pulsante BeOS azzurro con icona mappamondo 3D premuto sulla card del libro selezionato nel catalogo."
        }
      },
      {
        "stepNumber": 3,
        "title": "La Fusione Invisibile",
        "textChild": "Il computer fonde insieme testi, disegni, voci, rumori, musiche e cartoni in un solo piccolo file leggero!",
        "screenDesc": "Barra di elaborazione rapida con messaggi: «Compressione immagini... Incorporamento audio... Generazione runtime HTML5».",
        "teacherNoteAdult": "Conversione degli asset in stringhe Base64 Data-URI e blob Wasm; garantisce la totale indipendenza da risorse remote.",
        "screenshotRef": "tutorials-data/screenshots/su009.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Barra di elaborazione rapida con messaggi: «Compressione immagini... Incorporamento audio... Generazione runtime HTML5»."
        }
      },
      {
        "stepNumber": 4,
        "title": "Salva il File.html",
        "textChild": "Salva il file sul computer, come «Il_Castello_Magico.html»: pesa pochissimo e viaggia comodo come una lettera!",
        "screenDesc": "Finestra di salvataggio file del sistema operativo con estensione.html e peso ridotto (<15 MB).",
        "teacherNoteAdult": "Archiviazione dell'artefatto digitale; rispetta gli standard W3C garantendo accessibilità e longevità nel tempo.",
        "screenshotRef": "tutorials-data/screenshots/su009.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di salvataggio file del sistema operativo con estensione.html e peso ridotto (<15 MB)."
        }
      },
      {
        "stepNumber": 5,
        "title": "Spegni Internet e Apri",
        "textChild": "Stacca pure il Wi-Fi e fai doppio clic: si apre subito Chrome, Safari o Edge e la storia canta senza attese!",
        "screenDesc": "Browser web in esecuzione a tutto schermo su file:/// senza connessione internet attiva.",
        "teacherNoteAdult": "Verifica dell'esecuzione completamente offline; elimina ogni dipendenza da server esterni o abbonamenti cloud.",
        "screenshotRef": "tutorials-data/screenshots/su009.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Browser web in esecuzione a tutto schermo su file:/// senza connessione internet attiva."
        }
      },
      {
        "stepNumber": 6,
        "title": "Sfoglia col Dito sul Tablet",
        "textChild": "Tocca lo schermo con il dito sul tablet o sulla LIM: le pagine si sfogliano e i suoni scattano come in un film vero!",
        "screenDesc": "Tablet tenuto in mano dall'alunno con il libro interattivo che risponde ai gesti touch con animazioni a 60 fps.",
        "teacherNoteAdult": "Piena compatibilità touch (Pointer Events); supporta la fruizione inclusiva su dispositivi mobili e grandi schermi touch.",
        "screenshotRef": "tutorials-data/screenshots/su009.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Tablet tenuto in mano dall'alunno con il libro interattivo che risponde ai gesti touch con animazioni a 60 fps."
        }
      }
    ],
    "beosTip": "Se carichi il file.html su un tablet e lo aggiungi alla schermata iniziale, diventerà una vera icona come le app dei grandi!",
    "flashChallenge": [
      "Esporta il tuo libro in formato HTML5 con il pulsante azzurro del mappamondo.",
      "Spegni la connessione internet del computer di scuola e fai doppio clic sul file.",
      "Sfoglia tutte le pagine fino alla fine con l'audio acceso verificando che tutto canti e si muova alla perfezione!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla nona missione di Amico Suite Hub! PAUSA Avete presente quando un muratore finisce di costruire una casa? PAUSA Toglie le impalcature, ripone la cazzuola e consegna la chiave della porta ai proprietari! PAUSA Con il nostro libro succede la stessa cosa! PAUSA Quando la storia è finita, PAUSA è tempo di trasformarla in un Libro Libero!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA separiamo il cantiere degli attrezzi dal libro finito per i lettori! PAUSA Passo due: PAUSA aprite il Catalogo e toccate il pulsante azzurro col mappamondo! PAUSA Passo tre: PAUSA il computer fonde insieme parole, disegni, cartoni e musiche in un solo file leggero! PAUSA Passo quattro: PAUSA salvate il vostro file punto-acca-ti-emme-elle sul computer!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA staccate pure Internet e fate doppio clic: la storia parte subito limpida e veloce! PAUSA Passo sei: PAUSA toccate lo schermo sul tablet o sulla LIM: le pagine volano e i personaggi saltano al vostro comando! PAUSA Provate la sfida del Libro Libero! PAUSA Buona distribuzione a tutti i giovani editori!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Trasforma il tuo libro in un unico file HTML5 libero da inviare a chiunque e da sfogliare su qualsiasi schermo senza programmi aggiuntivi!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  },
  {
    "id": "Su010.01",
    "module": "amico5-suite",
    "status": "ready",
    "titleChild": "Avvio e Chiusura Pulita: Sveglia la Tua Bottega con un Clic e Mettila a Dormire in Sicurezza!",
    "titleTeacher": "Ciclo di Vita Sistemico dell'Ambiente Integrato: Avvio Concorrente dei Micro-Servizi Vite su Porte Dedicate (5173–5179), Apertura Standalone in Modalità Finestra App Nativa (--app Chromium/Brave/Edge), Rilascio Atomico dei Socket TCP e Chiusura Idempotente Zero-Leak nel Laboratorio Didattico",
    "goalChild": "Impara ad avviare la bottega di Amico 5 con l'icona verde e a spegnerla con l'icona rossa per lasciare il computer pulito e scattante!",
    "targetAge": "8-12",
    "estimatedMinutes": 10,
    "steps": [
      {
        "stepNumber": 1,
        "title": "La Chiave \"AVVIA AMICO 5\"",
        "textChild": "Sul desktop del computer di scuola trovi l'icona con la freccia verde e i tre cubi BeOS: AVVIA AMICO 5!",
        "screenDesc": "Desktop del sistema ospite (Windows o Mac) con icona evidenziata: AVVIA_AMICO5.bat o AVVIA_AMICO5.command.",
        "teacherNoteAdult": "Launcher unificato di sistema; avvia lo script Node.js scripts/launch-suite.cjs che orchestra l'intera Suite.",
        "screenshotRef": "tutorials-data/screenshots/su010.01-step-01.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Desktop del sistema ospite (Windows o Mac) con icona evidenziata: AVVIA_AMICO5.bat o AVVIA_AMICO5.command."
        }
      },
      {
        "stepNumber": 2,
        "title": "I 7 Motori si Svegliano",
        "textChild": "Fai doppio clic: per due secondi vedi i 7 server locali accendersi in parallelo sulle rispettive porte sicure da 5173 a 5179!",
        "screenDesc": "Piccola finestra terminale BeOS con 7 indicatori verdi che si accendono in sequenza rapidissima (Hub, Editor, Paint, Sound, Motion, Map, Music).",
        "teacherNoteAdult": "Avvio multi-processo concorrente; isola i carichi di memoria e previene il crash a catena dell'intero ambiente.",
        "screenshotRef": "tutorials-data/screenshots/su010.01-step-02.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Piccola finestra terminale BeOS con 7 indicatori verdi che si accendono in sequenza rapidissima (Hub, Editor, Paint, Sound, Motion, Map, Music)."
        }
      },
      {
        "stepNumber": 3,
        "title": "La Finestra Dedicata (App)",
        "textChild": "La Suite si apre a tutto schermo, splendida e pulita, senza le barre dei siti internet o i tasti del browser!",
        "screenDesc": "Finestra applicativa dedicata (Chromium --app mode) che occupa l'intero schermo senza barra degli URL o preferiti.",
        "teacherNoteAdult": "Esecuzione in App Mode; elimina le distrazioni web e impedisce la chiusura accidentale tramite tasti del browser.",
        "screenshotRef": "tutorials-data/screenshots/su010.01-step-03.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra applicativa dedicata (Chromium --app mode) che occupa l'intero schermo senza barra degli URL o preferiti."
        }
      },
      {
        "stepNumber": 4,
        "title": "Salva Prima di Andare",
        "textChild": "La lezione è finita? Salva la tua pagina e la Scrivania: un vero mastro artigiano mette sempre in ordine i suoi attrezzi!",
        "screenDesc": "Finestra di notifica finale con spunte verdi di salvataggio confermato per la pagina e la sessione della scrivania.",
        "teacherNoteAdult": "Routine di salvataggio preventivo; consolida la cultura della responsabilità operativa prima dello shutdown.",
        "screenshotRef": "tutorials-data/screenshots/su010.01-step-04.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Finestra di notifica finale con spunte verdi di salvataggio confermato per la pagina e la sessione della scrivania."
        }
      },
      {
        "stepNumber": 5,
        "title": "Il Tasto Rosso \"STOP AMICO 5\"",
        "textChild": "Fai doppio clic sull'icona rossa STOP AMICO 5: i server si spengono in silenzio e rilasciano tutte le porte del computer!",
        "screenDesc": "Icona rossa STOP_AMICO5 attivata con chiusura immediata e silenziosa di tutti i processi di background.",
        "teacherNoteAdult": "Terminazione atomica dei processi Node e deallocazione dei socket TCP; impedisce porte orfane occupate per l'ora successiva.",
        "screenshotRef": "tutorials-data/screenshots/su010.01-step-05.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Icona rossa STOP_AMICO5 attivata con chiusura immediata e silenziosa di tutti i processi di background."
        }
      },
      {
        "stepNumber": 6,
        "title": "Computer Fresco e Leggero",
        "textChild": "La memoria è completamente libera e la macchina è pronta e scattante per i compagni dell'ora successiva!",
        "screenDesc": "Desktop del computer scolastico sgombro, con zero memoria RAM impegnata e pronto per la classe seguente.",
        "teacherNoteAdult": "Digital Hygiene d'aula; garantisce prestazioni stabili e continuative sui PC condivisi del laboratorio scolastico.",
        "screenshotRef": "tutorials-data/screenshots/su010.01-step-06.png",
        "highlightBox": {
          "x": 10,
          "y": 10,
          "width": 80,
          "height": 80,
          "label": "Desktop del computer scolastico sgombro, con zero memoria RAM impegnata e pronto per la classe seguente."
        }
      }
    ],
    "beosTip": "Se chiudi la finestra grande per sbaglio mentre lavori, fai di nuovo doppio clic su AVVIA AMICO 5: i motori sono ancora svegli e ritrovi tutto!",
    "flashChallenge": [
      "Avvia la Suite facendo doppio clic sull'icona verde di AVVIA AMICO 5.",
      "Controlla che tutti i laboratori si aprano veloci e salva la tua pagina di lavoro.",
      "Chiudi la Suite con l'icona rossa di STOP verificando che il computer torni subito fresco e silenzioso!"
    ],
    "voiceboxScript": [
      {
        "scene": "INTRO",
        "durationSec": 12,
        "text": "Benvenuti alla decima e ultima missione di Amico Suite Hub! PAUSA Oggi impariamo il gesto più importante di tutti: PAUSA come si apre la nostra grande bottega al mattino PAUSA e come si ripongono tutti gli attrezzi prima di tornare a casa! PAUSA Avete presente quando entrate a scuola? PAUSA Il collaboratore scolastico apre il grande portone con la chiave d'oro! PAUSA Nel nostro computer la chiave si chiama: PAUSA Avvia Amico Cinque!"
      },
      {
        "scene": "PASSI 1-4",
        "durationSec": 40,
        "text": "Passo uno: PAUSA cercate l'icona con la freccia verde e i tre cubi sul desktop! PAUSA Passo due: PAUSA doppio clic: per due secondi i sette motori invisibili corrono nelle loro stanze segrete ad accendere le luci! PAUSA Passo tre: PAUSA compare il nostro mare blu a tutto schermo, splendido, senza tasti strani di internet a dar fastidio! PAUSA Passo quattro: PAUSA quando suona la campanella, un tocco sul tasto Salva per custodire le vostre idee preziose!"
      },
      {
        "scene": "PASSI 5-6",
        "durationSec": 30,
        "text": "Passo cinque: PAUSA doppio clic sull'icona rossa di Stop: i maggiordomi spengono le luci e chiudono a chiave i laboratori! PAUSA Passo sei: PAUSA il computer rimane fresco, leggero e pulito per i compagni del giorno dopo! PAUSA Avete imparato a guidare tutta la bottega di Amico Cinque: PAUSA siete diventati dei veri campioni digitali! PAUSA Un applauso gigantesco a tutta la classe!"
      }
    ],
    "teacherSheet": {
      "learningObjective": "Impara ad avviare la bottega di Amico 5 con l'icona verde e a spegnerla con l'icona rossa per lasciare il computer pulito e scattante!",
      "prerequisites": [
        "Aver aperto Amico Suite Hub dalla scrivania BeOS di AMICO 5"
      ],
      "classroomChecklist": [
        "Proiettare la scheda sulla LIM in modalita Docente / LIM prima della pratica",
        "Verificare i 6 passi guidati con i riquadri schermo evidenziati",
        "Completare la Sfida lampo in 3 mosse e verificare il salvataggio"
      ],
      "crossModuleLinks": [
        "amico5-editor",
        "amico5-paint"
      ],
      "printNotes": "Stampa A4 Fronte/Retro (lato lungo), 2 facciate plastificabili con margini 10mm."
    }
  }
];

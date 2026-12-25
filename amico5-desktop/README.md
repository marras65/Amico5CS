# Amico 5 Creative Suite — Desktop Wrapper (Electron)

Wrapper desktop multipiattaforma (**Windows**, **macOS**, **Linux**) per **Amico 5 Creative Suite**.
Avvia internamente 7 micro-server HTTP statici nativi Node.js su `127.0.0.1:5173..5179` (senza dipendenze server esterne) e carica `http://127.0.0.1:5173/` dentro Electron.

## Avvio in locale

```bash
cd amico5-desktop
npm install
npm start
```

Lo script `npm start` esegue prima `node scripts/sync-apps.mjs` (copiando le 7 build da `../AMICO5-USB-RELEASE/apps/`) e poi avvia Electron.

## Icone personalizzate (`build/`)

Prima di generare i pacchetti di distribuzione, inserisci le icone dell'applicazione nella cartella `amico5-desktop/build/`:

- **Windows:** `build/icon.ico` (consigliato multi-risoluzione fino a 256x256)
- **macOS:** `build/icon.icns` (consigliato fino a 1024x1024)
- **Linux:** `build/icon.png` (consigliato 512x512)

## Build eseguibili (electron-builder)

```bash
# Windows (NSIS installer + Portable .exe)
npm run build:win

# macOS (.dmg — da eseguire su macOS)
npm run build:mac

# Linux (AppImage + .deb — da eseguire su Linux o WSL)
npm run build:linux
```

I pacchetti generati vengono salvati nella cartella `amico5-desktop/dist/`.

'use strict';

const path = require('node:path');
const { app, BrowserWindow, session } = require('electron');
const { startLocalServers, stopLocalServers } = require('./server.js');

const SUITE_URL = 'http://127.0.0.1:5173/';
const ALLOWED_PERMISSIONS = new Set([
  'media',
  'microphone',
  'audioCapture',
  'clipboard-read',
  'clipboard-sanitized-write'
]);

let mainWindow = null;
let isShuttingDown = false;

function configurePermissions() {
  const defaultSession = session.defaultSession;
  if (!defaultSession) return;

  defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    callback(ALLOWED_PERMISSIONS.has(permission));
  });

  if (typeof defaultSession.setPermissionCheckHandler === 'function') {
    defaultSession.setPermissionCheckHandler((_webContents, permission) => {
      return ALLOWED_PERMISSIONS.has(permission);
    });
  }
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 1024,
    minHeight: 640,
    title: 'Amico 5 Creative Suite',
    autoHideMenuBar: true,
    backgroundColor: '#336698',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  mainWindow.loadURL(SUITE_URL);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

async function shutdownServers() {
  if (isShuttingDown) return;
  isShuttingDown = true;
  try {
    await stopLocalServers();
  } catch (err) {
    console.error('[amico5-desktop] Errore durante l\'arresto dei server locali:', err);
  }
}

app.whenReady().then(async () => {
  try {
    configurePermissions();
    await startLocalServers(path.join(__dirname, 'apps'));
    createMainWindow();
  } catch (err) {
    console.error('[amico5-desktop] Impossibile avviare i server interni:', err);
    await shutdownServers();
    app.quit();
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', async () => {
  await shutdownServers();
  app.quit();
});

app.on('before-quit', async () => {
  await shutdownServers();
});

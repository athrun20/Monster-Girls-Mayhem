// Runs before the game page loads and gives it the two hooks from docs/STEAM.md.
// Each hook only sends a message to main.js; the page never gets direct access to Steam or Node.
'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('mgmSteam', {
  unlock: (apiName) => ipcRenderer.send('mgm:unlock', String(apiName))
});

contextBridge.exposeInMainWorld('mgmDesktop', {
  setFullscreen: (on) => ipcRenderer.send('mgm:set-fullscreen', !!on),
  isFullscreen: () => ipcRenderer.sendSync('mgm:is-fullscreen') === true,
  setWindowSize: (w, h) => ipcRenderer.send('mgm:set-window-size', Number(w), Number(h)),
  // Saves a JPEG the game made (a bond wallpaper) in Pictures/Monster Girls Mayhem.
  // Resolves { ok: true, file } or { ok: false, error }.
  savePicture: (name, bytes) => ipcRenderer.invoke('mgm:save-picture', String(name), bytes)
});

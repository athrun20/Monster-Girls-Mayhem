// Monster Girls Mayhem: desktop app (Windows, Mac, Linux) for Steam.
// It shows the web game from apps/build/www in its own window, and fills in the two hooks
// described in docs/STEAM.md: window.mgmSteam (achievements) and window.mgmDesktop (fullscreen,
// window size, and saving a wallpaper to the Pictures folder). The game page itself never gets Node access; it talks to this file only
// through the small bridge in preload.js.
'use strict';

const { app, BrowserWindow, Menu, ipcMain, protocol, screen, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { Readable } = require('node:stream');

const SCHEME = 'app';
const HOST = 'game';
const START_URL = SCHEME + '://' + HOST + '/index.html';

// ---------- where the game files are ----------
// Packaged: resources/www (electron-builder puts it there, outside the app archive).
// From source (npm run desktop): apps/build/www, made by `npm run web`.
const WEB_ROOT = app.isPackaged
  ? path.join(process.resourcesPath, 'www')
  : path.join(__dirname, '..', 'build', 'www');

// ---------- Steam ----------
// The Steam App ID comes from, in order: the MGM_STEAM_APP_ID environment variable, the
// "steamAppId" field under "mgm" in apps/package.json, or Steam itself when the game is started
// from the Steam client. Without Steam (or with no App ID) the game runs normally and
// achievements stay on the device, as in the browser.
function steamAppId() {
  const fromEnv = Number(process.env.MGM_STEAM_APP_ID || 0);
  if (fromEnv > 0) return fromEnv;
  try {
    const pkg = require('../package.json');
    const id = Number(pkg.mgm && pkg.mgm.steamAppId);
    if (id > 0) return id;
  } catch (e) { /* no package.json field */ }
  return undefined;
}

let steam = null;
try {
  const steamworks = require('steamworks.js');
  steam = steamworks.init(steamAppId());
  // Lets the Steam overlay (Shift+Tab) draw over the Electron window. Must run before app ready.
  steamworks.electronEnableSteamOverlay();
  console.log('Steam: signed in as ' + steam.localplayer.getName());
} catch (e) {
  steam = null;
  console.log('Steam: not available, achievements stay on this device (' + (e && e.message ? e.message : e) + ')');
}

// Linux under Steam: Chromium checks its sandbox before this file runs, so the --no-sandbox
// switch it needs inside Steam's container goes in the Steam launch options (see docs/PACKAGING.md).

// One copy of the game at a time.
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

protocol.registerSchemesAsPrivileged([{
  scheme: SCHEME,
  privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true }
}]);

// ---------- serving the game files ----------
// A custom app:// address (rather than file://) lets the game's fetch() calls work, keeps its
// saved data (localStorage) in one stable place, and supports the byte ranges that audio and
// video seeking ask for.
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4',
  '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.woff': 'font/woff', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8'
};

function serveFile(request) {
  const url = new URL(request.url);
  if (url.host !== HOST) return new Response('Not found', { status: 404 });
  let rel;
  try { rel = decodeURIComponent(url.pathname); } catch (e) { return new Response('Bad request', { status: 400 }); }
  if (rel === '/' || rel === '') rel = '/index.html';
  const file = path.resolve(WEB_ROOT, '.' + rel);
  if (file !== WEB_ROOT && !file.startsWith(WEB_ROOT + path.sep)) return new Response('Not found', { status: 404 });

  let stat;
  try { stat = fs.statSync(file); } catch (e) { return new Response('Not found', { status: 404 }); }
  if (!stat.isFile()) return new Response('Not found', { status: 404 });

  const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const headers = { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  if (range && (range[1] || range[2])) {
    let start, end;
    if (range[1]) { start = Number(range[1]); end = range[2] ? Math.min(Number(range[2]), stat.size - 1) : stat.size - 1; }
    else { start = Math.max(0, stat.size - Number(range[2])); end = stat.size - 1; }
    if (start > end || start >= stat.size) {
      return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + stat.size } });
    }
    headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + stat.size;
    headers['Content-Length'] = String(end - start + 1);
    return new Response(Readable.toWeb(fs.createReadStream(file, { start, end })), { status: 206, headers });
  }
  headers['Content-Length'] = String(stat.size);
  return new Response(Readable.toWeb(fs.createReadStream(file)), { status: 200, headers });
}

// ---------- the window ----------
let win = null;
let pendingSize = null;   // a size chosen while in fullscreen, applied on leaving it

function fitToScreen(w, h) {
  const area = screen.getDisplayMatching(win.getBounds()).workAreaSize;
  // keep the 16:9 shape if the chosen size is bigger than the screen
  const scale = Math.min(1, area.width / w, area.height / h);
  return [Math.max(640, Math.floor(w * scale)), Math.max(360, Math.floor(h * scale))];
}

function applySize(w, h) {
  if (!win) return;
  if (win.isFullScreen()) { pendingSize = [w, h]; return; }
  if (win.isMaximized()) win.unmaximize();
  const [fw, fh] = fitToScreen(w, h);
  win.setContentSize(fw, fh);
  win.center();
}

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 640,
    minHeight: 360,
    useContentSize: true,
    show: false,
    backgroundColor: '#140a22',
    title: 'Monster Girls Mayhem',
    autoHideMenuBar: true,
    icon: path.join(__dirname, '..', 'build-resources', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      autoplayPolicy: 'no-user-gesture-required',
      devTools: !app.isPackaged
    }
  });

  win.once('ready-to-show', () => win.show());
  win.on('leave-full-screen', () => {
    if (pendingSize) { const s = pendingSize; pendingSize = null; applySize(s[0], s[1]); }
  });

  // Stay on the game; open any outside https link in the player's own browser.
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(SCHEME + '://' + HOST + '/')) {
      e.preventDefault();
      if (/^https:\/\//i.test(url)) shell.openExternal(url);
    }
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  // The page has no use for the camera, microphone and the like.
  win.webContents.session.setPermissionRequestHandler((wc, permission, done) => {
    done(permission === 'fullscreen');
  });

  win.loadURL(START_URL);
}

// Only answer messages that come from the game page itself.
function fromGame(event) {
  const frame = event.senderFrame;
  return !!(win && frame && event.sender === win.webContents && frame.url.startsWith(SCHEME + '://' + HOST + '/'));
}

ipcMain.on('mgm:unlock', (event, apiName) => {
  if (!fromGame(event) || !steam) return;
  const name = String(apiName || '');
  if (!/^ACH_[A-Z0-9_]+$/.test(name)) return;
  try {
    if (!steam.achievement.isActivated(name)) steam.achievement.activate(name);
  } catch (e) {
    console.log('Steam: could not unlock ' + name + ' (' + e.message + ')');
  }
});

ipcMain.on('mgm:set-fullscreen', (event, on) => {
  if (!fromGame(event)) return;
  win.setFullScreen(!!on);
});

ipcMain.on('mgm:is-fullscreen', (event) => {
  event.returnValue = fromGame(event) ? win.isFullScreen() : false;
});

ipcMain.on('mgm:set-window-size', (event, w, h) => {
  if (!fromGame(event)) return;
  w = Math.round(Number(w)); h = Math.round(Number(h));
  if (!(w >= 320 && w <= 7680 && h >= 240 && h <= 4320)) return;
  applySize(w, h);
});

// ---------- saving pictures ----------
// SAVE WALLPAPER in the game's bond picture viewer sends each JPEG it made here, and it goes in
// the player's Pictures folder, under "Monster Girls Mayhem". Only a plain file name from the game
// is used (letters, digits, - and _ ending in .jpg), and a file that is already there is kept:
// the new one gets " (2)", " (3)" and so on.
const PICTURE_DIR = 'Monster Girls Mayhem';
const PICTURE_NAME = /^[A-Za-z0-9][A-Za-z0-9_-]{0,120}\.jpg$/;
const PICTURE_MAX = 20 * 1024 * 1024;

ipcMain.handle('mgm:save-picture', async (event, name, bytes) => {
  if (!fromGame(event)) return { ok: false, error: 'not from the game' };
  name = String(name || '');
  if (!PICTURE_NAME.test(name)) return { ok: false, error: 'bad file name' };
  if (!(bytes instanceof Uint8Array) || bytes.length < 4 || bytes.length > PICTURE_MAX) return { ok: false, error: 'bad picture' };
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return { ok: false, error: 'not a JPEG' };
  try {
    const dir = path.join(app.getPath('pictures'), PICTURE_DIR);
    await fs.promises.mkdir(dir, { recursive: true });
    const stem = name.slice(0, -4);
    for (let n = 1; n < 1000; n++) {
      const file = path.join(dir, n === 1 ? name : stem + ' (' + n + ').jpg');
      try {
        await fs.promises.writeFile(file, bytes, { flag: 'wx' });   // wx: never overwrite
        return { ok: true, file };
      } catch (e) {
        if (e.code !== 'EEXIST') throw e;
      }
    }
    return { ok: false, error: 'too many copies' };
  } catch (e) {
    console.log('Could not save a picture (' + e.message + ')');
    return { ok: false, error: e.message };
  }
});

// ---------- menu ----------
// Windows and Linux get no menu bar. On a Mac the app menu is kept so Cmd+Q and Cmd+H work.
function setMenu() {
  if (process.platform !== 'darwin') { Menu.setApplicationMenu(null); return; }
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { role: 'appMenu' },
    { role: 'windowMenu' }
  ]));
}

app.on('second-instance', () => {
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.focus();
});

app.whenReady().then(() => {
  protocol.handle(SCHEME, serveFile);
  setMenu();
  createWindow();
});

app.on('window-all-closed', () => app.quit());

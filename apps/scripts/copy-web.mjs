// Copies the web game (../index.html and ../assets) into apps/build/www, the folder that both
// the Android app and the desktop app are built from. The game itself is never changed in place:
// only the copy has its Google Fonts links swapped for the local fonts in web-extra/fonts, so the
// packaged apps look right with no internet connection.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const appsDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const gameDir = resolve(appsDir, '..');
const outDir = join(appsDir, 'build', 'www');

const src = join(gameDir, 'index.html');
if (!existsSync(src)) throw new Error('Could not find the game at ' + src);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

// index.html with the three Google Fonts lines replaced by one local stylesheet
let html = readFileSync(src, 'utf8');
const fontLines = /\s*<link[^>]+href="https:\/\/fonts\.(googleapis|gstatic)\.com[^>]*>/g;
const found = (html.match(fontLines) || []).length;
if (found === 0) {
  console.warn('copy-web: no Google Fonts links found in index.html; leaving its <head> as it is.');
} else {
  let first = true;
  html = html.replace(fontLines, (m) => {
    if (!first) return '';
    first = false;
    return '\n<link href="fonts/fonts.css" rel="stylesheet" />';
  });
}
writeFileSync(join(outDir, 'index.html'), html);

cpSync(join(gameDir, 'assets'), join(outDir, 'assets'), { recursive: true });
cpSync(join(appsDir, 'web-extra', 'fonts'), join(outDir, 'fonts'), { recursive: true });

console.log('copy-web: game copied to ' + outDir + (found ? ' (fonts bundled)' : ''));

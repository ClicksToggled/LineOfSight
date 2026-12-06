// Copies the web app into www/, the folder Capacitor packs into the Android app.
// The service worker is left out: the Android app already has every file on the phone.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
const files = ['index.html', 'app.css', 'app.js', 'manifest.webmanifest', 'icons', 'fonts'];
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of files) cpSync(f, `www/${f}`, { recursive: true });
console.log('www/ ready:', files.join(', '));

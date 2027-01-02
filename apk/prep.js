// Copies the web app from /csr into www/ for the APK (no service worker needed inside the app).
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'csr'), out = path.join(__dirname, 'www');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(src)) if (f !== 'sw.js') fs.copyFileSync(path.join(src, f), path.join(out, f));
fs.copyFileSync(path.join(__dirname, '..', 'favicon.svg'), path.join(out, 'favicon.svg'));
let html = fs.readFileSync(path.join(out, 'index.html'), 'utf8').replace('href="../favicon.svg"', 'href="favicon.svg"');
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('www ready:', fs.readdirSync(out).join(', '));

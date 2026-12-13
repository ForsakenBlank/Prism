// Copies the shared web files from the project root into www/, which Capacitor packs
// into the Android app. Edit the files in the root; www/main.js (the Android-only
// entry point) is the one file that lives in www/ itself.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const FILES = [
    "app.v2.js", "dj.js", "icon.png", "index.html", "lame.min.js", "manifest.json",
    "mini.html", "style.css", "sw.js", "sync.js", "tags.js", "themes.js", "trim-worker.js"
];

// Folders copied whole: the bundled fonts (woff2 files and their licences).
const DIRS = ["fonts"];

fs.mkdirSync(path.join(root, "www"), { recursive: true });
for (const f of FILES) fs.copyFileSync(path.join(root, f), path.join(root, "www", f));
let extra = 0;
for (const d of DIRS) {
    const from = path.join(root, d), to = path.join(root, "www", d);
    if (!fs.existsSync(from)) continue;
    fs.rmSync(to, { recursive: true, force: true });
    fs.mkdirSync(to, { recursive: true });
    for (const f of fs.readdirSync(from)) { fs.copyFileSync(path.join(from, f), path.join(to, f)); extra++; }
}
console.log(`Copied ${FILES.length} files and ${extra} font files into www/`);

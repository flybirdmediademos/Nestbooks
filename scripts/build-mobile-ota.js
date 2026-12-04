const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "mobile", "dist");
const OTA_DIR = path.join(ROOT, "mobile-ota");
const OTA_WWW = path.join(OTA_DIR, "www");
const MANIFEST_PATH = path.join(OTA_DIR, "manifest.json");
const CONFIG_PATH = path.join(ROOT, "mobile", "src", "core", "config.js");

// Bump this ONLY when native Android code (Java/Manifest/Gradle/plugins) changes
// and requires users to install a new APK. Pure JS/CSS/UI/backend updates keep 10.
const MIN_NATIVE_VERSION_CODE = 10;

if (!fs.existsSync(DIST_DIR)) {
  console.error("mobile/dist not found. Run 'cd mobile && npm run build' first.");
  process.exit(1);
}

let appVersion = "1.0.9";
try {
  const cfg = fs.readFileSync(CONFIG_PATH, "utf8");
  const m = cfg.match(/APP_VERSION\s*=\s*"([^"]+)"/);
  if (m) appVersion = m[1];
} catch {}

fs.rmSync(OTA_WWW, { recursive: true, force: true });
fs.mkdirSync(OTA_WWW, { recursive: true });

const files = [];

function walk(srcDir, relBase = "") {
  const entries = fs.readdirSync(srcDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const ent of entries) {
    const srcPath = path.join(srcDir, ent.name);
    const relPath = relBase ? `${relBase}/${ent.name}` : ent.name;
    const destPath = path.join(OTA_WWW, relPath);
    if (ent.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true });
      walk(srcPath, relPath);
    } else if (ent.isFile()) {
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      const buf = fs.readFileSync(srcPath);
      fs.writeFileSync(destPath, buf);
      const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
      files.push({ path: relPath, hash: sha256, sha256: "", size: buf.length });
    }
  }
}

walk(DIST_DIR);

const masterHash = crypto.createHash("sha256");
for (const f of files) {
  masterHash.update(`${f.path}:${f.hash}\n`);
}
const buildHash = masterHash.digest("hex").slice(0, 12);

const manifest = {
  version: appVersion,
  minNativeVersionCode: MIN_NATIVE_VERSION_CODE,
  buildHash,
  updatedAt: new Date().toISOString(),
  fileCount: files.length,
  files
};

fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
console.log(`Built mobile-ota bundle v${appVersion} (${buildHash}, ${files.length} files)`);

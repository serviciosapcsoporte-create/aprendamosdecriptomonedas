/**
 * Verificacion rapida del pipeline de cache versionada sobre dist/.
 * Uso: node scripts/check-cache-versioning.mjs
 * No modifica nada; sale con codigo 1 si algo del pipeline se rompio.
 */
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const checks = [];
const check = (name, ok, detail = "") => {
  checks.push({ name, ok, detail });
  console.log(`${ok ? "OK  " : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
};

if (!existsSync(resolve(dist, "index.html"))) {
  console.error("No existe dist/index.html: corre npm run build primero");
  process.exit(1);
}

const html = readFileSync(resolve(dist, "index.html"), "utf8");
const htmlRefs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
const mediaRefs = htmlRefs.filter((u) => /\.(png|webp|svg|mp4|jpg)$/.test(u) && !u.includes("?v="));
check("HTML: toda media lleva ?v=", mediaRefs.length === 0, mediaRefs.join(", ") || "sin excepciones");
check("HTML: bundles hasheados en /assets/build/", htmlRefs.some((u) => u.startsWith("/assets/build/")));

const buildDir = resolve(dist, "assets", "build");
const chunks = existsSync(buildDir)
  ? readdirSync(buildDir).filter((f) => /\.(js|css)$/.test(f))
  : [];
check("bundles Vite en assets/build/", chunks.length > 0, `${chunks.length} archivos`);
const assetsRoot = resolve(dist, "assets");
const loose = existsSync(assetsRoot)
  ? readdirSync(assetsRoot).filter(
      (f) => /\.(js|css)$/.test(f) && statSync(resolve(assetsRoot, f)).isFile()
    )
  : [];
check("sin bundles Vite sueltos en /assets/", loose.length === 0, loose.join(", "));

const entry = chunks.find((f) => /^index-.*\.js$/.test(f));
const js = entry ? readFileSync(resolve(buildDir, entry), "utf8") : "";
const versioned = (js.match(/\?v=[a-z0-9]{8}/g) || []).length;
check("JS: URLs de media versionadas", versioned > 20, `${versioned} URLs (${entry})`);
check("JS: hero versionado", js.includes("/assets/3d/moneda-3d.mp4?v="));

const hero = resolve(dist, "assets", "3d", "moneda-3d.mp4");
check("hero <= 500 KB", existsSync(hero) && statSync(hero).size < 500 * 1024,
  existsSync(hero) ? `${Math.round(statSync(hero).size / 1024)} KB` : "falta");

const logo = resolve(dist, "logo-160.webp");
check("logo WebP del header", existsSync(logo) && statSync(logo).size < 30 * 1024,
  existsSync(logo) ? `${Math.round(statSync(logo).size / 1024)} KB` : "falta");

check("sin video hero viejo", !existsSync(resolve(dist, "hero", "moneda-giratoria.mp4")));

const failed = checks.filter((c) => !c.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks OK`);
process.exit(failed.length ? 1 : 0);

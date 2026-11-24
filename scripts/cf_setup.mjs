/**
 * Configura Cloudflare para aprendamosdecriptomonedas.lat sobre GitHub Pages.
 * Lee el token de <repo>/cf_api_token.txt (una linea, sin comillas; ignorado
 * por git). Uso: node scripts/cf_setup.mjs [--apply]
 * Sin --apply solo muestra lo que haria (dry run).
 */
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const token = readFileSync(resolve(here, "..", "cf_api_token.txt"), "utf8").trim();
const ACCOUNT_ID = "4580c1d1a5584406659d62eba0fceca8";
const DOMAIN = "aprendamosdecriptomonedas.lat";
const APPLY = process.argv.includes("--apply");

function api(method, path, body) {
  const args = [
    "-sS", "-X", method, `https://api.cloudflare.com/client/v4${path}`,
    "-H", `Authorization: Bearer ${token}`,
    "-H", "Content-Type: application/json",
  ];
  if (body !== undefined) args.push("--data", JSON.stringify(body));
  let raw;
  try {
    raw = execFileSync("curl.exe", args, { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
  } catch (e) {
    throw new Error(`curl fallo en ${method} ${path}: ${e.message}`);
  }
  let j;
  try { j = JSON.parse(raw); } catch { throw new Error(`respuesta no JSON en ${method} ${path}: ${raw.slice(0, 400)}`); }
  if (!j.success) {
    const errs = (j.errors || []).map((e) => `[${e.code}] ${e.message}`).join("; ");
    throw new Error(`${method} ${path}: ${errs || raw.slice(0, 400)}`);
  }
  return j.result;
}

function show(label, value) {
  console.log(`${label}: ${typeof value === "string" ? value : JSON.stringify(value)}`);
}

// --- 0. token -------------------------------------------------------------
const me = api("GET", "/user/tokens/verify");
show("token", me.status);

// --- 1. zona --------------------------------------------------------------
let zones = api("GET", `/zones?name=${DOMAIN}`);
let zone = zones[0];
if (!zone) {
  console.log("Zona no existe en esta cuenta -> creandola con jump_start=true");
  if (APPLY) zone = api("POST", "/zones", { name: DOMAIN, account: { id: ACCOUNT_ID }, jump_start: true });
  else { console.log("[dry-run] POST /zones", { name: DOMAIN, account: { id: ACCOUNT_ID }, jump_start: true }); process.exit(0); }
}
const Z = zone.id;
show("zone_id", Z);
show("zone_status", zone.status);
show("name_servers", zone.name_servers);
show("original_ns", ["dns1.registrar-servers.com", "dns2.registrar-servers.com"]);

// --- 2. DNS ---------------------------------------------------------------
const records = api("GET", `/zones/${Z}/dns_records?per_page=100`);
const wantedA = ["185.199.108.153", "185.199.109.153", "185.199.110.153", "185.199.111.153"];
const apexA = records.filter((r) => r.type === "A" && r.name === DOMAIN);

for (const ip of wantedA) {
  const found = apexA.find((r) => r.content === ip);
  if (found) {
    if (found.proxied !== true) {
      show(`A ${ip} -> proxied`, found.proxied);
      if (APPLY) api("PATCH", `/zones/${Z}/dns_records/${found.id}`, { proxied: true });
    }
  } else {
    show(`crear A ${ip}`, "proxied=true");
    if (APPLY) api("POST", `/zones/${Z}/dns_records`, { type: "A", name: DOMAIN, content: ip, proxied: true, ttl: 1 });
  }
}
for (const stale of apexA.filter((r) => !wantedA.includes(r.content))) {
  show(`borrar A obsoleto ${stale.content}`, stale.id);
  if (APPLY) api("DELETE", `/zones/${Z}/dns_records/${stale.id}`);
}

const www = records.find((r) => r.type === "CNAME" && r.name === `www.${DOMAIN}`);
if (!www) {
  show("crear CNAME www", "serviciosapcsoporte-create.github.io proxied=true");
  if (APPLY) api("POST", `/zones/${Z}/dns_records`, { type: "CNAME", name: "www", content: "serviciosapcsoporte-create.github.io", proxied: true, ttl: 1 });
} else if (www.proxied !== true) {
  show("CNAME www -> proxied", www.proxied);
  if (APPLY) api("PATCH", `/zones/${Z}/dns_records/${www.id}`, { proxied: true });
}

show("registros conservados (importados por jump_start)", records.map((r) => `${r.type} ${r.name} -> ${r.content}`));

// --- 3. ajustes SSL / rendimiento ----------------------------------------
const settings = {
  ssl: "strict",               // Full (strict): CF valida el cert de GitHub Pages
  always_use_https: "on",
  brotli: "on",
  min_tls_version: "1.2",
  rocket_loader: "off",        // rompe bundles ESM / SPA de TanStack
  http2: "on",
  http3: "on",
};
for (const [name, value] of Object.entries(settings)) {
  show(`setting ${name}`, value);
  if (APPLY) {
    try {
      const r = api("PATCH", `/zones/${Z}/settings/${name}`, { value });
      show(`  -> ${name}`, r.value);
    } catch (e) { console.log(`  ! ${name}: ${e.message}`); }
  }
}

// --- 4. Cache Rules -------------------------------------------------------
const rules = [
  {
    expression: '(starts_with(http.request.uri.path, "/.well-known/"))',
    description: "ACME de GitHub Pages: no cachear desafios",
    action: "set_cache_settings",
    action_parameters: { cache: false },
    enabled: true,
  },
  {
    expression: '(starts_with(http.request.uri.path, "/assets/build/"))',
    description: "Bundles Vite con hash: 1 ano immutable",
    action: "set_cache_settings",
    action_parameters: {
      cache: true,
      edge_ttl: { mode: "override_origin", default: 31536000 },
      browser_ttl: { mode: "override_origin", default: 31536000 },
    },
    enabled: true,
  },
  {
    expression: '(http.request.uri.path.extension in {"mp4" "webm" "jpg" "jpeg" "png" "webp" "avif" "gif" "svg" "pdf" "xlsx" "csv" "zip" "woff2"})',
    description: "Media con ?v=<commit>: 30 dias",
    action: "set_cache_settings",
    action_parameters: {
      cache: true,
      edge_ttl: { mode: "override_origin", default: 2592000 },
      browser_ttl: { mode: "override_origin", default: 2592000 },
    },
    enabled: true,
  },
];

let existing = null;
try {
  existing = api("GET", `/zones/${Z}/rulesets/phases/http_request_cache_settings/entrypoint`);
} catch { /* no existe todavia */ }
if (existing && existing.rules?.length) {
  show("reglas ya existentes (NO se sobreescriben)", existing.rules.map((r) => `${r.id}: ${r.description || r.expression}`));
  console.log("Revísalas a mano antes de continuar; este script no borra reglas ajenas.");
} else {
  show("cache rules a crear", rules.map((r) => r.description));
  if (APPLY) {
    const rs = api("PUT", `/zones/${Z}/rulesets/phases/http_request_cache_settings/entrypoint`, { rules });
    show("ruleset_id", rs.id);
    show("reglas activas", rs.rules?.map((r) => r.id));
  }
}

console.log(APPLY ? "\nLISTO. Cambia los NS en Namecheap por los de arriba." : "\nDRY RUN: nada escrito. Usa --apply para aplicar.");

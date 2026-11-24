import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { TanStackRouterVite } from "@tanstack/router-vite-plugin";

// GitHub Pages Fuerza `max-age=600` en todo. Al poner Cloudflare delante, las
// reglas de cache pueden dar 1 ano a los recursos versionados, pero SOLO si la
// URL cambia cuando cambia el archivo. Los bundles de Vite ya traen hash en el
// nombre; el resto de media (fotos de public/assets/, videos, descargables)
// recibe aqui un `?v=<commit>` para que un deploy nuevo invalide la cache.
// En cron diarios GITHUB_SHA no cambia (no hay commit), asi que las noticias no
// invalidan las imagenes: solo las URLs dejan de ser validas cuando hay deploy
// de codigo nuevo.
const BUILD_ID = (process.env.GITHUB_SHA || "dev").slice(0, 8);

// Public media son archivos SIN hash; los bundles hasheados viven en
// /assets/build/ y NO necesitan query (su nombre ya es el versionado).
const MEDIA_URL =
  /(["'`])(\/(?!assets\/build\/)(?:(?:assets|videos|hero|blog|recursos|niveles|noticias|social-proof|lead-magnet|resources|diagrams)\/[A-Za-z0-9._%\-/]+?|logo(?:-160|-512)?|favicon|social-card|alejandro)\.(?:mp4|webm|jpg|jpeg|png|webp|avif|gif|svg|pdf|xlsx|csv|zip|woff2))(?:\?[^"'`]*)?\1/g;

function versionedMedia(): Plugin {
  return {
    name: "versioned-media-urls",
    enforce: "pre",
    transform(code, id) {
      if (id.includes("node_modules") || !/\.[jt]sx?$/.test(id)) return null;
      let changed = false;
      const out = code.replace(MEDIA_URL, (full, quote, path) => {
        if (path.includes("?")) return full;
        changed = true;
        return `${quote}${path}?v=${BUILD_ID}${quote}`;
      });
      return changed ? { code: out, map: null } : null;
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    versionedMedia(),
    react(),
    TanStackRouterVite({
      routesDirectory: resolve(__dirname, "app/routes"),
      generatedRouteTree: resolve(__dirname, "app/routeTree.gen.ts"),
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "app"),
      "@assets": resolve(__dirname, "app/assets"),
      "@components": resolve(__dirname, "app/components"),
      "@styles": resolve(__dirname, "app/styles.css"),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    // Bundles hasheados en su propia carpeta: las Cache Rules de Cloudflare
    // pueden darles 1 ano immutable sin tocar public/assets/ (media sin hash).
    assetsDir: "assets/build",
    rollupOptions: {
      output: {
        // Separa el vendor del codigo de la app: el bundle de framework cambia
        // mucho menos que las lecciones, asi que se reutiliza de cache entre
        // despliegues y el navegador no lo reparsea en cada visita.
        manualChunks: {
          react: ["react", "react-dom", "react-dom/client"],
          tanstack: [
            "@tanstack/react-router",
            "@tanstack/router-core",
            "@tanstack/history",
            "@tanstack/react-query",
          ],
        },
      },
    },
  },
});

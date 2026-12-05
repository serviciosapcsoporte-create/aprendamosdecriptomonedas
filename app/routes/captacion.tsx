import { createFileRoute } from "@tanstack/react-router";
import LandingCaptacionAPC from "@/components/LandingCaptacionAPC";
import { SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/captacion")({
  component: CaptacionPage,
  head: () => ({
    title:
      "Kit institucional gratis: 8 plantillas cripto | Aprendamos de Criptomonedas",
    meta: [
      {
        name: "description",
        content:
          "Descarga gratis el kit con 8 plantillas en CSV, Excel con fórmulas y PDF para analizar wallets, tokenómica, seguridad y operaciones. 76 lecciones en 5 niveles.",
      },
      {
        property: "og:title",
        content:
          "Kit institucional gratis: 8 plantillas cripto | Aprendamos de Criptomonedas",
      },
      {
        property: "og:description",
        content:
          "Ocho plantillas de análisis con esquema y ejemplo, más una ruta de 5 niveles para aprender cripto sin humo.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: `${SITE_URL}/noticias/noticias-og.webp`,
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
    ],
  }),
});

function CaptacionPage() {
  // La landing trae su propio header y footer editoriales: no se montan los
  // del sitio para no duplicar navegación ni canonical.
  return <LandingCaptacionAPC />;
}

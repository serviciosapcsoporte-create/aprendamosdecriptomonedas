import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer } from "@/components/Header";
import MercadoYComunidadLanding from "@/components/MercadoYComunidad";
import { SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/mercado")({
  component: MercadoPage,
  head: () => ({
    title: "Pulso de Mercado y Comunidad | Aprendamos de Criptomonedas",
    meta: [
      {
        name: "description",
        content: "Top 10 criptomonedas por capitalización en tiempo real, dominancia BTC y conexión con la comunidad de Aprendamos de Criptomonedas.",
      },
      {
        property: "og:title",
        content: "Pulso de Mercado y Comunidad | Aprendamos de Criptomonedas",
      },
      {
        property: "og:description",
        content: "Precios, capitalización y dominancia BTC con datos públicos, junto a la comunidad @ApcAprenda.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}/noticias/noticias-og.webp` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
    ],
  }),
});

function MercadoPage() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1} className="flex-1 bg-[#0A0E1A]">
        <MercadoYComunidadLanding />
      </main>
      <Footer />
    </>
  );
}

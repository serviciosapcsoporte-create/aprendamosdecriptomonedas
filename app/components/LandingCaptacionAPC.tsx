import { useState, type FormEvent } from "react";

interface NivelItem {
  nivel: string;
  acceso: string;
  titulo: string;
  enfoque: string;
  temas: number;
  href: string;
}

interface PlantillaItem {
  nombre: string;
  descripcion: string;
  slug: string;
}

interface NoticiaItem {
  fuente: string;
  fecha: string;
  titular: string;
  resumen: string;
  url: string;
}

const niveles: NivelItem[] = [
  {
    nivel: "NIVEL 1",
    acceso: "Gratis",
    titulo: "Principiante",
    enfoque: "Fundamentos, wallets y seguridad inicial",
    temas: 15,
    href: "/nivel-1-principiante",
  },
  {
    nivel: "NIVEL 2",
    acceso: "Gratis",
    titulo: "Intermedio",
    enfoque: "Blockchain técnica, smart contracts y DeFi básico",
    temas: 19,
    href: "/nivel-2-intermedio",
  },
  {
    nivel: "NIVEL 3",
    acceso: "Registro",
    titulo: "Avanzado",
    enfoque: "Trading, cross-chain y análisis on-chain",
    temas: 18,
    href: "/nivel-3-avanzado",
  },
  {
    nivel: "NIVEL 4",
    acceso: "Premium",
    titulo: "Experto",
    enfoque: "ZK-tech, custodia institucional y bots de arbitraje",
    temas: 13,
    href: "/nivel-4-experto",
  },
  {
    nivel: "NIVEL 5",
    acceso: "Premium",
    titulo: "Especializado",
    enfoque: "Programación ZK, StarkNet/Cairo y regulación",
    temas: 11,
    href: "/nivel-5-especializaciones",
  },
];

const plantillas: PlantillaItem[] = [
  {
    nombre: "Plantilla de análisis de wallet",
    descripcion:
      "Analiza una dirección con datos sobre su antigüedad, frecuencia de transacciones, concentración de activos y envíos a exchanges centralizados.",
    slug: "plantilla-analisis-wallet",
  },
  {
    nombre: "Plantilla de métricas de red",
    descripcion:
      "Compara capitalización de mercado, FDV, volumen y desbloqueos para evaluar la tokenómica de un proyecto.",
    slug: "plantilla-metricas-red",
  },
  {
    nombre: "Checklist de seguridad institucional",
    descripcion:
      "Revisa en diez minutos 12 controles de custodia, frases de recuperación, hardware wallets y operaciones.",
    slug: "checklist-seguridad",
  },
  {
    nombre: "Registro de operaciones",
    descripcion:
      "Registra compras, ventas, niveles de stop-loss y los motivos de cada decisión.",
    slug: "registro-operaciones",
  },
  {
    nombre: "Inventario de billeteras y almacenamiento en frío",
    descripcion:
      "Registra cuánto capital tienes en exchanges y cuánto mantienes bajo tu propia custodia.",
    slug: "inventario-wallets",
  },
  {
    nombre: "Calculadora del tamaño de posición",
    descripcion:
      "Calcula el tamaño de una posición a partir del capital, el riesgo por operación y la distancia al stop-loss.",
    slug: "calculadora-riesgo",
  },
  {
    nombre: "Plantilla de tesis de inversión e invalidación",
    descripcion:
      "Documenta la tesis fundamental, las métricas de adopción, los catalizadores y el precio o evento que la invalidaría.",
    slug: "tesis-inversion",
  },
  {
    nombre: "Seguimiento de airdrops y puntos",
    descripcion:
      "Lleva un registro de los puntos acumulados, el gasto en gas, las transacciones y las billeteras asociadas a protocolos que aún no han lanzado su token.",
    slug: "seguimiento-airdrop",
  },
];

const noticias: NoticiaItem[] = [
  {
    fuente: "DiarioBitcoin",
    fecha: "04 dic 2026",
    titular:
      "Demócratas piden frenar la licencia bancaria de World Liberty Financial tras el desplome de WLFI",
    resumen:
      "La caída de más del 50% de WLFI y la pérdida temporal de paridad de USD1 llevaron a legisladores demócratas a pedir investigaciones y que la OCC pause o deniegue la solicitud bancaria de World Liberty Financial.",
    url: "/noticias",
  },
  {
    fuente: "DiarioBitcoin",
    fecha: "04 dic 2026",
    titular:
      "Apollo afirma que OpenAI restringe el alcance de su evaluación de seguridad",
    resumen:
      "Seguimiento regulatorio y técnico sobre evaluaciones de seguridad y modelos.",
    url: "/noticias",
  },
  {
    fuente: "DiarioBitcoin",
    fecha: "04 dic 2026",
    titular:
      "CFTC traza límites para las apuestas deportivas en mercados de predicción",
    resumen: "Marco normativo y límites operativos en mercados de predicción.",
    url: "/noticias",
  },
];

const faqs = [
  {
    q: "¿Necesito conocimientos de programación para analizar archivos CSV cripto?",
    a: "No. Las plantillas están diseñadas para trabajarse en Excel, Google Sheets o LibreOffice, además de incluir versiones XLSX con fórmulas y PDFs de apoyo.",
  },
  {
    q: "¿Cómo obtengo acceso a los niveles Premium (4 y 5)?",
    a: "Los Niveles 1 y 2 son gratuitos y el Nivel 3 es de registro; los Niveles 4 y 5 corresponden a la formación avanzada y especializada para quienes buscan profundidad técnica y operativa.",
  },
  {
    q: "¿Los CSV que descargas tienen datos reales de mercado?",
    a: "No son datos de mercado ni señales de terceros: cada plantilla incluye su fila de esquema y una fila marcada como [EJEMPLO] para que trabajes con los datos de tu propia wallet y tus propias decisiones.",
  },
  {
    q: "¿El contenido es asesoría financiera?",
    a: "No. Todo el contenido, las plantillas y las noticias tienen fines educativos y de análisis; no constituyen asesoría financiera ni recomendación de inversión.",
  },
  {
    q: "¿Por qué no hay registro para leer las lecciones?",
    a: "Para que puedas explorar la estructura del curso, verificar el rigor técnico sin fricción y empezar por el Nivel 1 o descargar las plantillas de inmediato.",
  },
];

export default function LandingCaptacionAPC() {
  const [email, setEmail] = useState("");
  const [aceptaContenido, setAceptaContenido] = useState(false);
  const [kitHabilitado, setKitHabilitado] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleLeadSubmit = (e: FormEvent) => {
    e.preventDefault();
    setKitHabilitado(true);
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-amber-400 focus:text-slate-950 focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        Saltar al contenido
      </a>

      {/* TOPBAR EDITORIAL */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070B14]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center gap-2.5 font-bold tracking-tight text-white"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400 border border-amber-400/30 text-sm font-extrabold">
              A
            </span>
            <span>Aprendamos de Criptomonedas</span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-5 text-xs font-medium text-slate-300"
          >
            <a
              href="/nivel-1-principiante"
              className="hover:text-white transition"
            >
              NIVEL 1 <span className="ml-1 text-emerald-400">Gratis</span>
            </a>
            <a
              href="/nivel-2-intermedio"
              className="hover:text-white transition"
            >
              NIVEL 2 <span className="ml-1 text-emerald-400">Gratis</span>
            </a>
            <a href="/nivel-3-avanzado" className="hover:text-white transition">
              NIVEL 3 <span className="ml-1 text-sky-400">Registro</span>
            </a>
            <a href="/nivel-4-experto" className="hover:text-white transition">
              NIVEL 4 <span className="ml-1 text-amber-400">Premium</span>
            </a>
            <a
              href="/nivel-5-especializaciones"
              className="hover:text-white transition"
            >
              NIVEL 5 <span className="ml-1 text-amber-400">Premium</span>
            </a>
            <a href="/noticias" className="hover:text-white transition">
              NOTICIAS{" "}
              <span className="ml-1 rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] text-amber-300">
                Nuevo
              </span>
            </a>
          </nav>

          <a
            href="#kit-institucional"
            className="rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-4 py-2 transition"
          >
            Kit Gratis (8 Plantillas)
          </a>
        </div>
      </header>

      <main id="contenido-principal">
        {/* HERO ASIMÉTRICO DE CAPTACIÓN */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 border-b border-slate-800/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>
                  76 temas en 5 niveles progresivos · Educación real, sin humo
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                Tu ruta de aprendizaje paso a paso desde conceptos básicos hasta
                análisis on-chain avanzado
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Domina criptomonedas, blockchain, DeFi y seguridad con 76 temas
                en 5 niveles progresivos. Sin influencers, sin promesas, solo
                educación real.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="/nivel-1-principiante"
                  className="rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm px-6 py-3.5 transition"
                >
                  Empezar Gratis — Nivel 1
                </a>
                <a
                  href="#ruta-5-niveles"
                  className="rounded-xl border border-slate-700 hover:border-slate-500 bg-slate-900/70 text-white font-semibold text-sm px-6 py-3.5 transition"
                >
                  Ver la ruta de 5 niveles
                </a>
              </div>

              <p className="text-xs text-slate-400">
                Las 76 lecciones son públicas y sin registro. Empieza por el
                Nivel 1 o descarga las plantillas de abajo.
              </p>
            </div>

            {/* PANEL LATERAL DE CONVERSIÓN RÁPIDA */}
            <div className="lg:col-span-5 rounded-3xl border border-amber-400/30 bg-gradient-to-b from-slate-900 to-[#0B1120] p-6 sm:p-7 shadow-2xl">
              <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400">
                Captación inmediata
              </span>
              <h2 className="text-xl font-bold text-white mt-1">
                Empieza con estructura, no con ruido
              </h2>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Revisa tus wallets, evalúa tokenómica, audita tu seguridad en 10
                minutos y registra cada operación con criterio propio.
              </p>

              <div className="mt-5 space-y-2.5 text-xs text-slate-200 border-y border-slate-800 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Niveles 1 y 2</span>
                  <span className="font-semibold text-emerald-400">
                    Acceso libre y gratuito
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Kit de 8 plantillas</span>
                  <span className="font-semibold text-amber-300">
                    CSV · XLSX con fórmulas · PDF
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Niveles 4 y 5</span>
                  <span className="font-semibold text-white">
                    Especialización y práctica
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                <a
                  href="#kit-institucional"
                  className="flex-1 text-center rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs py-3 px-4 transition"
                >
                  Ir al Kit de 8 Plantillas
                </a>
                <a
                  href="/nivel-4-experto"
                  className="flex-1 text-center rounded-xl border border-amber-400/40 hover:bg-amber-400/10 text-amber-300 font-bold text-xs py-3 px-4 transition"
                >
                  Conocer Nivel 4 Premium
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* KIT INSTITUCIONAL (8 PLANTILLAS + DESCARGA ZIP) */}
        <section
          id="kit-institucional"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-slate-800/70"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                Recursos y plantillas de trabajo
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Kit institucional completo: ocho plantillas de trabajo
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Ocho plantillas con una fila de esquema y otra marcada como{" "}
                <code className="text-amber-300">[EJEMPLO]</code>. Descarga el
                paquete completo o cada archivo en CSV, Excel con fórmulas o
                PDF.
              </p>
            </div>

            {/* CAJA DE DESCARGA GRATUITA */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
              <span className="inline-block rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-semibold">
                Descarga gratuita
              </span>
              <h3 className="text-lg font-bold text-white mt-2">
                Kit institucional completo (ocho plantillas)
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Descarga el paquete ZIP con las plantillas en CSV, Excel (con
                fórmulas) y PDF con instrucciones y hojas de trabajo.
              </p>

              <form onSubmit={handleLeadSubmit} className="mt-4 space-y-3">
                <div>
                  <label
                    htmlFor="lead-email"
                    className="block text-xs font-medium text-slate-300 mb-1"
                  >
                    Correo electrónico:
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu.nombre@institucion.com"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2 text-xs text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={aceptaContenido}
                    onChange={(e) => setAceptaContenido(e.target.checked)}
                    className="mt-0.5 rounded border-slate-600 bg-slate-950 text-amber-400 focus:ring-amber-400"
                  />
                  <span>Acepto recibir contenido ocasional. Es opcional.</span>
                </label>

                <div className="flex flex-col gap-2 pt-1">
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm py-3 px-4 transition cursor-pointer"
                  >
                    Descargar Kit Completo de Herramientas (ZIP)
                  </button>

                  {kitHabilitado && (
                    <a
                      href="/recursos/paquete-plantillas-csv.zip"
                      download
                      className="w-full text-center rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-300 font-bold text-xs py-2.5 px-4 transition"
                    >
                      Iniciar descarga del ZIP ahora {email ? `(${email})` : ""}{" "}
                      →
                    </a>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Tus datos están seguros. Cero spam, baja cuando quieras.{" "}
                  <a
                    href="/privacidad"
                    className="underline hover:text-slate-300"
                  >
                    Política de privacidad.
                  </a>
                </p>
              </form>
            </div>
          </div>

          {/* DESCARGA INDIVIDUAL UNO A UNO */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              O descarga cada plantilla en CSV, Excel o PDF
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {plantillas.map((item) => (
                <article
                  key={item.slug}
                  className="rounded-2xl border border-slate-800/90 bg-slate-900/60 hover:border-slate-700 p-5 flex flex-col justify-between gap-4 transition"
                >
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                      Recurso
                    </span>
                    <h4 className="text-base font-bold text-white mt-1">
                      {item.nombre}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                      {item.descripcion}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
                    <a
                      href={`/recursos/${item.slug}.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-slate-700 hover:border-amber-400/60 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-amber-300 transition"
                    >
                      PDF
                    </a>
                    <a
                      href={`/recursos/${item.slug}.xlsx`}
                      download
                      className="rounded-lg border border-slate-700 hover:border-emerald-400/60 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-emerald-300 transition"
                    >
                      XLSX
                    </a>
                    <a
                      href={`/recursos/${item.slug}.csv`}
                      download
                      className="rounded-lg border border-slate-700 hover:border-sky-400/60 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-sky-300 transition"
                    >
                      CSV
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* GUÍAS Y CUADERNOS COMPLEMENTARIOS */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-white">
                  Guías y cuadernos de trabajo complementarios
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  También tienes la guía del nivel 5 y el cuaderno de trabajo
                  del nivel 4 en PDF.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-amber-400">
                <a
                  href="/resources/workbook-nivel-4.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Ver cuaderno de trabajo del nivel 4 →
                </a>
                <span className="text-slate-600">|</span>
                <a
                  href="/resources/guia-nivel-5.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Ver guía del nivel 5 →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* RUTA DE 5 NIVELES */}
        <section
          id="ruta-5-niveles"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-slate-800/70"
        >
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Elige tu nivel de formación para empezar
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2">
              Cinco niveles ordenados. Cada tarjeta lleva su icono 3D y el
              número real de temas, leído de los datos del curso.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {niveles.map((item) => (
              <div
                key={item.nivel}
                className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold text-amber-400">
                      {item.nivel}
                    </span>
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                      {item.acceso}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {item.nivel} — {item.titulo}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1.5">
                    {item.enfoque}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <span className="text-xs font-mono text-slate-400">
                    {item.temas} temas
                  </span>
                  <a
                    href={item.href}
                    className="rounded-xl bg-slate-800 hover:bg-amber-400 text-white hover:text-slate-950 font-bold text-xs px-4 py-2 transition"
                  >
                    Ver nivel
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RECURSOS PRÁCTICOS Y BLOG */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-slate-800/70">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Recursos descargables en CSV y plantillas prácticas
              </h2>
              <p className="text-sm text-slate-300 mt-1.5">
                Esquemas listos para auditorías, seguimiento de wallets y
                métricas de red. Más las guías en PDF de los niveles 3, 4 y 5.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold">
              <a
                href="/recursos"
                className="rounded-xl border border-slate-700 hover:border-amber-400 px-4 py-2.5 text-white transition"
              >
                Explorar todos los recursos
              </a>
              <a
                href="/blog"
                className="rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2.5 transition"
              >
                Leer el blog
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                etiqueta: "CSV",
                titulo: "Analítica on-chain en CSV",
                texto:
                  "Plantillas con hash, comisión, dirección y estado para leer una transacción sin salir de Excel.",
                href: "/recursos",
              },
              {
                etiqueta: "Guía",
                titulo: "Checklist de supervivencia cripto",
                texto:
                  "La lista que se revisa antes de firmar, antes de conectar una wallet y antes de mover fondos.",
                href: "/recursos",
              },
              {
                etiqueta: "Guía",
                titulo: "Wallets y DeFi paso a paso",
                texto:
                  "Cómo se guarda una clave, qué es una seed phrase y por qué el orden de los pasos importa.",
                href: "/recursos",
              },
              {
                etiqueta: "CSV",
                titulo: "Paquete CSV de análisis",
                texto:
                  "Cinco plantillas con su esquema y un ejemplo marcado como ejemplo, listas para pandas.",
                href: "/recursos",
              },
              {
                etiqueta: "Ruta",
                titulo: "Tu ruta, tu progreso",
                texto:
                  "Cinco niveles ordenados para que sepas siempre qué tema sigue y cuál ya quedó atrás.",
                href: "/nivel-1-principiante",
              },
              {
                etiqueta: "Blog",
                titulo: "Blog y comunidad",
                texto:
                  "Artículos sobre lo que se moverá, lo que no y cómo leer los datos sin que te vendan humo.",
                href: "/blog",
              },
            ].map((card) => (
              <div
                key={card.titulo}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-block rounded bg-slate-800 px-2 py-0.5 text-[11px] font-mono text-amber-300">
                    {card.etiqueta}
                  </span>
                  <h3 className="text-base font-bold text-white mt-2">
                    {card.titulo}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                    {card.texto}
                  </p>
                </div>
                <a
                  href={card.href}
                  className="text-xs font-bold text-amber-400 hover:underline w-fit"
                >
                  Abrir →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ACTUALIDAD CRIPTO */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-slate-800/70">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Actualidad cripto
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Noticias para entender lo que pasa — Una selección reciente de
                Bitcoin, blockchain, DeFi y regulación, con enlaces a sus
                fuentes.
              </p>
            </div>
            <a
              href="/noticias"
              className="text-xs font-bold text-amber-400 hover:underline shrink-0"
            >
              Todas las noticias →
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <article className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                  <span className="rounded bg-amber-400/15 text-amber-300 px-2 py-0.5 font-semibold">
                    Destacada
                  </span>
                  <span>{noticias[0].fuente}</span>
                  <span>·</span>
                  <span>{noticias[0].fecha}</span>
                </div>
                <h3 className="text-xl font-bold text-white leading-snug">
                  {noticias[0].titular}
                </h3>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                  {noticias[0].resumen}
                </p>
              </div>
              <a
                href={noticias[0].url}
                className="mt-5 inline-block text-xs font-bold text-amber-400 hover:underline w-fit"
              >
                Leer en DiarioBitcoin →
              </a>
            </article>

            <div className="lg:col-span-5 space-y-4">
              {noticias.slice(1).map((nota) => (
                <article
                  key={nota.titular}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <div className="text-xs text-slate-400 mb-1.5">
                    {nota.fuente} · {nota.fecha}
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug">
                    {nota.titular}
                  </h3>
                  <a
                    href={nota.url}
                    className="mt-3 inline-block text-xs font-bold text-amber-400 hover:underline"
                  >
                    Leer nota →
                  </a>
                </article>
              ))}
              <p className="text-[11px] font-mono text-slate-500 px-1">
                Feed actualizado 04 dic 2026, 16:32.
              </p>
            </div>
          </div>
        </section>

        {/* CONFIANZA RESPALDADA POR LA COMUNIDAD */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-slate-800/70">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Confianza respaldada por la comunidad
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-1.5">
              No vendemos humo: enseñamos con datos reales, plantillas abiertas
              y contenido verificable. Esto es lo que sostengo cuando digo
              «educación real».
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h3 className="text-base font-bold text-white">
                Educación 100% real
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Sin influencers, sin promesas falsas. Solo educación
                estructurada paso a paso.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h3 className="text-base font-bold text-white">
                Plantillas, no datos inventados
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Los CSV traen su esquema y un ejemplo marcado como ejemplo. Los
                números de una decisión salen de tu propia wallet, no de una
                tabla que te da un desconocido.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <h3 className="text-base font-bold text-white">
                Comunidad activa
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Estudiantes compartiendo hallazgos, dudas y estrategias en
                tiempo real.
              </p>
            </div>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
            Preguntas frecuentes sobre la formación y los datasets CSV
          </h2>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const abierta = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(abierta ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm font-bold text-white hover:bg-slate-900 transition cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <span className="text-amber-400 text-lg leading-none">
                      {abierta ? "−" : "+"}
                    </span>
                  </button>
                  {abierta && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/70 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/90 bg-[#05080F] text-slate-400 text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold mb-3">Niveles</h3>
            <ul className="space-y-1.5">
              <li>
                <a href="/nivel-1-principiante" className="hover:text-white">
                  Nivel 1 — Principiante
                </a>
              </li>
              <li>
                <a href="/nivel-2-intermedio" className="hover:text-white">
                  Nivel 2 — Intermedio
                </a>
              </li>
              <li>
                <a href="/nivel-3-avanzado" className="hover:text-white">
                  Nivel 3 — Avanzado
                </a>
              </li>
              <li>
                <a href="/nivel-4-experto" className="hover:text-white">
                  Nivel 4 — Experto
                </a>
              </li>
              <li>
                <a
                  href="/nivel-5-especializaciones"
                  className="hover:text-white"
                >
                  Nivel 5 — Especializaciones
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3">Recursos</h3>
            <ul className="space-y-1.5">
              <li>
                <a href="/recursos" className="hover:text-white">
                  Guías y Descargas
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-white">
                  Blog
                </a>
              </li>
              <li>
                <a href="/noticias" className="hover:text-white">
                  Noticias
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3">Acerca de mí</h3>
            <p className="text-white font-semibold mb-1">Contacto</p>
            <p className="leading-relaxed mb-2">
              Preguntas, correcciones o sugerencias. Respondemos en nuestras
              redes, sin registro y sin guardarte en ninguna lista.
            </p>
            <a
              href="https://www.facebook.com/ApcDeCripto"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline"
            >
              Facebook · @ApcDeCripto
            </a>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3">Legal</h3>
            <ul className="space-y-1.5">
              <li>
                <a href="/privacidad" className="hover:text-white">
                  Política de privacidad
                </a>
              </li>
              <li>
                <a href="/terminos" className="hover:text-white">
                  Términos y condiciones
                </a>
              </li>
              <li>
                <a href="/afiliados" className="hover:text-white">
                  Enlaces de afiliado
                </a>
              </li>
              <li>
                <a href="/privacidad" className="hover:text-white">
                  Preferencias de cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 py-5 px-4 text-center text-[11px] text-slate-500">
          © 2026 Aprendamos de Criptomonedas · Servicios APC. Educación, no
          asesoría financiera.
        </div>
      </footer>
    </div>
  );
}

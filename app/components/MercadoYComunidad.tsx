import { useEffect, useState } from "react";

interface CoinMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number;
  total_volume: number;
}

interface GlobalMarketData {
  total_market_cap_usd: number;
  market_cap_change_percentage_24h_usd: number;
  total_volume_usd: number;
  btc_dominance: number;
}

const CACHE_KEY = "apc_top10_market_cache_v1";
const CACHE_TTL_MS = 90 * 1000; // 90 segundos para cuidar límites de rate-limit

export default function MercadoYComunidadLanding() {
  const [topCoins, setTopCoins] = useState<CoinMarket[]>([]);
  const [globalData, setGlobalData] = useState<GlobalMarketData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadMarketData() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw);
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
            if (isMounted) {
              setTopCoins(parsed.topCoins);
              setGlobalData(parsed.globalData);
              setLoading(false);
            }
            return;
          }
        }

        const [marketsRes, globalRes] = await Promise.all([
          fetch(
            "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h"
          ),
          fetch("https://api.coingecko.com/api/v3/global"),
        ]);

        if (!marketsRes.ok || !globalRes.ok) {
          throw new Error("No se pudo consultar la API pública en este momento.");
        }

        const marketsJson: CoinMarket[] = await marketsRes.json();
        const globalJson = await globalRes.json();

        const normalizedGlobal: GlobalMarketData = {
          total_market_cap_usd: globalJson?.data?.total_market_cap?.usd ?? 0,
          market_cap_change_percentage_24h_usd:
            globalJson?.data?.market_cap_change_percentage_24h_usd ?? 0,
          total_volume_usd: globalJson?.data?.total_volume?.usd ?? 0,
          btc_dominance: globalJson?.data?.market_cap_percentage?.btc ?? 0,
        };

        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            timestamp: Date.now(),
            topCoins: marketsJson,
            globalData: normalizedGlobal,
          })
        );

        if (isMounted) {
          setTopCoins(marketsJson);
          setGlobalData(normalizedGlobal);
          setErrorMsg(null);
        }
      } catch {
        if (isMounted) {
          setErrorMsg(
            "Límite temporal de API o sin conexión. Mostrando vista de respaldo."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadMarketData();
    return () => {
      isMounted = false;
    };
  }, []);

  const formatCompactUsd = (val: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 2,
    }).format(val);

  const formatPrice = (val: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: val < 1 ? 4 : 2,
      maximumFractionDigits: val < 1 ? 4 : 2,
    }).format(val);

  return (
    <section className="mx-auto max-w-7xl bg-[#0A0E1A] px-4 py-8 text-white">
      {/* ENCABEZADO DE SECCIÓN */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="mb-2 inline-block rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 font-mono text-xs uppercase tracking-wider text-amber-400">
            Pulso de Mercado & Comunidad
          </span>
          <h2 className="text-2xl font-extrabold md:text-3xl">
            Top 10 por Capitalización y Conexión en X
          </h2>
        </div>
        <a
          href="https://x.com/ApcAprenda"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-amber-300"
        >
          <span>Seguir a @ApcAprenda en X</span>
          <span>↗</span>
        </a>
      </div>

      {errorMsg && (
        <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
          {errorMsg}
        </div>
      )}

      {/* GRID PRINCIPAL ESTILO TERMINAL */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* COLUMNA 1: MARKET STATUS */}
        <div className="flex flex-col justify-between rounded-2xl border border-gray-800 bg-gray-900/90 p-5 lg:col-span-3">
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-amber-400">
              Market Status
            </h3>
            <div className="space-y-3">
              <div className="rounded-xl border border-gray-800 bg-black/50 p-3.5">
                <span className="block text-xs text-gray-400">Market Cap Total</span>
                <strong className="font-mono text-lg text-white">
                  {globalData ? formatCompactUsd(globalData.total_market_cap_usd) : "—"}
                </strong>
                {globalData && (
                  <span
                    className={`ml-2 font-mono text-xs ${
                      globalData.market_cap_change_percentage_24h_usd >= 0
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    {globalData.market_cap_change_percentage_24h_usd >= 0 ? "▲" : "▼"}{" "}
                    {Math.abs(globalData.market_cap_change_percentage_24h_usd).toFixed(2)}%
                  </span>
                )}
              </div>

              <div className="rounded-xl border border-gray-800 bg-black/50 p-3.5">
                <span className="block text-xs text-gray-400">Volumen 24h</span>
                <strong className="font-mono text-lg text-white">
                  {globalData ? formatCompactUsd(globalData.total_volume_usd) : "—"}
                </strong>
              </div>

              <div className="rounded-xl border border-gray-800 bg-black/50 p-3.5">
                <span className="block text-xs text-gray-400">Dominancia BTC</span>
                <strong className="font-mono text-lg text-amber-400">
                  {globalData ? `${globalData.btc_dominance.toFixed(1)}%` : "—"}
                </strong>
              </div>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-gray-500">
            Datos públicos con caché de 90s para estabilidad en GitHub Pages.
          </p>
        </div>

        {/* COLUMNA 2 (CENTRAL): TOP 10 CRIPTOMONEDAS POR CAPITALIZACIÓN */}
        <div className="rounded-2xl border border-gray-800 bg-gray-900/90 p-5 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Top 10 Criptomonedas (Market Cap)
            </h3>
            <span className="font-mono text-[11px] text-gray-400">24h %</span>
          </div>

          {loading ? (
            <div className="space-y-2.5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-12 animate-pulse rounded-xl bg-gray-800/60" />
              ))}
            </div>
          ) : topCoins.length === 0 ? (
            <p className="rounded-xl border border-gray-800 bg-black/40 p-4 text-xs leading-relaxed text-gray-400">
              Sin datos de mercado en este momento. Puedes consultar el pulso del mercado
              en las publicaciones de{" "}
              <a
                href="https://x.com/ApcAprenda"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 underline"
              >
                @ApcAprenda
              </a>
              .
            </p>
          ) : (
            <div className="divide-y divide-gray-800/80">
              {topCoins.map((coin) => {
                const change24h = coin.price_change_percentage_24h ?? 0;
                const isPositive = change24h >= 0;
                return (
                  <div
                    key={coin.id}
                    className="flex items-center justify-between gap-3 py-2.5 text-xs md:text-sm"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="w-5 text-right font-mono text-gray-500">
                        {coin.market_cap_rank}
                      </span>
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className="h-6 w-6 shrink-0 rounded-full"
                        loading="lazy"
                      />
                      <div className="truncate">
                        <span className="mr-1.5 font-bold text-white">{coin.name}</span>
                        <span className="font-mono text-xs uppercase text-gray-400">
                          {coin.symbol}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <div className="text-right">
                        <div className="font-mono font-semibold text-white">
                          {formatPrice(coin.current_price)}
                        </div>
                        <div className="font-mono text-[11px] text-gray-400">
                          MCap {formatCompactUsd(coin.market_cap)}
                        </div>
                      </div>
                      <span
                        className={`w-16 text-right font-mono font-bold ${
                          isPositive ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {isPositive ? "+" : ""}
                        {change24h.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* COLUMNA 3: COMMUNITY (@ApcAprenda) */}
        <div className="flex flex-col justify-between rounded-2xl border border-amber-500/30 bg-gray-900/90 p-5 lg:col-span-3">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                Community · X
              </h3>
              <span className="font-mono text-xs text-gray-400">@ApcAprenda</span>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-gray-800 bg-black/50 p-4">
                <div className="mb-1 flex items-center justify-between">
                  <strong className="text-xs text-white">APC Aprendamos</strong>
                  <span className="font-mono text-[11px] text-amber-400">Perfil Oficial</span>
                </div>
                <p className="text-xs leading-relaxed text-gray-300">
                  Hilos, gráficos, lectura de estructura de mercado y notas de estudio de
                  cada nivel directamente en X.
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-black/50 p-4">
                <span className="mb-1 block font-mono text-[11px] text-amber-400">
                  Enfoque de Comunidad
                </span>
                <p className="text-xs leading-relaxed text-gray-400">
                  Compara la reacción del Top 10 por capitalización con las lecciones y
                  plantillas de análisis de la plataforma.
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://x.com/ApcAprenda"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-gray-800 px-4 py-2.5 text-xs font-bold text-amber-400 transition hover:bg-gray-700"
          >
            <span>Abrir perfil https://x.com/ApcAprenda</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

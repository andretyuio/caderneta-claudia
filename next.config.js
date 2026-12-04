/** @type {import('next').NextConfig} */
const withPWA = require("next-pwa")({
  dest: "public",
  // No App Router o next-pwa nao registra o worker sozinho: quem registra e o
  // components/registrar-sw.tsx.
  register: false,
  // O app-build-manifest.json responde 404 no App Router e, se entrar no precache,
  // o worker nao instala.
  buildExcludes: [/app-build-manifest\.json$/],
  // Sem a regra automatica de start-url: as paginas ficam na regra 3 abaixo.
  dynamicStartUrl: false,
  runtimeCaching: [
    {
      // 1. /api: so a rede. O resumo do mes nunca vem de copia antiga.
      // Compara o caminho, entao vale em localhost, na Vercel e em qualquer dominio.
      urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
      handler: "NetworkOnly",
      method: "GET",
    },
    {
      // 2. Estaticos: cache primeiro. Telas, CSS e icones abrem sem internet.
      urlPattern: /\.(?:js|css|woff2?|ttf|otf|eot|png|jpe?g|gif|svg|webp|ico)$/i,
      handler: "CacheFirst",
      options: {
        cacheName: "estaticos",
        expiration: {
          maxEntries: 128,
          maxAgeSeconds: 30 * 24 * 60 * 60,
        },
      },
    },
    {
      // 3. Paginas abertas pelo navegador: rede primeiro, cache "paginas" em 3s.
      // O mesmo cache que o components/registrar-sw.tsx preenche.
      urlPattern: ({ request }) => request.mode === "navigate",
      handler: "NetworkFirst",
      options: {
        cacheName: "paginas",
        networkTimeoutSeconds: 3,
        expiration: {
          maxEntries: 32,
          maxAgeSeconds: 7 * 24 * 60 * 60,
        },
      },
    },
  ],
});

const nextConfig = {
  // Evita que o Next use um lockfile de fora do projeto como raiz do workspace.
  outputFileTracingRoot: __dirname,
};

module.exports = withPWA(nextConfig);
/** @type {import('next').NextConfig} */
const withPWA = require("next-pwa")({
  dest: "public",
  // No App Router o next-pwa nao registra o worker sozinho: quem registra e o
  // components/registrar-sw.tsx.
  register: false,
  // O app-build-manifest.json responde 404 no App Router e, se entrar no precache,
  // o worker nao instala.
  buildExcludes: [/app-build-manifest\.json$/],
});

const nextConfig = {
  // Evita que o Next use um lockfile de fora do projeto como raiz do workspace.
  outputFileTracingRoot: __dirname,
};

module.exports = withPWA(nextConfig);

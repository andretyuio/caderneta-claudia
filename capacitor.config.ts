import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.claudia.financas',
  appName: 'Financas Claudia',
  // O app nao empacota as telas: o WebView abre a Vercel. Por isso o public
  // (que nao tem index.html) serve so como pasta exigida pelo CLI.
  webDir: 'public',
  server: {
    // Abre direto no painel, sem barra de navegador.
    url: 'https://caderneta-claudia-6ilc.vercel.app/dashboard',
    androidScheme: 'https',
    cleartext: false,
  },
  android: {
    // Deixa o painel usar o service worker do PWA dentro do WebView.
    resolveServiceWorkerRequests: true,
  },
};

export default config;
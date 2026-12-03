"use client";

import { useEffect } from "react";

// Nome do cache onde a pagina atual e guardada depois que o worker assume.
// O botao Sair apaga todos os caches, entao este tambem sai junto.
const CACHE_PAGINAS = "paginas";

// Registra o /sw.js gerado pelo next-pwa. O next-pwa roda com register: false
// porque no App Router ele nao consegue registrar o worker sozinho.
export function RegistrarSW() {
  useEffect(() => {
    // Em desenvolvimento o next-pwa nao gera o worker util: so registra em producao.
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    let cancelado = false;

    async function registrar() {
      try {
        await navigator.serviceWorker.register("/sw.js");
        // Espera o worker ficar ativo antes de usar o cache.
        await navigator.serviceWorker.ready;
        if (cancelado) return;

        const resposta = await fetch(window.location.href, { credentials: "same-origin" });
        // Resposta redirecionada e a tela de /login: nao guarda.
        if (!resposta.ok || resposta.redirected) return;

        const cache = await caches.open(CACHE_PAGINAS);
        await cache.put(window.location.href, resposta.clone());
      } catch (erro) {
        console.error("registrar-sw:", erro);
      }
    }

    registrar();

    return () => {
      cancelado = true;
    };
  }, []);

  return null;
}

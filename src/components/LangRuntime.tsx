"use client";

import { useLayoutEffect } from "react";
import { createTranslator, type EnDict } from "@/lib/i18n-dom";

declare global {
  interface Window {
    __FICC_EN?: EnDict;
  }
}

// Va antes de {children} en el layout: su efecto corre antes que los de GSAP, así las
// animaciones que parten el texto ya lo encuentran en inglés.
export default function LangRuntime() {
  useLayoutEffect(() => {
    const dict = window.__FICC_EN;
    const reveal = () => document.documentElement.classList.remove("i18n-pending");
    if (!dict) return reveal();

    const translator = createTranslator(dict);
    try {
      translator.run();
    } finally {
      reveal();
    }
    const stop = translator.observe();

    // En inglés cada enlace interno carga la página completa, para traducirla antes de animarla.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.origin !== location.origin || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      if (a.pathname === location.pathname && a.search === location.search) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      location.assign(a.href);
    };
    window.addEventListener("click", onClick, true);
    return () => {
      stop();
      window.removeEventListener("click", onClick, true);
    };
  }, []);

  return null;
}

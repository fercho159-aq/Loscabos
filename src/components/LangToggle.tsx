"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export default function LangToggle({ className = "" }: { className?: string }) {
  const en = useSyncExternalStore(subscribe, () => document.documentElement.lang === "en", () => false);

  const toggle = () => {
    try {
      localStorage.setItem("ficc-lang", en ? "es" : "en");
    } catch {}
    const url = new URL(location.href);
    // Sin localStorage (modo privado) el parámetro sigue funcionando.
    url.searchParams.set("lang", en ? "es" : "en");
    location.assign(url);
  };

  return (
    <button type="button" data-no-i18n lang={en ? "es" : "en"} className={`lang-toggle ${className}`} onClick={toggle} aria-label={en ? "Ver el sitio en español" : "View site in English"}>
      {en ? "ES" : "EN"}
    </button>
  );
}

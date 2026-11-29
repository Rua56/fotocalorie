"use client";

import { useEffect } from "react";

// Le parti delle sezioni salgono quando entrano nello schermo. Senza JavaScript restano semplicemente visibili.
export default function Entrata() {
  useEffect(() => {
    const radice = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".entra"));
    radice.classList.add("js-entra");
    const oss = new IntersectionObserver(
      (voci) => {
        for (const v of voci) {
          if (v.isIntersecting) {
            v.target.classList.add("visto");
            oss.unobserve(v.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top < innerHeight) el.classList.add("visto", "subito");
      else oss.observe(el);
    }
    return () => oss.disconnect();
  }, []);
  return null;
}

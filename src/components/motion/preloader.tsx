"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/config/site";

/** Abertura: o nome "cresce" como massa e a cortina sobe. Só no primeiro carregamento. */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      gsap
        .timeline({ onComplete: () => setDone(true) })
        .from("[data-letter]", { yPercent: 110, duration: 0.8, stagger: 0.08, ease: "power4.out" })
        .to(ref.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "+=0.25");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-0 z-[60] flex items-center justify-center bg-miolo text-ink motion-reduce:hidden"
    >
      {/* Uma palavra por linha, para nome e sobrenome caberem em qualquer tela. */}
      <span className="flex flex-col items-center text-[14vw] leading-none tracking-tight uppercase">
        {site.name.split(" ").map((word) => (
          <span key={word} className="flex overflow-hidden">
            {[...word].map((letter, i) => (
              <span key={i} data-letter className="inline-block">
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </div>
  );
}

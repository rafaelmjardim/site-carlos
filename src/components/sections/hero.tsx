"use client";

import { useRef } from "react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Media } from "@/components/ui/media";
import { photos } from "@/content/photos";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Sem prender a tela: ao rolar, a foto aproxima e "desce" (anda mais devagar que a
 * página) enquanto a seção de baixo vai aparecendo.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            // scrub direto: a suavização já vem do Lenis, sem atraso extra.
            scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
          })
          .to("[data-zoom]", { scale: 1.3, yPercent: 30 }, 0);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} data-hero className="relative h-svh overflow-hidden text-white">
      <div data-zoom className="absolute inset-0 will-change-transform">
        <Media photo={photos.croissantsDark} sizes="100vw" className="absolute inset-0" eager />
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-black/60" />
      <div className="gutter absolute inset-x-0 bottom-10 flex flex-col items-start gap-6">
        <h1 className="text-[36px] leading-[1.05] tracking-[-0.02em] lg:text-[clamp(52px,5vw,80px)]">
          Feito à mão,
          <br />
          antes do sol.
        </h1>
        <p className="max-w-sm text-[18px] leading-snug lg:text-[22px]">
          Pães de fermentação natural, assados toda madrugada. <ArrowLink href="/paes">Ver a fornada</ArrowLink>
        </p>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { Media } from "@/components/ui/media";
import { nightShift } from "@/content/story";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * "Uma noite na padaria": a seção prende na tela, anda na horizontal e o fundo
 * vai da madrugada ao amanhecer. No celular (ou sem animação) vira uma lista.
 */
export function NightShift() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ref.current,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          })
          .to(track.current, { x: () => -distance(), ease: "none", duration: 1 }, 0)
          .fromTo(
            ref.current,
            { backgroundColor: "#17161a", color: "#eee9de" },
            { keyframes: [{ backgroundColor: "#4a2f22" }, { backgroundColor: "#c25a1d" }, { backgroundColor: "#eee9de", color: "#282728" }], ease: "none", duration: 1 },
            0,
          );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="overflow-hidden bg-ink py-24 text-miolo lg:flex lg:h-svh lg:flex-col lg:justify-end lg:py-10">
      <h2 className="h2 gutter mb-10">Uma noite na padaria</h2>
      <ol ref={track} className="gutter flex flex-col gap-16 lg:w-max lg:flex-row lg:gap-10">
        {nightShift.map((step) => (
          <li key={step.time} className="lg:w-[46vw]">
            <p className="text-[72px] leading-none tracking-tight tabular-nums lg:text-[9vw]">{step.time}</p>
            <Media photo={step.photo} sizes="(min-width: 1024px) 46vw, 100vw" className="mt-4 aspect-[4/3] lg:aspect-auto lg:h-[38svh]" />
            <p className="caption mt-4">{step.title}</p>
            <p className="mt-1 max-w-sm">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

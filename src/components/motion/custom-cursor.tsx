"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Selo que segue o mouse sobre a área (somente em dispositivos com ponteiro fino). */
export function CursorArea({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  const area = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(hover: hover) and (pointer: fine)", () => {
        const el = area.current!;
        gsap.set(dot.current, { xPercent: -50, yPercent: -50, scale: 0 });
        const x = gsap.quickTo(dot.current, "x", { duration: 0.5, ease: "power3.out" });
        const y = gsap.quickTo(dot.current, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const box = el.getBoundingClientRect();
          x(e.clientX - box.left);
          y(e.clientY - box.top);
        };
        const show = () => gsap.to(dot.current, { scale: 1, duration: 0.4, ease: "expo.out" });
        const hide = () => gsap.to(dot.current, { scale: 0, duration: 0.25 });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerenter", show);
        el.addEventListener("pointerleave", hide);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerenter", show);
          el.removeEventListener("pointerleave", hide);
        };
      });
    },
    { scope: area },
  );

  return (
    <div ref={area} className={`relative ${className ?? ""}`}>
      {children}
      <span
        ref={dot}
        aria-hidden
        className="caption pointer-events-none absolute top-0 left-0 z-20 hidden size-24 items-center justify-center rounded-full bg-farinha text-ink [@media(hover:hover)_and_(pointer:fine)]:flex [@media(hover:hover)_and_(pointer:fine)]:[transform:scale(0)]"
      >
        {label}
      </span>
    </div>
  );
}

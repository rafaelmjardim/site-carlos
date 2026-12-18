"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/motion/smooth-scroll";
import { navigation, site } from "@/config/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis, onClose]);

  useGSAP(
    () => {
      if (!open) return;
      gsap.fromTo("[data-item]", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.08, ease: "expo.out", delay: 0.1 });
    },
    { dependencies: [open], scope: ref },
  );

  return (
    <div
      id="menu"
      ref={ref}
      inert={!open}
      className={cn(
        "gutter fixed inset-0 z-40 grid overflow-y-auto bg-trigo pt-28 pb-8 text-ink transition-[clip-path] duration-700 ease-expo lg:grid-cols-2 lg:gap-10",
        open ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]",
      )}
    >
      <nav aria-label="Menu" className="flex flex-col justify-between gap-10">
        <ul>
          {navigation.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <Link
                data-item
                href={item.href}
                onClick={onClose}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="h1 inline-block py-1 transition-opacity hover:opacity-50"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="caption flex flex-wrap gap-6">
          {site.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="underline-draw">
              {s.label}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="underline-draw">
            {site.email}
          </a>
        </div>
      </nav>
      <div className="relative hidden lg:block" aria-hidden>
        {navigation.map((item, i) => (
          <Image
            key={item.href}
            src={item.photo.src}
            alt=""
            fill
            sizes="50vw"
            className={cn("object-cover transition duration-700 ease-expo", i === active ? "scale-100 opacity-100" : "scale-105 opacity-0")}
          />
        ))}
      </div>
    </div>
  );
}

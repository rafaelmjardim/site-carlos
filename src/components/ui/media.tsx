"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";
import type { Photo } from "@/types";

type MediaProps = {
  photo: Photo;
  sizes: string;
  className?: string;
  parallax?: boolean;
  eager?: boolean;
};

/** Imagem com aparecimento gradual e parallax opcional. A proporção vem do className. */
export function Media({ photo, sizes, className, parallax, eager }: MediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useGSAP(
    () => {
      if (!parallax) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-inner]",
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0 } },
        );
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-trigo", className)}>
      <div data-inner className={cn("absolute inset-0", parallax && "-inset-y-[10%]")}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          ref={(img) => {
            if (img?.complete) setLoaded(true);
          }}
          draggable={false}
          className={cn("object-cover transition duration-1000 ease-expo", loaded ? "blur-0 opacity-100" : "opacity-0 blur-xl")}
        />
      </div>
    </div>
  );
}

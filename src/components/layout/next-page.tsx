"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { Media } from "@/components/ui/media";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { Photo } from "@/types";

type Props = { href: string; label: string; photo: Photo };

/** "A seguir": continuar rolando até a barra encher leva à próxima página. */
export function NextPage({ href, label, photo }: Props) {
  const ref = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Só dispara se o visitante chegou rolando (e não por restauração de scroll).
        let armed = false;
        gsap.fromTo(
          bar.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
              onUpdate: (self) => {
                if (self.progress < 0.3) armed = true;
                if (armed && self.direction === 1 && self.progress > 0.995) {
                  armed = false;
                  router.push(href);
                }
              },
            },
          },
        );
      });
    },
    { scope: ref, dependencies: [href] },
  );

  return (
    <section ref={ref} aria-label="Próxima página" className="relative h-[190svh] motion-reduce:h-svh">
      <Link href={href} className="sticky top-0 block h-svh overflow-hidden text-white">
        <Media photo={photo} sizes="100vw" className="absolute inset-0" />
        <span className="absolute inset-0 bg-black/35" />
        <span className="gutter absolute inset-x-0 top-28 grid grid-cols-2 lg:grid-cols-12">
          <span className="caption lg:col-span-4">A seguir</span>
          <span className="lg:col-span-7">
            <span className="caption block">Continue rolando</span>
            <span className="h1 mt-3 block">{label}</span>
          </span>
          <span className="hidden justify-self-end overflow-hidden lg:block">
            <ArrowDown aria-hidden strokeWidth={1} className="size-8 animate-[arrow-loop_1.2s_ease-out_infinite]" />
          </span>
        </span>
        <span ref={bar} className="absolute bottom-0 left-0 h-1.5 w-full origin-left scale-x-0 bg-white" />
      </Link>
    </section>
  );
}

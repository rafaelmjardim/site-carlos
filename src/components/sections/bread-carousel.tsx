"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CursorArea } from "@/components/motion/custom-cursor";
import { BreadCard } from "@/components/ui/bread-card";
import type { Bread } from "@/types";

export function BreadCarousel({ title, items }: { title: string; items: Bread[] }) {
  const [viewport, embla] = useEmblaCarousel({ align: "start", dragFree: true, containScroll: "trimSnaps" });

  return (
    <section className="py-24">
      <div className="gutter mb-10 flex items-end justify-between gap-6">
        <h2 className="h3">{title}</h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => embla?.scrollPrev()} aria-label="Anterior" className="border border-line p-3">
            <ArrowLeft className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => embla?.scrollNext()} aria-label="Próximo" className="border border-line p-3">
            <ArrowRight className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <CursorArea label="Arraste">
        <div ref={viewport} className="gutter cursor-grab overflow-hidden active:cursor-grabbing">
          <div className="flex items-start gap-3">
            {items.map((bread) => (
              <div key={bread.slug} className="min-w-0 shrink-0 basis-[80%] sm:basis-[46%] lg:basis-[32%]">
                <BreadCard bread={bread} sizes="(min-width: 1024px) 32vw, 80vw" />
              </div>
            ))}
          </div>
        </div>
      </CursorArea>
    </section>
  );
}

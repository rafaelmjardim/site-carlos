"use client";

import { useState } from "react";
import { BreadCard } from "@/components/ui/bread-card";
import { Reveal } from "@/components/motion/reveal";
import { breads, categories } from "@/content/breads";
import { cn } from "@/lib/cn";
import type { BreadCategory } from "@/types";

/** Posições do grid assimétrico, repetidas em ciclo. */
const layout = [
  "lg:col-span-5",
  "lg:col-span-6 lg:col-start-7",
  "lg:col-span-4 lg:col-start-2",
  "lg:col-span-5 lg:col-start-8 lg:mt-32",
  "lg:col-span-6",
  "lg:col-span-4 lg:col-start-9",
];

export function BreadGrid() {
  const [filter, setFilter] = useState<BreadCategory | "Tudo">("Tudo");
  const items = filter === "Tudo" ? breads : breads.filter((b) => b.category === filter);

  return (
    <div className="gutter pb-32">
      <div role="group" aria-label="Filtrar por categoria" className="mb-6 flex flex-wrap justify-between gap-4">
        {(["Tudo", ...categories] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={cn("underline-draw caption", filter === category && "underline-static")}
          >
            {category}
          </button>
        ))}
      </div>
      <ul key={filter} className="page-enter grid gap-x-3 gap-y-14 lg:grid-cols-12 lg:gap-y-24">
        {items.map((bread, i) => (
          <li key={bread.slug} className={layout[i % layout.length]}>
            <Reveal>
              <BreadCard bread={bread} sizes="(min-width: 1024px) 50vw, 100vw" />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

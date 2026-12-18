"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Media } from "@/components/ui/media";
import { places } from "@/content/places";

export function PlacePicker() {
  const [id, setId] = useState(places[0].id);
  const place = places.find((p) => p.id === id) ?? places[0];

  return (
    <div className="gutter grid gap-12 pt-32 pb-32 lg:grid-cols-12">
      <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1">
        <h1 className="h2">Onde encontrar</h1>
        <label className="relative mt-1 inline-flex items-center">
          <span className="sr-only">Escolha o ponto de venda</span>
          <select value={id} onChange={(e) => setId(e.target.value)} className="h2 cursor-pointer appearance-none bg-transparent pr-14">
            {places.map((p) => (
              <option key={p.id} value={p.id} className="text-base text-ink">
                {p.name}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden strokeWidth={1} className="pointer-events-none absolute right-0 size-9" />
        </label>

        <dl className="mt-12 max-w-md divide-y divide-line border-y border-line" aria-live="polite">
          {place.hours.map((h) => (
            <div key={h.days} className="flex justify-between gap-4 py-3">
              <dt>{h.days}</dt>
              <dd>{h.time}</dd>
            </div>
          ))}
          <div className="py-3">
            <dt className="sr-only">Endereço</dt>
            <dd>{place.address}</dd>
          </div>
          <div className="py-3">
            <dt className="sr-only">Observação</dt>
            <dd>{place.note}</dd>
          </div>
        </dl>
      </div>
      <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:mt-40">
        <Media key={place.id} photo={place.photo} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" eager />
      </div>
    </div>
  );
}

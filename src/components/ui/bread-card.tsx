import Link from "next/link";
import { Media } from "@/components/ui/media";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Bread } from "@/types";

const ratios = { portrait: "aspect-[4/5]", landscape: "aspect-[5/4]", square: "aspect-square" };

export function BreadCard({ bread, sizes, className }: { bread: Bread; sizes: string; className?: string }) {
  return (
    <Link href={`/paes/${bread.slug}`} className={cn("group block", className)} draggable={false}>
      <div className="overflow-hidden">
        <Media
          photo={bread.photo}
          sizes={sizes}
          className={cn(ratios[bread.ratio], "transition-transform duration-700 ease-expo group-hover:scale-105")}
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <span className="underline-draw">{bread.name}</span>
        <span className="caption">{formatPrice(bread.price)}</span>
      </div>
    </Link>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/motion/reveal";
import { BreadCarousel } from "@/components/sections/bread-carousel";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Media } from "@/components/ui/media";
import { breads, getBread } from "@/content/breads";
import { formatPrice } from "@/lib/format";

export function generateStaticParams() {
  return breads.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/paes/[slug]">): Promise<Metadata> {
  const bread = getBread((await params).slug);
  return bread ? { title: bread.name, description: bread.summary } : {};
}

export default async function BreadPage({ params }: PageProps<"/paes/[slug]">) {
  const bread = getBread((await params).slug);
  if (!bread) notFound();

  const details = [
    ["Preço", formatPrice(bread.price)],
    ["Fermentação", bread.fermentation],
    ["Ingredientes", bread.ingredients.join(", ")],
  ];

  return (
    <PageShell theme="farinha">
      <div className="gutter pt-28">
        <Media photo={bread.photo} sizes="100vw" className="h-[62svh]" parallax eager />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-b border-line pb-6">
          <h1 className="h2">{bread.name}</h1>
          <ArrowLink href="/contato" className="border border-line px-16 py-4">
            Encomendar
          </ArrowLink>
        </div>
        <div className="grid gap-10 py-16 lg:grid-cols-12">
          <p className="h3 lg:col-span-5">{bread.description}</p>
          <dl className="divide-y divide-line border-y border-line lg:col-span-5 lg:col-start-8">
            {details.map(([term, value]) => (
              <div key={term} className="grid grid-cols-3 gap-4 py-3">
                <dt className="caption pt-1">{term}</dt>
                <dd className="col-span-2">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid gap-3 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Media photo={bread.gallery[0]} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7 lg:mt-40">
            <Media photo={bread.gallery[1]} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-square" />
          </Reveal>
        </div>
      </div>
      <BreadCarousel title="Outras fornadas" items={breads.filter((b) => b.slug !== bread.slug)} />
      <Footer />
    </PageShell>
  );
}

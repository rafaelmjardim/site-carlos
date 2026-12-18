import { Reveal } from "@/components/motion/reveal";
import { ScrubText } from "@/components/motion/scrub-text";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Media } from "@/components/ui/media";
import { photos } from "@/content/photos";

export function Manifesto() {
  return (
    <section className="gutter grid gap-12 py-24 lg:grid-cols-12 lg:py-40">
      <div className="lg:col-span-5">
        <ScrubText
          className="h3"
          text="Farinha, água, sal e tempo. Carlos Schroeder faz cada pão com fermento natural e longa fermentação, sem atalhos, para que a casca estale e o miolo conte a história da noite."
        />
        <ArrowLink href="/historia" className="mt-8">
          Conheça a história
        </ArrowLink>
      </div>
      <Reveal className="lg:col-span-6 lg:col-start-7 lg:mt-40">
        <Media photo={photos.kneading} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5]" parallax />
      </Reveal>
    </section>
  );
}

import { Footer } from "@/components/layout/footer";
import { NextPage } from "@/components/layout/next-page";
import { PageShell } from "@/components/layout/page-shell";
import { BreadCarousel } from "@/components/sections/bread-carousel";
import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { NightShift } from "@/components/sections/night-shift";
import { breads } from "@/content/breads";
import { photos } from "@/content/photos";

export default function HomePage() {
  return (
    <PageShell theme="miolo">
      <Hero />
      <Manifesto />
      <NightShift />
      <BreadCarousel title="Pães e folhados da casa" items={breads} />
      <Footer />
      <NextPage href="/paes" label="Pães" photo={photos.kneading} />
    </PageShell>
  );
}

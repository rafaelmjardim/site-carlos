import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { NextPage } from "@/components/layout/next-page";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/motion/reveal";
import { ScrubText } from "@/components/motion/scrub-text";
import { Media } from "@/components/ui/media";
import { photos } from "@/content/photos";
import { chapters } from "@/content/story";

export const metadata: Metadata = { title: "História" };

export default function StoryPage() {
  return (
    <PageShell theme="alecrim">
      <header className="gutter pt-36 lg:pt-44">
        <h1 className="h1 ml-auto w-fit">
          <span className="block">Pelo amor</span>
          <span className="block pl-[2em]">ao pão</span>
        </h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <p className="max-w-xs self-end lg:col-span-4">A história de Carlos Schroeder começa numa cozinha pequena, com um punhado de farinha e muita teimosia.</p>
          <Media photo={photos.kneading} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-square grayscale lg:col-span-7 lg:col-start-6" parallax eager />
        </div>
      </header>

      <div className="gutter py-24 lg:py-40">
        {chapters.map((chapter, i) => (
          <section key={chapter.title} className="grid gap-8 border-t border-line py-12 lg:grid-cols-12 lg:py-24">
            <div className="flex justify-between gap-4 lg:sticky lg:top-28 lg:col-span-3 lg:flex-col lg:justify-start lg:self-start">
              <span className="h2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="caption">
                {chapter.tag.map((t) => (
                  <span key={t} className="block">
                    {t}
                  </span>
                ))}
              </span>
            </div>
            <div className="space-y-6 lg:col-span-4">
              <h2 className="h3">{chapter.title}</h2>
              {chapter.paragraphs.map((p) => (
                <ScrubText key={p} text={p} />
              ))}
            </div>
            <Reveal className="lg:col-span-4 lg:col-start-9">
              <Media photo={chapter.photo} sizes="(min-width: 1024px) 33vw, 100vw" className="aspect-[4/5]" parallax />
            </Reveal>
          </section>
        ))}
        <blockquote className="mx-auto mt-16 max-w-3xl text-center">
          <ScrubText className="h2" text="“O pão tem o tempo dele. Meu trabalho é não atrapalhar.”" />
          <footer className="caption mt-6">Carlos Schroeder, padeiro</footer>
        </blockquote>
      </div>
      <Footer />
      <NextPage href="/onde-encontrar" label="Onde encontrar" photo={photos.interior} />
    </PageShell>
  );
}

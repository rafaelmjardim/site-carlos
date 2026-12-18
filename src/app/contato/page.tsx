import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { PageShell } from "@/components/layout/page-shell";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { Media } from "@/components/ui/media";
import { photos } from "@/content/photos";

export const metadata: Metadata = { title: "Contato" };

export default function ContactPage() {
  return (
    <PageShell theme="massa">
      <div className="gutter pt-36 pb-24">
        <div className="grid gap-x-3 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="h1">
              Vamos
              <br />
              conversar
            </h1>
            <p className="mt-6 max-w-sm">Encomendas, eventos ou só uma dúvida sobre fermento: escreva para o Carlos Schroeder.</p>
            <figure className="mt-12 w-3/4 lg:mt-24">
              <Media photo={photos.kneading} sizes="(min-width: 1024px) 32vw, 75vw" className="aspect-square" parallax eager />
              <figcaption className="caption mt-3">Feito à mão, todo dia</figcaption>
            </figure>
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <figure>
              <Media photo={photos.loaves} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5]" parallax eager />
              <figcaption className="caption mt-3">Fornada da manhã</figcaption>
            </figure>
          </Reveal>
        </div>
        <div className="mt-24 grid border-t border-line pt-12 lg:mt-40 lg:grid-cols-12">
          <h2 className="h3 mb-8 lg:col-span-5">Peça sua fornada</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </div>
      <Footer />
    </PageShell>
  );
}

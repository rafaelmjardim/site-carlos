import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { NextPage } from "@/components/layout/next-page";
import { PageShell } from "@/components/layout/page-shell";
import { BreadGrid } from "@/components/sections/bread-grid";
import { photos } from "@/content/photos";

export const metadata: Metadata = { title: "Pães" };

export default function BreadsPage() {
  return (
    <PageShell theme="farinha">
      <header className="gutter grid gap-6 pt-36 pb-24 lg:grid-cols-12 lg:pt-52 lg:pb-32">
        <h1 className="h2 lg:col-span-6">Pães</h1>
        <p className="h3 max-w-md lg:col-span-5 lg:col-start-7">Tudo o que sai do forno. Encomende antes e retire na padaria.</p>
      </header>
      <BreadGrid />
      <Footer />
      <NextPage href="/historia" label="História" photo={photos.night} />
    </PageShell>
  );
}

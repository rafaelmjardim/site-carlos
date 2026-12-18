import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { NextPage } from "@/components/layout/next-page";
import { PageShell } from "@/components/layout/page-shell";
import { PlacePicker } from "@/components/sections/place-picker";
import { photos } from "@/content/photos";

export const metadata: Metadata = { title: "Onde encontrar" };

export default function PlacesPage() {
  return (
    <PageShell theme="nevoa">
      <PlacePicker />
      <Footer />
      <NextPage href="/contato" label="Contato" photo={photos.counter} />
    </PageShell>
  );
}

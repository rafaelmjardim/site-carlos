import type { Metadata } from "next";
import { Suspense } from "react";
import { Familjen_Grotesk, Martian_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Preloader } from "@/components/motion/preloader";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { site } from "@/config/site";
import "./globals.css";

const grotesk = Familjen_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const typewriter = Martian_Mono({ variable: "--font-typewriter", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: { default: `${site.name} | Padeiro artesanal`, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${grotesk.variable} ${typewriter.variable}`}>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:bg-ink focus:p-3 focus:text-white">
          Pular para o conteúdo
        </a>
        <SmoothScroll>
          <Preloader />
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

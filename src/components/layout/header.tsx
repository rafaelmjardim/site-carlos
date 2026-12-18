"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MenuOverlay } from "@/components/layout/menu-overlay";
import { ArrowLink } from "@/components/ui/arrow-link";
import { navigation, site } from "@/config/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      // Mede o hero em si, pois ele fica preso na tela durante a animação.
      const hero = document.querySelector("[data-hero]");
      setHeroVisible(!!hero && hero.getBoundingClientRect().bottom > 84);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Fecha o menu ao navegar (ajuste de estado durante a renderização).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const scrolled = scrollY > 40;
  // Na home o header flutua sobre a foto de abertura.
  const overHero = pathname === "/" && heroVisible && !open;

  return (
    <>
      <header
        className={cn(
          "gutter fixed inset-x-0 top-0 z-50 grid h-[84px] grid-cols-[1fr_auto] items-center transition-colors duration-500 ease-expo lg:grid-cols-12",
          overHero ? "text-white" : "text-foreground",
          scrolled && !overHero && !open && "bg-background",
        )}
      >
        <Link href="/" className="justify-self-start lg:col-span-6" aria-label={`${site.name}, página inicial`}>
          <span className="block text-2xl leading-none tracking-tight uppercase">{site.name}</span>
          <span
            className={cn(
              "caption grid text-[9px] transition-all duration-500 ease-expo",
              scrolled ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] pt-1.5 opacity-100",
            )}
          >
            <span className="overflow-hidden">
              {site.tagline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-8 lg:col-span-4">
          <nav aria-label="Principal" className="hidden gap-8 lg:flex">
            {navigation.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className="underline-draw caption whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="relative h-11 w-7 shrink-0"
          >
            {[-4, 4].map((offset) => (
              <span
                key={offset}
                className="absolute top-1/2 left-0 h-px w-full bg-current transition-transform duration-500 ease-expo"
                style={{ transform: open ? `rotate(${offset * 5}deg)` : `translateY(${offset}px)` }}
              />
            ))}
          </button>
        </div>

        <ArrowLink href="/contato" className="caption hidden justify-self-end lg:col-span-2 lg:inline-flex">
          Encomendar
        </ArrowLink>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}

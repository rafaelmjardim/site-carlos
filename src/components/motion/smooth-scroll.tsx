"use client";

import { createContext, Suspense, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    const instance = new Lenis({ lerp: 0.1 });
    const raf = (time: number) => instance.raf(time * 1000);
    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    // A instância só existe no navegador, por isso é publicada após a montagem.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);
    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      {children}
      <RouteSync />
    </LenisContext.Provider>
  );
}

/** Após trocar de rota, alinha o Lenis à posição definida pelo Next e recalcula os gatilhos. */
function RouteSyncInner() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      lenis?.resize();
      lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, lenis]);

  return null;
}

function RouteSync() {
  return (
    <Suspense fallback={null}>
      <RouteSyncInner />
    </Suspense>
  );
}

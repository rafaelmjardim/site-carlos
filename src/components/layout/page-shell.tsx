"use client";

import { useLayoutEffect, type ReactNode } from "react";
import type { ThemeName } from "@/types";

/**
 * Cada página declara seu tema. O wrapper já vem colorido do servidor; o efeito
 * repassa o tema ao <html> para header e rodapé acompanharem. Com Cache Components
 * as rotas anteriores ficam ocultas (Activity) e o cleanup roda, sem conflito.
 */
export function PageShell({ theme, children }: { theme: ThemeName; children: ReactNode }) {
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [theme]);

  return (
    <main id="conteudo" data-theme={theme} className="page-enter bg-background text-foreground">
      {children}
    </main>
  );
}

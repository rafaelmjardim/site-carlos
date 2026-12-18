# site-carlos

Portfólio de um padeiro artesanal. Next.js (App Router), TypeScript, Tailwind CSS 4,
GSAP, Lenis, Embla e Lucide.

```bash
npm install
npm run dev
```

## Organização

```
src/
  app/          rotas (/, /paes, /paes/[slug], /historia, /onde-encontrar, /contato)
  components/
    layout/     header, menu, rodapé, "a seguir", tema da página
    motion/     animações reutilizáveis
    sections/   blocos de página
    ui/         peças pequenas (imagem, link, card)
  config/       nome, contatos e navegação
  content/      pães, história, endereços e fotos
  lib/          utilitários e registro do GSAP
  types/        tipos compartilhados
docs/design-system.md
```

## Antes de publicar

- [ ] Nome, telefone, e-mail e redes em `src/config/site.ts`
- [ ] Pães, preços, ingredientes e fermentação em `src/content/breads.ts`
- [ ] História, horários e frases (são fictícios) em `src/content/story.ts` e nas páginas
- [ ] Endereços em `src/content/places.ts`
- [ ] Fotos reais no lugar das do Unsplash, em `src/content/photos.ts`
- [ ] Formulário de contato: hoje abre o e-mail do visitante (não há servidor de envio)

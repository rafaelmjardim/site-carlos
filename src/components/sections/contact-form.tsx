"use client";

import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";

const field = "w-full border-b border-line bg-transparent py-3 outline-none focus:border-foreground placeholder:text-current placeholder:opacity-50";

/** Sem backend: abre o e-mail do visitante com a mensagem pronta. */
export function ContactForm() {
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Encomenda de ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <label className="block">
        <span className="caption">Nome</span>
        <input name="name" required autoComplete="name" className={field} placeholder="Seu nome" />
      </label>
      <label className="block">
        <span className="caption">E-mail</span>
        <input name="email" type="email" required autoComplete="email" className={field} placeholder="voce@email.com" />
      </label>
      <label className="block">
        <span className="caption">Mensagem</span>
        <textarea name="message" required rows={4} className={field} placeholder="O que você quer encomendar, e para quando?" />
      </label>
      <button type="submit" className="flex w-full items-center justify-center gap-1 border border-line py-4 transition-colors hover:bg-foreground hover:text-background">
        Enviar por e-mail <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
      </button>
    </form>
  );
}

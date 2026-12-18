import { photos } from "@/content/photos";
import type { NavItem } from "@/types";

/* Contatos são marcadores: trocar pelos dados reais do cliente. */
export const site = {
  name: "Carlos Schroeder",
  tagline: ["Padeiro artesanal", "Fermentação natural"],
  description: "Portfólio de Carlos Schroeder, padeiro artesanal: pães de fermentação natural, folhados e doces feitos à mão.",
  email: "contato@example.com",
  phone: "(00) 00000-0000",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
  ],
};

export const navigation: NavItem[] = [
  { href: "/paes", label: "Pães", photo: photos.loaves },
  { href: "/historia", label: "História", photo: photos.kneading },
  { href: "/onde-encontrar", label: "Onde encontrar", photo: photos.interior },
  { href: "/contato", label: "Contato", photo: photos.counter },
];

import type { Place } from "@/types";
import { photos } from "./photos";

/* Endereços fictícios. Substituir antes de publicar. */
export const places: Place[] = [
  {
    id: "padaria",
    name: "Na padaria",
    address: "Rua do Forno, 120, Centro",
    hours: [
      { days: "Terça a sexta", time: "7h às 18h" },
      { days: "Sábado e domingo", time: "8h às 14h" },
    ],
    note: "Balcão, café e retirada de encomendas.",
    photo: photos.interior,
  },
  {
    id: "feira",
    name: "Na feira",
    address: "Praça das Árvores, barraca 14",
    hours: [{ days: "Sábado", time: "7h às 12h" }],
    note: "Pães e folhados da madrugada, até acabar.",
    photo: photos.basket,
  },
];

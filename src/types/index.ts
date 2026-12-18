export type ThemeName = "farinha" | "miolo" | "massa" | "trigo" | "alecrim" | "nevoa";

export type Photo = { src: string; alt: string };

export type BreadCategory = "Pães" | "Folhados" | "Doces";

export type Bread = {
  slug: string;
  name: string;
  category: BreadCategory;
  price: number;
  summary: string;
  description: string;
  ingredients: string[];
  fermentation: string;
  photo: Photo;
  gallery: Photo[];
  /** Proporção do card, para o grid assimétrico. */
  ratio: "portrait" | "landscape" | "square";
};

export type Place = {
  id: string;
  name: string;
  address: string;
  hours: { days: string; time: string }[];
  note: string;
  photo: Photo;
};

export type NavItem = { href: string; label: string; photo: Photo };

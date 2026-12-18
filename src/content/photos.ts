import type { Photo } from "@/types";

/** Fotos provisórias (Unsplash, busca "bakery"). Trocar pelas do cliente. */
const photo = (id: string, alt: string): Photo => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`,
  alt,
});

export const photos = {
  interior: photo("1790123787071-de1d318a36a7", "Interior claro de uma padaria com parede de tijolos"),
  counter: photo("1587241321921-91a834d6d191", "Balcão com prateleiras cheias de pães"),
  basket: photo("1608198093002-ad4e005484ec", "Cesta com vários tipos de pão"),
  display: photo("1778940517341-2cc5c656598c", "Doces expostos em um balcão rústico"),
  pastries: photo("1534432182912-63863115e106", "Mesa com doces e bolos"),
  croissantsDark: photo("1555507036-ab1f4038808a", "Croissants sob uma chuva de açúcar"),
  loaves: photo("1599819055803-717bba43890f", "Pães rústicos em saco de papel"),
  chocolatines: photo("1483695028939-5bb13f8648b0", "Folhados recém-assados na bandeja"),
  shelves: photo("1568254183919-78a4f43a2877", "Vitrine com pães e folhados"),
  croissants: photo("1623334044303-241021148842", "Croissants dourados sobre papel manteiga"),
  night: photo("1785746725059-0a11fbf94c04", "Padeiros trabalhando na cozinha"),
  kitchen: photo("1773546812142-9d8b42aa207f", "Cozinha de padaria com fornos"),
  kneading: photo("1517686469429-8bdb88b9f907", "Mãos sovando a massa"),
  wood: photo("1777472501588-7ceb23c11c4a", "Balcão de madeira com produtos assados"),
} satisfies Record<string, Photo>;

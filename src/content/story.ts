import { photos } from "./photos";

/* História fictícia, só para compor o layout. Substituir pela história real. */
export const chapters = [
  {
    tag: ["O começo", "Cozinha de casa"],
    title: "Um forno pequeno",
    paragraphs: [
      "Carlos Schroeder aprendeu a fazer pão na cozinha de casa, errando mais do que acertando. O cheiro da fornada de domingo virou motivo para a vizinhança bater na porta.",
      "Durante meses, a mesa da sala foi bancada e o forno doméstico trabalhou uma fornada de cada vez.",
    ],
    photo: photos.kneading,
  },
  {
    tag: ["Aprendizado", "Fermento vivo"],
    title: "O levain ganha nome",
    paragraphs: [
      "O fermento natural passou a ser alimentado todos os dias, no mesmo horário. É ele que dá a acidez, a casca e o miolo de cada pão da casa.",
      "Cuidar dele ensinou a regra que vale até hoje: o pão tem o tempo dele.",
    ],
    photo: photos.kitchen,
  },
  {
    tag: ["A padaria", "Porta aberta"],
    title: "Da janela para o balcão",
    paragraphs: [
      "As encomendas cresceram até não caberem mais em casa. A padaria nasceu pequena, com o forno à vista e a fila na calçada.",
      "O tamanho mudou um pouco. O método, não.",
    ],
    photo: photos.wood,
  },
];

export const nightShift = [
  { time: "02:00", title: "A massa acorda", text: "O levain alimentado na véspera dobrou de volume.", photo: photos.night },
  { time: "03:30", title: "Dobras e modelagem", text: "Cada pão é pesado e moldado à mão.", photo: photos.kneading },
  { time: "05:00", title: "Forno", text: "Lastro quente, vapor e a primeira casca dourada.", photo: photos.kitchen },
  { time: "07:00", title: "Portas abertas", text: "O balcão enche antes de a rua acordar.", photo: photos.counter },
];

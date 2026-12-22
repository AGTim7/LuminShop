export const campaigns = [
  {
    id: "warehouse-4fc9b1627e61e307",
    image: "/assets/campaigns/khamrah.webp",
    description: "Сладкие финики и тубероза на пряной основе из корицы, мирры и бобов тонка.",
  },
  {
    id: "warehouse-224d0e8482085173",
    image: "/assets/campaigns/liquid-brun.webp",
    description: "Корица и кардамон раскрываются на коже теплом бурбонской ванили и пралине.",
  },
  {
    id: "warehouse-46ad20ea4e4b9e63",
    image: "/assets/campaigns/imagination.webp",
    description: "Свежесть калабрийского бергамота, пряный имбирь и дымная глубина чёрного чая.",
  },
];

export type Campaign = (typeof campaigns)[number] & { name: string; brand: string; url: string };

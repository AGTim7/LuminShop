const fragrances = [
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
    description: "Свежесть калабрийского бергамота, пряный имбирь и дымная глубина чёрного чая.",
  },
  {
    id: "catalog-p25530",
    image: "/assets/campaigns/lost-cherry.webp",
    description: "Терпкая вишня и горький миндаль сменяются тёплыми нотами розы и бобов тонка.",
  },
];

export const fragranceDescriptions = new Map(
  fragrances.map(({ id, description }) => [id, description]),
);

export const campaigns = fragrances.flatMap(({ id, image, description }) =>
  image ? [{ id, image, description }] : [],
);

export type Campaign = (typeof campaigns)[number] & { name: string; brand: string; url: string };

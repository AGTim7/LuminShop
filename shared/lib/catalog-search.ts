import { normalize } from "./format";

const aliases = Object.entries({
  шанель: "chanel",
  shanel: "chanel",
  блю: "bleu",
  шанс: "chance",
  аллюр: "allure",
  коко: "coco",
  мадемуазель: "mademoiselle",
  диор: "dior",
  саваж: "sauvage",
  герлен: "guerlain",
  луи: "louis",
  луис: "louis",
  виттон: "vuitton",
  том: "tom",
  форд: "ford",
  ланком: "lancome",
  живанши: "givenchy",
  эрмес: "hermes",
  армани: "armani",
  версаче: "versace",
  байредо: "byredo",
  килиан: "kilian",
  латтафа: "lattafa",
  хамра: "khamrah",
  кхамра: "khamrah",
  ликвид: "liquid",
  брун: "brun",
  имаджинейшн: "imagination",
});

const latinLetters: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

export function catalogSearchTerms(query: string) {
  return normalize(query.slice(0, 120))
    .split(/\s+/)
    .filter(Boolean)
    .map((term) => {
      const latin = Array.from(term, (letter) => latinLetters[letter] ?? letter).join("");
      const alternatives =
        term.length >= 3
          ? aliases.flatMap(([alias, name]) => (alias.startsWith(term) ? [name] : []))
          : [];
      return [...new Set([term, latin, ...alternatives].filter(Boolean))];
    });
}

export function matchesCatalogSearch(searchable: string, terms: string[][]) {
  return terms.every((alternatives) => alternatives.some((term) => searchable.includes(term)));
}

export function filterCatalogEntries<T>(
  entries: T[],
  terms: string[][],
  label: (entry: T) => string,
) {
  return terms.length
    ? entries.filter((entry) => matchesCatalogSearch(normalize(label(entry)), terms))
    : entries;
}

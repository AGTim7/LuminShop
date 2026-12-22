const numberFormatter = new Intl.NumberFormat("ru-RU");
const russianPlurals = new Intl.PluralRules("ru-RU");

export function formatProductCount(count: number) {
  const form = russianPlurals.select(count);
  const noun = form === "one" ? "товар" : form === "few" ? "товара" : "товаров";
  return formatNumber(count) + " " + noun;
}

const russianCollator = new Intl.Collator("ru", { numeric: true, sensitivity: "base" });
const moscowDates = {
  short: new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Europe/Moscow",
  }),
  medium: new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Moscow",
  }),
  long: new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Moscow",
  }),
};

export const formatNumber = numberFormatter.format;
export const compareRussianNames = russianCollator.compare;

export function formatMoscowDate(date: Date, style: keyof typeof moscowDates) {
  return moscowDates[style].format(date);
}

export function money(value: number | null | undefined) {
  return value && Number.isFinite(value) && value > 0 ? formatNumber(value) + " ₽" : "Уточняется";
}

export function normalize(value: string) {
  return value.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
}

export function firstParam(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export const brandPath = (slug: string) => "/" + encodeURIComponent(slug) + "/";
export const notePath = (slug: string) => "/notes/" + encodeURIComponent(slug) + "/";

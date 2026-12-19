const rubles = new Intl.NumberFormat("ru-RU");

export function money(value: number | null | undefined) {
  return value && Number.isFinite(value) && value > 0 ? rubles.format(value) + " ₽" : "Уточняется";
}

export function normalize(value: string) {
  return value.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
}

export function firstParam(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export const brandPath = (slug: string) => "/" + encodeURIComponent(slug) + "/";
export const notePath = (slug: string) => "/notes/" + encodeURIComponent(slug) + "/";

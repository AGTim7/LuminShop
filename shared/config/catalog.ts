export const catalogLookupBatchSize = 100;

export const catalogSearch = {
  minQueryLength: 2,
  maxQueryLength: 120,
  debounceMs: 220,
  visibleSuggestions: 4,
  apiLimit: 5,
} as const;

export const brandCategories = [
  ["", "Все"],
  ["favorite", "Любимые"],
  ["popular", "Популярные"],
  ["elite", "Элитные"],
  ["selective", "Селективные"],
  ["oriental", "Восточные"],
] as const;

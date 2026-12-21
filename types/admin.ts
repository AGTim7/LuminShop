export type CatalogFormState = { error?: string; fields?: Record<string, string> };

export type CatalogFormAction = (
  state: CatalogFormState,
  data: FormData,
) => Promise<CatalogFormState>;

export interface AdminCatalogOption {
  id: string;
  name: string;
}

"use client";

import { Combobox } from "@base-ui/react/combobox";
import { useId, useState } from "react";
import { SearchIcon } from "@/shared/components/ui/storefront-icons";
import { catalogSearchTerms, filterCatalogEntries } from "@/shared/lib";
import styles from "./searchable-filter.module.css";

import type { CatalogFilterOption } from "@/types";

export function SearchableFilter({
  name,
  label,
  placeholder,
  options,
  defaultValue,
}: {
  name: string;
  label: string;
  placeholder: string;
  options: CatalogFilterOption[];
  defaultValue: string;
}) {
  const labelId = useId();
  const valueId = useId();
  const [query, setQuery] = useState("");
  const terms = catalogSearchTerms(query);
  const filtered =
    terms.length === 0
      ? options
      : filterCatalogEntries(
          options.filter((option) => option.value),
          terms,
          (option) => option.label,
        );

  return (
    <div className="filter-field">
      <span id={labelId}>{label}</span>
      <Combobox.Root
        name={name}
        items={options}
        filteredItems={filtered}
        defaultValue={options.find((option) => option.value === defaultValue)}
        itemToStringLabel={(option) => option.label}
        itemToStringValue={(option) => option.value}
        inputValue={query}
        onInputValueChange={(value, details) => {
          if (details.reason === "input-change") setQuery(value);
        }}
        onOpenChange={(open) => {
          if (!open) setQuery("");
        }}
      >
        <Combobox.Trigger className={styles.trigger} aria-labelledby={`${labelId} ${valueId}`}>
          <span className={styles.value} id={valueId}>
            <Combobox.Value />
          </span>
          <span className={styles.chevron} aria-hidden="true" />
        </Combobox.Trigger>
        <Combobox.Portal>
          <Combobox.Positioner className={styles.positioner} align="start" sideOffset={4}>
            <Combobox.Popup className={styles.popup + " tw:bg-shop-surface tw:text-shop-ink"}>
              <div className={styles.search}>
                <SearchIcon />
                <Combobox.Input
                  placeholder={placeholder}
                  aria-label={placeholder}
                  autoComplete="off"
                />
              </div>
              <Combobox.Empty className={styles.empty + " tw:text-shop-muted"}>
                Ничего не найдено
              </Combobox.Empty>
              <Combobox.List className={styles.list}>
                {(option: CatalogFilterOption) => (
                  <Combobox.Item key={option.value} value={option} className={styles.option}>
                    <span>{option.label}</span>
                    <Combobox.ItemIndicator className={styles.check} aria-hidden="true" />
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  );
}

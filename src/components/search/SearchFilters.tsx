"use client";

import { useCallback, useRef, useState } from "react";
import type { FilterOptions, SearchFilters } from "@/types/search";
import { useClickOutside } from "@/lib/hooks/useClickOutside";
import { toFilterDisplayLabel, toFilterTestIdValue } from "@/lib/search/filter-labels";
import styles from "./SearchFilters.module.css";

export interface SearchFiltersPanelProps {
  options: FilterOptions;
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  onReset: () => void;
  resultCount?: string;
}

type FilterKey = keyof SearchFilters;

const FILTER_LABELS: Record<FilterKey, string> = {
  artist: "가수",
  country: "나라",
  date: "날짜",
  venue: "공연장",
};

const FILTER_ORDER: FilterKey[] = ["artist", "country", "date", "venue"];

export function SearchFiltersPanel({
  options,
  filters,
  onChange,
  onReset,
  resultCount,
}: SearchFiltersPanelProps) {
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null);
  const filtersRef = useRef<HTMLDivElement>(null);

  const closeDropdown = useCallback(() => setOpenFilter(null), []);
  useClickOutside(filtersRef, closeDropdown, openFilter !== null);

  const optionMap: Record<FilterKey, FilterOptions[keyof FilterOptions]> = {
    artist: options.artists,
    country: options.countries,
    date: options.dates,
    venue: options.venues,
  };

  const handleSelect = (key: FilterKey, value: string | null) => {
    onChange({ ...filters, [key]: value });
    setOpenFilter(null);
  };

  const handleReset = () => {
    onReset();
    setOpenFilter(null);
  };

  const handleMainMouseDownCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!openFilter) return;
    const target = event.target as Element | null;
    if (!target) return;
    const currentGroup = target.closest(`[data-filter-group="${openFilter}"]`);
    if (!currentGroup) {
      setOpenFilter(null);
    }
  };

  return (
    <div
      ref={filtersRef}
      data-testid="search-filters"
      className={styles.filters}
    >
      <div className={styles.filtersMain} onMouseDownCapture={handleMainMouseDownCapture}>
      {FILTER_ORDER.map((key) => {
        const selectedValue = filters[key];

        return (
          <div
            key={key}
            data-testid={`filter-group-${key}`}
            data-filter-group={key}
            className={styles.filterGroup}
          >
            <button
              type="button"
              data-testid={`filter-button-${key}`}
              className={`${styles.filterButton} ${
                selectedValue !== null ? styles.filterButtonActive : ""
              }`}
              aria-expanded={openFilter === key}
              onClick={() => setOpenFilter(openFilter === key ? null : key)}
            >
              <span>{FILTER_LABELS[key]}</span>
              {selectedValue !== null && (
                <span className={styles.filterValue}>
                  {" · "}
                  {toFilterDisplayLabel(selectedValue)}
                </span>
              )}
            </button>
            {openFilter === key && (
              <ul
                data-testid={`filter-dropdown-${key}`}
                className={styles.dropdown}
                role="listbox"
              >
                {selectedValue !== null && (
                  <li role="option">
                    <button
                      type="button"
                      data-testid={`filter-option-${key}-all`}
                      className={styles.dropdownItem}
                      onClick={() => handleSelect(key, null)}
                    >
                      전체보기
                    </button>
                  </li>
                )}
                {optionMap[key].map((option) => (
                  <li key={option.value} role="option" aria-selected={selectedValue === option.value}>
                    <button
                      type="button"
                      data-testid={`filter-option-${key}-${toFilterTestIdValue(option.value)}`}
                      className={`${styles.dropdownItem} ${
                        selectedValue === option.value ? styles.dropdownItemActive : ""
                      }`}
                      onClick={() => handleSelect(key, option.value)}
                    >
                      {option.label} ({option.count})
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
      <div className={styles.resetArea}>
        <button
          type="button"
          data-testid="filter-reset-button"
          className={styles.resetButton}
          onClick={handleReset}
        >
          필터 초기화
        </button>
      </div>
      </div>
      {resultCount && (
        <p data-testid="search-result-count" className={styles.resultCount} role="status">
          {resultCount}
        </p>
      )}
    </div>
  );
}

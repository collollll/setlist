"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  isValidSearchQuery,
  limitAutocompleteResults,
  normalizeSearchQuery,
  shouldFetchAutocomplete,
} from "@/lib/search";
import { useClickOutside } from "@/lib/hooks/useClickOutside";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { AUTOCOMPLETE_DEBOUNCE_MS, SEARCH_MESSAGES, type Artist } from "@/types/search";
import styles from "./SearchBar.module.css";

export interface SearchBarProps {
  onSearch: (query: string) => void;
  fetchAutocomplete?: (query: string, signal?: AbortSignal) => Promise<Artist[]>;
  placeholder?: string;
  variant?: "default" | "wide" | "compact";
  clearOnSearch?: boolean;
  initialQuery?: string;
}

export function SearchBar({
  onSearch,
  fetchAutocomplete,
  placeholder = "아티스트나 공연장을 검색해 보세요",
  variant = "default",
  clearOnSearch = true,
  initialQuery = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [hint, setHint] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<Artist[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const inputRowRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedQuery = useDebouncedValue(query, AUTOCOMPLETE_DEBOUNCE_MS);

  const closeSuggestions = useCallback(() => {
    setShowSuggestions(false);
    setActiveIndex(-1);
  }, []);

  useClickOutside(inputRowRef, closeSuggestions, showSuggestions);

  useEffect(() => {
    setQuery(initialQuery);
    closeSuggestions();
  }, [initialQuery, closeSuggestions]);

  const executeSearch = useCallback(
    (rawQuery: string) => {
      const normalized = normalizeSearchQuery(rawQuery);

      if (clearOnSearch) {
        setQuery("");
      } else {
        setQuery(normalized);
      }
      setShowSuggestions(false);
      setActiveIndex(-1);
      inputRef.current?.blur();

      if (!isValidSearchQuery(normalized)) {
        setHint(SEARCH_MESSAGES.emptyQuery);
        return;
      }

      setHint(null);
      onSearch(normalized);
    },
    [onSearch, clearOnSearch],
  );

  useEffect(() => {
    const normalized = normalizeSearchQuery(debouncedQuery);
    const canFetch =
      fetchAutocomplete &&
      isInputFocused &&
      shouldFetchAutocomplete(debouncedQuery);

    if (!canFetch) {
      setSuggestions([]);
      setShowSuggestions(false);
      setActiveIndex(-1);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    fetchAutocomplete(normalized, controller.signal)
      .then((artists) => {
        if (controller.signal.aborted) return;
        const limited = limitAutocompleteResults(artists);
        setSuggestions(limited);
        setShowSuggestions(isInputFocused && limited.length > 0);
        setActiveIndex(-1);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setSuggestions([]);
        setShowSuggestions(false);
        setActiveIndex(-1);
      });

    return () => controller.abort();
  }, [debouncedQuery, fetchAutocomplete, isInputFocused]);

  const handleSelectSuggestion = (artist: Artist) => {
    executeSearch(artist.name);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (showSuggestions && suggestions.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((index) =>
          index < suggestions.length - 1 ? index + 1 : index,
        );
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((index) => (index > 0 ? index - 1 : 0));
        return;
      }

      if (e.key === "Escape") {
        e.preventDefault();
        setShowSuggestions(false);
        setActiveIndex(-1);
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (activeIndex >= 0) {
          handleSelectSuggestion(suggestions[activeIndex]);
        } else {
          executeSearch(query);
        }
        return;
      }
    }

    if (e.key === "Enter") {
      executeSearch(query);
    }
  };

  return (
    <div
      className={`${styles.searchBar} ${
        variant === "wide"
          ? styles.searchBarWide
          : variant === "compact"
            ? styles.searchBarCompact
            : ""
      }`}
      data-testid="search-bar"
    >
      <div className={styles.inputRow} ref={inputRowRef}>
        <div className={styles.inputWrap}>
          <input
            ref={inputRef}
            id="search-input"
            data-testid="search-input"
            className={styles.input}
            type="text"
            value={query}
            placeholder={placeholder}
            aria-label={placeholder}
            aria-expanded={showSuggestions}
            aria-controls="autocomplete-listbox"
            aria-activedescendant={
              activeIndex >= 0 ? `autocomplete-option-${activeIndex}` : undefined
            }
            autoComplete="off"
            role="combobox"
            onChange={(e) => {
              setQuery(e.target.value);
              if (hint) setHint(null);
            }}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            onKeyDown={handleKeyDown}
          />

          {showSuggestions && suggestions.length > 0 && (
            <ul
              id="autocomplete-listbox"
              data-testid="autocomplete-list"
              className={styles.dropdown}
              role="listbox"
            >
              {suggestions.map((artist, index) => (
                <li
                  key={artist.mbid}
                  id={`autocomplete-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                >
                  <button
                    type="button"
                    data-testid={`autocomplete-item-${artist.mbid}`}
                    className={`${styles.dropdownItem} ${
                      index === activeIndex ? styles.dropdownItemActive : ""
                    }`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelectSuggestion(artist)}
                  >
                    {artist.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          type="button"
          data-testid="search-button"
          className={styles.searchButton}
          onClick={() => executeSearch(query)}
        >
          검색
        </button>
      </div>

      {hint && (
        <p data-testid="search-hint" className={styles.hint} role="alert">
          {hint}
        </p>
      )}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAppRouter } from "@/lib/navigation/useAppRouter";
import { parsePositiveInt, useUrlSearchState } from "@/lib/navigation/useUrlSearchState";
import { SearchBar } from "@/components/search/SearchBar";
import { SearchResults } from "@/components/search/SearchResults";
import {
  fetchAutocomplete as defaultFetchAutocomplete,
  fetchSearchResults as defaultFetchSearchResults,
} from "@/lib/search/client";
import { createEmptyFilters, isValidSearchQuery } from "@/lib/search";
import {
  SEARCH_MESSAGES,
  type Artist,
  type SearchFilters,
  type SearchSetlistsPage,
  type Setlist,
} from "@/types/search";

function scrollToTop() {
  if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export interface SearchSectionProps {
  fetchAutocomplete?: (query: string, signal?: AbortSignal) => Promise<Artist[]>;
  fetchSearchResults?: (
    query: string,
    page?: number,
    signal?: AbortSignal,
  ) => Promise<SearchSetlistsPage>;
  onArtistSelect?: (artist: Artist) => void;
  onSetlistSelect?: (setlist: Setlist) => void;
  syncedQuery?: string;
  onSearchNavigate?: (query: string) => void;
  onLoadingChange?: (isLoading: boolean) => void;
  searchBarVariant?: "default" | "wide";
  clearOnSearch?: boolean;
  centeredResults?: boolean;
  sectionClassName?: string;
  resultsClassName?: string;
}

function filtersFromParams(getParam: (key: string) => string | null): SearchFilters {
  return {
    country: getParam("f_country"),
    date: getParam("f_date"),
    venue: getParam("f_venue"),
    artist: getParam("f_artist"),
  };
}

export function SearchSection({
  fetchAutocomplete = defaultFetchAutocomplete,
  fetchSearchResults = defaultFetchSearchResults,
  onArtistSelect,
  onSetlistSelect,
  syncedQuery,
  onSearchNavigate,
  onLoadingChange,
  searchBarVariant = "default",
  clearOnSearch = true,
  centeredResults = false,
  sectionClassName,
  resultsClassName,
}: SearchSectionProps = {}) {
  const router = useAppRouter();
  const { getParam, replaceParams, searchParams } = useUrlSearchState();
  const abortRef = useRef<AbortController | null>(null);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [pinnedArtists, setPinnedArtists] = useState<Artist[]>([]);
  const [setlists, setSetlists] = useState<Setlist[]>([]);
  const [filterBaseSetlists, setFilterBaseSetlists] = useState<Setlist[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const page = parsePositiveInt(getParam("page"), 1);
  const filters = filtersFromParams(getParam);

  const handleArtistSelect =
    onArtistSelect ??
    ((artist) =>
      router.push(
        `/artist/${encodeURIComponent(artist.mbid)}?name=${encodeURIComponent(artist.name)}`,
      ));
  const handleSetlistSelect =
    onSetlistSelect ?? ((setlist) => router.push(`/setlist/${encodeURIComponent(setlist.id)}`));

  const runSearch = useCallback(
    async (searchQuery: string, targetPage: number) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setError(null);
      setHasSearched(true);

      try {
        const result = await fetchSearchResults(searchQuery, targetPage, controller.signal);
        if (controller.signal.aborted) return;

        setArtists(result.artists);
        if (targetPage === 1) {
          setPinnedArtists(result.artists);
        }
        setSetlists(result.setlists);
        setFilterBaseSetlists(result.filterBaseSetlists ?? result.setlists);
        setTotalPages(result.totalPages);
        setTotal(result.total);
        setIsLoading(false);
      } catch (fetchError) {
        if (controller.signal.aborted) return;
        if (fetchError instanceof DOMException && fetchError.name === "AbortError") return;

        setArtists([]);
        setPinnedArtists([]);
        setSetlists([]);
        setFilterBaseSetlists([]);
        setTotalPages(1);
        setTotal(0);
        setError(SEARCH_MESSAGES.apiError);
        setIsLoading(false);
      }
    },
    [fetchSearchResults],
  );

  useEffect(() => {
    onLoadingChange?.(isLoading);
  }, [isLoading, onLoadingChange]);

  useEffect(() => {
    if (syncedQuery === undefined) return;

    if (!isValidSearchQuery(syncedQuery)) {
      setHasSearched(false);
      setArtists([]);
      setPinnedArtists([]);
      setSetlists([]);
      setFilterBaseSetlists([]);
      setTotalPages(1);
      setTotal(0);
      setError(null);
      setIsLoading(false);
      return;
    }

    runSearch(syncedQuery, page);
  }, [syncedQuery, page, searchParams, runSearch]);

  const handleSearch = useCallback(
    (query: string) => {
      if (onSearchNavigate) {
        onSearchNavigate(query);
        return;
      }
      runSearch(query, 1);
    },
    [onSearchNavigate, runSearch],
  );

  const handlePageChange = useCallback(
    (nextPage: number) => {
      replaceParams((params) => {
        if (nextPage <= 1) {
          params.delete("page");
        } else {
          params.set("page", String(nextPage));
        }
      });
      scrollToTop();
    },
    [replaceParams],
  );

  useEffect(() => {
    if (!hasSearched || isLoading) return;
    scrollToTop();
  }, [page, hasSearched, isLoading]);

  const handleFiltersChange = useCallback(
    (nextFilters: SearchFilters) => {
      replaceParams((params) => {
        const entries: Array<[string, string | null]> = [
          ["f_country", nextFilters.country],
          ["f_date", nextFilters.date],
          ["f_venue", nextFilters.venue],
          ["f_artist", nextFilters.artist],
        ];
        for (const [key, value] of entries) {
          if (value) {
            params.set(key, value);
          } else {
            params.delete(key);
          }
        }
      });
    },
    [replaceParams],
  );

  const handleResetFilters = useCallback(() => {
    handleFiltersChange(createEmptyFilters());
  }, [handleFiltersChange]);

  const results = hasSearched && (
    <SearchResults
      centered={centeredResults}
      artists={pinnedArtists.length > 0 ? pinnedArtists : artists}
      setlists={setlists}
      filterBaseSetlists={filterBaseSetlists}
      isLoading={isLoading}
      error={error}
      onArtistSelect={handleArtistSelect}
      onSetlistSelect={handleSetlistSelect}
      page={page}
      totalPages={totalPages}
      total={total}
      onPageChange={handlePageChange}
      filters={filters}
      onFiltersChange={handleFiltersChange}
      onResetFilters={handleResetFilters}
    />
  );

  return (
    <>
      <section data-testid="search-section" data-header-search-anchor className={sectionClassName}>
        <SearchBar
          variant={searchBarVariant}
          clearOnSearch={clearOnSearch}
          initialQuery={syncedQuery ?? ""}
          onSearch={handleSearch}
          fetchAutocomplete={fetchAutocomplete}
        />
        {!resultsClassName && results}
      </section>
      {resultsClassName && hasSearched && <div className={resultsClassName}>{results}</div>}
    </>
  );
}

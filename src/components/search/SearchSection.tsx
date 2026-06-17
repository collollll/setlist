"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useCompleteNavigationWhenReady } from "@/lib/navigation/useCompleteNavigationWhenReady";
import { useAppRouter } from "@/lib/navigation/useAppRouter";
import { SearchBar } from "@/components/search/SearchBar";
import { SearchResults } from "@/components/search/SearchResults";
import {
  fetchAutocomplete as defaultFetchAutocomplete,
  fetchSearchResults as defaultFetchSearchResults,
} from "@/lib/search/client";
import { isValidSearchQuery } from "@/lib/search";
import { SEARCH_MESSAGES, type Artist, type SearchSetlistsPage, type Setlist } from "@/types/search";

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
  const abortRef = useRef<AbortController | null>(null);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [pinnedArtists, setPinnedArtists] = useState<Artist[]>([]);
  const [setlists, setSetlists] = useState<Setlist[]>([]);
  const [filterBaseSetlists, setFilterBaseSetlists] = useState<Setlist[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchKey, setSearchKey] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const handleArtistSelect =
    onArtistSelect ??
    ((artist) =>
      router.push(
        `/artist/${encodeURIComponent(artist.mbid)}?name=${encodeURIComponent(artist.name)}`,
      ));
  const handleSetlistSelect =
    onSetlistSelect ?? ((setlist) => router.push(`/setlist/${encodeURIComponent(setlist.id)}`));

  const runSearch = useCallback(
    async (searchQuery: string) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setError(null);
      setHasSearched(true);
      setSearchKey((key) => key + 1);

      try {
        const result = await fetchSearchResults(searchQuery, 1, controller.signal);
        if (controller.signal.aborted) return;

        setArtists(result.artists);
        setPinnedArtists(result.artists);
        setSetlists(result.setlists);
        setFilterBaseSetlists(result.filterBaseSetlists ?? result.setlists);
        setPage(result.page);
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
        setPage(1);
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
      setPage(1);
      setTotalPages(1);
      setTotal(0);
      setError(null);
      setIsLoading(false);
      return;
    }

    runSearch(syncedQuery);
  }, [syncedQuery, runSearch]);

  const handleSearch = useCallback(
    (query: string) => {
      if (onSearchNavigate) {
        onSearchNavigate(query);
        return;
      }
      runSearch(query);
    },
    [onSearchNavigate, runSearch],
  );

  const handlePageChange = useCallback(
    async (nextPage: number) => {
      if (!syncedQuery || !isValidSearchQuery(syncedQuery)) return;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      setIsLoading(true);
      setError(null);
      try {
        const result = await fetchSearchResults(syncedQuery, nextPage, controller.signal);
        if (controller.signal.aborted) return;
        // 페이지 변경 시 아티스트 이미지 순서는 최초 검색 결과를 유지
        setSetlists(result.setlists);
        setFilterBaseSetlists(result.filterBaseSetlists ?? result.setlists);
        setPage(result.page);
        setTotalPages(result.totalPages);
        setTotal(result.total);
      } catch (fetchError) {
        if (controller.signal.aborted) return;
        if (fetchError instanceof DOMException && fetchError.name === "AbortError") return;
        setError(SEARCH_MESSAGES.apiError);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    },
    [fetchSearchResults, syncedQuery],
  );

  const results = hasSearched && (
    <SearchResults
      key={searchKey}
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

"use client";

import { useMemo, useState } from "react";
import { ArtistImageButton } from "@/components/search/ArtistImageButton";
import { SearchFiltersPanel } from "@/components/search/SearchFilters";
import { SetlistConcertCard } from "@/components/setlist/SetlistConcertCard";
import {
  buildFilterOptions,
  createEmptyFilters,
  getFilteredSetlists,
  hasActiveFilters,
} from "@/lib/search";
import { sortSetlistsByDateDesc } from "@/lib/search";
import { LoadingSpinner } from "@/components/search/LoadingSpinner";
import { SEARCH_MESSAGES, type Artist, type SearchFilters, type Setlist } from "@/types/search";
import styles from "./SearchResults.module.css";

function scrollToTop() {
  if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export interface SearchResultsProps {
  artists: Artist[];
  setlists: Setlist[];
  filterBaseSetlists?: Setlist[];
  page?: number;
  totalPages?: number;
  total?: number;
  isLoading?: boolean;
  error?: string | null;
  centered?: boolean;
  onArtistSelect?: (artist: Artist) => void;
  onSetlistSelect?: (setlist: Setlist) => void;
  onPageChange?: (page: number) => void;
  filters?: SearchFilters;
  onFiltersChange?: (filters: SearchFilters) => void;
  onResetFilters?: () => void;
}

export function SearchResults({
  artists,
  setlists,
  filterBaseSetlists,
  page = 1,
  totalPages = 1,
  total = setlists.length,
  isLoading = false,
  error = null,
  centered = false,
  onArtistSelect,
  onSetlistSelect,
  onPageChange,
  filters: controlledFilters,
  onFiltersChange,
  onResetFilters,
}: SearchResultsProps) {
  const [localFilters, setLocalFilters] = useState<SearchFilters>(createEmptyFilters());
  const filters = controlledFilters ?? localFilters;
  const [isPageEditOpen, setIsPageEditOpen] = useState(false);
  const [pageInput, setPageInput] = useState(String(page));

  const sortedSetlists = useMemo(() => sortSetlistsByDateDesc(setlists), [setlists]);
  const sortedFilterBaseSetlists = useMemo(
    () => sortSetlistsByDateDesc(filterBaseSetlists ?? setlists),
    [filterBaseSetlists, setlists],
  );
  const filterOptions = useMemo(
    () => buildFilterOptions(sortedFilterBaseSetlists),
    [sortedFilterBaseSetlists],
  );
  const displayedSetlists = useMemo(
    () => getFilteredSetlists(sortedFilterBaseSetlists, filters),
    [sortedFilterBaseSetlists, filters],
  );
  const safeLastPage = Math.max(1, totalPages);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <p data-testid="search-error" role="alert">
        {error}
      </p>
    );
  }

  if (artists.length === 0 && setlists.length === 0) {
    return (
      <p data-testid="search-no-results" role="status">
        {SEARCH_MESSAGES.noResults}
      </p>
    );
  }

  const showNoFilteredResults =
    sortedFilterBaseSetlists.length > 0 &&
    displayedSetlists.length === 0 &&
    hasActiveFilters(filters);
  const filtersActive = hasActiveFilters(filters);
  const renderedSetlists = filtersActive ? displayedSetlists : sortedSetlists;
  const resultCountText = `총 ${filtersActive ? displayedSetlists.length : total}건${
    artists.length > 0 ? ` · 아티스트 ${artists.length}명` : ""
  }`;

  const handleResetFilters = () => {
    if (onResetFilters) {
      onResetFilters();
      return;
    }
    setLocalFilters(createEmptyFilters());
  };

  const handleFiltersChange = (nextFilters: SearchFilters) => {
    if (onFiltersChange) {
      onFiltersChange(nextFilters);
      return;
    }
    setLocalFilters(nextFilters);
  };

  const openPageEdit = () => {
    setIsPageEditOpen(true);
    setPageInput(String(page));
  };

  const submitPageEdit = () => {
    const parsed = Number.parseInt(pageInput, 10);
    if (!Number.isFinite(parsed)) {
      setIsPageEditOpen(false);
      setPageInput(String(page));
      return;
    }
    const next = Math.min(safeLastPage, Math.max(1, parsed));
    setIsPageEditOpen(false);
    setPageInput(String(next));
    if (next !== page) {
      onPageChange?.(next);
      scrollToTop();
    }
  };

  return (
    <div
      className={`${styles.results} ${centered ? styles.resultsCentered : ""}`}
      data-testid="search-results"
    >
      <section
        data-testid="artist-buttons"
        className={styles.artistButtons}
        aria-label="검색된 아티스트"
      >
        {artists.map((artist) => (
          <ArtistImageButton
            key={artist.mbid}
            artist={artist}
            onSelect={onArtistSelect}
          />
        ))}
      </section>

      <SearchFiltersPanel
        options={filterOptions}
        filters={filters}
        onChange={handleFiltersChange}
        onReset={handleResetFilters}
        resultCount={resultCountText}
      />

      <section data-testid="setlist-list" className={styles.setlistList} aria-label="공연 목록">
        {showNoFilteredResults && (
          <p data-testid="filter-no-results" role="status">
            {SEARCH_MESSAGES.noResults}
          </p>
        )}
        <ul className={styles.setlistItems}>
          {renderedSetlists.map((setlist) => (
            <li key={setlist.id} data-testid={`setlist-item-${setlist.id}`}>
              <SetlistConcertCard
                setlist={setlist}
                variant="search"
                onClick={() => onSetlistSelect?.(setlist)}
              />
            </li>
          ))}
        </ul>
        {totalPages > 1 && !filtersActive && (
          <nav className={styles.pagination} aria-label="셋리스트 페이지네이션">
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => {
                onPageChange?.(Math.max(1, page - 1));
                scrollToTop();
              }}
              disabled={page <= 1}
            >
              이전
            </button>
            <div className={styles.pageInputWrap}>
              {isPageEditOpen ? (
                <input
                  autoFocus
                  type="text"
                  inputMode="numeric"
                  value={pageInput}
                  className={styles.pageInput}
                  onChange={(event) => setPageInput(event.target.value.replace(/\D/g, ""))}
                  onBlur={submitPageEdit}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") submitPageEdit();
                    if (event.key === "Escape") {
                      setIsPageEditOpen(false);
                      setPageInput(String(page));
                    }
                  }}
                  aria-label="페이지 번호 입력"
                />
              ) : (
                <button type="button" className={styles.pageInputButton} onClick={openPageEdit}>
                  {page}
                </button>
              )}
              <span className={styles.pageInfo}>of</span>
              <button
                type="button"
                className={styles.lastPageButton}
                onClick={() => {
                  onPageChange?.(safeLastPage);
                  scrollToTop();
                }}
                disabled={page >= safeLastPage}
              >
                {safeLastPage}
              </button>
            </div>
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => {
                onPageChange?.(Math.min(totalPages, page + 1));
                scrollToTop();
              }}
              disabled={page >= totalPages}
            >
              다음
            </button>
          </nav>
        )}
      </section>
    </div>
  );
}

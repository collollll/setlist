"use client";

import { useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCompleteNavigationWhenReady } from "@/lib/navigation/useCompleteNavigationWhenReady";
import { SearchSection } from "@/components/search/SearchSection";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { isValidSearchQuery } from "@/lib/search";
import styles from "./SearchPageContent.module.css";

export function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const [showEntryOverlay, setShowEntryOverlay] = useState(
    () => isValidSearchQuery(query),
  );

  const handleSearchNavigate = useCallback(
    (nextQuery: string) => {
      router.push(`/search?q=${encodeURIComponent(nextQuery)}`);
    },
    [router],
  );

  const handleLoadingChange = useCallback((isLoading: boolean) => {
    if (!isLoading) {
      setShowEntryOverlay(false);
    }
  }, []);

  useCompleteNavigationWhenReady(!showEntryOverlay);

  return (
    <main data-testid="search-page" className={styles.page}>
      {showEntryOverlay && (
        <LoadingOverlay label="검색 중..." testId="search-page-loading-overlay" />
      )}
      <SearchSection
        syncedQuery={query}
        onSearchNavigate={handleSearchNavigate}
        onLoadingChange={handleLoadingChange}
        searchBarVariant="wide"
        clearOnSearch={false}
        centeredResults
        sectionClassName={styles.searchSection}
        resultsClassName={styles.resultsWrap}
      />
    </main>
  );
}

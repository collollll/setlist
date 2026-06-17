import { Suspense } from "react";
import { SearchPageContent } from "@/components/search/SearchPageContent";

export default function SearchPage() {
  return (
    <Suspense fallback={<main data-testid="search-page-loading">검색 페이지 로딩 중...</main>}>
      <SearchPageContent />
    </Suspense>
  );
}

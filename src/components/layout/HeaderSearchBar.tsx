"use client";

import { useRouter } from "next/navigation";
import { SearchBar } from "@/components/search/SearchBar";
import { fetchAutocomplete } from "@/lib/search/client";
import styles from "./HeaderSearchBar.module.css";

export function HeaderSearchBar() {
  const router = useRouter();

  return (
    <div data-testid="header-search" className={styles.wrap}>
      <SearchBar
        variant="compact"
        placeholder="아티스트 검색"
        clearOnSearch
        onSearch={(query) => router.push(`/search?q=${encodeURIComponent(query)}`)}
        fetchAutocomplete={fetchAutocomplete}
      />
    </div>
  );
}

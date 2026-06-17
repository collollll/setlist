"use client";

import { useRouter } from "next/navigation";
import { SearchBar } from "@/components/search/SearchBar";
import { fetchAutocomplete } from "@/lib/search/client";
import { HOME_MESSAGES } from "@/types/home";
import styles from "./HeroSearch.module.css";

export interface HeroSearchProps {
  onSearchStart?: () => void;
}

export function HeroSearch({ onSearchStart }: HeroSearchProps = {}) {
  const router = useRouter();

  const handleSearch = (query: string) => {
    onSearchStart?.();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <section data-testid="hero-search" data-header-search-anchor className={styles.heroBand}>
      <div className={styles.hero}>
        <h1 data-testid="hero-title" className={styles.title}>
          <span className={styles.titleLead}>{HOME_MESSAGES.heroTitleLead}</span>{" "}
          <span className={styles.titleAccent}>{HOME_MESSAGES.heroTitleAccent}</span>
        </h1>
        <div className={styles.searchWrap}>
        <SearchBar
          variant="wide"
          placeholder="아티스트나 공연장을 검색해 보세요"
          onSearch={handleSearch}
          fetchAutocomplete={fetchAutocomplete}
        />
        </div>
      </div>
    </section>
  );
}

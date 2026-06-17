"use client";

import { useState } from "react";
import { useCompleteNavigationWhenReady } from "@/lib/navigation/useCompleteNavigationWhenReady";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { HeroSearch } from "./HeroSearch";
import { PopularArtists } from "./PopularArtists";
import { PopularSetlists } from "./PopularSetlists";

export function HomePageContent() {
  const [setlistsLoading, setSetlistsLoading] = useState(true);
  const [artistsLoading, setArtistsLoading] = useState(true);
  const isHomeLoading = setlistsLoading;
  useCompleteNavigationWhenReady(!isHomeLoading);

  return (
    <main data-testid="home-page">
      {isHomeLoading && (
        <LoadingOverlay label="페이지를 불러오는 중..." testId="home-loading-overlay" />
      )}
      <HeroSearch />
      <PopularSetlists onLoadingChange={setSetlistsLoading} />
      <PopularArtists onLoadingChange={setArtistsLoading} />
    </main>
  );
}

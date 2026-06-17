import type { Artist, SearchSetlistsPage } from "@/types/search";

export async function fetchAutocomplete(query: string, signal?: AbortSignal): Promise<Artist[]> {
  const res = await fetch(`/api/search/autocomplete?q=${encodeURIComponent(query)}`, {
    signal,
  });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchSearchResults(
  query: string,
  page = 1,
  signal?: AbortSignal,
): Promise<SearchSetlistsPage> {
  const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&page=${page}`, { signal });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "search failed");
  }
  return res.json();
}

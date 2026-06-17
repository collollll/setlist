import type {
  ArtistDetail,
  ArtistSetlistsResponse,
  ArtistStatsResponse,
  KopisConcert,
  PeriodFilterId,
} from "@/types/artist";

export async function fetchArtistDetail(
  mbid: string,
  nameHint?: string,
): Promise<ArtistDetail> {
  const params = new URLSearchParams();
  if (nameHint) params.set("name", nameHint);
  const query = params.toString();
  const res = await fetch(
    `/api/artist/${encodeURIComponent(mbid)}${query ? `?${query}` : ""}`,
  );
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "load failed");
  }
  return res.json();
}

export async function fetchArtistStats(
  mbid: string,
  period: PeriodFilterId,
  tour: string | null,
): Promise<ArtistStatsResponse> {
  const params = new URLSearchParams({ period });
  if (tour) params.set("tour", tour);

  const res = await fetch(`/api/artist/${encodeURIComponent(mbid)}/stats?${params}`);
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "load failed");
  }
  return res.json();
}

export async function fetchArtistSetlists(
  mbid: string,
  page: number,
): Promise<ArtistSetlistsResponse> {
  const res = await fetch(
    `/api/artist/${encodeURIComponent(mbid)}/setlists?page=${page}`,
  );
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "load failed");
  }
  return res.json();
}

export async function fetchKopisConcerts(
  mbid: string,
  nameHint?: string,
): Promise<KopisConcert[]> {
  const params = new URLSearchParams();
  if (nameHint) params.set("name", nameHint);
  const query = params.toString();
  const res = await fetch(
    `/api/artist/${encodeURIComponent(mbid)}/kopis${query ? `?${query}` : ""}`,
  );
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "load failed");
  }
  const data = (await res.json()) as { concerts: KopisConcert[] };
  return data.concerts;
}

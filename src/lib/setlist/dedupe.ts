import type { Setlist } from "@/types/search";

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function buildSetlistSemanticKey(setlist: Setlist): string {
  return [
    normalizeText(setlist.artist.mbid),
    setlist.eventDate,
    normalizeText(setlist.venue.name),
    normalizeText(setlist.venue.city.name),
    normalizeText(setlist.venue.city.country.code),
    normalizeText(setlist.tour?.name ?? ""),
  ].join("|");
}

export function haveIdenticalSetlistMetadata(a: Setlist, b: Setlist): boolean {
  return (
    a.eventDate === b.eventDate
    && normalizeText(a.venue.name) === normalizeText(b.venue.name)
    && normalizeText(a.venue.city.name) === normalizeText(b.venue.city.name)
    && normalizeText(a.venue.city.country.code) === normalizeText(b.venue.city.country.code)
    && normalizeText(a.tour?.name ?? "") === normalizeText(b.tour?.name ?? "")
    && normalizeText(a.artist.mbid) === normalizeText(b.artist.mbid)
  );
}

export function haveIdenticalSongSignatures(
  a: { count: number; names: string[] },
  b: { count: number; names: string[] },
): boolean {
  if (a.count !== b.count) return false;
  if (a.names.length !== b.names.length) return false;
  for (let i = 0; i < a.names.length; i += 1) {
    if (normalizeText(a.names[i] ?? "") !== normalizeText(b.names[i] ?? "")) {
      return false;
    }
  }
  return true;
}

function pickPreferredSetlist(
  current: Setlist,
  candidate: Setlist,
  currentSongs?: { count: number; names: string[] },
  candidateSongs?: { count: number; names: string[] },
): Setlist {
  const currentSongCount = currentSongs?.count ?? 0;
  const candidateSongCount = candidateSongs?.count ?? 0;
  if (candidateSongCount !== currentSongCount) {
    return candidateSongCount > currentSongCount ? candidate : current;
  }
  return candidate.id.localeCompare(current.id) > 0 ? candidate : current;
}

/**
 * 시맨틱 키가 같고 메타데이터·곡 목록이 동일한 항목만 제거한다.
 * 곡 정보가 없으면 메타데이터가 완전히 같을 때만 중복으로 본다.
 */
export function dedupeSetlistsSemantically(
  setlists: Setlist[],
  songSignatures?: Map<string, { count: number; names: string[] }>,
): Setlist[] {
  const byKey = new Map<string, Setlist[]>();

  for (const setlist of setlists) {
    const key = buildSetlistSemanticKey(setlist);
    const group = byKey.get(key) ?? [];
    group.push(setlist);
    byKey.set(key, group);
  }

  const result: Setlist[] = [];

  for (const group of byKey.values()) {
    if (group.length === 1) {
      result.push(group[0]);
      continue;
    }

    const kept: Setlist[] = [];
    for (const candidate of group) {
      const candidateSongs = songSignatures?.get(candidate.id);
      let merged = false;

      for (let i = 0; i < kept.length; i += 1) {
        const existing = kept[i];
        if (!haveIdenticalSetlistMetadata(existing, candidate)) continue;

        const existingSongs = songSignatures?.get(existing.id);
        const bothHaveSongs = Boolean(existingSongs && candidateSongs);
        if (bothHaveSongs) {
          if (!haveIdenticalSongSignatures(existingSongs!, candidateSongs!)) continue;
        } else if (!bothHaveSongs && songSignatures) {
          // 곡 정보가 한쪽만 있으면 보수적으로 둘 다 유지
          continue;
        }

        kept[i] = pickPreferredSetlist(existing, candidate, existingSongs, candidateSongs);
        merged = true;
        break;
      }

      if (!merged) {
        kept.push(candidate);
      }
    }

    result.push(...kept);
  }

  return result;
}

export async function dedupeSetlistsWithDbSongs(
  setlists: Setlist[],
  fetchSignatures: (ids: string[]) => Promise<Map<string, { count: number; names: string[] }>>,
): Promise<Setlist[]> {
  const candidateIds = [...new Set(setlists.map((item) => item.id))];
  let signatures: Map<string, { count: number; names: string[] }> | undefined;
  try {
    signatures = await fetchSignatures(candidateIds);
  } catch {
    signatures = undefined;
  }
  return dedupeSetlistsSemantically(setlists, signatures);
}

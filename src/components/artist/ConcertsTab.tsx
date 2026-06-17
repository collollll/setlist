"use client";

import { useCallback, useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/search/LoadingSpinner";
import { fetchArtistSetlists, fetchKopisConcerts } from "@/lib/artist/client";
import {
  ARTIST_MESSAGES,
  type ConcertSubTabId,
  type KopisConcert,
} from "@/types/artist";
import type { Setlist } from "@/types/search";
import { ConcertHistoryList } from "./ConcertHistoryList";
import { DomesticConcerts } from "./DomesticConcerts";
import styles from "./ConcertsTab.module.css";

export interface ConcertsTabProps {
  mbid: string;
  artistName?: string;
  nameHint?: string;
}

export function ConcertsTab({ mbid, artistName, nameHint }: ConcertsTabProps) {
  const [subTab, setSubTab] = useState<ConcertSubTabId>("domestic");
  const [domestic, setDomestic] = useState<KopisConcert[]>([]);
  const [domesticLoading, setDomesticLoading] = useState(true);
  const [domesticError, setDomesticError] = useState<string | null>(null);
  const [history, setHistory] = useState<Setlist[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isPageEditOpen, setIsPageEditOpen] = useState(false);
  const [pageInput, setPageInput] = useState(String(page));
  const safeLastPage = Math.max(1, totalPages);

  const loadDomestic = useCallback(async () => {
    setDomesticLoading(true);
    setDomesticError(null);
    try {
      const concerts = await fetchKopisConcerts(mbid, nameHint ?? artistName);
      setDomestic(concerts);
    } catch {
      setDomestic([]);
      setDomesticError(ARTIST_MESSAGES.kopisError);
    } finally {
      setDomesticLoading(false);
    }
  }, [mbid, nameHint, artistName]);

  const loadHistory = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError(null);
    try {
      const data = await fetchArtistSetlists(mbid, page);
      setHistory(data.setlists);
      setTotalPages(data.totalPages);
    } catch {
      setHistory([]);
      setHistoryError(ARTIST_MESSAGES.loadError);
    } finally {
      setHistoryLoading(false);
    }
  }, [mbid, page]);

  useEffect(() => {
    loadDomestic();
  }, [loadDomestic]);

  useEffect(() => {
    if (subTab === "history") {
      loadHistory();
    }
  }, [subTab, loadHistory]);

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
      setPage(next);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div data-testid="concerts-tab" className={styles.wrap}>
      <div data-testid="concert-subtabs" className={styles.subTabs}>
        <button
          type="button"
          data-testid="concert-subtab-domestic"
          className={`${styles.subTab} ${subTab === "domestic" ? styles.subTabActive : ""}`}
          onClick={() => setSubTab("domestic")}
        >
          내한 공연
        </button>
        <button
          type="button"
          data-testid="concert-subtab-history"
          className={`${styles.subTab} ${subTab === "history" ? styles.subTabActive : ""}`}
          onClick={() => setSubTab("history")}
        >
          전체 공연 이력
        </button>
      </div>

      {subTab === "domestic" && (
        <section data-testid="domestic-concerts-section" className={styles.section}>
          {domesticLoading && (
            <LoadingSpinner label="내한 공연을 불러오는 중..." testId="domestic-loading" />
          )}
          {!domesticLoading && domesticError && (
            <p data-testid="domestic-error" className={styles.message} role="alert">
              {domesticError}
            </p>
          )}
          {!domesticLoading && !domesticError && domestic.length === 0 && (
            <p data-testid="domestic-empty" className={styles.message} role="status">
              {ARTIST_MESSAGES.noDomestic}
            </p>
          )}
          {!domesticLoading && !domesticError && domestic.length > 0 && (
            <DomesticConcerts concerts={domestic} />
          )}
        </section>
      )}

      {subTab === "history" && (
        <section data-testid="concert-history-section" className={styles.section}>
          {historyLoading && (
            <div data-testid="history-skeleton">
              <LoadingSpinner label="공연 이력을 불러오는 중..." testId="history-loading" />
            </div>
          )}
          {!historyLoading && historyError && (
            <p data-testid="history-error" className={styles.message} role="alert">
              {historyError}
            </p>
          )}
          {!historyLoading && !historyError && history.length === 0 && (
            <p data-testid="history-empty" className={styles.message} role="status">
              {ARTIST_MESSAGES.noConcerts}
            </p>
          )}
          {!historyLoading && !historyError && history.length > 0 && (
            <>
              <ConcertHistoryList setlists={history} />
              {totalPages > 1 && (
                <nav data-testid="concert-pagination" className={styles.pagination} aria-label="공연 페이지네이션">
                  <button
                    type="button"
                    className={styles.pageButton}
                    disabled={page <= 1}
                    onClick={() => setPage((value) => value - 1)}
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
                      onClick={() => setPage(safeLastPage)}
                      disabled={page >= safeLastPage}
                    >
                      {safeLastPage}
                    </button>
                  </div>
                  <button
                    type="button"
                    className={styles.pageButton}
                    disabled={page >= totalPages}
                    onClick={() => setPage((value) => value + 1)}
                  >
                    다음
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/search/LoadingSpinner";
import { fetchArtistSetlists, fetchKopisConcerts } from "@/lib/artist/client";
import { parsePositiveInt, useUrlSearchState } from "@/lib/navigation/useUrlSearchState";
import {
  ARTIST_MESSAGES,
  CONCERTS_PAGE_SIZE,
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

function parseSubTab(value: string | null): ConcertSubTabId {
  return value === "history" ? "history" : "domestic";
}

export function ConcertsTab({ mbid, artistName, nameHint }: ConcertsTabProps) {
  const { getParam, setParam, replaceParams } = useUrlSearchState();
  const subTab = parseSubTab(getParam("concertsTab"));
  const page = parsePositiveInt(getParam("page"), 1);
  const kopisPage = parsePositiveInt(getParam("kopisPage"), 1);
  const [domestic, setDomestic] = useState<KopisConcert[]>([]);
  const [domesticLoading, setDomesticLoading] = useState(true);
  const [domesticError, setDomesticError] = useState<string | null>(null);
  const [history, setHistory] = useState<Setlist[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [isPageEditOpen, setIsPageEditOpen] = useState(false);
  const [pageInput, setPageInput] = useState(String(page));
  const [isKopisPageEditOpen, setIsKopisPageEditOpen] = useState(false);
  const [kopisPageInput, setKopisPageInput] = useState(String(kopisPage));
  const safeLastPage = Math.max(1, totalPages);
  const domesticTotalPages = Math.max(1, Math.ceil(domestic.length / CONCERTS_PAGE_SIZE));
  const safeKopisLastPage = Math.max(1, domesticTotalPages);
  const domesticOffset = (kopisPage - 1) * CONCERTS_PAGE_SIZE;
  const pagedDomestic = domestic.slice(domesticOffset, domesticOffset + CONCERTS_PAGE_SIZE);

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
      setParam("page", next === 1 ? null : String(next));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubTabChange = (next: ConcertSubTabId) => {
    replaceParams((params) => {
      if (next === "domestic") {
        params.delete("concertsTab");
      } else {
        params.set("concertsTab", next);
      }
      params.delete("page");
      params.delete("kopisPage");
    });
  };

  const changeKopisPage = (next: number) => {
    const safe = Math.min(safeKopisLastPage, Math.max(1, next));
    setParam("kopisPage", safe === 1 ? null : String(safe));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openKopisPageEdit = () => {
    setIsKopisPageEditOpen(true);
    setKopisPageInput(String(kopisPage));
  };

  const submitKopisPageEdit = () => {
    const parsed = Number.parseInt(kopisPageInput, 10);
    if (!Number.isFinite(parsed)) {
      setIsKopisPageEditOpen(false);
      setKopisPageInput(String(kopisPage));
      return;
    }
    const next = Math.min(safeKopisLastPage, Math.max(1, parsed));
    setIsKopisPageEditOpen(false);
    setKopisPageInput(String(next));
    if (next !== kopisPage) {
      changeKopisPage(next);
    }
  };

  const changePage = (next: number) => {
    const safe = Math.min(safeLastPage, Math.max(1, next));
    setParam("page", safe === 1 ? null : String(safe));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div data-testid="concerts-tab" className={styles.wrap}>
      <div data-testid="concert-subtabs" className={styles.subTabs}>
        <button
          type="button"
          data-testid="concert-subtab-domestic"
          className={`${styles.subTab} ${subTab === "domestic" ? styles.subTabActive : ""}`}
          onClick={() => handleSubTabChange("domestic")}
        >
          내한 공연
        </button>
        <button
          type="button"
          data-testid="concert-subtab-history"
          className={`${styles.subTab} ${subTab === "history" ? styles.subTabActive : ""}`}
          onClick={() => handleSubTabChange("history")}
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
            <>
              <DomesticConcerts concerts={pagedDomestic} />
              {domesticTotalPages > 1 && (
                <nav
                  data-testid="domestic-pagination"
                  className={styles.pagination}
                  aria-label="내한 공연 페이지네이션"
                >
                  <button
                    type="button"
                    className={styles.pageButton}
                    disabled={kopisPage <= 1}
                    onClick={() => changeKopisPage(kopisPage - 1)}
                  >
                    이전
                  </button>
                  <div className={styles.pageInputWrap}>
                    {isKopisPageEditOpen ? (
                      <input
                        autoFocus
                        type="text"
                        inputMode="numeric"
                        value={kopisPageInput}
                        className={styles.pageInput}
                        onChange={(event) =>
                          setKopisPageInput(event.target.value.replace(/\D/g, ""))
                        }
                        onBlur={submitKopisPageEdit}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") submitKopisPageEdit();
                          if (event.key === "Escape") {
                            setIsKopisPageEditOpen(false);
                            setKopisPageInput(String(kopisPage));
                          }
                        }}
                        aria-label="페이지 번호 입력"
                      />
                    ) : (
                      <button type="button" className={styles.pageInputButton} onClick={openKopisPageEdit}>
                        {kopisPage}
                      </button>
                    )}
                    <span className={styles.pageInfo}>of</span>
                    <button
                      type="button"
                      className={styles.lastPageButton}
                      onClick={() => changeKopisPage(safeKopisLastPage)}
                      disabled={kopisPage >= safeKopisLastPage}
                    >
                      {safeKopisLastPage}
                    </button>
                  </div>
                  <button
                    type="button"
                    className={styles.pageButton}
                    disabled={kopisPage >= domesticTotalPages}
                    onClick={() => changeKopisPage(kopisPage + 1)}
                  >
                    다음
                  </button>
                </nav>
              )}
            </>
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
                    onClick={() => changePage(page - 1)}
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
                      onClick={() => changePage(safeLastPage)}
                      disabled={page >= safeLastPage}
                    >
                      {safeLastPage}
                    </button>
                  </div>
                  <button
                    type="button"
                    className={styles.pageButton}
                    disabled={page >= totalPages}
                    onClick={() => changePage(page + 1)}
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

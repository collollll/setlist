import type { ArtistTabId } from "@/types/artist";
import styles from "./ArtistTabs.module.css";

const TABS: { id: ArtistTabId; label: string }[] = [
  { id: "stats", label: "셋리스트 통계" },
  { id: "concerts", label: "공연" },
];

export interface ArtistTabsProps {
  activeTab: ArtistTabId;
  onChange: (tab: ArtistTabId) => void;
}

export function ArtistTabs({ activeTab, onChange }: ArtistTabsProps) {
  return (
    <nav data-testid="artist-tabs" className={styles.tabs} aria-label="아티스트 상세 탭">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          data-testid={`artist-tab-${tab.id}`}
          className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ""}`}
          aria-selected={activeTab === tab.id}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

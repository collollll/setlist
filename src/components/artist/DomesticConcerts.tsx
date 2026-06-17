import type { KopisConcert } from "@/types/artist";
import styles from "./DomesticConcerts.module.css";

const STATUS_LABELS = {
  ongoing: "진행 중",
  upcoming: "예정",
  past: "과거",
} as const;

export interface DomesticConcertsProps {
  concerts: KopisConcert[];
}

export function DomesticConcerts({ concerts }: DomesticConcertsProps) {
  return (
    <ul data-testid="domestic-concerts-list" className={styles.list}>
      {concerts.map((concert) => (
        <li
          key={concert.id}
          data-testid={`domestic-concert-${concert.id}`}
          className={`${styles.item} ${styles[concert.status]}`}
        >
          <span className={styles.status}>{STATUS_LABELS[concert.status]}</span>
          <strong>{concert.title}</strong>
          <span>{concert.venue}</span>
          <span>
            {concert.startDate}
            {concert.endDate !== concert.startDate ? ` ~ ${concert.endDate}` : ""}
          </span>
        </li>
      ))}
    </ul>
  );
}

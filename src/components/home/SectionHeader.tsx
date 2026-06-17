import Link from "next/link";
import styles from "./SectionHeader.module.css";

export interface SectionHeaderProps {
  title: string;
  titleTestId: string;
  linkHref: string;
  linkTestId: string;
}

export function SectionHeader({ title, titleTestId, linkHref, linkTestId }: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <h2 data-testid={titleTestId} className={styles.title}>
        {title}
      </h2>
      <Link href={linkHref} data-testid={linkTestId} className={styles.link}>
        바로가기
      </Link>
    </div>
  );
}

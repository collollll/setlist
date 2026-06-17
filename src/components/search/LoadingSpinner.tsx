import styles from "./LoadingSpinner.module.css";

export interface LoadingSpinnerProps {
  label?: string;
  testId?: string;
}

export function LoadingSpinner({
  label = "검색 중",
  testId = "search-loading",
}: LoadingSpinnerProps) {
  return (
    <div
      data-testid={testId}
      className={styles.wrap}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className={styles.spinner} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </div>
  );
}

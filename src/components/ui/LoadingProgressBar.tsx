import styles from "./LoadingProgressBar.module.css";

export interface LoadingProgressBarProps {
  label?: string;
  testId?: string;
  className?: string;
}

export function LoadingProgressBar({
  label,
  testId = "loading-progress",
  className,
}: LoadingProgressBarProps) {
  return (
    <div
      data-testid={testId}
      className={[styles.wrap, className].filter(Boolean).join(" ")}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className={styles.track} aria-hidden="true">
        <div className={styles.bar} />
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}

import { LoadingProgressBar } from "@/components/ui/LoadingProgressBar";
import styles from "./LoadingOverlay.module.css";

export interface LoadingOverlayProps {
  label?: string;
  testId?: string;
}

export function LoadingOverlay({
  label = "불러오는 중",
  testId = "loading-overlay",
}: LoadingOverlayProps) {
  return (
    <div
      className={styles.overlay}
      data-testid={testId}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className={styles.panel}>
        <LoadingProgressBar label={label} testId={`${testId}-bar`} />
      </div>
    </div>
  );
}

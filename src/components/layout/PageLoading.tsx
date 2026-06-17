import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import styles from "./PageLoading.module.css";

export function PageLoading({ message = "페이지를 불러오는 중..." }: { message?: string }) {
  return (
    <main className={styles.page}>
      <LoadingOverlay label={message} testId="page-loading-overlay" />
    </main>
  );
}

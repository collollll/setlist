"use client";

import Link from "next/link";
import { useLayoutEffect } from "react";
import { useNavigationLoading } from "@/lib/navigation/NavigationLoadingProvider";
import { HOME_MESSAGES } from "@/types/home";
import styles from "./PlaceholderPage.module.css";

export interface PlaceholderPageProps {
  title: string;
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  const { completeNavigation } = useNavigationLoading();

  useLayoutEffect(() => {
    completeNavigation();
  }, [completeNavigation]);

  return (
    <main className={styles.page}>
      <p className={styles.badge}>Coming Soon</p>
      <h1>{title}</h1>
      <p data-testid="coming-soon-message" className={styles.message}>
        {HOME_MESSAGES.comingSoon}
      </p>
      <p className={styles.description}>
        이 페이지는 아직 준비 중입니다. 곧 업데이트될 예정입니다.
      </p>
      <Link href="/" className={styles.backLink}>
        ← 메인 페이지로 돌아가기
      </Link>
    </main>
  );
}

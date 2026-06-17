"use client";

import { Suspense } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollToTopButton } from "./ScrollToTopButton";
import { NavigationLoadingProvider } from "@/lib/navigation";
import styles from "./SiteLayout.module.css";

function SiteLayoutInner({ children }: { children: React.ReactNode }) {
  return (
    <NavigationLoadingProvider>
      <div className={styles.layout}>
        <Header />
        <div className={styles.content}>{children}</div>
        <Footer />
        <ScrollToTopButton />
      </div>
    </NavigationLoadingProvider>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <SiteLayoutInner>{children}</SiteLayoutInner>
    </Suspense>
  );
}

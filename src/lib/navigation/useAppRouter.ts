"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { isInstantNavPath, useNavigationLoading } from "@/lib/navigation/NavigationLoadingProvider";

export function useAppRouter() {
  const router = useRouter();
  const { startNavigation } = useNavigationLoading();

  const push = useCallback(
    (href: string) => {
      try {
        const url = new URL(href, window.location.origin);
        if (!isInstantNavPath(url.pathname)) {
          startNavigation();
        }
      } catch {
        startNavigation();
      }
      router.push(href);
    },
    [router, startNavigation],
  );

  return { ...router, push };
}

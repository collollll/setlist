"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { useNavigationLoading } from "@/lib/navigation/NavigationLoadingProvider";

export function useAppRouter() {
  const router = useRouter();
  const { startNavigation } = useNavigationLoading();

  const push = useCallback(
    (href: string) => {
      startNavigation();
      router.push(href);
    },
    [router, startNavigation],
  );

  return { ...router, push };
}

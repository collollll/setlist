"use client";

import { useEffect } from "react";
import { useNavigationLoading } from "@/lib/navigation/NavigationLoadingProvider";

export function useCompleteNavigationWhenReady(isReady: boolean): void {
  const { completeNavigation } = useNavigationLoading();

  useEffect(() => {
    if (isReady) {
      completeNavigation();
    }
  }, [isReady, completeNavigation]);
}

"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";

interface NavigationLoadingContextValue {
  startNavigation: () => void;
  completeNavigation: () => void;
}

const NavigationLoadingContext = createContext<NavigationLoadingContextValue | null>(null);

/** 데이터 fetch 없이 즉시 렌더되는 placeholder 라우트 */
const INSTANT_NAV_PATHS = new Set(["/login", "/artists", "/setlists", "/statistics"]);

export function isInstantNavPath(pathname: string): boolean {
  return INSTANT_NAV_PATHS.has(pathname);
}

export function NavigationLoadingProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isNavigating, setIsNavigating] = useState(false);
  const routeKeyRef = useRef("");
  const routeKey = `${pathname}?${searchParams.toString()}`;

  const startNavigation = useCallback(() => {
    setIsNavigating(true);
  }, []);

  const completeNavigation = useCallback(() => {
    setIsNavigating(false);
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest("a[href]") as
        | HTMLAnchorElement
        | null;
      if (!anchor || anchor.target === "_blank") return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const nextRoute = `${url.pathname}${url.search}`;
      const currentRoute = `${window.location.pathname}${window.location.search}`;
      if (nextRoute === currentRoute) return;
      if (isInstantNavPath(url.pathname)) return;

      startNavigation();
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [startNavigation]);

  useEffect(() => {
    if (routeKeyRef.current && routeKeyRef.current !== routeKey && isNavigating) {
      // 라우트가 바뀌었으면 목적지 페이지가 completeNavigation 할 때까지 유지
    }
    routeKeyRef.current = routeKey;
  }, [routeKey, isNavigating]);

  useEffect(() => {
    if (!isNavigating) return;
    const timer = window.setTimeout(() => completeNavigation(), 120_000);
    return () => window.clearTimeout(timer);
  }, [isNavigating, completeNavigation]);

  return (
    <NavigationLoadingContext.Provider value={{ startNavigation, completeNavigation }}>
      {children}
      {isNavigating && (
        <LoadingOverlay label="페이지를 불러오는 중..." testId="navigation-loading-overlay" />
      )}
    </NavigationLoadingContext.Provider>
  );
}

export function useNavigationLoading(): NavigationLoadingContextValue {
  const context = useContext(NavigationLoadingContext);
  if (!context) {
    return {
      startNavigation: () => undefined,
      completeNavigation: () => undefined,
    };
  }
  return context;
}

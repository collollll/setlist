"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

function isScrollAwareSearchPage(pathname: string): boolean {
  return pathname === "/" || pathname.startsWith("/search");
}

export function useShowHeaderSearch(): boolean {
  const pathname = usePathname();
  const scrollAware = isScrollAwareSearchPage(pathname);
  const [show, setShow] = useState(!scrollAware);

  useEffect(() => {
    if (!scrollAware) {
      setShow(true);
      return;
    }

    setShow(false);

    let intersectionObserver: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    const connect = (): boolean => {
      const anchor = document.querySelector("[data-header-search-anchor]");
      if (!anchor) return false;

      intersectionObserver?.disconnect();
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          setShow(!entry.isIntersecting);
        },
        { threshold: 0, rootMargin: "-72px 0px 0px 0px" },
      );
      intersectionObserver.observe(anchor);
      return true;
    };

    if (!connect()) {
      mutationObserver = new MutationObserver(() => {
        if (connect()) {
          mutationObserver?.disconnect();
        }
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      intersectionObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [pathname, scrollAware]);

  return show;
}

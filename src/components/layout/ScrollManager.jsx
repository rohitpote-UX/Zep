import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

/**
 * Starts each new page at the top, or at the #section in its link. Back and
 * forward keep the position the browser restores.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const isInitial = isFirstRender.current;
    isFirstRender.current = false;

    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      target?.scrollIntoView();
      return;
    }
    if (!isInitial && navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, navigationType]);

  return null;
}

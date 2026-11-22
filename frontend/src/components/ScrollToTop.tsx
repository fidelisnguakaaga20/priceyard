import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Start each newly opened page at the top. Back/forward and in-page jumps keep their own position. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "POP" || hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    // Only a changed page path should scroll; filter changes in the address must not.
  }, [pathname]);

  return null;
}

"use client";

import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";

export function NavigationProgress() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const handleNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        document.documentElement.classList.contains("cms-edit-mode")
      ) return;

      const anchor = event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>("[data-site-navigation] a[href]")
        : null;
      if (!anchor || anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")) return;

      const destination = new URL(anchor.href);
      if (destination.origin !== window.location.origin ||
        destination.pathname + destination.search === window.location.pathname + window.location.search) return;

      event.preventDefault();
      startTransition(() => {
        router.push(destination.pathname + destination.search + destination.hash);
      });
    };

    // Capture the intended destination before Next Link starts its transition.
    document.addEventListener("click", handleNavigation, true);
    return () => document.removeEventListener("click", handleNavigation, true);
  }, [router]);

  return (
    <div
      className="site-navigation-progress"
      data-pending={isPending}
      role={isPending ? "progressbar" : undefined}
      aria-label={isPending ? "Loading page" : undefined}
      aria-hidden={!isPending}
    >
      <div className="site-navigation-progress-bar" />
    </div>
  );
}

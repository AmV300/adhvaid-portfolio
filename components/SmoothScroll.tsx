"use client";

import { ReactLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { setActiveLenis } from "@/lib/lenis";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  // Start enabled; if the visitor prefers reduced motion we drop Lenis and
  // fall back to native scrolling.
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setEnabled(!query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  // Publish the instance so imperative scrolls (keyboard chapter nav) can use
  // Lenis rather than native scrollTo.
  useEffect(() => {
    setActiveLenis(enabled ? (lenisRef.current?.lenis ?? null) : null);
    return () => setActiveLenis(null);
  }, [enabled]);

  // On route change, land the new page at the top (unless it carries a hash
  // target) so it never inherits the previous page's scroll offset or an
  // in-flight smooth animation.
  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    if (!window.location.hash) {
      lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  // A hash link (e.g. #work) remains in the address bar after scrolling
  // elsewhere. Safari may jump back to that fragment on reload instead of
  // restoring the actual viewport. Preserve the exact homepage position
  // in this tab, without affecting fresh visits or ordinary anchor links.
  useEffect(() => {
    const key = "portfolio:homepage-reload-position";
    const save = () => {
      if (window.location.pathname !== "/") return;
      try {
        sessionStorage.setItem(key, JSON.stringify({
          url: window.location.href,
          y: Math.max(0, window.scrollY),
        }));
      } catch {
        // Native scroll restoration remains available if storage is blocked.
      }
    };
    window.addEventListener("pagehide", save);

    let savedY: number | null = null;
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
      const navigation = performance.getEntriesByType("navigation")[0] as
        PerformanceNavigationTiming | undefined;
      if (window.location.pathname === "/" &&
          navigation?.type === "reload" &&
          saved?.url === window.location.href &&
          typeof saved.y === "number" && Number.isFinite(saved.y)) {
        savedY = Math.max(0, saved.y);
      }
      sessionStorage.removeItem(key);
    } catch {
      // Leave restoration to the browser.
    }

    if (savedY === null) {
      return () => window.removeEventListener("pagehide", save);
    }

    const target = savedY;
    let cancelled = false;
    let frame = 0;
    const restore = () => {
      if (cancelled || window.location.pathname !== "/") return;
      const lenis = lenisRef.current?.lenis;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(target, { immediate: true, force: true });
      } else {
        window.scrollTo(0, target);
      }
    };
    const afterLayout = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(restore);
      });
    };
    // Yield to native fragment/scroll restoration and any font layout shifts.
    const cancel = () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
    const events = ["wheel", "touchstart", "pointerdown", "keydown", "hashchange"] as const;
    events.forEach(event => window.addEventListener(event, cancel, { passive: true }));
    restore();
    if (document.readyState === "complete") afterLayout();
    else window.addEventListener("pageshow", afterLayout, { once: true });
    void document.fonts.ready.then(afterLayout);

    return () => {
      cancel();
      window.removeEventListener("pagehide", save);
      window.removeEventListener("pageshow", afterLayout);
      events.forEach(event => window.removeEventListener(event, cancel));
    };
  }, []);

  if (!enabled) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        // Middle-ground feel: no fixed `duration` (which caused a heavy eased
        // tail), with a moderate lerp — some glide, but still responsive.
        lerp: 0.12,
        smoothWheel: true,
        // Smoothly scroll same-page hash links; cross-page links fall through
        // to the Next.js router untouched (Lenis only intercepts anchors whose
        // pathname matches the current page).
        anchors: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}

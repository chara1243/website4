"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Spread = { id: string; label: string; node: React.ReactNode };

export function MagazineViewport({ spreads }: { spreads: Spread[] }) {
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(true);
  const viewportRef = useRef<HTMLDivElement>(null);
  const wheelLock = useRef(false);

  const go = useCallback(
    (next: number) => {
      setActive((prev) => {
        const clamped = Math.max(0, Math.min(spreads.length - 1, next));
        return clamped;
      });
    },
    [spreads.length]
  );

  const next = useCallback(() => go(active + 1), [active, go]);
  const prev = useCallback(() => go(active - 1), [active, go]);

  // Loading screen: fade out shortly after mount (no forced long delay).
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  // Keyboard navigation (skip when typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === " ") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Wheel navigation WITH the scroll-bug fix:
  // only flip when the active page content has reached its scroll boundary.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onWheel = (e: WheelEvent) => {
      const activeEl = viewport.querySelector<HTMLElement>(".spread.active .page-content");
      if (!activeEl) return;

      const atTop = activeEl.scrollTop <= 0;
      const atBottom = activeEl.scrollTop + activeEl.clientHeight >= activeEl.scrollHeight - 1;
      const goingDown = e.deltaY > 0;
      const goingUp = e.deltaY < 0;

      // If the content can still scroll in this direction, let it scroll.
      if (goingDown && !atBottom) return;
      if (goingUp && !atTop) return;

      // Content is at the boundary → flip, but debounce so one gesture = one flip.
      if (wheelLock.current) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      wheelLock.current = true;
      if (goingDown) next();
      else if (goingUp) prev();
      setTimeout(() => (wheelLock.current = false), 600);
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [next, prev, active]);

  // Touch: flip only on clearly horizontal swipes (vertical = scroll content).
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    let startX = 0;
    let startY = 0;

    const onStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next();
        else prev();
      }
    };

    viewport.addEventListener("touchstart", onStart, { passive: true });
    viewport.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      viewport.removeEventListener("touchstart", onStart);
      viewport.removeEventListener("touchend", onEnd);
    };
  }, [next, prev]);

  return (
    <>
      <div className={`loading ${loading ? "" : "hidden"}`} aria-hidden={loading ? undefined : true}>
        <div className="font-display text-[clamp(1.5rem,4vw,2.5rem)] font-semibold uppercase tracking-[0.15em] text-ink">
          The Environmental Review
        </div>
        <div className="loading-line" />
        <div className="font-sans text-[0.75rem] uppercase tracking-[0.2em] text-stone">Issue 01 — Loading</div>
      </div>

      <div className="paper-texture" aria-hidden />

      <main id="main" ref={viewportRef} className="magazine-viewport">
        {spreads.map((s, i) => (
          <section
            key={s.id}
            className={`spread ${i === active ? "active" : ""}`}
            aria-hidden={i !== active}
            aria-label={s.label}
          >
            {/* Edge click zones */}
            <button
              className="page-edge page-edge-left"
              aria-label="Previous spread"
              onClick={prev}
              tabIndex={i === active ? 0 : -1}
            />
            <div className="relative flex-1">{s.node}</div>
            <div className="gutter-shadow" aria-hidden />
            <button
              className="page-edge page-edge-right"
              aria-label="Next spread"
              onClick={next}
              tabIndex={i === active ? 0 : -1}
            />
          </section>
        ))}

        <nav className="nav-pill" aria-label="Spread navigation">
          <button className="nav-btn" onClick={prev} disabled={active === 0} aria-label="Previous">
            ‹
          </button>
          {spreads.map((s, i) => (
            <button
              key={s.id}
              className="nav-dot"
              aria-label={`Go to ${s.label}`}
              aria-current={i === active ? "true" : "false"}
              onClick={() => go(i)}
            />
          ))}
          <button
            className="nav-btn"
            onClick={next}
            disabled={active === spreads.length - 1}
            aria-label="Next"
          >
            ›
          </button>
        </nav>
      </main>
    </>
  );
}

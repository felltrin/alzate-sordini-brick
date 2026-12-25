"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { CARD_TYPES, type CardType } from "~/lib/marketplace-data";

type CardTypeNavProps = {
  active: CardType;
  onSelect: (cardType: CardType) => void;
};

export function CategoryNav({ active, onSelect }: CardTypeNavProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  const updateEdges = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    setEdges({
      left: scroller.scrollLeft > 4,
      right: scroller.scrollLeft < maxScroll - 4,
    });
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const frame = window.requestAnimationFrame(updateEdges);
    const observer = new ResizeObserver(updateEdges);

    scroller.addEventListener("scroll", updateEdges, { passive: true });
    observer.observe(scroller);

    return () => {
      window.cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", updateEdges);
      observer.disconnect();
    };
  }, [updateEdges]);

  function scrollCategories(direction: -1 | 1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    scroller.scrollBy({
      left: direction * Math.max(240, scroller.clientWidth * 0.6),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="relative">
      <nav
        ref={scrollerRef}
        aria-label="Marketplace categories"
        className="no-scrollbar border-border bg-panel/80 flex items-center gap-1 overflow-x-auto rounded-2xl border p-1.5"
      >
        {CARD_TYPES.map((cardType) => {
          const isActive = active === cardType;

          return (
            <button
              key={cardType}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(cardType)}
              className={`focus-ring inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 text-[13px] font-medium whitespace-nowrap transition ${
                isActive
                  ? "bg-secondary text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07),0_6px_16px_-10px_rgba(0,0,0,0.9)]"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
              }`}
            >
              {isActive ? (
                <span
                  className="bg-primary-bright size-1.5 rounded-full"
                  aria-hidden="true"
                />
              ) : null}
              {cardType}
              {cardType !== "All card types" ? (
                <ChevronDown
                  aria-hidden="true"
                  className={`size-3.5 ${
                    isActive ? "text-primary-bright opacity-100" : "opacity-40"
                  }`}
                />
              ) : null}
            </button>
          );
        })}
      </nav>

      {edges.left ? (
        <button
          type="button"
          aria-label="Scroll categories left"
          onClick={() => scrollCategories(-1)}
          className="focus-ring border-border bg-card/95 text-muted-foreground hover:text-foreground absolute top-1/2 left-1.5 hidden size-8 -translate-y-1/2 place-items-center rounded-xl border shadow-[0_10px_24px_-10px_rgba(0,0,0,0.95)] backdrop-blur-md transition sm:grid"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
      ) : null}

      {edges.right ? (
        <button
          type="button"
          aria-label="Scroll categories right"
          onClick={() => scrollCategories(1)}
          className="focus-ring border-border bg-card/95 text-muted-foreground hover:text-foreground absolute top-1/2 right-1.5 hidden size-8 -translate-y-1/2 place-items-center rounded-xl border shadow-[0_10px_24px_-10px_rgba(0,0,0,0.95)] backdrop-blur-md transition sm:grid"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

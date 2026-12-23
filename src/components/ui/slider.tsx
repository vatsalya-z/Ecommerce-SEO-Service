"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** A swipeable row. Every item stays in the HTML; the arrows only scroll. */
export function Slider({ label, children }: { label: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const node = list.current;
    if (!node) return;
    const update = () =>
      setEdge({
        start: node.scrollLeft <= 4,
        end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 4,
      });
    update();
    node.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(node);
    return () => {
      node.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  // The global reduced-motion rule turns smooth scrolling off.
  const move = (direction: 1 | -1) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.8, behavior: "smooth" });
  const button =
    "flex size-11 items-center justify-center rounded-full border border-input bg-background shadow-card transition hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-40";

  return (
    <div className="space-y-4">
      <ul
        ref={list}
        tabIndex={0}
        aria-label={label}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pt-1 pb-3 motion-reduce:scroll-auto"
      >
        {children}
      </ul>
      <div className="flex justify-end gap-3">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} className={button}>
          <ChevronLeft aria-hidden className="size-5" />
          <span className="sr-only">Previous {label.toLowerCase()}</span>
        </button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} className={button}>
          <ChevronRight aria-hidden className="size-5" />
          <span className="sr-only">Next {label.toLowerCase()}</span>
        </button>
      </div>
    </div>
  );
}

"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { mayPrompt } from "@/lib/popup-rules";

type Kind = "exit" | "timed" | "scroll";

const copy: Record<Kind, { title: string; text: string }> = {
  exit: {
    title: "Before You Leave, Discover What's Holding Back Your Ecommerce SEO.",
    text: "Send us your store address and we will review it.",
  },
  timed: { title: "Want a second pair of eyes on your store?", text: "Request a free ecommerce SEO audit." },
  scroll: { title: "See how your own pages compare", text: "The free audit looks at crawling, category and product pages." },
};

const MIN_EXIT_MS = 10_000;
const TIMED_MS = 45_000;
const TIMED_SCROLL = 0.25;
const SCROLL_DEPTH = 0.65;

const number = (value: string | null) => (value ? Number(value) : null);

/**
 * A small card, never a blocking overlay: the page stays readable and focus is
 * not moved. Triggers are exit intent, engaged time and reading depth.
 */
export function PromoPopup() {
  const path = usePathname();
  const [shown, setShown] = useState<{ kind: Kind; path: string } | null>(null);

  useEffect(() => {
    const allowed = () => {
      try {
        return mayPrompt({
          path,
          shownThisSession: sessionStorage.getItem("prompt-shown") === "1",
          dismissedAt: number(localStorage.getItem("prompt-dismissed")),
          submittedAt: number(localStorage.getItem("lead-submitted")),
          now: Date.now(),
        });
      } catch {
        return false; // no storage means no way to cap frequency
      }
    };
    if (!allowed()) return;

    const start = Date.now();
    let depth = 0;
    let visibleMs = 0;
    const show = (kind: Kind) => {
      // Never on top of an open dialog, the consent banner or someone typing.
      const busy = document.querySelector("dialog[open], [aria-label='Cookie consent']") ||
        /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? "");
      if (busy || !allowed()) return;
      sessionStorage.setItem("prompt-shown", "1");
      setShown({ kind, path });
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max < innerHeight) return; // short pages have nothing to explore
      depth = Math.max(depth, scrollY / max);
      if (depth >= SCROLL_DEPTH && Date.now() - start > MIN_EXIT_MS) show("scroll");
    };
    const onMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget && event.clientY <= 0 && Date.now() - start > MIN_EXIT_MS) show("exit");
    };
    const desktop = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") visibleMs += 1000;
      if (visibleMs >= TIMED_MS && depth >= TIMED_SCROLL) show("timed");
    }, 1000);

    addEventListener("scroll", onScroll, { passive: true });
    if (desktop) document.addEventListener("mouseout", onMouseOut);
    return () => {
      clearInterval(timer);
      removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [path]);

  const open = shown?.path === path ? shown : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && dismiss();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    try {
      localStorage.setItem("prompt-dismissed", String(Date.now()));
    } catch {
      // The session flag already stops it repeating.
    }
    setShown(null);
  }

  if (!open) return null;

  return (
    <aside
      aria-label="Free SEO audit offer"
      data-kind={open.kind}
      className="popup-in fixed inset-x-3 bottom-20 z-40 rounded-lg border border-border bg-background p-5 shadow-raised sm:left-auto sm:w-96 lg:right-6 lg:bottom-6"
    >
      <button type="button" onClick={dismiss} className="absolute top-2 right-2 flex size-10 items-center justify-center rounded-md hover:bg-muted">
        <X aria-hidden className="size-4" />
        <span className="sr-only">Dismiss</span>
      </button>
      <p className="pr-9 font-heading font-bold text-deep">{copy[open.kind].title}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy[open.kind].text}</p>
      <Link href="/free-ecommerce-seo-audit/" onClick={() => setShown(null)} className={buttonVariants({ size: "sm", className: "mt-4" })}>
        Get Free SEO Audit
      </Link>
    </aside>
  );
}

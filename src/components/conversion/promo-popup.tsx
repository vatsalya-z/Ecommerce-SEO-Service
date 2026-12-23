"use client";

import { ArrowRight, Check, ClipboardCheck, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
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

const points = ["Crawling and indexing blocks", "Category and product page gaps", "What to fix first"];

/**
 * The prompt itself is a small card, never a blocking overlay: the page stays
 * readable and focus is not moved. The form opens only when the visitor asks.
 * Triggers are exit intent, engaged time and reading depth.
 */
export function PromoPopup() {
  const path = usePathname();
  const [shown, setShown] = useState<{ kind: Kind; path: string } | null>(null);
  const [formPath, setFormPath] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const formOpen = formPath === path;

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
    if (formOpen) dialog.current?.showModal();
  }, [formOpen]);

  useEffect(() => {
    if (!open || formOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && dismiss();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, formOpen]);

  function dismiss() {
    try {
      localStorage.setItem("prompt-dismissed", String(Date.now()));
    } catch {
      // The session flag already stops it repeating.
    }
    setShown(null);
  }

  function closeForm() {
    setFormPath(null);
    dismiss();
  }

  if (!open) return null;

  if (formOpen) {
    return (
      <dialog
        ref={dialog}
        aria-labelledby="popup-form-title"
        onClose={closeForm}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        className="sheet m-auto mb-0 max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-2xl bg-background p-0 text-foreground shadow-raised sm:mb-auto sm:max-w-3xl sm:rounded-2xl"
      >
        <div className="grid md:grid-cols-[15rem_1fr]">
          <div className="space-y-4 bg-linear-to-br from-deep to-primary-hover p-6 text-primary-foreground">
            <ClipboardCheck aria-hidden className="size-9" strokeWidth={1.5} />
            <p id="popup-form-title" className="pr-10 font-heading text-h3 font-bold">Free Ecommerce SEO Audit</p>
            <ul className="hidden space-y-2.5 text-sm sm:block">
              {points.map((point) => (
                <li key={point} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0" />{point}</li>
              ))}
            </ul>
          </div>
          <div className="p-6 pt-12 md:pt-12">
            <LeadForm variant="audit" />
          </div>
        </div>
        <button type="button" onClick={() => dialog.current?.close()} className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full border border-input bg-background text-foreground transition hover:rotate-90 hover:border-primary">
          <X aria-hidden className="size-4" />
          <span className="sr-only">Close form</span>
        </button>
      </dialog>
    );
  }

  return (
    <aside
      aria-label="Free SEO audit offer"
      data-kind={open.kind}
      className="popup-in fixed inset-x-3 bottom-24 z-40 overflow-hidden rounded-2xl border border-border bg-background shadow-raised sm:left-auto sm:w-96 lg:right-6 lg:bottom-6"
    >
      <span aria-hidden className="block h-1.5 bg-linear-to-r from-primary to-deep" />
      <button type="button" onClick={dismiss} className="absolute top-3 right-2 flex size-10 items-center justify-center rounded-full transition hover:rotate-90 hover:bg-muted">
        <X aria-hidden className="size-4" />
        <span className="sr-only">Dismiss</span>
      </button>
      <div className="p-5">
        <span className="mb-3 flex size-11 items-center justify-center rounded-full bg-accent-subtle text-primary">
          <ClipboardCheck aria-hidden className="size-5" />
        </span>
        <p className="pr-6 font-heading font-bold text-deep">{copy[open.kind].title}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy[open.kind].text}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button type="button" size="sm" onClick={() => setFormPath(path)}>
            Get Free SEO Audit <ArrowRight aria-hidden className="size-4" />
          </Button>
          <button type="button" onClick={dismiss} className="min-h-10 px-2 text-sm font-semibold text-muted-foreground underline-offset-4 hover:underline">
            Not now
          </button>
        </div>
      </div>
    </aside>
  );
}

"use client";

import { X } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";

import { LeadForm } from "@/components/forms/lead-form";
import { buttonVariants } from "@/components/ui/button";
import type { PlanName } from "@/data/lead-options";
import { track } from "@/lib/tracking/events";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

/** A link to the contact page that opens the plan enquiry in place when scripts run. */
export function PlanButton({ plan, label, variant, className }: {
  plan: PlanName;
  label: string;
  variant: "primary" | "outline";
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const whatsapp = whatsappUrl(plan);
  const title = plan === "Custom" ? "Request a custom proposal" : `Enquire about the ${plan} plan`;

  function onClick(event: MouseEvent) {
    event.preventDefault();
    track("pricing_plan_click", { selected_plan: plan });
    setOpen(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <a href="/contact/" onClick={onClick} className={cn(buttonVariants({ variant }), className)}>{label}</a>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setOpen(false)}
        className="m-auto max-h-[90dvh] w-[min(42rem,calc(100%-1.5rem))] overflow-y-auto rounded-lg border border-border bg-background p-5 text-foreground shadow-raised backdrop:bg-deep/50 sm:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <p className="font-heading text-h3 font-bold text-deep">{title}</p>
          <button type="button" onClick={() => dialog.current?.close()} className="flex size-11 shrink-0 items-center justify-center rounded-md border border-border">
            <X aria-hidden className="size-5" />
            <span className="sr-only">Close</span>
          </button>
        </div>
        {open && <LeadForm variant="pricing" plan={plan} />}
        {whatsapp && (
          <p className="mt-4 text-sm">
            Prefer chat? <a href={whatsapp} target="_blank" rel="noopener" className="font-semibold text-primary underline">Message us on WhatsApp</a>
          </p>
        )}
      </dialog>
    </>
  );
}

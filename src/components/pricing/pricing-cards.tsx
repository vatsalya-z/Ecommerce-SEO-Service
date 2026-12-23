import { Check } from "lucide-react";

import { PlanButton } from "@/components/pricing/plan-button";
import { pricingNote, pricingPlans } from "@/content/pricing";
import type { PlanName } from "@/data/lead-options";
import { cn } from "@/lib/utils";

export function PricingCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-5">
      <ul className="grid items-start gap-5 lg:grid-cols-3">
        {pricingPlans.filter((plan) => plan.status === "published").map((plan) => {
          // The home page shows the headline items; the pricing page shows everything.
          const shown = compact ? plan.features.slice(0, 6) : plan.features;
          const hidden = plan.features.length - shown.length;
          return (
            <li
              key={plan.id}
              className={cn(
                "relative flex h-full flex-col gap-4 rounded-lg border bg-background p-7 shadow-card transition duration-300 hover:shadow-raised motion-safe:hover:-translate-y-1.5",
                plan.recommended ? "border-2 border-primary bg-linear-to-b from-accent-subtle to-background to-40% shadow-raised" : "border-border",
              )}
            >
              {plan.recommended && (
                <p className="absolute -top-3 left-7 rounded-sm bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">Recommended</p>
              )}
              <h3 className="text-h3">{plan.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{plan.summary}</p>
              <p>
                <span className="font-heading text-h2 font-bold text-deep">₹{plan.priceInr?.toLocaleString("en-IN")}</span>
                <span className="text-sm text-muted-foreground">/month</span>
              </p>
              <PlanButton plan={plan.name as PlanName} label={`Choose ${plan.name}`} variant={plan.recommended ? "primary" : "outline"} />
              {plan.includes && <p className="text-sm font-semibold">{plan.includes}</p>}
              <ul className="space-y-2 text-sm">
                {shown.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
              {hidden > 0 && <p className="text-sm text-muted-foreground">And {hidden} more on the pricing page.</p>}
            </li>
          );
        })}
      </ul>
      <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{pricingNote}</p>
    </div>
  );
}

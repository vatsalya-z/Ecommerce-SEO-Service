import { Check, Minus } from "lucide-react";

import { comparisonRows, pricingPlans } from "@/content/pricing";

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "string") return value;
  return value ? (
    <><Check aria-hidden className="size-4 text-success" /><span className="sr-only">Included</span></>
  ) : (
    <><Minus aria-hidden className="size-4 text-muted-foreground" /><span className="sr-only">Not included</span></>
  );
}

export function ComparisonTable() {
  return (
    <div role="region" aria-label="Plan comparison" tabIndex={0} className="relative overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-xl text-left text-sm">
        <thead className="bg-surface">
          <tr>
            <th scope="col" className="p-4">Scope</th>
            {pricingPlans.map((plan) => <th scope="col" key={plan.id} className="p-4">{plan.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map(([label, ...values]) => (
            <tr key={label} className="border-t border-border">
              <th scope="row" className="p-4 font-medium">{label}</th>
              {values.map((value, i) => <td key={i} className="p-4 align-top"><Cell value={value} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

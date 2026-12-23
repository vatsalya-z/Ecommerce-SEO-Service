"use client";

import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { budgetOptions, planOptions, platformOptions, problemOptions, type PlanName } from "@/data/lead-options";
import { getAttribution, track } from "@/lib/tracking/events";
import type { FormType } from "@/lib/validation/lead";

type Errors = Partial<Record<string, string[]>>;
type State = { status: "idle" | "sending" | "sent" | "error"; message?: string; errors?: Errors };

const submitLabel: Record<FormType, string> = {
  contact: "Send message",
  audit: "Request my audit",
  pricing: "Send enquiry",
};

/** Fields on the first screen of the two-step audit form. */
const firstStep = ["name", "email", "phone", "websiteUrl"];

export function LeadForm({
  variant, defaultMessage, plan,
}: {
  variant: FormType;
  defaultMessage?: string;
  plan?: PlanName;
}) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [step, setStep] = useState(1);
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const openedAt = useRef(0);
  const started = useRef(false);
  const audit = variant === "audit";

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const detail = { form_type: variant, selected_plan: plan };

  function next() {
    const invalid = firstStep
      .map((name) => form.current?.elements.namedItem(name) as HTMLInputElement | null)
      .find((field) => field && !field.checkValidity());
    if (invalid) invalid.reportValidity();
    else setStep(2);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (audit && step === 1) return next();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState({ status: "sending" });
    track("form_submit", detail);
    try {
      const response = await fetch("/api/leads/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...getAttribution(),
          ...data,
          formType: variant,
          consent: data.consent === "on",
          leadSource: location.pathname,
          elapsedMs: Date.now() - openedAt.current,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        const errors: Errors = result.fieldErrors ?? {};
        if (audit && firstStep.some((name) => errors[name])) setStep(1);
        return setState({ status: "error", message: result.message, errors });
      }
      setState({ status: "sent" });
      try {
        localStorage.setItem("lead-submitted", String(Date.now()));
      } catch {
        // Storage can be unavailable; the only effect is that a prompt may reappear.
      }
      track("generate_lead", detail);
      if (audit) track("audit_request", detail);
    } catch {
      setState({ status: "error", message: "We could not reach the server. Check your connection and try again." });
    }
  }

  if (state.status === "sent") {
    return (
      <div role="status" tabIndex={-1} ref={(node) => node?.focus()} className="popup-in flex max-w-2xl gap-4 rounded-lg border border-border bg-accent-subtle p-6">
        <CircleCheck aria-hidden className="size-8 shrink-0 text-success" strokeWidth={1.75} />
        <div className="space-y-2">
          <p className="text-h3 font-heading font-bold text-deep">Thank you for your enquiry</p>
          <p className="leading-relaxed">
            Your request has been received. Our team will review your information and contact you if further discussion is needed.
          </p>
        </div>
      </div>
    );
  }

  const field = (name: string) => ({
    id: `${uid}-${name}`,
    name,
    "aria-invalid": Boolean(state.errors?.[name]),
    "aria-describedby": state.errors?.[name] ? `${uid}-${name}-error` : undefined,
  });
  const wrap = (name: string, label: string, control: ReactNode, wide = false) => (
    <div className={wide ? "space-y-1.5 sm:col-span-2" : "space-y-1.5"}>
      <Label htmlFor={`${uid}-${name}`}>{label}</Label>
      {control}
      {state.errors?.[name] && <p id={`${uid}-${name}-error`} className="text-sm text-destructive">{state.errors[name][0]}</p>}
    </div>
  );
  const input = (name: string, label: string, props: ComponentProps<"input">) =>
    wrap(name, label, <Input {...props} {...field(name)} />);
  const select = (name: string, label: string, options: readonly string[], props: ComponentProps<"select"> = {}) =>
    wrap(name, label, (
      <select {...props} {...field(name)} className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm transition hover:border-primary/60 aria-invalid:border-destructive">
        <option value="">Select</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    ));
  const phone = { type: "tel", autoComplete: "tel", maxLength: 24 };

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      onFocus={() => {
        if (started.current) return;
        started.current = true;
        track("form_start", detail);
      }}
      className="max-w-2xl space-y-5"
    >
      {audit && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">Step {step} of 2</p>
          <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div className={`h-full rounded-full bg-primary transition-all duration-500 ${step === 1 ? "w-1/2" : "w-full"}`} />
          </div>
        </div>
      )}

      <div hidden={audit && step !== 1} className="grid gap-5 sm:grid-cols-2">
        {variant === "pricing" && select("selectedPlan", "Plan", planOptions, { defaultValue: plan, required: true })}
        {input("name", "Full name", { required: true, autoComplete: "name", maxLength: 100 })}
        {input("email", "Business email", { type: "email", required: true, autoComplete: "email", maxLength: 254 })}
        {input("phone", variant === "contact" ? "Phone number (optional)" : "Phone number", { ...phone, required: variant !== "contact" })}
        {input("websiteUrl", audit ? "Website URL" : "Website URL (optional)", { required: audit, inputMode: "url", autoComplete: "url", maxLength: 300 })}
        {!audit && select("platform", "Ecommerce platform (optional)", platformOptions)}
      </div>

      {audit && (
        <div hidden={step !== 2} className="grid gap-5 sm:grid-cols-2">
          {select("platform", "Ecommerce platform", platformOptions, { required: step === 2 })}
          {select("primaryProblem", "Main SEO problem", problemOptions, { required: step === 2 })}
          {input("productCount", "Approximate product count (optional)", { type: "number", min: 0, max: 10_000_000, inputMode: "numeric" })}
          {select("monthlyBudget", "Monthly budget (optional)", budgetOptions)}
          {input("whatsapp", "WhatsApp number (optional)", phone)}
        </div>
      )}

      <div hidden={audit && step !== 2} className="space-y-5">
        {wrap("message", variant === "contact" ? "Message" : "Message (optional)",
          <Textarea {...field("message")} maxLength={2000} defaultValue={defaultMessage} required={variant === "contact"} />)}
        <div className="space-y-1.5">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" {...field("consent")} required={!audit || step === 2} className="mt-0.5 size-4 shrink-0 accent-primary" />
            <span>
              I agree to be contacted about my enquiry, as described in the{" "}
              <Link href="/privacy-policy/" className="text-primary underline">privacy policy</Link>.
            </span>
          </label>
          {state.errors?.consent && <p id={`${uid}-consent-error`} className="text-sm text-destructive">{state.errors.consent[0]}</p>}
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-company_fax`}>Leave this empty</label>
        <input id={`${uid}-company_fax`} name="company_fax" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {audit && step === 1 ? (
          <Button type="button" key="next" onClick={next}>Continue</Button>
        ) : (
          <Button type="submit" key="submit" disabled={state.status === "sending"}>
            {state.status === "sending" ? "Sending…" : submitLabel[variant]}
          </Button>
        )}
        {audit && step === 2 && <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>}
      </div>
      <p role="alert" className="text-sm text-destructive">{state.status === "error" ? state.message : ""}</p>
    </form>
  );
}

"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { platformOptions } from "@/lib/validation/lead";

type Errors = Partial<Record<string, string[]>>;
type State = { status: "idle" | "sending" | "sent" | "error"; message?: string; errors?: Errors };

const variants = {
  contact: { endpoint: "/api/leads/", submit: "Send message", websiteRequired: false },
  audit: { endpoint: "/api/audit/", submit: "Request my audit", websiteRequired: true },
};

export function LeadForm({ variant }: { variant: keyof typeof variants }) {
  const config = variants[variant];
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState({ status: "sending" });
    try {
      const response = await fetch(config.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "on", platform: data.platform || undefined }),
      });
      const result = await response.json();
      setState(
        response.ok
          ? { status: "sent" }
          : { status: "error", message: result.message, errors: result.fieldErrors },
      );
    } catch {
      setState({ status: "error", message: "We could not reach the server. Check your connection and try again." });
    }
  }

  if (state.status === "sent") {
    return <p role="status" className="font-medium text-success">Thank you. We have received your details.</p>;
  }

  const describe = (name: string) => ({
    id: name,
    name,
    "aria-invalid": Boolean(state.errors?.[name]),
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
  });
  const error = (name: string) =>
    state.errors?.[name] && (
      <p id={`${name}-error`} className="text-sm text-destructive">{state.errors[name][0]}</p>
    );

  return (
    <form onSubmit={onSubmit} className="grid max-w-2xl gap-5 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="name">Name</Label>
        <Input {...describe("name")} required autoComplete="name" maxLength={100} />
        {error("name")}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input {...describe("email")} type="email" required autoComplete="email" maxLength={254} />
        {error("email")}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone">Phone (optional)</Label>
        <Input {...describe("phone")} type="tel" autoComplete="tel" maxLength={20} />
        {error("phone")}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="website">Store website{config.websiteRequired ? "" : " (optional)"}</Label>
        <Input {...describe("website")} required={config.websiteRequired} inputMode="url" autoComplete="url" maxLength={300} />
        {error("website")}
      </div>
      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="platform">Platform (optional)</Label>
        <select {...describe("platform")} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm">
          <option value="">Select a platform</option>
          {platformOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="message">What would you like to improve? (optional)</Label>
        <Textarea {...describe("message")} maxLength={2000} />
        {error("message")}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_fax">Leave this empty</label>
        <input id="company_fax" name="company_fax" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="space-y-1.5 sm:col-span-2">
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" {...describe("consent")} required className="mt-0.5 size-4 accent-primary" />
          <span>
            I agree to be contacted about my enquiry, as described in the{" "}
            <Link href="/privacy-policy/" className="text-primary underline">privacy policy</Link>.
          </span>
        </label>
        {error("consent")}
      </div>

      <div className="space-y-3 sm:col-span-2">
        <Button type="submit" disabled={state.status === "sending"}>
          {state.status === "sending" ? "Sending…" : config.submit}
        </Button>
        <p role="alert" className="text-sm text-destructive">{state.status === "error" ? state.message : ""}</p>
      </div>
    </form>
  );
}

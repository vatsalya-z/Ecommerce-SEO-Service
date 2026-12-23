"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { track } from "@/lib/tracking/events";

export function NewsletterForm() {
  const [state, setState] = useState<{ done?: boolean; message?: string }>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/newsletter/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "on" }),
      });
      if (response.ok) {
        track("newsletter_signup");
        return setState({ done: true });
      }
      setState({ message: (await response.json()).message });
    } catch {
      setState({ message: "We could not reach the server. Please try again." });
    }
  }

  return (
    <section className="max-w-xl space-y-4 rounded-lg border border-border bg-surface p-6">
      <h2 className="text-h3">Get new articles by email</h2>
      {state.done ? (
        <p role="status" className="font-medium text-success">Thank you. You are on the list.</p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3">
          <Label htmlFor="newsletter-email">Email</Label>
          <Input id="newsletter-email" name="email" type="email" required autoComplete="email" />
          <div className="hidden" aria-hidden="true"><input name="company_fax" tabIndex={-1} autoComplete="off" /></div>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-primary" />
            <span>Email me new articles, as described in the <Link href="/privacy-policy/" className="text-primary underline">privacy policy</Link>.</span>
          </label>
          <Button type="submit">Subscribe</Button>
          <p role="alert" className="text-sm text-destructive">{state.message}</p>
        </form>
      )}
    </section>
  );
}

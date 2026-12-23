import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { LeadForm } from "@/components/forms/lead-form";
import { PageView } from "@/components/pages/page-view";
import { buttonVariants } from "@/components/ui/button";
import { getStaticPage } from "@/content/registry";
import { siteConfig } from "@/lib/seo/config";
import { buildMetadata } from "@/lib/seo/metadata";
import { whatsappUrl } from "@/lib/whatsapp";

const page = getStaticPage("/contact/");

export const metadata = buildMetadata(page);

export default function ContactPage() {
  const { contactEmail, contactPhone, address, businessHours } = siteConfig;
  const whatsapp = whatsappUrl();
  // Only supplied details are listed; nothing is filled in with placeholders.
  const details = [
    contactEmail && { icon: Mail, label: "Email", node: <a href={`mailto:${contactEmail}`} className="underline">{contactEmail}</a> },
    contactPhone && { icon: Phone, label: "Phone", node: <a href={`tel:${contactPhone.replace(/[^+\d]/g, "")}`} className="underline">{contactPhone}</a> },
    whatsapp && { icon: MessageCircle, label: "WhatsApp", node: <a href={whatsapp} target="_blank" rel="noopener" className="underline">Chat on WhatsApp</a> },
    address && { icon: MapPin, label: "Office", node: <address className="not-italic">{address}</address> },
    businessHours && { icon: Clock, label: "Business hours", node: businessHours },
  ].filter((item) => Boolean(item)) as { icon: typeof Mail; label: string; node: React.ReactNode }[];

  return (
    <PageView page={page} image="contact">
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <section className="space-y-5">
          <h2 className="text-h2">Send us an enquiry</h2>
          <LeadForm variant="contact" />
        </section>
        <div className="space-y-6">
          {details.length > 0 && (
            <section className="space-y-4 rounded-lg border border-border p-6">
              <h2 className="text-h3">Other ways to reach us</h2>
              <ul className="space-y-3 text-sm">
                {details.map(({ icon: Icon, label, node }) => (
                  <li key={label} className="flex gap-3">
                    <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span><span className="block font-semibold">{label}</span>{node}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="space-y-3 rounded-lg border border-border bg-accent-subtle p-6">
            <h2 className="text-h3">Book a consultation</h2>
            <p className="text-sm leading-relaxed">To discuss scope before choosing a plan, send the form and say you would like a consultation, or compare the plans first.</p>
            <Link href="/pricing/" className={buttonVariants({ variant: "outline", size: "sm" })}>See pricing</Link>
          </section>
        </div>
      </div>
    </PageView>
  );
}

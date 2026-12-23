import { Mail, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { cityLinks } from "@/components/layout/menus";
import { Container } from "@/components/ui/container";
import { industryMenu, platformMenu, type NavLink } from "@/data/navigation";
import { siteConfig } from "@/lib/seo/config";

const serviceLinks: NavLink[] = [
  ["Ecommerce SEO", "ecommerce-seo"], ["Product SEO", "ecommerce-product-seo"],
  ["Category SEO", "ecommerce-category-seo"], ["Technical SEO", "ecommerce-technical-seo"],
  ["Ecommerce SEO Audit", "ecommerce-seo-audit"], ["Ecommerce AEO", "ecommerce-aeo"],
  ["Ecommerce GEO", "ecommerce-geo"], ["Link Building", "ecommerce-link-building"],
].map(([label = "", slug]) => ({ label, path: `/services/${slug}/` }));

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  { heading: "Ecommerce SEO Services", links: serviceLinks },
  { heading: "Platforms", links: platformMenu },
  { heading: "Industries", links: industryMenu.slice(0, 7) },
  {
    heading: "Resources",
    links: [
      { label: "Blog", path: "/blog/" }, { label: "Guides", path: "/guides/" },
      { label: "Case Studies", path: "/case-studies/" }, { label: "SEO Checklist", path: "/resources/checklists/" },
      { label: "Glossary", path: "/glossary/" }, { label: "FAQs", path: "/faqs/" },
      { label: "Pricing", path: "/pricing/" }, { label: "Contact", path: "/contact/" },
    ],
  },
  {
    heading: "Locations",
    links: [...cityLinks.slice(0, 8), { label: "View All Locations", path: "/locations/" }],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", path: "/privacy-policy/" },
  { label: "Terms and Conditions", path: "/terms-and-conditions/" },
  { label: "Cookie Policy", path: "/cookie-policy/" },
];

export function SiteFooter() {
  const { contactEmail, contactPhone, name, social, creditUrl } = siteConfig;
  const row = "flex items-center gap-2";

  return (
    <footer className="relative bg-surface pt-14 pb-8 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-linear-to-r before:from-transparent before:via-primary before:to-transparent">
      <Container className="max-w-7xl space-y-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div className="col-span-2 space-y-4 md:col-span-3 xl:col-span-1">
            <Logo />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            {(contactEmail || contactPhone) && (
              <ul className="space-y-2 text-sm text-muted-foreground">
                {contactEmail && (
                  <li className={row}><Mail aria-hidden className="size-4" /><a href={`mailto:${contactEmail}`} className="hover:text-primary">{contactEmail}</a></li>
                )}
                {contactPhone && (
                  <li className={row}><Phone aria-hidden className="size-4" /><a href={`tel:${contactPhone.replace(/[^+\d]/g, "")}`} className="hover:text-primary">{contactPhone}</a></li>
                )}
              </ul>
            )}
            {social.length > 0 && (
              <ul className="flex flex-wrap gap-4 text-sm font-medium">
                {social.map((item) => (
                  <li key={item.label}><a href={item.url} rel="noopener noreferrer" target="_blank" className="hover:text-primary">{item.label}</a></li>
                ))}
              </ul>
            )}
          </div>

          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading} className="space-y-3">
              <h2 className="text-sm text-deep">{column.heading}</h2>
              <ul className="text-sm text-muted-foreground">
                {column.links.map((link) => (
                  <li key={link.path}>
                    <Link href={link.path} className="inline-block py-1.5 transition hover:text-primary motion-safe:hover:translate-x-1">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
          <p>Copyright © {new Date().getFullYear()} {name}.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.path}><Link href={link.path} className="hover:text-primary">{link.label}</Link></li>
            ))}
          </ul>
          <p className="text-[0.8125rem]">
            Designed &amp; Developed by{" "}
            <a
              href={creditUrl}
              {...(creditUrl !== "#" && { target: "_blank", rel: "noopener" })}
              className="font-semibold text-deep underline underline-offset-2 hover:text-primary"
            >
              Zoom Digital
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}

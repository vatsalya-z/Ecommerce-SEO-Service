import Link from "next/link";

import { Container } from "@/components/ui/container";
import { getStaticPage } from "@/content/registry";
import { footerNav } from "@/data/navigation";
import { siteConfig } from "@/lib/seo/config";

export function SiteFooter() {
  const { contactEmail, contactPhone, name } = siteConfig;
  return (
    <footer className="border-t border-border bg-surface py-12">
      <Container className="space-y-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {footerNav.map((group) => (
            <nav key={group.heading} aria-label={group.heading} className="space-y-3">
              <h2 className="text-sm">{group.heading}</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {group.paths.map((path) => (
                  <li key={path}>
                    <Link href={path} className="hover:text-primary">{getStaticPage(path).title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {name}</p>
          <p className="flex gap-4">
            {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
            {contactPhone && <a href={`tel:${contactPhone}`}>{contactPhone}</a>}
          </p>
        </div>
      </Container>
    </footer>
  );
}

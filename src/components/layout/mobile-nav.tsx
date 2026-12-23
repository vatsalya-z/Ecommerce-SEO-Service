"use client";

import {
  ArrowRight, BookOpen, ChevronDown, MapPin, Menu, MessageCircle, Mail, Phone, Shirt, Store, Wrench, X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type CSSProperties } from "react";

import { Logo } from "@/components/layout/logo";
import { buttonVariants } from "@/components/ui/button";
import type { NavLink, NavMenu } from "@/data/navigation";

export type Contacts = { phone?: string; email?: string; whatsapp?: string | null };

const icons: Record<string, LucideIcon> = {
  Services: Wrench, Platforms: Store, Industries: Shirt, Locations: MapPin, Resources: BookOpen,
};

const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** A native modal dialog gives focus trapping and Escape without extra code. */
export function MobileNav({ menus, links, contacts }: { menus: NavMenu[]; links: NavLink[]; contacts: Contacts }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const close = () => dialog.current?.close();
  const item = (to: string) =>
    `block rounded-md px-3 py-2.5 text-sm transition hover:bg-accent-subtle hover:pl-4 ${to === path ? "bg-accent-subtle font-semibold text-primary" : ""}`;
  const action =
    "flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg border border-border bg-surface text-xs font-semibold transition hover:border-primary hover:text-primary";

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        className="flex size-11 items-center justify-center rounded-md border border-input transition hover:border-primary hover:text-primary"
      >
        <Menu aria-hidden className="size-5" />
        <span className="sr-only">Open menu</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(event) => event.target === dialog.current && close()}
        className="drawer mr-0 ml-auto h-dvh max-h-none w-[min(24rem,92vw)] rounded-l-2xl bg-background p-0 text-foreground shadow-raised"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-accent-subtle px-4 py-3">
            <div onClick={close}><Logo /></div>
            <button type="button" onClick={close} className="flex size-11 shrink-0 items-center justify-center rounded-full border border-input bg-background transition hover:rotate-90 hover:border-primary">
              <X aria-hidden className="size-5" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
            {menus.map((menu, i) => {
              const Icon = icons[menu.label] ?? BookOpen;
              return (
                <details key={menu.label} name="mobile-menu" style={order(i)} className="drawer-item smooth-details group mb-2 rounded-lg border border-border open:border-input open:shadow-card">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-3 font-semibold">
                    <span className="flex size-9 items-center justify-center rounded-md bg-accent-subtle text-primary transition group-open:bg-primary group-open:text-primary-foreground">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    {menu.label}
                    <ChevronDown aria-hidden className="ml-auto size-4 transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <div className="border-t border-border p-2">
                    <Link href={menu.path} onClick={close} className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-primary hover:bg-accent-subtle">
                      View all {menu.label.toLowerCase()} <ArrowRight aria-hidden className="size-4" />
                    </Link>
                    {menu.groups.map((group, g) => (
                      <div key={group.label ?? g}>
                        {group.label && <p className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{group.label}</p>}
                        {group.links.map((link) => (
                          <Link key={link.path} href={link.path} onClick={close} aria-current={link.path === path ? "page" : undefined} className={item(link.path)}>
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              );
            })}
            <div style={order(menus.length)} className="drawer-item grid grid-cols-2 gap-2 pt-1">
              {links.map((link) => (
                <Link key={link.path} href={link.path} onClick={close} aria-current={link.path === path ? "page" : undefined}
                  className="flex min-h-12 items-center justify-center rounded-lg border border-border px-2 text-center text-sm font-semibold transition hover:border-primary hover:text-primary aria-[current=page]:border-primary aria-[current=page]:text-primary">
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="space-y-3 border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="grid auto-cols-fr grid-flow-col gap-2">
              {contacts.phone && (
                <a href={`tel:${contacts.phone.replace(/[^+\d]/g, "")}`} className={action}>
                  <Phone aria-hidden className="size-4 text-primary" /> Call
                </a>
              )}
              {contacts.whatsapp && (
                <a href={contacts.whatsapp} target="_blank" rel="noopener" className={action}>
                  <MessageCircle aria-hidden className="size-4 text-success" /> WhatsApp
                </a>
              )}
              {contacts.email && (
                <a href={`mailto:${contacts.email}`} className={action}>
                  <Mail aria-hidden className="size-4 text-primary" /> Email
                </a>
              )}
            </div>
            <Link href="/free-ecommerce-seo-audit/" onClick={close} className={buttonVariants({ className: "w-full" })}>
              Get Free SEO Audit <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </dialog>
    </div>
  );
}

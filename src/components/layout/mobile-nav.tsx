"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import type { NavLink, NavMenu } from "@/data/navigation";

/** A native modal dialog gives focus trapping and Escape without extra code. */
export function MobileNav({ menus, links }: { menus: NavMenu[]; links: NavLink[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  const item = "block rounded-md px-3 py-2.5 text-sm hover:bg-accent-subtle";

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="flex size-11 items-center justify-center rounded-md border border-input"
      >
        <Menu aria-hidden className="size-5" />
        <span className="sr-only">Open menu</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClick={(event) => event.target === dialog.current && close()}
        className="drawer mr-0 ml-auto h-dvh max-h-none w-[min(22rem,90vw)] bg-background p-0 text-foreground backdrop:bg-foreground/40"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <p className="font-heading font-bold text-deep">Menu</p>
            <button type="button" onClick={close} className="flex size-11 items-center justify-center rounded-md border border-input">
              <X aria-hidden className="size-5" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-2 py-3">
            {menus.map((menu) => (
              <details key={menu.label} className="group border-b border-border" name="mobile-menu">
                <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-3.5 font-semibold">
                  {menu.label}
                  <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-3">
                  <Link href={menu.path} onClick={close} className={`${item} font-semibold text-primary`}>
                    View all {menu.label.toLowerCase()}
                  </Link>
                  {menu.groups.map((group, i) => (
                    <div key={group.label ?? i}>
                      {group.label && <p className="px-3 pt-3 pb-1 text-xs font-semibold text-muted-foreground uppercase">{group.label}</p>}
                      {group.links.map((link) => (
                        <Link key={link.path} href={link.path} onClick={close} className={item}>{link.label}</Link>
                      ))}
                    </div>
                  ))}
                </div>
              </details>
            ))}
            {links.map((link) => (
              <Link key={link.path} href={link.path} onClick={close} className="block border-b border-border px-3 py-3.5 font-semibold">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-border p-4">
            <Link href="/free-ecommerce-seo-audit/" onClick={close} className={buttonVariants({ className: "w-full" })}>
              Get Free SEO Audit
            </Link>
          </div>
        </div>
      </dialog>
    </div>
  );
}

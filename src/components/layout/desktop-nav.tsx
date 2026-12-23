"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import type { NavLink, NavMenu } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Disclosure menus: open on hover or click, close with Escape, blur or navigation. */
export function DesktopNav({ menus, links }: { menus: NavMenu[]; links: NavLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<{ label: string; at: string } | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // A menu opened on another page counts as closed, so navigation shuts it.
  const current = open?.at === pathname ? open.label : null;

  const show = (label: string) => {
    clearTimeout(closeTimer.current);
    setOpen({ label, at: pathname });
  };
  const hideSoon = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };

  return (
    <nav aria-label="Main" className="hidden h-full xl:block">
      <ul className="flex h-full items-center gap-1">
        {menus.map((menu) => {
          const expanded = current === menu.label;
          const wide = menu.groups.length > 1;
          const id = `menu-${menu.label.toLowerCase()}`;
          return (
            <li
              key={menu.label}
              className={cn("flex h-full items-center", !wide && "relative")}
              onMouseEnter={() => show(menu.label)}
              onMouseLeave={hideSoon}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape") return;
                setOpen(null);
                event.currentTarget.querySelector("button")?.focus();
              }}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={id}
                onClick={() => show(menu.label)}
                className="flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium hover:bg-muted hover:text-primary aria-expanded:text-primary"
              >
                {menu.label}
                <ChevronDown aria-hidden className={cn("size-4 transition-transform", expanded && "rotate-180")} />
              </button>
              <div
                id={id}
                hidden={!expanded}
                className={cn(
                  "menu-panel absolute top-full z-40 rounded-b-lg border border-border bg-background p-5 shadow-raised",
                  wide ? "inset-x-0 mx-auto max-w-6xl" : "left-0 w-64",
                )}
              >
                <div className={cn(wide && "grid grid-cols-4 gap-6")}>
                  {menu.groups.map((group, i) => (
                    <div key={group.label ?? i}>
                      {group.label && (
                        <p className="mb-2 px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{group.label}</p>
                      )}
                      <ul>
                        {group.links.map((link) => (
                          <li key={link.path}>
                            <Link href={link.path} onClick={() => setOpen(null)} className="block rounded-md px-2 py-1.5 text-sm hover:bg-accent-subtle hover:text-primary">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link href={menu.path} onClick={() => setOpen(null)} className="mt-3 block border-t border-border px-2 pt-3 text-sm font-semibold text-primary">
                  View all {menu.label.toLowerCase()}
                </Link>
              </div>
            </li>
          );
        })}
        {links.map((link) => (
          <li key={link.path}>
            <Link href={link.path} className="rounded-md px-2.5 py-2 text-sm font-medium hover:bg-muted hover:text-primary">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

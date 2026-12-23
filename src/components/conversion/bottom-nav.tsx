"use client";

import { ClipboardCheck, House, MessageCircle, Phone, Wrench, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const item =
  "group relative flex min-h-16 flex-1 flex-col items-center justify-center gap-1 text-[0.7rem] font-semibold text-muted-foreground transition active:scale-95 aria-[current=page]:text-primary";

function Tab({ href, icon: Icon, label, active }: { href: string; icon: LucideIcon; label: string; active: boolean }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={item}>
      <span aria-hidden className="absolute top-0 h-0.5 w-8 scale-x-0 rounded-full bg-primary transition-transform group-aria-[current=page]:scale-x-100" />
      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
      {label}
    </Link>
  );
}

/** Slides away while reading down the page and returns on the way up or at either end. */
export function BottomNav({ phone, whatsapp }: { phone?: string; whatsapp?: string | null }) {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      const nearEnd = y + innerHeight >= document.documentElement.scrollHeight - 120;
      if (Math.abs(y - last) < 8 && !nearEnd) return;
      setHidden(y > last && y > 240 && !nearEnd);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Quick actions"
      onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 bottom-0 z-30 rounded-t-2xl border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgb(14_27_54/0.1)] backdrop-blur transition-transform duration-300 lg:hidden ${hidden ? "translate-y-[calc(100%+1.5rem)]" : ""}`}
    >
      <div className="mx-auto flex max-w-lg items-stretch">
        <Tab href="/" icon={House} label="Home" active={path === "/"} />
        <Tab href="/services/" icon={Wrench} label="Services" active={path.startsWith("/services/")} />
        <Link href="/free-ecommerce-seo-audit/" aria-current={path === "/free-ecommerce-seo-audit/" ? "page" : undefined} className={`${item} justify-end pb-2 text-primary`}>
          <span className="absolute -top-5 flex size-13 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-raised">
            <ClipboardCheck aria-hidden className="size-5" />
          </span>
          Free Audit
        </Link>
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener" className={item}>
            <MessageCircle aria-hidden className="size-5 text-success" strokeWidth={1.75} />
            WhatsApp
          </a>
        )}
        {phone && (
          <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className={item}>
            <Phone aria-hidden className="size-5" strokeWidth={1.75} />
            Call
          </a>
        )}
      </div>
    </nav>
  );
}

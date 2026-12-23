import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { IconTile } from "@/components/ui/icon";

export function IconCard({
  icon, title, text, href, linkLabel = "Learn more",
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
}) {
  const body = (
    <>
      <IconTile icon={icon} />
      <h3 className="text-base font-bold">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
      {href && (
        <span className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
          {linkLabel}
          <span className="sr-only"> about {title}</span>
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      )}
    </>
  );
  const card = "card-line flex h-full flex-col gap-3 rounded-lg border border-border bg-background p-6 shadow-card";

  return href ? (
    <Link href={href} className={`${card} group transition duration-300 motion-safe:hover:-translate-y-1.5 hover:border-input hover:shadow-raised`}>
      {body}
    </Link>
  ) : (
    <div className={card}>{body}</div>
  );
}

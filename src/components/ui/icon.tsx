import type { LucideIcon } from "lucide-react";

/** One icon treatment across the site. */
export function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent-subtle text-primary transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
    </span>
  );
}

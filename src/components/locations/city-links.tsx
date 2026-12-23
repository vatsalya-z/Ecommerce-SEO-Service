import { MapPin } from "lucide-react";
import Link from "next/link";

export function CityLinks({ items }: { items: { path: string; title: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((item) => (
        <li key={item.path}>
          <Link href={item.path} className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium hover:border-primary hover:text-primary">
            <MapPin aria-hidden className="size-4 text-primary" strokeWidth={1.75} />
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

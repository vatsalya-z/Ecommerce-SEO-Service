import type { LucideIcon } from "lucide-react";
import Image from "next/image";

import { imageAssets } from "@/content/images";
import { cn } from "@/lib/utils";

/**
 * Shows the photograph once it exists (status "ready" in content/images).
 * Until then, a quiet branded panel holds the same space, so nothing shifts later.
 */
export function Media({
  id, icon: Icon, className, sizes = "(min-width: 1024px) 33vw, 100vw", priority,
}: {
  id: string;
  icon: LucideIcon;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const image = imageAssets.find((item) => item.id === id);
  const frame = cn("relative aspect-3/2 overflow-hidden", className);

  if (image?.status === "ready") {
    return (
      <div className={frame}>
        <Image
          src={image.src} alt={image.alt} fill sizes={sizes} preload={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }
  return (
    <div aria-hidden className={cn(frame, "flex items-center justify-center bg-linear-to-br from-accent-subtle to-muted")}>
      <Icon className="size-10 text-deep/60 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.25} />
    </div>
  );
}

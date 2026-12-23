import type { LucideIcon } from "lucide-react";
import Image from "next/image";

import { imageAssets } from "@/content/images";
import { cn } from "@/lib/utils";

/**
 * Shows the photograph once its file exists (see content/images).
 * Until then, a quiet branded panel holds the same space, so nothing shifts later.
 */
export function Media({
  id, icon: Icon, optional, className, sizes = "(min-width: 1024px) 33vw, 100vw", priority,
}: {
  id: string;
  icon?: LucideIcon;
  /** Render nothing, not a placeholder, while the picture is missing. */
  optional?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const image = imageAssets.find((item) => item.id === id);
  const frame = cn("relative aspect-3/2 overflow-hidden", className);

  if (image?.src) {
    return (
      <div className={frame}>
        <Image
          src={image.src} alt={image.alt} fill sizes={sizes} preload={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }
  if (optional || !Icon) return null;
  return (
    <div aria-hidden className={cn(frame, "flex items-center justify-center bg-linear-to-br from-accent-subtle to-muted")}>
      <Icon className="size-10 text-deep/60 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.25} />
    </div>
  );
}

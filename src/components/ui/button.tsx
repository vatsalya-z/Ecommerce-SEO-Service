import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-center text-sm font-semibold transition-all duration-200 active:scale-[0.98] motion-safe:hover:-translate-y-0.5 [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "btn-shine bg-primary text-primary-foreground shadow-card hover:bg-primary-hover hover:shadow-raised",
        outline: "border border-input bg-background text-foreground hover:border-primary hover:text-primary",
      },
      size: { default: "min-h-12 px-6 py-3", sm: "min-h-10 px-4 py-2" },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export function Button({
  className, variant, size, ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

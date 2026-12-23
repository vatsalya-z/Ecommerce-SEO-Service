import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Register the custom type scale so `text-h2` is not mistaken for a text colour.
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["display", "h1", "h2", "h3"] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

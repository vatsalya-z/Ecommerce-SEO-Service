import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Ecommerce SEO Service, home">
      <svg aria-hidden viewBox="0 0 32 32" className="size-8 sm:size-9">
        <rect width="32" height="32" rx="7" className="fill-deep" />
        <path d="M7 22l6-6 4 4 8-9" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19 11h6v6" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-heading leading-none font-bold text-deep">
        <span className="block text-sm sm:text-base">Ecommerce</span>
        <span className="block text-xs font-semibold text-primary">SEO Service</span>
      </span>
    </Link>
  );
}

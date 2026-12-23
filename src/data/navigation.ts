export const primaryNav = [
  { label: "Services", path: "/services/" },
  { label: "Platforms", path: "/platforms/" },
  { label: "Industries", path: "/industries/" },
  { label: "Pricing", path: "/pricing/" },
  { label: "Resources", path: "/resources/" },
  { label: "About", path: "/about/" },
  { label: "Contact", path: "/contact/" },
] as const;

export const footerNav = [
  {
    heading: "Company",
    paths: ["/about/", "/our-process/", "/pricing/", "/case-studies/", "/testimonials/", "/contact/"],
  },
  {
    heading: "Explore",
    paths: ["/services/", "/platforms/", "/industries/", "/locations/", "/free-seo-audit/"],
  },
  {
    heading: "Resources",
    paths: ["/resources/", "/blog/", "/guides/", "/resources/checklists/", "/resources/tools/", "/glossary/", "/faqs/"],
  },
  { heading: "Legal", paths: ["/privacy-policy/", "/terms-and-conditions/"] },
] as const;

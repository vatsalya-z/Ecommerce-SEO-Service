export interface NavLink {
  label: string;
  path: string;
}
export interface NavMenu {
  label: string;
  path: string;
  groups: { label?: string; links: NavLink[] }[];
}

export const platformMenu: NavLink[] = [
  { label: "Shopify SEO", path: "/platforms/shopify-seo/" },
  { label: "WooCommerce SEO", path: "/platforms/woocommerce-seo/" },
  { label: "Magento SEO", path: "/platforms/magento-seo/" },
  { label: "BigCommerce SEO", path: "/platforms/bigcommerce-seo/" },
  { label: "Custom Ecommerce SEO", path: "/platforms/custom-ecommerce-seo/" },
];

export const industryMenu: NavLink[] = [
  { label: "Fashion", path: "/industries/fashion-ecommerce-seo/" },
  { label: "Beauty", path: "/industries/beauty-ecommerce-seo/" },
  { label: "Electronics", path: "/industries/electronics-ecommerce-seo/" },
  { label: "Jewellery", path: "/industries/jewellery-ecommerce-seo/" },
  { label: "Furniture", path: "/industries/furniture-ecommerce-seo/" },
  { label: "Home Decor", path: "/industries/home-decor-ecommerce-seo/" },
  { label: "Grocery", path: "/industries/grocery-ecommerce-seo/" },
  { label: "Health and Wellness", path: "/industries/health-wellness-ecommerce-seo/" },
];

export const resourceMenu: NavLink[] = [
  { label: "Blog", path: "/blog/" },
  { label: "Guides", path: "/guides/" },
  { label: "Case Studies", path: "/case-studies/" },
  { label: "SEO Checklists", path: "/resources/checklists/" },
  { label: "Glossary", path: "/glossary/" },
  { label: "FAQs", path: "/faqs/" },
];

export const topLinks: NavLink[] = [
  { label: "Pricing", path: "/pricing/" },
  { label: "About", path: "/about/" },
  { label: "Contact", path: "/contact/" },
];

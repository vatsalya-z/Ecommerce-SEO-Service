import { existsSync } from "node:fs";
import path from "node:path";

import { articleBriefs } from "@/content/blogs/backlog";
import { guides } from "@/content/guides";
import { platforms } from "@/content/platforms";
import { services } from "@/content/services";

/**
 * Photography for the site. A picture appears as soon as a file with the right name is
 * saved under public/ (any of the extensions below) and the site is rebuilt.
 * Prompts for every slot: docs/image-prompts.md (`npm run reports`).
 * Server-only: this reads the disk.
 */
export interface ImageAsset {
  id: string;
  /** Path under public/ without the extension. */
  file: `/images/${string}`;
  /** Set once the file exists. */
  src?: string;
  alt: string;
  prompt: string;
  width: number;
  height: number;
}

export const imageExtensions = ["avif", "webp", "jpg", "jpeg", "png"];

const asset = (id: string, folder: string, name: string, alt: string, prompt: string): ImageAsset => {
  const file = `/images/${folder}/${name}` as const;
  const extension = imageExtensions.find((ext) => existsSync(path.join(process.cwd(), "public", `${file}.${ext}`)));
  return { id, file, alt, prompt, src: extension && `${file}.${extension}`, width: 1600, height: 1067 };
};

const guidePrompts: Record<string, string> = {
  "shopify-seo-checklist": "A store owner ticking a printed checklist beside a laptop showing a generic online shop grid, small home studio with parcels",
  "woocommerce-technical-seo-checklist": "A developer's hands at a laptop with code on a softly blurred screen, notebook with a handwritten checklist on a wooden desk",
  "ecommerce-migration-checklist": "Two colleagues mapping page addresses with sticky notes and arrows on a glass wall before a website move",
  "product-page-checklist": "A ceramic mug on a small photo sweep being photographed, a laptop beside it showing a blurred product page",
  "category-page-seo-checklist": "Rows of neatly arranged unbranded shoes on shelves while a merchandiser groups them with a tablet in hand",
  "ecommerce-schema-guide": "Close view of a product with a blank price tag next to a notebook sketching a tree diagram of product details",
  "product-page-seo-guide": "A copywriter writing a product description while examining the fabric of a folded kurta on the desk",
  "ecommerce-technical-seo-checks": "An engineer reviewing blurred performance graphs on a large monitor in a calm office",
  "shopify-seo-basics": "A first-time Indian store owner setting up an online shop on a laptop at a kitchen table with sample products",
  "ecommerce-organic-growth-plan": "A small team planning a quarter on a whiteboard calendar with coloured cards, daylight office",
  "ai-search-for-online-stores": "A shopper at home asking a question on a phone, screen softly blurred, shopping bags on the sofa",
  "google-merchant-center-feed-guide": "A warehouse worker scanning a barcode on a carton while a laptop shows a blurred product spreadsheet",
};

const platformPrompts: Record<string, string> = {
  "shopify-seo": "A D2C founder arranging candles next to a laptop showing a blurred storefront, bright studio",
  "woocommerce-seo": "A shop owner and a developer looking at one laptop in a small office with stock shelves behind",
  "magento-seo": "A catalogue manager with two monitors of blurred product tables in front of a large warehouse window",
  "bigcommerce-seo": "A merchandising team reviewing product samples around a table with a tablet",
  "wix-ecommerce-seo": "A craftsperson photographing handmade jewellery with a phone for their small online shop",
  "custom-ecommerce-seo": "Two software developers discussing an architecture sketch on a whiteboard",
  "headless-commerce-seo": "A developer at a laptop beside a phone and tablet showing the same blurred storefront layout",
};

export const imageAssets: ImageAsset[] = [
  asset("home-hero", "home", "ecommerce-team-reviewing-store-performance", "Ecommerce team reviewing online store performance on a laptop",
    "Two Indian ecommerce professionals reviewing a laptop in a bright office with product samples on the desk, 35mm, shallow depth of field"),
  asset("about", "company", "seo-strategists-planning-session", "SEO strategists planning site structure at a whiteboard",
    "Small team planning with sticky notes on a glass wall in a daylit studio office, candid corporate photography"),
  asset("process", "company", "store-audit-working-session", "Specialist auditing an online store on two monitors",
    "Over-the-shoulder view of a specialist at a two-monitor desk, soft window light, screens out of focus"),
  asset("audit", "company", "store-owner-preparing-orders", "Store owner packing orders next to a laptop",
    "D2C store owner packing parcels in a small warehouse with a laptop nearby, warm natural light"),
  asset("contact", "company", "consultation-call", "Consultant on a video call with a client",
    "Consultant with headset in a quiet meeting room, friendly expression, 50mm portrait"),
  ...services.map((service) =>
    asset(`service-${service.slug}`, "services", service.slug, service.detail.photo.alt, service.detail.photo.prompt),
  ),
  ...guides.map((guide) =>
    asset(`guide-${guide.slug}`, "guides", guide.slug, `Photograph illustrating the ${guide.title}`, guidePrompts[guide.slug] ?? guide.title),
  ),
  ...platforms.map((page) =>
    asset(`platform-${page.slug}`, "platforms", page.slug, `Online store team working on ${page.title}`, platformPrompts[page.slug] ?? page.title),
  ),
  ...articleBriefs.map((brief) =>
    asset(`blog-${brief.slug}`, "blog", brief.slug, brief.coverImage.alt, brief.coverImage.prompt.replace(/^Photorealistic commercial photograph: | Clean light aesthetic, no text, no logos\./g, "")),
  ),
  asset("industry-home-decor", "industries", "home-decor-styled-shelf", "Styled shelf with vases, cushions and lamps",
    "Ceramic vases, cushions and a table lamp styled in a bright Indian living room"),
  asset("industry-grocery", "industries", "grocery-order-packing", "Fresh groceries being packed for delivery",
    "Vegetables, pulses and jars being packed into a paper delivery bag, natural daylight"),
  asset("industry-health-wellness", "industries", "wellness-products-counter", "Unbranded wellness products on a bright counter",
    "Unlabelled supplement jars, herbs and a glass of water on a white kitchen counter"),
  asset("industry-sports", "industries", "sports-equipment-flatlay", "Sports equipment arranged on a studio floor",
    "Yoga mat, dumbbells and running accessories in a neat studio flat lay"),
  asset("industry-baby-products", "industries", "baby-products-soft-light", "Baby clothing and accessories in soft light",
    "Folded baby garments and wooden toys on a light surface, soft window light, no children"),
  asset("industry-food-beverage", "industries", "packaged-food-still-life", "Unbranded food and drink packaging with ingredients",
    "Unlabelled pouches and bottles beside fresh ingredients, commercial food photography"),
  asset("industry-footwear", "industries", "footwear-studio-lineup", "Unbranded shoes lined up in a photo studio",
    "Row of unbranded sneakers and leather shoes on a light grey sweep, studio lighting"),
  asset("industry-fashion", "industries", "apparel-product-photography", "Apparel arranged for product photography",
    "Folded and hanging garments in a white photo studio with softboxes, accurate fabric texture"),
  asset("industry-beauty", "industries", "skincare-product-still-life", "Unbranded skincare bottles on a stone surface",
    "Unlabelled skincare bottles and jars on pale stone, side window light, soft shadows"),
  asset("industry-electronics", "industries", "electronics-product-bench", "Headphones and devices laid out for listing photos",
    "Unbranded headphones and gadgets on a light grey sweep, crisp studio lighting"),
  asset("industry-jewellery", "industries", "gold-jewellery-macro", "Close-up of gold jewellery on linen",
    "Macro of gold earrings and a necklace on ivory linen, diffused light, realistic reflections"),
  asset("industry-furniture", "industries", "furniture-showroom-interior", "Wooden furniture in a sunlit interior",
    "Solid wood chair and table in a bright living room, architectural photography"),
];

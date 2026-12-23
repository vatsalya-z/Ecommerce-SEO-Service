import { guides } from "@/content/guides";
import { services } from "@/content/services";

/**
 * Art direction for photography still to be generated or shot. Save each file at
 * `src` (under public/), then set status to "ready". Nothing references a pending image.
 * Every prompt implies: photorealistic, natural light, no text, logos or watermarks.
 */
export interface ImageAsset {
  id: string;
  src: `/images/${string}.${"avif" | "webp"}`;
  alt: string;
  prompt: string;
  width: number;
  height: number;
  status: "pending" | "ready";
}

const asset = (id: string, folder: string, file: string, alt: string, prompt: string): ImageAsset => ({
  id, alt, prompt,
  src: `/images/${folder}/${file}.avif`,
  width: 1600,
  height: 1067,
  status: "pending",
});

export const imageAssets: ImageAsset[] = [
  ...services.map((service) =>
    asset(`service-${service.slug}`, "services", service.slug, service.detail.photo.alt, service.detail.photo.prompt),
  ),
  ...guides.map((guide) =>
    asset(`guide-${guide.slug}`, "blog", guide.slug, `Cover image for ${guide.title}`, `Editorial product photography illustrating ${guide.category.toLowerCase()} for an online store, ${guide.slug.replaceAll("-", " ")}`),
  ),
  asset("industry-home-decor", "industries", "home-decor-styled-shelf", "Styled shelf with vases, cushions and lamps",
    "Ceramic vases, cushions and a table lamp styled in a bright Indian living room"),
  asset("industry-grocery", "industries", "grocery-order-packing", "Fresh groceries being packed for delivery",
    "Vegetables, pulses and jars being packed into a paper delivery bag, natural daylight"),
  asset("industry-health", "industries", "wellness-products-counter", "Unbranded wellness products on a bright counter",
    "Unlabelled supplement jars, herbs and a glass of water on a white kitchen counter"),
  asset("industry-sports", "industries", "sports-equipment-flatlay", "Sports equipment arranged on a studio floor",
    "Yoga mat, dumbbells and running accessories in a neat studio flat lay"),
  asset("industry-baby", "industries", "baby-products-soft-light", "Baby clothing and accessories in soft light",
    "Folded baby garments and wooden toys on a light surface, soft window light, no children"),
  asset("industry-food", "industries", "packaged-food-still-life", "Unbranded food and drink packaging with ingredients",
    "Unlabelled pouches and bottles beside fresh ingredients, commercial food photography"),
  asset("industry-footwear", "industries", "footwear-studio-lineup", "Unbranded shoes lined up in a photo studio",
    "Row of unbranded sneakers and leather shoes on a light grey sweep, studio lighting"),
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

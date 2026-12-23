import type { Region } from "@/types/content";

const byRegion: Record<Region, string[]> = {
  North: ["chandigarh", "delhi", "haryana", "himachal-pradesh", "jammu-and-kashmir", "ladakh", "punjab", "rajasthan", "uttarakhand"],
  South: ["andaman-and-nicobar-islands", "andhra-pradesh", "karnataka", "kerala", "lakshadweep", "puducherry", "tamil-nadu", "telangana"],
  East: ["bihar", "jharkhand", "odisha", "west-bengal"],
  West: ["dadra-and-nagar-haveli-and-daman-and-diu", "goa", "gujarat", "maharashtra"],
  Central: ["chhattisgarh", "madhya-pradesh", "uttar-pradesh"],
  Northeast: ["arunachal-pradesh", "assam", "manipur", "meghalaya", "mizoram", "nagaland", "sikkim", "tripura"],
};

export const regions = Object.keys(byRegion) as Region[];

export function regionOf(stateSlug: string): Region {
  const region = regions.find((name) => byRegion[name].includes(stateSlug));
  if (!region) throw new Error(`No region for state ${stateSlug}`);
  return region;
}

/** Commercial overlaps. Cities here share a market, so each page needs a distinct reason. */
export const metroAreas: Record<string, string[]> = {
  "Delhi NCR": ["delhi", "noida", "gurugram", "ghaziabad", "faridabad"],
  "Mumbai Metropolitan Region": ["mumbai", "thane", "navi-mumbai"],
};

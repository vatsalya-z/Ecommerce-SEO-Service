/**
 * Builds src/data/cities-geonames.json from a GeoNames dump (CC BY 4.0).
 *
 *   npx tsx scripts/import-geonames.ts path/to/cities15000.txt
 *
 * The output reserves city records only. It never creates or publishes a page.
 */
import { readFileSync, writeFileSync } from "node:fs";

import { citiesByState } from "@/data/cities";

const MIN_POPULATION = 50_000; // selection cut-off only; population is not stored or shown
const SAME_PLACE_KM = 6;
const SUBURB_KM = 15;
const SUBURB_RATIO = 3;

/** GeoNames first-level codes. Delhi (07) and Chandigarh (05) are already records themselves. */
const stateByCode: Record<string, string> = {
  "01": "andaman-and-nicobar-islands", "02": "andhra-pradesh", "03": "assam", "09": "gujarat", "10": "haryana",
  "11": "himachal-pradesh", "12": "jammu-and-kashmir", "13": "kerala", "16": "maharashtra", "17": "manipur",
  "18": "meghalaya", "19": "karnataka", "20": "nagaland", "21": "odisha", "22": "puducherry", "23": "punjab",
  "24": "rajasthan", "25": "tamil-nadu", "26": "tripura", "28": "west-bengal", "29": "sikkim",
  "30": "arunachal-pradesh", "31": "mizoram", "33": "goa", "34": "bihar", "35": "madhya-pradesh",
  "36": "uttar-pradesh", "37": "chhattisgarh", "38": "jharkhand", "39": "uttarakhand", "40": "telangana",
  "41": "ladakh", "52": "dadra-and-nagar-haveli-and-daman-and-diu",
};
/** Listed separately by GeoNames but part of a city already on file. */
const partOfAnother = new Set(["Kharghar"]); // Navi Mumbai

const settlementCodes = new Set(["PPL", "PPLA", "PPLA2", "PPLA3", "PPLC"]); // no neighbourhoods or abandoned places

const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const file = process.argv[2];
if (!file) throw new Error("Pass the path to cities15000.txt");

const rows = readFileSync(file, "utf8")
  .split("\n")
  .map((line) => line.split("\t"))
  .filter((f) => f[8] === "IN" && settlementCodes.has(f[7]!) && stateByCode[f[10]!])
  .map((f) => ({
    id: Number(f[0]), name: f[2]!, names: new Set([f[1]!, f[2]!, ...f[3]!.split(",")].map(slugify).filter(Boolean)),
    lat: Number(f[4]), lon: Number(f[5]), code: f[7]!, state: stateByCode[f[10]!]!, population: Number(f[14]),
  }))
  .sort((a, b) => b.population - a.population || a.id - b.id);
type Row = (typeof rows)[number];

function km(a: Row, b: Row) {
  const rad = Math.PI / 180;
  const x = (b.lon - a.lon) * rad * Math.cos(((a.lat + b.lat) / 2) * rad);
  return 6371 * Math.hypot(x, (b.lat - a.lat) * rad);
}

// Cities already on the hand-kept list are never imported again.
const kept: Row[] = [];
const known = new Set<Row>();
const unmatched: string[] = [];
for (const [state, names] of Object.entries(citiesByState)) {
  for (const name of names) {
    const inState = rows.filter((r) => r.state === state);
    const match = inState.find((r) => slugify(r.name) === slugify(name)) ?? inState.find((r) => r.names.has(slugify(name)));
    if (match) {
      known.add(match);
      kept.push(match);
    } else unmatched.push(`${name}, ${state}`);
  }
}

const covered = new Set(Object.keys(citiesByState));
const imported: Row[] = [];
const excluded = { existing: known.size, overlap: 0 };
for (const row of rows) {
  if (known.has(row) || partOfAnother.has(row.name)) continue;
  // A state with nothing on file gets its largest town even below the cut-off.
  const firstInState = !covered.has(row.state);
  if (row.population < MIN_POPULATION && !firstInState) continue;
  const overlaps = kept.some((other) => {
    const distance = km(row, other);
    return distance < SAME_PLACE_KM || (distance < SUBURB_KM && other.population >= row.population * SUBURB_RATIO);
  });
  const sameName = kept.some((other) => other.state === row.state && row.names.has(slugify(other.name)) && km(row, other) < 40);
  if (overlaps || sameName) {
    excluded.overlap += 1;
    continue;
  }
  covered.add(row.state);
  kept.push(row);
  imported.push(row);
}

const output = imported
  .map((r) => ({ name: r.name, state: r.state, geonameId: r.id, featureCode: r.code }))
  .sort((a, b) => a.state.localeCompare(b.state) || a.name.localeCompare(b.name));
writeFileSync("src/data/cities-geonames.json", `[\n${output.map((o) => `  ${JSON.stringify(o)}`).join(",\n")}\n]\n`);

console.log({ imported: output.length, ...excluded, unmatched });

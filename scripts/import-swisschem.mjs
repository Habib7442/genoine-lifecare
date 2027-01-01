/**
 * Import the SwisscheM ranges (scripts/data/swisschem-*.mjs) into Sanity.
 *
 *   pnpm import:swisschem           dry run: validate and list what would be created
 *   pnpm import:swisschem --write   create anything that doesn't exist yet
 *
 * Never overwrites: existing documents (by fixed _id) are left as they are in Studio.
 * Needs SANITY_API_WRITE_TOKEN in .env.local.
 */
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";

import { createClient } from "@sanity/client";

import * as capsules from "./data/swisschem-capsules.mjs";
import * as drySyrups from "./data/swisschem-dry-syrups.mjs";
import * as syrups from "./data/swisschem-syrups.mjs";
import * as tablets1 from "./data/swisschem-tablets-1.mjs";
import * as tablets2 from "./data/swisschem-tablets-2.mjs";
import * as tablets3 from "./data/swisschem-tablets-3.mjs";

process.loadEnvFile(".env.local");

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset, SANITY_API_WRITE_TOKEN: token } =
  process.env;
if (!projectId || !dataset || !token) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET or SANITY_API_WRITE_TOKEN in .env.local");
  process.exit(1);
}

// Add new ranges at the end: a product's position sets its `order` in Studio.
const RANGES = [capsules, drySyrups, syrups, tablets1, tablets2, tablets3];
const { MARKETED_BY } = capsules;
const NEW_AREAS = RANGES.flatMap((range) => range.NEW_AREAS ?? []);
const NEW_CATEGORIES = RANGES.flatMap((range) => range.NEW_CATEGORIES ?? []);
const PRODUCTS = RANGES.flatMap((range) => range.PRODUCTS);

const write = process.argv.includes("--write");
const client = createClient({ projectId, dataset, token, apiVersion: "2024-10-01", useCdn: false, perspective: "raw" });

const FORM_CATEGORY = { Capsule: "capsules", Softgel: "softgels", "Sachet/Powder": "sachets", Tablet: "tablets", Syrup: "syrups", Suspension: "syrups", Drops: "oral-drops" };
const FIRST_ORDER = 10;

const slug = (current) => ({ _type: "slug", current });
const ref = (_ref) => ({ _type: "reference", _ref });
const imagePath = (product) => `scripts/data/swisschem-images/${product.slug}.webp`;
const baseId = (product) => `product-${product.slug}`;
const docId = (product) => (product.draft ? `drafts.${baseId(product)}` : baseId(product));

/* -------------------------------- validate -------------------------------- */

const existing = await client.fetch(`{
  "areas": *[_type == "therapeuticArea"].slug.current,
  "categories": *[_type == "category"].slug.current,
  "products": *[_type == "product"]{ _id, "slug": slug.current }
}`);
const areas = new Set([...existing.areas, ...NEW_AREAS.map((a) => a.slug)]);
const categories = new Set([...existing.categories, ...NEW_CATEGORIES.map((c) => c.slug)]);
const existingIds = new Set(existing.products.map((p) => p._id));
const isImported = (product) => existingIds.has(baseId(product)) || existingIds.has(`drafts.${baseId(product)}`);

const problems = [];
const seen = new Set();
for (const product of PRODUCTS) {
  const fail = (message) => problems.push(`${product.slug}: ${message}`);
  if (seen.has(product.slug)) fail("duplicate slug");
  seen.add(product.slug);
  if (!product.name) fail("no name");
  if (!product.composition && !product.draft) fail("no composition");
  if (!FORM_CATEGORY[product.form]) fail(`unknown form ${product.form}`);
  if (!areas.has(product.area)) fail(`unknown area ${product.area}`);
  if (!categories.has(product.category ?? FORM_CATEGORY[product.form])) fail("unknown category");
  if (product.photo && !existsSync(imagePath(product))) fail("photo missing");
  if (/\b(mrp|rs\.?|₹|price)\b/i.test(JSON.stringify(product))) fail("mentions a price");
  const clash = existing.products.find((p) => p.slug === product.slug && p._id.replace(/^drafts\./, "") !== baseId(product));
  if (clash) fail(`slug already used by ${clash._id}`);
}
if (problems.length) {
  console.error(`Nothing written. Problems:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}

const todo = PRODUCTS.map((product, index) => ({ product, order: FIRST_ORDER + index })).filter(({ product }) => !isImported(product));
console.log(
  `${PRODUCTS.length} products valid (${PRODUCTS.filter((p) => p.photo).length} with photo). ` +
    `${todo.length} to create, ${PRODUCTS.length - todo.length} already in Sanity.`,
);
if (!write) {
  for (const { product } of todo) console.log(`  ${docId(product)}  ${product.composition ?? "(no composition: draft)"}`);
  console.log("Dry run. Add --write to create them.");
  process.exit(0);
}

/* ---------------------------------- write --------------------------------- */

async function uploadPhoto(product) {
  const file = imagePath(product);
  const asset = await client.assets.upload("image", createReadStream(file), { filename: path.basename(file) });
  const kind = { Softgel: "softgel capsules", Capsule: "capsules", Tablet: "tablets", "Sachet/Powder": "sachets", Syrup: "syrup", Suspension: "oral suspension", Drops: "oral drops" }[product.form];
  const name = product.name.replace(/ (Sachet|Dry Syrup|Syrup|Suspension|Tablet)$/, "");
  return [{ _key: "pack", _type: "image", asset: ref(asset._id), alt: `${name} ${kind} pack` }];
}

async function toDocument({ product, order }) {
  return {
    _id: docId(product),
    _type: "product",
    name: product.name,
    slug: slug(product.slug),
    composition: product.composition,
    strength: product.strength,
    dosageForm: product.form,
    packSize: product.pack,
    marketedBy: MARKETED_BY,
    category: ref(`category-${product.category ?? FORM_CATEGORY[product.form]}`),
    therapeuticArea: ref(`therapeuticArea-${product.area}`),
    shortDescription: product.shortDescription,
    indications: product.indications,
    directions: product.directions,
    sideEffects: product.sideEffects,
    precautions: product.precautions,
    storage: product.storage,
    images: product.photo ? await uploadPhoto(product) : undefined,
    isFeatured: false,
    isNewLaunch: false,
    order,
  };
}

// Photos upload a few at a time; documents are then created in one all-or-nothing transaction.
const docs = [];
for (let i = 0; i < todo.length; i += 5) docs.push(...(await Promise.all(todo.slice(i, i + 5).map(toDocument))));

const tx = client.transaction();
for (const { slug: s, ...area } of NEW_AREAS) {
  tx.createIfNotExists({ _id: `therapeuticArea-${s}`, _type: "therapeuticArea", ...area, slug: slug(s) });
}
for (const { slug: s, ...category } of NEW_CATEGORIES) {
  tx.createIfNotExists({ _id: `category-${s}`, _type: "category", ...category, slug: slug(s) });
}
for (const doc of docs) tx.createIfNotExists(doc);
await tx.commit();
console.log(`Done: ${docs.length} products created.`);

# 11 — Import the SwisscheM capsule range

## Goal

Add every product from https://www.swisschem.in/product-category/capsule/ to Sanity, with the details from each product's own page, so they appear on the site.

## Read and inspected

- All 57 product pages in the category, their structured data (WooCommerce API), 37 pack photos and 12 brochure pages.
- `AGENTS.md`, `PRD.md`, the product schema, queries, `catalogue.ts`, product page, `seo.ts`, seed scripts, and the current dataset (4 products, 9 therapeutic areas, 4 categories).

## Findings

- **57 listings = 52 products.** Five are listed twice: Rozve-DSR, Svanzole-DSR, Swissgest-200, Rosefe-Forte, Swissvit 9G.
- **34 products have a pack photo; 18 have none.**
- **23 products have usable page text.** For 7 more, a brochure page gives indications. The other 22 have only name, composition and pack.
- **Two are not capsules:** Zimnex-OF (tablets on the pack) and Ostovin-D3 Sachet (granules).
- **Some source data is wrong** (see "Needs confirmation").

## Decisions

1. **Existing products are not touched.** New documents use fixed ids (`product-<slug>`) and `createIfNotExists`, so re-running is safe and never overwrites Studio edits.
2. **Pack photo or brochure wins** over the website listing for names, form and composition.
3. **A doubtful strength is left out, never guessed.** The ingredient is still listed.
4. **No prices.** The source's Price field is ignored. Any MRP readable in a pack photo is cropped or covered before upload.
5. **Plain facts only.** Text is rewritten briefly, not copied. Left out: benefit claims (cancer, depression, heart disease, "boosts immunity", "safe", "highly effective"), company advertising and FAQs.
6. **No invented medical text.** Where the source has no usable text, those sections stay empty and hidden.
7. **Mebalmin-Forte:** its page text and one photo are for the *injection*, so neither is used.
8. **Brand is stated honestly.** The packs say SwisscheM, but our structured data currently names Genoine as brand and manufacturer of every product. A new "Marketed by" field fixes this.
9. **New therapeutic area: "Anti-infectives"** (6 antibiotics/antifungals fit no existing area). It has no icon yet, so its tile shows text only, and the home grid goes from 9 to 10 tiles.
10. **New category: "Sachets".**
11. **Not featured on the home page.** Tick "Featured" in Studio for the ones wanted.
12. **Swissvit-12G is saved as a draft**, because the source never says what it contains.

## Files to change

| File | Change |
|---|---|
| `src/sanity/schemas/product.ts` | Optional fields: `marketedBy` (string), `directions`, `sideEffects`, `precautions` (string lists), `storage` (text) |
| `src/sanity/queries.ts`, `src/sanity/lib/catalogue.ts`, `src/components/product/types.ts` | Fetch and type the new fields |
| `src/app/(site)/(pages)/products/[slug]/page.tsx` | Show the new fields |
| `src/lib/seo.ts` | Use `marketedBy` as the brand when set, and omit `manufacturer` for those products |
| `scripts/data/swisschem-capsules.mjs` | The 52 products (new) |
| `scripts/import-swisschem.mjs` | Import script (new), run as `pnpm import:swisschem` |
| `package.json`, `AGENTS.md` | Script entry; document the fields, script, area and category |

## Implementation requirements

**Script:** prints a dry run by default and writes only with `--write`. Validates every product (required fields, known form, area and category, unique slug) before writing anything. Uploads photos with alt text.

**Product page (same style as Indications / Usage note):**

- "Marketed by" is a row in the facts table.
- "Directions", "Side effects", "Precautions" and "Storage" follow Indications as headings with bulleted lists or a paragraph, in the right column.
- `font-heading text-lg` headings, `mt-8` spacing, `text-foreground/85` text, `marker:text-primary` bullets. No new colours.
- Empty sections are hidden. Same single column at 360px and 768px; right-hand column from 1024px, including 1280px+.
- No new interactive elements, so no new hover, focus or loading states.

## Products

Form: C = Capsule, S = Softgel. Photo: ✓ or –. Text: P = product page, B = brochure, – = none.

### Gastro (11)

| Name | Composition | Form | Pack | Photo | Text |
|---|---|---|---|---|---|
| Svanzole-DSR | Pantoprazole Sodium 40 mg (enteric coated) + Domperidone 30 mg (SR) | C | 10x10, 10x15 | ✓ | P |
| Svanzole-LSR | Pantoprazole 40 mg (enteric coated) + Levosulpiride 75 mg (SR) | C | 10x10 | – | – |
| Svanzole-CT | Pantoprazole (enteric coated) + Cinitapride (SR) | C | 10x10 | – | – |
| Seroxe-DSR | Esomeprazole 40 mg (enteric coated) + Domperidone 30 mg (SR) | C | 10x10 | ✓ | P |
| Seroxe-LSR | Esomeprazole 40 mg (enteric coated) + Levosulpiride (SR) | C | 10x10 | – | P |
| Rozve-DSR | Rabeprazole Sodium 20 mg (enteric coated) + Domperidone 30 mg (SR) | C | 10x15 | ✓ | B |
| Rozve-LSR | Rabeprazole Sodium 20 mg + Levosulpiride 75 mg (SR) | C | 10x10 | ✓ | P |
| Rozve-IT | Rabeprazole Sodium 20 mg (enteric coated) + Itopride Hydrochloride 150 mg (SR) | C | 10x10 | – | – |
| Senzyme | Alpha-Galactosidase + Lipase + Alpha-Amylase + Protease + Lactase | C | 10x10 | – | P |
| Frulac | Prebiotic 100 mg + Probiotics 2.5 billion cells with S. boulardii | C | 10x10 | ✓ | – |
| Seclofen-DR | Aceclofenac 100 mg + Drotaverine Hydrochloride 80 mg | C | 10x10 | – | P |

### Pain & Ortho (9)

| Name | Composition | Form | Pack | Photo | Text |
|---|---|---|---|---|---|
| Seclofen-RZ | Rabeprazole 20 mg (enteric coated) + Aceclofenac 200 mg (SR) | C | 10x10 | ✓ | – |
| Swissoxa-200 | Oxaceprol 200 mg | C | 10x1x10 | – | – |
| Eyrica-300 | Pregabalin 300 mg | C | – | – | – |
| Eyrica-M | Pregabalin 75 mg + Methylcobalamin | C | 10x10 | ✓ | P |
| Mebalmin-Forte | Methylcobalamin 1500 mcg + Alpha Lipoic Acid 100 mg + Thiamine Mononitrate 10 mg + Pyridoxine Hydrochloride 3 mg + Folic Acid 1.5 mg | C | 10x10 | ✓ | B |
| Ostovin-CZ | Calcium Carbonate + Calcitriol + Zinc | S | 10x10 | ✓ | B |
| Ostovin-Forte K2 7 | Calcium Carbonate + Calcitriol + Zinc Sulphate + Magnesium Sulphate + Methylcobalamin + Vitamin K2-7 + L-Methyl Folate | S | 10x1x10 | ✓ | – |
| Ostovin-D3 | Cholecalciferol 60,000 IU | S | 10x1x8 | ✓ | – |
| Ostovin-D3 Sachet | Cholecalciferol 60,000 IU granules | Sachet | 20x1 g | ✓ | P |

### Anti-infectives (6, new area)

| Name | Composition | Form | Pack | Photo | Text |
|---|---|---|---|---|---|
| Emicillin-500 | Amoxycillin IP 500 mg | C | 10x2x10 | ✓ | – |
| Emcillin-CLB | Amoxycillin 250 mg + Cloxacillin 250 mg + Lactic Acid Bacillus 60 million spores | C | 10x10 | ✓ | – |
| Doxychem-LB | Doxycycline + Lactic Acid Bacillus | C | 10x10 | ✓ | – |
| Zimnex-OF | Cefixime 200 mg + Ofloxacin 200 mg | Tablet | – | ✓ | P |
| Itrachem 100 | Itraconazole 100 mg | C | 10x1x10 | ✓ | P |
| Itrachem 200 | Itraconazole BP 200 mg | C | 10x1x10 | ✓ | P |

### Gynae (5)

| Name | Composition | Form | Pack | Photo | Text |
|---|---|---|---|---|---|
| Swissgest-100 | Progesterone IP 100 mg | S | 10x10 | ✓ | – |
| Swissgest-200 | Progesterone 200 mg | S | 10x10 | ✓ | P |
| Swissgest-400 SR | Natural Micronised Progesterone 400 mg (SR) | S | 10x1x10 | – | – |
| Clindachem-CL | Clindamycin Phosphate + Clotrimazole (soft gelatin vaginal suppositories) | S | 10x1x7 | ✓ | P |
| Folichem-D | Docosahexaenoic Acid (DHA) + Folic Acid + Vitamin B12 | S | 10x1x10 | – | P |

### Urology (3)

| Name | Composition | Form | Pack | Photo | Text |
|---|---|---|---|---|---|
| Silochem-D8 | Silodosin 8 mg + Dutasteride 0.5 mg | C | 10x10 | – | – |
| Dutechem | Dutasteride IP | S | 3x30 | – | P |
| Novamom Q-10 | Coenzyme Q10 + Lycopene + Omega-3 + EPA + DHA + Vitamins & Minerals | C | 10x1x10 | ✓ | B |

### Respiratory (3)

| Name | Composition | Form | Pack | Photo | Text |
|---|---|---|---|---|---|
| Abrochem-100 | Acebrophylline 100 mg | C | 10x10 | – | P |
| Dxcy-Kuff | Dextromethorphan Hydrobromide + Phenylephrine Hydrochloride + Chlorpheniramine Maleate | S | 10x10 | – | P |
| Vapochem-Ease | Menthol + Terpineol Oil + Chlorothymol + Camphor + Eucalyptus Oil | S | 10x10 | – | P |

### Nutraceuticals (15)

| Name | Composition | Form | Pack | Photo | Text |
|---|---|---|---|---|---|
| Rosefe-Forte | Carbonyl Iron 100 mg + Folic Acid 1.5 mg + Vitamin B12 15 mcg + Zinc Sulphate Monohydrate 61.8 mg (elemental zinc 22.5 mg) | C | 10x15 | ✓ | P |
| Eviochem | Vitamin E 400 mg | S | 10x10 | – | – |
| Eviochem-C | Natural Vitamin E 400 IU + Vitamin C 150 mg | S | 10x10 | – | – |
| E-Megachem | Natural Vitamin E 400 IU + Omega-3 Fatty Acid + Wheat Germ Oil | S | 3x10 | ✓ | P |
| Megachem | Flaxseed Oil containing Omega 3, 6 & 9 Fatty Acids | S | 10x10 | ✓ | P |
| Megachem-G | Ginseng with Vitamins, Minerals & Antioxidants | S | 10x10 | ✓ | – |
| Swissprime | Evening Primrose Oil 500 mg + Cod Liver Oil 300 mg | S | 3x10 | ✓ | B |
| Swissvit-OD | Multivitamin, Multimineral & Antioxidant | C | 10x10 | ✓ | B |
| Swissvit 9G | Omega-3 Fatty Acid (EPA, DHA), herbal extracts, Multivitamin, Multimineral & Antioxidant (full list read from the pack) | S | 10x1x10 | ✓ | – |
| Swissvit-12G (**draft**) | Not stated by the source | S | 10x1x10 | – | – |
| Lypcip | Lycopene, Betacarotene, Grape Seed Extract, Lutein, Multivitamins & Multiminerals | S | 10x10 | ✓ | B |
| Lypcip-Forte Q10 | Coenzyme Q10 100 mg + Lycopene 5000 mcg + L-Arginine 100 mg + Zinc Sulphate 62.5 mg + Folic Acid 1.5 mg + Selenium Dioxide | S | 10x1x10 | ✓ | – |
| Essex-Forte | Ginseng, Multivitamin & Multimineral | C | 10x10 | ✓ | P |
| Becochem | Lactic Acid Bacillus + B-Complex with Vitamins | C | 10x10 | ✓ | – |
| Ostovin-4G | Omega-3 Fatty Acid, Green Tea, Ginkgo Biloba, Ginseng & Grape Seed Extracts, Vitamins, Minerals, Antioxidants & Trace Elements | S | 3x10 | ✓ | P |

## Needs confirmation from SwisscheM

None of these block the import; the doubtful value is left out, or the listing's value is used where noted.

| Product | Source says | Problem |
|---|---|---|
| Ostovin-CZ | Calcium carbonate 0.25 mg + Calcitriol 500 mg | Looks swapped, with the wrong unit. All strengths left out |
| Eyrica-M | Methylcobalamin 750 **mg** | Probably mcg. Left out |
| Lypcip-Forte Q10 | Selenium dioxide 100 **mg** | Probably mcg. Left out |
| Mebalmin-Forte | Methylcobalamin 1500 **mg** | Brochure says 1500 mcg. Brochure used |
| Zimnex-OF | Pack "30 ML" | Wrong for tablets. Left out |
| Rozve-DSR | 10x15 | Photo shows 10x10. Listing used |
| Emicillin-500 | 10x2x10 | Photo shows 10x10. Listing used |
| Ostovin-D3 softgel | 10x1x8 | Photo shows 10x1x4. Listing used |
| Eyrica-300 | No pack size | Left out |
| Swissvit-12G | No composition | Saved as a draft |
| Dutechem, Doxychem-LB, Svanzole-CT, Seroxe-LSR (levosulpiride) | No strength | Listed without it |

## Security requirements

- `SANITY_API_WRITE_TOKEN` is read from `.env.local` by the script only, and never printed or imported in app code.
- Source text is stored as plain text. No HTML is imported.

## Acceptance criteria

- 51 new published products and 1 draft; the 4 existing products are unchanged.
- No price or MRP in any field or readable in any photo.
- Every photo matches its product and has alt text.
- Structured data for these products does not name Genoine as brand or manufacturer.
- Running the import twice creates nothing new.

## Checks

`pnpm typecheck`, `pnpm lint`, `pnpm build`, then a read-back of the dataset compared with the data file.

## Manual test steps

1. Restart `pnpm dev` and open `/products`: 55 products.
2. Filter by Anti-infectives: 6 products.
3. Open `/products/svanzole-dsr`: marketed by, indications, directions, side effects, precautions and storage all show.
4. Open `/products/svanzole-ct`: no empty headings, and a placeholder image.
5. Search "pantoprazole": the 3 Svanzole products appear.
6. Tap "Enquire on WhatsApp" on a new product and check the message.
7. Check a product page at 360px, 768px and 1280px+.

# 15 — SwisscheM syrups and paediatric syrups

## Goal

Add the new products from SwisscheM's "Syrups" and "Pediatric syrup" categories, with the details from each product page.

## Read and inspected

- `AGENTS.md`, prompts 11 and 12 (same rules apply), `scripts/import-swisschem.mjs`, `scripts/data/swisschem-*.mjs`, `src/sanity/schemas/product.ts`, `src/sanity/dosage-forms.ts`
- All source listings: product data, page text, pack photos (labels checked at zoom) and brochure pages

## What the source contains

- 53 different listings. 15 are already on our site and 2 are repeats (Senzyme syrup, Diflomol-Forte), leaving **36 new products**.
- **23 have a pack photo, 13 don't.**
- 16 of the 36 have a full description page. The other 20 give only the name, composition and pack size.

## Decisions

1. **Same rules as before:** existing products untouched, no prices, no promotional claims, text shortened, "Marketed by SwisscheM Healthcare", not featured on the home page.
2. **Products with no description page** get a one-line description based on the composition, and "use as directed". Uses and side effects stay empty (the page hides empty sections).
3. **No dose amounts**, including the tablespoon dose on the Hydrochem page.
4. **New category "Oral drops"** (order 7) for the three drops. The rest go in "Syrups". The dosage form `Drops` already exists, so there is no schema change.
5. **Names:** Senzyme, Ostovin-D3, Lypcip and Swissvit-OD already exist as capsules, so the liquids are named "… Syrup" or "… Suspension" and get their own links.
6. **Pack photo wins** over the listing for composition, form and pack size.
7. **Prices hidden in photos.** Spasse-DM Junior has a stamped price on the carton. The batch and price panels on the other bottles are checked at zoom, and masked wherever anything is readable.
8. **Two safety lines are added that are not on SwisscheM's pages:** "Not for babies under 6 months" on Spasse-DM Junior (dicyclomine) and "Not for children under 4 years" on Dxcy (chlorpheniramine + phenylephrine).

## Source values that conflict

| Product | Problem | What we show |
|---|---|---|
| Dxcy-Junior | Dextromethorphan is 5 mg in the text, 10 mg in the details | Ingredient names, no strengths |
| Amgrot | Menthol is "2.5 g" in the details and 2.5 mg in the link; the bottle label looks different again | Other strengths shown, menthol without one |
| Rosefe-XT | Details list another formula (ferric ammonium citrate, zinc, copper); the title says folic acid 550 mg | Ferrous Ascorbate 30 mg + Folic Acid 550 mcg per 5 ml, from the brochure; the pack names the same two ingredients |
| Swissvit-OD Syrup | Pack size is "10x10 blister" (the capsule's) | 200 ml, from the pack |
| Rosefe | No details or pack size | Iron + Folic Acid + Vitamin B12 |

## Source text that will NOT be used

| Product | Problem |
|---|---|
| UT-Fem | The herb list is what such tonics "typically" contain, not this product's ingredients |
| Spasse-DM Junior | Period pain and pregnancy advice, on drops for babies |
| Dxcy-Junior | "Safe and effective"; names a different brand (Cozymin-DX) |
| Amgrot | "Does not even have any side effects" |
| Swissvit | Kidney disease, liver disease and diabetes listed as uses of a vitamin syrup |
| Rosefe-XT, Lypcip | Cancer prevention, heart disease and "reverses degenerative diseases" claims |
| Lypcip, Swissvit, Rosefe-XT brochures | Pages are for the capsule or tablet |

## Products

### Syrups (category "Syrups")

| Name | Composition | Form | Pack | Speciality | Photo |
|---|---|---|---|---|---|
| Senzyme Syrup | Fungal Diastase 50 mg + Pepsin 10 mg | Syrup | 200 ml | Gastro | yes |
| Ranichem | Ranitidine | Syrup | 100 ml | Gastro | yes |
| Acitrap-M | Magaldrate 400 mg + Simethicone 20 mg | Suspension | 170 ml | Gastro | yes |
| Acitrap-D | Magaldrate 480 mg + Simethicone 20 mg + Domperidone 10 mg | Suspension | 170 ml | Gastro | no |
| Acitrap-O | Sucralfate 1000 mg + Oxetacaine 20 mg | Syrup | 200 ml | Gastro | no |
| Constefree | Lactulose Concentrate 3.35 g (sugar free) | Syrup | 100 ml | Gastro | no |
| Tumtone | Cyproheptadine HCl 2 mg + Tricholine Citrate 275 mg | Syrup | 200 ml | Gastro | yes |
| Livchem | Ayurvedic liver tonic | Syrup | 200 ml | Gastro | yes |
| Novalive-ZS | Liver tonic with enzymes, Silymarin and Kalmegh | Syrup | 200 ml | Gastro | no |
| Hepatochem | Silymarin + Vitamin B-Complex | Suspension | 200 ml | Gastro | no |
| Khustus | Terbutaline Sulphate 1.25 mg + Guaiphenesin 50 mg + Bromhexine HCl 2 mg + Menthol 0.5 mg | Syrup | 100 ml | Respiratory | yes |
| Amgrot | Ambroxol HCl 15 mg + Terbutaline Sulphate 1.25 mg + Guaiphenesin 50 mg + Menthol | Syrup | 100 ml | Respiratory | yes |
| Dxcy | Dextromethorphan HBr 10 mg + Chlorpheniramine Maleate 2 mg + Phenylephrine HCl 5 mg | Syrup | 100 ml | Respiratory | yes |
| Dxcy-Junior | Dextromethorphan HBr + Chlorpheniramine Maleate | Syrup | 60 ml | Respiratory | yes |
| Tuschem-Plus | Levodropropizine 30 mg + Chlorpheniramine Maleate 2 mg | Syrup | 100 ml | Respiratory | no |
| Sentolin | Salbutamol 2 mg | Syrup | 100 ml | Respiratory | no |
| Sentolin-A | Levosalbutamol + Ambroxol HCl + Guaiphenesin | Syrup | 100 ml | Respiratory | yes |
| Azynex-200 | Azithromycin 200 mg | Suspension | 15 ml | Anti-infectives | yes |
| Diflomol-Forte | Paracetamol 250 mg per 5 ml | Suspension | 60 ml | Paediatric | yes |
| Hydrochem | Hydroxyzine HCl 10 mg per 5 ml | Syrup | 100 ml | Paediatric | yes |
| Zincochem | Zinc Acetate Oral Solution USP 20 mg | Syrup | 100 ml | Nutraceuticals | yes |
| Zincochem-Forte | Antioxidant, Multivitamin, Multimineral & Zinc | Syrup | 200 ml | Nutraceuticals | no |
| Swissvit | Vitamin B-Complex with L-Lysine | Syrup | 200 ml | Nutraceuticals | yes |
| Swissvit-OD Syrup | Multivitamin, Multimineral & Antioxidant | Syrup | 200 ml | Nutraceuticals | yes |
| Swissvit A to Z | Multivitamin & Multimineral with Ginseng | Syrup | 200 ml | Nutraceuticals | no |
| Lypcip Syrup | Lycopene, Multivitamins & Minerals with Antioxidant | Syrup | 200 ml | Nutraceuticals | yes |
| Frutiochem | Fruit extracts, Multivitamin, Amino Acids & Botanicals | Syrup | 300 ml | Nutraceuticals | no |
| Swiss-Vine | 12 listed Ayurvedic ingredients with amounts | Syrup | 450 ml | Nutraceuticals | no |
| Ostovin-D3 Suspension | Calcium + Vitamin D3 | Suspension | 200 ml | Pain & Ortho | yes |
| Rosefe | Iron + Folic Acid + Vitamin B12 | Syrup | not given | Nutraceuticals | no |
| Rosefe-XT | Ferrous Ascorbate 30 mg + Folic Acid 550 mcg per 5 ml | Suspension | 200 ml | Nutraceuticals | yes |
| UT-Fem | Herbal uterine tonic | Syrup | 200 ml | Gynae | yes |
| Swiss-Cran | Cranberry Extract 200 mg + D-Mannose 300 mg + Potassium Magnesium Citrate 978 mg + Vitamin B6 20 mg | Syrup | 200 ml | Urology | no |

### Drops (new category "Oral drops")

| Name | Composition | Pack | Speciality | Photo |
|---|---|---|---|---|
| Colichem-Spas | Simethicone + Dill Oil + Fennel Oil | 30 ml | Paediatric | yes |
| Spasse-DM Junior | Dicyclomine HCl + Activated Dimethicone | 30 ml | Paediatric | yes |
| Densteron | Ondansetron 2 mg | 30 ml | Paediatric | yes |

## Files

- New: `scripts/data/swisschem-syrups.mjs`, 23 photos in `scripts/data/swisschem-images/`
- Change: `scripts/import-swisschem.mjs` (add the range at the end, map `Drops`, alt text), `AGENTS.md` (import section)

## Security

- The write token is used only by the script, never in app code. Nothing existing is overwritten or deleted.
- Publishing is immediate: products appear on the live site as soon as the import runs.

## Acceptance criteria

- 36 products created; a second run creates none; the 77 existing products are unchanged.
- No price in any text or photo, and no promotional claims.
- Oral drops appears as a category filter; product pages open with the details above.

## Checks

- Dry run, import, second run, read back and compare
- `pnpm typecheck`, `pnpm lint`, `pnpm build`

## Manual test

1. Open `/products`: 113 products over 5 pages.
2. Filter by category "Oral drops": 3 products.
3. Open Spasse-DM Junior: no price readable on the carton.
4. Open Rosefe-XT, Hydrochem and Swiss-Cran and compare them with the tables above.
5. Search "Senzyme": the capsule and the syrup both appear.

## Follow-up: photos from SwisscheM's media library (approved by the user)

Some product pages have no photo, but the media library (`/wp-json/wp/v2/media`) has pack photos. 16 were added, cropped to the pack with any price hidden:

- New range: Acitrap-D, Acitrap-O, Constefree, Hepatochem, Novalive-ZS, Swiss-Cran, Swiss-Vine
- Older ranges: Dutechem, Senzyme, Vapochem-Ease, Dxcy-Kuff, Eviochem, Eyrica-300, Farochem-50, Folichem-D, Zimnex-DS

Corrected from the pack: Acitrap-O is a suspension, and Swiss-Cran also contains hibiscus extract.

Not used: the Seclofen-DR and Swissgest-400 SR packs say "Tablets", but the listings say capsule and softgel. To be confirmed with SwisscheM.

For later ranges, search the media library as well as the product pages.

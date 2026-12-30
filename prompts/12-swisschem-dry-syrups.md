# 12 — SwisscheM dry syrup range

## Goal

Add the products from https://www.swisschem.in/product-category/dry-syrups/ to our catalogue, with the details from each product page.

## Read and inspected

- `AGENTS.md`, `prompts/11-swisschem-capsules.md` (same rules apply), `scripts/import-swisschem.mjs`, `scripts/data/swisschem-capsules.mjs`, `src/sanity/schemas/product.ts`
- All 24 source listings: product data, page text, 18 pack photos and 2 brochure pages

## What the source contains

- **24 listings = 22 products.** Two are duplicates:
  - *Sefdox-CV* is listed twice. One listing carries the tablet's composition (200 mg + 125 mg, 10x1x10); the syrup values are used.
  - *Sefdox-50* and *Sefdox Dry Syrup* have the same brand, composition and pack size, in two carton designs. Imported once, as Sefdox-50.
- **17 have a pack photo, 5 don't.**
- **Only 14 are true dry syrups** (powder mixed with water). The other 8 are ready-to-use liquids.

## Decisions

1. **Same rules as the capsules:** existing products untouched, no prices, no promotional claims, doubtful strengths left out, text rewritten briefly, "Marketed by SwisscheM Healthcare", not featured on the home page.
2. **New category "Dry syrups"** for the 14 powders. The 8 liquids go in the existing "Syrups" category.
3. **Dosage form:** `Suspension` or `Syrup`, as printed on the pack. No schema change.
4. **Speciality:** antibiotics and the antimalarial go under Anti-infectives, including those for children (one speciality per product). Sflaza-6 goes under Paediatric.
5. **"Zimnex-OF Dry Syrup"** gets its own name and link, because Zimnex-OF (tablet) is already on the site.
6. **Pack photo wins** over the listing for composition and pack size.
7. **No dose amounts.** Doses depend on the child's age and weight, so directions say to follow the doctor.
8. **MRP hidden** in every photo. Prices are readable on Alleset-M, Flowurate, Soflocin and Sefdox-50. Every photo is checked at zoom before upload, including the stamped labels on Sefdox-DS, Zimnex-CV and Linezochem.

## Source text that will NOT be used

| Product | Problem |
|---|---|
| Zimnex-DS, Sefdox-CV, Sefdox-50, Farochem-50, Emcillin-CV 457 | "Turn the cap, squeeze to drink, throw away the mini bottle" is wrong for a dry syrup, and could lead someone to drink the sterile water ampoule by itself |
| Emcillin-CV 457 | FAQs are about a different medicine (itopride + pantoprazole) |
| Zimnex-OF Dry Syrup | Directions are for a tablet |
| Diflomol-Cold | Brochure page is for the tablet, which has a different composition |
| Sflaza-6 | Cancer claims, and "does not cause bad side effects" |
| Flowurate | Antioxidant, cancer and heart disease claims; the claim that it prevents urinary infections |
| Fenogras | Dose by age, "non-drowsy baby formula", "buy without a prescription" |
| Soflocin-M | Eye and ear infection claims for an oral diarrhoea medicine |

## Products

### Dry syrups (category "Dry syrups", form Suspension)

| Name | Composition | Pack | Speciality | Photo |
|---|---|---|---|---|
| Zimnex-50 | Cefixime 50 mg | 30 ml | Anti-infectives | yes |
| Zimnex-DS | Cefixime 100 mg | 30 ml | Anti-infectives | no |
| Zimnex-CV | Cefixime 50 mg + Potassium Clavulanate 31.25 mg | 30 ml | Anti-infectives | yes |
| Zimnex-OF Dry Syrup | Cefixime + Ofloxacin | 30 ml | Anti-infectives | yes |
| Sefdox-50 | Cefpodoxime Proxetil 50 mg | 30 ml | Anti-infectives | yes |
| Sefdox-DS | Cefpodoxime Proxetil 100 mg | 30 ml, with sterile water | Anti-infectives | yes |
| Sefdox-CV | Cefpodoxime 50 mg + Potassium Clavulanate 31.25 mg | 30 ml | Anti-infectives | yes |
| Cepotec | Cefpodoxime 50 mg | 30 ml, with sterile water | Anti-infectives | yes |
| Emcillin-CV 228.5 | Amoxycillin 200 mg + Clavulanic Acid 28.5 mg per 5 ml | 30 ml | Anti-infectives | yes |
| Emcillin-CV 457 | Amoxycillin 400 mg + Potassium Clavulanate 57 mg | 30 ml | Anti-infectives | no |
| Farochem-50 | Faropenem Sodium 50 mg per 5 ml | 30 ml | Anti-infectives | no |
| Linezochem | Linezolid | 30 ml, with sterile water | Anti-infectives | yes |
| Venirate-LA | Artemether + Lumefantrine | 30 ml, with sterile water | Anti-infectives | yes |
| Lactichem-Z | Lactic Acid Bacillus 100 million spores + Nicotinamide 15 mg + Pyridoxine HCl 1.5 mg + Folic Acid 100 mcg + Zinc Sulphate 10 mg | 60 ml | Gastro | no |

### Ready-to-use liquids (category "Syrups")

| Name | Composition | Form | Pack | Speciality | Photo |
|---|---|---|---|---|---|
| Soflocin | Ofloxacin 50 mg per 5 ml | Suspension | 60 ml | Anti-infectives | yes |
| Soflocin-M | Ofloxacin + Metronidazole | Suspension | 60 ml | Anti-infectives | yes |
| Alleset-M | Levocetirizine Dihydrochloride 2.5 mg + Montelukast 4 mg per 5 ml | Syrup | 30 ml | Respiratory | yes |
| Diflomol-Cold | Paracetamol 125 mg + Phenylephrine HCl 2.5 mg + Chlorpheniramine Maleate 1 mg | Suspension | 60 ml | Respiratory | yes |
| Fenogras | Fexofenadine Hydrochloride | Suspension | 60 ml | Respiratory | no |
| Picolin | Milk of Magnesia 3.75 ml + Liquid Paraffin 1.25 ml + Sodium Picosulphate 3.33 mg per 5 ml | Syrup | 100 ml | Gastro | yes |
| Flowurate | Disodium Hydrogen Citrate 1.38 g per 5 ml | Syrup | 100 ml | Urology | yes |
| Sflaza-6 | Deflazacort | Suspension | 30 ml | Paediatric | yes |

## Needs confirmation from SwisscheM

None of these block the import.

| Product | Problem | Used here |
|---|---|---|
| Zimnex-OF Dry Syrup, Linezochem, Fenogras, Sflaza-6, Soflocin-M | No strength given | Listed without it |
| Venirate-LA | Listing shows the tablet's strength and pack (80 mg + 480 mg, 10x6) | No strength; 30 ml from the photo |
| Alleset-M | Listing says 60 ml, photo says 30 ml | 30 ml |
| Soflocin-M | Listing adds simethicone; the pack doesn't show it | Pack |
| Zimnex, Sefdox, Cepotec, Emcillin-CV 457, Diflomol-Cold | Source gives mg but not "per 5 ml" | Shown as listed |
| Sefdox-50 | Two carton designs | Imported once |
| Fenogras | Called both a "dry syrup" and a ready liquid | Ready liquid |

## Files to change

| File | Change |
|---|---|
| `scripts/data/swisschem-dry-syrups.mjs` | The 22 products and the new category (new) |
| `scripts/data/swisschem-images/` | 17 pack photos with MRP masked |
| `scripts/import-swisschem.mjs` | Read both data files; support Syrup and Suspension. Capsule ids and order numbers stay the same |
| `AGENTS.md` | Mention the new data file and category |

No website, schema or query changes.

## Security requirements

- The write token is read from `.env.local` by the script only, and never printed or imported in app code.
- Source text is stored as plain text, no HTML.

## Acceptance criteria

- 22 new published products and the "Dry syrups" category. Total on the site: 77 products.
- All 55 current products, the Swissvit-12G draft, and other content are unchanged.
- No MRP or price in any field or photo.
- A second run creates nothing.

## Checks to run

- Import dry run, write, second run, then read back and compare with the data file
- `pnpm typecheck`, `pnpm lint`, `pnpm build`

## Manual test steps

1. Restart `pnpm dev` and open `/products`: 77 products.
2. Filter by category "Dry syrups": 14 products. "Syrups": 9 (8 new + 1 existing).
3. Open `/products/emcillin-cv-228-5` (full details) and `/products/farochem-50` (no photo).
4. Check `/products/zimnex-of` (tablet) and `/products/zimnex-of-dry-syrup` are separate pages.
5. Tap "Enquire on WhatsApp" and check the message.

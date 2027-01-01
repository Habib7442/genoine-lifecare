# 17 — SwisscheM tablets, batch 2: pain, ortho and nerve

## Goal

Add SwisscheM's 47 pain, muscle, joint, bone, nerve and steroid tablets, with the details from each product page.

## Read and inspected

- `AGENTS.md`, prompts 11, 12, 15 and 16 (same rules apply), `scripts/import-swisschem.mjs`, `scripts/data/swisschem-*.mjs`
- The tablets category (190 listings): data, page text and pictures of the 47 listings in this batch, and SwisscheM's media library
- CDSCO: prohibited drugs list (status 22.11.2021), letter on 35 unapproved combinations (11.04.2025) and its corrigendum (10.09.2025). The August 2024 list of 156 combinations as printed by Medical Dialogues, and news reports of the nimesulide order (29.12.2025)

## What the source contains

- 47 listings = **47 products**, no repeats.
- **46 have a pack photo.** Swiss-Curpip has only an advert, so it goes in without a photo.
- 11 have their own text (Swisseto, Seclofen-TZ, -TH, -TH Forte, -MR, -SP, -P, Sukroz-BRD, Urinom-40, Ostovin-DGM, Ostovin-CT). The others give a name, composition and pack size, or only unusable text.

## Banned-combination check

- **No product in this batch matches an entry on the lists above.**
- Close, but different: Flupichem-P is 100 mg + 325 mg (the banned one is 400 mg + 325 mg); Senmol-P has nimesulide 100 mg (the ban is above 100 mg); Seclofen-P is 100 mg + 325 mg (banned: 50 mg + 125 mg); Eyrica-MNT has no vitamin D3 (the unapproved one does).
- This shows they are not on those lists. It does not prove each one is approved.
- Business Today printed a different "35 combinations" list that includes some of these products. It does not match the official CDSCO letter, so it was not used.

## Decisions

1. **Same rules as before:** existing products untouched, no prices, no promotional claims, no dose amounts, text shortened, "Marketed by SwisscheM Healthcare", not featured.
2. **Category "Tablets", form `Tablet`, speciality "Pain & Ortho"** for all 47, including the nerve, calcium and steroid tablets. No new speciality, no schema change.
3. **Names:** Sflaza-6 and Diflomol-Forte already exist as suspensions, so these are "Sflaza-6 Tablet" and "Diflomol-Forte Tablet" with their own links.
4. **Details:** products without their own text get a one-line description and "use as directed"; empty sections are hidden.
5. **Photos** are cropped to the pack and every readable price is hidden (Chemotrix and Diflomol-MR clearly show one; all cartons get a zoom check).

## Source values corrected from the pack photo

| Product | Listing or banner says | Used |
|---|---|---|
| Novacal-Super | Methylcobalamin 1500 mcg, no folic acid | Pack: cyanocobalamin 2.2 mcg and folic acid 400 mcg |
| Diflomol-MR | Banner: diclofenac sodium | Pack: diclofenac potassium |
| Senmol-P | Banner: 10x10 | Pack: 20x10 |
| Seclofen-TH | Link says "4 mg or 8 mg" | 4 mg |
| Diflomol-XR 1000 | Paracetamol 1000 mg | 1000 mg sustained release (300 mg immediate + 700 mg sustained) |
| Tendochem Shot | Banner: "Tandochem" | Pack: Tendochem |
| Chemotrix-DP | 5,000 armour units; Chemotrix-AP has 50,000 | Unit count left out, looks like a typing error |
| Swissnerv-Forte | Title omits riboflavin | Composition table: includes riboflavin 2 mg |

## Source text that will NOT be used

| Product | Problem |
|---|---|
| Swissroxin-DP 250 / 500 | "Safe in pregnancy", "cardiac friendly", "safe for long term use": wrong for naproxen |
| Diflomol-SP | Suggests use in pregnancy, and claims it prevents infections and clots |
| Ostovin-DGM | Says it treats low potassium and raises immunity |
| Etorgesic-TH | Lists side effects as benefits; "blocks virus and bacteria"; "most powerful" |
| Sukroz-BRD | "Will make your condition worse" at first; sales and margin text |
| Urinom-40 | Dose "225 mg" |
| Seclofen-MR | "Do not stop even if better"; "no addiction" |
| Seclofen-SP | "Safe for most patients", faster healing |
| Swiss-Curpip | Advert text names another company's brand |

## Products

| Name | Composition | Pack | Details |
|---|---|---|---|
| Baclowiss-10 | Baclofen 10 mg | 10x10 | short |
| Chemotrix | Trypsin-Chymotrypsin 1,00,000 armour units | 10x15 | short |
| Chemotrix-AP | Aceclofenac 100 mg + Paracetamol 325 mg + Trypsin-Chymotrypsin 50,000 armour units | 10x10 | short |
| Chemotrix-DP | Trypsin-Chymotrypsin + Diclofenac Potassium 50 mg + Paracetamol 325 mg | 10x10 | short |
| Chemotrix-DS | Trypsin-Chymotrypsin 2,00,000 armour units | 10x20 | short |
| Coracalvin | Coral Calcium 500 mg + Vitamin D3 1000 IU + Vitamin K2-7 50 mcg + Magnesium 75 mg + Zinc 4 mg + Boron 1 mg + Copper 1 mcg | 10x1x10 | short |
| Diflomol-650 | Paracetamol 650 mg | 10x15 | short |
| Diflomol-Forte Tablet | Diclofenac Potassium 50 mg + Paracetamol 325 mg | 20x10 | short |
| Diflomol-MR | Diclofenac Potassium 50 mg + Paracetamol 325 mg + Chlorzoxazone 250 mg | 10x10 | short |
| Diflomol-MR 2X | Diclofenac Sodium 50 mg + Paracetamol 325 mg + Chlorzoxazone 500 mg | 10x10 | short |
| Diflomol-SP | Diclofenac Potassium 50 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg | 10x10 | short |
| Diflomol-XR 1000 | Paracetamol 1000 mg (sustained release) | 10x10 | short |
| Etorgesic-90 | Etoricoxib 90 mg | 10x10 | short |
| Etorgesic-P | Etoricoxib 60 mg + Paracetamol 325 mg | 10x10 | short |
| Etorgesic-PG SR | Pregabalin 75 mg (sustained release) + Etoricoxib 60 mg | 10x10 | short |
| Etorgesic-TH | Etoricoxib 60 mg + Thiocolchicoside 4 mg | 10x10 | short |
| Eyrica-MNT | Pregabalin 75 mg + Nortriptyline 10 mg + Methylcobalamin 1500 mcg | 10x1x10 | short |
| Eyrica-NT | Pregabalin 75 mg + Nortriptyline 10 mg | 10x10 | short |
| Flupichem-P | Flupirtine Maleate 100 mg + Paracetamol 325 mg | 10x10 | short |
| Gabachem-NT | Gabapentin 400 mg + Nortriptyline 10 mg | 10x10 | short |
| HCWiss QS 200 | Hydroxychloroquine Sulphate 200 mg | 10x15 | short |
| Mebalmin-1500 DT | Methylcobalamin 1500 mcg (orally disintegrating) | 10x10 | short |
| Novacal-Super | Calcium Citrate 500 mg + Calcitriol 0.25 mcg + Vitamin K2-7 45 mcg + Cyanocobalamin 2.2 mcg + Zinc Oxide 7.5 mg + Magnesium Oxide 20 mg + L-Methylfolate 800 mcg + Omega-3 Fatty Acid 10% 150 mg + Boron 1.5 mg + Lycopene 6% 1000 mcg + Folic Acid 400 mcg | 10x10 | short |
| Novacal-XT | Calcium Carbonate 1250 mg (elemental calcium 500 mg) + Vitamin D3 2000 IU + Methylcobalamin 1500 mcg + L-Methylfolate Calcium 1 mg + Pyridoxal-5-Phosphate 0.5 mg | 10x15 | short |
| Ostovin-CT | Calcium Citrate 1000 mg + Vitamin D3 200 IU + Zinc Sulphate 4 mg + Magnesium 100 mg | 10x10 | full |
| Ostovin-DGM | Diacerein 50 mg + Glucosamine Sulphate Potassium Chloride 750 mg + Methyl Sulfonyl Methane 250 mg | 10x10 | partial |
| Predichem-4 | Methylprednisolone 4 mg | 10x10 | short |
| Predichem-8 | Methylprednisolone 8 mg | 10x10 | short |
| Predichem-16 | Methylprednisolone 16 mg | 10x10 | short |
| Seclofen-MR | Aceclofenac 100 mg + Paracetamol 325 mg + Chlorzoxazone 250 mg | 10x10 | full |
| Seclofen-P | Aceclofenac 100 mg + Paracetamol 325 mg | 10x10 | full |
| Seclofen-SP | Aceclofenac 100 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg | 10x10 | full |
| Seclofen-TH | Aceclofenac 100 mg + Thiocolchicoside 4 mg | 10x10 | full |
| Seclofen-TH Forte | Aceclofenac 100 mg + Paracetamol 325 mg + Thiocolchicoside 4 mg | 10x10 | full |
| Seclofen-TZ | Aceclofenac 100 mg + Tizanidine 2 mg | 10x10 | partial |
| Senmol-P | Nimesulide 100 mg + Paracetamol 325 mg | 20x10 | short |
| Sflaza-6 Tablet | Deflazacort 6 mg | 10x10 | short |
| Sukroz-BRD | Trypsin 48 mg + Bromelain 90 mg + Rutoside Trihydrate 100 mg + Diclofenac Sodium 50 mg | 10x10 | full |
| Swiss-Curpip | Curcumin 500 mg + Piperine 10 mg | not given | short, no photo |
| Swisseto-600 SR | Etodolac 600 mg (extended release) | 10x10 | full |
| Swissnerv-Forte | Thiamine Mononitrate 2 mg + Riboflavin 2 mg + Pyridoxine 0.5 mg + Niacinamide 25 mg + Calcium Pantothenate 1 mg + Vitamin B12 1 mcg | 20x1x30 | short |
| Swissroxin-DP 250 | Naproxen 250 mg + Domperidone 10 mg | 10x10 | short |
| Swissroxin-DP 500 | Naproxen 500 mg + Domperidone 10 mg | 10x10 | short |
| Swisstofa-5 | Tofacitinib 5 mg | 10x10 | short |
| Tendochem Shot | Glucosamine Sulfate Potassium + MSM + Rosehip Extract + Chondroitin + Ginger Extract + Boswellia Serrata Extract + Collagen Type II + Sodium Hyaluronate + Multivitamins + Multiminerals | 10x1x10 | short |
| Tovran-S | Diclofenac Potassium 50 mg + Serratiopeptidase 10 mg | 10x10 | short |
| Urinom-40 | Febuxostat 40 mg | 10x10 | full |

## Files

- New: `scripts/data/swisschem-tablets-2.mjs`, 46 photos in `scripts/data/swisschem-images/`
- Change: `scripts/import-swisschem.mjs` (add the range at the end), `AGENTS.md` (import section)

## Security

- The write token is used only by the script. Nothing existing is overwritten or deleted. Publishing is immediate.

## Acceptance criteria

- 47 products created; a second run creates none; the 154 existing products are unchanged.
- No price in any text or photo, no promotional claims.

## Checks

- Dry run, import, second run, read back and compare; `pnpm typecheck`, `pnpm lint`, `pnpm build`

## Manual test

1. `/products`: 201 products over 9 pages.
2. Category "Tablets" (92) and speciality "Pain & Ortho" list the new products.
3. Search "Sflaza" and "Diflomol": tablets and suspensions appear under different names.
4. Open Chemotrix and Diflomol-MR: no price readable on the carton.

## Not in this batch

- **Packs in the media library without a listing** (Seclofen-TH8, Seclofen-200 SR, Etorgesic-120, Etorgesic-S, Urinom-80, Gabachem-M, Eyrica-M Plus and others). Ask SwisscheM whether they are still sold.
- **Cold tablets** Senmol-Cold and Seclofen-Cold go to batch 3. Senmol-Cold needs care: closely related nimesulide cold combinations are on the prohibited list.
- **Fertichem-DHEA** (batch 4) needs comparing with the unapproved list, which names DHEA 75 mg + folic acid.

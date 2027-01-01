# 16 — SwisscheM tablets, batch 1: anti-infectives

## Goal

Add SwisscheM's 41 antibiotic, antifungal, antiviral, antimalarial and worm tablets, with the details from each product page.

## Read and inspected

- `AGENTS.md`, prompts 11, 12 and 15 (same rules apply), `scripts/import-swisschem.mjs`, `scripts/data/swisschem-*.mjs`
- The tablets category (190 listings), and the data, page text, pack photos and brochure pages of the 42 listings in this batch

## What the source contains

- 42 listings = **41 products**. Azynex-LB 500 is listed twice.
- **All 41 have a pack photo.** No price banners; the stamped panels on the cartons still need checking.
- 12 have their own description page. The other 29 give only the name, composition and pack size.

## Decisions

1. **Same rules as before:** existing products untouched, no prices, no promotional claims, no dose amounts, text shortened, "Marketed by SwisscheM Healthcare", not featured.
2. **Category "Tablets", form `Tablet`.** No new category, no schema change.
3. **Speciality:** Anti-infectives, except Clarichem-HP Kit (Gastro), Femino-Kit (Gynae) and Urifura-SR (Urology).
4. **Shared details:** five products without a description use SwisscheM's text for the same medicine: Azynex-250 and Azynex-LB 500 (from Azynex-500), Terbichem-500 (from Terbichem-250), Zimnex-LB (from Zimnex-200), Emcillin-CV 625 LB (from Emcillin-CV 625). The other 24 get a one-line description and "use as directed"; empty sections are hidden.
5. **Names:** Venirate-LA and Zimnex-CV already exist as dry syrups, so these are "Venirate-LA Tablet" and "Zimnex-CV Tablet" with their own links.
6. **Zimnex-OF tablet is skipped:** already on the site.
7. **Photos** are cropped to the pack, and any readable price stamp is hidden.

## Source values corrected from the pack photo

| Product | Listing says | Pack says (used) |
|---|---|---|
| Emcillin-CV 625 LB | Named "Emcillin-CV 625", without lactic acid bacillus | Emcillin-CV 625 LB, with lactic acid bacillus 60 million spores |
| Clarichem-HP Kit | Esomeprazole "40G" | 40 mg |
| Farochem-300 | Farochem-300 | Farochem-300 ER, extended release |
| Swissflu-150, Swissflu-200, Venirate-LA | Banner on the picture shows another pack size | 20x1, 20x1, 10x6 |
| Swisszole-I | No pack size | 10x10x1 |
| Sexium-CV 625, Femino-Kit, Azynex-LB 500, Zimnex-LB | No strengths | Strengths from the picture |

## Source text that will NOT be used

| Product | Problem |
|---|---|
| Sefdox-200, Zimnex-200 | "Swallow whole" and similar: the packs say dispersible tablets |
| Zimnex-200 | Advice to lower the dose yourself if you feel sick |
| Swisszole-I | "Do not chew": the picture says chewable tablet |
| Terbichem-250 | Tablet markings "C134" and "D 74" belong to other manufacturers |
| Emcillin-CV 625 | "Long-term treatment", and claims to reduce resistance |
| Emcillin-CV Kid | Confused vaccination advice |

## Products

| Name | Composition | Pack | Details |
|---|---|---|---|
| Aciclochem-400 | Aciclovir 400 mg | 10x10 | short |
| Azynex-250 | Azithromycin 250 mg | 10x6 | shared |
| Azynex-500 | Azithromycin 500 mg | 10x3 | full |
| Azynex-LB 500 | Azithromycin 500 mg + Lactic Acid Bacillus 60 million spores | 10x5 | shared |
| Ciprochem-500 | Ciprofloxacin Hydrochloride 500 mg | 10x10 | short |
| Clarichem-250 | Clarithromycin 250 mg | 10x1x10 | short |
| Clarichem-500 | Clarithromycin 500 mg | 10x1x10 | short |
| Clarichem-HP Kit | Clarithromycin 500 mg + Esomeprazole 40 mg + Amoxicillin 750 mg (combipack) | 7x1 kit | short |
| Emcillin-CV 625 | Amoxycillin 500 mg + Clavulanic Acid 125 mg | 10x10 | full |
| Emcillin-CV 625 LB | Amoxycillin 500 mg + Clavulanic Acid 125 mg + Lactic Acid Bacillus 60 million spores | 10x10 | shared |
| Emcillin-CV Kid | Amoxicillin 200 mg + Potassium Clavulanate 28.5 mg (dispersible) | 10x10 | full |
| Farochem-200 | Faropenem Sodium 200 mg | 10x1x6 | short |
| Farochem-300 ER | Faropenem Sodium 300 mg (extended release) | 10x1x6 | short |
| Femino-Kit | Fluconazole 150 mg + Azithromycin 1 g + Secnidazole 1 g (combikit) | 10x1x4 | short |
| Itrachem-F | Fluconazole 150 mg + Itraconazole 100 mg | 10x1x10 | short |
| Linezochem-600 | Linezolid 600 mg | 10x1x10 | short |
| Navimox-400 | Moxifloxacin 400 mg | 10x5 | short |
| Rifachem-200 | Rifaximin 200 mg | 10x1x10 | short |
| Rifachem-400 | Rifaximin 400 mg | 10x1x10 | short |
| Sefdox-100 | Cefpodoxime 100 mg | 10x10 | full |
| Sefdox-200 | Cefpodoxime 200 mg (dispersible) | 10x10 | full |
| Sefdox-CV 325 | Cefpodoxime 200 mg + Potassium Clavulanate 125 mg | 10x1x10 | short |
| Sefdox-OF | Cefpodoxime 200 mg + Ofloxacin 200 mg | 10x10 | short |
| Sexium-250 | Cefuroxime Axetil 250 mg | 10x10 | short |
| Sexium-500 | Cefuroxime Axetil 500 mg | 10x10 | short |
| Sexium-CV 625 | Cefuroxime Axetil 500 mg + Potassium Clavulanate 125 mg | 10x1x6 | short |
| Soflocin-200 | Ofloxacin 200 mg | 10x10 | full |
| Soflocin-OZ | Ofloxacin 200 mg + Ornidazole 500 mg | 10x10 | short |
| Soloxcin-500 | Levofloxacin 500 mg | 10x10 | short |
| Swissflu-150 | Fluconazole 150 mg | 20x1 | short |
| Swissflu-200 | Fluconazole 200 mg | 20x1 | short |
| Swissflu-400 | Fluconazole 400 mg | 10x1x10 | short |
| Swisszole-I | Ivermectin 6 mg + Albendazole 400 mg | 10x10x1 | full |
| Terbichem-250 | Terbinafine 250 mg | 10x10 | full |
| Terbichem-500 | Terbinafine 500 mg | 10x7 | shared |
| Urifura-SR | Nitrofurantoin 100 mg (sustained release) | 10x10 | short |
| Venirate-LA Tablet | Artemether 80 mg + Lumefantrine 480 mg | 10x6 | full |
| Zimnex-100 | Cefixime 100 mg (dispersible) | 10x10 | full |
| Zimnex-200 | Cefixime 200 mg (dispersible) | 10x10 | full |
| Zimnex-CV Tablet | Cefixime 200 mg + Potassium Clavulanate 125 mg | 10x10 | full |
| Zimnex-LB | Cefixime 200 mg + Lactic Acid Bacillus 60 million spores (dispersible) | 10x10 | shared |

## Files

- New: `scripts/data/swisschem-tablets-1.mjs`, 41 photos in `scripts/data/swisschem-images/`
- Change: `scripts/import-swisschem.mjs` (add the range at the end; alt text for names ending in "Tablet"), `AGENTS.md` (import section)

## Security

- The write token is used only by the script. Nothing existing is overwritten or deleted. Publishing is immediate.

## Acceptance criteria

- 41 products created; a second run creates none; the 113 existing products are unchanged.
- No price in any text or photo, no promotional claims.

## Checks

- Dry run, import, second run, read back and compare; `pnpm typecheck`, `pnpm lint`, `pnpm build`

## Manual test

1. `/products`: 154 products over 7 pages.
2. Category "Tablets" and speciality "Anti-infectives" list the new products.
3. Search "Zimnex" and "Venirate": tablets and dry syrups both appear under different names.
4. Open Emcillin-CV 625 and Emcillin-CV 625 LB: different photos and compositions.

## Later batches (147 listings, including a few repeats)

2. Pain, ortho and nerve. 3. Gastro, allergy and respiratory. 4. Women's health, vitamins and the rest.

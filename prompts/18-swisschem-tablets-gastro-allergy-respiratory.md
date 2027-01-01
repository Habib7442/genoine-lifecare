# 18 — SwisscheM tablets, batch 3: gastro, allergy and respiratory

## Goal

Add SwisscheM's 49 stomach, liver, nausea, allergy, asthma and cold tablets, and hold back 3 that are too close to banned combinations.

## Read and inspected

- `AGENTS.md`, prompts 11, 12 and 15–17 (same rules apply), `scripts/import-swisschem.mjs`, `scripts/data/swisschem-*.mjs`
- The tablets category: data, page text and pictures of the 51 listings in this batch, and SwisscheM's media library
- CDSCO prohibited drugs list (status 22.11.2021), letter on 35 unapproved combinations (11.04.2025), and the official gazette of the 156 combinations banned on 02.08.2024

## What the source contains

- 51 listings = **52 packs**. Rozve-D is listed twice, but the second picture shows a different product, Rozve-O. The Lenza-Junior DS listing shows the 15 mg Lenza-Junior; the real DS pack (30 mg) is in the media library.
- **All have a pack photo.**
- Only Bilchem-M Kid, Swissdox-300 and Lenza-Junior have usable text. The others give a name, composition and pack size.

## Held back: 3 products (not published)

| Product | Composition | Why |
|---|---|---|
| Camfinspas-Forte | Camylofin 25 mg + Paracetamol 325 mg | The gazette bans camylofin 25 mg + paracetamol 300 mg. Same two medicines, only 25 mg of paracetamol apart |
| Senmol-Cold | Nimesulide 100 mg + Phenylephrine 5 mg + Levocetirizine 5 mg | Nimesulide + levocetirizine, levocetirizine + phenylephrine, and nimesulide + cetirizine + phenylephrine are all banned |
| Seclofen-Cold | Aceclofenac + Paracetamol + Cetirizine + Caffeine + Phenylephrine | Four of its five ingredients together are a banned combination |

They can be added later if SwisscheM confirms that they are approved.

The other 49 do not match an entry on these lists. This does not prove that each one is approved. Closest: Diflomol-Cold (paracetamol + phenylephrine + caffeine is banned; this one also has diphenhydramine).

## Decisions

1. **Same rules as before:** existing products untouched, no prices, no promotional claims, no dose amounts, text shortened, "Marketed by SwisscheM Healthcare", not featured.
2. **Category "Tablets", form `Tablet`**, no schema change.
3. **Speciality:** Respiratory for allergy, asthma, cough and cold; Gastro for stomach, liver and nausea. The children's tablets go under Paediatric.
4. **Vertigo tablets** (B-Histine 16, Spinchem, Vertichem-5) go under Gastro, next to the nausea medicines, because there is no ENT or neurology speciality.
5. **Names:** Alleset-M, Hepatochem, Dxcy-Kuff and Diflomol-Cold already exist in other forms, so these get "Tablet" in the name and their own links.
6. **Dofychem-M and Dofychem-M SR** have the same medicines and are probably an old and a new pack. Both are listed by SwisscheM, so both are added.
7. **Details:** Swissdox-150 shares the Swissdox-300 text. Products without their own text get a one-line description and "use as directed".
8. **Photos** are cropped to the pack and every readable price is hidden (Dofychem-M clearly shows one; all cartons get a zoom check).

## Source values corrected from the pack photo

| Product | Listing says | Used |
|---|---|---|
| Rozve-O | "Rozve D", rabeprazole + domperidone | Pack: rabeprazole 20 mg + ondansetron 4 mg |
| Lenza-Junior | "Lenza-Junior DS" | Pack: Lenza-Junior, 15 mg |
| Fenogras-M | Tablets | Pack: chewable tablets |
| Vertichem-5 | Tablet | Pack: mouth dissolving tablet |
| Alleset-5 | Alleset-5 | Pack name is "Alleset"; the "5" is kept to tell it apart from Alleset-10 |
| Dofychem-M | No strengths | Left without strengths |
| Dxcy-Kuff Tablet | No strengths | Left without strengths |

## Source text that will NOT be used

| Product | Problem |
|---|---|
| Swissdox-300 | "Protects the immune system", "reduces blood cholesterol"; sales and margin text |
| Lenza-Junior | Garbled text, "used to cure" |
| Alleset-M, Ebachem-10, Diflomol-Cold, Rozve adverts | "Highly effective", "84% patients", "No Cold... Just Fun" |

## Products

### Gastro (20)

| Name | Composition | Pack | Details |
|---|---|---|---|
| Actochem-100 | Acotiamide Hydrochloride 100 mg | 10x10 | short |
| Adenomet-400 | S-Adenosyl-L-Methionine Disulfate 400 mg | 3x10 | short |
| B-Histine 16 | Betahistine 16 mg | 10x10 | short |
| Densteron-8 DT | Ondansetron 8 mg (orally disintegrating) | 10x10 | short |
| Densteron-MD | Ondansetron 4 mg (orally disintegrating) | 10x10 | short |
| Hepatochem Tablet | Silymarin (40%) 140 mg + L-Ornithine L-Aspartate 150 mg + Pyridoxine 1.5 mg + Folic Acid 176.47 mcg | 10x10 | short |
| Lactichem | Lactic Acid Bacillus 120 million spores | 10x10 | short |
| Ranichem-S | Ranitidine 150 mg + Simethicone 40 mg | 10x15 | short |
| Rozve-20 | Rabeprazole 20 mg (gastro-resistant) | 10x15 | short |
| Rozve-D | Rabeprazole 20 mg + Domperidone 10 mg | 10x10 | short |
| Rozve-O | Rabeprazole 20 mg + Ondansetron 4 mg | 10x10 | short |
| Seroxe-40 | Esomeprazole 40 mg (gastro-resistant) | 10x10 | short |
| Sodachem | Sodium Bicarbonate 500 mg | 10x10 | short |
| Spasse-DM | Drotaverine 80 mg + Mefenamic Acid 250 mg | 10x10 | short |
| Spinchem | Cinnarizine 20 mg + Dimenhydrinate 40 mg | 10x10 | short |
| Svanzole-40 | Pantoprazole 40 mg (gastro-resistant) | 10x10 | short |
| Svanzole-D | Pantoprazole 40 mg + Domperidone 10 mg | 10x10 | short |
| Swissdox-150 | Ursodeoxycholic Acid 150 mg | 10x10 | shared |
| Swissdox-300 | Ursodeoxycholic Acid 300 mg | 10x10 | full |
| Vertichem-5 | Prochlorperazine Maleate 5 mg (mouth dissolving) | 10x15 | short |

### Respiratory (25)

| Name | Composition | Pack | Details |
|---|---|---|---|
| Abrochem-DM | Acebrophylline 200 mg (SR) + Montelukast 10 mg + Desloratadine 5 mg | 10x1x10 | short |
| Abrochem-NAC | N-Acetyl L-Cysteine 600 mg + Acebrophylline 100 mg | 10x1x10 | short |
| Alleset-5 | Levocetirizine 5 mg | 10x10 | short |
| Alleset-10 | Levocetirizine 10 mg | 10x10 | short |
| Alleset-M Tablet | Levocetirizine 5 mg + Montelukast 10 mg | 10x10 | short |
| Alleset-M AX | Levocetirizine 5 mg + Montelukast 10 mg + Ambroxol 75 mg (SR) | 10x10 | short |
| Bilchem-20 | Bilastine 20 mg | 10x10 | short |
| Bilchem-40 | Bilastine 40 mg | 10x10 | short |
| Bilchem-M | Bilastine 20 mg + Montelukast 10 mg | 10x10 | short |
| Deslochem-5 | Desloratadine 5 mg | 10x10 | short |
| Deslochem-M | Montelukast 10 mg + Desloratadine 5 mg | 10x10 | short |
| Diflomol-Cold Tablet | Paracetamol 325 mg + Phenylephrine 5 mg + Caffeine 30 mg + Diphenhydramine 25 mg | 10x10 | short |
| Dofychem-400 | Doxofylline 400 mg | 10x10 | short |
| Dofychem-AX | Doxofylline 400 mg + Ambroxol 30 mg | 10x10 | short |
| Dofychem-M | Doxofylline (SR) + Montelukast | 10x10 | short |
| Dofychem-M SR | Doxofylline 400 mg (SR) + Montelukast 10 mg | 10x10 | short |
| Dxcy-Kuff Tablet | Dextromethorphan + Phenylephrine + Chlorpheniramine | 2x5x10 | short |
| Ebachem-10 | Ebastine 10 mg | 10x10 | short |
| Ebachem-20 | Ebastine 20 mg | 10x10 | short |
| Fenogras-120 | Fexofenadine 120 mg | 10x10 | short |
| Fenogras-180 | Fexofenadine 180 mg | 10x10 | short |
| Fenogras-M | Fexofenadine 120 mg + Montelukast 10 mg (chewable) | 10x10 | short |
| Hydrochem-10 | Hydroxyzine Hydrochloride 10 mg | 10x15 | short |
| Hydrochem-25 | Hydroxyzine Hydrochloride 25 mg | 10x15 | short |
| Loratachem-10 | Loratadine 10 mg | 10x10 | short |

### Paediatric (4)

| Name | Composition | Pack | Details |
|---|---|---|---|
| Alleset-M Kid | Levocetirizine 2.5 mg + Montelukast 4 mg | 10x10 | short |
| Bilchem-M Kid | Bilastine 10 mg + Montelukast 4 mg (dispersible) | 10x10 | full |
| Lenza-Junior | Lansoprazole 15 mg (orally disintegrating) | 10x15 | partial |
| Lenza-Junior DS | Lansoprazole 30 mg (orally disintegrating) | 10x15 | partial |

## Files

- New: `scripts/data/swisschem-tablets-3.mjs`, 49 photos in `scripts/data/swisschem-images/`
- Change: `scripts/import-swisschem.mjs` (add the range at the end), `AGENTS.md` (import section)

## Security

- The write token is used only by the script. Nothing existing is overwritten or deleted. Publishing is immediate.

## Acceptance criteria

- 49 products created; a second run creates none; the existing products are unchanged.
- The 3 held-back products are not on the site. No price in any text or photo, no promotional claims.

## Checks

- Dry run, import, second run, read back and compare; `pnpm typecheck`, `pnpm lint`, `pnpm build`

## Manual test

1. `/products`: 250 products over 11 pages. Category "Tablets": 141.
2. Search "Alleset" and "Hepatochem": tablets and syrups appear under different names.
3. Open Dofychem-M: no price readable on the carton.
4. Search "Camfinspas" and "Senmol-Cold": no result.

## Found on the live site (separate decision, not part of this import)

- **Swissprime softgel** (evening primrose oil + cod liver oil) has the same ingredients as a combination the gazette prohibits at any strength: S.O. 3342(E), 02.08.2024. Recommended: take it off the site until SwisscheM confirms its status. Unpublishing keeps it as a draft.
- **Dxcy-Junior syrup** (dextromethorphan + chlorpheniramine): the 2018 list has an unclear entry, "Dextromethorphan + Chlorpheniramine + Chlorpheniramine maleate" (S.O. 4534). Ask SwisscheM.

## Not in this batch

- Packs in the media library without a listing: Ebachem-M Forte, Hepatochem-P, Granichem.
- Batch 4: women's health, vitamins, heart, thyroid and the rest.

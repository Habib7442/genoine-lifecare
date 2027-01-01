/**
 * SwisscheM tablets, batch 2: pain, ortho and nerve (source: swisschem.in/product-category/tablets, Jan 2027).
 *
 * Same rules as swisschem-capsules.mjs: plain facts only, no prices or dose amounts, and the pack
 * wins over the listing. Most source pages give only a name, composition and pack size.
 * See prompts/17-swisschem-tablets-pain-ortho-nerve.md, including the source text that must not be used.
 */
const DOCTOR = "Use only as directed by your doctor.";
const WATER = "Swallow whole with a glass of water. Do not crush or chew.";
const WITH_MEAL = "Take with or after a meal.";
const PREGNANCY = "Ask your doctor before use if you are pregnant, planning a pregnancy or breastfeeding.";
const NOT_PREGNANT = "Not recommended during pregnancy or breastfeeding.";
const TELL_DOCTOR = "Tell your doctor about any other medicines or supplements being taken.";
const NO_ALCOHOL = "Avoid alcohol while using this medicine.";
const DROWSY = "May cause dizziness or drowsiness. Do not drive or use machines if affected.";
const NSAID_HISTORY = "Tell your doctor about any stomach ulcer or bleeding, asthma, high blood pressure, or heart, kidney or liver problems.";
const NSAID_BLEED = "Stop and contact your doctor if there is stomach pain or blood in the stools.";
const NO_OTHER_NSAID = "Do not take with other painkillers unless your doctor advises it.";
const LONG_TERM = "Long-term use can cause stomach bleeding and kidney problems.";
const NOT_CHILDREN = "Not recommended for children.";
const FITS = "Tell your doctor about any history of fits. Thiocolchicoside may trigger them.";
const COOL_DRY = "Store in a cool, dry place, away from direct sunlight. Keep out of reach of children.";

const PO = "pain-ortho";
const T = "Tablet";
const BASIC = [DOCTOR];

export const PRODUCTS = [
  {
    slug: "baclowiss-10", name: "Baclowiss-10", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Baclofen 10 mg", strength: "10 mg",
    shortDescription: "Tablet containing baclofen, a muscle relaxant.", directions: BASIC,
  },
  {
    slug: "chemotrix", name: "Chemotrix", area: PO, form: T, pack: "10x15", photo: true,
    composition: "Trypsin-Chymotrypsin 1,00,000 armour units", strength: "1,00,000 armour units",
    shortDescription: "Enteric coated tablet containing the enzymes trypsin and chymotrypsin.", directions: BASIC,
  },
  {
    slug: "chemotrix-ap", name: "Chemotrix-AP", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Aceclofenac 100 mg + Paracetamol 325 mg + Trypsin-Chymotrypsin 50,000 armour units",
    shortDescription: "Tablet combining aceclofenac, an anti-inflammatory pain reliever, with paracetamol and the enzymes trypsin and chymotrypsin.", directions: BASIC,
  },
  {
    // Source prints 5,000 armour units, a tenth of Chemotrix-AP: unit count left out.
    slug: "chemotrix-dp", name: "Chemotrix-DP", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Trypsin-Chymotrypsin + Diclofenac Potassium 50 mg + Paracetamol 325 mg",
    shortDescription: "Enteric coated tablet combining diclofenac, an anti-inflammatory pain reliever, with paracetamol and the enzymes trypsin and chymotrypsin.", directions: BASIC,
  },
  {
    slug: "chemotrix-ds", name: "Chemotrix-DS", area: PO, form: T, pack: "10x20", photo: true,
    composition: "Trypsin-Chymotrypsin 2,00,000 armour units", strength: "2,00,000 armour units",
    shortDescription: "Enteric coated tablet containing the enzymes trypsin and chymotrypsin.", directions: BASIC,
  },
  {
    slug: "coracalvin", name: "Coracalvin", area: PO, form: T, pack: "10x1x10", photo: true,
    composition: "Coral Calcium 500 mg + Vitamin D3 1000 IU + Vitamin K2-7 50 mcg + Magnesium 75 mg + Zinc 4 mg + Boron 1 mg + Copper 1 mcg",
    shortDescription: "Supplement tablet combining coral calcium with vitamin D3, vitamin K2-7 and minerals.", directions: BASIC,
  },
  {
    slug: "diflomol-650", name: "Diflomol-650", area: PO, form: T, pack: "10x15", photo: true,
    composition: "Paracetamol 650 mg", strength: "650 mg",
    shortDescription: "Tablet containing paracetamol, a pain and fever reliever.", directions: BASIC,
  },
  {
    // Diflomol-Forte is already used by the suspension.
    slug: "diflomol-forte-tablet", name: "Diflomol-Forte Tablet", area: PO, form: T, pack: "20x10", photo: true,
    composition: "Diclofenac Potassium 50 mg + Paracetamol 325 mg",
    shortDescription: "Tablet combining diclofenac, an anti-inflammatory pain reliever, with paracetamol.", directions: BASIC,
  },
  {
    // The banner says diclofenac sodium; the pack and listing say potassium.
    slug: "diflomol-mr", name: "Diflomol-MR", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Diclofenac Potassium 50 mg + Paracetamol 325 mg + Chlorzoxazone 250 mg",
    shortDescription: "Tablet combining diclofenac, an anti-inflammatory pain reliever, with paracetamol and the muscle relaxant chlorzoxazone.", directions: BASIC,
  },
  {
    slug: "diflomol-mr-2x", name: "Diflomol-MR 2X", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Diclofenac Sodium 50 mg + Paracetamol 325 mg + Chlorzoxazone 500 mg",
    shortDescription: "Tablet combining diclofenac, an anti-inflammatory pain reliever, with paracetamol and the muscle relaxant chlorzoxazone.", directions: BASIC,
  },
  {
    slug: "diflomol-sp", name: "Diflomol-SP", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Diclofenac Potassium 50 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg",
    shortDescription: "Tablet combining diclofenac, an anti-inflammatory pain reliever, with paracetamol and the enzyme serratiopeptidase.", directions: BASIC,
  },
  {
    slug: "diflomol-xr-1000", name: "Diflomol-XR 1000", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Paracetamol 1000 mg (300 mg immediate release + 700 mg sustained release)", strength: "1000 mg",
    shortDescription: "Sustained release tablet containing paracetamol, a pain and fever reliever.", directions: BASIC,
  },
  {
    slug: "etorgesic-90", name: "Etorgesic-90", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Etoricoxib 90 mg", strength: "90 mg",
    shortDescription: "Tablet containing etoricoxib, an anti-inflammatory pain reliever.", directions: BASIC,
  },
  {
    slug: "etorgesic-p", name: "Etorgesic-P", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Etoricoxib 60 mg + Paracetamol 325 mg",
    shortDescription: "Tablet combining etoricoxib, an anti-inflammatory pain reliever, with paracetamol.", directions: BASIC,
  },
  {
    slug: "etorgesic-pg-sr", name: "Etorgesic-PG SR", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Pregabalin 75 mg (sustained release) + Etoricoxib 60 mg",
    shortDescription: "Tablet combining pregabalin, which acts on pain signalling in the nervous system, with etoricoxib, an anti-inflammatory pain reliever.", directions: BASIC,
  },
  {
    slug: "etorgesic-th", name: "Etorgesic-TH", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Etoricoxib 60 mg + Thiocolchicoside 4 mg",
    shortDescription: "Tablet combining etoricoxib, an anti-inflammatory pain reliever, with the muscle relaxant thiocolchicoside.", directions: BASIC,
  },
  {
    slug: "eyrica-mnt", name: "Eyrica-MNT", area: PO, form: T, pack: "10x1x10", photo: true,
    composition: "Pregabalin 75 mg + Nortriptyline 10 mg + Methylcobalamin 1500 mcg",
    shortDescription: "Tablet combining pregabalin and nortriptyline, which act on pain signalling in the nervous system, with methylcobalamin, a form of vitamin B12.", directions: BASIC,
  },
  {
    slug: "eyrica-nt", name: "Eyrica-NT", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Pregabalin 75 mg + Nortriptyline 10 mg",
    shortDescription: "Tablet combining pregabalin and nortriptyline, which act on pain signalling in the nervous system.", directions: BASIC,
  },
  {
    slug: "flupichem-p", name: "Flupichem-P", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Flupirtine Maleate 100 mg + Paracetamol 325 mg",
    shortDescription: "Tablet combining flupirtine, a pain reliever, with paracetamol.", directions: BASIC,
  },
  {
    slug: "gabachem-nt", name: "Gabachem-NT", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Gabapentin 400 mg + Nortriptyline 10 mg",
    shortDescription: "Tablet combining gabapentin and nortriptyline, which act on pain signalling in the nervous system.", directions: BASIC,
  },
  {
    slug: "hcwiss-qs-200", name: "HCWiss QS 200", area: PO, form: T, pack: "10x15", photo: true,
    composition: "Hydroxychloroquine Sulphate 200 mg", strength: "200 mg",
    shortDescription: "Tablet containing hydroxychloroquine sulphate.", directions: BASIC,
  },
  {
    slug: "mebalmin-1500-dt", name: "Mebalmin-1500 DT", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Methylcobalamin 1500 mcg (orally disintegrating)", strength: "1500 mcg",
    shortDescription: "Orally disintegrating tablet containing methylcobalamin, a form of vitamin B12 used in normal nerve function.", directions: BASIC,
  },
  {
    // The listing says methylcobalamin 1500 mcg and no folic acid; the pack is used.
    slug: "novacal-super", name: "Novacal-Super", area: PO, form: T, pack: "10x10", photo: true,
    composition:
      "Calcium Citrate 500 mg + Calcitriol 0.25 mcg + Vitamin K2-7 45 mcg + Cyanocobalamin 2.2 mcg + Zinc Oxide 7.5 mg + Magnesium Oxide 20 mg + L-Methylfolate 800 mcg + Omega-3 Fatty Acid 10% 150 mg + Boron 1.5 mg + Lycopene 6% 1000 mcg + Folic Acid 400 mcg",
    shortDescription: "Supplement tablet combining calcium citrate and calcitriol with vitamins, minerals and omega-3 fatty acid.", directions: BASIC,
  },
  {
    slug: "novacal-xt", name: "Novacal-XT", area: PO, form: T, pack: "10x15", photo: true,
    composition:
      "Calcium Carbonate 1250 mg (elemental calcium 500 mg) + Vitamin D3 2000 IU + Methylcobalamin 1500 mcg + L-Methylfolate Calcium 1 mg + Pyridoxal-5-Phosphate 0.5 mg",
    shortDescription: "Supplement tablet combining calcium and vitamin D3 with B vitamins.", directions: BASIC,
  },
  {
    slug: "ostovin-ct", name: "Ostovin-CT", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Calcium Citrate 1000 mg + Vitamin D3 200 IU + Zinc Sulphate 4 mg + Magnesium 100 mg",
    shortDescription: "Supplement tablet combining calcium citrate with vitamin D3, zinc and magnesium.",
    indications: ["Calcium deficiency", "Vitamin D deficiency"],
    directions: [DOCTOR, WATER, "Drink plenty of fluids.", "Leave a gap of 2 to 4 hours between this supplement and any antibiotic."],
    sideEffects: ["Nausea", "Vomiting", "Constipation", "Stomach upset", "Muscle weakness"],
    precautions: [
      "Do not use if allergic to any ingredient.",
      "Tell your doctor about kidney disease, kidney stones, or high calcium or vitamin D levels.",
      "Give to children only if prescribed by a doctor.",
      PREGNANCY,
      TELL_DOCTOR,
    ],
  },
  {
    slug: "ostovin-dgm", name: "Ostovin-DGM", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Diacerein 50 mg + Glucosamine Sulphate Potassium Chloride 750 mg + Methyl Sulfonyl Methane 250 mg",
    shortDescription: "Tablet combining diacerein, glucosamine and methyl sulfonyl methane (MSM).",
    indications: ["Mild to moderate osteoarthritis of the knee"], directions: BASIC,
  },
  {
    slug: "predichem-4", name: "Predichem-4", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Methylprednisolone 4 mg", strength: "4 mg",
    shortDescription: "Tablet containing methylprednisolone, a corticosteroid.", directions: BASIC,
  },
  {
    slug: "predichem-8", name: "Predichem-8", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Methylprednisolone 8 mg", strength: "8 mg",
    shortDescription: "Tablet containing methylprednisolone, a corticosteroid.", directions: BASIC,
  },
  {
    slug: "predichem-16", name: "Predichem-16", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Methylprednisolone 16 mg", strength: "16 mg",
    shortDescription: "Tablet containing methylprednisolone, a corticosteroid.", directions: BASIC,
  },
  {
    slug: "seclofen-mr", name: "Seclofen-MR", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Aceclofenac 100 mg + Paracetamol 325 mg + Chlorzoxazone 250 mg",
    shortDescription: "Tablet combining aceclofenac, an anti-inflammatory pain reliever, with paracetamol and the muscle relaxant chlorzoxazone.",
    indications: ["Musculoskeletal pain", "Muscle spasm", "Back pain", "Sprains and strains"],
    directions: [DOCTOR, WITH_MEAL, WATER],
    sideEffects: ["Stomach pain", "Indigestion", "Nausea", "Diarrhoea", "Dizziness or drowsiness", "Headache", "Rash or itching"],
    precautions: [NSAID_HISTORY, NO_ALCOHOL, DROWSY, PREGNANCY, TELL_DOCTOR],
  },
  {
    slug: "seclofen-p", name: "Seclofen-P", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Aceclofenac 100 mg + Paracetamol 325 mg",
    shortDescription: "Tablet combining aceclofenac, an anti-inflammatory pain reliever, with paracetamol.",
    indications: ["Osteoarthritis", "Rheumatoid arthritis", "Ankylosing spondylitis", "Muscle and joint pain"],
    directions: [DOCTOR, "Take with food.", WATER],
    sideEffects: ["Indigestion or heartburn", "Stomach pain", "Nausea", "Diarrhoea", "Dizziness", "Raised liver enzymes"],
    precautions: [
      "Not suitable with severe liver problems or impaired kidney function.",
      "Ask your doctor before use if you have asthma.",
      "Do not use before or after heart bypass surgery.",
      "Long-term use may cause stomach bleeding, especially in older people.",
      NO_OTHER_NSAID,
      NOT_PREGNANT,
    ],
    storage: COOL_DRY,
  },
  {
    slug: "seclofen-sp", name: "Seclofen-SP", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Aceclofenac 100 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg",
    shortDescription: "Tablet combining aceclofenac, an anti-inflammatory pain reliever, with paracetamol and the enzyme serratiopeptidase.",
    indications: ["Musculoskeletal pain", "Pain with swelling", "Headache", "Menstrual cramps"],
    directions: [DOCTOR, WATER],
    sideEffects: ["Stomach pain", "Loss of appetite", "Indigestion", "Nausea", "Diarrhoea", "Dizziness", "Raised liver enzymes"],
    precautions: ["Do not use if allergic to any painkiller.", NSAID_HISTORY, "Do not take more than prescribed.", NOT_CHILDREN],
  },
  {
    // The listing's link says "4mg or 8mg"; the picture says 4 mg.
    slug: "seclofen-th", name: "Seclofen-TH", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Aceclofenac 100 mg + Thiocolchicoside 4 mg",
    shortDescription: "Tablet combining aceclofenac, an anti-inflammatory pain reliever, with the muscle relaxant thiocolchicoside.",
    indications: ["Pain due to muscle spasm"],
    directions: [DOCTOR, "Take with food, or as prescribed.", WATER],
    sideEffects: ["Nausea", "Heartburn", "Vomiting", "Diarrhoea", "Stomach pain", "Raised liver enzymes"],
    precautions: [
      NSAID_HISTORY,
      FITS,
      "May affect male fertility. Ask your doctor before use.",
      "Not recommended under 18 years of age.",
      DROWSY,
      "Do not use during pregnancy or breastfeeding.",
    ],
  },
  {
    slug: "seclofen-th-forte", name: "Seclofen-TH Forte", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Aceclofenac 100 mg + Paracetamol 325 mg + Thiocolchicoside 4 mg",
    shortDescription: "Tablet combining aceclofenac, an anti-inflammatory pain reliever, with paracetamol and the muscle relaxant thiocolchicoside.",
    indications: ["Pain due to muscle spasm", "Osteoarthritis", "Rheumatoid arthritis", "Ankylosing spondylitis"],
    directions: [DOCTOR, "Take at the same time each day. Taking it with food may reduce stomach upset."],
    sideEffects: ["Diarrhoea", "Dry mouth", "Nausea", "Loss of appetite", "Vomiting", "Heartburn", "Stomach pain"],
    precautions: [
      "Do not use with serious heart problems, a stomach ulcer, bleeding problems, or after recent heart surgery.",
      NSAID_HISTORY,
      NSAID_BLEED,
      NO_OTHER_NSAID,
      NO_ALCOHOL,
      DROWSY,
      NOT_CHILDREN,
      "Do not use during pregnancy or breastfeeding unless prescribed.",
    ],
  },
  {
    slug: "seclofen-tz", name: "Seclofen-TZ", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Aceclofenac 100 mg + Tizanidine 2 mg",
    shortDescription: "Tablet combining aceclofenac, an anti-inflammatory pain reliever, with the muscle relaxant tizanidine.",
    indications: ["Rheumatoid arthritis", "Osteoarthritis"], directions: BASIC,
    sideEffects: ["Diarrhoea"],
    precautions: [
      "Long-term use or high doses may cause kidney problems.",
      "Tell your doctor about any heart failure, kidney problems or high blood pressure.",
    ],
  },
  {
    // The banner says 10x10; the pack says 20x10.
    slug: "senmol-p", name: "Senmol-P", area: PO, form: T, pack: "20x10", photo: true,
    composition: "Nimesulide 100 mg + Paracetamol 325 mg",
    shortDescription: "Tablet combining nimesulide, an anti-inflammatory pain reliever, with paracetamol.", directions: BASIC,
  },
  {
    // Sflaza-6 is already used by the suspension.
    slug: "sflaza-6-tablet", name: "Sflaza-6 Tablet", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Deflazacort 6 mg", strength: "6 mg",
    shortDescription: "Tablet containing deflazacort, a corticosteroid.", directions: BASIC,
  },
  {
    slug: "sukroz-brd", name: "Sukroz-BRD", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Trypsin 48 mg + Bromelain 90 mg + Rutoside Trihydrate 100 mg + Diclofenac Sodium 50 mg",
    shortDescription: "Tablet combining the enzymes trypsin and bromelain with rutoside and diclofenac, an anti-inflammatory pain reliever.",
    indications: ["Pain and swelling after injury or surgery", "Osteoarthritis", "Rheumatoid arthritis"],
    directions: [DOCTOR, WATER],
    sideEffects: ["Nausea", "Vomiting", "Stomach pain", "Indigestion or heartburn", "Diarrhoea", "Headache", "Dizziness"],
    precautions: ["May cause dizziness or blurred vision. Do not drive or use machines if affected."],
    storage: COOL_DRY,
  },
  {
    // The source has only an advert, no pack photo or pack size.
    slug: "swiss-curpip", name: "Swiss-Curpip", area: PO, form: T,
    composition: "Curcumin 500 mg + Piperine 10 mg",
    shortDescription: "Supplement tablet combining curcumin, from turmeric, with piperine, from black pepper.", directions: BASIC,
  },
  {
    slug: "swisseto-600-sr", name: "Swisseto-600 SR", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Etodolac 600 mg (extended release)", strength: "600 mg",
    shortDescription: "Extended release tablet containing etodolac, an anti-inflammatory pain reliever.",
    indications: ["Osteoarthritis", "Rheumatoid arthritis"],
    directions: [DOCTOR, WITH_MEAL, WATER, "Do not stop the medicine without asking your doctor."],
    sideEffects: ["Stomach pain", "Diarrhoea", "Indigestion", "Headache", "Loss of appetite", "Nausea", "Vomiting"],
    precautions: [
      LONG_TERM,
      "Tell your doctor about any past heart disease or stroke.",
      "Your doctor may check kidney and liver function during long-term use.",
      "May cause dizziness, drowsiness or blurred vision. Do not drive or use machines if affected.",
      NO_ALCOHOL,
      TELL_DOCTOR,
    ],
    storage: COOL_DRY,
  },
  {
    slug: "swissnerv-forte", name: "Swissnerv-Forte", area: PO, form: T, pack: "20x1x30", photo: true,
    composition:
      "Thiamine Mononitrate 2 mg + Riboflavin 2 mg + Pyridoxine Hydrochloride 0.5 mg + Niacinamide 25 mg + Calcium Pantothenate 1 mg + Vitamin B12 1 mcg",
    shortDescription: "Supplement tablet combining B vitamins.", directions: BASIC,
  },
  {
    slug: "swissroxin-dp-250", name: "Swissroxin-DP 250", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Naproxen 250 mg + Domperidone 10 mg",
    shortDescription: "Tablet combining naproxen, an anti-inflammatory pain reliever, with domperidone, which helps control nausea.", directions: BASIC,
  },
  {
    slug: "swissroxin-dp-500", name: "Swissroxin-DP 500", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Naproxen 500 mg + Domperidone 10 mg",
    shortDescription: "Tablet combining naproxen, an anti-inflammatory pain reliever, with domperidone, which helps control nausea.", directions: BASIC,
  },
  {
    slug: "swisstofa-5", name: "Swisstofa-5", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Tofacitinib 5 mg", strength: "5 mg",
    shortDescription: "Tablet containing tofacitinib, a JAK inhibitor.", directions: BASIC,
  },
  {
    slug: "tendochem-shot", name: "Tendochem Shot", area: PO, form: T, pack: "10x1x10", photo: true,
    composition:
      "Glucosamine Sulfate Potassium + MSM + Rosehip Extract + Chondroitin + Ginger Extract + Boswellia Serrata Extract + Collagen Type II + Sodium Hyaluronate + Multivitamins + Multiminerals",
    shortDescription: "Supplement tablet combining glucosamine, chondroitin and collagen with plant extracts, vitamins and minerals.", directions: BASIC,
  },
  {
    slug: "tovran-s", name: "Tovran-S", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Diclofenac Potassium 50 mg + Serratiopeptidase 10 mg",
    shortDescription: "Tablet combining diclofenac, an anti-inflammatory pain reliever, with the enzyme serratiopeptidase.", directions: BASIC,
  },
  {
    slug: "urinom-40", name: "Urinom-40", area: PO, form: T, pack: "10x10", photo: true,
    composition: "Febuxostat 40 mg", strength: "40 mg",
    shortDescription: "Tablet containing febuxostat, which lowers uric acid in the blood.",
    indications: ["Gout with high uric acid levels"],
    directions: [DOCTOR, "Swallow with water, with or without food.", "Take at the same time every day."],
    sideEffects: ["Diarrhoea", "Headache", "Nausea", "Swelling", "Abnormal liver function", "Rash", "Joint pain", "Gout flares"],
    precautions: ["Tell your doctor about any allergies or medical conditions before starting.", TELL_DOCTOR],
  },
];

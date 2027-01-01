/**
 * SwisscheM capsule range (source: swisschem.in product pages, pack photos and brochures, Dec 2026).
 *
 * Rules used here: a strength that looked wrong or was missing at the source is left out, never
 * guessed; text is plain facts only (no benefit claims, no prices); products whose source page has
 * no usable text simply omit those fields. See prompts/11-swisschem-capsules.md.
 */
const DOCTOR = "Take only as directed by your doctor.";
const WHOLE = "Swallow whole with a glass of water. Do not chew, crush or break.";
const COOL_DRY = "Store in a cool, dry place, away from direct sunlight. Keep out of reach of children.";
const TELL_DOCTOR = "Tell your doctor about any other medicines you are taking.";
const PREGNANCY = "If you are pregnant or breastfeeding, consult your doctor before use.";

const C = "Capsule";
const S = "Softgel";

export const MARKETED_BY = "SwisscheM Healthcare";

export const NEW_AREAS = [
  {
    slug: "anti-infectives",
    title: "Anti-infectives",
    description: "Our range of antibiotics and antifungals.",
    shortDescription: "Antibiotics and antifungals",
    order: 10,
  },
];

export const NEW_CATEGORIES = [{ slug: "sachets", title: "Sachets", order: 5 }];

export const PRODUCTS = [
  /* -------------------------------- Gastro -------------------------------- */
  {
    slug: "svanzole-dsr", name: "Svanzole-DSR", area: "gastro", form: C, pack: "10x10, 10x15", photo: true,
    composition: "Pantoprazole Sodium 40 mg (enteric coated) + Domperidone 30 mg (SR)",
    shortDescription:
      "Combines pantoprazole, a proton pump inhibitor that reduces stomach acid, with domperidone, a prokinetic that helps with nausea.",
    indications: ["Gastro-oesophageal reflux disease (GERD)", "Heartburn", "Gastric and duodenal ulcers", "Erosive oesophagitis", "Dyspepsia"],
    directions: [DOCTOR, WHOLE],
    sideEffects: ["Diarrhoea", "Stomach pain", "Flatulence", "Dry mouth", "Dizziness", "Headache"],
    precautions: [
      "Do not take if you are allergic to pantoprazole, domperidone or other proton pump inhibitors.",
      "Tell your doctor if you have liver disease, osteoporosis, or low magnesium or vitamin B12 levels.",
      "May interact with warfarin, ketoconazole, atazanavir, nelfinavir, iron supplements, ampicillin and methotrexate.",
      PREGNANCY,
    ],
    storage: COOL_DRY,
  },
  {
    slug: "svanzole-lsr", name: "Svanzole-LSR", area: "gastro", form: C, pack: "10x10",
    composition: "Pantoprazole 40 mg (enteric coated) + Levosulpiride 75 mg (SR)",
  },
  {
    slug: "svanzole-ct", name: "Svanzole-CT", area: "gastro", form: C, pack: "10x10",
    composition: "Pantoprazole (enteric coated) + Cinitapride (SR)",
  },
  {
    slug: "seroxe-dsr", name: "Seroxe-DSR", area: "gastro", form: C, pack: "10x10", photo: true,
    composition: "Esomeprazole 40 mg (enteric coated) + Domperidone 30 mg (SR)",
    shortDescription:
      "Combines esomeprazole, a proton pump inhibitor that reduces stomach acid, with domperidone, which helps food move through the upper digestive tract.",
    indications: ["Acid reflux", "Heartburn", "Indigestion", "Stomach ulcers"],
    directions: [DOCTOR, "Usually taken in the morning, about one hour before food.", WHOLE],
    sideEffects: ["Nausea", "Diarrhoea", "Flatulence", "Headache", "Vomiting"],
    precautions: [
      "Tell your doctor if symptoms continue after 14 days.",
      "Long-term use can lower magnesium levels and weaken bones.",
      "Avoid alcohol while taking this medicine.",
    ],
  },
  {
    slug: "seroxe-lsr", name: "Seroxe-LSR", area: "gastro", form: C, pack: "10x10",
    composition: "Esomeprazole 40 mg (enteric coated) + Levosulpiride (SR)",
    shortDescription:
      "Combines esomeprazole, which reduces stomach acid, with levosulpiride, which helps food move through the digestive tract.",
    indications: ["Gastro-oesophageal reflux disease (GERD)", "Heartburn", "Indigestion", "Functional dyspepsia"],
    directions: [DOCTOR, "Usually taken before a meal, preferably in the morning.", WHOLE],
    sideEffects: ["Headache", "Nausea", "Mild diarrhoea", "Dry mouth", "Drowsiness"],
    precautions: [
      "Tell your doctor if you have watery diarrhoea, fever or stomach pain that does not go away.",
      "Avoid alcohol while taking this medicine.",
      "Long-term use can weaken bones. Do not take it for longer than prescribed.",
    ],
    storage: COOL_DRY,
  },
  {
    slug: "rozve-dsr", name: "Rozve-DSR", area: "gastro", form: C, pack: "10x15", photo: true,
    composition: "Rabeprazole Sodium 20 mg (enteric coated) + Domperidone 30 mg (SR)",
    indications: ["Gastro-oesophageal reflux disease (GERD)", "Heartburn", "Chronic gastritis", "Gastric and duodenal ulcers", "Dyspepsia"],
  },
  {
    slug: "rozve-lsr", name: "Rozve-LSR", area: "gastro", form: C, pack: "10x10", photo: true,
    composition: "Rabeprazole Sodium 20 mg (enteric coated) + Levosulpiride 75 mg (SR)",
    shortDescription:
      "Combines rabeprazole, which reduces stomach acid, with levosulpiride, which helps food move through the stomach.",
    indications: ["Acid reflux", "Heartburn", "Indigestion", "Functional dyspepsia"],
    directions: [DOCTOR, "Usually taken before a meal, preferably in the morning.", WHOLE],
    sideEffects: [
      "Nausea", "Vomiting", "Diarrhoea", "Flatulence", "Abdominal pain", "Headache", "Dizziness", "Weakness", "Drowsiness",
      "Absence of menstrual periods", "Breast enlargement in men", "Unusual production of breast milk", "Changes in libido",
    ],
    precautions: [
      "Tell your doctor if you have watery diarrhoea, fever or stomach pain that does not stop.",
      "Avoid alcohol while taking this medicine.",
      "Long-term use can weaken bones. Take it only for as long as your doctor advises.",
    ],
    storage: "Store in a cool, dry and dark place. Keep out of reach of children.",
  },
  {
    slug: "rozve-it", name: "Rozve-IT", area: "gastro", form: C, pack: "10x10",
    composition: "Rabeprazole Sodium 20 mg (enteric coated) + Itopride Hydrochloride 150 mg (SR)",
  },
  {
    slug: "senzyme", name: "Senzyme", area: "gastro", form: C, pack: "10x10", photo: true,
    composition: "Alpha-Galactosidase + Lipase + Alpha-Amylase + Protease + Lactase",
    shortDescription:
      "A combination of digestive enzymes that help break down carbohydrates, fats, starch, proteins and lactose.",
    indications: ["Indigestion", "Bloating and gas linked to difficulty digesting certain foods"],
    directions: [DOCTOR, "Take before or during meals with enough water."],
    sideEffects: ["Nausea", "Stomach discomfort", "Bloating or gas", "Diarrhoea or constipation", "Abdominal cramps", "Headache"],
    precautions: ["Do not exceed the prescribed dose.", PREGNANCY],
  },
  {
    slug: "frulac", name: "Frulac", area: "gastro", form: C, pack: "10x10", photo: true,
    composition: "Prebiotic 100 mg + Probiotics 2.5 billion cells with S. boulardii",
  },
  {
    slug: "seclofen-dr", name: "Seclofen-DR", area: "gastro", form: C, pack: "10x10",
    composition: "Aceclofenac 100 mg + Drotaverine Hydrochloride 80 mg",
    shortDescription:
      "Combines aceclofenac, which reduces pain and inflammation, with drotaverine, which relaxes smooth muscle.",
    indications: ["Abdominal pain", "Abdominal cramps and spasms"],
    directions: [DOCTOR, "Take with food."],
    sideEffects: ["Nausea or vomiting", "Upset stomach or indigestion", "Dry mouth", "Mild dizziness or sleepiness"],
    precautions: [TELL_DOCTOR],
  },

  /* ----------------------------- Pain & Ortho ----------------------------- */
  {
    slug: "seclofen-rz", name: "Seclofen-RZ", area: "pain-ortho", form: C, pack: "10x10", photo: true,
    composition: "Rabeprazole 20 mg (enteric coated) + Aceclofenac 200 mg (SR)",
  },
  {
    slug: "swissoxa-200", name: "Swissoxa-200", area: "pain-ortho", form: C, pack: "10x1x10",
    composition: "Oxaceprol 200 mg", strength: "200 mg",
  },
  {
    slug: "eyrica-300", name: "Eyrica-300", area: "pain-ortho", form: C, photo: true,
    composition: "Pregabalin 300 mg", strength: "300 mg",
  },
  {
    // Source prints methylcobalamin as "750MG" (almost certainly mcg): strength left out.
    slug: "eyrica-m", name: "Eyrica-M", area: "pain-ortho", form: C, pack: "10x10", photo: true,
    composition: "Pregabalin 75 mg + Methylcobalamin",
    shortDescription:
      "Combines pregabalin, which acts on pain signalling in the nervous system, with methylcobalamin, a form of vitamin B12 used in normal nerve function.",
    indications: ["Neuropathic pain"],
    directions: [DOCTOR],
    precautions: ["Pregabalin can cause sedation. Use only under medical supervision."],
  },
  {
    // Listing says "1500MG"; the brochure confirms 1500 mcg.
    slug: "mebalmin-forte", name: "Mebalmin-Forte", area: "pain-ortho", form: C, pack: "10x10", photo: true,
    composition:
      "Methylcobalamin 1500 mcg + Alpha Lipoic Acid 100 mg + Thiamine Mononitrate 10 mg + Pyridoxine Hydrochloride 3 mg + Folic Acid 1.5 mg",
    indications: ["Diabetic neuropathy", "Peripheral neuropathy", "Neuralgia", "Vitamin deficiency", "Pernicious anaemia"],
  },
  {
    // Source prints "Calcium carbonate 0.25MG + Calcitriol 500MG" (looks swapped): strengths left out.
    slug: "ostovin-cz", name: "Ostovin-CZ", area: "pain-ortho", form: S, pack: "10x10", photo: true,
    composition: "Calcium Carbonate + Calcitriol + Zinc",
    indications: ["Renal bone disease", "Hyperparathyroidism", "Osteomalacia", "Rickets", "Calcium needs in pregnancy and lactation"],
  },
  {
    slug: "ostovin-forte-k2-7", name: "Ostovin-Forte K2 7", area: "pain-ortho", form: S, pack: "10x1x10", photo: true,
    composition:
      "Calcium Carbonate + Calcitriol + Zinc Sulphate + Magnesium Sulphate + Methylcobalamin + Vitamin K2-7 + L-Methyl Folate",
  },
  {
    slug: "ostovin-d3", name: "Ostovin-D3", area: "pain-ortho", form: S, pack: "10x1x8", photo: true,
    composition: "Cholecalciferol 60,000 IU", strength: "60,000 IU",
  },
  {
    slug: "ostovin-d3-sachet", name: "Ostovin-D3 Sachet", area: "pain-ortho", form: "Sachet/Powder", pack: "20x1 g", photo: true,
    composition: "Cholecalciferol 60,000 IU granules", strength: "60,000 IU",
    shortDescription: "Vitamin D3 granules. Vitamin D3 helps the body absorb calcium and phosphorus.",
    indications: ["Vitamin D deficiency"],
    directions: [DOCTOR, "Empty the sachet into a glass, add a little water, mix well and drink all of it."],
    sideEffects: ["Nausea or vomiting", "Headache", "Tiredness or weakness", "Metallic taste", "Allergic reactions (uncommon)"],
    precautions: ["Do not take more than the advised amount.", TELL_DOCTOR],
    storage: COOL_DRY,
  },

  /* ---------------------------- Anti-infectives ---------------------------- */
  {
    slug: "emicillin-500", name: "Emicillin-500", area: "anti-infectives", form: C, pack: "10x2x10", photo: true,
    composition: "Amoxycillin IP 500 mg", strength: "500 mg",
  },
  {
    slug: "emcillin-clb", name: "Emcillin-CLB", area: "anti-infectives", form: C, pack: "10x10", photo: true,
    composition: "Amoxycillin 250 mg + Cloxacillin 250 mg + Lactic Acid Bacillus 60 million spores",
  },
  {
    slug: "doxychem-lb", name: "Doxychem-LB", area: "anti-infectives", form: C, pack: "10x10", photo: true,
    composition: "Doxycycline + Lactic Acid Bacillus",
  },
  {
    // Listed under capsules, but the pack and page say tablets. Source pack size "30ML" is wrong: left out.
    slug: "zimnex-of", name: "Zimnex-OF", area: "anti-infectives", category: "tablets", form: "Tablet", photo: true,
    composition: "Cefixime 200 mg + Ofloxacin 200 mg",
    shortDescription: "A combination of two antibiotics, cefixime and ofloxacin. It does not work against viral infections such as colds and flu.",
    indications: ["Bacterial infections of the ear, sinuses, throat and lungs", "Urinary tract infections", "Skin and soft tissue infections", "Typhoid fever"],
    directions: [DOCTOR, WHOLE, "Take at the same time every day, and complete the full course even if you feel better."],
    sideEffects: ["Stomach pain", "Diarrhoea", "Flatulence", "Nausea", "Vomiting"],
    precautions: [
      "Tell your doctor about any allergies and medicines you have taken recently.",
      "Consult your doctor first if you have epilepsy, or kidney or liver problems.",
      "People with diabetes should consult their doctor, as it can lower blood sugar.",
      PREGNANCY,
    ],
    storage: "Store in a dry place, away from direct sunlight. Keep out of reach of children.",
  },
  {
    slug: "itrachem-100", name: "Itrachem 100", area: "anti-infectives", form: C, pack: "10x1x10", photo: true,
    composition: "Itraconazole 100 mg", strength: "100 mg",
    shortDescription: "Contains itraconazole, an antifungal medicine that stops the growth of fungi.",
    indications: ["Fungal infections of the mouth and throat", "Fungal infections of the fingernails and toenails", "Fungal infections of the lungs"],
    directions: [DOCTOR, "Usually taken with a meal, at the same time each day.", WHOLE],
    sideEffects: ["Nausea", "Vomiting", "Diarrhoea", "Headache", "Dizziness", "Blurred vision"],
    precautions: [
      "Not for people who have had heart failure.",
      "Do not take with fentanyl.",
      "Tell your doctor if you have kidney, liver, heart or lung problems.",
      "Stop and get medical help if your hands or feet feel numb or tingly.",
      "Avoid alcohol while taking this medicine.",
      "May harm an unborn baby. Consult your doctor if you are pregnant, planning a pregnancy or breastfeeding.",
    ],
  },
  {
    slug: "itrachem-200", name: "Itrachem 200", area: "anti-infectives", form: C, pack: "10x1x10", photo: true,
    composition: "Itraconazole BP 200 mg", strength: "200 mg",
    shortDescription: "Contains itraconazole, an antifungal medicine that stops the growth of fungi.",
    indications: ["Fungal infections of the nails and skin", "Oral thrush (candidiasis)", "Vaginal yeast infections", "Systemic fungal infections"],
    directions: [DOCTOR, "Take with food, at the same time every day.", WHOLE, "Complete the full course even if you feel better."],
    sideEffects: ["Nausea or upset stomach", "Headache", "Dizziness", "Diarrhoea or constipation"],
    precautions: [
      // From the Itrachem 100 page: same active ingredient, so the same warnings apply.
      "Not for people who have had heart failure.",
      "Do not take with fentanyl.",
      "Do not take antacids within two hours of this medicine.",
      "Tell your doctor about yellowing of the eyes or skin, dark urine or stomach pain. Liver function may need checking.",
      "Use reliable contraception while taking this medicine.",
      TELL_DOCTOR,
    ],
    storage: COOL_DRY,
  },

  /* --------------------------------- Gynae --------------------------------- */
  {
    slug: "swissgest-100", name: "Swissgest-100", area: "gynae", form: S, pack: "10x10", photo: true,
    composition: "Progesterone IP 100 mg", strength: "100 mg",
    directions: ["Use only as directed by the physician.", "For oral, vaginal or rectal use."],
    precautions: ["For use by adult women only."],
    storage: "Store in a cool, dry and dark place below 25°C. Protect from light, heat and moisture. Keep out of reach of children.",
  },
  {
    slug: "swissgest-200", name: "Swissgest-200", area: "gynae", form: S, pack: "10x10", photo: true,
    composition: "Progesterone 200 mg", strength: "200 mg",
    shortDescription: "Contains progesterone, a hormone involved in the menstrual cycle and in preparing the lining of the uterus.",
    indications: [
      "Missed or irregular menstrual periods linked to low progesterone",
      "Protection of the uterine lining during oestrogen replacement therapy",
      "Luteal phase support in fertility treatment such as IVF",
    ],
    directions: ["Use only as directed by your doctor.", "For oral, vaginal or rectal use."],
    sideEffects: ["Drowsiness", "Dizziness or lightheadedness", "Headache", "Mild stomach upset or bloating", "Breast tenderness", "Mood changes"],
    precautions: ["Use during pregnancy only under the supervision of a doctor."],
    storage: COOL_DRY,
  },
  {
    slug: "swissgest-400-sr", name: "Swissgest-400 SR", area: "gynae", form: S, pack: "10x1x10",
    composition: "Natural Micronised Progesterone 400 mg (SR)", strength: "400 mg",
  },
  {
    slug: "clindachem-cl", name: "Clindachem-CL", area: "gynae", form: S, pack: "10x1x7", photo: true,
    composition: "Clindamycin Phosphate + Clotrimazole (soft gelatin vaginal suppositories)",
    shortDescription: "Soft gelatin vaginal suppositories combining clindamycin, an antibiotic, with clotrimazole, an antifungal.",
    indications: ["Bacterial vaginosis", "Vaginal yeast infection (candidiasis)", "Trichomoniasis"],
    directions: [
      "For vaginal use only. Do not swallow.",
      "Use only as directed by your doctor.",
      "Wash your hands before and after use.",
      "Lie on your back and gently insert the suppository into the vagina with the applicator or a clean finger.",
    ],
    sideEffects: ["Vaginal burning sensation", "Itching", "Irritation"],
    precautions: [
      "Do not use if you are allergic to clindamycin or clotrimazole.",
      "Tell your doctor if you have diabetes, a weak immune system, liver or kidney problems, or colitis.",
      "May weaken latex condoms, diaphragms and cervical caps.",
    ],
  },
  {
    slug: "folichem-d", name: "Folichem-D", area: "gynae", form: S, pack: "10x1x10", photo: true,
    composition: "Docosahexaenoic Acid (DHA) + Folic Acid + Vitamin B12",
    shortDescription: "A nutritional supplement with DHA, folic acid and vitamin B12.",
    indications: ["Nutritional supplementation in pregnancy", "Folic acid and vitamin B12 deficiency"],
    directions: [DOCTOR, WHOLE],
    sideEffects: ["Mild nausea", "Upset stomach", "Unpleasant or metallic taste", "Gas, bloating or mild diarrhoea", "Loss of appetite"],
    precautions: ["Avoid antacids for two hours before and after taking it.", TELL_DOCTOR],
    storage: COOL_DRY,
  },

  /* --------------------------------- Urology --------------------------------- */
  {
    slug: "silochem-d8", name: "Silochem-D8", area: "urology", form: C, pack: "10x10",
    composition: "Silodosin 8 mg + Dutasteride 0.5 mg",
  },
  {
    slug: "dutechem", name: "Dutechem", area: "urology", form: S, pack: "3x30", photo: true,
    composition: "Dutasteride IP",
    shortDescription: "Contains dutasteride, which reduces the size of an enlarged prostate by lowering dihydrotestosterone (DHT).",
    indications: ["Benign prostatic hyperplasia (enlarged prostate) and related urinary symptoms"],
    directions: [DOCTOR, "Take at the same time each day, with or without food.", WHOLE],
    sideEffects: ["Difficulty getting or keeping an erection", "Decreased sexual desire", "Reduced semen volume", "Breast swelling or tenderness"],
    precautions: [
      "It may take 3 to 6 months to see the full effect.",
      "Do not donate blood for 6 months after the last dose.",
      "Not intended for women. Exposure during pregnancy can harm a developing male baby.",
    ],
    storage: COOL_DRY,
  },
  {
    slug: "novamom-q-10", name: "Novamom Q-10", area: "urology", form: C, pack: "10x1x10", photo: true,
    composition: "Coenzyme Q10 + Lycopene + Omega-3 + EPA + DHA + Vitamins & Minerals",
    indications: ["Oligospermia", "Male infertility", "Idiopathic infertility"],
  },

  /* ------------------------------- Respiratory ------------------------------- */
  {
    slug: "abrochem-100", name: "Abrochem-100", area: "respiratory", form: C, pack: "10x10",
    composition: "Acebrophylline 100 mg", strength: "100 mg",
    shortDescription: "Contains acebrophylline, a bronchodilator that opens the airways and also thins mucus.",
    indications: ["Asthma", "Chronic obstructive pulmonary disease (COPD)"],
    directions: [DOCTOR, "Take after meals to avoid stomach upset.", WHOLE],
    sideEffects: ["Nausea", "Vomiting", "Upset stomach", "Headache", "Restlessness"],
    precautions: [
      "Do not take if you are allergic to acebrophylline, ambroxol or theophylline.",
      "Not for people with irregular heartbeat, low or unstable blood pressure, liver or kidney disease, or a previous heart attack.",
      "Tell your doctor if you have an overactive thyroid, heart failure, high blood pressure, fits or stomach ulcers.",
      "May lower potassium levels, which may need regular checks.",
      "See a doctor straight away if your breathing gets worse.",
      PREGNANCY,
    ],
    storage: COOL_DRY,
  },
  {
    slug: "dxcy-kuff", name: "Dxcy-Kuff", area: "respiratory", form: S, pack: "10x10", photo: true,
    composition: "Dextromethorphan Hydrobromide + Phenylephrine Hydrochloride + Chlorpheniramine Maleate",
    shortDescription: "Combines a cough suppressant, a decongestant and an antihistamine.",
    indications: ["Dry cough", "Nasal congestion", "Runny nose and sneezing", "Cold and allergy symptoms"],
    directions: [DOCTOR, WHOLE],
    sideEffects: ["Drowsiness", "Dizziness or lightheadedness", "Dry mouth, nose or throat", "Nausea or mild upset stomach", "Headache"],
    precautions: [
      "May cause drowsiness. Take care when driving or operating machinery.",
      "Stop and see your doctor if the cough lasts more than a week, or comes with fever, rash or a persistent headache.",
      "Use in children only on a doctor's advice.",
    ],
    storage: COOL_DRY,
  },
  {
    slug: "vapochem-ease", name: "Vapochem-Ease", area: "respiratory", form: S, pack: "10x10", photo: true,
    composition: "Menthol + Terpineol Oil + Chlorothymol + Camphor + Eucalyptus Oil",
    // The source is contradictory here: it says to swallow the capsule, though these ingredients are
    // normally inhaled. No route is stated until SwisscheM confirms it from the pack.
    shortDescription: "Soft gelatin capsules with menthol, camphor and eucalyptus oil for cold symptoms.",
    indications: ["Blocked nose", "Symptoms of the common cold"],
    directions: ["Use only as directed on the pack or by your doctor."],
    precautions: ["Do not use if you are allergic to any of the ingredients.", "Read the label before use."],
    storage: COOL_DRY,
  },

  /* ------------------------------ Nutraceuticals ------------------------------ */
  {
    slug: "rosefe-forte", name: "Rosefe-Forte", area: "nutraceuticals", form: C, pack: "10x15", photo: true,
    composition:
      "Carbonyl Iron 100 mg + Folic Acid 1.5 mg + Vitamin B12 15 mcg + Zinc Sulphate Monohydrate 61.8 mg (elemental zinc 22.5 mg)",
    shortDescription: "A combination of iron, folic acid, vitamin B12 and zinc.",
    indications: ["Iron deficiency anaemia", "Deficiency of iron, folic acid, vitamin B12 or zinc"],
    directions: [DOCTOR, WHOLE],
    sideEffects: ["Dark or black stools", "Constipation or diarrhoea", "Upset stomach", "Mild nausea", "Temporary loss of appetite"],
    precautions: ["Avoid antacids for two hours before and after taking it.", TELL_DOCTOR, "Use in pregnancy only on a doctor's advice."],
    storage: COOL_DRY,
  },
  {
    slug: "eviochem", name: "Eviochem", area: "nutraceuticals", form: S, pack: "10x10", photo: true,
    composition: "Vitamin E 400 mg", strength: "400 mg",
  },
  {
    slug: "eviochem-c", name: "Eviochem-C", area: "nutraceuticals", form: S, pack: "10x10",
    composition: "Natural Vitamin E 400 IU + Vitamin C 150 mg",
  },
  {
    slug: "e-megachem", name: "E-Megachem", area: "nutraceuticals", form: S, pack: "3x10", photo: true,
    composition: "Natural Vitamin E 400 IU + Omega-3 Fatty Acid + Wheat Germ Oil",
    shortDescription: "A nutritional supplement with natural vitamin E, omega-3 fatty acid and wheat germ oil.",
    directions: [DOCTOR],
    sideEffects: ["Nausea", "Bloating", "Stomach discomfort", "Burping"],
    precautions: ["Tell your doctor if you are allergic to omega-3 fatty acids, fish, peanut or soy.", PREGNANCY],
    storage: "Store at room temperature, away from direct sunlight. Keep out of reach of children.",
  },
  {
    slug: "megachem", name: "Megachem", area: "nutraceuticals", form: S, pack: "10x10", photo: true,
    composition: "Flaxseed Oil containing Omega 3, 6 & 9 Fatty Acids",
    shortDescription: "A flaxseed oil supplement that provides omega 3, 6 and 9 fatty acids.",
    directions: [DOCTOR, "May be taken with food to avoid stomach upset."],
    sideEffects: ["Heartburn or indigestion", "Belching", "Bloating or gas", "Unusual or unpleasant taste", "Stomach discomfort"],
    precautions: [
      "Do not take more than your doctor or the label recommends.",
      "Tell your doctor if you have heart, liver or kidney disease, or a history of kidney stones.",
      PREGNANCY,
    ],
    storage: "Store at room temperature, away from direct light and moisture. Keep out of reach of children.",
  },
  {
    slug: "megachem-g", name: "Megachem-G", area: "nutraceuticals", form: S, pack: "10x10", photo: true,
    composition: "Ginseng with Vitamins, Minerals & Antioxidants",
  },
  {
    slug: "swissprime", name: "Swissprime", area: "nutraceuticals", form: S, pack: "3x10", photo: true,
    composition: "Evening Primrose Oil 500 mg + Cod Liver Oil 300 mg",
    indications: ["Premenstrual syndrome (PMS)", "Mastalgia (breast pain)", "Menopausal symptoms"],
  },
  {
    slug: "swissvit-od", name: "Swissvit-OD", area: "nutraceuticals", form: C, pack: "10x10", photo: true,
    composition: "Multivitamin, Multimineral & Antioxidant",
    indications: ["Nutritional supplementation during convalescence", "Fatigue", "Metabolic stress"],
  },
  {
    slug: "swissvit-9g", name: "Swissvit 9G", area: "nutraceuticals", form: S, pack: "10x1x10", photo: true,
    composition:
      "Omega-3 Fatty Acid (EPA, DHA), Ginseng, Grape Seed, Guggul, Glycyrrhiza glabra, Green Tea, Ginkgo Biloba, Ginger, Garlic & Green Coffee Bean Extracts, Multivitamin, Multimineral & Antioxidant",
  },
  {
    // The source never says what it contains, so it stays a draft until composition is filled in.
    slug: "swissvit-12g", name: "Swissvit-12G", area: "nutraceuticals", form: S, pack: "10x1x10", draft: true,
  },
  {
    slug: "lypcip", name: "Lypcip", area: "nutraceuticals", form: S, pack: "10x10", photo: true,
    composition: "Lycopene, Betacarotene, Grape Seed Extract, Lutein, Multivitamins & Multiminerals",
    indications: ["General debility", "Oxidative stress"],
  },
  {
    // Source prints selenium dioxide as "100MG" (almost certainly mcg): strength left out.
    slug: "lypcip-forte-q10", name: "Lypcip-Forte Q10", area: "nutraceuticals", form: S, pack: "10x1x10", photo: true,
    composition:
      "Coenzyme Q10 100 mg + Lycopene 5000 mcg + L-Arginine 100 mg + Zinc Sulphate 62.5 mg + Folic Acid 1.5 mg + Selenium Dioxide",
  },
  {
    slug: "essex-forte", name: "Essex-Forte", area: "nutraceuticals", form: C, pack: "10x10", photo: true,
    composition: "Ginseng, Multivitamin & Multimineral",
    shortDescription: "A nutritional supplement with ginseng, vitamins and minerals.",
    directions: [DOCTOR],
    storage: "Store between 10°C and 30°C.",
  },
  {
    slug: "becochem", name: "Becochem", area: "nutraceuticals", form: C, pack: "10x10", photo: true,
    composition: "Lactic Acid Bacillus + B-Complex with Vitamins",
  },
  {
    slug: "ostovin-4g", name: "Ostovin-4G", area: "nutraceuticals", form: S, pack: "3x10", photo: true,
    composition:
      "Omega-3 Fatty Acid, Green Tea, Ginkgo Biloba, Ginseng & Grape Seed Extracts, Vitamins, Minerals, Antioxidants & Trace Elements",
    shortDescription: "A nutritional supplement with omega-3 fatty acid, plant extracts, vitamins, minerals and antioxidants.",
    directions: [DOCTOR, "Usually taken once a day after a meal."],
    storage: "Store in a cool, dry place. Keep out of reach of children.",
  },
];

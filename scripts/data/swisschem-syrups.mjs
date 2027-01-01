/**
 * SwisscheM syrups, paediatric syrups and oral drops
 * (source: swisschem.in/product-category/syrups and /pediatric-syrup, Jan 2027).
 *
 * Same rules as swisschem-capsules.mjs: conflicting strengths are left out, never guessed; plain
 * facts only; no prices or dose amounts. Many source pages give only a name, composition and pack
 * size, so those products have no uses or side effects here.
 * See prompts/15-swisschem-syrups.md, including the source text that must not be used.
 */
const DOCTOR = "Use only as directed by your doctor.";
const SHAKE = "Shake the bottle well before each use.";
const MEASURE = "Measure the dose with the cup or measuring device in the pack, not a household spoon.";
const FOOD_OR_NOT = "May be taken with or without food.";
const PREGNANCY = "Ask your doctor before use if you are pregnant, planning a pregnancy or breastfeeding.";
const TELL_DOCTOR = "Tell your doctor about any other medicines or supplements being taken.";
const INGREDIENT_ALLERGY = "Do not use if allergic to any of the ingredients.";
const DROWSY = "May cause drowsiness or dizziness. Do not drive or use machines if affected.";
const NO_ALCOHOL = "Avoid alcohol while using this medicine.";
const SUNLIGHT = "Store away from direct sunlight. Keep out of reach of children.";

const DROPS = "oral-drops";
const SUSP = "Suspension";
const SYRUP = "Syrup";
const BASIC = [DOCTOR, SHAKE, MEASURE];

export const NEW_CATEGORIES = [{ slug: DROPS, title: "Oral drops", order: 7 }];

export const PRODUCTS = [
  /* ----------------------------------- Gastro ---------------------------------- */
  {
    // The capsule with the same brand name already uses the slug "senzyme". Listed twice at the source.
    slug: "senzyme-syrup", name: "Senzyme Syrup", area: "gastro", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Fungal Diastase 50 mg + Pepsin 10 mg",
    shortDescription: "Digestive enzyme syrup. Fungal diastase helps break down starch, and pepsin helps break down protein.",
    indications: ["Indigestion", "Heartburn", "Gas and bloating", "Upper abdominal discomfort", "Loss of appetite"],
    directions: [DOCTOR, SHAKE, MEASURE, "Best taken after meals."],
    sideEffects: ["Abdominal pain", "Diarrhoea", "Nausea", "Vomiting", "Heartburn", "Painful urination", "Skin rash"],
    precautions: [
      "Tell your doctor if you have ever had acute pancreatitis.",
      "May contain sugar. Use with care if you have diabetes, and tell your doctor about any diabetes medicines.",
      PREGNANCY,
      NO_ALCOHOL,
    ],
    storage: SUNLIGHT,
  },
  {
    slug: "ranichem", name: "Ranichem", area: "gastro", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Ranitidine Oral Solution USP",
    shortDescription: "Oral solution containing ranitidine, an H2 blocker that reduces the amount of acid made by the stomach.",
    indications: ["Acid reflux (GERD)", "Stomach and duodenal ulcers", "Erosive oesophagitis", "Zollinger-Ellison syndrome"],
    directions: [DOCTOR, MEASURE, FOOD_OR_NOT],
    sideEffects: ["Headache", "Diarrhoea or constipation", "Nausea and vomiting", "Abdominal pain", "Dizziness", "Allergic reactions"],
    precautions: [
      "Tell your doctor about any past health problems or allergies.",
      PREGNANCY,
      TELL_DOCTOR,
      "Impurities have been a concern with ranitidine products. Ask your doctor for current advice.",
      "Long-term use needs regular check-ups.",
    ],
  },
  {
    slug: "acitrap-m", name: "Acitrap-M", area: "gastro", form: SUSP, pack: "170 ml", photo: true,
    composition: "Magaldrate 400 mg + Simethicone 20 mg",
    shortDescription: "Antacid and antiflatulent suspension containing magaldrate and simethicone.",
    directions: BASIC,
  },
  {
    slug: "acitrap-d", name: "Acitrap-D", area: "gastro", form: SUSP, pack: "170 ml", photo: true,
    composition: "Magaldrate 480 mg + Simethicone 20 mg + Domperidone 10 mg",
    shortDescription: "Mango flavoured suspension combining an antacid, an antiflatulent and domperidone.",
    directions: BASIC,
  },
  {
    slug: "acitrap-o", name: "Acitrap-O", area: "gastro", form: SUSP, pack: "200 ml", photo: true,
    composition: "Sucralfate 1000 mg + Oxetacaine 20 mg",
    shortDescription: "Suspension combining sucralfate, which coats the stomach lining, with oxetacaine, a local anaesthetic.",
    directions: BASIC,
  },
  {
    slug: "constefree", name: "Constefree", area: "gastro", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Lactulose Concentrate 3.35 g",
    shortDescription: "Sugar free syrup containing lactulose, an osmotic laxative.",
    directions: BASIC,
  },
  {
    slug: "tumtone", name: "Tumtone", area: "gastro", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Cyproheptadine Hydrochloride 2 mg + Tricholine Citrate 275 mg",
    shortDescription: "Syrup containing cyproheptadine hydrochloride and tricholine citrate.",
    directions: BASIC,
  },
  {
    slug: "livchem", name: "Livchem", area: "gastro", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Ayurvedic Liver Tonic",
    shortDescription: "Ayurvedic liver tonic in syrup form.",
    directions: BASIC,
  },
  {
    slug: "novalive-zs", name: "Novalive-ZS", area: "gastro", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Liver tonic with Enzymes, Silymarin & Kalmegh (41 ingredients)",
    shortDescription: "Liver tonic syrup with enzymes, silymarin and kalmegh.",
    directions: BASIC,
  },
  {
    slug: "hepatochem", name: "Hepatochem", area: "gastro", form: SUSP, pack: "200 ml", photo: true,
    composition: "Silymarin + Vitamin B-Complex",
    shortDescription: "Suspension containing silymarin with B vitamins.",
    directions: BASIC,
  },

  /* -------------------------------- Respiratory -------------------------------- */
  {
    slug: "khustus", name: "Khustus", area: "respiratory", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Terbutaline Sulphate 1.25 mg + Guaiphenesin 50 mg + Bromhexine Hydrochloride 2 mg + Menthol 0.5 mg",
    shortDescription: "Cough syrup combining a bronchodilator, an expectorant, a mucolytic and menthol.",
    directions: BASIC,
  },
  {
    // Menthol strength left out: the source gives 2.5 g and 2.5 mg, and the bottle label looks different again.
    slug: "amgrot", name: "Amgrot", area: "respiratory", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Ambroxol Hydrochloride 15 mg + Terbutaline Sulphate 1.25 mg + Guaiphenesin 50 mg + Menthol",
    shortDescription: "Cough syrup that loosens thick mucus and opens the airways.",
    indications: ["Cough with mucus", "Chest and throat congestion"],
    directions: [DOCTOR, SHAKE, MEASURE, FOOD_OR_NOT],
    sideEffects: ["Dizziness", "Headache", "Rash or hives", "Tremors", "Fast heartbeat or palpitations", "Nausea", "Stomach discomfort", "Diarrhoea", "Vomiting"],
    precautions: [
      "Use with care in people with heart, liver or kidney disease, stomach ulcer, high blood pressure, or thyroid or lung disorders.",
      "Tell your doctor if you have diabetes, as it may affect blood sugar levels.",
      "May lower potassium levels in the blood.",
      "Tell your doctor if you have ever had seizures (fits).",
      PREGNANCY,
      NO_ALCOHOL,
    ],
    storage: SUNLIGHT,
  },
  {
    slug: "dxcy", name: "Dxcy", area: "respiratory", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Dextromethorphan Hydrobromide 10 mg + Chlorpheniramine Maleate 2 mg + Phenylephrine Hydrochloride 5 mg",
    shortDescription: "Syrup combining a cough suppressant, an antihistamine and a decongestant.",
    directions: BASIC,
    // Not on the source page; added with the user's approval (prompt 15).
    precautions: ["Not for children under 4 years."],
  },
  {
    // Strengths left out: the source gives dextromethorphan as both 5 mg and 10 mg.
    slug: "dxcy-junior", name: "Dxcy-Junior", area: "respiratory", form: SYRUP, pack: "60 ml", photo: true,
    composition: "Dextromethorphan Hydrobromide + Chlorpheniramine Maleate",
    shortDescription: "Syrup combining a cough suppressant and an antihistamine.",
    indications: ["Dry cough", "Runny nose", "Sneezing", "Watery eyes", "Throat irritation"],
    directions: [DOCTOR, SHAKE, MEASURE, FOOD_OR_NOT],
    sideEffects: ["Upset stomach", "Sleepiness", "Dizziness"],
    precautions: [
      "Tell your doctor if the cough lasts more than 7 days.",
      "Not suitable for people with liver disease unless a doctor advises it.",
      PREGNANCY,
      DROWSY,
      NO_ALCOHOL,
    ],
  },
  {
    slug: "tuschem-plus", name: "Tuschem-Plus", area: "respiratory", form: SYRUP, pack: "100 ml",
    composition: "Levodropropizine 30 mg + Chlorpheniramine Maleate 2 mg",
    shortDescription: "Syrup combining levodropropizine, a cough suppressant, and an antihistamine.",
    directions: BASIC,
  },
  {
    slug: "sentolin", name: "Sentolin", area: "respiratory", form: SYRUP, pack: "100 ml",
    composition: "Salbutamol 2 mg", strength: "2 mg",
    shortDescription: "Syrup containing salbutamol, a bronchodilator that relaxes the airway muscles.",
    directions: BASIC,
  },
  {
    slug: "sentolin-a", name: "Sentolin-A", area: "respiratory", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Levosalbutamol Sulphate + Ambroxol Hydrochloride + Guaiphenesin",
    shortDescription: "Sugar free, mixed fruit flavoured syrup that thins mucus and relaxes the airways.",
    indications: ["Cough with mucus"],
    directions: [DOCTOR, MEASURE, FOOD_OR_NOT, "Drink plenty of fluids."],
    sideEffects: ["Sleepiness", "Headache", "Nausea", "Vomiting", "Skin rash", "Tremor", "Stomach upset", "Diarrhoea"],
    precautions: ["Tell your doctor about any kidney or liver problems.", PREGNANCY, TELL_DOCTOR, "Do not share this medicine with anyone else."],
  },

  /* ------------------------ Anti-infectives and paediatric ------------------------ */
  {
    slug: "azynex-200", name: "Azynex-200", area: "anti-infectives", form: SUSP, pack: "15 ml", photo: true,
    composition: "Azithromycin 200 mg", strength: "200 mg",
    shortDescription: "Oral suspension containing azithromycin, a macrolide antibiotic.",
    directions: BASIC,
  },
  {
    // Listed twice at the source.
    slug: "diflomol-forte", name: "Diflomol-Forte", area: "paediatric", form: SUSP, pack: "60 ml", photo: true,
    composition: "Paracetamol 250 mg per 5 ml", strength: "250 mg per 5 ml",
    shortDescription: "Strawberry flavoured suspension containing paracetamol, a pain and fever medicine.",
    directions: BASIC,
  },
  {
    slug: "hydrochem", name: "Hydrochem", area: "paediatric", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Hydroxyzine Hydrochloride 10 mg per 5 ml", strength: "10 mg per 5 ml",
    shortDescription: "Syrup containing hydroxyzine, an antihistamine that also has a calming effect.",
    indications: ["Itching, rashes and hives", "Anxiety and tension", "Anxiety before surgery"],
    directions: [DOCTOR, SHAKE, MEASURE, FOOD_OR_NOT, "Do not stop suddenly without asking your doctor."],
    sideEffects: ["Drowsiness", "Dry mouth", "Dizziness", "Headache", "Blurred vision", "Stomach upset", "Constipation", "Confusion", "Restlessness"],
    precautions: [
      "Get medical help for an irregular heartbeat, seizures, fainting, hallucinations or trouble breathing.",
      "Tell your doctor about any liver or kidney disease, seizures, glaucoma or enlarged prostate.",
      PREGNANCY,
      TELL_DOCTOR,
    ],
    storage: "Store in a cool, dry and dark place, not above 30°C. Keep out of reach of children.",
  },
  {
    slug: "colichem-spas", name: "Colichem-Spas", area: "paediatric", category: DROPS, form: "Drops", pack: "30 ml", photo: true,
    composition: "Simethicone + Dill Oil + Fennel Oil",
    shortDescription: "Oral drops containing simethicone, which breaks up gas bubbles, with dill oil and fennel oil.",
    indications: ["Gas and bloating", "Stomach discomfort caused by trapped gas"],
    directions: [DOCTOR, "Measure the dose with the dropper in the pack.", "For infants, mix with formula or water before feeding."],
    sideEffects: ["Allergic reactions", "Skin irritation", "Stomach upset"],
    precautions: ["See a doctor if symptoms continue or get worse.", "Do not give more than the recommended dose.", INGREDIENT_ALLERGY, "Ask your doctor first if there is a history of hormonal disorders."],
  },
  {
    slug: "spasse-dm-junior", name: "Spasse-DM Junior", area: "paediatric", category: DROPS, form: "Drops", pack: "30 ml", photo: true,
    composition: "Dicyclomine Hydrochloride + Activated Dimethicone",
    shortDescription: "Paediatric drops combining dicyclomine, which relaxes the gut muscles, and dimethicone, which helps release gas.",
    indications: ["Stomach pain and cramps", "Bloating and gas"],
    directions: [DOCTOR, SHAKE, "Measure the dose with the dropper in the pack."],
    sideEffects: ["Dry mouth", "Dizziness", "Weakness", "Nervousness", "Sleepiness", "Nausea"],
    precautions: [
      // Not on the source page; added with the user's approval (prompt 15).
      "Not for babies under 6 months.",
      "Tell the doctor about any liver or kidney problems, irregular heartbeat, glaucoma, myasthenia gravis, acid reflux or thyroid problems.",
      "See a doctor if stomach pain is severe or does not go away.",
    ],
    storage: "Store in a cool, dry place, away from sunlight. Keep out of reach of children.",
  },
  {
    slug: "densteron", name: "Densteron", area: "paediatric", category: DROPS, form: "Drops", pack: "30 ml", photo: true,
    composition: "Ondansetron 2 mg", strength: "2 mg",
    shortDescription: "Oral drops containing ondansetron, used to prevent and treat nausea and vomiting in children.",
    indications: ["Nausea and vomiting", "Vomiting with gastroenteritis", "Nausea after chemotherapy or surgery"],
    directions: [DOCTOR, SHAKE, "Measure the dose with the dropper in the pack.", "May be mixed with a little water or juice just before giving."],
    sideEffects: ["Headache", "Constipation", "Diarrhoea", "Dizziness", "Tiredness", "Restlessness or irritability", "Blurred vision", "Rash or itching"],
    precautions: [
      "Can affect the heart rhythm. Tell the doctor about any heart problems or electrolyte imbalance.",
      "Tell the doctor about any liver disease or drug allergies.",
      "Tell the doctor about all other medicines, especially those that affect serotonin.",
      "Get medical help for a rash, swelling, a fast heartbeat or trouble breathing.",
    ],
    storage: "Store away from heat and moisture, with the bottle tightly closed. Keep out of reach of children.",
  },

  /* ------------------------------- Nutraceuticals ------------------------------ */
  {
    slug: "zincochem", name: "Zincochem", area: "nutraceuticals", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Zinc Acetate Oral Solution USP 20 mg", strength: "20 mg",
    shortDescription: "Zinc supplement syrup containing zinc acetate.",
    indications: ["Zinc deficiency"],
    directions: [DOCTOR, SHAKE, MEASURE, "Take with a meal."],
    sideEffects: ["Nausea", "Vomiting", "Diarrhoea", "Dizziness", "Stomach pain", "Indigestion"],
    precautions: [INGREDIENT_ALLERGY, PREGNANCY, TELL_DOCTOR],
  },
  {
    slug: "zincochem-forte", name: "Zincochem-Forte", area: "nutraceuticals", form: SYRUP, pack: "200 ml",
    composition: "Antioxidant, Multivitamin, Multimineral & Zinc",
    shortDescription: "Supplement syrup with antioxidants, vitamins, minerals and zinc.",
    directions: BASIC,
  },
  {
    slug: "swissvit", name: "Swissvit", area: "nutraceuticals", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Vitamin B-Complex with L-Lysine",
    shortDescription: "Supplement syrup with B vitamins and the amino acid L-lysine.",
    indications: ["Vitamin B deficiency"],
    directions: [DOCTOR, SHAKE, MEASURE, "Take with food, at the same time each day."],
    precautions: [INGREDIENT_ALLERGY, PREGNANCY, "Tell your doctor you are taking this before any surgery."],
    storage: "Store at room temperature, away from light and moisture. Keep out of reach of children and pets.",
  },
  {
    // The capsule with the same brand name already uses the slug "swissvit-od".
    slug: "swissvit-od-syrup", name: "Swissvit-OD Syrup", area: "nutraceuticals", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Multivitamin, Multimineral & Antioxidant",
    shortDescription: "Multivitamin tonic with minerals and antioxidants.",
    directions: BASIC,
  },
  {
    slug: "swissvit-a-to-z", name: "Swissvit A to Z", area: "nutraceuticals", form: SYRUP, pack: "200 ml",
    composition: "Multivitamin & Multimineral with Ginseng",
    shortDescription: "Supplement syrup with vitamins, minerals and ginseng.",
    directions: BASIC,
  },
  {
    // The softgel with the same brand name already uses the slug "lypcip".
    slug: "lypcip-syrup", name: "Lypcip Syrup", area: "nutraceuticals", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Lycopene, Multivitamins & Minerals with Antioxidant",
    shortDescription: "Supplement syrup with lycopene, vitamins, minerals and antioxidants.",
    indications: ["Vitamin and mineral deficiencies"],
    directions: [DOCTOR, MEASURE, FOOD_OR_NOT],
    sideEffects: ["Nausea", "Vomiting", "Diarrhoea", "Indigestion", "Metallic taste", "Hair loss", "Nail changes", "Loss of energy"],
    precautions: [
      INGREDIENT_ALLERGY,
      "May slow blood clotting. Stop at least two weeks before planned surgery.",
      PREGNANCY,
      DROWSY,
      NO_ALCOHOL,
    ],
  },
  {
    slug: "frutiochem", name: "Frutiochem", area: "nutraceuticals", form: SYRUP, pack: "300 ml",
    composition: "Fruit Extracts, Multivitamin, Amino Acids & Botanicals",
    shortDescription: "Health supplement syrup with fruit extracts, vitamins, amino acids and botanicals.",
    directions: BASIC,
  },
  {
    slug: "swiss-vine", name: "Swiss-Vine", area: "nutraceuticals", form: SYRUP, pack: "450 ml", photo: true,
    composition:
      "Vidharikhand 300 mg + Jyotishmati 55 mg + Ashwagandha 300 mg + Amla 300 mg + Brahmi 100 mg + Ajwain 50 mg + Arjun Chhal 100 mg + Shankhpushpi 150 mg + Makoy 100 mg + Gokhru 100 mg + Chitrakmool 150 mg + Shuddh Shilajit 200 mg",
    shortDescription: "Ayurvedic general health tonic.",
    directions: BASIC,
  },
  {
    slug: "rosefe", name: "Rosefe", area: "nutraceuticals", form: SYRUP,
    composition: "Iron + Folic Acid + Vitamin B12",
    shortDescription: "Supplement syrup with iron, folic acid and vitamin B12, which the body needs to make red blood cells.",
    indications: ["Iron deficiency anaemia", "Nutritional deficiency anaemia during pregnancy", "General weakness"],
    directions: [DOCTOR, SHAKE, MEASURE, FOOD_OR_NOT],
    sideEffects: ["Constipation", "Diarrhoea", "Nausea", "Stomach upset", "Vomiting"],
    precautions: [
      INGREDIENT_ALLERGY,
      "Tell your doctor about any iron overload, infection, bleeding disorder, or stomach, kidney or liver problem.",
      PREGNANCY,
      "Give to children only if a doctor prescribes it.",
      TELL_DOCTOR,
    ],
    storage: SUNLIGHT,
  },
  {
    // Composition from the brochure and pack: the listing's own details describe a different formula.
    slug: "rosefe-xt", name: "Rosefe-XT", area: "nutraceuticals", form: SUSP, pack: "200 ml", photo: true,
    composition: "Ferrous Ascorbate 30 mg + Folic Acid 550 mcg per 5 ml",
    shortDescription: "Suspension with iron and folic acid, which the body needs to make red blood cells.",
    indications: ["Iron deficiency anaemia"],
    directions: [DOCTOR, MEASURE, FOOD_OR_NOT, "Take at the same time each day."],
    sideEffects: ["Nausea", "Vomiting", "Upset stomach"],
    precautions: [
      INGREDIENT_ALLERGY,
      "Tell your doctor about any diabetes, high blood pressure, or kidney or liver problems.",
      "Tell your doctor you are taking this before any surgery.",
      TELL_DOCTOR,
      NO_ALCOHOL,
    ],
  },

  /* ---------------------------- Ortho, gynae, urology --------------------------- */
  {
    // The softgel with the same brand name already uses the slug "ostovin-d3".
    slug: "ostovin-d3-suspension", name: "Ostovin-D3 Suspension", area: "pain-ortho", form: SUSP, pack: "200 ml", photo: true,
    composition: "Calcium + Vitamin D3",
    shortDescription: "Supplement suspension with calcium and vitamin D3, which helps the body absorb calcium.",
    indications: ["Calcium and vitamin D deficiency"],
    directions: [DOCTOR, SHAKE, MEASURE, FOOD_OR_NOT],
    sideEffects: ["Constipation", "Muscle weakness", "Nausea", "Stomach pain", "Vomiting"],
    precautions: [
      "Do not use with severe kidney problems, kidney stones, or high levels of calcium or vitamin D.",
      "Tell your doctor if you have sarcoidosis.",
      PREGNANCY,
      "Give to children only if a doctor prescribes it.",
      NO_ALCOHOL,
    ],
    storage: SUNLIGHT,
  },
  {
    slug: "ut-fem", name: "UT-Fem", area: "gynae", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Herbal Uterine Tonic",
    shortDescription: "Herbal uterine tonic in syrup form.",
    indications: ["Leucorrhoea", "Dysfunctional uterine bleeding", "Menstrual dysfunction", "Subinvolution of the uterus"],
    directions: [DOCTOR, MEASURE, FOOD_OR_NOT],
    sideEffects: ["Allergic reactions", "Upset stomach", "Hormonal effects"],
    precautions: [PREGNANCY, TELL_DOCTOR, INGREDIENT_ALLERGY],
    storage: "Store in a cool, dry place, away from direct sunlight. Keep out of reach of children.",
  },
  {
    slug: "swiss-cran", name: "Swiss-Cran", area: "urology", form: SYRUP, pack: "200 ml", photo: true,
    composition: "Cranberry Extract 200 mg + D-Mannose 300 mg + Potassium Magnesium Citrate 978 mg + Vitamin B6 20 mg + Hibiscus Extract",
    shortDescription: "Syrup with cranberry extract, D-mannose, potassium magnesium citrate, vitamin B6 and hibiscus extract.",
    directions: BASIC,
  },
];

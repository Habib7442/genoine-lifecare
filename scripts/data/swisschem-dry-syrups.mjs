/**
 * SwisscheM dry syrups and liquids (source: swisschem.in/product-category/dry-syrups, Dec 2026).
 *
 * Same rules as swisschem-capsules.mjs: doubtful strengths are left out, never guessed; plain facts
 * only; no prices. No dose amounts, because doses depend on the child's age and weight.
 * See prompts/12-swisschem-dry-syrups.md, including the source text that must not be used.
 */
const DOCTOR = "Use only as directed by your doctor.";
const MIX = "This is a powder. Prepare it with water as shown on the pack before the first dose.";
const SHAKE = "Shake the bottle well before each use.";
const MEASURE = "Measure the dose with the cup or measuring device in the pack, not a household spoon.";
const COURSE = "Complete the full course, even if symptoms improve early.";
const NOT_VIRAL = "Does not work against viral infections such as colds and flu.";
const STOOLS = "Tell your doctor if diarrhoea does not stop, or if there is blood in the stools.";
const ALLERGY = "Stop and get medical help if there is a rash, itching, swelling of the face or mouth, or trouble breathing.";
const TELL_DOCTOR = "Tell your doctor about any other medicines being taken.";
const COOL_DRY = "Store in a cool, dry place, away from direct sunlight. Keep out of reach of children.";
const BELOW_30 = "Store below 30°C. Keep out of reach of children.";

const DRY = "dry-syrups";
const SUSP = "Suspension";
const SYRUP = "Syrup";

export const NEW_CATEGORIES = [{ slug: DRY, title: "Dry syrups", order: 6 }];

export const PRODUCTS = [
  /* ------------------------ Dry syrups: anti-infectives ------------------------ */
  {
    slug: "zimnex-50", name: "Zimnex-50", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml", photo: true,
    composition: "Cefixime 50 mg", strength: "50 mg",
    shortDescription: "Dry syrup containing cefixime, a cephalosporin antibiotic, for children.",
    indications: ["Ear, nose and throat infections", "Lung infections", "Urinary tract infections", "Uncomplicated typhoid fever"],
    directions: [DOCTOR, MIX, SHAKE, MEASURE, COURSE],
    sideEffects: ["Nausea", "Stomach pain", "Frequent stools", "Rash"],
    precautions: ["Tell your doctor about any kidney or liver problems.", "Do not give more than the prescribed dose."],
    storage: COOL_DRY,
  },
  {
    slug: "zimnex-ds", name: "Zimnex-DS", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml", photo: true,
    composition: "Cefixime 100 mg", strength: "100 mg",
    shortDescription: "Dry syrup containing cefixime, a cephalosporin antibiotic.",
    indications: ["Respiratory tract infections", "Urinary tract infections", "Middle ear infection (otitis media)", "Sinusitis"],
    directions: [DOCTOR, MIX, SHAKE, "May be taken with food to avoid stomach upset.", COURSE],
    sideEffects: ["Loose stools", "Mild diarrhoea", "Nausea", "Stomach discomfort", "Indigestion", "Gas", "Mild dizziness"],
    precautions: [NOT_VIRAL, STOOLS, ALLERGY],
    storage: COOL_DRY,
  },
  {
    slug: "zimnex-cv", name: "Zimnex-CV", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml", photo: true,
    composition: "Cefixime 50 mg + Potassium Clavulanate 31.25 mg",
    shortDescription:
      "Dry syrup combining cefixime, an antibiotic, with clavulanate, which helps it work against some resistant bacteria.",
    indications: ["Ear and nose infections", "Throat and sinus infections", "Tonsillitis", "Bronchitis", "Pneumonia"],
    directions: [DOCTOR, MIX, SHAKE, MEASURE, "Take with food and plenty of water.", COURSE],
    sideEffects: ["Stomach pain", "Indigestion", "Flatulence", "Diarrhoea", "Nausea"],
    precautions: ["Use with care in people with kidney or liver problems.", TELL_DOCTOR, STOOLS, ALLERGY],
  },
  {
    // The tablet with the same brand name already uses the slug "zimnex-of".
    slug: "zimnex-of-dry-syrup", name: "Zimnex-OF Dry Syrup", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml", photo: true,
    composition: "Cefixime + Ofloxacin",
    shortDescription: "Dry syrup combining two antibiotics, cefixime and ofloxacin.",
    indications: ["Bacterial infections of the skin, ears, lungs and urinary tract"],
    directions: [DOCTOR, MIX, SHAKE, "Take with food to avoid stomach upset.", COURSE],
    sideEffects: ["Loose stools", "Abdominal pain", "Vomiting", "Diarrhoea", "Nausea", "Indigestion"],
    precautions: [NOT_VIRAL, STOOLS, ALLERGY, "Tell your doctor about any tendon pain, numbness or tingling."],
  },
  {
    // Listed twice at the source with two carton designs (same brand, composition and pack size).
    slug: "sefdox-50", name: "Sefdox-50", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml", photo: true,
    composition: "Cefpodoxime Proxetil 50 mg", strength: "50 mg",
    shortDescription: "Dry syrup containing cefpodoxime, a cephalosporin antibiotic. For paediatric use only.",
    indications: ["Respiratory tract infections", "Skin infections", "Urinary tract infections", "Sinusitis"],
    directions: [DOCTOR, MIX, SHAKE, "Best taken with food.", COURSE],
    sideEffects: ["Nausea", "Vomiting", "Abdominal pain", "Diarrhoea", "Headache", "Dizziness", "Rash", "Severe allergic reaction (anaphylaxis)"],
    precautions: [NOT_VIRAL, STOOLS, ALLERGY],
    storage: BELOW_30,
  },
  {
    slug: "sefdox-ds", name: "Sefdox-DS", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml, with sterile water", photo: true,
    composition: "Cefpodoxime Proxetil 100 mg", strength: "100 mg",
    shortDescription: "Dry syrup containing cefpodoxime, a cephalosporin antibiotic. For paediatric use only.",
    indications: ["Respiratory tract infections", "Urinary tract infections", "Skin and soft tissue infections"],
    directions: [DOCTOR, MIX, SHAKE, MEASURE, COURSE],
    sideEffects: ["Nausea", "Vomiting", "Diarrhoea", "Abdominal pain", "Rash", "Itching"],
    precautions: ["Tell your doctor about any allergies, kidney problems or stomach conditions.", TELL_DOCTOR, ALLERGY],
    storage: COOL_DRY,
  },
  {
    // The second source listing shows the tablet's composition; the syrup listing is used.
    slug: "sefdox-cv", name: "Sefdox-CV", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml", photo: true,
    composition: "Cefpodoxime 50 mg + Potassium Clavulanate 31.25 mg",
    shortDescription:
      "Powder for oral suspension combining cefpodoxime, an antibiotic, with clavulanate, which helps it work against some resistant bacteria.",
    indications: ["Throat infections and tonsillitis", "Middle ear infection (otitis media)", "Bacterial sinusitis", "Community-acquired pneumonia"],
    directions: [DOCTOR, MIX, SHAKE, "Take with food and plenty of fluids.", COURSE],
    sideEffects: ["Nausea", "Vomiting", "Abdominal pain", "Diarrhoea", "Headache", "Dizziness", "Rash", "Vaginal fungal infection"],
    precautions: [NOT_VIRAL, STOOLS, ALLERGY],
    storage: COOL_DRY,
  },
  {
    slug: "cepotec", name: "Cepotec", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml, with sterile water", photo: true,
    composition: "Cefpodoxime 50 mg", strength: "50 mg",
    shortDescription: "Dry syrup containing cefpodoxime, a cephalosporin antibiotic. For paediatric use only.",
    indications: ["Bacterial infections", "Urinary tract infections"],
    directions: [DOCTOR, MIX, SHAKE, "Best taken with food.", COURSE],
    sideEffects: ["Abdominal pain", "Rash and itching", "Nausea", "Diarrhoea", "Severe allergic reaction (anaphylaxis)"],
    precautions: [NOT_VIRAL, "Do not take with, or just after, antacids or other acid-reducing medicines.", "Do not give more than the prescribed dose."],
    storage: BELOW_30,
  },
  {
    slug: "emcillin-cv-228-5", name: "Emcillin-CV 228.5", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml", photo: true,
    composition: "Amoxycillin 200 mg + Clavulanic Acid 28.5 mg per 5 ml",
    shortDescription:
      "Powder for oral suspension combining amoxycillin, a penicillin antibiotic, with clavulanic acid, which helps it work against some resistant bacteria.",
    indications: ["Lung infections", "Urinary tract infections", "Skin infections", "Sinus infections"],
    directions: [
      DOCTOR,
      "Add sterile water up to the mark on the bottle and shake well. Add more, up to the mark, if needed.",
      SHAKE, MEASURE,
      "Use within one week of preparing.",
      COURSE,
    ],
    sideEffects: ["Nausea", "Vomiting", "Diarrhoea", "Rash", "Abdominal discomfort", "Headache"],
    precautions: [
      "Do not use if allergic to penicillin, amoxycillin or clavulanic acid.",
      "Tell your doctor about any liver or kidney problems, glandular fever (mono), colitis or bowel disease.",
      "If you are pregnant or breastfeeding, consult your doctor before use.",
      TELL_DOCTOR, ALLERGY,
    ],
    storage: "Store in a cool, dry and dark place below 25°C. Protect from light and moisture. Keep out of reach of children.",
  },
  {
    slug: "emcillin-cv-457", name: "Emcillin-CV 457", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml",
    composition: "Amoxycillin 400 mg + Potassium Clavulanate 57 mg",
    shortDescription:
      "Powder for oral suspension combining amoxycillin, a penicillin antibiotic, with clavulanate, which helps it work against some resistant bacteria.",
    indications: ["Pneumonia and bronchitis", "Bacterial sinus infections", "Urinary tract infections", "Infections after surgery"],
    directions: [DOCTOR, MIX, SHAKE, "Take at the start of a meal, at the same times each day.", COURSE],
    sideEffects: ["Nausea", "Vomiting", "Stomach discomfort", "Loose stools", "Diarrhoea", "Thrush"],
    precautions: ["Do not use if allergic to penicillin, amoxycillin or clavulanic acid.", STOOLS, ALLERGY],
    storage: COOL_DRY,
  },
  {
    slug: "farochem-50", name: "Farochem-50", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml", photo: true,
    composition: "Faropenem Sodium 50 mg per 5 ml", strength: "50 mg per 5 ml",
    shortDescription: "Dry syrup containing faropenem, an antibiotic taken by mouth.",
    indications: ["Respiratory tract infections", "Urinary tract infections", "Skin and soft tissue infections"],
    directions: [DOCTOR, MIX, SHAKE, "May be taken with food to avoid nausea.", COURSE],
    sideEffects: ["Loose stools", "Diarrhoea", "Nausea", "Stomach upset", "Bloating", "Gas", "Mild itching"],
    precautions: [NOT_VIRAL, STOOLS, "Your doctor may check liver function during treatment."],
    storage: COOL_DRY,
  },
  {
    slug: "linezochem", name: "Linezochem", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml, with sterile water", photo: true,
    composition: "Linezolid",
    shortDescription: "Powder for oral suspension containing linezolid, an antibiotic used for serious infections caused by resistant bacteria.",
    indications: ["Skin and soft tissue infections", "Pneumonia", "Drug-resistant tuberculosis, when prescribed by a doctor"],
    directions: [DOCTOR, MIX, SHAKE, "Take at the same time each day. May be given with food if the stomach is upset.", COURSE],
    sideEffects: ["Nausea", "Vomiting", "Diarrhoea", "Headache", "Low blood cell count"],
    precautions: [
      NOT_VIRAL,
      "Linezolid can interact with some foods and medicines. Tell your doctor about all medicines being taken.",
      "Tell your doctor about any allergies, or heart, liver, kidney or eye problems.",
    ],
  },
  {
    // The source shows the tablet's strength (80 mg + 480 mg) and pack (10x6): both left out.
    slug: "venirate-la", name: "Venirate-LA", area: "anti-infectives", category: DRY, form: SUSP, pack: "30 ml, with sterile water", photo: true,
    composition: "Artemether + Lumefantrine",
    shortDescription: "Dry syrup combining two antimalarial medicines, artemether and lumefantrine.",
    indications: ["Acute uncomplicated malaria"],
    directions: [DOCTOR, MIX, SHAKE, "Measure the dose with the cup in the pack."],
    sideEffects: ["Loss of appetite", "Weakness", "Tiredness", "Muscle pain", "Cough", "Trouble sleeping"],
    precautions: [
      "Not for severe malaria.",
      "Tell your doctor about any heart problems.",
      "Tell your doctor about any antibiotics or other antimalarial medicines taken.",
      "Avoid in the first three months of pregnancy.",
      "Avoid alcohol during treatment.",
    ],
  },

  /* ---------------------------- Dry syrups: gastro ---------------------------- */
  {
    slug: "lactichem-z", name: "Lactichem-Z", area: "gastro", category: DRY, form: SUSP, pack: "60 ml",
    composition:
      "Lactic Acid Bacillus 100 million spores + Nicotinamide 15 mg + Pyridoxine Hydrochloride 1.5 mg + Folic Acid 100 mcg + Zinc Sulphate 10 mg",
    shortDescription: "Dry syrup combining a probiotic with B vitamins, folic acid and zinc.",
    indications: ["Diarrhoea", "Indigestion", "Loss of appetite", "Nutritional support during convalescence"],
    directions: [DOCTOR, MIX, SHAKE, "Can be given with or without food, at the same time each day."],
    sideEffects: ["Nausea", "Diarrhoea", "Vomiting", "Stomach pain", "Gas", "Bloating", "Constipation"],
    precautions: ["Tell your doctor about any kidney problems or past kidney stones.", TELL_DOCTOR, "Do not use if allergic to any of the ingredients."],
    storage: COOL_DRY,
  },

  /* ---------------------------- Ready-to-use liquids ---------------------------- */
  {
    slug: "soflocin", name: "Soflocin", area: "anti-infectives", category: "syrups", form: SUSP, pack: "60 ml", photo: true,
    composition: "Ofloxacin 50 mg per 5 ml", strength: "50 mg per 5 ml",
    shortDescription: "Oral suspension containing ofloxacin, a fluoroquinolone antibiotic. Mango flavour.",
    indications: ["Pneumonia", "Bronchitis", "Bone and joint infections", "Bladder infection (cystitis)", "Typhoid fever", "Skin infections"],
    directions: [DOCTOR, SHAKE, "Can be taken with or without food. Drink plenty of fluids.", COURSE],
    sideEffects: ["Upset stomach", "Headache", "Diarrhoea", "Dizziness", "Trouble sleeping"],
    precautions: [
      "May cause low blood sugar and mental health related side effects.",
      "May cause tendon damage. Tell your doctor about any muscle or tendon pain, or tingling.",
      "Get medical help for hearing changes, severe dizziness, fainting or an irregular heartbeat.",
      "Not recommended during pregnancy or breastfeeding.",
      "May cause dizziness or blurred vision. Do not drive or operate machinery if affected.",
      "May make the skin more sensitive to sunlight.",
      "Avoid alcohol while taking this medicine.",
    ],
    storage: "Store in a cool, dry and dark place. Keep out of reach of children.",
  },
  {
    // The listing also mentions simethicone; the pack does not, so the pack is followed.
    slug: "soflocin-m", name: "Soflocin-M", area: "anti-infectives", category: "syrups", form: SUSP, pack: "60 ml", photo: true,
    composition: "Ofloxacin + Metronidazole",
    shortDescription: "Oral suspension combining ofloxacin, an antibiotic, with metronidazole, which acts on anaerobic bacteria and parasites.",
    indications: ["Diarrhoea and dysentery", "Amoebiasis", "Giardiasis", "Stomach infections"],
    directions: [DOCTOR, SHAKE, "Can be taken with or without food.", COURSE],
    sideEffects: ["Nausea", "Vomiting", "Upset stomach", "Loss of appetite", "Dry mouth", "Metallic taste", "Headache"],
    precautions: [
      "Do not use if allergic to ofloxacin or metronidazole.",
      "May increase the risk of tendon inflammation or rupture.",
      "Tell your doctor about any liver, blood or nervous system problems, fits, or an abnormal heartbeat (QT prolongation).",
      "May interact with ibuprofen, diclofenac, warfarin, theophylline, glibenclamide, probenecid, 5-fluorouracil, lithium, phenobarbital and phenytoin.",
    ],
  },
  {
    // Listing says 60 ml; the pack says 30 ml.
    slug: "alleset-m", name: "Alleset-M", area: "respiratory", category: "syrups", form: SYRUP, pack: "30 ml", photo: true,
    composition: "Levocetirizine Dihydrochloride 2.5 mg + Montelukast 4 mg per 5 ml",
    shortDescription: "Syrup combining two allergy medicines, levocetirizine and montelukast. For paediatric use only.",
    indications: ["Hay fever", "Runny or blocked nose, sneezing and watery eyes due to allergy", "Breathing symptoms caused by asthma"],
    directions: [DOCTOR, SHAKE, "Give at the same time every day, with or without food."],
    sideEffects: ["Headache", "Abdominal pain", "Diarrhoea", "Dry mouth"],
    precautions: [
      "Do not use if allergic to any of the ingredients.",
      "Consult your doctor first about any liver, kidney, heart or blood disorder.",
      "It is dangerous to take this preparation except under medical supervision.",
    ],
    storage: "Store in a cool, dry place. Protect from direct light. Keep out of reach of children.",
  },
  {
    slug: "diflomol-cold", name: "Diflomol-Cold", area: "respiratory", category: "syrups", form: SUSP, pack: "60 ml", photo: true,
    composition: "Paracetamol 125 mg + Phenylephrine Hydrochloride 2.5 mg + Chlorpheniramine Maleate 1 mg",
    shortDescription: "Oral suspension combining a pain and fever reliever, a decongestant and an antihistamine.",
    indications: ["Common cold symptoms", "Fever", "Mild to moderate pain", "Blocked or runny nose and sneezing"],
    directions: [DOCTOR, SHAKE, MEASURE, "Can be taken with or without food."],
    sideEffects: ["Nausea", "Headache", "Trouble sleeping", "Dizziness", "Fast heartbeat", "Nervousness or restlessness", "Weakness", "Difficulty passing urine"],
    precautions: [
      "Not for children under 6 years unless a doctor advises it.",
      "Contains paracetamol. Do not take with other medicines that contain paracetamol. An overdose can damage the liver.",
      "May cause drowsiness. Do not drive or operate machinery if affected.",
      "Avoid alcohol while taking this medicine.",
      "If you are pregnant or breastfeeding, consult your doctor before use.",
    ],
    storage: COOL_DRY,
  },
  {
    slug: "fenogras", name: "Fenogras", area: "respiratory", category: "syrups", form: SUSP, pack: "60 ml",
    composition: "Fexofenadine Hydrochloride",
    shortDescription: "Oral suspension containing fexofenadine, a second-generation antihistamine.",
    indications: ["Seasonal allergic rhinitis (hay fever)", "Chronic idiopathic urticaria (hives)"],
    directions: [DOCTOR, SHAKE, MEASURE, "Take with water, not fruit juice."],
    sideEffects: ["Headache", "Nausea", "Dizziness", "Restlessness", "Trouble sleeping", "Palpitations"],
    precautions: [
      "For children under 4 years, use only on a doctor's advice.",
      "Tell your doctor about any kidney problems.",
      "Do not take with antacids containing aluminium or magnesium.",
      "Do not use if allergic to fexofenadine.",
    ],
    storage: "Store at room temperature, away from light and moisture. Keep out of reach of children.",
  },
  {
    slug: "picolin", name: "Picolin", area: "gastro", category: "syrups", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Milk of Magnesia 3.75 ml + Liquid Paraffin 1.25 ml + Sodium Picosulphate 3.33 mg per 5 ml",
    shortDescription: "Laxative syrup combining milk of magnesia, liquid paraffin and sodium picosulphate, for short-term use.",
    indications: ["Constipation", "Constipation associated with piles"],
    directions: [DOCTOR, SHAKE, MEASURE, "Drink a full glass of water with each dose."],
    sideEffects: ["Diarrhoea", "Stomach cramps", "Nausea", "Vomiting", "Skin flushing", "Drowsiness", "Slow heartbeat", "Rectal bleeding"],
    precautions: [
      "Overuse can lead to dependence on laxatives or diarrhoea that does not stop.",
      "Tell your doctor about any allergies and your medical history.",
      "Tell your doctor that you are taking it before any surgery.",
    ],
    storage: "Store at room temperature, away from direct light and moisture. Keep out of reach of children.",
  },
  {
    slug: "flowurate", name: "Flowurate", area: "urology", category: "syrups", form: SYRUP, pack: "100 ml", photo: true,
    composition: "Disodium Hydrogen Citrate 1.38 g per 5 ml", strength: "1.38 g per 5 ml",
    shortDescription: "Syrup containing disodium hydrogen citrate, a urinary alkaliser that makes urine less acidic.",
    indications: ["Burning or discomfort when passing urine", "Certain types of kidney stones", "Renal tubular acidosis"],
    directions: [DOCTOR, SHAKE, "Measure the dose, dilute it in water and take after meals.", "Drink plenty of water during treatment."],
    sideEffects: ["Diarrhoea", "Nausea and vomiting", "Tiredness", "Frequent urge to urinate", "Unpleasant taste", "Stomach cramps", "Gas", "Mood changes"],
    precautions: [
      "Relieves urinary symptoms but does not treat a urinary infection itself.",
      "Long-term use only under medical supervision, as it can affect the body's electrolyte balance.",
      "Tell your doctor if you are allergic to citric acid.",
      "Avoid alcohol while taking this medicine.",
    ],
    storage: "Store in a cool, dark place. Keep out of reach of children.",
  },
  {
    slug: "sflaza-6", name: "Sflaza-6", area: "paediatric", category: "syrups", form: SUSP, pack: "30 ml", photo: true,
    composition: "Deflazacort",
    shortDescription: "Oral suspension containing deflazacort, a corticosteroid that reduces inflammation and immune activity.",
    indications: ["Inflammatory conditions such as arthritis and asthma", "Allergic conditions", "Autoimmune conditions", "Duchenne muscular dystrophy"],
    directions: [DOCTOR, SHAKE, MEASURE, "Do not take with grapefruit juice.", "Do not stop suddenly. The dose may need to be reduced slowly."],
    sideEffects: ["Cushing's syndrome", "Weight gain", "Increased appetite", "Cough", "Upper respiratory tract infection", "Abnormal hair growth", "Frequent urge to urinate"],
    precautions: [
      "May increase the risk of infection. Tell your doctor about any contact with measles or chickenpox.",
      "May raise blood sugar. Tell your doctor about diabetes.",
      "Regular check-ups may be needed during treatment.",
    ],
    storage: "Store at 20–25°C. Discard any left 30 days after opening. Keep out of reach of children.",
  },
];

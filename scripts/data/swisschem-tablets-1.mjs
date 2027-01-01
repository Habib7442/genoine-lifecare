/**
 * SwisscheM tablets, batch 1: anti-infectives (source: swisschem.in/product-category/tablets, Jan 2027).
 *
 * Same rules as swisschem-capsules.mjs: plain facts only, no prices or dose amounts, and the pack
 * wins over the listing. Most source pages give only a name, composition and pack size; a few of
 * those reuse the source's text for the same medicine.
 * See prompts/16-swisschem-tablets-anti-infectives.md, including the source text that must not be used.
 */
const DOCTOR = "Use only as directed by your doctor.";
const COURSE = "Complete the full course, even if symptoms improve early.";
const WATER = "Take with a full glass of water.";
const WITH_MEAL = "Take with a meal.";
const FOOD_OR_NOT = "May be taken with or without food.";
const MISSED = "If you miss a dose, take it when you remember. Do not take a double dose.";
const DISPERSIBLE = "This is a dispersible tablet. Prepare it as shown on the pack.";
const NOT_VIRAL = "Does not work against viral infections such as colds and flu.";
const PREGNANCY = "Ask your doctor before use if you are pregnant, planning a pregnancy or breastfeeding.";
const TELL_DOCTOR = "Tell your doctor about any other medicines or supplements being taken.";
const KIDNEY_LIVER = "Tell your doctor about any kidney or liver problems.";
const NO_ALCOHOL = "Avoid alcohol while using this medicine.";
const DROWSY = "May cause dizziness or drowsiness. Do not drive or use machines if affected.";
const STOOLS = "Tell your doctor if diarrhoea is severe or does not stop, or if there is blood in the stools.";
const ALLERGY = "Stop and get medical help if there is a rash, itching, swelling of the face or mouth, or trouble breathing.";
const COOL_DRY = "Store in a cool, dry place, away from direct sunlight. Keep out of reach of children.";

const AI = "anti-infectives";
const T = "Tablet";
const BASIC = [DOCTOR, COURSE];

/* Details shared by products with the same medicine. */
const AZITHROMYCIN = {
  indications: ["Respiratory infections such as bronchitis", "Throat infections and tonsillitis", "Sinusitis", "Ear infections", "Skin infections", "Certain sexually transmitted infections"],
  directions: [DOCTOR, COURSE],
  sideEffects: ["Abdominal pain", "Vomiting", "Nausea", "Diarrhoea"],
  precautions: [
    "Do not use if allergic to azithromycin or other macrolide antibiotics.",
    "Tell your doctor about any irregular heartbeat, myasthenia gravis, liver problems, or low potassium or magnesium.",
    STOOLS,
    NOT_VIRAL,
    PREGNANCY,
    TELL_DOCTOR,
  ],
};
const AMOXYCILLIN_CV = {
  indications: ["Respiratory tract infections", "Ear, nose and throat infections", "Urinary tract infections", "Skin and soft tissue infections", "Dental infections", "Bone and joint infections"],
  directions: [DOCTOR, WITH_MEAL, WATER, COURSE, MISSED],
  sideEffects: ["Diarrhoea", "Nausea", "Vomiting", "Abdominal pain", "Gas and bloating", "Headache", "Skin rash"],
  precautions: [
    "Do not use if allergic to penicillin or cephalosporin antibiotics.",
    "Not suitable for people who have had liver problems or jaundice. Tell your doctor about any kidney problems.",
    NOT_VIRAL,
    PREGNANCY,
    TELL_DOCTOR,
  ],
  storage: "Store at 15–30°C in a dry place, away from direct sunlight, in the original pack. Keep out of reach of children.",
};
const CEFPODOXIME = {
  indications: ["Respiratory tract infections", "Urinary tract infections", "Skin and soft tissue infections", "Middle ear infection (otitis media)", "Sinusitis", "Uncomplicated gonorrhoea"],
  sideEffects: ["Nausea", "Diarrhoea", "Vomiting", "Stomach pain", "Headache", "Dizziness", "Skin rash or itching", "Vaginal itching or discharge", "Gas or bloating"],
  precautions: ["Tell your doctor about any drug allergies, kidney problems or digestive disorders.", PREGNANCY, TELL_DOCTOR, DROWSY, NO_ALCOHOL],
  storage: COOL_DRY,
};
const CEFIXIME_200 = {
  indications: ["Urinary tract infections", "Pneumonia and bronchitis", "Ear infections", "Uncomplicated gonorrhoea"],
  directions: [DOCTOR, DISPERSIBLE, FOOD_OR_NOT, COURSE, MISSED],
  sideEffects: ["Diarrhoea", "Headache", "Nausea", "Vomiting", "Skin rash or itching"],
  precautions: [KIDNEY_LIVER, PREGNANCY, TELL_DOCTOR, NO_ALCOHOL],
};
const TERBINAFINE = {
  indications: ["Ringworm", "Jock itch", "Athlete's foot", "Fungal nail infections"],
  directions: [DOCTOR, FOOD_OR_NOT, COURSE, "Nail infections can take months to clear, because the healthy nail has to grow back."],
  sideEffects: ["Stomach upset", "Headache", "Skin reactions", "Changes in taste", "Liver problems"],
  precautions: [
    "Tell your doctor if you notice yellow eyes or skin, dark urine or stomach pain. Liver tests may be needed during treatment.",
    "Skin may burn more easily in the sun. Use sunscreen and cover up outdoors.",
    PREGNANCY,
  ],
};

export const PRODUCTS = [
  {
    slug: "aciclochem-400", name: "Aciclochem-400", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Aciclovir 400 mg", strength: "400 mg",
    shortDescription: "Tablet containing aciclovir, an antiviral medicine.", directions: BASIC,
  },
  {
    slug: "azynex-250", name: "Azynex-250", area: AI, form: T, pack: "10x6", photo: true,
    composition: "Azithromycin 250 mg", strength: "250 mg",
    shortDescription: "Tablet containing azithromycin, a macrolide antibiotic.", ...AZITHROMYCIN,
  },
  {
    slug: "azynex-500", name: "Azynex-500", area: AI, form: T, pack: "10x3", photo: true,
    composition: "Azithromycin 500 mg", strength: "500 mg",
    shortDescription: "Tablet containing azithromycin, a macrolide antibiotic.", ...AZITHROMYCIN,
  },
  {
    // Listed twice at the source.
    slug: "azynex-lb-500", name: "Azynex-LB 500", area: AI, form: T, pack: "10x5", photo: true,
    composition: "Azithromycin 500 mg + Lactic Acid Bacillus 60 million spores",
    shortDescription: "Tablet combining azithromycin, a macrolide antibiotic, with lactic acid bacillus.", ...AZITHROMYCIN,
  },
  {
    slug: "ciprochem-500", name: "Ciprochem-500", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Ciprofloxacin Hydrochloride 500 mg", strength: "500 mg",
    shortDescription: "Tablet containing ciprofloxacin, a fluoroquinolone antibiotic.", directions: BASIC,
  },
  {
    slug: "clarichem-250", name: "Clarichem-250", area: AI, form: T, pack: "10x1x10", photo: true,
    composition: "Clarithromycin 250 mg", strength: "250 mg",
    shortDescription: "Tablet containing clarithromycin, a macrolide antibiotic.", directions: BASIC,
  },
  {
    slug: "clarichem-500", name: "Clarichem-500", area: AI, form: T, pack: "10x1x10", photo: true,
    composition: "Clarithromycin 500 mg", strength: "500 mg",
    shortDescription: "Tablet containing clarithromycin, a macrolide antibiotic.", directions: BASIC,
  },
  {
    // The listing says esomeprazole "40G"; the pack says 40 mg.
    slug: "clarichem-hp-kit", name: "Clarichem-HP Kit", area: "gastro", form: T, pack: "7x1 kit", photo: true,
    composition: "Combipack: Clarithromycin 500 mg + Esomeprazole 40 mg (gastro-resistant) + Amoxicillin 750 mg",
    shortDescription: "Combipack of two antibiotics, clarithromycin and amoxicillin, with esomeprazole, which reduces stomach acid.",
    directions: BASIC, precautions: ["Contains amoxicillin. Do not use if allergic to penicillin."],
  },
  {
    slug: "emcillin-cv-625", name: "Emcillin-CV 625", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Amoxycillin 500 mg + Clavulanic Acid 125 mg",
    shortDescription: "Tablet combining amoxycillin, a penicillin antibiotic, with clavulanic acid, which helps it work against some resistant bacteria.",
    ...AMOXYCILLIN_CV,
  },
  {
    // Listed as a second "Emcillin-CV 625"; the pack photo shows the LB version.
    slug: "emcillin-cv-625-lb", name: "Emcillin-CV 625 LB", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Amoxycillin 500 mg + Clavulanic Acid 125 mg + Lactic Acid Bacillus 60 million spores",
    shortDescription: "Tablet combining amoxycillin and clavulanic acid with lactic acid bacillus.",
    ...AMOXYCILLIN_CV,
  },
  {
    slug: "emcillin-cv-kid", name: "Emcillin-CV Kid", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Amoxicillin 200 mg + Potassium Clavulanate 28.5 mg",
    shortDescription: "Dispersible tablet for children, combining amoxicillin with clavulanate.",
    indications: ["Bacterial infections in children"],
    directions: [DOCTOR, DISPERSIBLE, COURSE],
    precautions: [
      "Do not use if allergic to penicillin or cephalosporin antibiotics.",
      "Do not give more than the prescribed dose. Speak to the doctor if symptoms are severe.",
      "Tell the doctor if the child has just been vaccinated.",
      NOT_VIRAL,
    ],
  },
  {
    slug: "farochem-200", name: "Farochem-200", area: AI, form: T, pack: "10x1x6", photo: true,
    composition: "Faropenem Sodium 200 mg", strength: "200 mg",
    shortDescription: "Tablet containing faropenem, a penem antibiotic.", directions: BASIC,
  },
  {
    slug: "farochem-300-er", name: "Farochem-300 ER", area: AI, form: T, pack: "10x1x6", photo: true,
    composition: "Faropenem Sodium 300 mg (extended release)", strength: "300 mg",
    shortDescription: "Extended release tablet containing faropenem, a penem antibiotic.", directions: BASIC,
  },
  {
    slug: "femino-kit", name: "Femino-Kit", area: "gynae", form: T, pack: "10x1x4", photo: true,
    composition: "Combikit: Fluconazole 150 mg + Azithromycin 1 g + Secnidazole 1 g",
    shortDescription: "Combikit of an antifungal, an antibiotic and an antiprotozoal medicine.", directions: BASIC,
  },
  {
    slug: "itrachem-f", name: "Itrachem-F", area: AI, form: T, pack: "10x1x10", photo: true,
    composition: "Fluconazole 150 mg + Itraconazole 100 mg",
    shortDescription: "Tablet combining two antifungal medicines, fluconazole and itraconazole.", directions: BASIC,
  },
  {
    slug: "linezochem-600", name: "Linezochem-600", area: AI, form: T, pack: "10x1x10", photo: true,
    composition: "Linezolid 600 mg", strength: "600 mg",
    shortDescription: "Tablet containing linezolid, an oxazolidinone antibiotic.", directions: BASIC,
  },
  {
    slug: "navimox-400", name: "Navimox-400", area: AI, form: T, pack: "10x5", photo: true,
    composition: "Moxifloxacin 400 mg", strength: "400 mg",
    shortDescription: "Tablet containing moxifloxacin, a fluoroquinolone antibiotic.", directions: BASIC,
  },
  {
    slug: "rifachem-200", name: "Rifachem-200", area: AI, form: T, pack: "10x1x10", photo: true,
    composition: "Rifaximin 200 mg", strength: "200 mg",
    shortDescription: "Tablet containing rifaximin, an antibiotic that acts mainly in the gut.", directions: BASIC,
  },
  {
    slug: "rifachem-400", name: "Rifachem-400", area: AI, form: T, pack: "10x1x10", photo: true,
    composition: "Rifaximin 400 mg", strength: "400 mg",
    shortDescription: "Tablet containing rifaximin, an antibiotic that acts mainly in the gut.", directions: BASIC,
  },
  {
    slug: "sefdox-100", name: "Sefdox-100", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefpodoxime 100 mg", strength: "100 mg",
    shortDescription: "Tablet containing cefpodoxime, a cephalosporin antibiotic.",
    directions: [DOCTOR, WATER, FOOD_OR_NOT, COURSE, MISSED], ...CEFPODOXIME,
  },
  {
    slug: "sefdox-200", name: "Sefdox-200", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefpodoxime 200 mg", strength: "200 mg",
    shortDescription: "Dispersible tablet containing cefpodoxime, a cephalosporin antibiotic.",
    directions: [DOCTOR, DISPERSIBLE, FOOD_OR_NOT, COURSE, MISSED], ...CEFPODOXIME,
  },
  {
    slug: "sefdox-cv-325", name: "Sefdox-CV 325", area: AI, form: T, pack: "10x1x10", photo: true,
    composition: "Cefpodoxime 200 mg + Potassium Clavulanate 125 mg",
    shortDescription: "Tablet combining cefpodoxime, a cephalosporin antibiotic, with clavulanate.", directions: BASIC,
  },
  {
    slug: "sefdox-of", name: "Sefdox-OF", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefpodoxime 200 mg + Ofloxacin 200 mg",
    shortDescription: "Tablet combining two antibiotics, cefpodoxime and ofloxacin.", directions: BASIC,
  },
  {
    slug: "sexium-250", name: "Sexium-250", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefuroxime Axetil 250 mg", strength: "250 mg",
    shortDescription: "Tablet containing cefuroxime, a cephalosporin antibiotic.", directions: BASIC,
  },
  {
    slug: "sexium-500", name: "Sexium-500", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefuroxime Axetil 500 mg", strength: "500 mg",
    shortDescription: "Tablet containing cefuroxime, a cephalosporin antibiotic.", directions: BASIC,
  },
  {
    slug: "sexium-cv-625", name: "Sexium-CV 625", area: AI, form: T, pack: "10x1x6", photo: true,
    composition: "Cefuroxime Axetil 500 mg + Potassium Clavulanate 125 mg",
    shortDescription: "Tablet combining cefuroxime, a cephalosporin antibiotic, with clavulanate.", directions: BASIC,
  },
  {
    slug: "soflocin-200", name: "Soflocin-200", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Ofloxacin 200 mg", strength: "200 mg",
    shortDescription: "Tablet containing ofloxacin, a fluoroquinolone antibiotic.",
    indications: ["Urinary tract infections", "Respiratory tract infections", "Skin infections"],
    directions: [
      DOCTOR,
      WATER,
      "Works best on an empty stomach: 1 hour before or 2 hours after food.",
      "Do not take antacids, sucralfate, or products with aluminium, magnesium or iron within 2 hours of this medicine.",
      COURSE,
    ],
    sideEffects: ["Nausea and vomiting", "Diarrhoea", "Headache", "Dizziness", "Trouble sleeping", "Skin rash or itching", "Abdominal pain"],
    precautions: [
      "Do not use if allergic to ofloxacin or other fluoroquinolone antibiotics.",
      "Can cause tendon inflammation or rupture. Contact your doctor straight away about any joint or tendon pain or swelling.",
      "May cause dizziness, confusion or hallucinations. Do not drive or use machines if affected.",
      "Tell your doctor about any liver or kidney disease, or a history of seizures.",
      PREGNANCY,
    ],
  },
  {
    slug: "soflocin-oz", name: "Soflocin-OZ", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Ofloxacin 200 mg + Ornidazole 500 mg",
    shortDescription: "Tablet combining ofloxacin, an antibiotic, with ornidazole, which acts on some bacteria and protozoa.", directions: BASIC,
  },
  {
    slug: "soloxcin-500", name: "Soloxcin-500", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Levofloxacin 500 mg", strength: "500 mg",
    shortDescription: "Tablet containing levofloxacin, a fluoroquinolone antibiotic.", directions: BASIC,
  },
  {
    slug: "swissflu-150", name: "Swissflu-150", area: AI, form: T, pack: "20x1", photo: true,
    composition: "Fluconazole 150 mg", strength: "150 mg",
    shortDescription: "Tablet containing fluconazole, an antifungal medicine.", directions: [DOCTOR],
  },
  {
    slug: "swissflu-200", name: "Swissflu-200", area: AI, form: T, pack: "20x1", photo: true,
    composition: "Fluconazole 200 mg", strength: "200 mg",
    shortDescription: "Tablet containing fluconazole, an antifungal medicine.", directions: [DOCTOR],
  },
  {
    slug: "swissflu-400", name: "Swissflu-400", area: AI, form: T, pack: "10x1x10", photo: true,
    composition: "Fluconazole 400 mg", strength: "400 mg",
    shortDescription: "Tablet containing fluconazole, an antifungal medicine.", directions: [DOCTOR],
  },
  {
    slug: "swisszole-i", name: "Swisszole-I", area: AI, form: T, pack: "10x10x1", photo: true,
    composition: "Ivermectin 6 mg + Albendazole 400 mg",
    shortDescription: "Tablet combining two medicines for worm and parasite infections.",
    indications: ["Intestinal worm infections such as roundworm, hookworm, threadworm, whipworm and pinworm", "Lymphatic filariasis", "Scabies"],
    directions: [DOCTOR, "Take after a meal.", "Do not take more than the prescribed dose."],
    sideEffects: ["Stomach pain", "Nausea", "Vomiting", "Headache", "Dizziness", "Low white blood cell count", "Changes in vision", "Confusion", "Weakness"],
    precautions: [
      "Do not use during pregnancy or breastfeeding. Use birth control during treatment.",
      "Tell your doctor about any fever or sore throat, as infections may be more likely.",
      "Liver and blood tests may be needed before and during treatment.",
    ],
    storage: COOL_DRY,
  },
  {
    slug: "terbichem-250", name: "Terbichem-250", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Terbinafine 250 mg", strength: "250 mg",
    shortDescription: "Tablet containing terbinafine, an antifungal medicine for skin, nail and scalp infections.", ...TERBINAFINE,
  },
  {
    slug: "terbichem-500", name: "Terbichem-500", area: AI, form: T, pack: "10x7", photo: true,
    composition: "Terbinafine 500 mg", strength: "500 mg",
    shortDescription: "Tablet containing terbinafine, an antifungal medicine for skin, nail and scalp infections.", ...TERBINAFINE,
  },
  {
    slug: "urifura-sr", name: "Urifura-SR", area: "urology", form: T, pack: "10x10", photo: true,
    composition: "Nitrofurantoin 100 mg (sustained release)", strength: "100 mg",
    shortDescription: "Sustained release tablet containing nitrofurantoin, an antibiotic that acts in the urinary tract.", directions: BASIC,
  },
  {
    // The dry syrup with the same brand name already uses the slug "venirate-la".
    slug: "venirate-la-tablet", name: "Venirate-LA Tablet", area: AI, form: T, pack: "10x6", photo: true,
    composition: "Artemether 80 mg + Lumefantrine 480 mg",
    shortDescription: "Tablet combining two antimalarial medicines, artemether and lumefantrine.",
    indications: ["Malaria caused by Plasmodium falciparum"],
    directions: [DOCTOR, "Take with food.", COURSE, MISSED],
    sideEffects: ["Dizziness", "Headache", "Weakness", "Fever", "Tiredness", "Trouble sleeping"],
    precautions: [
      "Can affect the heart rhythm. Do not use with severe heart disease or electrolyte imbalance.",
      "Get medical help for chest pain, severe dizziness, fainting or an irregular heartbeat.",
      ALLERGY,
      "Tell your doctor about any liver or kidney problems, and any other malaria medicines.",
      "Do not use during pregnancy unless your doctor advises it.",
      DROWSY,
    ],
    storage: "Store at room temperature, away from heat, light and moisture. Keep out of reach of children.",
  },
  {
    slug: "zimnex-100", name: "Zimnex-100", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefixime 100 mg", strength: "100 mg",
    shortDescription: "Dispersible tablet containing cefixime, a cephalosporin antibiotic.",
    indications: ["Bacterial infections"],
    directions: [DOCTOR, DISPERSIBLE, "Take with a meal or snack.", COURSE, MISSED],
    sideEffects: ["Diarrhoea", "Stomach pain or cramps", "Nausea and vomiting", "Headache"],
    precautions: [STOOLS, ALLERGY, TELL_DOCTOR, NO_ALCOHOL],
  },
  {
    slug: "zimnex-200", name: "Zimnex-200", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefixime 200 mg", strength: "200 mg",
    shortDescription: "Dispersible tablet containing cefixime, a cephalosporin antibiotic.", ...CEFIXIME_200,
  },
  {
    // The dry syrup with the same brand name already uses the slug "zimnex-cv".
    slug: "zimnex-cv-tablet", name: "Zimnex-CV Tablet", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefixime 200 mg + Potassium Clavulanate 125 mg",
    shortDescription: "Tablet combining cefixime, an antibiotic, with clavulanate, which helps it work against some resistant bacteria.",
    indications: ["Bronchitis", "Middle ear infection (otitis media)", "Sinusitis", "Dental infections", "Urinary tract infections", "Uncomplicated gonorrhoea"],
    directions: [DOCTOR, "Take after a meal.", "Do not crush or chew.", COURSE],
    sideEffects: ["Diarrhoea", "Nausea", "Vomiting"],
    precautions: [NOT_VIRAL, STOOLS, ALLERGY],
    storage: COOL_DRY,
  },
  {
    slug: "zimnex-lb", name: "Zimnex-LB", area: AI, form: T, pack: "10x10", photo: true,
    composition: "Cefixime 200 mg + Lactic Acid Bacillus 60 million spores",
    shortDescription: "Dispersible tablet combining cefixime, a cephalosporin antibiotic, with lactic acid bacillus.", ...CEFIXIME_200,
  },
];

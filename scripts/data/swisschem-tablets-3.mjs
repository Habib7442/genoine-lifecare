/**
 * SwisscheM tablets, batch 3: gastro, allergy and respiratory (source: swisschem.in/product-category/tablets, Jan 2027).
 *
 * Same rules as swisschem-capsules.mjs: plain facts only, no prices or dose amounts, and the pack
 * wins over the listing. Most source pages give only a name, composition and pack size.
 * See prompts/18-swisschem-tablets-gastro-allergy-respiratory.md for source text that must not be used.
 *
 * Held back, do not add without SwisscheM's confirmation (too close to banned combinations):
 * Camfinspas-Forte, Senmol-Cold, Seclofen-Cold.
 */
const BASIC = ["Use only as directed by your doctor."];
const T = "Tablet";
const G = "gastro";
const R = "respiratory";
const P = "paediatric";

const URSO = {
  indications: ["Cholesterol gallstones", "Primary biliary cholangitis", "Cholestasis of pregnancy"],
  directions: [...BASIC, "Take after a meal with a glass of water.", "Swallow whole. Do not crush, break or chew."],
  sideEffects: [
    "Abdominal pain or discomfort", "Diarrhoea", "Nausea", "Indigestion", "Rash", "Dizziness", "Weakness", "Fever", "Cough",
    "Black or tarry stools", "Frequent or painful urination",
  ],
  precautions: [
    "Avoid alcohol while using this medicine.",
    "Drink enough fluids. Tell your doctor about ongoing diarrhoea or any blood in the stools.",
    "Your doctor will check your liver function regularly during treatment.",
    "Do not stop without asking your doctor.",
  ],
  storage: "Store away from direct sunlight. Keep out of reach of children and pets.",
};

const LANSOPRAZOLE_USES = ["Acid reflux", "Stomach and food-pipe ulcers", "Indigestion"];

export const PRODUCTS = [
  /* ---------------------------------- gastro --------------------------------- */
  {
    slug: "actochem-100", name: "Actochem-100", area: G, form: T, pack: "10x10", photo: true,
    composition: "Acotiamide Hydrochloride 100 mg", strength: "100 mg",
    shortDescription: "Tablet containing acotiamide, a medicine that supports stomach emptying.", directions: BASIC,
  },
  {
    slug: "adenomet-400", name: "Adenomet-400", area: G, form: T, pack: "3x10", photo: true,
    composition: "S-Adenosyl-L-Methionine Disulfate 400 mg", strength: "400 mg",
    shortDescription: "Tablet containing S-adenosyl-L-methionine (SAMe).", directions: BASIC,
  },
  {
    slug: "b-histine-16", name: "B-Histine 16", area: G, form: T, pack: "10x10", photo: true,
    composition: "Betahistine 16 mg", strength: "16 mg",
    shortDescription: "Tablet containing betahistine, a medicine for vertigo.", directions: BASIC,
  },
  {
    slug: "densteron-8-dt", name: "Densteron-8 DT", area: G, form: T, pack: "10x10", photo: true,
    composition: "Ondansetron 8 mg (orally disintegrating)", strength: "8 mg",
    shortDescription: "Orally disintegrating tablet containing ondansetron, a medicine for nausea and vomiting.", directions: BASIC,
  },
  {
    slug: "densteron-md", name: "Densteron-MD", area: G, form: T, pack: "10x10", photo: true,
    composition: "Ondansetron 4 mg (orally disintegrating)", strength: "4 mg",
    shortDescription: "Orally disintegrating tablet containing ondansetron, a medicine for nausea and vomiting.", directions: BASIC,
  },
  {
    slug: "hepatochem-tablet", name: "Hepatochem Tablet", area: G, form: T, pack: "10x10", photo: true,
    composition: "Silymarin (40%) 140 mg + L-Ornithine L-Aspartate 150 mg + Pyridoxine 1.5 mg + Folic Acid 176.47 mcg",
    shortDescription: "Tablet combining silymarin and L-ornithine L-aspartate with pyridoxine and folic acid.", directions: BASIC,
  },
  {
    slug: "lactichem", name: "Lactichem", area: G, form: T, pack: "10x10", photo: true,
    composition: "Lactic Acid Bacillus 120 million spores", strength: "120 million spores",
    shortDescription: "Probiotic tablet containing lactic acid bacillus.", directions: BASIC,
  },
  {
    slug: "ranichem-s", name: "Ranichem-S", area: G, form: T, pack: "10x15", photo: true,
    composition: "Ranitidine 150 mg + Simethicone 40 mg",
    shortDescription: "Tablet combining ranitidine, which reduces stomach acid, with simethicone, an anti-gas medicine.", directions: BASIC,
  },
  {
    slug: "rozve-20", name: "Rozve-20", area: G, form: T, pack: "10x15", photo: true,
    composition: "Rabeprazole 20 mg (gastro-resistant)", strength: "20 mg",
    shortDescription: "Gastro-resistant tablet containing rabeprazole, which reduces stomach acid.", directions: BASIC,
  },
  {
    slug: "rozve-d", name: "Rozve-D", area: G, form: T, pack: "10x10", photo: true,
    composition: "Rabeprazole 20 mg + Domperidone 10 mg",
    shortDescription: "Tablet combining rabeprazole, which reduces stomach acid, with domperidone, a medicine for nausea.", directions: BASIC,
  },
  {
    // Listed as a second "Rozve D"; the pack shown is Rozve-O with ondansetron.
    slug: "rozve-o", name: "Rozve-O", area: G, form: T, pack: "10x10", photo: true,
    composition: "Rabeprazole 20 mg + Ondansetron 4 mg",
    shortDescription: "Tablet combining rabeprazole, which reduces stomach acid, with ondansetron, a medicine for nausea and vomiting.", directions: BASIC,
  },
  {
    slug: "seroxe-40", name: "Seroxe-40", area: G, form: T, pack: "10x10", photo: true,
    composition: "Esomeprazole 40 mg (gastro-resistant)", strength: "40 mg",
    shortDescription: "Gastro-resistant tablet containing esomeprazole, which reduces stomach acid.", directions: BASIC,
  },
  {
    slug: "sodachem", name: "Sodachem", area: G, form: T, pack: "10x10", photo: true,
    composition: "Sodium Bicarbonate 500 mg", strength: "500 mg",
    shortDescription: "Tablet containing sodium bicarbonate, an antacid.", directions: BASIC,
  },
  {
    slug: "spasse-dm", name: "Spasse-DM", area: G, form: T, pack: "10x10", photo: true,
    composition: "Drotaverine 80 mg + Mefenamic Acid 250 mg",
    shortDescription: "Tablet combining drotaverine, which relaxes muscle spasms, with mefenamic acid, a pain reliever.", directions: BASIC,
  },
  {
    slug: "spinchem", name: "Spinchem", area: G, form: T, pack: "10x10", photo: true,
    composition: "Cinnarizine 20 mg + Dimenhydrinate 40 mg",
    shortDescription: "Tablet combining cinnarizine and dimenhydrinate, two medicines for vertigo.", directions: BASIC,
  },
  {
    slug: "svanzole-40", name: "Svanzole-40", area: G, form: T, pack: "10x10", photo: true,
    composition: "Pantoprazole 40 mg (gastro-resistant)", strength: "40 mg",
    shortDescription: "Gastro-resistant tablet containing pantoprazole, which reduces stomach acid.", directions: BASIC,
  },
  {
    slug: "svanzole-d", name: "Svanzole-D", area: G, form: T, pack: "10x10", photo: true,
    composition: "Pantoprazole 40 mg + Domperidone 10 mg",
    shortDescription: "Tablet combining pantoprazole, which reduces stomach acid, with domperidone, a medicine for nausea.", directions: BASIC,
  },
  {
    slug: "swissdox-150", name: "Swissdox-150", area: G, form: T, pack: "10x10", photo: true,
    composition: "Ursodeoxycholic Acid 150 mg", strength: "150 mg",
    shortDescription: "Tablet containing ursodeoxycholic acid, a bile acid used for gallstones and some liver conditions.", ...URSO,
  },
  {
    slug: "swissdox-300", name: "Swissdox-300", area: G, form: T, pack: "10x10", photo: true,
    composition: "Ursodeoxycholic Acid 300 mg", strength: "300 mg",
    shortDescription: "Tablet containing ursodeoxycholic acid, a bile acid used for gallstones and some liver conditions.", ...URSO,
  },
  {
    slug: "vertichem-5", name: "Vertichem-5", area: G, form: T, pack: "10x15", photo: true,
    composition: "Prochlorperazine Maleate 5 mg (mouth dissolving)", strength: "5 mg",
    shortDescription: "Mouth dissolving tablet containing prochlorperazine, a medicine for nausea and vertigo.", directions: BASIC,
  },

  /* ------------------------------- respiratory ------------------------------- */
  {
    slug: "abrochem-dm", name: "Abrochem-DM", area: R, form: T, pack: "10x1x10", photo: true,
    composition: "Acebrophylline 200 mg (SR) + Montelukast 10 mg + Desloratadine 5 mg",
    shortDescription: "Tablet combining sustained-release acebrophylline with montelukast and the antihistamine desloratadine.", directions: BASIC,
  },
  {
    slug: "abrochem-nac", name: "Abrochem-NAC", area: R, form: T, pack: "10x1x10", photo: true,
    composition: "N-Acetyl L-Cysteine 600 mg + Acebrophylline 100 mg",
    shortDescription: "Tablet combining acetylcysteine, which thins mucus, with acebrophylline, which helps open the airways.", directions: BASIC,
  },
  {
    slug: "alleset-5", name: "Alleset-5", area: R, form: T, pack: "10x10", photo: true,
    composition: "Levocetirizine 5 mg", strength: "5 mg",
    shortDescription: "Tablet containing levocetirizine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "alleset-10", name: "Alleset-10", area: R, form: T, pack: "10x10", photo: true,
    composition: "Levocetirizine 10 mg", strength: "10 mg",
    shortDescription: "Tablet containing levocetirizine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "alleset-m-tablet", name: "Alleset-M Tablet", area: R, form: T, pack: "10x10", photo: true,
    composition: "Levocetirizine 5 mg + Montelukast 10 mg",
    shortDescription: "Tablet combining the antihistamine levocetirizine with montelukast.", directions: BASIC,
  },
  {
    slug: "alleset-m-ax", name: "Alleset-M AX", area: R, form: T, pack: "10x10", photo: true,
    composition: "Levocetirizine 5 mg + Montelukast 10 mg + Ambroxol 75 mg (SR)",
    shortDescription: "Tablet combining the antihistamine levocetirizine with montelukast and sustained-release ambroxol, which thins mucus.", directions: BASIC,
  },
  {
    slug: "bilchem-20", name: "Bilchem-20", area: R, form: T, pack: "10x10", photo: true,
    composition: "Bilastine 20 mg", strength: "20 mg",
    shortDescription: "Tablet containing bilastine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "bilchem-40", name: "Bilchem-40", area: R, form: T, pack: "10x10", photo: true,
    composition: "Bilastine 40 mg", strength: "40 mg",
    shortDescription: "Tablet containing bilastine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "bilchem-m", name: "Bilchem-M", area: R, form: T, pack: "10x10", photo: true,
    composition: "Bilastine 20 mg + Montelukast 10 mg",
    shortDescription: "Tablet combining the antihistamine bilastine with montelukast.", directions: BASIC,
  },
  {
    slug: "deslochem-5", name: "Deslochem-5", area: R, form: T, pack: "10x10", photo: true,
    composition: "Desloratadine 5 mg", strength: "5 mg",
    shortDescription: "Tablet containing desloratadine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "deslochem-m", name: "Deslochem-M", area: R, form: T, pack: "10x10", photo: true,
    composition: "Montelukast 10 mg + Desloratadine 5 mg",
    shortDescription: "Tablet combining montelukast with the antihistamine desloratadine.", directions: BASIC,
  },
  {
    slug: "diflomol-cold-tablet", name: "Diflomol-Cold Tablet", area: R, form: T, pack: "10x10", photo: true,
    composition: "Paracetamol 325 mg + Phenylephrine 5 mg + Caffeine 30 mg + Diphenhydramine 25 mg",
    shortDescription: "Tablet combining paracetamol, phenylephrine, caffeine and diphenhydramine for cold symptoms.", directions: BASIC,
  },
  {
    slug: "dofychem-400", name: "Dofychem-400", area: R, form: T, pack: "10x10", photo: true,
    composition: "Doxofylline 400 mg", strength: "400 mg",
    shortDescription: "Tablet containing doxofylline, which helps open the airways.", directions: BASIC,
  },
  {
    slug: "dofychem-ax", name: "Dofychem-AX", area: R, form: T, pack: "10x10", photo: true,
    composition: "Doxofylline 400 mg + Ambroxol 30 mg",
    shortDescription: "Tablet combining doxofylline, which helps open the airways, with ambroxol, which thins mucus.", directions: BASIC,
  },
  {
    // The source gives no strengths for this pack.
    slug: "dofychem-m", name: "Dofychem-M", area: R, form: T, pack: "10x10", photo: true,
    composition: "Doxofylline (SR) + Montelukast",
    shortDescription: "Tablet combining sustained-release doxofylline, which helps open the airways, with montelukast.", directions: BASIC,
  },
  {
    slug: "dofychem-m-sr", name: "Dofychem-M SR", area: R, form: T, pack: "10x10", photo: true,
    composition: "Doxofylline 400 mg (SR) + Montelukast 10 mg",
    shortDescription: "Tablet combining sustained-release doxofylline, which helps open the airways, with montelukast.", directions: BASIC,
  },
  {
    // The source gives no strengths.
    slug: "dxcy-kuff-tablet", name: "Dxcy-Kuff Tablet", area: R, form: T, pack: "2x5x10", photo: true,
    composition: "Dextromethorphan + Phenylephrine + Chlorpheniramine",
    shortDescription: "Tablet combining the cough suppressant dextromethorphan with phenylephrine and the antihistamine chlorpheniramine.", directions: BASIC,
  },
  {
    slug: "ebachem-10", name: "Ebachem-10", area: R, form: T, pack: "10x10", photo: true,
    composition: "Ebastine 10 mg", strength: "10 mg",
    shortDescription: "Tablet containing ebastine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "ebachem-20", name: "Ebachem-20", area: R, form: T, pack: "10x10", photo: true,
    composition: "Ebastine 20 mg", strength: "20 mg",
    shortDescription: "Tablet containing ebastine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "fenogras-120", name: "Fenogras-120", area: R, form: T, pack: "10x10", photo: true,
    composition: "Fexofenadine 120 mg", strength: "120 mg",
    shortDescription: "Tablet containing fexofenadine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "fenogras-180", name: "Fenogras-180", area: R, form: T, pack: "10x10", photo: true,
    composition: "Fexofenadine 180 mg", strength: "180 mg",
    shortDescription: "Tablet containing fexofenadine, an antihistamine for allergy symptoms.", directions: BASIC,
  },
  {
    slug: "fenogras-m", name: "Fenogras-M", area: R, form: T, pack: "10x10", photo: true,
    composition: "Fexofenadine 120 mg + Montelukast 10 mg (chewable)",
    shortDescription: "Chewable tablet combining the antihistamine fexofenadine with montelukast.", directions: BASIC,
  },
  {
    slug: "hydrochem-10", name: "Hydrochem-10", area: R, form: T, pack: "10x15", photo: true,
    composition: "Hydroxyzine Hydrochloride 10 mg", strength: "10 mg",
    shortDescription: "Tablet containing hydroxyzine, an antihistamine for itching and allergy symptoms.", directions: BASIC,
  },
  {
    slug: "hydrochem-25", name: "Hydrochem-25", area: R, form: T, pack: "10x15", photo: true,
    composition: "Hydroxyzine Hydrochloride 25 mg", strength: "25 mg",
    shortDescription: "Tablet containing hydroxyzine, an antihistamine for itching and allergy symptoms.", directions: BASIC,
  },
  {
    slug: "loratachem-10", name: "Loratachem-10", area: R, form: T, pack: "10x10", photo: true,
    composition: "Loratadine 10 mg", strength: "10 mg",
    shortDescription: "Tablet containing loratadine, an antihistamine for allergy symptoms.", directions: BASIC,
  },

  /* -------------------------------- paediatric ------------------------------- */
  {
    slug: "alleset-m-kid", name: "Alleset-M Kid", area: P, form: T, pack: "10x10", photo: true,
    composition: "Levocetirizine 2.5 mg + Montelukast 4 mg",
    shortDescription: "Children's tablet combining the antihistamine levocetirizine with montelukast.",
    directions: ["Give only as directed by the child's doctor."],
  },
  {
    slug: "bilchem-m-kid", name: "Bilchem-M Kid", area: P, form: T, pack: "10x10", photo: true,
    composition: "Bilastine 10 mg + Montelukast 4 mg (dispersible)",
    shortDescription: "Dispersible children's tablet combining bilastine, a non-sedating antihistamine, with montelukast.",
    indications: [
      "Allergic rhinitis with sneezing, runny nose, itching and blocked nose",
      "Mild to moderate asthma with allergic symptoms, for regular control",
      "Allergic cough and wheezing",
      "Itching and skin rashes caused by allergy",
    ],
    directions: [
      "Give exactly as prescribed by the child's doctor.",
      "Disperse the tablet in a small amount of water, stir well and give it straight away.",
      "Best given on an empty stomach, at least 1 hour before or 2 hours after food or fruit juice, unless the doctor advises otherwise.",
      "Give at the same time each day.",
      "Do not change the dose or stop without medical advice.",
      "Not for relief of a sudden asthma attack.",
    ],
    sideEffects: ["Headache", "Drowsiness", "Tiredness", "Dizziness", "Dry mouth", "Stomach pain", "Nausea"],
    precautions: [
      "Tell the doctor if the child has kidney, liver or heart rhythm problems, or is taking any other medicines.",
      "Watch for unusual changes in mood, behaviour or sleep, and report them to the doctor.",
      "Contact a doctor if there is a skin rash or difficulty breathing.",
      "May cause drowsiness. Avoid activities that need alertness until the effect on the child is known.",
    ],
    storage: "Store in a cool, dry place below 25°C, away from direct sunlight. Keep out of reach of children.",
  },
  {
    // Listed as "Lenza-Junior DS"; the pack shown is the 15 mg Lenza-Junior.
    slug: "lenza-junior", name: "Lenza-Junior", area: P, form: T, pack: "10x15", photo: true,
    composition: "Lansoprazole 15 mg (orally disintegrating)", strength: "15 mg",
    shortDescription: "Orally disintegrating tablet containing lansoprazole, which reduces stomach acid.",
    indications: LANSOPRAZOLE_USES, directions: BASIC,
  },
  {
    slug: "lenza-junior-ds", name: "Lenza-Junior DS", area: P, form: T, pack: "10x15", photo: true,
    composition: "Lansoprazole 30 mg (orally disintegrating)", strength: "30 mg",
    shortDescription: "Orally disintegrating tablet containing lansoprazole, which reduces stomach acid.",
    indications: LANSOPRAZOLE_USES, directions: BASIC,
  },
];

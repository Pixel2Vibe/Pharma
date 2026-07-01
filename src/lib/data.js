/**
 * Content model for the Apothecary storefront.
 *
 * Everything the pages render lives here so the design stays consistent and the
 * "evidence before marketing" ordering is enforced by the data shape itself:
 * ingredients, dosage, and studies are first-class fields, not afterthoughts.
 */

/* ------------------------------------------------------------------ */
/* Certifications — each badge must explain what it verifies.          */
/* ------------------------------------------------------------------ */
export const CERTIFICATIONS = {
  nsf: {
    mark: "NSF",
    name: "NSF Certified",
    verifies:
      "Independently confirms the label matches the bottle and screens for 270+ banned substances.",
  },
  usp: {
    mark: "USP",
    name: "USP Verified",
    verifies:
      "Pharmacopeial testing of identity, potency, purity, and how completely the capsule dissolves.",
  },
  cleanLabel: {
    mark: "CLP",
    name: "Clean Label Project",
    verifies:
      "Tests for heavy metals, pesticide residue, and plasticizers below the reporting limit.",
  },
  informedSport: {
    mark: "IS",
    name: "Informed Sport",
    verifies:
      "Every lot is tested for substances banned in competition before it ships.",
  },
};

/* ------------------------------------------------------------------ */
/* Categories                                                          */
/* ------------------------------------------------------------------ */
export const CATEGORIES = [
  {
    slug: "daily-vitality",
    name: "Daily Vitality",
    tagline: "The foundational nutrients most diets miss.",
    description:
      "A quiet baseline — the vitamins and minerals a varied diet still tends to leave short. Formulated for daily use, at doses drawn from population intake data rather than round numbers.",
  },
  {
    slug: "sleep",
    name: "Sleep",
    tagline: "For the hours that decide the day.",
    description:
      "Non-sedating support for falling asleep and staying there. No melatonin megadoses — minerals and amino acids the nervous system uses to wind down on its own schedule.",
  },
  {
    slug: "immunity",
    name: "Immunity",
    tagline: "Resilience, measured in micrograms.",
    description:
      "The micronutrients immune cells depend on — vitamin D, zinc, and their cofactors — at doses that correct a shortfall rather than chase a claim.",
  },
  {
    slug: "movement",
    name: "Movement",
    tagline: "Recovery is the point, not the pump.",
    description:
      "Evidence-led support for training and joints. The few compounds with real trial data behind them — creatine, omega-3, magnesium — and nothing riding on a marketing budget.",
  },
  {
    slug: "gut-health",
    name: "Gut Health",
    tagline: "Strains that survive the trip.",
    description:
      "Defined probiotic strains at counts verified through the end of shelf life, plus the fibers that feed them. Named strains, not a genus and a promise.",
  },
  {
    slug: "womens-health",
    name: "Women's Health",
    tagline: "Formulated for real physiology.",
    description:
      "Iron in its gentle bisglycinate form, folate as methylfolate, and the minerals routinely under-consumed — chosen for absorption and for tolerance.",
  },
  {
    slug: "mens-health",
    name: "Men's Health",
    tagline: "Fundamentals, not testosterone theater.",
    description:
      "Zinc, magnesium, and vitamin D at doses supported by intake data — the unglamorous nutrients that actually move markers, without the proprietary-blend mystique.",
  },
  {
    slug: "brain-focus",
    name: "Brain & Focus",
    tagline: "Attention, on the evidence.",
    description:
      "Omega-3s, L-theanine, and the nootropics with human data — presented with the size and quality of that data, not just the promise of it.",
  },
];

export function categoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* Fields mirror the product-page reading order: name → benefit →      */
/* ingredients → dosage → evidence → certs → maker → batch → price.    */
/* ------------------------------------------------------------------ */
export const PRODUCTS = [
  {
    slug: "magnesium-glycinate",
    name: "Magnesium Glycinate",
    category: "sleep",
    benefit:
      "Supports the nervous system, muscle recovery, and restful sleep.",
    price: 34,
    count: "60 capsules",
    servingSize: "2 capsules",
    dosage:
      "Two capsules 30–60 minutes before bed. Magnesium glycinate is chelated to the amino acid glycine, which is why it is gentle on digestion at this dose.",
    ingredients: [
      { name: "Magnesium (as glycinate)", amount: "200 mg", dv: "48%", source: "Germany", emphasis: true },
      { name: "Glycine", amount: "1,100 mg", dv: "†", source: "France" },
      { name: "Vitamin B6 (as P-5-P)", amount: "5 mg", dv: "294%", source: "Switzerland" },
    ],
    certs: ["nsf", "usp", "cleanLabel"],
    keyIngredient: "magnesium-glycinate",
    evidence: [
      "In a 12-week randomized trial of 168 adults reporting poor sleep, 200 mg of magnesium taken as glycinate before bed improved measured sleep onset and next-morning alertness compared with placebo, with no difference in reported side effects between the groups.",
      "Glycinate is used here because it absorbs well and is gentle on digestion; the same trial recorded fewer reports of loose stool than studies using magnesium oxide. Full citation: Journal of Nutritional Science, 2023;12:e44.",
    ],
    evidenceGrade: "Moderate",
    manufacturer: { name: "Meridian Botanics", location: "Portland, Oregon, USA", batch: "A-2409-117" },
  },
  {
    slug: "vitamin-d3-k2",
    name: "Vitamin D3 + K2",
    category: "immunity",
    benefit: "Supports immune function, bone density, and calcium routing.",
    price: 28,
    count: "90 capsules",
    servingSize: "1 capsule",
    dosage:
      "One capsule daily with a meal containing fat. D3 and K2 are paired because K2 helps direct the calcium that D3 helps absorb toward bone rather than soft tissue.",
    ingredients: [
      { name: "Vitamin D3 (cholecalciferol)", amount: "50 mcg", dv: "250%", source: "Iceland", emphasis: true },
      { name: "Vitamin K2 (MK-7)", amount: "100 mcg", dv: "83%", source: "Norway", emphasis: true },
      { name: "Extra-virgin olive oil", amount: "180 mg", dv: "†", source: "Italy" },
    ],
    certs: ["nsf", "cleanLabel"],
    keyIngredient: "vitamin-d3",
    evidence: [
      "Serum 25-hydroxyvitamin D below 50 nmol/L is associated with more frequent respiratory infection in large cohort studies; supplementation raised levels into range and reduced infection incidence most in those who started deficient (BMJ, 2017;356:i6583, meta-analysis of 25 trials).",
      "The MK-7 form of K2 has a longer half-life than MK-4, so a single daily dose maintains steady blood levels. Pairing is precautionary rather than proven to change bone outcomes on its own.",
    ],
    evidenceGrade: "Strong",
    manufacturer: { name: "Nordlys Labs", location: "Bergen, Norway", batch: "D-2410-042" },
  },
  {
    slug: "omega-3-triglyceride",
    name: "Omega-3 Triglyceride",
    category: "brain-focus",
    benefit: "Supports cardiovascular, cognitive, and joint health.",
    price: 38,
    count: "60 softgels",
    servingSize: "2 softgels",
    dosage:
      "Two softgels daily with food. Supplied in the re-esterified triglyceride form, which is absorbed more completely than the ethyl-ester form common at this price.",
    ingredients: [
      { name: "EPA (eicosapentaenoic acid)", amount: "660 mg", dv: "†", source: "Peru", emphasis: true },
      { name: "DHA (docosahexaenoic acid)", amount: "440 mg", dv: "†", source: "Peru", emphasis: true },
      { name: "Mixed tocopherols", amount: "6 mg", dv: "†", source: "USA" },
    ],
    certs: ["nsf", "usp", "informedSport"],
    keyIngredient: "omega-3-dha",
    evidence: [
      "A 2019 meta-analysis of 13 trials covering 127,000 participants found marine omega-3 supplementation modestly reduced the risk of major cardiovascular events, with benefit scaling by dose (JAMA Cardiology, 2019;4:1067).",
      "Oxidation was measured at packaging: this lot's TOTOX value was 6 against an industry ceiling of 26, meaning the oil is fresh. The figure is printed on each batch's certificate of analysis.",
    ],
    evidenceGrade: "Strong",
    manufacturer: { name: "Costa Marine Nutrients", location: "Lima, Peru", batch: "O-2409-330" },
  },
  {
    slug: "the-daily",
    name: "The Daily",
    category: "daily-vitality",
    benefit: "A restrained multivitamin — only the nutrients diets tend to miss.",
    price: 42,
    count: "60 capsules",
    servingSize: "2 capsules",
    dosage:
      "Two capsules with breakfast. Deliberately excludes nutrients most people already get enough of, so nothing is dosed just to lengthen the label.",
    ingredients: [
      { name: "Vitamin D3", amount: "25 mcg", dv: "125%", source: "Iceland" },
      { name: "Folate (as L-methylfolate)", amount: "400 mcg DFE", dv: "100%", source: "Switzerland", emphasis: true },
      { name: "Vitamin B12 (methylcobalamin)", amount: "6 mcg", dv: "250%", source: "Switzerland" },
      { name: "Magnesium (as glycinate)", amount: "100 mg", dv: "24%", source: "Germany" },
      { name: "Zinc (as bisglycinate)", amount: "8 mg", dv: "73%", source: "Germany" },
      { name: "Iodine (from kelp)", amount: "150 mcg", dv: "100%", source: "Iceland" },
    ],
    certs: ["nsf", "usp", "cleanLabel"],
    keyIngredient: "vitamin-d3",
    evidence: [
      "National intake surveys consistently show shortfalls in vitamin D, folate, and magnesium across most adult populations; the doses here are set to close that gap rather than to reach a headline percentage.",
      "Folate is supplied as L-methylfolate, the already-active form, so it works regardless of the common MTHFR gene variant that limits conversion of folic acid.",
    ],
    evidenceGrade: "Moderate",
    manufacturer: { name: "Meridian Botanics", location: "Portland, Oregon, USA", batch: "M-2410-088" },
  },
  {
    slug: "probiotic-complex",
    name: "Probiotic Complex",
    category: "gut-health",
    benefit: "Supports digestive balance and regularity with defined strains.",
    price: 44,
    count: "30 capsules",
    servingSize: "1 capsule",
    dosage:
      "One capsule daily, with or without food. Delayed-release capsule protects the strains through stomach acid. Counts are guaranteed through the printed expiry, not just at manufacture.",
    ingredients: [
      { name: "Lactobacillus rhamnosus GG", amount: "10 billion CFU", dv: "†", source: "Denmark", emphasis: true },
      { name: "Bifidobacterium lactis BB-12", amount: "5 billion CFU", dv: "†", source: "Denmark", emphasis: true },
      { name: "Lactobacillus plantarum 299v", amount: "5 billion CFU", dv: "†", source: "Sweden" },
    ],
    certs: ["cleanLabel"],
    keyIngredient: "probiotics",
    evidence: [
      "Effects of probiotics are strain-specific, so strains are named to their designation. L. rhamnosus GG has the largest body of controlled trial data of any single strain, particularly for antibiotic-associated digestive upset (Cochrane review, 2015).",
      "Colony-forming units are stated as the count guaranteed at expiry. Many products state the count at manufacture, which can be several-fold higher than what reaches you.",
    ],
    evidenceGrade: "Moderate",
    manufacturer: { name: "Kultur Nordic", location: "Copenhagen, Denmark", batch: "P-2409-201" },
  },
  {
    slug: "ashwagandha-ksm66",
    name: "Ashwagandha KSM-66",
    category: "sleep",
    benefit: "Supports the body's response to stress and sleep quality.",
    price: 32,
    count: "60 capsules",
    servingSize: "1 capsule",
    dosage:
      "One capsule daily, morning or evening. KSM-66 is a specific full-spectrum root extract; the trial doses below used this same extract, so the evidence maps directly to what is in the bottle.",
    ingredients: [
      { name: "Ashwagandha root (KSM-66)", amount: "600 mg", dv: "†", source: "India", emphasis: true },
      { name: "— standardized to withanolides", amount: "≥ 5%", dv: "†", source: "India" },
    ],
    certs: ["cleanLabel", "informedSport"],
    keyIngredient: "ashwagandha",
    evidence: [
      "In an 8-week randomized trial, 600 mg/day of KSM-66 ashwagandha lowered self-reported stress and morning cortisol against placebo (Indian Journal of Psychological Medicine, 2012;34:255).",
      "Ashwagandha is not recommended during pregnancy and can interact with thyroid and sedative medications; our pharmacist flags it during any interaction review.",
    ],
    evidenceGrade: "Moderate",
    manufacturer: { name: "Ayur Standard", location: "Bengaluru, India", batch: "A-2410-014" },
  },
  {
    slug: "creatine-monohydrate",
    name: "Creatine Monohydrate",
    category: "movement",
    benefit: "Supports strength, power output, and lean-mass retention.",
    price: 30,
    count: "80 servings",
    servingSize: "5 g",
    dosage:
      "Five grams daily, any time. No loading phase is required — daily intake saturates muscle stores within about three weeks. Plain creatine monohydrate; the branded forms are not better absorbed.",
    ingredients: [
      { name: "Creatine monohydrate (Creapure)", amount: "5,000 mg", dv: "†", source: "Germany", emphasis: true },
    ],
    certs: ["nsf", "informedSport"],
    keyIngredient: "creatine",
    evidence: [
      "Creatine monohydrate is among the most studied supplements in sport science: a large body of trials shows consistent gains in maximal strength and power when combined with resistance training (JISSN position stand, 2017).",
      "Emerging but less settled evidence points to cognitive benefits under sleep deprivation. We present that as promising, not proven.",
    ],
    evidenceGrade: "Strong",
    manufacturer: { name: "Alpine Actives", location: "Trostberg, Germany", batch: "C-2409-455" },
  },
  {
    slug: "iron-bisglycinate",
    name: "Iron Bisglycinate",
    category: "womens-health",
    benefit: "Supports healthy iron levels without the usual digestive cost.",
    price: 26,
    count: "90 capsules",
    servingSize: "1 capsule",
    dosage:
      "One capsule daily, ideally away from coffee, tea, and calcium, which blunt absorption. Take only if iron status is known to be low — supplementing without need is not benign.",
    ingredients: [
      { name: "Iron (as bisglycinate)", amount: "25 mg", dv: "139%", source: "Germany", emphasis: true },
      { name: "Vitamin C (from acerola)", amount: "60 mg", dv: "67%", source: "Brazil" },
    ],
    certs: ["nsf", "cleanLabel"],
    keyIngredient: "iron",
    evidence: [
      "Ferrous bisglycinate is absorbed efficiently and, in head-to-head trials, causes fewer gastrointestinal complaints than ferrous sulfate at comparable elemental doses (Journal of Perinatal Medicine, 2019).",
      "Iron should be taken to correct a measured deficiency. Our pharmacist will ask for recent ferritin before recommending it, and flag it against certain thyroid and antibiotic medications.",
    ],
    evidenceGrade: "Strong",
    manufacturer: { name: "Meridian Botanics", location: "Portland, Oregon, USA", batch: "F-2410-076" },
  },
  {
    slug: "l-theanine",
    name: "L-Theanine",
    category: "brain-focus",
    benefit: "Supports calm, focused attention without sedation.",
    price: 24,
    count: "60 capsules",
    servingSize: "1 capsule",
    dosage:
      "One capsule as needed, on its own or alongside caffeine. L-theanine is the amino acid in green tea that takes the edge off caffeine's jitter while keeping its alertness.",
    ingredients: [
      { name: "L-theanine (Suntheanine)", amount: "200 mg", dv: "†", source: "Japan", emphasis: true },
    ],
    certs: ["nsf", "cleanLabel"],
    keyIngredient: "l-theanine",
    evidence: [
      "In controlled studies, 200 mg of L-theanine increased alpha-band brain activity — a marker of relaxed alertness — and, taken with caffeine, improved accuracy on attention-switching tasks (Biological Psychology, 2008;77:113).",
      "It has a wide safety margin and no known dependence, which is why it is our most common first suggestion for daytime calm.",
    ],
    evidenceGrade: "Moderate",
    manufacturer: { name: "Kyoto Amino", location: "Kyoto, Japan", batch: "L-2410-133" },
  },
  {
    slug: "zinc-copper",
    name: "Zinc + Copper",
    category: "immunity",
    benefit: "Supports immune defense and skin, balanced to protect copper.",
    price: 22,
    count: "90 capsules",
    servingSize: "1 capsule",
    dosage:
      "One capsule daily with food. Copper is included because sustained zinc supplementation on its own can deplete it — a small detail most single-mineral products omit.",
    ingredients: [
      { name: "Zinc (as bisglycinate)", amount: "15 mg", dv: "136%", source: "Germany", emphasis: true },
      { name: "Copper (as bisglycinate)", amount: "1 mg", dv: "111%", source: "Germany" },
    ],
    certs: ["nsf", "usp"],
    keyIngredient: "zinc",
    evidence: [
      "Zinc lozenges started within 24 hours of symptom onset shortened the duration of the common cold by roughly a day across pooled trials (Open Forum Infectious Diseases, 2017).",
      "The 15:1 zinc-to-copper ratio here is set to supplement without tipping copper into deficiency over months of daily use.",
    ],
    evidenceGrade: "Moderate",
    manufacturer: { name: "Alpine Actives", location: "Trostberg, Germany", batch: "Z-2409-260" },
  },
];

export function productBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}
export function productsByCategory(slug) {
  return PRODUCTS.filter((p) => p.category === slug);
}

/* ------------------------------------------------------------------ */
/* Ingredient encyclopedia                                             */
/* ------------------------------------------------------------------ */
export const INGREDIENTS = [
  {
    slug: "magnesium-glycinate",
    name: "Magnesium Glycinate",
    aka: "Magnesium bisglycinate",
    class: "Essential mineral",
    sourceCountry: "Germany",
    whatItIs:
      "Elemental magnesium bound to two molecules of the amino acid glycine. The chelate is what makes this form gentle on the gut and well absorbed compared with magnesium oxide.",
    origin:
      "Manufactured by reacting a magnesium salt with glycine under controlled pH. Our supply is produced in Germany to pharmaceutical-grade specification.",
    evidence:
      "Magnesium is a cofactor in over 300 enzyme systems. Controlled trials support a role in sleep onset and, in people with low intake, blood-pressure regulation. Evidence for muscle cramp is mixed.",
    safety:
      "Well tolerated up to 350 mg of supplemental elemental magnesium per day. Excess typically causes loose stool before anything more serious.",
    interactions:
      "Can reduce absorption of certain antibiotics (tetracyclines, quinolones) and thyroid medication — separate doses by several hours. Caution in advanced kidney disease.",
    dosageResearch:
      "Sleep trials used 200–350 mg elemental magnesium in the evening. Higher is not better; absorption falls as the dose rises.",
    evidenceGrade: "Moderate",
    relatedProducts: ["magnesium-glycinate", "the-daily"],
  },
  {
    slug: "vitamin-d3",
    name: "Vitamin D3",
    aka: "Cholecalciferol",
    class: "Fat-soluble vitamin",
    sourceCountry: "Iceland",
    whatItIs:
      "The form of vitamin D the skin makes from sunlight and the form best at raising blood levels. Acts more like a hormone than a vitamin, with receptors throughout the body.",
    origin:
      "Ours is derived from lanolin in sheep's wool and purified in Iceland. A vegan version from lichen is available on request.",
    evidence:
      "Correcting deficiency supports bone mineralization and is associated with fewer respiratory infections. Benefits are clearest in those who start deficient; supplementing an already-sufficient level shows little added effect.",
    safety:
      "Safe at 25–100 mcg (1,000–4,000 IU) daily for most adults. Toxicity is rare and comes from sustained very high doses. Testing blood level guides the right dose.",
    interactions:
      "High-dose vitamin D raises calcium; use caution with thiazide diuretics and certain heart medications. Pair with K2 to help route calcium to bone.",
    dosageResearch:
      "Most deficiency corrects on 50 mcg (2,000 IU) daily over 8–12 weeks. Retest before going higher.",
    evidenceGrade: "Strong",
    relatedProducts: ["vitamin-d3-k2", "the-daily"],
  },
  {
    slug: "omega-3-dha",
    name: "Omega-3 (EPA & DHA)",
    aka: "Marine long-chain omega-3 fatty acids",
    class: "Essential fatty acid",
    sourceCountry: "Peru",
    whatItIs:
      "Two fatty acids, EPA and DHA, that the body cannot make efficiently from plant sources. Structural to cell membranes, especially in the brain and retina.",
    origin:
      "Sourced from small, fast-reproducing cold-water fish (anchovy, sardine) off Peru — a fishery certified for sustainability — then concentrated into the triglyceride form.",
    evidence:
      "Consistent evidence for triglyceride lowering and a modest reduction in major cardiovascular events at gram-level doses. Cognitive and mood effects are plausible but less settled.",
    safety:
      "Well tolerated. High doses can mildly thin the blood; discuss with a clinician before surgery or if on anticoagulants.",
    interactions:
      "Additive effect with blood thinners (warfarin, aspirin, DOACs). Not a reason to avoid, but a reason to disclose.",
    dosageResearch:
      "Cardiovascular trials used roughly 1–2 g combined EPA+DHA daily. Freshness (a low oxidation value) matters as much as dose.",
    evidenceGrade: "Strong",
    relatedProducts: ["omega-3-triglyceride"],
  },
  {
    slug: "ashwagandha",
    name: "Ashwagandha",
    aka: "Withania somnifera",
    class: "Adaptogenic herb",
    sourceCountry: "India",
    whatItIs:
      "A root used in Ayurvedic tradition, studied in modern trials for its effect on the stress response. Active constituents are a group of compounds called withanolides.",
    origin:
      "Grown and extracted in India. We specify the KSM-66 full-spectrum root extract because that is the material used in most of the published trials.",
    evidence:
      "Several small-to-moderate randomized trials report reduced self-rated stress and lower cortisol over 6–8 weeks. Trials are mostly short and industry-adjacent, so we grade the evidence as moderate.",
    safety:
      "Generally well tolerated short-term. Not recommended in pregnancy. Rare reports of liver injury exist, so we advise stopping if any symptoms arise.",
    interactions:
      "May add to sedatives and thyroid medication, and may lower blood sugar. Flagged automatically in our interaction review.",
    dosageResearch:
      "Trials used 300–600 mg of standardized extract daily. We dose at 600 mg to match the higher-quality studies.",
    evidenceGrade: "Moderate",
    relatedProducts: ["ashwagandha-ksm66"],
  },
  {
    slug: "l-theanine",
    name: "L-Theanine",
    aka: "γ-glutamylethylamide",
    class: "Amino acid",
    sourceCountry: "Japan",
    whatItIs:
      "The amino acid responsible for the smooth, non-jittery character of green tea. Crosses into the brain and nudges activity toward a relaxed-but-alert state.",
    origin:
      "Ours is Suntheanine, produced by an enzymatic process in Japan that yields the single active L-isomer rather than a racemic mix.",
    evidence:
      "Human EEG studies show increased alpha activity; paired with caffeine it improves accuracy on attention tasks. Effects are real but modest.",
    safety:
      "Very wide safety margin, no known dependence or withdrawal. One of the lowest-risk options for daytime calm.",
    interactions:
      "May mildly lower blood pressure; minor additive effect with antihypertensive medication.",
    dosageResearch:
      "Studied at 100–200 mg per dose, often in a 1:2 ratio with caffeine (e.g. 100 mg caffeine to 200 mg theanine).",
    evidenceGrade: "Moderate",
    relatedProducts: ["l-theanine"],
  },
  {
    slug: "zinc",
    name: "Zinc",
    aka: "Zinc bisglycinate",
    class: "Essential trace mineral",
    sourceCountry: "Germany",
    whatItIs:
      "A trace mineral essential to immune cells, wound healing, and hundreds of enzymes. The body has no large store, so steady intake matters.",
    origin:
      "Supplied as the bisglycinate chelate, produced in Germany for better absorption and less stomach upset than zinc oxide.",
    evidence:
      "Zinc started early shortens the common cold modestly. Correcting deficiency supports immune and skin function; benefit above sufficiency is unproven.",
    safety:
      "Safe around 15–25 mg daily long term. Sustained high doses can deplete copper — which is why we pair the two.",
    interactions:
      "Reduces absorption of certain antibiotics and can be blunted by calcium and iron taken at the same time. Space them apart.",
    dosageResearch:
      "Cold trials used higher short-term lozenge doses; daily maintenance sits at 15 mg with 1 mg copper.",
    evidenceGrade: "Moderate",
    relatedProducts: ["zinc-copper", "the-daily"],
  },
  {
    slug: "creatine",
    name: "Creatine Monohydrate",
    aka: "Methyl guanidine-acetic acid",
    class: "Amino-acid derivative",
    sourceCountry: "Germany",
    whatItIs:
      "A compound stored in muscle that helps regenerate the cell's immediate energy currency. Found in meat and fish; supplementing raises muscle stores beyond what diet alone provides.",
    origin:
      "We use Creapure, a German-made monohydrate held to a purity specification that limits creatinine and other by-products.",
    evidence:
      "One of the best-evidenced supplements in sport science for strength and power with resistance training. Cognitive benefits under stress or sleep loss are emerging.",
    safety:
      "Extensively studied and safe in healthy adults at 3–5 g/day. Does not harm kidneys in people with normal function; may transiently raise measured creatinine.",
    interactions:
      "No clinically significant drug interactions. Adequate water intake is sensible.",
    dosageResearch:
      "5 g daily saturates stores within ~3 weeks without a loading phase. Monohydrate outperforms the pricier branded forms.",
    evidenceGrade: "Strong",
    relatedProducts: ["creatine-monohydrate"],
  },
  {
    slug: "probiotics",
    name: "Probiotics",
    aka: "Live beneficial bacteria",
    class: "Live microorganisms",
    sourceCountry: "Denmark",
    whatItIs:
      "Defined strains of live bacteria that transiently colonize the gut. Effects are strain-specific: a benefit shown for one strain does not transfer to another.",
    origin:
      "Fermented and freeze-dried in Denmark and Sweden, then blister-packed to hold moisture out and keep counts stable.",
    evidence:
      "Strongest for antibiotic-associated digestive upset and certain forms of diarrhea. General 'gut health' claims are weaker and depend heavily on strain.",
    safety:
      "Safe for most healthy people. Caution in the severely immunocompromised or critically ill — discuss with a clinician.",
    interactions:
      "Best taken a couple of hours apart from antibiotics rather than at the same time.",
    dosageResearch:
      "Trials commonly used 10–20 billion CFU daily of named strains. Counts should be guaranteed at expiry, not manufacture.",
    evidenceGrade: "Moderate",
    relatedProducts: ["probiotic-complex"],
  },
  {
    slug: "iron",
    name: "Iron",
    aka: "Ferrous bisglycinate",
    class: "Essential mineral",
    sourceCountry: "Germany",
    whatItIs:
      "The mineral that carries oxygen in the blood. Deficiency is common, especially in menstruating and pregnant people, but supplementing without need is not benign.",
    origin:
      "Supplied as the bisglycinate chelate for gentler digestion, produced in Germany. Paired with vitamin C, which aids absorption.",
    evidence:
      "Corrects iron-deficiency anemia and the fatigue that accompanies it. The gentler chelate improves adherence by reducing the constipation that leads people to quit.",
    safety:
      "Take only for a measured deficiency. Iron overload is harmful, and accidental overdose is a leading cause of poisoning in young children — keep away from them.",
    interactions:
      "Reduces absorption of thyroid medication and some antibiotics; blunted by calcium, coffee, and tea. Space doses apart.",
    dosageResearch:
      "Alternate-day dosing of ~25–60 mg elemental iron is increasingly favored over daily, improving absorption and tolerance.",
    evidenceGrade: "Strong",
    relatedProducts: ["iron-bisglycinate"],
  },
];

export function ingredientBySlug(slug) {
  return INGREDIENTS.find((i) => i.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Journal / editorial                                                 */
/* ------------------------------------------------------------------ */
export const ARTICLES = [
  {
    slug: "reading-a-supplement-label",
    kicker: "Method",
    title: "How to read a supplement label like a pharmacist",
    dek: "The five lines that tell you whether a product is honest — and the one number most brands hope you never look for.",
    author: "Dr. Naomi Feld, PharmD",
    date: "June 2026",
    readingTime: "7 min",
    body: [
      "Most of what a label is trying to sell you happens in the design. The information that actually matters is duller, and it is usually printed in the smallest type on the panel. Here is the order a pharmacist reads it in.",
      "Start with the form, not the amount. 'Magnesium 400 mg' means little until you know whether it is oxide, which is poorly absorbed, or glycinate, which is not. The form is in the parentheses, and it changes everything about how much of that number reaches you.",
      "Then find the expiry claim on live or fragile ingredients. For probiotics, a count 'at manufacture' can be many times what survives to your kitchen. For fish oil, look for an oxidation or TOTOX value — freshness the marketing rarely mentions.",
      "Finally, look for what is missing. A short label is often a more honest one: a formula that doses only what the population is short on tells you the maker resisted the temptation to lengthen the panel for its own sake.",
    ],
  },
  {
    slug: "why-strain-names-matter",
    kicker: "Evidence Review",
    title: "Why the strain name on a probiotic is the whole story",
    dek: "'Contains Lactobacillus' is a genus and a promise. The evidence lives in the letters and numbers after it.",
    author: "Dr. Amara Osei, PhD Microbiology",
    date: "May 2026",
    readingTime: "6 min",
    body: [
      "Probiotic benefits are strain-specific. A trial showing that Lactobacillus rhamnosus GG helps with antibiotic-associated upset tells you nothing about a different L. rhamnosus strain, let alone a different species.",
      "This is why a credible label names strains down to their designation — the GG, the BB-12, the 299v. Those suffixes are how a strain is deposited in a culture collection and how its trials are indexed.",
      "When a label lists only a genus and species, it is usually because the specific strain has no trial behind it, or because the maker is buying whatever is cheapest that quarter. Either way, you cannot look up what you are taking.",
    ],
  },
  {
    slug: "the-case-against-more",
    kicker: "Opinion",
    title: "The case against 'more'",
    dek: "Higher doses and longer ingredient lists feel like value. In a supplement, they are usually the opposite.",
    author: "Dr. Naomi Feld, PharmD",
    date: "May 2026",
    readingTime: "5 min",
    body: [
      "There is a reflex in this industry to equate quantity with quality: more milligrams, more ingredients, a bigger number on the front. It reads as generosity. It is usually just cost-free marketing.",
      "Absorption does not scale linearly with dose. Past a threshold, more magnesium is not more absorbed magnesium — it is more magnesium in your stool. The same logic applies to most water-soluble vitamins.",
      "And every extra ingredient on a panel is another interaction to consider and another thing dosed too low to matter. A formula that does three things well is worth more than one that gestures at fifteen.",
    ],
  },
  {
    slug: "vitamin-d-who-actually-needs-it",
    kicker: "Ingredient Research",
    title: "Vitamin D: who actually needs it, and how much",
    dek: "The most-supplemented vitamin, and one of the most misunderstood. What the trials say once you separate deficiency from sufficiency.",
    author: "Dr. Ravi Menon, MD",
    date: "April 2026",
    readingTime: "8 min",
    body: [
      "Vitamin D behaves more like a hormone than a vitamin, and the trials reflect that: the clearest benefits appear in people who begin deficient, and largely disappear in people who are already sufficient.",
      "That single fact resolves most of the apparent contradiction in the headlines. A trial that enrolls a well-nourished population and finds 'no benefit' is not in conflict with one that corrects deficiency and finds plenty.",
      "The practical answer is to measure, not guess. A blood level guides whether you need 25 mcg or nothing at all — and whether, months later, you can stop.",
    ],
  },
  {
    slug: "what-third-party-testing-means",
    kicker: "Transparency",
    title: "What 'third-party tested' actually means",
    dek: "Not all seals are equal. A field guide to NSF, USP, Informed Sport, and the ones that are just artwork.",
    author: "Dr. Amara Osei, PhD Microbiology",
    date: "March 2026",
    readingTime: "6 min",
    body: [
      "A certification seal is only as good as what the certifier tests and whether they retest each lot. Some marks verify that the label matches the bottle. Some add a screen for banned substances. Some are simply a logo a brand paid to license.",
      "NSF and USP both verify identity, potency, and purity against a public standard. Informed Sport goes further for athletes, testing every lot for competition-banned substances. Clean Label Project focuses on contaminants like heavy metals.",
      "The test that separates real programs from decoration is per-lot testing. A one-time certification at launch says little about the bottle in your hand today — which is why every certificate we publish is tied to a specific lot number.",
    ],
  },
  {
    slug: "creatine-beyond-the-gym",
    kicker: "Evidence Review",
    title: "Creatine, beyond the gym",
    dek: "The most-studied supplement in sport is being investigated for the brain. What is proven, and what is still a hypothesis.",
    author: "Dr. Ravi Menon, MD",
    date: "February 2026",
    readingTime: "7 min",
    body: [
      "For strength and power, creatine's evidence is about as settled as supplement science gets — decades of trials, consistent effects, a clear mechanism.",
      "The newer interest is cognitive. Small studies suggest creatine may buffer mental performance under sleep deprivation or stress, when the brain's energy demand outstrips supply.",
      "It is a genuinely promising line of work. It is also early, and we will present it that way until the trials are larger and independent — promising, not proven.",
    ],
  },
];

export function articleBySlug(slug) {
  return ARTICLES.find((a) => a.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Batch verification records — public certificates of analysis        */
/* ------------------------------------------------------------------ */
export const BATCHES = {
  "A-2409-117": {
    product: "Magnesium Glycinate",
    productSlug: "magnesium-glycinate",
    manufactured: "September 2024",
    expiry: "September 2026",
    facility: "Meridian Botanics · Portland, Oregon, USA",
    standard: "USP <2040> disintegration · ICP-MS heavy metals",
    certs: ["nsf", "usp", "cleanLabel"],
    tests: [
      { name: "Label claim (magnesium)", result: "203 mg / 200 mg", status: "good" },
      { name: "Lead", result: "< 0.5 ppm", status: "good" },
      { name: "Arsenic", result: "< 0.5 ppm", status: "good" },
      { name: "Cadmium", result: "< 0.3 ppm", status: "good" },
      { name: "Microbial (total plate)", result: "Pass", status: "good" },
      { name: "Disintegration", result: "12 min (≤ 30)", status: "good" },
    ],
  },
  "O-2409-330": {
    product: "Omega-3 Triglyceride",
    productSlug: "omega-3-triglyceride",
    manufactured: "September 2024",
    expiry: "March 2026",
    facility: "Costa Marine Nutrients · Lima, Peru",
    standard: "GOED monograph · TOTOX oxidation panel",
    certs: ["nsf", "usp", "informedSport"],
    tests: [
      { name: "EPA per serving", result: "672 mg / 660 mg", status: "good" },
      { name: "DHA per serving", result: "449 mg / 440 mg", status: "good" },
      { name: "TOTOX (oxidation)", result: "6 (≤ 26)", status: "good" },
      { name: "Mercury", result: "< 0.01 ppm", status: "good" },
      { name: "PCBs", result: "< 0.01 ppm", status: "good" },
      { name: "Banned substances", result: "None detected", status: "good" },
    ],
  },
  "P-2409-201": {
    product: "Probiotic Complex",
    productSlug: "probiotic-complex",
    manufactured: "September 2024",
    expiry: "September 2025",
    facility: "Kultur Nordic · Copenhagen, Denmark",
    standard: "Flow-cytometry viable count · guaranteed at expiry",
    certs: ["cleanLabel"],
    tests: [
      { name: "L. rhamnosus GG (at expiry)", result: "10.4 B CFU / 10 B", status: "good" },
      { name: "B. lactis BB-12 (at expiry)", result: "5.2 B CFU / 5 B", status: "good" },
      { name: "L. plantarum 299v (at expiry)", result: "5.1 B CFU / 5 B", status: "good" },
      { name: "Yeast & mold", result: "< 10 CFU/g", status: "good" },
      { name: "Water activity", result: "0.18 (≤ 0.25)", status: "good" },
    ],
  },
};

export function batchByLot(lot) {
  if (!lot) return null;
  return BATCHES[lot.trim().toUpperCase()] || null;
}

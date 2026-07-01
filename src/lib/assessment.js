/**
 * The assessment: question config, a tiny session-scoped store, and the
 * pharmacist-guided logic that turns answers into a routine.
 *
 * The whole point of the brand is that steps 4 and 5 — medications and
 * conditions — actually change the output. That logic lives in buildRoutine().
 */
import { productBySlug } from "./data.js";

/* ---- Question configuration -------------------------------------- */
export const STEPS = [
  {
    id: "goals",
    eyebrow: "Step 1 of 5",
    title: "What are you hoping to improve?",
    help: "Choose as many as apply. We'll only suggest what the evidence supports for them.",
    type: "multi",
    options: [
      { value: "sleep", label: "Sleep quality" },
      { value: "energy", label: "Everyday energy" },
      { value: "immunity", label: "Immune resilience" },
      { value: "focus", label: "Focus & memory" },
      { value: "digestion", label: "Digestive comfort" },
      { value: "strength", label: "Strength & recovery" },
      { value: "stress", label: "Stress & calm" },
      { value: "gaps", label: "Fill dietary gaps" },
    ],
  },
  {
    id: "lifestyle",
    eyebrow: "Step 2 of 5",
    title: "Tell us about your days.",
    help: "This calibrates dose and form — an athlete and a desk worker don't need the same thing.",
    type: "single-group",
    groups: [
      {
        id: "activity",
        label: "Physical activity",
        options: [
          { value: "sedentary", label: "Mostly seated" },
          { value: "moderate", label: "Moderately active" },
          { value: "athlete", label: "Train hard, most days" },
        ],
      },
      {
        id: "sunlight",
        label: "Daily sunlight",
        options: [
          { value: "low", label: "Rarely outdoors" },
          { value: "some", label: "Some most days" },
          { value: "lots", label: "Outdoors often" },
        ],
      },
      {
        id: "stress",
        label: "Stress level",
        options: [
          { value: "low", label: "Low" },
          { value: "moderate", label: "Moderate" },
          { value: "high", label: "High" },
        ],
      },
    ],
  },
  {
    id: "diet",
    eyebrow: "Step 3 of 5",
    title: "How do you eat?",
    help: "Diet pattern tells us which nutrients you're most likely to be short on.",
    type: "single-group",
    groups: [
      {
        id: "pattern",
        label: "Dietary pattern",
        options: [
          { value: "omnivore", label: "Omnivore" },
          { value: "pescatarian", label: "Pescatarian" },
          { value: "vegetarian", label: "Vegetarian" },
          { value: "vegan", label: "Vegan" },
        ],
      },
      {
        id: "fish",
        label: "Oily fish per week",
        options: [
          { value: "none", label: "Rarely" },
          { value: "some", label: "Once or twice" },
          { value: "often", label: "Three plus" },
        ],
      },
    ],
  },
  {
    id: "medications",
    eyebrow: "Step 4 of 5",
    title: "Are you taking any of these medications?",
    help: "This is where most recommendations stop asking. We check every suggestion against what you're already on.",
    type: "multi",
    exclusive: "none",
    options: [
      { value: "none", label: "None of these" },
      { value: "anticoagulant", label: "Blood thinner (warfarin, DOAC)" },
      { value: "thyroid", label: "Thyroid medication" },
      { value: "antidepressant", label: "Antidepressant / SSRI" },
      { value: "bloodpressure", label: "Blood-pressure medication" },
      { value: "diabetes", label: "Diabetes medication" },
      { value: "sedative", label: "Sedative / sleep medication" },
    ],
  },
  {
    id: "conditions",
    eyebrow: "Step 5 of 5",
    title: "Any conditions or allergies we should account for?",
    help: "We'll exclude anything unsafe outright and flag anything that needs a conversation.",
    type: "multi",
    exclusive: "none",
    options: [
      { value: "none", label: "None of these" },
      { value: "pregnant", label: "Pregnant or breastfeeding" },
      { value: "kidney", label: "Kidney disease" },
      { value: "lowiron", label: "Diagnosed low iron / anemia" },
      { value: "ironoverload", label: "Iron overload / hemochromatosis" },
      { value: "fishallergy", label: "Fish allergy" },
      { value: "thyroiddx", label: "Thyroid condition" },
    ],
  },
];

/* ---- Session store ------------------------------------------------ */
const KEY = "apotheca.assessment.v1";

export function saveAnswers(answers) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(answers));
  } catch {
    /* private mode / storage disabled — degrade quietly */
  }
}
export function loadAnswers() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
}
export function clearAnswers() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* no-op */
  }
}

/* ---- Recommendation engine --------------------------------------- */
// Which products serve which goal, and when they're taken.
const GOAL_MAP = {
  sleep: [
    { slug: "magnesium-glycinate", when: "evening", reason: "Magnesium supports sleep onset; taken before bed." },
    { slug: "ashwagandha-ksm66", when: "evening", reason: "Ashwagandha for a calmer wind-down." },
  ],
  energy: [
    { slug: "the-daily", when: "morning", reason: "Covers the vitamins linked to daytime energy that diets miss." },
    { slug: "vitamin-d3-k2", when: "morning", reason: "Low vitamin D commonly tracks with fatigue." },
  ],
  immunity: [
    { slug: "vitamin-d3-k2", when: "morning", reason: "The micronutrient with the clearest immune data." },
    { slug: "zinc-copper", when: "morning", reason: "Zinc for immune defense, balanced with copper." },
  ],
  focus: [
    { slug: "omega-3-triglyceride", when: "morning", reason: "DHA is structural to the brain." },
    { slug: "l-theanine", when: "afternoon", reason: "Calm, focused attention without sedation." },
  ],
  digestion: [
    { slug: "probiotic-complex", when: "morning", reason: "Named strains with the strongest digestive data." },
  ],
  strength: [
    { slug: "creatine-monohydrate", when: "morning", reason: "The best-evidenced compound for strength and power." },
    { slug: "omega-3-triglyceride", when: "morning", reason: "Supports recovery and joints." },
  ],
  stress: [
    { slug: "ashwagandha-ksm66", when: "evening", reason: "Studied for the stress response and cortisol." },
    { slug: "l-theanine", when: "afternoon", reason: "Takes the edge off without sedation." },
  ],
  gaps: [
    { slug: "the-daily", when: "morning", reason: "A restrained multivitamin for the usual shortfalls." },
  ],
};

// Diet-driven additions.
function dietAdditions(answers, add) {
  const pattern = answers.diet?.pattern;
  const fish = answers.diet?.fish;
  const sunlight = answers.lifestyle?.sunlight;
  if ((pattern === "vegan" || pattern === "vegetarian") && !answers.goals?.includes("gaps")) {
    add("the-daily", "morning", "Plant-based diets are commonly short on B12 and iodine.");
  }
  if (fish === "none" && (pattern === "vegan" || pattern === "vegetarian" || pattern === "omnivore")) {
    add("omega-3-triglyceride", "morning", "Little oily fish in the diet — a common omega-3 gap.");
  }
  if (sunlight === "low") {
    add("vitamin-d3-k2", "morning", "Little sun exposure raises the odds of low vitamin D.");
  }
}

/**
 * buildRoutine(answers) -> {
 *   routine: { morning:[item], afternoon:[item], evening:[item] },
 *   flags:    [{ level, text }],   // pharmacist advisories
 *   excluded: [{ name, reason }],  // removed for safety
 * }
 * Each routine item: { product, reason }
 */
export function buildRoutine(answers) {
  if (!answers) return { routine: { morning: [], afternoon: [], evening: [] }, flags: [], excluded: [] };

  const meds = answers.medications || [];
  const conds = answers.conditions || [];
  const goals = answers.goals || [];

  // 1. Collect candidate items from goals + diet.
  const picked = new Map(); // slug -> { when, reason }
  const add = (slug, when, reason) => {
    if (!picked.has(slug)) picked.set(slug, { when, reason });
  };
  goals.forEach((g) => (GOAL_MAP[g] || []).forEach((it) => add(it.slug, it.when, it.reason)));
  dietAdditions(answers, add);

  // Iron only when there's an actual reason to.
  if (conds.includes("lowiron")) add("iron-bisglycinate", "morning", "Chosen for a diagnosed low-iron status.");

  // 2. Safety exclusions + advisory flags.
  const excluded = [];
  const flags = [];
  const exclude = (slug, reason) => {
    if (picked.has(slug)) {
      const p = productBySlug(slug);
      excluded.push({ name: p?.name || slug, reason });
      picked.delete(slug);
    }
  };
  const flag = (level, text) => flags.push({ level, text });

  if (conds.includes("ironoverload")) exclude("iron-bisglycinate", "Iron is unsafe with iron overload / hemochromatosis.");
  if (conds.includes("fishallergy")) exclude("omega-3-triglyceride", "This omega-3 is fish-derived; excluded for a fish allergy. An algal DHA is available on request.");
  if (conds.includes("pregnant")) {
    exclude("ashwagandha-ksm66", "Ashwagandha is not recommended during pregnancy or breastfeeding.");
    flag("warn", "Some doses change in pregnancy. A pharmacist should confirm your full routine before you start.");
  }
  if (conds.includes("kidney") && picked.has("magnesium-glycinate")) {
    flag("warn", "With kidney disease, magnesium needs clearance from your clinician before use.");
  }

  if (meds.includes("anticoagulant") && picked.has("omega-3-triglyceride")) {
    flag("warn", "Omega-3 can add to a blood thinner's effect. Keep it, but tell your prescriber — and pause before surgery.");
  }
  if ((meds.includes("thyroid") || conds.includes("thyroiddx"))) {
    if (picked.has("iron-bisglycinate") || picked.has("the-daily") || picked.has("magnesium-glycinate")) {
      flag("info", "Iron, magnesium, and calcium blunt thyroid medication — separate them by at least four hours.");
    }
    if (picked.has("ashwagandha-ksm66")) {
      flag("warn", "Ashwagandha can affect thyroid hormone levels. Review with your pharmacist before adding it.");
    }
  }
  if ((meds.includes("antidepressant") || meds.includes("sedative")) && picked.has("ashwagandha-ksm66")) {
    flag("info", "Ashwagandha can add to sedatives and SSRIs. Start low and note how you feel.");
  }
  if (meds.includes("diabetes") && picked.has("ashwagandha-ksm66")) {
    flag("info", "Ashwagandha may lower blood sugar — worth watching your readings when you begin.");
  }

  // 3. Fallback so no one leaves empty-handed.
  if (picked.size === 0) add("the-daily", "morning", "A sensible daily baseline while you consider your goals.");

  // 4. Shape into routine buckets.
  const routine = { morning: [], afternoon: [], evening: [] };
  for (const [slug, { when, reason }] of picked) {
    const product = productBySlug(slug);
    if (!product) continue;
    (routine[when] || routine.morning).push({ product, reason });
  }

  return { routine, flags, excluded };
}

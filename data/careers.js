// Text for the career pages (app/careers)

import { site } from "@/data/site";

const forms = "https://www.cognitoforms.com/AbilityCareServicesInc";

export const homeHealthApplication = `${forms}/EmploymentApplicationHomeHealth`;

export const selfAssessments = [
  { title: "Occupational Therapy", who: "an occupational therapist", href: `${forms}/SelfAssessmentSkillsChecklistOccupationalTherapy` },
  { title: "Physical Therapy", who: "a physical therapist", href: `${forms}/SelfAssessmentSkillsChecklistPhysicalTherapy` },
  { title: "Speech Language Pathology", who: "a speech language pathologist", href: `${forms}/SelfAssessmentSkillsChecklistSpeechLanguagePathologist` },
  { title: "Skilled Nursing", who: "a nurse", href: `${forms}/selfassessmentskillschecklistskillednursingrnlpn` },
];

// Open home care positions, one per county
export const openPositions = [
  { county: "Hernando County", places: "Brooksville, Spring Hill, Weeki Wachee, and Ridge Manor" },
  { county: "Lake County", places: "Clermont, Lady Lake, Leesburg, and Mount Dora/Eustis" },
  { county: "Citrus County", places: "Inverness, Hernando, Floral City, and Homosassa" },
  { county: "Sumter County", places: "The Villages, Bushnell, Lady Lake, and Wildwood" },
].map((job) => ({
  ...job,
  // The application asks for ID documents, so it stays on the agency's own form
  href: `${site.url}/apply-for-a-job?job=${encodeURIComponent(`Caregiver – ${job.county}`)}`,
}));

export const candidateNeeds = [
  "Proof of residency documents (DL, SS card)",
  "Active CPR card",
  "Proof of previous CNA/HHA training",
  "Able to pass the required Level II background checks with results of “eligible”",
];

export const jobRequirements = [
  "Available for at least 20 hours a week",
  "Able to travel/drive",
  "Able to lift at least 50 lbs",
];

export const jobTerms = [
  "Contractor (1099) status",
  "Paid bi-weekly via direct deposit",
  "Pay rate is negotiable, dependent upon experience",
];

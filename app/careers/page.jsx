import Image from "next/image";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import CallToAction from "@/components/home/CallToAction";
import Button from "@/components/ui/Button";
import HandsHeart from "@/components/ui/HandsHeart";
import { site } from "@/data/site";

export const metadata = {
  title: "Careers",
  description:
    "Apply to join Ability Care Services, Inc. Home health careers for PT, OT, ST and skilled nursing, and home care positions for CNAs and HHAs in Central Florida.",
};

const departments = [
  { title: "Home Health applications", roles: "PT, OT, ST, & Skilled Nursing", href: "#home-health" },
  { title: "Home Care applications", roles: "CNA’s and HHA’s", href: "#home-care" },
];

// Home Health application forms
const formsUrl = "https://www.cognitoforms.com/AbilityCareServicesInc";
const generalApplication = `${formsUrl}/EmploymentApplicationHomeHealth`;
const selfAssessments = [
  {
    title: "Occupational Therapy – Self-Assessment",
    text: "If you are applying to be an occupational therapist, please complete this self-assessment.",
    href: `${formsUrl}/SelfAssessmentSkillsChecklistOccupationalTherapy`,
  },
  {
    title: "Physical Therapy – Self-Assessment",
    text: "If you are applying to be a physical therapist, please complete this self-assessment.",
    href: `${formsUrl}/SelfAssessmentSkillsChecklistPhysicalTherapy`,
  },
  {
    title: "Speech Language Pathologist – Self-Assessment",
    text: "If you are applying to be a speech language pathologist, please complete this self-assessment.",
    href: `${formsUrl}/SelfAssessmentSkillsChecklistSpeechLanguagePathologist`,
  },
  {
    title: "Skilled Nursing – Self-Assessment",
    text: "If you are applying to be a nurse, please complete this self-assessment.",
    href: `${formsUrl}/selfassessmentskillschecklistskillednursingrnlpn`,
  },
];

// Open Home Care positions. Add or remove a county here. The rest of the job text is the same for
// every county, so it is written once, in the HomeCare section below.
const caregiverJobs = [
  { county: "Hernando County", towns: "Brooksville, Spring Hill, Weeki Wachee, and Ridge Manor" },
  { county: "Lake County", towns: "Clermont, Lady Lake, Leesburg, and Mount Dora/Eustis" },
  { county: "Citrus County", towns: "Inverness, Hernando, Floral City, and Homosassa" },
  { county: "Sumter County", towns: "The Villages, Bushnell, Lady Lake, and Wildwood" },
];

// The application form on the current website, with the job already filled in
function getApplyUrl(county) {
  return `${site.url}/apply-for-a-job?job=${encodeURIComponent(`Caregiver – ${county}`)}`;
}

// The "home-page" class makes the design grow with the screen (see app/globals.css)
export default function CareersPage() {
  return (
    <div className="home-page overflow-x-clip">
      <Hero />
      <HomeHealth />
      <HomeCare />
      <CallToAction
        title="Questions about applying?"
        text="Call our Clermont office or send us a message."
        Icon={HandsHeart}
        className="bg-brand-light"
      />
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-mist">
      <div className="about-wrap grid items-center gap-10 py-12 lg:grid-cols-2 xl:gap-16 xl:py-14">
        <div>
          <h1 className="text-[clamp(2.75rem,5.5vw,5rem)] leading-none">Careers</h1>
          <p className="mt-5 text-xl leading-snug font-semibold xl:text-2xl">
            Please select a department to apply for below:
          </p>
          <ul className="mt-6 space-y-3">
            {departments.map(({ title, roles, href }) => (
              <li key={title}>
                <a
                  href={href}
                  className="flex items-center justify-between gap-4 rounded-xl bg-brand px-6 py-4 text-white transition-colors hover:bg-brand-dark"
                >
                  <span>
                    <span className="block text-xl leading-snug font-bold">{title}</span>
                    <span className="block leading-snug">{roles}</span>
                  </span>
                  <FiArrowDown className="shrink-0 text-2xl" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* The box shows only the top part of the photo */}
        <div className="aspect-[490/239] overflow-hidden">
          <Image
            src="/home/why-choose-us.webp"
            alt="Nurse laughing with a senior man"
            width={1470}
            height={1125}
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}

function HomeHealth() {
  return (
    <section id="home-health" className="about-wrap scroll-mt-24 py-14 xl:py-20">
      <h2 className="about-title">Home Health Application</h2>
      <p className="mt-3 text-lg leading-relaxed">
        To apply to be part of our home health team, please follow the steps below:
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="self-start rounded-3xl bg-brand-light p-7 xl:p-8">
          <h3 className="text-2xl">General Application</h3>
          <p className="mt-2 mb-6 text-lg leading-relaxed">
            First, complete the general application for any career in our Home Health department.
          </p>
          <Button href={generalApplication}>Start General Application</Button>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {selfAssessments.map(({ title, text, href }) => (
            <li key={title}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-5"
              >
                <span>
                  <span className="block text-lg font-bold text-brand group-hover:underline">{title}</span>
                  <span className="mt-1 block leading-relaxed">{text}</span>
                </span>
                <FiArrowUpRight className="shrink-0 text-2xl text-brand" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <OtherDepartment text="For Home Care applications (CNA’s and HHA’s)" href="#home-care" />
    </section>
  );
}

function HomeCare() {
  return (
    <section id="home-care" className="scroll-mt-24 bg-brand-light">
      <div className="about-wrap py-14 xl:py-20">
        <h2 className="about-title">Open Home Care Positions</h2>

        <ul className="mt-8 grid gap-6 lg:grid-cols-2">
          {caregiverJobs.map(({ county, towns }) => (
            <li key={county} className="flex flex-col gap-4 rounded-3xl bg-white p-6 leading-relaxed sm:p-8">
              <h3 className="text-2xl text-brand">Caregiver – {county}</h3>
              <p>
                Do you love caring for your elders? This position might be for you. This job is located in {county} and
                has an immediate start. Common locations of need include: {towns}.
              </p>
              <p>
                The ideal candidate will possess: proof of residency documents (DL, SS card), active CPR card, proof of
                previous CNA/HHA training, and be able to pass the required Level II background checks with results of
                ‘eligible’.
              </p>
              <p className="font-bold text-brand">
                Specifics for this position to be provided upon application. Common requirements include: availability
                for at least 20 hours a week, ability to travel/drive, and ability to lift at least 50 lbs.
              </p>
              <p>
                All work will be in a contractor (1099) status. We pay bi-weekly via direct deposit. Contract pay rate is
                negotiable, dependent upon experience. Please click to apply and upload documents for consideration.
              </p>
              <Button href={getApplyUrl(county)} className="mt-auto self-start">
                Apply<span className="sr-only"> for Caregiver – {county}</span>
              </Button>
            </li>
          ))}
        </ul>

        <OtherDepartment text="For Home Health applications (PT, OT, ST, & Skilled Nursing)" href="#home-health" />
      </div>
    </section>
  );
}

// The line under each department that leads to the other one
function OtherDepartment({ text, href }) {
  return (
    <p className="mt-10 text-xl font-bold">
      {text}{" "}
      <a href={href} className="text-brand underline underline-offset-4 hover:text-brand-dark">
        click here.
      </a>
    </p>
  );
}

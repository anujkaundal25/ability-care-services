import {
  LuBriefcaseBusiness,
  LuBriefcaseMedical,
  LuClipboardList,
  LuHand,
  LuHeartPulse,
  LuSend,
  LuSettings,
  LuStethoscope,
  LuUsersRound,
} from "react-icons/lu";
import { TbHome, TbRun } from "react-icons/tb";
import CareersHero from "@/components/careers/CareersHero";
import YellowSparks from "@/components/careers/YellowSparks";
import Form from "@/components/Form";

export const metadata = {
  title: "Careers",
  description:
    "Ability Care Services, Inc. is hiring RNs, LPNs, CNAs, HHAs, PTs, PTAs, OTs and COTAs. Share your details and our team will reach out to you.",
};

// The positions we are hiring for. Used in the list and in the form.
const positions = [
  { short: "RN", name: "Registered Nurse", Icon: LuStethoscope },
  { short: "LPN", name: "Licensed Practical Nurse", Icon: LuBriefcaseMedical },
  { short: "CNA", name: "Certified Nursing Assistant", Icon: LuHeartPulse },
  { short: "HHA", name: "Home Health Aide", Icon: TbHome },
  { short: "PT", name: "Physical Therapist", Icon: TbRun },
  { short: "PTA", name: "Physical Therapist Assistant", Icon: LuUsersRound },
  { short: "OT", name: "Occupational Therapist", Icon: LuHand },
  { short: "COTA", name: "Certified Occupational Therapy Assistant", Icon: LuSettings },
];

const formFields = [
  { label: "Full name", autoComplete: "name" },
  { label: "Email address", type: "email", autoComplete: "email" },
  { label: "Phone number", type: "tel", autoComplete: "tel" },
  {
    label: "Position interested in",
    type: "select",
    options: positions.map(({ short, name }) => `${name} (${short})`),
  },
];

// The "home-page" class makes the design grow with the screen (see app/globals.css)
export default function CareersPage() {
  return (
    <div className="home-page overflow-x-clip bg-[#fbfdfb]">
      <CareersHero />

      <section className="home-wrap relative z-10 grid gap-12 pt-14 pb-16 lg:grid-cols-2 lg:gap-8 xl:grid-cols-[35.4rem_1fr] xl:gap-[2.1rem] xl:pt-[2.2rem]">
        <HiringCard />
        <FormCard />
      </section>
    </div>
  );
}

function HiringCard() {
  return (
    <div className="relative rounded-[1.9rem] border border-[#e6ece8] bg-white px-5 pt-14 pb-5 shadow-[0_0.8rem_2rem_-0.8rem_rgb(6_80_47/0.2)] sm:px-[2.6rem]">
      {/* Green label on the top edge of the card */}
      <div className="absolute -top-6 left-5 sm:left-[3.2rem]">
        <h2 className="flex items-center gap-4 rounded-[1.6rem_2.2rem_1.9rem_1.7rem/1.7rem_2.1rem_2rem_1.5rem] bg-linear-to-r from-[#0a5236] to-[#0f6342] px-8 py-3 text-[1.6rem] leading-tight font-bold text-white xl:text-[1.9rem]">
          <LuBriefcaseBusiness className="text-[2.3rem] text-[#f2d84a]" strokeWidth={1.6} aria-hidden="true" />
          We Are Hiring
        </h2>
        <YellowSparks className="absolute -top-5 left-full -ml-3 w-8" />
      </div>

      <ul className="divide-y divide-line">
        {positions.map(({ short, name, Icon }) => (
          <li key={short} className="flex items-center gap-4 py-[0.5rem] leading-snug sm:gap-7">
            <Icon className="shrink-0 text-[1.8rem] text-[#1f6f3a]" strokeWidth={1.7} aria-hidden="true" />
            <span className="w-[5rem] shrink-0 rounded-full bg-[#e4f2d5] py-1 text-center font-bold text-[#0b4a2c]">
              {short}s
            </span>
            {name}s
          </li>
        ))}
      </ul>
    </div>
  );
}

// The top edge and the rest of the card use the same colours from left to right, so they look like one shape
function FormCard() {
  return (
    <div className="flex flex-col text-white drop-shadow-[0_0.8rem_1rem_rgb(6_80_47/0.2)] lg:-mt-[1.75rem]">
      <svg viewBox="0 0 760 60" preserveAspectRatio="none" aria-hidden="true" className="-mb-px block h-[3.4rem] w-full shrink-0">
        <defs>
          <linearGradient id="careers-card" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#136643" />
            <stop offset="0.5" stopColor="#0b5437" />
            <stop offset="1" stopColor="#1a7048" />
          </linearGradient>
        </defs>
        <path
          d="M0 61 V56 C0 42 14 31 36 31 C180 31 300 34 430 34 C510 34 540 0 620 0 C690 0 700 17 728 24 C750 30 760 40 760 54 V61 Z"
          fill="url(#careers-card)"
        />
      </svg>

      <div className="relative grow rounded-b-[1.9rem] bg-linear-to-r from-[#136643] via-[#0b5437] to-[#1a7048] px-5 pb-2 sm:px-[2.5rem]">
        {/* Soft waves at the bottom */}
        <svg
          viewBox="0 0 760 90"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full rounded-b-[1.9rem]"
        >
          <path d="M60 90 C150 50 230 76 330 84 C450 92 620 86 760 20 V90 Z" fill="#3c9a5c" opacity="0.28" />
        </svg>

        <div className="relative -mt-3 mb-5 flex items-center gap-5">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-linear-to-br from-white to-[#dcefd2] text-[2rem] text-[#0f6342] sm:size-[5.2rem] sm:text-[2.9rem]">
            <LuClipboardList strokeWidth={1.6} aria-hidden="true" />
          </span>
          <div className="sm:pr-16">
            <h2 className="text-[1.7rem] leading-tight font-bold xl:text-[2.1rem]">Tell Us About You</h2>
            <p className="mt-1 leading-snug">Fill out this short form and our team will reach out to you.</p>
          </div>

          {/* Yellow heart with a ribbon */}
          <svg viewBox="0 0 180 135" aria-hidden="true" className="absolute -top-5 -right-3 hidden w-[9.6rem] sm:block">
            <defs>
              <linearGradient id="careers-heart" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f5e35c" />
                <stop offset="0.6" stopColor="#d9d24a" />
                <stop offset="1" stopColor="#7fb54a" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M128 66 C106 44 96 20 110 11 C122 4 134 16 136 32 C144 12 164 6 171 19 C180 42 146 84 96 102 C60 113 30 112 4 130"
              fill="none"
              stroke="url(#careers-heart)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* A lighter red for the required marks, so they are easy to see on green */}
        <div className="relative [&_label>.text-red-600]:text-[#ff8f80]">
          <Form
            subject="Careers inquiry"
            fields={formFields}
            successMessage="Thank you! We received your details and our team will reach out to you."
            buttonText={
              <>
                Submit <LuSend className="text-2xl" aria-hidden="true" />
              </>
            }
            buttonClass="mt-3 rounded-full bg-linear-to-b from-[#ffe48a] to-[#f9d355] py-3.5 text-xl font-bold! text-[#0b3d26]! hover:brightness-95"
          />
        </div>
      </div>
    </div>
  );
}

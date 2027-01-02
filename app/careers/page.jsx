import Image from "next/image";
import Form from "@/components/Form";

export const metadata = {
  title: "Careers",
  description:
    "Ability Care Services, Inc. is hiring RNs, LPNs, CNAs, HHAs, PTs, PTAs, OTs and COTAs. Share your details and our team will reach out to you.",
};

// The positions we are hiring for. Used in the list and in the form.
const positions = [
  { short: "RN", name: "Registered Nurse" },
  { short: "LPN", name: "Licensed Practical Nurse" },
  { short: "CNA", name: "Certified Nursing Assistant" },
  { short: "HHA", name: "Home Health Aide" },
  { short: "PT", name: "Physical Therapist" },
  { short: "PTA", name: "Physical Therapist Assistant" },
  { short: "OT", name: "Occupational Therapist" },
  { short: "COTA", name: "Certified Occupational Therapy Assistant" },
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
    <div className="home-page overflow-x-clip">
      <Hero />
      <JoinUs />
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-mist">
      <div className="about-wrap grid items-center gap-10 py-12 lg:grid-cols-2 xl:gap-16 xl:py-14">
        <div>
          <h1 className="text-[clamp(2.5rem,4.6vw,4.2rem)] leading-[1.05]">Come care with us</h1>
          <p className="mt-5 text-xl leading-relaxed">
            We are hiring RNs, LPNs, CNAs, HHAs, PTs, PTAs, OTs, and COTAs. If you love helping people live well at
            home, we would love to meet you.
          </p>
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

function JoinUs() {
  return (
    <section className="about-wrap grid gap-12 py-14 lg:grid-cols-[5fr_7fr] lg:gap-16 xl:py-20">
      <div>
        <h2 className="text-3xl">We are hiring</h2>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {positions.map(({ short, name }) => (
            <li key={short} className="flex gap-4 py-3 leading-snug">
              <span className="w-14 shrink-0 font-bold text-brand">{short}s</span>
              {name}s
            </li>
          ))}
        </ul>
      </div>

      <div className="self-start rounded-3xl bg-brand-light p-6 sm:p-8">
        <h2 className="text-3xl">Tell us about you</h2>
        <p className="mt-2 mb-6 text-lg leading-relaxed">
          Fill out this short form and our team will reach out to you.
        </p>
        <Form
          subject="Careers inquiry"
          fields={formFields}
          successMessage="Thank you! We received your details and our team will reach out to you."
        />
      </div>
    </section>
  );
}

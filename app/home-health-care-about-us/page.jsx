import Link from "next/link";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import { TbRosetteDiscountCheck } from "react-icons/tb";
import CallToAction from "@/components/home/CallToAction";
import AnimatedCard from "@/components/ui/AnimatedCard";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { accreditation, mission, services } from "@/data/site";

export const metadata = {
  title: "About Us",
  description:
    "Ability Care Services, Inc. is an ACHC accredited home health care agency in Clermont, Florida. Read about who we are, our mission and our team.",
};

// The mission statement has three sentences. Each one gets its own title.
const missionSentences = mission.match(/[^.]+\./g) || [];
const missionParts = [
  { title: "Hope in every home", num: "01" },
  { title: "Ethical care", num: "02" },
  { title: "Dignity and independence", num: "03" },
].map((item, index) => ({
  ...item,
  text: missionSentences[index],
}));

const teamStandards = [
  {
    phase: "Phase 01",
    title: "Before they join us",
    points: [
      "Extensive screening",
      "State requirements met for background checks, training, and experience",
    ],
  },
  {
    phase: "Phase 02",
    title: "While they work with us",
    points: [
      "Regular training and hands-on demonstrations",
      "Up to date with industry requirements and standards",
    ],
  },
];

export default function AboutUsPage() {
  return (
    <main className="overflow-x-clip">
      <Intro />
      <WhoWeAre />
      <Mission />
      <Team />
      <Services />
      <CallToAction title="Get to know our agency" className="bg-mist" />
    </main>
  );
}

function Intro() {
  return (
    <header className="relative bg-mist pb-16 pt-10 md:pb-24 md:pt-14">
      {/* Subtle decorative arc in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[38rem] w-[38rem] -translate-y-1/4 translate-x-1/4 rounded-full bg-brand/5 blur-3xl"
      />

      <div className="wrap relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="text-sm font-medium text-brand-dark/70">
            <Link href="/" className="transition-colors hover:text-brand">
              Home
            </Link>{" "}
            <span className="mx-1.5 opacity-40">/</span>{" "}
            <span className="text-brand-dark">About Us</span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/80 px-4 py-1.5 text-sm font-semibold text-brand-dark shadow-xs backdrop-blur-sm">
            <TbRosetteDiscountCheck className="text-lg text-brand" aria-hidden="true" />
            {accreditation}
          </span>
        </div>

        <div className="mt-10 grid items-end gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">
              About Ability Care Services, Inc.
            </p>
            <h1 className="mt-4 font-bold tracking-tight text-brand-dark">
              <span className="block text-[min(7vw,3.5rem)] leading-[1.08]">
                Finding the “ability” in
              </span>
              <span className="-ml-[0.04em] mt-1 block text-[min(19vw,9.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em]">
                <span className="text-[#6f9b84]/70">dis</span>
                <span className="text-brand">ability</span>
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-xl leading-relaxed text-brand-dark/80">
              Compassionate, clinically sound home health care in Clermont, Florida—designed
              to protect independence in the place that matters most: home.
            </p>
          </div>

          <AnimatedCard as="div" className="relative lg:col-span-5">
            <Photo
              src="/home/hero/2.webp"
              alt="Nurse in blue scrubs with her arm around a senior man outdoors"
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="aspect-[4/5] rounded-[2rem] shadow-2xl shadow-brand-dark/15 sm:aspect-[16/10] lg:aspect-[4/5]"
            />
            {/* Floating accent pill on image */}
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-brand/10 bg-white px-5 py-4 shadow-xl shadow-brand-dark/10 sm:block md:-left-8">
              <p className="text-xs font-bold uppercase tracking-widest text-brand">
                Serving Clermont, FL
              </p>
              <p className="mt-1 text-base font-bold text-brand-dark">
                Dedicated Home Health Care
              </p>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </header>
  );
}

function WhoWeAre() {
  return (
    <section className="wrap sec lg:py-28">
      <div className="grid gap-10 md:grid-cols-[1fr_1.8fr] lg:gap-20">
        {/* Sticky left rail */}
        <div className="md:sticky md:top-24 md:self-start">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Our Story
          </span>
          <h2 className="section-title mt-2">Who we are</h2>
          <div className="mt-6 h-1 w-16 rounded-full bg-brand" />
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-semibold text-brand-dark">
            <TbRosetteDiscountCheck className="text-xl text-brand" aria-hidden="true" />
            {accreditation}
          </p>
        </div>

        {/* Editorial text column */}
        <div className="space-y-8">
          <p className="text-2xl leading-[1.35] font-semibold tracking-tight text-brand-dark md:text-3xl">
            We have an enduring dedication to provide the highest standard of care to our
            clients and their families.
          </p>

          <div className="grid gap-6 border-t border-brand/15 pt-8 text-lg leading-relaxed text-brand-dark/80 sm:grid-cols-2">
            <p>
              It is our duty to deliver a comprehensive brand of service that serves all
              the needs of our physically and health challenged patients in the comforts
              of their own home. We seek to offer peace of mind to their loved ones,
              reassuring them that the people they care about are in extremely capable and
              competent hands with our team of dedicated care professionals.
            </p>
            <p>
              We believe that there is no better place than home, which is why we seek to
              realize the full potential of care our clients are able to receive in this
              safe and familiar environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10"
      />
      <div className="wrap sec relative z-10 lg:py-28">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5cb45]">
              What Drives Us
            </span>
            <h2 className="section-title mt-2 text-white!">Our mission</h2>
          </div>
          <p className="max-w-md text-base text-white/70">
            Three core commitments that guide every visit, every care plan, and every
            relationship we build.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {missionParts.map(({ title, text, num }, index) => (
            <AnimatedCard
              key={title}
              index={index}
              className={`group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xs transition-colors hover:border-[#a5cb45]/60 hover:bg-white/[0.07] ${
                index === 1 ? "md:-translate-y-4" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="font-mono text-5xl font-bold leading-none text-[#a5cb45]/30 transition-colors group-hover:text-[#a5cb45]"
              >
                {num}
              </span>
              <div className="mt-10">
                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/80">{text}</p>
              </div>
            </AnimatedCard>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="wrap sec lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Image with subtle frame */}
        <AnimatedCard as="div" className="relative lg:col-span-6">
          <Photo
            src="/home/hero/3.webp"
            alt="Nurse hugging a smiling senior woman in a wheelchair"
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="aspect-[4/3] rounded-[2rem] shadow-xl shadow-brand-dark/10 [&_img]:object-[56%_top]"
          />
        </AnimatedCard>

        {/* Overlapping standards panel */}
        <div className="relative z-10 lg:col-span-6 lg:-ml-16">
          <div className="rounded-[2rem] border border-brand/10 bg-white p-8 shadow-2xl shadow-brand-dark/8 md:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Trusted Professionals
            </span>
            <h2 className="section-title mt-2">Our team</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-dark/80">
              Our highly skilled home health care professionals are incredibly passionate
              about helping the members of our community live happy and fulfilling lives
              in their homes.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {teamStandards.map(({ phase, title, points }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-mist/70 p-5 ring-1 ring-brand/10"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-brand">
                    {phase}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-brand-dark">{title}</h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-snug text-brand-dark/85">
                    {points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <FiCheck
                          className="mt-0.5 shrink-0 text-base text-brand"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <Button href="/careers" variant="outline" className="mt-8">
              Join our team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-mist">
      <div className="wrap sec lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-brand/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Comprehensive Care
            </span>
            <h2 className="section-title mt-2">How we can help</h2>
            <p className="mt-3 text-lg leading-relaxed text-brand-dark/80">
              We aim to promote independence and a high quality of life for those in our
              care.
            </p>
          </div>
          <Button href="/home-health-care-services" className="shrink-0">
            See our services
          </Button>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, text, Icon }) => (
            <li
              key={title}
              className="group flex flex-col justify-between rounded-3xl border border-brand/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand-dark/5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-2xl text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon aria-hidden="true" />
                  </span>
                  <FiArrowUpRight
                    className="text-xl text-brand-dark/20 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-6 text-xl font-bold text-brand-dark">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-brand-dark/75">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { TbClipboardCheck, TbHome, TbLeaf, TbRosetteDiscountCheck, TbScale, TbTargetArrow } from "react-icons/tb";
import AboutHero from "@/components/about/AboutHero";
import CallToAction from "@/components/home/CallToAction";
import Button from "@/components/ui/Button";
import HandsHeart from "@/components/ui/HandsHeart";
import { credentials, services } from "@/data/site";

export const metadata = {
  title: "About Us",
  description:
    "Ability Care Services, Inc. is an ACHC accredited and Medicare certified home health care agency in Clermont, Florida. Read about who we are, our mission and our team.",
};

const missionParts = [
  {
    title: "Hope in every home",
    text: "We strive to provide a comprehensive brand of care that radiates throughout the entire home.",
    Icon: TbHome,
  },
  {
    title: "Ethical care",
    text: "It is our duty to deliver services that are in conformity with the law and the highest standard of ethics.",
    Icon: TbScale,
  },
  {
    title: "Dignity and independence",
    text: "We aim to preserve the dignity of our patients through exceptional care delivery that promotes independence.",
    Icon: TbLeaf,
  },
];

const teamPhases = [
  {
    phase: "Phase 01",
    title: "Before they join us",
    points: ["Extensive screening", "State requirements met for background checks, training, and experience"],
    Icon: TbClipboardCheck,
  },
  {
    phase: "Phase 02",
    title: "While they work with us",
    points: ["Regular training and hands-on demonstrations", "Up to date with industry requirements and standards"],
    Icon: HiOutlineUserGroup,
  },
];

// The "home-page" class makes the design grow with the screen (see app/globals.css)
export default function AboutUsPage() {
  return (
    <div className="home-page overflow-x-clip bg-[#fcfcf9] text-[#1b1f23]">
      <AboutHero />
      <WhoWeAre />
      <Mission />
      <Team />
      <Services />
      <CallToAction title="Get to know our agency" Icon={HandsHeart} className="bg-[#e8f1e7]" />
    </div>
  );
}

function WhoWeAre() {
  return (
    <section className="about-wrap grid gap-8 py-12 xl:grid-cols-[24rem_1fr] xl:gap-0 xl:pt-10 xl:pb-14">
      <div className="xl:border-r xl:border-[#cfdcc4]">
        <p className="about-label flex items-center gap-4">
          <span className="h-0.5 w-11 bg-brand" />
          Our Story
        </p>
        <h2 className="about-title">Who We Are</h2>
        <ul className="mt-4 flex flex-wrap gap-2 xl:flex-col xl:items-start">
          {credentials.map((credential) => (
            <li
              key={credential}
              className="flex items-center gap-2 rounded-full bg-[#dcefdc] px-4 py-2 font-semibold text-brand-dark"
            >
              <TbRosetteDiscountCheck className="text-2xl" aria-hidden="true" />
              {credential}
            </li>
          ))}
        </ul>
      </div>

      <div className="xl:pl-16">
        <p className="text-[1.55rem] leading-[1.3] font-bold tracking-[-0.01em] text-brand xl:text-[1.62rem]">
          We have an enduring dedication to provide the <br className="hidden xl:block" />
          highest standard of care to our clients and their families.
        </p>
        <div className="mt-4 grid gap-5 text-[1.05rem] leading-[1.5rem] sm:grid-cols-2 sm:gap-10">
          <p>
            It is our duty to deliver a comprehensive brand of service that serves all the needs of our physically and
            health challenged patients in the comforts of their own home.
          </p>
          <p>
            We believe that there is no better place than home, which is why we seek to realize the full potential of
            care our clients are able to receive in this safe and familiar environment.
          </p>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className="relative">
      <MissionShape />

      <div className="about-wrap relative pt-12 pb-12 max-xl:rounded-[2.5rem] max-xl:bg-linear-to-br max-xl:from-[#14703f] max-xl:to-[#04502d] xl:pt-[2.9rem] xl:pb-[2.6rem]">
        <TbTargetArrow
          className="absolute top-6 right-6 text-[5rem] text-white/12 xl:top-[1.4rem] xl:right-5 xl:text-[8.6rem]"
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <div className="grid gap-4 text-white xl:grid-cols-[24.7rem_1fr] xl:items-center xl:pl-[3.5rem]">
          <div>
            <p className="about-label text-white!">What Drives Us</p>
            <h2 className="about-title text-white!">Our Mission</h2>
          </div>
          <p className="max-w-[27rem] text-[1.05rem] leading-[1.5rem] xl:border-l xl:border-white/50 xl:py-1 xl:pl-[2.4rem]">
            Three core commitments that guide every visit, every care plan, and every relationship we build.
          </p>
        </div>

        <ul className="mt-7 grid gap-5 md:grid-cols-3">
          {missionParts.map(({ title, text, Icon }) => (
            <li key={title} className="rounded-[1.3rem] bg-[#fcfcf9] px-6 py-5 xl:px-10">
              <Icon className="-ml-1 text-[3.4rem] text-[#3a982b]" strokeWidth={1.7} aria-hidden="true" />
              <h3 className="mt-1 text-[1.45rem] leading-tight font-bold">{title}</h3>
              <p className="mt-2 text-[1.05rem] leading-[1.45rem]">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Large screens: the dark green rounded shape behind the mission
function MissionShape() {
  return (
    <svg
      viewBox="0 0 1490 400"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden size-full overflow-visible xl:block"
    >
      <defs>
        <linearGradient id="mission-green" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#1b7a48" />
          <stop offset="0.55" stopColor="#055a34" />
          <stop offset="1" stopColor="#04552f" />
        </linearGradient>
      </defs>
      <path d="M0 12 C40 20 80 40 110 60 V372 C75 388 30 398 0 416 Z" fill="#e4efe1" />
      <path
        d="M190 3 C300 3 500 10 760 10 C1000 10 1100 0 1330 0 C1410 0 1460 40 1490 75 V380 C1450 392 1420 396 1370 397 C1000 399 500 401 230 398 C100 396 0 350 0 265 C0 230 45 130 70 65 C90 20 130 3 190 3 Z"
        fill="url(#mission-green)"
      />
      <path d="M1370 397 C1430 385 1465 360 1490 332 V380 C1450 392 1420 396 1370 397 Z" fill="#3d9169" />
    </svg>
  );
}

function Team() {
  return (
    <section className="about-wrap grid gap-8 py-12 xl:grid-cols-[27rem_1fr] xl:gap-0 xl:pt-12 xl:pb-9">
      <div className="xl:self-center xl:border-r xl:border-[#cfdcc4] xl:pr-10">
        <p className="about-label flex items-center gap-3">
          <span className="h-0.5 w-7 bg-brand" />
          Trusted Professionals
        </p>
        <h2 className="about-title">Our Team</h2>
        <p className="mt-2 text-[1.05rem] leading-[1.45rem]">
          Our highly skilled home health care professionals are incredibly passionate about helping the members of our
          community live happy and fulfilling lives in their homes.
        </p>
        <Button href="/careers" variant="outline" className="mt-4 border! px-7!">
          Join Our Team
        </Button>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 xl:gap-8 xl:pl-10">
        {teamPhases.map(({ phase, title, points, Icon }) => (
          <li key={phase} className="rounded-[1.6rem] bg-linear-to-br from-[#f0f6ee] to-[#e6f0e6] p-6">
            <div className="flex items-center gap-3">
              <Icon className="shrink-0 text-[3.4rem] text-[#3a982b]" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="about-label inline-block rounded-md bg-white/70 px-1.5 text-[0.82rem]!">{phase}</p>
                <h3 className="mt-1 text-[1.22rem] leading-tight font-bold xl:whitespace-nowrap">{title}</h3>
              </div>
            </div>
            <ul className="mt-4 space-y-2.5 text-[1.05rem] leading-[1.35rem] sm:pl-6">
              {points.map((point) => (
                <li key={point} className="flex gap-4">
                  <FiCheck className="mt-0.5 shrink-0 text-xl text-brand" strokeWidth={3} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section className="relative">
      {/* Wavy top edge */}
      <svg
        viewBox="0 0 1490 125"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none block h-10 w-full overflow-visible xl:h-[7.5rem]"
      >
        <path d="M0 4 C70 -8 110 28 200 40 L60 125 H0 Z" fill="#dfe8bd" />
        <path d="M0 125 C45 62 100 36 210 38 C600 44 950 42 1340 38 C1400 36 1420 24 1490 22 V126 H0 Z" fill="#e8f1e7" />
      </svg>

      <div className="bg-[#e8f1e7]">
        <div className="about-wrap relative pt-4 pb-8 xl:-mt-[3.4rem] xl:pt-0 xl:pb-6">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="about-label">Comprehensive Care</p>
              <h2 className="about-title">How We Can Help</h2>
              <p className="mt-2 max-w-[29rem] text-[1.1rem] leading-[1.5rem]">
                We aim to promote independence and a high quality of life for those in our care.
              </p>
            </div>
            <Button href="/services" className="xl:mt-6">
              See Our Services <FiArrowRight className="text-xl" />
            </Button>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:-mx-4 xl:grid-cols-5">
            {services.map(({ title, text, Icon }) => (
              <li key={title} className="rounded-[1.3rem] bg-[#fdfdfb] px-6 py-4 max-xl:sm:last:odd:col-span-2">
                <Icon className="-ml-1 text-[3.2rem] text-[#3a982b]" strokeWidth={1.7} aria-hidden="true" />
                <h3 className="mt-1 text-[1.22rem] leading-[1.45rem] font-bold">{title}</h3>
                <p className="mt-2 text-[1rem] leading-[1.25rem]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

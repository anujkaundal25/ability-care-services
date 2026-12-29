import { FiArrowRight } from "react-icons/fi";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { LuShieldCheck } from "react-icons/lu";
import { TbCirclePlus, TbHeart } from "react-icons/tb";
import Button from "@/components/ui/Button";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden xl:min-h-[31.9rem]">
      <Waves />

      <div className="about-wrap relative grid items-center gap-8 pt-10 pb-28 xl:grid-cols-[1fr_36.6rem] xl:gap-0 xl:pt-0 xl:pb-0">
        <div className="xl:pt-[2.6rem] xl:pb-16">
          <p className="about-label">About Ability Care Services, Inc.</p>
          <h1 className="mt-3 font-bold text-[#2b3036]">
            <span className="block text-[min(8.4vw,3.25rem)] leading-[1.1]">Finding the “ability” in</span>{" "}
            <span className="relative inline-block bg-linear-to-r from-[#04602f] to-[#0f7a3d] bg-clip-text pb-[0.12em] text-[min(17.5vw,6.9rem)] leading-[1] font-extrabold tracking-[-0.045em] text-transparent">
              Disability
              {/* Curved line under "Dis" */}
              <svg viewBox="0 0 126 14" aria-hidden="true" className="absolute bottom-0 left-[4%] w-[28%]">
                <path d="M0 14 C40 -2 90 -2 126 9 C88 3 42 4 0 14 Z" fill="var(--color-brand)" />
              </svg>
            </span>
          </h1>
          <p className="mt-3 max-w-[33.5rem] text-lg leading-[1.7rem]">
            Compassionate, clinically sound home health care in Clermont, Florida—designed to protect independence in
            the place that matters most: home.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 xl:gap-5">
            <Button href="/services" className="px-6!">
              Our Services <FiArrowRight className="text-xl" />
            </Button>
            <Button href="/contact-us" variant="outline" className="border!">
              Contact Us
            </Button>
          </div>
        </div>

        <HouseArt />
      </div>
    </section>
  );
}

// The soft green wave and the dark green corners
function Waves() {
  return (
    <svg
      viewBox="0 0 1490 528"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-72 w-full xl:h-full"
    >
      <defs>
        <linearGradient id="about-pale" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcebdc" />
          <stop offset="1" stopColor="#edf4ea" />
        </linearGradient>
        <linearGradient id="about-corner" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1b7a48" />
          <stop offset="1" stopColor="#04562f" />
        </linearGradient>
      </defs>
      <path
        d="M430 487 C660 470 760 375 930 347 C1130 318 1250 340 1310 225 C1355 125 1420 70 1490 46 V470 C1250 500 1000 512 800 510 C650 508 530 497 430 487 Z"
        fill="url(#about-pale)"
      />
      <path d="M0 427 C100 445 210 472 375 486 C220 490 100 503 0 528 Z" fill="url(#about-corner)" />
      <path d="M1135 480 C1320 465 1430 425 1490 385 V470 C1400 480 1270 484 1135 480 Z" fill="url(#about-corner)" />
    </svg>
  );
}

// Labels around the house. "place" is the position inside the picture.
const labels = [
  { line1: "Home Health", line2: "Care", Icon: LuShieldCheck, place: "left-[34%] top-[4%]" },
  { line1: "Independence", line2: "Support", Icon: TbHeart, place: "right-[1%] top-[31%]" },
  { line1: "Compassionate", line2: "Team", Icon: HiOutlineUserGroup, place: "right-[5%] top-[77%]" },
  { line1: "Personalized", line2: "Care", Icon: TbCirclePlus, place: "left-[1%] top-[40%]", isTall: true },
];

function HouseArt() {
  return (
    <div className="@container relative mx-auto w-full max-w-[36.6rem]">
      <svg viewBox="800 0 610 420" aria-hidden="true" className="block w-full">
        <defs>
          <linearGradient id="about-dark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0a6236" />
            <stop offset="1" stopColor="#3f9a55" />
          </linearGradient>
          <linearGradient id="about-mid" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#5ea653" />
            <stop offset="1" stopColor="#a6d482" />
          </linearGradient>
          <linearGradient id="about-low" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#79b765" />
            <stop offset="1" stopColor="#b1da8d" />
          </linearGradient>
          <filter id="about-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#0b4a28" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Thin circles */}
        <g fill="none" stroke="#a8cfae" strokeWidth="1.3">
          <circle cx="988" cy="163" r="106" />
          <circle cx="1208" cy="292" r="108" />
          <circle cx="982" cy="308" r="104" />
        </g>

        {/* Green leaves behind the house */}
        <circle cx="1182" cy="164" r="86" fill="#dfebcd" />
        <circle cx="1015" cy="168" r="96" fill="url(#about-dark)" />
        <circle cx="1132" cy="308" r="85" fill="#58a14f" />
        <circle cx="1014" cy="288" r="95" fill="url(#about-low)" />
        <rect x="948" y="108" width="270" height="270" rx="92" transform="rotate(45 1083 243)" fill="url(#about-mid)" />

        <rect
          x="988"
          y="148"
          width="190"
          height="190"
          rx="50"
          transform="rotate(45 1083 243)"
          fill="#fff"
          filter="url(#about-shadow)"
        />
        <g fill="none" stroke="#086a37" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1026 243 L1087 194 L1145 242 M1041 234 V289 M1125 222 V204" />
          <path d="M1090 299 C1070 284 1061 274 1061 263 C1061 246 1081 242 1090 257 C1099 242 1119 246 1119 263 C1119 274 1110 284 1090 299 Z" />
        </g>
      </svg>

      <ul>
        {labels.map(({ line1, line2, Icon, place, isTall }) => (
          <li
            key={line1}
            className={`absolute flex gap-[2cqw] rounded-[2.4cqw] bg-white/95 px-[3cqw] py-[2cqw] text-[max(2.55cqw,0.68rem)] leading-[1.2] font-bold text-[#1b1f23] shadow-[0_0.5rem_1.1rem_-0.2rem_rgb(20_90_60/0.22)] ${place} ${
              isTall ? "flex-col gap-[1cqw]!" : "items-center"
            }`}
          >
            <Icon className="shrink-0 text-[7cqw] text-[#2f8f2f]" strokeWidth={1.9} aria-hidden="true" />
            <span>
              {line1}
              <br />
              {line2}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

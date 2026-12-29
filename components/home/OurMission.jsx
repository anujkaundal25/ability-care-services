import { TbTargetArrow } from "react-icons/tb";
import { shortMission } from "@/data/site";

export default function OurMission() {
  return (
    <section id="about" className="relative scroll-mt-20 max-xl:px-5 max-xl:py-10 xl:h-[11.4rem]">
      <MissionBackground />

      <div className="relative flex flex-col gap-5 rounded-[2rem] bg-linear-to-r from-[#d9edb9] to-[#dff0e6] p-7 max-xl:mx-auto max-xl:max-w-4xl md:flex-row md:items-center xl:absolute xl:top-[1.2rem] xl:left-[7.9rem] xl:rounded-none xl:bg-none xl:p-0">
        <h2 className="flex shrink-0 items-center gap-5 text-[2rem] leading-none font-bold text-brand xl:w-[18rem] xl:text-[2.85rem]">
          <TbTargetArrow className="shrink-0 text-[4.1rem]" strokeWidth={1.6} aria-hidden="true" />
          <span className="bg-linear-to-b from-[#3f983c] to-[#04602f] to-70% bg-clip-text pb-1 text-transparent">
            Our <br />
            Mission
          </span>
        </h2>
        <p className="max-w-[31rem] text-lg leading-[1.6rem] border-brand/50 md:border-l md:py-3 md:pl-8 xl:max-w-[33.5rem] xl:pl-[3.2rem]">
          {shortMission}
        </p>
      </div>
    </section>
  );
}

// Large screens: the soft green wave, the wavy card and the little house with trees
function MissionBackground() {
  return (
    <svg
      viewBox="0 400 1024 210"
      aria-hidden="true"
      className="pointer-events-none absolute top-[-4.05rem] left-0 hidden w-full xl:block"
    >
      <defs>
        <linearGradient id="mission-wave" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d3eed8" />
          <stop offset="0.3" stopColor="#e6f5e9" />
          <stop offset="0.6" stopColor="#f8fcfa" />
          <stop offset="1" stopColor="#fbfdfc" />
        </linearGradient>
        <linearGradient id="mission-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.2" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.95" stopColor="#fff" />
        </linearGradient>
        <linearGradient id="mission-card" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d3eaae" />
          <stop offset="0.22" stopColor="#e6f4dc" />
          <stop offset="0.6" stopColor="#eef8f1" />
          <stop offset="1" stopColor="#cfe8dc" />
        </linearGradient>
        <linearGradient id="mission-hill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#bfe0cb" stopOpacity="0" />
          <stop offset="1" stopColor="#8fc9a0" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="mission-ground" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#cde8d6" stopOpacity="0" />
          <stop offset="0.35" stopColor="#cde8d6" />
        </linearGradient>
        <clipPath id="mission-clip">
          <path d={cardShape} />
        </clipPath>
      </defs>

      <path d="M0 407 C80 432 140 445 250 445 H1024 V610 H0 Z" fill="url(#mission-wave)" />
      <rect y="400" width="1024" height="210" fill="url(#mission-fade)" />
      <path d={cardShape} fill="url(#mission-card)" />

      <g clipPath="url(#mission-clip)">
        <path d="M660 541 C730 480 800 470 860 480 C920 488 960 478 1000 470 V580 H660 Z" fill="url(#mission-hill)" />
        <g fill="#6fb583">
          <Tree x={700} size={0.6} />
          <Tree x={722} size={0.75} />
          <Tree x={748} size={0.7} />
          <Tree x={776} size={1} />
          <Tree x={925} size={1.35} />
          <Tree x={956} size={0.75} />
        </g>
        <path d="M660 541 C760 536 900 548 1000 536 V580 H660 Z" fill="url(#mission-ground)" />
      </g>

      <g fill="none" stroke="#5fa577" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M799 498 L847.5 457 L896 498 M809 492 V542 M886 492 V542 M872 465 H881 V484" />
        <path
          d="M847.5 527 C834 517 827 509 827 500 C827 487 842 485 847.5 496 C853 485 868 487 868 500 C868 509 861 517 847.5 527 Z"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

const cardShape =
  "M92 456 C300 456 700 446 935 447 C968 447 985 472 985 500 C985 545 930 567 880 567 C800 565 760 541 640 541 C420 541 250 551 100 551 C62 551 39 530 39 503 C39 476 62 456 92 456 Z";

function Tree({ x, size }) {
  return (
    <g transform={`translate(${x} 543) scale(${size})`} opacity="0.75">
      <path d="M-1.5 0 V-14 H1.5 V0 Z" />
      <circle cx="0" cy="-24" r="10" />
      <circle cx="-9" cy="-16" r="8" />
      <circle cx="9" cy="-16" r="8" />
    </g>
  );
}

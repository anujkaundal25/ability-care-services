import { HiOutlineUserGroup } from "react-icons/hi2";
import { TbHeart, TbHome, TbRosetteDiscountCheck } from "react-icons/tb";
import ClientStories from "@/components/home/ClientStories";
import { credentials } from "@/data/site";

const reasons = [
  { line1: "Compassionate", line2: "& Respectful Care", Icon: TbHeart },
  { line1: "Experienced", line2: "Healthcare Team", Icon: HiOutlineUserGroup },
  { line1: "Reliable &", line2: "Personalized Support", Icon: TbRosetteDiscountCheck },
  { line1: "Comfort, Safety &", line2: "Independence at Home", Icon: TbHome },
];

export default function WhyChooseUs() {
  return (
    <section className="relative max-xl:mt-6 max-xl:bg-linear-to-b max-xl:from-white max-xl:to-[#d4ebd3] max-xl:pb-28 xl:h-[35.4rem]">
      <GreenWaves />
      <CurvedPhoto />

      <div className="relative max-xl:mx-auto max-xl:max-w-3xl max-xl:px-5 max-xl:pt-8 xl:absolute xl:top-[4.1rem] xl:left-[46.8rem] xl:w-[38.8rem]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[2rem] leading-tight font-bold text-black xl:text-[2.5rem]">Why Choose Us?</h2>
          <ul className="flex flex-wrap gap-2 xl:flex-col xl:gap-1.5">
            {credentials.map((credential) => (
              <li
                key={credential}
                className="flex items-center gap-2 rounded-full bg-brand px-4 py-1.5 font-semibold text-white xl:py-1"
              >
                <TbRosetteDiscountCheck className="text-2xl" aria-hidden="true" />
                {credential}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-2 h-[3px] w-[5.5rem] bg-linear-to-r from-[#5ba23a] to-brand" />

        <ul className="mt-3 grid sm:grid-cols-[53%_47%]">
          {reasons.map(({ line1, line2, Icon }) => (
            <li
              key={line2}
              className="group flex border-brand/20 py-3 max-sm:not-last:border-b sm:nth-[-n+2]:border-b"
            >
              <span className="flex w-full items-center gap-6 border-brand/30 sm:group-even:pl-[1.8rem] sm:group-odd:border-r">
                <Icon className="shrink-0 text-[2.9rem] text-brand" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-lg leading-[1.45rem] whitespace-nowrap xl:text-[1.14rem]">
                  {line1}
                  <br />
                  {line2}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <ClientStories />
    </section>
  );
}

// Large screens: the light green waves behind the section
function GreenWaves() {
  return (
    <svg
      viewBox="0 0 1024 420"
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 hidden w-full xl:block"
    >
      <defs>
        <linearGradient id="why-wave" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0.35" stopColor="#cfe9d2" />
          <stop offset="0.6" stopColor="#e6f5e8" />
          <stop offset="1" stopColor="#dcf0e0" />
        </linearGradient>
        <linearGradient id="why-wave-low" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#d9eedb" />
          <stop offset="1" stopColor="#c0e2b4" />
        </linearGradient>
      </defs>
      <path d="M380 70 C430 25 490 14 540 18 C650 24 740 52 842 50 C920 48 950 12 1024 5 V420 H100 V330 H480 Z" fill="url(#why-wave)" />
      <path d="M1024 200 C985 270 930 320 850 345 C700 385 560 385 420 420 H1024 Z" fill="url(#why-wave-low)" opacity="0.7" />
      <path d="M1024 252 C960 280 930 345 850 375 C800 395 740 400 700 420 H1024 Z" fill="#c4e4c0" opacity="0.55" />
    </svg>
  );
}

// To change the photo, replace public/home/why-choose-us.webp (same 490:375 shape)
function CurvedPhoto() {
  const curve = "M-10 60 C90 50 180 17 268 17 C390 17 479 130 481 252 V375";

  return (
    <div className="overflow-hidden max-xl:aspect-[490/241] xl:absolute xl:top-0 xl:left-0 xl:w-[47.85%]">
      <svg
        viewBox="0 0 490 375"
        role="img"
        aria-label="Nurse laughing with a senior man"
        className="block w-full"
      >
        <defs>
          <clipPath id="why-photo">
            <path d={`${curve} H-10 Z`} />
          </clipPath>
        </defs>
        <image
          href="/home/why-choose-us.webp"
          width="490"
          height="375"
          preserveAspectRatio="none"
          clipPath="url(#why-photo)"
        />
        <path d={curve} fill="none" stroke="#fff" strokeWidth="6" />
      </svg>
    </div>
  );
}

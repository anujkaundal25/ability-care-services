import { LuHeart, LuLeaf, LuUsersRound } from "react-icons/lu";
import YellowSparks from "@/components/careers/YellowSparks";

const highlights = [
  { line1: "Make a", line2: "Real Impact", Icon: LuHeart },
  { line1: "Support", line2: "Independence", Icon: LuUsersRound },
  { line1: "Grow Your", line2: "Career", Icon: LuLeaf },
];

// Top of the Careers page: title on the left, the curved photo and the little house on the right.
// All drawings use the same 1600 x 520 canvas, so they line up with each other.
export default function CareersHero() {
  return (
    <section className="relative">
      <Hills />

      <div className="home-wrap relative z-10 pt-10 xl:h-[27.2rem] xl:pt-[3.4rem] xl:pl-[3.2rem]">
        <h1 className="relative inline-block text-[2.9rem] leading-[1.05] font-bold text-[#07432a] sm:text-[3.4rem] xl:text-[4.5rem] xl:leading-[4.3rem]">
          <span className="relative">
            Come Care
            <YellowSparks className="absolute -top-[0.12em] left-full w-[0.6em]" />
          </span>
          <br />
          with Us
          {/* Yellow wave under "Us" */}
          <svg viewBox="0 0 224 32" aria-hidden="true" className="absolute top-[97%] left-[50%] w-[56%]">
            <path d="M1 17 C40 30 75 22 115 11 C155 0 195 0 223 18 C190 8 160 10 122 20 C80 32 35 34 1 17 Z" fill="#e9c92f" />
          </svg>
        </h1>

        <p className="mt-7 max-w-[30rem] text-lg leading-relaxed xl:mt-8 xl:text-[1.16rem] xl:leading-[1.65rem]">
          We are hiring RNs, LPNs, CNAs, HHAs, PTs, PTAs, OTs, and COTAs. If you love helping people live well at home,
          we would love to meet you.
        </p>

        <ul className="mt-6 flex flex-wrap gap-3 xl:-ml-6 xl:flex-nowrap">
          {highlights.map(({ line1, line2, Icon }) => (
            <li
              key={line2}
              className="flex items-center gap-3 rounded-3xl bg-linear-to-br from-[#f1f9ec] to-[#dcf0d6] px-5 py-2.5 text-[0.96rem] leading-[1.2rem] font-medium whitespace-nowrap"
            >
              <Icon className="shrink-0 text-[2rem] text-[#2b7d35]" strokeWidth={1.7} aria-hidden="true" />
              <span>
                {line1}
                <br />
                {line2}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <PhotoArt className="relative mx-auto mt-8 block w-full max-w-3xl xl:absolute xl:top-0 xl:left-[40.625%] xl:mt-0 xl:w-[59.375%] xl:max-w-none" />
    </section>
  );
}

// The soft green background, with hills on large screens
function Hills() {
  return (
    <>
      <div className="absolute inset-0 bg-linear-to-b from-[#e9f6f0] to-[#fbfdfb] xl:hidden" />
      <svg
        viewBox="0 0 1600 560"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden w-full xl:block"
      >
        <defs>
          <linearGradient id="careers-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e6f5ef" />
            <stop offset="0.75" stopColor="#f6fbf7" />
            <stop offset="1" stopColor="#fbfdfb" />
          </linearGradient>
          <linearGradient id="careers-glow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.3" stopColor="#fff" stopOpacity="0.6" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="careers-hill-left" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor="#bfe2b6" />
            <stop offset="0.5" stopColor="#e3f1d3" />
            <stop offset="1" stopColor="#e3f4e6" />
          </linearGradient>
          <linearGradient id="careers-hill-right" x1="1" y1="0" x2="0" y2="0.6">
            <stop offset="0" stopColor="#a9d79c" />
            <stop offset="0.5" stopColor="#d5ecc8" />
            <stop offset="1" stopColor="#eef8ec" />
          </linearGradient>
        </defs>
        <rect width="1600" height="560" fill="url(#careers-sky)" />
        <path d="M0 215 C25 120 90 80 220 86 C360 92 470 165 700 155 V470 H0 Z" fill="url(#careers-glow)" />
        <path
          d="M0 312 C80 325 120 420 240 440 C380 462 540 445 700 440 C660 470 480 482 360 490 C220 500 90 480 0 500 Z"
          fill="url(#careers-hill-left)"
        />
        <path
          d="M1600 318 C1520 335 1470 410 1360 445 C1240 482 1080 470 900 478 C1060 500 1200 520 1330 512 C1440 505 1530 500 1600 520 Z"
          fill="url(#careers-hill-right)"
        />
      </svg>
    </>
  );
}

// The photo shape, drawn on the photo itself (1470 x 1125)
const photoShape =
  "M20 420 C20 290 150 200 330 170 C480 145 560 75 800 67 C960 68 1130 160 1230 290 C1330 420 1370 560 1290 640 C1210 715 1040 710 880 688 C740 668 640 650 520 672 C400 698 300 716 190 702 C80 685 20 570 20 420 Z";

// The photo is public/home/why-choose-us.webp, which is also on the home page
function PhotoArt({ className }) {
  return (
    <svg viewBox="650 0 950 480" role="img" aria-label="Nurse laughing with a senior man" className={className}>
      <defs>
        <clipPath id="careers-photo">
          <path d={photoShape} />
        </clipPath>
        <linearGradient id="careers-frame" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#8cc56c" />
          <stop offset="0.35" stopColor="#cfe8c0" />
          <stop offset="0.75" stopColor="#b9dda4" />
          <stop offset="1" stopColor="#7dbb5c" />
        </linearGradient>
        <linearGradient id="careers-house" gradientUnits="userSpaceOnUse" x1="0" y1="200" x2="0" y2="366">
          <stop offset="0" stopColor="#a8d39a" />
          <stop offset="0.6" stopColor="#b9dcae" />
          <stop offset="1" stopColor="#d5ecc8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g transform="translate(668 22) scale(0.545)">
        <path d={photoShape} transform="translate(682 392) rotate(-4) scale(1.045 1.07) translate(-676 -392)" fill="url(#careers-frame)" />
        <path d={photoShape} fill="#fff" stroke="#fff" strokeWidth="14" />
        <image href="/home/why-choose-us.webp" width="1470" height="1125" clipPath="url(#careers-photo)" />
      </g>

      {/* House */}
      <g fill="none" stroke="url(#careers-house)" strokeWidth="11" strokeLinejoin="round">
        <path d="M1428 268 V366 M1562 268 V330" />
        <path d="M1410 278 L1495 207 L1580 278" strokeLinecap="round" />
        <path d="M1532 232 V200 H1549 V246" />
      </g>
      <g fill="#b5daa9">
        <rect x="1476" y="256" width="17" height="17" rx="2" />
        <rect x="1497" y="256" width="17" height="17" rx="2" />
        <rect x="1476" y="277" width="17" height="17" rx="2" />
        <rect x="1497" y="277" width="17" height="17" rx="2" />
      </g>

      {/* Heart with a ribbon */}
      <path
        d="M1292 440 C1330 405 1352 378 1398 374 C1430 371 1452 382 1482 362 C1506 344 1516 326 1509 313 C1501 301 1484 308 1479 326 C1470 311 1452 312 1449 328 C1447 344 1462 358 1478 364"
        fill="none"
        stroke="#2c8a45"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

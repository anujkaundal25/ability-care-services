// Top of the Contact page: title on the left, the curved photo with hearts on the right.
// All drawings use the same 1600 x 437 canvas, so they line up with each other.
export default function ContactHero() {
  return (
    <section className="relative bg-linear-to-b from-[#edf8f3] to-white to-90%">
      <Waves />

      <div className="home-wrap relative z-10 pt-10 xl:h-[24.6rem] xl:pt-[3.3rem]">
        <p className="flex items-center gap-4 font-semibold tracking-[0.08em] text-brand uppercase">
          <span className="h-0.5 w-9 bg-brand/70" />
          Get in touch
          <span className="h-0.5 w-9 bg-brand/70" />
        </p>

        <h1 className="relative mt-3 inline-block text-[3rem] leading-[1.1] font-bold text-[#05532f] xl:text-[4.5rem]">
          Contact Us
          {/* Yellow line under the title and yellow sparks beside it */}
          <svg viewBox="0 0 142 18" aria-hidden="true" className="absolute top-full left-0 mt-1 w-[36%]">
            <path d="M1 17 C30 1 100 -3 141 10 C143 12 142 14 139 14 C95 5 40 7 4 18 C1 19 0 18 1 17 Z" fill="#fdb92e" />
          </svg>
          <svg viewBox="0 0 48 50" aria-hidden="true" className="absolute -top-[0.15em] left-full w-[0.7em]">
            <path d="M10 4 L5 20 M36 18 L22 31 M44 42 L30 46" stroke="#fdb92e" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </h1>

        <p className="mt-8 max-w-[31rem] text-lg leading-relaxed xl:text-[1.22rem] xl:leading-[1.78rem]">
          If you have any questions and inquiries for us at Ability Care Services, Inc., our coordinators are on standby
          to provide you answers and the much-needed assistance.
        </p>
      </div>

      <PhotoArt className="relative mx-auto mt-6 block w-full max-w-3xl xl:absolute xl:top-0 xl:left-[40.625%] xl:mt-0 xl:w-[58.75%] xl:max-w-none" />
    </section>
  );
}

// Large screens: the soft green waves at the bottom
function Waves() {
  return (
    <svg
      viewBox="0 0 1600 437"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 hidden w-full xl:block"
    >
      <defs>
        <linearGradient id="contact-wave" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#cdebc8" />
          <stop offset="1" stopColor="#e9f6e8" />
        </linearGradient>
        <linearGradient id="contact-mist" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0.3" stopColor="#cfeedd" stopOpacity="0" />
          <stop offset="1" stopColor="#c6ead7" />
        </linearGradient>
      </defs>
      <path d="M530 0 H760 C745 70 690 105 610 110 C620 60 590 25 530 0 Z" fill="url(#contact-mist)" opacity="0.7" />
      <path
        d="M0 303 C100 330 190 362 300 360 C410 358 470 338 560 345 C630 351 680 368 730 375 C650 373 570 358 480 363 C350 370 260 395 130 392 C70 391 30 386 0 382 Z"
        fill="url(#contact-wave)"
      />
      <path d="M1600 330 C1530 372 1420 402 1230 404 C1330 432 1500 432 1600 398 Z" fill="url(#contact-wave)" />
    </svg>
  );
}

const photoShape =
  "M1000 32 C1090 23 1290 20 1390 62 C1480 100 1535 180 1530 262 C1525 335 1440 385 1330 380 C1210 374 1140 345 1050 352 C980 358 930 385 860 382 C790 378 762 335 768 280 C780 180 860 46 1000 32 Z";
const heart = "M0 62 C-32 40 -52 20 -50 -4 C-47 -34 -12 -38 0 -8 C12 -38 49 -36 50 -5 C51 20 30 42 0 62";

// To change the photo, replace public/home/hero/5.webp (1920 x 710)
function PhotoArt({ className }) {
  return (
    <svg viewBox="650 0 940 420" role="img" aria-label="Nurse with a boy in a wheelchair" className={className}>
      <defs>
        <clipPath id="contact-photo">
          <path d={photoShape} />
        </clipPath>
        <linearGradient id="contact-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8cc32f" />
          <stop offset="0.5" stopColor="#6db33a" />
          <stop offset="1" stopColor="#3f9440" />
        </linearGradient>
      </defs>

      {/* Green frame behind the photo */}
      <path
        d="M1060 27 C880 18 772 125 755 285 C744 370 800 391 865 389 C940 386 985 364 1050 359 C1140 353 1200 403 1330 405 C1470 406 1550 335 1546 255 C1543 205 1515 168 1465 145 Z"
        fill="url(#contact-frame)"
      />
      <path d={photoShape} fill="#fff" />
      <image
        href="/home/hero/5.webp"
        x="672"
        y="19"
        width="1000"
        height="370"
        preserveAspectRatio="none"
        clipPath="url(#contact-photo)"
      />
      <path d={photoShape} fill="none" stroke="#fff" strokeWidth="4" />

      {/* Hearts */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={heart} transform="translate(716 186) rotate(4)" stroke="#a3d8b4" strokeWidth="5" />
        <path d="M712 248 C728 256 742 258 756 256 M711 248 C692 268 676 282 655 294" stroke="#a3d8b4" strokeWidth="4" opacity="0.7" />
        <path d={heart} transform="translate(1447 112) rotate(16) scale(0.72)" stroke="#5aa832" strokeWidth="9" />
      </g>
    </svg>
  );
}

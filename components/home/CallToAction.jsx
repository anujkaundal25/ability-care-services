import { FaPhoneAlt } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import Button from "@/components/ui/Button";
import HouseHeart from "@/components/ui/HouseHeart";
import { site } from "@/data/site";

// Green "contact us" banner with a wavy top. Inner pages use it too, with their own title.
export default function CallToAction({
  title = "Let Us Help You Feel at Home.",
  text = "Get the quality care and support you or your loved one deserves.",
  Icon = HouseHeart,
  className = "",
}) {
  return (
    <section className={`relative text-white ${className}`}>
      {/* Wavy top edge */}
      <svg viewBox="0 355 1024 70" aria-hidden="true" className="block w-full overflow-visible">
        <defs>
          <linearGradient id="cta-lime" x1="0" y1="0" x2="0.3" y2="0">
            <stop offset="0" stopColor="#a5cb45" />
            <stop offset="1" stopColor="#8fc33a" />
          </linearGradient>
          <linearGradient id="cta-green" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0d6d39" />
            <stop offset="0.5" stopColor="#1c7a41" />
            <stop offset="1" stopColor="#0a6a37" />
          </linearGradient>
        </defs>
        <path d="M0 368 C45 342 110 343 155 356 C195 369 218 383 260 394 L0 426 Z" fill="url(#cta-lime)" />
        <path d="M0 393 C50 372 110 374 150 381 C190 387 215 391 250 394 L0 426 Z" fill="#b9dd93" />
        <path d="M0 422 C45 386 100 382 160 385 C300 392 400 402 512 402 C700 402 860 392 1024 364 V426 H0 Z" fill="url(#cta-green)" />
      </svg>

      <div className="relative -mt-px flow-root bg-linear-to-r from-[#0d6d39] via-[#1c7a41] to-[#0a6a37]">
        {/* Lighter shape in the right corner */}
        <div className="absolute right-0 bottom-0 hidden h-full w-[8rem] rounded-tl-[100%] bg-linear-to-br from-transparent to-[#4c9a3e] xl:block" />

        <div className="home-wrap relative flex flex-col items-center gap-6 pt-3 pb-9 text-center xl:-mt-[1.55rem] xl:flex-row xl:gap-0 xl:max-w-none xl:pr-[5.7rem] xl:pl-[5.5rem] min-[90rem]:pl-[7.3rem] xl:pt-0 xl:pb-[1.7rem] xl:text-left">
          <Icon className="hidden shrink-0 text-[5.2rem] xl:block" />
          <div className="xl:ml-[2.2rem] xl:border-l xl:border-white/70 xl:py-[0.2rem] xl:pr-6 xl:pl-[2.6rem]">
            <h2 className="text-[1.8rem] leading-tight font-semibold xl:text-[2.05rem]">{title}</h2>
            <p className="mt-0.5 text-[1.08rem] xl:text-[1.04rem]">{text}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-[2.2rem] gap-y-3 xl:ml-auto xl:flex-nowrap">
            <Button href="/contact-us" variant="white" className="whitespace-nowrap">
              Contact Us <FiArrowRight className="text-xl" />
            </Button>
            <Button href={`tel:${site.phone}`} variant="outlineWhite" className="px-6! whitespace-nowrap">
              <FaPhoneAlt /> Call {site.phone}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

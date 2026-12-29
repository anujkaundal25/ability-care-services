import { FiArrowRight } from "react-icons/fi";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { LuCalendarDays, LuShieldCheck } from "react-icons/lu";
import { TbHome } from "react-icons/tb";
import HeroArt from "@/components/home/HeroArt";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

const features = [
  { line1: "Care in the", line2: "Comfort of Home", Icon: TbHome },
  { line1: "Dedicated", line2: "& Skilled Team", Icon: HiOutlineUserGroup },
  { line1: "Personalized", line2: "Care Plans", Icon: LuShieldCheck },
];

export default function Hero() {
  return (
    <section className="relative bg-linear-to-r from-[#eef7f6] to-[#fbfdfc] to-60%">
      <div className="home-wrap pt-10 xl:h-[34.4rem] xl:pt-[3rem]">
        <div className="relative z-10 xl:w-[41rem]">
          <p className="flex items-center gap-4 text-xs font-semibold tracking-[0.1em] text-brand uppercase sm:text-sm sm:tracking-[0.14em]">
            Welcome to Ability Care Services, Inc.
            <span className="hidden h-0.5 w-14 bg-brand sm:block" />
          </p>

          <h1 className="mt-4 text-[2rem] leading-[1.12] font-bold text-[#1b1f23] sm:text-5xl xl:mt-3 xl:text-[3.2rem] xl:leading-[3.3rem]">
            Quality Care at Home <br className="hidden sm:block" />
            for a <span className="text-brand">Healthier, Happier,</span> <br className="hidden sm:block" />
            More Independent <span className="text-brand">Life</span>
          </h1>

          <p className="mt-4 max-w-[31.8rem] text-lg xl:text-[1.16rem] leading-[1.6rem] xl:mt-3">
            Compassionate, professional, and personalized home healthcare services for seniors, individuals
            with disabilities, and those recovering at home.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 xl:mt-[1.4rem] xl:gap-5">
            <Button href="/#services" className="px-6! max-sm:w-full">
              Explore Our Services <FiArrowRight className="text-xl" />
            </Button>
            <Button
              href={`${site.url}/home-health-care-set-an-appointment`}
              variant="outline"
              className="border! px-5! max-sm:w-full"
            >
              <LuCalendarDays className="text-xl" /> Schedule an Appointment
            </Button>
          </div>

          <ul className="mt-7 grid gap-4 sm:flex sm:divide-x sm:divide-brand/50 xl:mt-[2.1rem]">
            {features.map(({ line1, line2, Icon }) => (
              <li key={line2} className="flex items-center gap-3 sm:pr-5 sm:not-first:pl-1">
                <Icon className="shrink-0 text-[2.4rem] text-brand" strokeWidth={1.75} aria-hidden="true" />
                <span className="text-[0.97rem] leading-tight whitespace-nowrap">
                  {line1}
                  <br />
                  <span className="font-medium">{line2}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* The curved photo: under the text on small screens, on the right on large screens */}
      <HeroArt className="mt-8 ml-auto block w-full max-w-3xl xl:absolute xl:top-0 xl:right-0 xl:z-[1] xl:mt-0 xl:w-[55.08%] xl:max-w-none" />
    </section>
  );
}

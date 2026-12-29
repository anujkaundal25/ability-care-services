import { FiArrowRight } from "react-icons/fi";
import { RiDoubleQuotesL } from "react-icons/ri";
import AnimatedCard from "@/components/ui/AnimatedCard";
import Button from "@/components/ui/Button";

export default function ClientStories() {
  return (
    <AnimatedCard as="div" className="relative z-10 max-xl:mx-auto max-xl:mt-8 max-xl:max-w-3xl max-xl:px-5 xl:absolute xl:top-[21.1rem] xl:left-[15.05rem] xl:h-[11.7rem] xl:w-[62.2rem]">
      <CardShape />

      <div className="relative flex flex-col gap-5 max-xl:rounded-3xl max-xl:bg-white max-xl:p-6 max-xl:shadow-lg sm:flex-row sm:items-center xl:h-full">
        <RiDoubleQuotesL
          className="shrink-0 text-[2.8rem] text-[#23833a] sm:self-start xl:mt-[0.9rem] xl:ml-[5.4rem] xl:text-[5rem]"
          aria-hidden="true"
        />

        <div className="flex-1 xl:ml-[1.2rem] xl:max-w-[29.5rem]">
          <h2 className="text-[1.6rem] leading-tight font-bold text-black italic">Stories from Our Clients</h2>
          <p className="mt-2 text-[1.05rem] leading-[1.45rem]">
            Our clients definitely have plenty of good things to say about our agency. Come and find out more
            about their personal experiences with us by clicking on the link.
          </p>
        </div>

        <div className="border-brand/30 sm:border-l sm:py-5 sm:pl-6 xl:ml-[1.2rem] xl:py-[1.6rem] xl:pl-[3.6rem]">
          {/* Not active yet. To turn it on, add: href={`${site.url}/home-health-care-stories-from-clients`} */}
          <Button className="whitespace-nowrap max-sm:w-full">
            Read More <FiArrowRight className="text-xl" />
          </Button>
        </div>
      </div>
    </AnimatedCard>
  );
}

// Large screens: the white card with a slanted left side
function CardShape() {
  return (
    <svg
      viewBox="171 241 707 133"
      aria-hidden="true"
      className="absolute inset-0 hidden size-full overflow-visible drop-shadow-[0_0.5rem_0.8rem_rgb(20_90_60/0.16)] xl:block"
    >
      <path
        d="M226 237 H846 C866 237 878 252 878 273 V342 C878 361 866 374 846 374 H189 C171 374 162 359 166 343 L180 283 C187 253 202 237 226 237 Z"
        fill="#fff"
      />
    </svg>
  );
}

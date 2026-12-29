import { FiArrowRight } from "react-icons/fi";
import Button from "@/components/ui/Button";
import HeroSlider from "@/components/home/HeroSlider";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-soft">
      {/* Left side: text */}
      <div className="home-wrap flex items-center py-10 lg:min-h-125">
        <div className="lg:w-2/5 xl:w-[36rem]">
          <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-brand uppercase">
            Welcome to Ability Care Services, Inc.
            <span className="hidden h-0.5 w-14 bg-brand xl:block" />
          </p>

          <h1 className="mt-4 text-3xl leading-tight font-bold text-wrap text-black sm:text-4xl lg:text-[2rem] xl:text-[2.6rem]">
            Providing our clients with quality care services in the{" "}
            <span className="text-brand">comforts of their own homes</span>
          </h1>

          <p className="mt-4 max-w-[31rem] leading-snug">
            We understand the importance of being close to a solid support system when going through, or
            recovering from, the challenges of health. The safety, comfort, and familiarity of the home make
            it the perfect environment for your elderly or disabled loved ones to receive care in. It’s a
            place where you can always monitor their progress, actively participate in the implementation of
            care plans, and reassure them of your love and support.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 xl:gap-6">
            <Button href="/#services">
              Explore Our Services <FiArrowRight className="text-xl" />
            </Button>
            <Button href="/#contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      {/* Right side: photo slider. "lg:right-10" is the space on the right side of the screen. */}
      <div className="relative mx-5 mb-8 h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-10 lg:m-0 lg:h-auto lg:w-[54%]">
        {/* The photo has a slanted left edge on large screens */}
        <div className="h-full lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
          <HeroSlider />
        </div>

        {/* Green corner with a white edge */}
        <div className="absolute right-0 bottom-0 hidden h-40 w-16 bg-white [clip-path:polygon(100%_0,100%_100%,0_100%)] lg:block" />
        <div className="absolute right-0 bottom-0 hidden h-36 w-14 bg-[#9fc7a2] [clip-path:polygon(100%_0,100%_100%,0_100%)] lg:block" />
      </div>
    </section>
  );
}

import { TbTargetArrow } from "react-icons/tb";
import { mission } from "@/data/site";

export default function CareAndMission() {
  return (
    <section id="about" className="relative scroll-mt-20 bg-soft lg:py-8">
      {/* Large screens: white strip with green lines on top and bottom, from the left edge to the green shape */}
      <div className="absolute inset-y-8 left-0 hidden w-[57%] border-y-2 border-brand bg-white lg:block" />

      <div className="home-wrap grid lg:grid-cols-2">
        {/* Left side: Care that keeps you home. On phones the green lines are on this box. */}
        <div className="relative z-10 border-brand py-8 max-lg:bg-white max-lg:-mx-5 max-lg:border-y-2 max-lg:px-5 lg:py-6 lg:pr-14">
          <h2 className="section-title">
            Care <em>that keeps you</em> home
          </h2>
          <div className="title-line" />
          <p className="mt-5 leading-snug xl:text-[17px]">
            At Ability Care Services, INC, we deliver a wide range of quality health care solutions and
            services for sick and physically-challenged individuals who wish to stay at home. We offer an
            alternative to institutionalized care where people are able to live to the fullest despite the
            issues brought about by their medical condition or disability.
          </p>
        </div>

        {/* Right side: Mission Statement. The green shape behind it is the next element. */}
        <div className="relative z-10 bg-brand-dark p-6 text-white max-lg:-mx-5 lg:bg-transparent lg:py-7 lg:pr-0 lg:pl-32">
          <h2 className="flex items-center gap-6 text-3xl font-bold">
            <TbTargetArrow className="shrink-0 text-5xl" strokeWidth={1.5} aria-hidden="true" />
            Mission Statement
          </h2>
          <p className="mt-2 leading-snug">{mission}</p>
        </div>
      </div>

      {/* Slanted green background, from the middle to the right edge of the screen */}
      <div className="absolute inset-y-8 right-0 hidden w-1/2 bg-brand-dark [clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)] lg:block" />
    </section>
  );
}

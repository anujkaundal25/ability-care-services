import AnimatedCard from "@/components/ui/AnimatedCard";
import { homeServices } from "@/data/site";

export default function OurServices() {
  return (
    <section id="services" className="relative scroll-mt-20 py-6 xl:h-[23.2rem] xl:pt-0 xl:pb-0">
      <div className="home-wrap">
        <div className="text-center">
          <p className="flex items-center justify-center gap-4 text-[0.95rem] font-semibold tracking-[0.16em] text-brand uppercase">
            <span className="h-0.5 w-10 bg-brand/80 sm:w-14" />
            Our Services
            <span className="h-0.5 w-10 bg-brand/80 sm:w-14" />
          </p>
          <h2 className="mt-1 text-[1.7rem] leading-tight font-bold text-black sm:text-[2.3rem]">
            Comprehensive Home Health Care Services
          </h2>
          <p className="mt-1.5 text-[1.08rem] leading-snug">
            A full range of professional care services delivered with compassion, expertise, and respect.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:-mx-[1.3rem] xl:mt-[1.6rem] xl:auto-cols-fr xl:grid-flow-col xl:grid-cols-none xl:gap-[1.9rem]">
          {homeServices.map(({ title, text, Icon }, index) => (
            <AnimatedCard
              key={title}
              index={index}
              className="group max-md:last:odd:col-span-2 rounded-[1.1rem] border border-[#e3eee8] bg-linear-to-b from-white to-[#f9fcfb] px-3 pt-4 pb-5 text-center shadow-[0_0.35rem_0.7rem_-0.2rem_rgb(20_90_60/0.18)] transition duration-300 ease-out hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/15 xl:h-[14.4rem] xl:px-2 xl:pt-[0.85rem]"
            >
              <span className="mx-auto grid h-[4.7rem] w-[5.2rem] place-items-center rounded-[48%_52%_50%_50%/55%_50%_50%_45%] bg-linear-to-br from-[#eff9db] to-[#d5eeb4] text-brand">
                <Icon className="text-[2.6rem]" strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="mt-2 text-[1.25rem] leading-[1.35rem] font-bold text-black">
                {/* The first word is on its own line, e.g. "Home" and "Health Aide" */}
                {title.split(" ")[0]} <br />
                {title.split(" ").slice(1).join(" ")}
              </h3>
              <p className="mx-auto mt-2 max-w-[10.2rem] text-[0.98rem] leading-[1.24rem] text-balance">{text}</p>
            </AnimatedCard>
          ))}
        </ul>
      </div>
    </section>
  );
}

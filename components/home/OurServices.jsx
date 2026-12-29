import { services } from "@/data/site";

export default function OurServices() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-10">
      <div className="home-wrap">
        <div className="text-center">
          <p className="font-semibold tracking-[0.18em] text-brand uppercase">We Offer the Following</p>
          <h2 className="section-title">Services</h2>
          <div className="title-line mx-auto" />
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-snug">
            The highest standard of care delivered with compassion and professionalism by the most dedicated
            staff.
          </p>
        </div>

        <ul className="mt-9 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4 xl:-mx-5 xl:gap-6">
          {services.map(({ title, text, Icon }) => (
            <li key={title} className="min-h-62 rounded-xl border-2 border-line p-5 xl:px-7">
              <span className="grid h-15 w-17 place-items-center rounded-xl bg-brand-light text-brand">
                <Icon className="text-[2.6rem]" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-xl leading-tight font-bold text-black">{title}</h3>
              <p className="mt-2 leading-snug">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

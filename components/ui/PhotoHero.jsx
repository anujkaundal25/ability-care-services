import Photo from "@/components/ui/Photo";

// Top banner with a title and text on the left and a rounded photo on the right.
// "label" is an optional small line above the title.
export default function PhotoHero({ title, label, image, alt, children }) {
  return (
    <section className="bg-linear-to-r from-[#eef7f6] to-[#fbfdfc]">
      <div className="home-wrap grid items-center gap-10 py-10 lg:grid-cols-2 xl:gap-16 xl:py-14">
        <div>
          {label && <div className="about-label mb-2">{label}</div>}
          <h1 className="text-[2.5rem] leading-[1.12] font-bold text-brand sm:text-5xl xl:text-[3.6rem]">{title}</h1>
          <p className="mt-4 max-w-[31.8rem] text-xl leading-relaxed">{children}</p>
        </div>

        <Photo
          src={image}
          alt={alt}
          sizes="(max-width: 1024px) 100vw, 1000px"
          priority
          className="aspect-[2/1] rounded-3xl rounded-tl-[6rem] rounded-br-[6rem]"
        />
      </div>
    </section>
  );
}

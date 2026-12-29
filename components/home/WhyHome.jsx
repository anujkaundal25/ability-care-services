import Image from "next/image";
import AnimatedCard from "@/components/ui/AnimatedCard";

// What a family can keep doing when care happens at home
const familyRoles = [
  { title: "See their progress", text: "You can always monitor how your loved one is doing." },
  { title: "Take part in the care", text: "You actively participate in putting the care plan into practice." },
  { title: "Stay close", text: "You are there to reassure them of your love and support." },
];

export default function WhyHome() {
  return (
    <section className="home-wrap grid items-center gap-10 py-14 lg:grid-cols-[5fr_6fr] lg:gap-20 xl:py-20">
      <HousePhoto />

      <div>
        <h2 className="section-title">Home is the best place to be cared for</h2>
        <p className="mt-5 max-w-[38rem] text-lg leading-relaxed">
          The safety, comfort, and familiarity of home make it the perfect environment for your elderly or
          disabled loved ones. We offer an alternative to institutionalized care, where people can live to the
          fullest despite a medical condition or disability.
        </p>

        <h3 className="mt-8 text-xl text-brand">And you stay part of it</h3>
        <dl className="mt-3 max-w-[38rem] divide-y divide-brand/20 border-y border-brand/20">
          {familyRoles.map(({ title, text }) => (
            <div key={title} className="grid gap-x-6 py-3.5 sm:grid-cols-[12rem_1fr]">
              <dt className="text-lg font-bold">{title}</dt>
              <dd className="text-lg leading-snug">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// A house: a drawn roof on top of a wide photo, so nobody's head is cropped
function HousePhoto() {
  return (
    <AnimatedCard as="div" className="mx-auto w-full max-w-xl lg:max-w-none">
      <svg viewBox="0 0 560 176" aria-hidden="true" className="block w-full">
        <path d="M412 30 H456 V120 H412 Z" fill="#a5cb45" />
        <path
          d="M280 16 L546 164 H14 Z"
          fill="var(--color-brand)"
          stroke="var(--color-brand)"
          strokeWidth="24"
          strokeLinejoin="round"
        />
        <path
          d="M280 140 C250 119 237 104 237 88 C237 63 268 59 280 81 C292 59 323 63 323 88 C323 104 310 119 280 140 Z"
          fill="#fff"
        />
      </svg>
      <div className="relative mx-auto mt-2 aspect-[1.85/1] w-[91%] overflow-hidden rounded-b-2xl">
        <Image
          src="/home/hero/1.webp"
          alt="Senior man with his two grandchildren"
          fill
          sizes="(max-width: 1023px) 780px, 1000px"
          className="object-cover object-[35%_top]"
        />
      </div>
    </AnimatedCard>
  );
}

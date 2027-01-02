import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import CallToAction from "@/components/home/CallToAction";
import PhotoHero from "@/components/ui/PhotoHero";
import { serviceDetails } from "@/data/services";
import { services } from "@/data/site";

// One page for each service, e.g. /services/skilled-nursing. Any other address shows "not found".
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { title, text } = services.find((service) => service.slug === slug);

  return {
    title,
    description: `${title} at home from Ability Care Services, Inc. in Clermont, Florida. ${text}`,
  };
}

// The text is in data/services.js. The "home-page" class makes the design grow with the screen (see app/globals.css)
export default async function ServicePage({ params }) {
  const { slug } = await params;
  const { title, image } = services.find((service) => service.slug === slug);
  const { alt, intro, includes, goodFit } = serviceDetails[slug];

  return (
    <div className="home-page overflow-x-clip">
      <PhotoHero title={title} label={<Link href="/services">Our Services</Link>} image={image} alt={alt}>
        {intro}
      </PhotoHero>

      <section className="home-wrap grid gap-12 py-14 lg:grid-cols-[7fr_5fr] lg:gap-16 xl:py-20">
        <div>
          <h2 className="section-title">What it can include</h2>
          <div className="title-line" />
          <CheckList items={includes} className="mt-7" />
          <p className="mt-7 text-lg leading-relaxed">
            Everyone’s needs are different. Call us to talk about the care that is right for you or your loved one.
          </p>
        </div>

        <div className="self-start rounded-3xl bg-brand-light p-6 sm:p-8">
          <h2 className="section-title">It may help people who</h2>
          <CheckList items={goodFit} className="mt-6" />
        </div>
      </section>

      <OtherServices currentSlug={slug} />
      <CallToAction
        title={`Questions about ${title}?`}
        text="Call us or send a message. We are happy to help."
        className="bg-mist"
      />
    </div>
  );
}

function CheckList({ items, className }) {
  return (
    <ul className={`space-y-4 text-lg leading-snug ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <FiCheck className="mt-0.5 shrink-0 text-xl text-brand" strokeWidth={3} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function OtherServices({ currentSlug }) {
  const otherServices = services.filter(({ slug }) => slug !== currentSlug);

  return (
    <section className="bg-mist">
      <div className="home-wrap py-14 xl:pt-16 xl:pb-12">
        <h2 className="section-title">Other services</h2>
        <ul className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {otherServices.map(({ slug, title, text, Icon }) => (
            <li key={slug}>
              <Link
                href={`/services/${slug}`}
                className="group flex h-full flex-col rounded-3xl bg-white p-6 transition-shadow hover:shadow-lg"
              >
                <Icon className="text-[2.8rem] text-brand" strokeWidth={1.7} aria-hidden="true" />
                <h3 className="mt-3 text-xl font-bold group-hover:text-brand">{title}</h3>
                <p className="mt-1 mb-4 leading-snug">{text}</p>
                <FiArrowRight className="mt-auto text-2xl text-brand" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

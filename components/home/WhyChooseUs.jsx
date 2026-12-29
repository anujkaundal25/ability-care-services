import Image from "next/image";
import { FaCheckCircle, FaQuoteLeft } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

const reasons = [
  "Compassionate care",
  "A professional healthcare team",
  "Personalized support",
  "The comfort of home",
  "Independence and dignity",
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-soft">
      <div className="home-wrap grid gap-10 py-10 md:grid-cols-2 lg:min-h-78 lg:w-full lg:grid-cols-[30%_30%] lg:gap-[2%] lg:py-8">
        {/* Why Choose Us */}
        <div className="border-line md:border-r-2 md:pr-8 xl:pr-16">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="title-line" />
          <ul className="mt-3">
            {reasons.map((reason) => (
              <li
                key={reason}
                className="flex items-center gap-3 border-b border-line py-1 text-[17px] last:border-0"
              >
                <FaCheckCircle className="shrink-0 text-xl text-brand" aria-hidden="true" />
                {reason}
              </li>
            ))}
          </ul>
        </div>

        {/* Stories from Clients */}
        <div className="lg:pt-5 xl:pl-4">
          <h2 className="flex items-center gap-5 text-2xl font-bold text-black italic">
            <FaQuoteLeft className="shrink-0 text-4xl text-brand" aria-hidden="true" />
            Stories from Clients
          </h2>
          <p className="mt-4 max-w-96 leading-snug xl:ml-6">
            Our clients definitely have plenty of good things to say about our agency. Come and find out more
            about their personal experiences with us by clicking on the link.
          </p>
          <Button
            href={`${site.url}/home-health-care-stories-from-clients`}
            variant="outline"
            className="mt-6 xl:ml-6"
          >
            Read More <FiArrowRight className="text-xl" />
          </Button>
        </div>
      </div>

      {/* Photo with a slanted left edge on large screens */}
      <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[37.5%] lg:[clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]">
        <Image
          src="/home/stories.webp"
          alt="Nurse smiling with a senior man"
          fill
          sizes="(max-width: 1024px) 100vw, 40vw"
          className="object-cover object-top"
        />
      </div>
    </section>
  );
}

import { FaCalendarAlt, FaEnvelopeOpenText } from "react-icons/fa";
import AnimatedCard from "@/components/ui/AnimatedCard";
import SurveyIcon from "@/components/ui/SurveyIcon";
import { site } from "@/data/site";

// These forms are on the current Ability Care website
const actions = [
  {
    smallText: "Set an",
    bigText: "Appointment",
    href: `${site.url}/home-health-care-set-an-appointment`,
    Icon: FaCalendarAlt,
  },
  {
    smallText: "Client Satisfaction",
    bigText: "Survey",
    href: `${site.url}/home-health-care-client-satisfaction-survey`,
    Icon: SurveyIcon,
  },
  {
    smallText: "Submit your",
    bigText: "Referrals",
    href: `${site.url}/home-health-care-submit-your-referrals`,
    Icon: FaEnvelopeOpenText,
  },
];

export default function QuickActions() {
  return (
    <section className="bg-white py-7">
      <ul className="home-wrap grid gap-5 md:grid-cols-3 md:gap-0 md:divide-x-2 md:divide-line">
        {actions.map(({ smallText, bigText, href, Icon }, index) => (
          <AnimatedCard key={bigText} index={index} className="flex md:justify-center">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 text-lg leading-tight transition duration-300 ease-out hover:-translate-y-1 hover:text-brand xl:text-xl"
            >
              <Icon
                className="shrink-0 text-[2.75rem] text-brand transition duration-300 ease-out group-hover:scale-115 group-hover:-rotate-6"
                aria-hidden="true"
              />
              <span>
                {smallText}{" "}
                <strong className="block text-xl font-bold text-brand uppercase xl:text-2xl">
                  {bigText}
                  {/* Green line that grows from the left on hover */}
                  <span className="block h-0.5 origin-left scale-x-0 bg-brand transition duration-300 ease-out group-hover:scale-x-100" />
                </strong>
              </span>
            </a>
          </AnimatedCard>
        ))}
      </ul>
    </section>
  );
}

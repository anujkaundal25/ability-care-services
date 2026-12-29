import { TbCalendarHeart, TbClipboardCheck, TbUserPlus } from "react-icons/tb";
import { site } from "@/data/site";

// These forms are on the current Ability Care website
const actions = [
  {
    text: "Set an Appointment",
    href: `${site.url}/home-health-care-set-an-appointment`,
    Icon: TbCalendarHeart,
  },
  {
    text: "Client Satisfaction Survey",
    href: `${site.url}/home-health-care-client-satisfaction-survey`,
    Icon: TbClipboardCheck,
  },
  {
    text: "Submit your Referrals",
    href: `${site.url}/home-health-care-submit-your-referrals`,
    Icon: TbUserPlus,
  },
];

export default function QuickActions() {
  return (
    <section className="bg-white py-7">
      <ul className="home-wrap grid gap-5 md:grid-cols-3 md:gap-0 md:divide-x-2 md:divide-line">
        {actions.map(({ text, href, Icon }) => (
          <li key={text} className="flex md:justify-center">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-lg hover:text-brand hover:underline xl:text-xl"
            >
              <Icon className="shrink-0 text-5xl text-brand" strokeWidth={1.5} aria-hidden="true" />
              {text}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

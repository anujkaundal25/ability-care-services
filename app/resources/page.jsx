import { FiArrowUpRight } from "react-icons/fi";
import PhotoHero from "@/components/ui/PhotoHero";
import { employeeForms, resources } from "@/data/resources";

export const metadata = {
  title: "Resources",
  description: "Helpful healthcare and caregiving websites, and weekly forms for Ability Care Services employees.",
};

// The lists of links are in data/resources.js.
// The "home-page" class makes the design grow with the screen (see app/globals.css)
export default function ResourcesPage() {
  return (
    <div className="home-page overflow-x-clip">
      <PhotoHero title="Resources" image="/home/hero/2.webp" alt="Nurse and a senior man outdoors">
        Helpful healthcare and caregiving websites, and weekly forms for our employees.
      </PhotoHero>

      <section className="home-wrap grid gap-12 py-14 lg:grid-cols-[7fr_5fr] lg:gap-16 xl:py-20">
        <div>
          <h2 className="section-title">Healthcare links</h2>
          <div className="title-line" />
          <LinkList links={resources} className="mt-6" />
        </div>

        <div className="self-start rounded-3xl bg-brand-light p-6 sm:p-8">
          <h2 className="section-title">For employees</h2>
          <LinkList links={employeeForms} className="mt-5" />
        </div>
      </section>
    </div>
  );
}

// Each row opens the website in a new tab
function LinkList({ links, className }) {
  return (
    <ul className={`divide-y divide-brand/25 border-y border-brand/25 ${className}`}>
      {links.map(({ title, text, href }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 py-4"
          >
            <span>
              <span className="block text-lg leading-snug font-bold text-brand group-hover:underline">{title}</span>
              {text && <span className="mt-1 block leading-snug">{text}</span>}
              <span className="mt-1 block text-sm wrap-break-word text-ink/70">{href.replace(/^https?:\/\/(www\.)?|\/$/g, "")}</span>
            </span>
            <FiArrowUpRight className="shrink-0 text-2xl text-brand" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

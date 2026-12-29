import { FaBookMedical } from "react-icons/fa";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { resources } from "@/data/resources";

export const metadata = {
  title: "Resources",
  description: "Healthcare, caregiving and employee resources.",
};

// The list of links is in data/resources.js
export default function ResourcesPage() {
  return (
    <>
      <PageHero title="Helpful Healthcare Resources" />

      <section className="wrap sec grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => (
          <article key={resource.href} className="card flex flex-col items-start gap-3">
            <FaBookMedical className="text-2xl text-brand" />
            <h2 className="text-xl">{resource.title}</h2>
            <p className="grow">{resource.text}</p>
            <Button href={resource.href} variant="outline">
              Visit Website
            </Button>
          </article>
        ))}
      </section>
    </>
  );
}

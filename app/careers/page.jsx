import { FaBriefcase } from "react-icons/fa";
import CallToAction from "@/components/home/CallToAction";
import Button from "@/components/ui/Button";
import AnimatedCard from "@/components/ui/AnimatedCard";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import { site } from "@/data/site";

export const metadata = {
  title: "Careers",
  description: "Apply for home health and home care roles.",
};

const jobs = [
  {
    title: "Home Health",
    text: "Physical Therapists (PT), Occupational Therapists (OT), Speech Therapists (ST) and Skilled Nursing",
    href: `${site.url}/home-health-application`,
  },
  {
    title: "Home Care",
    text: "Certified Nursing Assistants (CNA) and Home Health Aides (HHA)",
    href: `${site.url}/open-positions`,
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero title="Build a Meaningful Career with Ability Care Services">
        Join a team of dedicated healthcare professionals committed to helping individuals live happy and
        fulfilling lives in their homes.
      </PageHero>

      <section className="wrap sec grid gap-6 md:grid-cols-2">
        {jobs.map((job, index) => (
          <AnimatedCard as="div" key={job.title} index={index} className="card">
            <FaBriefcase className="text-3xl text-brand" />
            <h2>{job.title} Applications</h2>
            <p className="my-4">{job.text}</p>
            <Button href={job.href}>Apply for {job.title}</Button>
          </AnimatedCard>
        ))}

        <AnimatedCard as="div" className="grid">
          <Photo src="/home/hero/5.webp" alt="Nurse with a young client" className="min-h-72 rounded-3xl" />
        </AnimatedCard>

        <div>
          <h2 className="mb-4">Why work with us</h2>
          <p>
            Help people in our community live at home, with regular training and hands-on demonstrations that
            keep our professionals up to date with industry standards.
          </p>
        </div>
      </section>

      <CallToAction title="Questions about applying?" />
    </>
  );
}

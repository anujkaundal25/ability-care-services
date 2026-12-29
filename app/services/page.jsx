import CallToAction from "@/components/home/CallToAction";
import PageHero from "@/components/ui/PageHero";
import ServiceCards from "@/components/ui/ServiceCards";

export const metadata = {
  title: "Services",
  description: "Skilled nursing, therapy and home health aide services.",
};

// The list of services is in data/site.js
export default function ServicesPage() {
  return (
    <>
      <PageHero title="Healthcare Services Designed Around You">
        Ability Care Services, Inc. provides choices for home health care solutions that serve the everyday
        needs of our clients and their families. We aim to promote independence and a high quality of life for
        those in our care.
      </PageHero>

      <section className="wrap sec">
        <ServiceCards />
      </section>

      <CallToAction title="Questions about any of these services? Reach out today." />
    </>
  );
}

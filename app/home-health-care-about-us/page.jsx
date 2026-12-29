import CallToAction from "@/components/home/CallToAction";
import AnimatedCard from "@/components/ui/AnimatedCard";
import PageHero from "@/components/ui/PageHero";
import Photo from "@/components/ui/Photo";
import { mission, site } from "@/data/site";

export const metadata = {
  title: "About Us",
  description: "Who we are, our team and our mission.",
};

export default function AboutUsPage() {
  return (
    <>
      <PageHero title="About Ability Care Services" />

      <section className="wrap sec grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-4">Who We Are</h2>
          <p>
            We have an enduring dedication to provide the highest standard of care to our clients and their
            families. It is our duty to deliver a comprehensive brand of service that serves all the needs of
            our physically and health challenged patients in the comforts of their own home. We seek to offer
            peace of mind to their loved ones, reassuring them that the people they care about are in
            extremely capable and competent hands with our team of dedicated care professionals. We believe
            that there is no better place than home which is why we seek to realize the full potential of care
            our clients are able to receive in this safe and familiar environment.
          </p>
          <p className="mt-4 font-bold text-brand">Ability Care Services, Inc. is ACHC accredited.</p>
        </div>
        <AnimatedCard as="div" className="grid">
          <Photo src="/home/hero/2.webp" alt="Nurse and a senior outdoors" className="min-h-72 rounded-3xl" />
        </AnimatedCard>

        <AnimatedCard as="div" className="grid">
          <Photo src="/home/hero/1.webp" alt="Senior with his grandchildren" className="min-h-72 rounded-3xl" />
        </AnimatedCard>
        <div>
          <h2 className="mb-4">Our Team</h2>
          <p>
            Our team of highly skilled home health care professionals are incredibly passionate about our
            cause of helping the members of our community live happy and fulfilling lives in their homes. They
            have gone through extensive screening and meet all state requirements for background checks,
            training, and experience. Our health care professionals are required to undergo regular training
            and hands-on demonstrations in order to ensure they are kept up-to-date with industry requirements
            and standards. It is through preparing ourselves that we can be better equipped to serve patients
            and solidify our reputation as one of the leading home healthcare providers in our community.
          </p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap sec">
          <h2>Our Mission</h2>
          <p className="my-4 text-xl">{mission}</p>
          <p>
            If you wish to know more about our agency and what we stand for, you may get in touch with us
            today at{" "}
            <a href={`mailto:${site.email}`} className="font-bold break-all">
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>

      <CallToAction title="Get to know our agency" />
    </>
  );
}

import Form from "@/components/Form";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/data/site";

export const metadata = {
  title: "Enrollment",
  description: "Enroll a loved one for home healthcare.",
};

const formFields = [
  { label: "First Name" },
  { label: "Last Name" },
  { label: "Address" },
  { label: "Address 2", optional: true },
  { label: "City" },
  { label: "State" },
  { label: "Country" },
  { label: "Zip Code" },
  { label: "Phone", type: "tel" },
  { label: "Your Email", type: "email" },
];

export default function EnrollmentPage() {
  return (
    <>
      <PageHero title="Enroll for Quality Home Healthcare">
        We would be more than happy to care for your loved ones at home! Help them grant the life they deserve
        by enrolling them today!
      </PageHero>

      <section className="wrap sec">
        <Form subject="Enrollment request" fields={formFields} />
        <p className="mt-6">
          Enrollment help: {site.phone} or <span className="break-all">{site.email}</span>
        </p>
      </section>
    </>
  );
}

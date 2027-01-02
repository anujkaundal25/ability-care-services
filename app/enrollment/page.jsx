import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import Form from "@/components/Form";
import PhotoHero from "@/components/ui/PhotoHero";
import { site } from "@/data/site";

export const metadata = {
  title: "Enrollment",
  description:
    "Enroll a loved one for home health care with Ability Care Services, Inc. in Clermont, Florida. Fill out our online application form.",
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

// The "home-page" class makes the design grow with the screen (see app/globals.css)
export default function EnrollmentPage() {
  return (
    <div className="home-page overflow-x-clip">
      <PhotoHero title="Enrollment" image="/home/hero/3.webp" alt="Nurse hugging a smiling senior woman">
        We would be more than happy to care for your loved ones at home! Help them grant the life they deserve by
        enrolling them today!
      </PhotoHero>
      <Application />
    </div>
  );
}

function Application() {
  return (
    <section className="home-wrap grid gap-10 py-14 lg:grid-cols-[4fr_7fr] lg:gap-16 xl:py-20">
      <div>
        <h2 className="section-title">Need assistance?</h2>
        <div className="title-line" />
        <p className="mt-5 text-lg leading-relaxed">
          If you require assistance in the process, you may call us or send a message.
        </p>
        <ul className="mt-5 space-y-3 text-lg font-semibold text-brand">
          <li>
            <a href={`tel:${site.phone}`} className="inline-flex items-center gap-3 hover:underline">
              <FaPhoneAlt className="shrink-0" aria-hidden="true" />
              {site.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 break-all hover:underline">
              <FaEnvelope className="shrink-0" aria-hidden="true" />
              {site.email}
            </a>
          </li>
        </ul>
      </div>

      <div className="rounded-3xl bg-brand-light p-6 sm:p-8">
        <h2 className="section-title mb-6">Fill out our online application form</h2>
        <Form
          subject="Enrollment request"
          fields={formFields}
          successMessage="Thank you! We received your enrollment request."
        />
      </div>
    </section>
  );
}

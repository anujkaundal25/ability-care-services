import { FaClock, FaEnvelope, FaFax, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import Form from "@/components/Form";
import PageHero from "@/components/ui/PageHero";
import { showHours, site } from "@/data/site";

export const metadata = {
  title: "Contact Us",
  description: "Contact our Clermont, Florida office.",
};

const address = `${site.addressLine1}, ${site.addressLine2}`;
const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

const contactDetails = [
  { text: address, Icon: FaMapMarkerAlt },
  { text: `Phone & After Hours: ${site.phone}`, Icon: FaPhoneAlt },
  { text: `Fax: ${site.fax}`, Icon: FaFax },
  { text: site.email, Icon: FaEnvelope },
  ...(showHours ? [{ text: `${site.weekdayHours}. ${site.weekendHours}`, Icon: FaClock }] : []),
];

const formFields = [
  { label: "Name" },
  { label: "Address" },
  { label: "Email", type: "email" },
  { label: "Phone Number", type: "tel" },
  { label: "Questions / Comments", type: "textarea", optional: true },
];

export default function ContactUsPage() {
  return (
    <>
      <PageHero title="Let's Talk About Your Care Needs">
        If you have any questions and inquiries for us at Ability Care Services INC, our coordinators are on
        standby to provide you answers and the much-needed assistance.
      </PageHero>

      <section className="wrap sec grid gap-10 md:grid-cols-2">
        <div className="space-y-5">
          {contactDetails.map(({ text, Icon }) => (
            <p key={text} className="flex gap-3 break-all sm:break-normal">
              <Icon className="mt-1 shrink-0 text-brand" />
              {text}
            </p>
          ))}
          <iframe
            title="Office map"
            src={mapUrl}
            loading="lazy"
            className="h-72 w-full rounded-2xl border-0"
          />
        </div>

        <Form subject="Website inquiry" fields={formFields} />
      </section>
    </>
  );
}

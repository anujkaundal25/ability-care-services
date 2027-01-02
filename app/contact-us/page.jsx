import { FaCalendarAlt, FaClock, FaEnvelope, FaFax, FaMapMarkerAlt, FaPhoneAlt, FaRegEnvelope, FaUsers } from "react-icons/fa";
import { LuMessageSquareMore, LuSend, LuShieldCheck, LuUserRound } from "react-icons/lu";
import Form from "@/components/Form";
import ContactHero from "@/components/contact/ContactHero";
import { showHours, site } from "@/data/site";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Ability Care Services, Inc. in Clermont, Florida. Call us, send an email, or fill out our online contact form.",
};

const address = `${site.addressLine1}, ${site.addressLine2}`;
const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

const contactDetails = [
  { label: "Address", text: address, Icon: FaMapMarkerAlt },
  { label: "Available 24/7", text: site.phone, href: `tel:${site.phone}`, Icon: FaPhoneAlt },
  { label: "Fax", text: site.fax, Icon: FaFax },
  { label: "Email", text: site.email, href: `mailto:${site.email}`, Icon: FaEnvelope },
  ...(showHours ? [{ label: "Office hours", text: `${site.weekdayHours}. ${site.weekendHours}`, Icon: FaClock }] : []),
];

const formFields = [
  { label: "Name", placeholder: "Your full name", icon: <LuUserRound />, autoComplete: "name" },
  { label: "Address", placeholder: "Your address", icon: <FaMapMarkerAlt />, autoComplete: "street-address" },
  { label: "Email", type: "email", placeholder: "Your email address", icon: <FaRegEnvelope />, autoComplete: "email" },
  { label: "Phone Number", type: "tel", placeholder: "Your phone number", icon: <FaPhoneAlt />, autoComplete: "tel" },
  {
    label: "Questions / Comments",
    type: "textarea",
    placeholder: "How can we help you?",
    icon: <LuMessageSquareMore />,
    optional: true,
  },
];

const promises = [
  { title: "Quick Response", text: "We aim to reply promptly.", Icon: LuShieldCheck },
  { title: "Supportive Team", text: "Friendly and knowledgeable staff.", Icon: FaUsers },
  { title: "Flexible Assistance", text: "We’re here when you need us.", Icon: FaCalendarAlt },
];

// The "home-page" class makes the design grow with the screen (see app/globals.css)
export default function ContactUsPage() {
  return (
    <div className="home-page relative overflow-x-clip bg-white">
      <ContactHero />

      <section className="home-wrap grid gap-14 pt-10 pb-12 lg:grid-cols-[2fr_3fr] lg:gap-10 xl:grid-cols-[28.5rem_1fr] xl:gap-[3.6rem] xl:pt-4">
        <ContactDetails />
        <FormCard />
      </section>

      <Promises />
      <Leaves />
    </div>
  );
}

function ContactDetails() {
  return (
    <div>
      <h2 className="text-[2rem] leading-tight font-bold text-[#0b3d26] xl:text-[2.3rem]">Get in Touch with Us</h2>
      <p className="mt-2 text-[1.08rem] leading-[1.6rem]">
        We’re here to help! Reach out to us using any of the options below, or fill out the form
        <span className="max-lg:hidden"> on the right</span>.
      </p>

      <ul className="mt-5">
        {contactDetails.map(({ label, text, href, Icon }) => (
          <li key={label} className="group flex items-center gap-5">
            <span className="grid size-[3.3rem] shrink-0 place-items-center rounded-2xl bg-[#e2f3d8] text-[1.45rem] text-[#06642f]">
              <Icon aria-hidden="true" />
            </span>
            <span className="min-w-0 grow border-b border-line py-3 leading-snug group-last:border-0">
              <span className="block text-[0.98rem]">{label}</span>
              {href ? (
                <a href={href} className="text-[1.1rem] font-bold wrap-anywhere text-brand hover:underline">
                  {text}
                </a>
              ) : (
                <span className="font-semibold">{text}</span>
              )}
            </span>
          </li>
        ))}
      </ul>

      <iframe
        title="Office map"
        src={mapUrl}
        loading="lazy"
        className="mt-4 h-64 w-full rounded-3xl border-0 bg-brand-light xl:h-[14.7rem]"
      />
    </div>
  );
}

function FormCard() {
  return (
    <div className="relative self-start">
      {/* Light green shape behind the card */}
      <div className="absolute top-5 -right-3 -bottom-5 left-0 rounded-[2.5rem] bg-linear-to-tr from-[#d5efdd] to-[#e4f4e6] xl:-right-5 xl:-bottom-7" />

      <div className="relative rounded-[1.9rem] bg-linear-to-r from-[#0b5a3d] to-[#1c7557] shadow-[0_0.6rem_1.8rem_-0.6rem_rgb(6_80_47/0.35)]">
        <div className="px-5 pt-6 pb-3 text-white sm:px-[2.6rem]">
          <h2 className="text-[1.4rem] leading-tight font-bold sm:text-[1.7rem] xl:text-[2rem]">
            Fill Out Our Online Contact Form
          </h2>
          <p className="mt-1.5 leading-snug xl:text-[1.06rem]">
            Send us your questions, and we’ll get back to you as soon as possible.
          </p>
        </div>

        {/* Wavy top edge of the white part */}
        <svg viewBox="0 0 875 60" preserveAspectRatio="none" aria-hidden="true" className="block h-[3.2rem] w-full">
          <path d="M420 12 C600 -2 740 -2 800 8 C852 17 875 36 875 60 H420 Z" fill="#dff2e4" />
          <path d="M0 61 C0 26 24 6 72 4 C240 -2 330 12 470 7 C600 2 720 18 785 21 C842 25 875 40 875 61 Z" fill="#fff" />
        </svg>

        <div className="-mt-px rounded-b-[1.9rem] bg-white px-5 pb-4 sm:px-[2.6rem]">
          <Form
            subject="Website inquiry"
            fields={formFields}
            successMessage="Thank you! We received your message and our team will get in touch with you."
            buttonText={
              <>
                <LuSend className="text-2xl" aria-hidden="true" /> Send Message
              </>
            }
            buttonClass="rounded-xl bg-linear-to-r from-[#2f8f2d] to-[#05562f] py-4 text-lg shadow-[0_0.5rem_1rem_-0.4rem_rgb(6_80_47/0.5)] hover:brightness-90"
          />
        </div>
      </div>
    </div>
  );
}

function Promises() {
  return (
    <ul className="home-wrap relative z-10 flex flex-col gap-6 pt-4 pb-14 max-md:max-w-sm md:flex-row md:justify-center md:divide-x-2 md:divide-[#f3e3b5]">
      {promises.map(({ title, text, Icon }) => (
        <li key={title} className="flex items-center gap-5 md:px-5 xl:px-12">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#e6f5dc] text-[1.9rem] text-[#06642f]">
            <Icon aria-hidden="true" />
          </span>
          <span className="leading-snug">
            <strong className="block text-[1.08rem]">{title}</strong>
            {text}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Large screens: the leaves in the bottom right corner. Each leaf is [x, y, turn, size, colour].
const leaves = [
  [20, 92, -70, 0.9, "#4f9e2f"],
  [38, 72, -45, 1, "#6db33a"],
  [62, 84, -20, 1, "#3f8f2c"],
  [72, 56, -30, 1.05, "#7cc043"],
  [98, 70, 5, 1, "#57a632"],
  [112, 42, -12, 1.1, "#6db33a"],
  [132, 66, 25, 1, "#3f8f2c"],
  [146, 34, 12, 1.1, "#7cc043"],
  [152, 88, 40, 1, "#57a632"],
  [90, 98, -50, 0.9, "#7cc043"],
  [122, 98, 10, 0.9, "#4f9e2f"],
];

function Leaves() {
  return (
    <svg
      viewBox="0 0 160 100"
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 hidden w-[9rem] xl:block"
    >
      {leaves.map(([x, y, turn, size, color]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
          <path d="M0 14 C-16 6 -16 -12 0 -24 C16 -12 16 6 0 14 Z" fill={color} />
          <path d="M0 12 V-16" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2" />
        </g>
      ))}
    </svg>
  );
}

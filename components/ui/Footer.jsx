import Link from "next/link";
import Image from "next/image";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaRegClock } from "react-icons/fa";
import { quickLinks, resourceLinks, services, site } from "@/data/site";

const serviceLinks = services.map((service) => ({
  label: service.title,
  href: "/#services",
}));

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white">
      <div className="home-wrap pt-8 pb-6">
        <div className="grid gap-9 sm:grid-cols-2 xl:grid-cols-[19rem_8rem_12rem_13rem_18rem] xl:justify-between xl:gap-4">
          {/* Logo and tagline */}
          <div className="border-line xl:border-r">
            <Image
              src="/images/logo.png"
              alt="Ability Care Services"
              width={435}
              height={75}
              className="h-auto w-64"
            />
            <p className="mt-4 max-w-64">
              Quality health care solutions for people who wish to stay at home.
            </p>
          </div>

          <FooterColumn title="Quick Links" links={quickLinks} />
          <FooterColumn title="Resources" links={resourceLinks} />
          <FooterColumn title="Our Services" links={serviceLinks} />

          {/* Contact information */}
          <div id="contact" className="scroll-mt-28 border-line xl:border-l xl:pl-6">
            <h2 className="text-base font-bold tracking-normal">Contact Information</h2>
            <address className="mt-2 space-y-2 text-sm not-italic">
              <ContactRow Icon={FaMapMarkerAlt}>
                {site.addressLine1},
                <br />
                {site.addressLine2}
                <br />
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline"
                >
                  View Map & Directions
                </a>
              </ContactRow>
              <ContactRow Icon={FaPhoneAlt}>
                Phone: <a href={`tel:${site.phone}`}>{site.phone}</a>
                <br />
                After Hours: <a href={`tel:${site.afterHoursPhone}`}>{site.afterHoursPhone}</a>
              </ContactRow>
              <ContactRow Icon={FaEnvelope}>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </ContactRow>
              <ContactRow Icon={FaRegClock}>
                {site.weekdayHours}
                <br />
                {site.weekendHours}
              </ContactRow>
            </address>
          </div>
        </div>

        <p className="mt-6 border-t-2 border-line pt-3 text-center text-sm">
          © {year} Ability Care Services, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-base font-bold tracking-normal">{title}</h2>
      <ul className="mt-2 space-y-0.5 text-[15px]">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="hover:text-brand hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactRow({ Icon, children }) {
  return (
    <div className="flex gap-4">
      <Icon className="mt-0.5 shrink-0 text-base text-brand" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

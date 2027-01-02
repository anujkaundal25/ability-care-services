import Image from "next/image";
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaRegClock } from "react-icons/fa";
import { TbRosetteDiscountCheck } from "react-icons/tb";
import AnimatedCard from "@/components/ui/AnimatedCard";
import { credentials, quickLinks, resourceLinks, services, showHours, site, socialLinks } from "@/data/site";

const serviceLinks = services.map((service) => ({
  label: service.title,
  href: "/#services",
}));

const socialIcons = [
  { label: "Facebook", href: socialLinks.facebook, Icon: FaFacebookF },
  { label: "Instagram", href: socialLinks.instagram, Icon: FaInstagram },
  { label: "LinkedIn", href: socialLinks.linkedin, Icon: FaLinkedinIn },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white">
      <div className="home-wrap pt-8 pb-3 xl:max-w-[84.5rem] xl:pt-[1.8rem]">
        <div className="grid gap-9 sm:grid-cols-2 xl:grid-cols-[minmax(16rem,19.6rem)_11.2rem_12rem_minmax(14rem,1fr)_21.4rem] xl:gap-0 xl:[&>*:nth-child(2)]:pl-[3.3rem] xl:[&>*:nth-child(2)]:-mr-[3.3rem] xl:[&>*:nth-child(3)]:ml-[3.3rem] xl:[&>*:nth-child(4)]:ml-[3.3rem]">
          {/* Logo and tagline */}
          <div className="border-line xl:border-r">
            <Image
              src="/images/logo.png"
              alt="Ability Care Services"
              width={435}
              height={75}
              className="h-auto w-64 xl:w-[16rem]"
            />
            <p className="mt-4 max-w-64">
              Quality health care solutions for people who wish to stay at home.
            </p>
            <ul className="mt-3 space-y-1 font-semibold text-brand">
              {credentials.map((credential) => (
                <li key={credential} className="flex items-center gap-2">
                  <TbRosetteDiscountCheck className="text-2xl" aria-hidden="true" />
                  {credential}
                </li>
              ))}
            </ul>
            <ul className="mt-4 flex gap-3">
              {socialIcons.map((icon) => (
                <SocialIcon key={icon.label} {...icon} />
              ))}
            </ul>
          </div>

          <FooterColumn title="Quick Links" links={quickLinks} />
          <FooterColumn title="Resources" links={resourceLinks} />
          <FooterColumn title="Our Services" links={serviceLinks} />

          {/* Contact information */}
          <AnimatedCard
            as="div"
            id="contact"
            className="scroll-mt-28 rounded-2xl bg-linear-to-b from-[#f4f9f4] to-[#eaf5ea] p-5 xl:py-3 xl:pr-3 xl:pl-[1.8rem]"
          >
            <h2 className="text-base font-bold tracking-normal">Contact Information</h2>
            <address className="mt-2 space-y-2 text-[0.92rem] leading-[1.25rem] not-italic">
              <ContactRow Icon={FaMapMarkerAlt}>
                {site.addressLine1},
                <br />
                {site.addressLine2}
                <br />
                {/* Not active yet. The address is "mapUrl" in data/site.js */}
                <span className="text-brand">View Map & Directions</span>
              </ContactRow>
              <ContactRow Icon={FaPhoneAlt}>
                Available 24/7: <a href={`tel:${site.phone}`}>{site.phone}</a>
                <br />
                Fax: {site.fax}
              </ContactRow>
              <ContactRow Icon={FaEnvelope}>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </ContactRow>
              {showHours && (
                <ContactRow Icon={FaRegClock}>
                  {site.weekdayHours}
                  <br />
                  {site.weekendHours}
                </ContactRow>
              )}
            </address>
          </AnimatedCard>
        </div>

        <p className="mt-6 border-t border-[#cfdad4] xl:mt-3 pt-3 text-center text-sm">
          © {year} Ability Care Services, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// The names are plain text for now, without links
function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-base font-bold tracking-normal">{title}</h2>
      <ul className="mt-2 space-y-1 text-[1.02rem]">
        {links.map((link) => (
          <li key={link.label} className="whitespace-nowrap">
            {link.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

// It is a link only when the address is added in data/site.js
function SocialIcon({ label, href, Icon }) {
  const className = "grid size-[1.9rem] place-items-center rounded-full bg-brand text-white";

  return (
    <li>
      {href ? (
        <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className={className}>
          <Icon />
        </a>
      ) : (
        <span className={className}>
          <Icon aria-hidden="true" />
        </span>
      )}
    </li>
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

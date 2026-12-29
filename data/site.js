// Shared website content. Edit text, links and contact details here.

import { LuHeartPulse, LuMessageCircleMore, LuStethoscope } from "react-icons/lu";
import { TbBarbell, TbHome, TbNurse, TbRun, TbStretching } from "react-icons/tb";
import HomeHeartIcon from "@/components/ui/HomeHeartIcon";

// AHA, BLS and CPR classes are paused. Change this to true to bring back the CPR page,
// its links, the CPR card on the home page and the class offer popup.
export const showCprClasses = false;

export const accreditation = "ACHC Accredited";

// The opening hours are hidden. Change this to true to show them in the footer and on the Contact page.
export const showHours = false;

// Contact details
export const site = {
  url: "https://abilitycareservices.com",
  phone: "352-227-1411", // also the after hours number
  fax: "352-988-6464",
  email: "administrator@abilitycareservices.com",
  addressLine1: "635 W. Highway 50, Suite E",
  addressLine2: "Clermont, FL 34711",
  weekdayHours: "Mon – Fri: 9 AM – 5 PM",
  weekendHours: "Sat – Sun: Closed",
};

export const mission =
  "We strive to provide a comprehensive brand of care that radiates throughout the entire home, giving hope and touching the lives of those we serve. It is our duty to deliver services that are in conformity with the law and the highest standard of ethics. We aim to preserve the dignity of our patients through exceptional care delivery that promotes independence and quality of life.";

// Short version for the home page
export const shortMission =
  "To provide comprehensive, high-quality home healthcare that radiates hope, dignity, and independence, while upholding the highest standards of care and ethics.";

// Header menu
export const headerMenu = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" }, // also opens the list of services
  { label: "Careers", href: "/careers" },
  { label: "Enrollment", href: "/enrollment" },
  { label: "Resources", href: "/resources" }, // also opens the list of resource links
  { label: "Contact Us", href: "/contact-us" }, // on large screens this is the green button
];

// Footer column
export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Careers", href: "/careers" },
  { label: "Enrollment", href: "/enrollment" },
];

// Also used in the "Resources" list in the header
export const resourceLinks = [
  { label: "Healthcare links", href: "/resources" },
  { label: "CEU Choice", href: "/ceu-choice" },
  ...(showCprClasses ? [{ label: "CPR Info", href: "/cpr-information" }] : []),
  { label: "Client Survey", href: "/survey" },
  { label: "Referrals", href: "/referrals" },
  { label: "Client Stories", href: "/stories" },
];

// Social media pages. Add the page address in "href" to turn the icon into a link.
export const socialLinks = {
  facebook: "",
  instagram: "",
  linkedin: "",
};

// Service cards on the home page
export const homeServices = [
  { title: "Skilled Nursing", text: "Professional nursing care at home.", Icon: LuStethoscope },
  { title: "Physical Therapy", text: "Improve mobility, strength, and overall function.", Icon: TbBarbell },
  { title: "Occupational Therapy", text: "Build independence in everyday activities.", Icon: TbStretching },
  { title: "Speech Therapy", text: "Support for speech, language, and communication.", Icon: LuMessageCircleMore },
  { title: "Home Health Aide", text: "Assistance with personal care and daily needs.", Icon: HomeHeartIcon },
  ...(showCprClasses
    ? [{ title: "CPR Training", text: "CPR certification and life-saving skills training.", Icon: LuHeartPulse }]
    : []),
];

// Used on the About and Services pages, the header dropdown and the footer
export const services = [
  {
    title: "Skilled Nursing",
    slug: "skilled-nursing", // /services#skilled-nursing
    text: "Nursing care provided in the home.",
    Icon: TbNurse,
  },
  {
    title: "Physical Therapy",
    slug: "physical-therapy", // /services#physical-therapy
    text: "Therapy focused on movement, strength and mobility.",
    Icon: TbBarbell,
  },
  {
    title: "Occupational Therapy",
    slug: "occupational-therapy", // /services#occupational-therapy
    text: "Therapy that supports everyday activities.",
    Icon: TbRun,
  },
  {
    title: "Speech Therapy",
    slug: "speech-therapy", // /services#speech-therapy
    text: "Therapy that supports speech and communication.",
    Icon: LuMessageCircleMore,
  },
  {
    title: "Home Health Aide",
    slug: "home-health-aide", // /services#home-health-aide
    text: "Help with personal care and daily needs at home.",
    Icon: TbHome,
  },
];

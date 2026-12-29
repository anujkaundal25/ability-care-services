// Shared website content. Edit text, links and contact details here.

import { LuMessageCircleMore } from "react-icons/lu";
import { TbBarbell, TbHome, TbNurse, TbRun } from "react-icons/tb";

// Contact details
export const site = {
  url: "https://abilitycareservices.com",
  phone: "352-227-1411",
  afterHoursPhone: "407-729-8600",
  email: "administrator@abilitycareservices.com",
  addressLine1: "635 W. Highway 50, Suite E",
  addressLine2: "Clermont, FL 34711",
  mapUrl: "https://abilitycareservices.com/home-health-care-our-location",
  weekdayHours: "Monday – Friday: 9 AM – 5 PM",
  weekendHours: "Saturday – Sunday: Closed",
};

export const mission =
  "We strive to provide a comprehensive brand of care that radiates throughout the entire home, giving hope and touching the lives of those we serve. It is our duty to deliver services that are in conformity with the law and the highest standard of ethics. We aim to preserve the dignity of our patients through exceptional care delivery that promotes independence and quality of life.";

// Header menu. These are plain names for now, without links.
// To turn one into a link later, add its page, e.g. { label: "Careers", href: "/careers" }
export const headerMenu = [
  { label: "Home" },
  { label: "About Us" },
  { label: "Services" }, // also opens the list of services
  { label: "Careers" },
  { label: "Enrollment" },
  { label: "Resources" },
  { label: "CEU Choice" },
  { label: "Contact Us" }, // on large screens this is the green button
  { label: "CPR Info" },
];

// Footer columns. "/#about" means: the section with id="about" on the home page.
export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
];

export const resourceLinks = [{ label: "CEU Choice website", href: "http://www.ceuchoice.com/" }];

// Used on the home page, the Services page, the header dropdown and the footer
export const services = [
  {
    title: "Skilled Nursing",
    text: "Nursing care provided in the home.",
    image: "/home/hero/5.webp",
    Icon: TbNurse,
  },
  {
    title: "Physical Therapy",
    text: "Therapy focused on movement, strength and mobility.",
    image: "/home/hero/2.webp",
    Icon: TbBarbell,
  },
  {
    title: "Occupational Therapy",
    text: "Therapy that supports everyday activities.",
    image: "/home/hero/1.webp",
    Icon: TbRun,
  },
  {
    title: "Speech Therapy",
    text: "Therapy that supports speech and communication.",
    image: "/home/hero/3.webp",
    Icon: LuMessageCircleMore,
  },
  {
    title: "Home Health Aide",
    text: "Help with personal care and daily needs at home.",
    image: "/home/hero/4.webp",
    Icon: TbHome,
  },
];

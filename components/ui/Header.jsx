"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import Button from "@/components/ui/Button";
import { headerMenu, services, site } from "@/data/site";

// On large screens "Contact Us" is the green button, so it is not repeated in the menu
const desktopMenu = headerMenu.filter((item) => item.label !== "Contact Us");

export default function Header() {
  const currentPath = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="home-wrap flex h-20 items-center justify-between gap-5">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Ability Care Services"
            width={435}
            height={75}
            priority
            className="h-auto w-44 sm:w-64"
          />
        </Link>

        {/* Desktop menu */}
        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-5 text-[15px] font-medium">
            {desktopMenu.map((item) => (
              <DesktopItem
                key={item.label}
                item={item}
                isCurrent={item.label === "Home" && currentPath === "/"}
              />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          {/* Phone number */}
          <a
            href={`tel:${site.phone}`}
            aria-label={`Call ${site.phone}`}
            className="flex items-center gap-2 font-medium whitespace-nowrap"
          >
            <FaPhoneAlt className="text-lg text-brand" />
            <span className="hidden sm:inline">{site.phone}</span>
          </a>

          <div className="hidden md:block">
            <Button href="/#contact" className="px-5! py-1.5! whitespace-nowrap">
              Contact Us
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="text-3xl xl:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Menu"
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white shadow-lg xl:hidden"
        >
          <ul className="home-wrap pb-4 font-semibold">
            {headerMenu.map((item) => (
              <li key={item.label} className="border-b border-line last:border-0">
                <MenuText item={item} onClick={() => setIsMenuOpen(false)} className="block py-3" />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

// A menu name. It is a link only when the item has an "href" in data/site.js.
function MenuText({ item, onClick, className, children }) {
  if (!item.href) {
    return (
      <span className={className}>
        {item.label}
        {children}
      </span>
    );
  }

  return (
    <Link href={item.href} onClick={onClick} className={className}>
      {item.label}
      {children}
    </Link>
  );
}

// One item in the desktop menu. "Services" also opens a list when the mouse is over it.
function DesktopItem({ item, isCurrent }) {
  const hasServiceList = item.label === "Services";
  const color = isCurrent ? "border-brand text-brand" : "border-transparent";

  return (
    <li className="group relative cursor-default whitespace-nowrap">
      <MenuText item={item} className={`flex items-center gap-1 border-b-2 pt-2 pb-1.5 ${color}`}>
        {hasServiceList && <FiChevronDown aria-hidden="true" />}
      </MenuText>

      {hasServiceList && (
        <ul className="invisible absolute top-full left-0 w-56 rounded-lg bg-white p-2 opacity-0 shadow-xl transition-opacity group-hover:visible group-hover:opacity-100">
          {services.map((service) => (
            <li key={service.title} className="px-4 py-2">
              {service.title}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

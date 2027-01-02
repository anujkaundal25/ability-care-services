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

// This menu item opens a list with a link to each service page
const menuLists = {
  Services: services.map((service) => ({ label: service.title, href: `/services/${service.slug}` })),
};

export default function Header() {
  const currentPath = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="home-wrap flex h-20 items-center justify-between gap-4 xl:h-[4.85rem]">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Ability Care Services"
            width={435}
            height={75}
            priority
            className="h-auto w-44 sm:w-64 xl:w-[17.3rem]"
          />
        </Link>

        {/* Desktop menu */}
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-[1.7rem] text-[1.02rem] font-medium">
            {desktopMenu.map((item) => (
              <DesktopItem
                key={item.label}
                item={item}
                isCurrent={currentPath === (item.label === "Home" ? "/" : item.href)}
              />
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 xl:gap-[1rem]">
          {/* Phone number */}
          <a
            href={`tel:${site.phone}`}
            aria-label={`Call ${site.phone}`}
            className="flex items-center gap-2 font-semibold whitespace-nowrap text-brand sm:rounded-xl sm:border sm:border-brand/40 sm:px-4 sm:py-2 xl:text-[1.08rem]"
          >
            <FaPhoneAlt className="text-lg text-brand" />
            <span className="hidden sm:inline">{site.phone}</span>
          </a>

          <div className="hidden md:block">
            <Button href="/contact-us" className="rounded-xl! px-5! py-1.5! whitespace-nowrap">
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
          <ul className="home-wrap cursor-pointer pb-4 font-semibold">
            {headerMenu.map((item) => (
              <li key={item.label} className="border-b border-line last:border-0">
                <MenuText item={item} onClick={() => setIsMenuOpen(false)} className="block py-3" />
                {menuLists[item.label] && (
                  <ul className="pb-3 pl-4 font-medium">
                    {menuLists[item.label].map((link) => (
                      <li key={link.label}>
                        <MenuText item={link} onClick={() => setIsMenuOpen(false)} className="block py-1.5" />
                      </li>
                    ))}
                  </ul>
                )}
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

// One item in the desktop menu. Some items open a list with the mouse or the keyboard.
function DesktopItem({ item, isCurrent }) {
  const list = menuLists[item.label];
  const color = isCurrent ? "border-brand text-brand" : "border-transparent";

  return (
    <li className="group relative cursor-pointer whitespace-nowrap">
      {list ? (
        <button type="button" aria-haspopup="true" className="flex items-center gap-1.5 pt-2 pb-2">
          {item.label} <FiChevronDown aria-hidden="true" />
        </button>
      ) : (
        <MenuText item={item} className={`block border-b-[3px] pt-2 pb-1.5 ${color}`} />
      )}

      {list && (
        <ul className="invisible absolute top-full left-0 w-56 rounded-lg bg-white p-2 opacity-0 shadow-xl transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
          {list.map((link) => (
            <li key={link.label}>
              <MenuText
                item={link}
                onClick={(event) => event.currentTarget.blur()} // closes the list after a click
                className={`block rounded px-4 py-2 ${link.href ? "hover:bg-brand-light hover:text-brand" : ""}`}
              />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

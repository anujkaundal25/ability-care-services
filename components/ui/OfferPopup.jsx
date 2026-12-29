"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";

const SHOW_TIME = 3000; // milliseconds the popup stays on screen

// Special offer picture. It shows each time the website is opened or refreshed, then closes itself.
// To change the offer, replace public/home/offer.webp and update the "alt" text below.
export default function OfferPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Open the popup when the website opens
  useEffect(() => setIsOpen(true), []);

  // Close it after SHOW_TIME. The time starts when the picture has loaded.
  useEffect(() => {
    if (!isLoaded) return;

    const timer = setTimeout(() => setIsOpen(false), SHOW_TIME);
    return () => clearTimeout(timer);
  }, [isLoaded]);

  // The Escape key also closes it
  useEffect(() => {
    const closeOnEscape = (event) => event.key === "Escape" && setIsOpen(false);

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  if (!isOpen) return null;

  return (
    <div
      onClick={() => setIsOpen(false)}
      className={`offer-popup fixed inset-0 z-50 grid place-items-center bg-black/60 p-5 ${isLoaded ? "" : "invisible"}`}
    >
      <div
        role="dialog"
        aria-label="Special offer"
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-2xl"
      >
        <Image
          src="/home/offer.webp"
          alt="Special offer: $10.00 off summer sale. Requires confirmed registration at least 1 week in advance of course."
          width={1124}
          height={596}
          loading="eager"
          sizes="(max-width: 712px) 100vw, 672px"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsOpen(false)}
          className="h-auto w-full rounded-lg shadow-2xl"
        />
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close offer"
          className="absolute -top-3 -right-3 grid size-10 cursor-pointer place-items-center rounded-full bg-white text-2xl text-black shadow-lg"
        >
          <FiX />
        </button>
      </div>
    </div>
  );
}

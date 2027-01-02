"use client";

import Link from "next/link";
import { useState } from "react";
import { FaRunning } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import AnimatedCard from "@/components/ui/AnimatedCard";
import { homeServices, services } from "@/data/site";

// Icon colours of each card. "Icon" replaces the icon from data/site.js.
const looks = {
  "Skilled Nursing": { color: "bg-[#d9f5d6] text-brand" },
  "Physical Therapy": { color: "bg-[#ebe4fa] text-[#4a2aa5]" },
  "Occupational Therapy": { color: "bg-[#ffe6dc] text-[#f4470b]", Icon: FaRunning },
  "Speech Therapy": { color: "bg-[#dcf2fd] text-[#0a7fc4]" },
  "Home Health Aide": { color: "bg-[#d9f5d6] text-brand", Icon: HouseIcon },
};

// Our services as a row of cards. The chosen card turns green and shows its description.
export default function CareServices() {
  const [chosen, setChosen] = useState("Home Health Aide");

  return (
    <section id="services" className="relative scroll-mt-20 overflow-hidden bg-[#fdfdfa]">
      {/* Soft green curve in the top right corner */}
      <svg
        viewBox="0 0 250 130"
        aria-hidden="true"
        className="absolute top-0 right-0 w-[45%] max-w-[22rem] xl:w-[23.5%] xl:max-w-none"
      >
        <defs>
          <linearGradient id="services-curve" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f1f9ec" />
            <stop offset="1" stopColor="#d5efcd" />
          </linearGradient>
        </defs>
        <path d="M0 0 C50 60 140 118 250 130 V0 Z" fill="url(#services-curve)" />
      </svg>

      <div className="home-wrap relative py-14 xl:py-16">
        <p className="inline-block rounded-full bg-[#dcf3d5] px-4 py-1.5 text-[0.82rem] font-semibold sm:text-base">
          Compassionate • Professional • Personalized Care
        </p>

        <h2 className="section-title mt-5">
          Care services we bring <br className="hidden sm:block" />
          to{" "}
          <span className="relative inline-block whitespace-nowrap">
            your home
            {/* Yellow brush line */}
            <svg
              viewBox="0 0 256 12"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute -bottom-[0.14em] left-0 h-[0.17em] w-full"
            >
              <path d="M2 8 C70 1 180 0 254 4 C256 5 256 8 253 8 C180 5 80 7 4 12 C0 12 0 9 2 8 Z" fill="#ffc81f" />
            </svg>
          </span>
          <HouseIcon className="ml-[0.35em] inline-block align-[-0.16em] text-brand" />
        </h2>

        <p className="mt-5 max-w-[42rem] text-lg leading-relaxed">
          The highest standard of care, delivered with compassion and professionalism by the most dedicated
          staff. Choose a service to learn more.
        </p>

        <ul className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-6 md:gap-5 xl:mt-10 xl:flex xl:gap-6">
          {homeServices.map((service, index) => (
            <Card
              key={service.title}
              index={index}
              service={service}
              isChosen={service.title === chosen}
              onChoose={() => setChosen(service.title)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}

function Card({ index, service, isChosen, onChoose }) {
  const { title, text } = service;
  const slug = services.find((item) => item.title === title)?.slug;
  const look = looks[title] ?? looks["Skilled Nursing"];
  const Icon = look.Icon ?? service.Icon;
  const isTinted = index % 2 === 1; // every 2nd card has a light green background
  const [firstWord, ...otherWords] = title.split(" ");
  // The arrow button. On hover a second colour (before:) fills it from left to right.
  const arrow =
    "relative isolate grid size-12 place-items-center overflow-hidden rounded-full text-2xl transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-[scale] before:duration-500 before:ease-out group-hover:before:scale-x-100 motion-reduce:before:transition-none";

  return (
    <AnimatedCard
      index={index}
      className={`group relative flex min-h-[20.7rem] flex-col items-center rounded-[1.75rem] px-3 pt-5 pb-5 text-center transition-[background-color,color,flex-grow,scale,box-shadow] duration-300 hover:scale-y-105 max-md:last:odd:col-span-2 md:col-span-2 md:nth-[n+4]:col-span-3 xl:basis-0 ${
        isChosen
          ? "bg-[#06642f] text-white shadow-[0_0.6rem_1.4rem_-0.4rem_rgb(6_100_47/0.5)] xl:-my-1 xl:grow-[1.25]"
          : `${isTinted ? "bg-[#d9f0cf]" : "bg-white"} shadow-[0_0.2rem_0.9rem_rgb(16_91_73/0.14)] hover:shadow-[0_0.4rem_1.4rem_rgb(16_91_73/0.24)] xl:grow`
      }`}
    >
      {isChosen && <Sparks />}

      <span
        className={`grid size-[5.6rem] shrink-0 place-items-center rounded-full transition-colors duration-300 ${
          isChosen ? "bg-[#2c8a45] text-white" : `${look.color} ${isTinted ? "bg-white!" : ""}`
        }`}
      >
        <Icon className="text-[3.2rem]" aria-hidden="true" />
      </span>

      <h3 className="mt-3 text-xl leading-[1.2] font-bold xl:text-[1.35rem]">
        {/* The button covers the whole card */}
        <button
          type="button"
          onClick={onChoose}
          aria-expanded={isChosen}
          className="cursor-pointer after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-red-600"
        >
          {firstWord}
          <br />
          {otherWords.join(" ")}
        </button>
      </h3>

      <p hidden={!isChosen} className="mt-2 max-w-[15rem] text-lg leading-snug">
        {text}
      </p>

      <div className="mt-auto pt-3">
        {isChosen ? (
          <Link
            href={slug ? `/services/${slug}` : "/contact-us"}
            aria-label={`${slug ? "Learn more" : "Contact us"} about ${title}`}
            className={`${arrow} z-10 bg-white text-ink before:bg-[#ffc81f] focus-visible:outline-white`}
          >
            <FiArrowRight />
          </Link>
        ) : (
          <span className={`${arrow} ${isTinted ? "bg-white" : "bg-[#dff3e0]"} before:bg-brand group-hover:text-white`}>
            <FiArrowRight aria-hidden="true" />
          </span>
        )}
      </div>
    </AnimatedCard>
  );
}

// Three yellow lines at the top right corner of the chosen card
function Sparks() {
  return (
    <svg
      viewBox="0 0 44 40"
      aria-hidden="true"
      className="pointer-events-none absolute -top-9 -right-3 w-12 xl:-top-11 xl:-right-7 xl:w-14"
    >
      <path d="M8 4 L5 20 M27 11 L17 25 M41 28 L25 35" stroke="#ffc81f" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  );
}

// House with a chimney and a heart
function HouseIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M1.5 11.5 L12 2 L22.5 11.5 M4.5 9.5 V21.5 H19.5 V9.5 M16.5 5.5 V3 H19.5 V8.5" />
      <path d="M12 17.8 C9.3 15.9 8.2 14.7 8.2 13.1 C8.2 10.9 10.9 10.5 12 12.4 C13.1 10.5 15.8 10.9 15.8 13.1 C15.8 14.7 14.7 15.9 12 17.8 Z" />
    </svg>
  );
}

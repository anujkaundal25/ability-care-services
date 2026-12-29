"use client";

import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { RiDoubleQuotesL } from "react-icons/ri";
import { site } from "@/data/site";

// Add more client stories here. A story with "href" shows a "Read More" link instead of stars.
const stories = [
  {
    text: "“The care and support we received from Ability Care Services has been truly wonderful. The team is professional, kind, and always goes above and beyond.”",
    author: "A Grateful Family",
  },
  {
    text: "Our clients definitely have plenty of good things to say about our agency. Come and find out more about their personal experiences with us.",
    href: `${site.url}/home-health-care-stories-from-clients`,
  },
];

export default function ClientStories() {
  const [current, setCurrent] = useState(0);
  const story = stories[current];

  return (
    <div className="relative z-10 max-xl:mx-auto max-xl:mt-8 max-xl:max-w-3xl max-xl:px-5 xl:absolute xl:top-[21.1rem] xl:left-[15.05rem] xl:h-[11.7rem] xl:w-[62.2rem]">
      <CardShape />

      <div className="relative flex flex-col gap-5 max-xl:rounded-3xl max-xl:bg-white max-xl:p-6 max-xl:shadow-lg sm:flex-row sm:items-center xl:h-full">
        <RiDoubleQuotesL
          className="shrink-0 text-[2.8rem] text-[#23833a] sm:self-start xl:mt-[0.9rem] xl:ml-[5.4rem] xl:text-[5rem]"
          aria-hidden="true"
        />

        <div className="flex-1 xl:ml-[1.2rem] xl:max-w-[29.5rem]">
          <h2 className="text-[1.6rem] leading-tight font-bold text-black italic">Stories from Our Clients</h2>
          <div aria-live="polite" className="min-h-[6.2rem]">
            <p className="mt-1.5 text-[1rem] leading-[1.34rem]">{story.text}</p>
            {story.href ? (
              <a
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-semibold text-brand underline"
              >
                Read More
              </a>
            ) : (
              <p className="mt-1.5 flex flex-wrap items-center gap-x-5 text-[0.92rem] font-medium">
                <span role="img" aria-label="5 out of 5 stars" className="flex gap-0.5 text-[1.15rem] text-[#f9a60a]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} />
                  ))}
                </span>
                — {story.author}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-center gap-5 border-brand/30 sm:border-l sm:py-5 sm:pl-6 xl:ml-[1.2rem] xl:py-[1.6rem] xl:pl-[7.2rem]">
          <ArrowButton label="Previous story" isDisabled={current === 0} onClick={() => setCurrent(current - 1)}>
            <FiArrowLeft />
          </ArrowButton>
          <ArrowButton
            label="Next story"
            isDisabled={current === stories.length - 1}
            onClick={() => setCurrent(current + 1)}
          >
            <FiArrowRight />
          </ArrowButton>
        </div>
      </div>
    </div>
  );
}

// aria-disabled (not "disabled") keeps the keyboard focus on the button at the first and last story
function ArrowButton({ label, isDisabled, onClick, children }) {
  const color = isDisabled
    ? "border-brand/30 bg-white text-brand/50"
    : "cursor-pointer border-brand bg-linear-to-br from-[#2f8a3a] to-[#056534] text-white hover:to-[#2f8a3a]";

  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={isDisabled}
      onClick={isDisabled ? undefined : onClick}
      className={`grid size-11 place-items-center rounded-full border text-lg xl:size-[2.6rem] ${color}`}
    >
      {children}
    </button>
  );
}

// Large screens: the white card with a slanted left side
function CardShape() {
  return (
    <svg
      viewBox="171 241 707 133"
      aria-hidden="true"
      className="absolute inset-0 hidden size-full overflow-visible drop-shadow-[0_0.5rem_0.8rem_rgb(20_90_60/0.16)] xl:block"
    >
      <path
        d="M232 241 H846 C866 241 878 254 878 273 V342 C878 361 866 374 846 374 H195 C178 374 169 359 173 343 L187 283 C194 256 208 241 232 241 Z"
        fill="#fff"
      />
    </svg>
  );
}

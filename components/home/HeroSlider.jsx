"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";

// Slider photos. "position" chooses which part of the photo stays visible when it is cropped.
const slides = [
  { image: "/home/hero/1.webp", alt: "Senior man with his two grandchildren", position: "32% top" },
  { image: "/home/hero/2.webp", alt: "Nurse and a senior man outdoors", position: "55% top" },
  { image: "/home/hero/3.webp", alt: "Nurse hugging a smiling senior woman", position: "35% top" },
  { image: "/home/hero/4.webp", alt: "Caregiver and senior woman at home", position: "22% top" },
  { image: "/home/hero/5.webp", alt: "Nurse with a boy in a wheelchair", position: "30% top" },
];

const SLIDE_TIME = 5000; // milliseconds each photo stays on screen

// How wide each photo is drawn on phones, tablets and computers.
// The photos are wider than their box, so a smaller size here makes them look blurry.
const PHOTO_SIZES = "(max-width: 639px) 780px, (max-width: 1023px) 1040px, 1500px";

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Do not auto-play for visitors who asked their device for less motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
    }
  }, []);

  // Move to the next photo. The timer restarts whenever the slide changes.
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      setCurrentSlide((currentSlide + 1) % slides.length);
    }, SLIDE_TIME);

    return () => clearTimeout(timer);
  }, [currentSlide, isPlaying]);

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Our caregivers" className="relative h-full">
      {slides.map((slide, index) => (
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.alt}
          fill
          priority={index === 0}
          quality={85}
          sizes={PHOTO_SIZES}
          aria-hidden={index !== currentSlide}
          style={{ objectPosition: slide.position }}
          className={`object-cover transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Dots and pause button */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center rounded-full bg-black/45 px-2 text-white">
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === currentSlide}
            className="grid size-7 cursor-pointer place-items-center"
          >
            <span
              className={`size-2.5 rounded-full ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? "Pause slider" : "Play slider"}
          className="grid size-7 cursor-pointer place-items-center text-xs"
        >
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>
      </div>
    </div>
  );
}

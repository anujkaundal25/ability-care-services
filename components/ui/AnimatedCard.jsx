"use client";

import { useEffect, useRef, useState } from "react";

const DELAY_BETWEEN_CARDS = 120; // milliseconds

/**
 * A card that opens smoothly the first time it is seen on the screen.
 * It is a list item (<li>). Use "as" for another element, e.g. as="article".
 * "index" is the card's place in the row, so the cards open one after another.
 * The animation itself is ".open-card" in app/globals.css.
 */
export default function AnimatedCard({ as: Tag = "li", index = 0, className = "", children, ...props }) {
  const cardRef = useRef(null);
  const [isSeen, setIsSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([card]) => {
        if (!card.isIntersecting) return;
        setIsSeen(true);
        observer.disconnect(); // play only once
      },
      { threshold: 0.2 },
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      {...props}
      ref={cardRef}
      style={{ animationDelay: `${index * DELAY_BETWEEN_CARDS}ms` }}
      className={`open-card ${isSeen ? "is-seen" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}

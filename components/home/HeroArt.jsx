// The big curved photo in the hero, with the green swooshes, leaf and round heart badge.
// To change the photo, replace public/home/hero-care.webp (same 564:395 shape).
const photoShape =
  "M646 50 C560 90 469 180 469 267 C469 320 520 345 550 376 C590 417 630 438 690 438 C790 438 950 370 1030 268 V50 Z";

export default function HeroArt({ className = "" }) {
  return (
    <svg
      viewBox="460 55 564 395"
      role="img"
      aria-label="Nurse smiling with a happy senior woman in a wheelchair"
      className={className}
    >
      <defs>
        <clipPath id="hero-photo">
          <path d={photoShape} />
        </clipPath>
        <linearGradient id="hero-swoosh" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a9440" />
          <stop offset="0.5" stopColor="#6bab38" />
          <stop offset="1" stopColor="#b4d92a" />
        </linearGradient>
        <linearGradient id="hero-swoosh-low" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8fc63a" />
          <stop offset="0.5" stopColor="#b0d236" />
          <stop offset="1" stopColor="#7db83a" />
        </linearGradient>
        <linearGradient id="hero-badge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#62a93a" />
          <stop offset="0.55" stopColor="#1f7d38" />
          <stop offset="1" stopColor="#056534" />
        </linearGradient>
      </defs>

      {/* Green shapes behind the photo */}
      <path d="M592 50 C520 100 470 175 467 262 C478 190 530 110 630 50 Z" fill="url(#hero-swoosh)" />
      <path d="M516 97 C512 112 500 138 481 139 C471 139 467 130 471 123 C477 111 500 111 516 97 Z" fill="#a9cf33" />
      <path d="M700 445 C800 440 935 385 1030 277 V300 C965 398 840 453 700 445 Z" fill="url(#hero-swoosh-low)" />

      <image
        href="/home/hero-care.webp"
        x="460"
        y="55"
        width="564"
        height="395"
        preserveAspectRatio="none"
        clipPath="url(#hero-photo)"
      />
      <path d={photoShape} fill="none" stroke="#fff" strokeWidth="7" />

      {/* Round badge: a heart with a house inside */}
      <circle cx="941" cy="359.5" r="53" fill="#fff" />
      <circle cx="941" cy="359.5" r="48.5" fill="url(#hero-badge)" />
      <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M929 372 C919 364 915 357 916 350 C918 338 933 334 942 345 C951 334 967 338 968 350 C969 361 957 369 943 379 L929 383 Z" />
        <path d="M931 364 L942 354 L953 364 M949 361 V374" />
      </g>
    </svg>
  );
}

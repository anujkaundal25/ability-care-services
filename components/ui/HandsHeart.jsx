// Two open hands holding a heart. It takes the text colour and text size.
export default function HandsHeart(props) {
  return (
    <svg
      viewBox="0 0 56 52"
      width="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M28 27 C20 21 17 17 17 12 C17 5 25 3.500 28 10 C31 3.500 39 5 39 12 C39 17 36 21 28 27 Z" />
      <path d="M4 18 V33 C4 36 5 38 7 40 L16 49 M4 18 C4 14 9 14 9 18 V29 M9 29 C10 25 14 25 16 28 L22 35 C24 37 25 40 25 43 V49 M9 29 L16 36" />
      <path d="M52 18 V33 C52 36 51 38 49 40 L40 49 M52 18 C52 14 47 14 47 18 V29 M47 29 C46 25 42 25 40 28 L34 35 C32 37 31 40 31 43 V49 M47 29 L40 36" />
    </svg>
  );
}

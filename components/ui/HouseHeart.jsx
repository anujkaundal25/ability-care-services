// House outline with a heart inside. It takes the text colour and text size.
export default function HouseHeart(props) {
  return (
    <svg
      viewBox="0 0 56 48"
      width="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M2 22 L28 2 L54 22 M8 18 V42 Q8 46 12 46 H16 M48 18 V42 Q48 46 44 46 H40" />
      <path d="M28 42 C20 36 17 32 17 28 C17 21 25 20 28 26 C31 20 39 21 39 28 C39 32 36 36 28 42 Z" />
    </svg>
  );
}

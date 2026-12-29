// House icon with a heart in the middle. It is used like the react-icons icons.
export default function HomeHeartIcon({ strokeWidth = 2, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 11.5 L12 2.5 L22 11.5 M5 9.5 V21 H19 V9.5" />
      <path d="M12 17.5 C9.5 15.7 8.5 14.6 8.5 13.2 C8.5 11.1 11 10.7 12 12.5 C13 10.7 15.5 11.1 15.5 13.2 C15.5 14.6 14.5 15.7 12 17.5 Z" />
    </svg>
  );
}

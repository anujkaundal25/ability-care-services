// Survey icon: a filled page with a checklist and a big tick.
// It takes the text colour and text size, the same as the react-icons icons.
export default function SurveyIcon(props) {
  const tick = "M12 17.5l3.5 3.5 7-7.5";

  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" {...props}>
      {/* White parts of the mask are visible, black parts are cut out of the page */}
      <mask id="survey-icon-mask">
        <rect x="1" y="1" width="17" height="22" rx="1.5" fill="white" />
        <path d="M4 6h2.5M4 10.5h2.5M4 15h2.5M8.5 6H15M8.5 10.5H15" stroke="black" strokeWidth="2" />
        <path d={tick} stroke="black" strokeWidth="6" />
      </mask>
      <rect width="24" height="24" fill="currentColor" mask="url(#survey-icon-mask)" />
      <path d={tick} stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

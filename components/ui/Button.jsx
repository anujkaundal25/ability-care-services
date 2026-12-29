import Link from "next/link";

// Button styles. The colours come from app/globals.css.
const styles = {
  primary: "border-brand bg-brand text-white hover:bg-brand-dark",
  outline: "border-brand bg-white text-brand hover:bg-brand hover:text-white",
  white: "border-white bg-white text-brand hover:bg-brand-light",
  outlineWhite: "border-white text-white hover:bg-white hover:text-brand",
  red: "border-red-600 bg-red-600 text-white hover:bg-red-700",
};

const baseStyle =
  "inline-flex items-center justify-center gap-3 rounded-lg border-2 px-6 py-2.5 xl:px-8 text-center font-semibold transition-colors";

/**
 * A link that looks like a button.
 * Example: <Button href="/careers" variant="outline">Careers</Button>
 */
export default function Button({ href, variant = "primary", className = "", children }) {
  const buttonClass = `${baseStyle} ${styles[variant]} ${className}`;

  // No "href" yet: it looks like a button but does not open anything
  if (!href) {
    return <span className={`${buttonClass} pointer-events-none`}>{children}</span>;
  }

  // Links to pages on this website
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={buttonClass}>
        {children}
      </Link>
    );
  }

  // Links to other websites open in a new tab
  if (href.startsWith("http")) {
    return (
      <a href={href} className={buttonClass} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  // Phone and email links
  return (
    <a href={href} className={buttonClass}>
      {children}
    </a>
  );
}

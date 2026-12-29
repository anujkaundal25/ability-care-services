import Link from "next/link";

// Title banner at the top of every inner page
export default function PageHero({ title, children }) {
  return (
    <header className="bg-mist">
      <div className="wrap py-14">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <Link href="/">Home</Link> / {title}
        </nav>
        <h1 className="max-w-3xl text-4xl md:text-6xl">{title}</h1>
        <div className="mt-4 max-w-2xl text-lg">{children}</div>
      </div>
    </header>
  );
}

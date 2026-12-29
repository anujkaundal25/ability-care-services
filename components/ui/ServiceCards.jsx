import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { services } from "@/data/site";

// Service cards with photos, used on the Services page
export default function ServiceCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ title, text, image, Icon }) => (
        <article key={title} className="card">
          <Photo src={image} alt="Caregiver with a client" className="mb-4 h-44 rounded-xl" />
          <Icon className="text-2xl text-brand" />
          <h3 className="mt-2 text-xl">{title}</h3>
          <p className="my-2">{text}</p>
          <Link href="/home-health-care-contact-us" className="font-bold text-brand">
            Contact us about {title}
          </Link>
        </article>
      ))}
    </div>
  );
}

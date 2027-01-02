import Link from "next/link";
import AnimatedCard from "@/components/ui/AnimatedCard";
import Photo from "@/components/ui/Photo";
import { services } from "@/data/site";

// Service cards with photos, used on the Services page
export default function ServiceCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ slug, title, text, image, Icon }, index) => (
        <AnimatedCard as="article" key={title} index={index % 3} className="card">
          <Photo src={image} alt="Caregiver with a client" className="mb-4 h-44 rounded-xl" />
          <Icon className="text-2xl text-brand" />
          <h3 className="mt-2 text-xl">{title}</h3>
          <p className="my-2">{text}</p>
          <Link href={`/services/${slug}`} className="font-bold text-brand hover:underline">
            Learn more<span className="sr-only"> about {title}</span>
          </Link>
        </AnimatedCard>
      ))}
    </div>
  );
}

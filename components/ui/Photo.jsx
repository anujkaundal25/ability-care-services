import Image from "next/image";

// A photo that fills its box. Set the box size with className, e.g. "h-44 rounded-xl".
export default function Photo({ src, alt, className = "" }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
    </div>
  );
}

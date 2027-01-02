import Image from "next/image";

// A photo that fills its box. Set the box size with className, e.g. "h-44 rounded-xl".
// "sizes" is how wide the photo is drawn. Use a bigger size if a photo looks blurry.
export default function Photo({ src, alt, className = "", sizes = "(max-width: 768px) 100vw, 50vw", priority = false }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
    </div>
  );
}

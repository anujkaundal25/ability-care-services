import { FaPhoneAlt } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

// Green "contact us" banner. Inner pages use it too, with their own title.
export default function CallToAction({ title = "Let Us Help You Feel at Home." }) {
  return (
    <section className="relative overflow-hidden border-t-4 border-white bg-brand-dark text-white">
      {/* Lighter slanted shapes in the corners */}
      <div className="absolute inset-y-0 left-0 w-1/6 bg-white/5 [clip-path:polygon(0_0,100%_0,50%_100%,0_100%)]" />
      <div className="absolute inset-y-0 left-0 w-1/10 bg-white/5 [clip-path:polygon(0_0,100%_0,0_100%)]" />
      <div className="absolute inset-y-0 right-0 w-1/6 bg-white/5 [clip-path:polygon(75%_0,100%_0,100%_100%,0_100%)]" />

      <div className="home-wrap relative py-6 text-center">
        <h2 className="text-3xl font-bold sm:text-[2.5rem]">{title}</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-x-7 gap-y-3">
          <Button href="/#contact" variant="white">
            Contact Us <FiArrowRight className="text-xl" />
          </Button>
          <Button href={`tel:${site.phone}`} variant="outlineWhite">
            <FaPhoneAlt /> Call {site.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}

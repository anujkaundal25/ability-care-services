import Hero from "@/components/home/Hero";
import OurMission from "@/components/home/OurMission";
import OurServices from "@/components/home/OurServices";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CallToAction from "@/components/home/CallToAction";

// Home page. Each section is a separate file in components/home.
// The "home-page" class makes the design grow with the screen (see app/globals.css).
export default function HomePage() {
  return (
    <div className="home-page overflow-x-clip">
      <Hero />
      <OurMission />
      <OurServices />
      <WhyChooseUs />
      {/* The wavy top of the banner covers the bottom of the section above */}
      <CallToAction className="-mt-[6.9vw] xl:-mt-[4.2rem]" />
    </div>
  );
}

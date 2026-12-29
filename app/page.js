import Hero from "@/components/home/Hero";
import OurMission from "@/components/home/OurMission";
import WhyHome from "@/components/home/WhyHome";
import CareServices from "@/components/home/CareServices";
import OurTeam from "@/components/home/OurTeam";
import GetStarted from "@/components/home/GetStarted";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CallToAction from "@/components/home/CallToAction";

// Home page: 8 sections. Each section is a separate file in components/home.
export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <OurMission />
      <WhyHome />
      <CareServices />
      <OurTeam />
      <GetStarted />
      <WhyChooseUs />
      {/* The wavy top of the banner covers the bottom of the section above */}
      <CallToAction className="-mt-[6.9vw] xl:-mt-[4.2rem]" />
    </div>
  );
}

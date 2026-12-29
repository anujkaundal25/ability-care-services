import Hero from "@/components/home/Hero";
import QuickActions from "@/components/home/QuickActions";
import CareAndMission from "@/components/home/CareAndMission";
import OurServices from "@/components/home/OurServices";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CallToAction from "@/components/home/CallToAction";

// Home page. Each section is a separate file in components/home.
export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <CareAndMission />
      <OurServices />
      <WhyChooseUs />
      <CallToAction />
    </>
  );
}

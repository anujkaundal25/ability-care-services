import { FaGraduationCap } from "react-icons/fa";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "CEU Choice",
  description: "Visit the separate CEU Choice platform.",
};

export default function CeuChoicePage() {
  return (
    <>
      <PageHero title="CEU Choice">CEU Choice is a separate platform with its own website.</PageHero>

      <section className="wrap sec text-center">
        <FaGraduationCap className="mx-auto text-6xl text-brand" />
        <p className="my-6">
          The button below takes you away from Ability Care Services to CEU Choice, where you can find its
          current information.
        </p>
        <Button href="http://www.ceuchoice.com/">Visit CEU Choice</Button>
      </section>
    </>
  );
}

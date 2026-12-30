import Image from "next/image";
import { FiCheck } from "react-icons/fi";
import AnimatedCard from "@/components/ui/AnimatedCard";
import Button from "@/components/ui/Button";

const checks = [
  "Extensively screened",
  "Meets state background check requirements",
  "Meets state training and experience requirements",
  "Trained regularly, with hands-on demonstrations",
];

export default function OurTeam() {
  return (
    <section className="overflow-hidden bg-mist">
      <div className="home-wrap grid items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-20">
        <div className="pt-14 lg:py-20">
          <h2 className="section-title">Know who is coming to your door</h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed">
            Our home health care professionals are passionate about helping the members of our community live
            happy and fulfilling lives in their homes. They keep up to date with industry requirements and
            standards, so your family is in capable and competent hands.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Button href="/about-us">About our team</Button>
            <Button href="/careers" variant="outline">
              Work with us
            </Button>
          </div>
        </div>

        <TeamBadge />
      </div>
    </section>
  );
}

// The checks, shown on a staff badge that hangs from the top of the section on large screens.
// It swings left and right, and pauses while the mouse is on it (.badge-swing in globals.css)
function TeamBadge() {
  return (
    <AnimatedCard as="div" className="mx-auto w-full max-w-[24rem] pb-14 lg:pb-16">
      <div className="badge-swing">
        {/* Lanyard and clip */}
        <div className="mx-auto -mt-4 hidden h-20 w-7 bg-brand lg:block" />
        <div className="mx-auto hidden h-6 w-3 rounded-b bg-[#93a59c] lg:block" />

        <div className="rounded-[1.5rem] lg:-mt-1 bg-white p-5 shadow-[0_1.2rem_2.5rem_-1rem_rgb(16_91_73/0.45)]">
          <div className="mx-auto mb-4 h-2.5 w-16 rounded-full bg-mist shadow-[inset_0_1px_2px_rgb(16_91_73/0.4)]" />
          <Image
            src="/images/logo.png"
            alt=""
            width={435}
            height={75}
            className="mx-auto mt-7 h-auto w-[17rem] max-w-full"
          />
          <div className="mt-6 border-t border-line" />
          <ul className="mt-5 space-y-3.5 pb-2">
            {checks.map((check) => (
              <li key={check} className="flex gap-3 text-[1.05rem] leading-snug font-medium">
                <FiCheck className="mt-0.5 shrink-0 text-xl text-brand" strokeWidth={3} aria-hidden="true" />
                {check}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AnimatedCard>
  );
}

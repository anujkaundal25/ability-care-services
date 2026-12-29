import AnimatedCard from "@/components/ui/AnimatedCard";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

const options = [
  {
    title: "Enroll a loved one",
    text: "Help them live the life they deserve. Fill out the enrollment form online.",
    button: "Enroll online",
    href: "/home-health-care-enrollment",
  },
  {
    title: "Set an appointment",
    text: "Is there anything you wish to discuss with our team? Call to arrange a time that suits you.",
    button: `Call ${site.phone}`,
    href: `tel:${site.phone}`,
  },
  {
    title: "Refer someone",
    text: "Do you know a friend, relative, or colleague who needs care? We would be glad to help them too.",
    button: "Send a referral",
    href: "/home-health-care-contact-us",
  },
];

export default function GetStarted() {
  return (
    <section className="home-wrap py-14 xl:py-20">
      <h2 className="section-title">How would you like to start?</h2>

      <ul className="mt-6 divide-y divide-brand/25 border-y border-brand/25">
        {options.map(({ title, text, button, href }, index) => (
          <AnimatedCard
            key={title}
            index={index}
            className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[13rem_1fr_13rem] md:items-center lg:grid-cols-[17rem_1fr_15rem] xl:py-7"
          >
            <h3 className="text-2xl text-brand xl:text-[1.7rem]">{title}</h3>
            <p className="max-w-[34rem] text-lg leading-snug">{text}</p>
            <Button href={href} variant="outline" className="whitespace-nowrap max-md:mt-2">
              {button}
            </Button>
          </AnimatedCard>
        ))}
      </ul>
    </section>
  );
}

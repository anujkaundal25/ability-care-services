import { redirect } from "next/navigation";
import Button from "@/components/ui/Button";
import AnimatedCard from "@/components/ui/AnimatedCard";
import PageHero from "@/components/ui/PageHero";
import { cprClasses, cprPolicies, cprPrices } from "@/data/cpr";
import { showCprClasses, site } from "@/data/site";

export const metadata = {
  title: "CPR Training",
  description: "BLS classes, pricing and class policies.",
};

// The classes, prices and policies are in data/cpr.js
export default function CprInformationPage() {
  // While the classes are paused, visitors go to the home page
  if (!showCprClasses) redirect("/");

  return (
    <>
      <PageHero title="CPR Training & Certification Information">
        <p className="font-bold">Putting the ability in disability.</p>
        <p>
          Ability Care Services is proud to offer the following classes at our training site or we can come to
          you!
        </p>
      </PageHero>

      {/* Classes */}
      <section className="wrap sec grid gap-5 md:grid-cols-3">
        {cprClasses.map((course, index) => (
          <AnimatedCard as="article" key={course.title} index={index % 3} className="card">
            <h2 className="mb-3 text-xl">{course.title}</h2>
            <p>{course.text}</p>
          </AnimatedCard>
        ))}
      </section>

      {/* Prices */}
      <section className="wrap overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand text-white">
            <tr>
              <th className="p-3">Course Type</th>
              <th className="p-3">Price</th>
              <th className="p-3">Course Length</th>
            </tr>
          </thead>
          <tbody>
            {cprPrices.map((row) => (
              <tr key={row.course} className="border-b">
                <td className="p-3">{row.course}</td>
                <td className="p-3">{row.price}</td>
                <td className="p-3">{row.length}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="my-8 flex flex-wrap gap-3">
          <Button href={`${site.url}/heartsaver-calendar`} variant="red">
            View Course Calendar & Register
          </Button>
          <Button href={`${site.url}/home-health-care-our-location`}>Directions to Training Location</Button>
          <Button
            href={`${site.url}/wp-content/uploads/2018/05/CPR-Liability-Statement-1.pdf`}
            variant="outline"
          >
            Minor (under 18) Liability Statement
          </Button>
        </div>

        <p className="font-bold">
          For classes starting within 24 hours of scheduled date/time, please contact the agency office at{" "}
          {site.phone} to inquire about availability.
        </p>
      </section>

      {/* Policies */}
      <section className="wrap sec">
        <h2 className="mb-4">CPR Class Policies</h2>
        {cprPolicies.map((policy, index) => (
          <details key={policy.title} className="border-b py-3">
            <summary className="cursor-pointer font-bold">
              {index + 1}. {policy.title}
            </summary>
            <p className="mt-2 whitespace-pre-line">{policy.text}</p>
          </details>
        ))}
        <p className="mt-6 rounded-xl bg-mist p-4 font-bold">
          Unfortunately, we do not offer refunds. All funds paid for classes must be applied towards upcoming
          classes. All funds must be utilized within 30 days of initial registration.
        </p>
      </section>
    </>
  );
}

import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Agrigate solutions for farmers, retailers and consumers.",
  alternates: { canonical: "/solutions" },
};


const solutions = [
  {
    id: "farmers",
    title: "Solution for Farmers",
    text: "List your products and sell directly to retailers, check daily regional prices and plan with accurate weather forecasts.",
  },
  {
    id: "retailers",
    title: "Solutions for Retailers",
    text: "Source directly from farmers, eliminating middlemen and ensuring better prices.",
  },
  {
    id: "consumers",
    title: "Solution for Consumers",
    text: "Fresh produce, fish and poultry traced from the field to the market.",
  },
] as const;

export default function Page() {
  return (
    <div className="solutions-page">
      <PageHero title="Our Solutions" crumb="Solutions" />
      <div className="solutions-content">
        {solutions.map(({ id, title, text }) => (
          <section key={id} id={id} className="solutions-card" aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

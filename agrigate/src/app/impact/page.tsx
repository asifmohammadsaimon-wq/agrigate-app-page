import type { Metadata } from "next";

import { ImpactPage } from "@/features/impact/components/ImpactPage";

export const metadata: Metadata = {
  title: "Impact & Reach",
  description:
    "26+ active districts, 25k+ registered farmers and 350k+ chickens supplied every week — see how Agrigate serves Bangladesh, district by district.",
  alternates: { canonical: "/impact" },
};

export default function Page() {
  return <ImpactPage />;
}

import type { Metadata } from "next";

import { ContactPage } from "@/features/contact/components/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions about the Agrigate app? Call our hotline, email info@agrigate.asia or send us an inquiry. Visit us in Baridhara Diplomatic Zone, Dhaka.",
  alternates: { canonical: "/contact-us" },
};

export default function Page() {
  return <ContactPage />;
}

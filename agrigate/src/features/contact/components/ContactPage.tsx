import Image from "next/image";

import { PageHero } from "@/components/ui/PageHero";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { ContactInfoCard } from "@/features/contact/components/ContactInfoCard";

export function ContactPage() {
  return (
    <div className="contact-page">
      <PageHero title="Contact Us" />

      <section className="contact-section" aria-label="Contact Agrigate">
        <div className="contact-layout">
          <ContactInfoCard />
          <section className="contact-card contact-form-card" aria-labelledby="contact-form-title">
            <h2 id="contact-form-title">Reach out to us for any inquiry</h2>
            <ContactForm />
          </section>
        </div>
      </section>

      <a
        className="contact-map"
        href={siteConfig.links.googleMaps}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the Agrigate Network Limited office in Google Maps"
      >
        <Image
          {...images.contact.officeMap}
          alt="Map showing the Agrigate Network Limited office in Baridhara, Dhaka"
          sizes="100vw"
        />
      </a>
    </div>
  );
}

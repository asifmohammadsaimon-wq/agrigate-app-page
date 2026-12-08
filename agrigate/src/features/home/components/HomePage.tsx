import { AppHero } from "@/features/home/components/AppHero";
import { BrandVideoSection } from "@/features/home/components/BrandVideoSection";
import { DownloadCta } from "@/features/home/components/DownloadCta";
import { FeaturesSection } from "@/features/home/components/FeaturesSection";
import { PhoneHero } from "@/features/home/components/PhoneHero";
import { ServicesSection } from "@/features/home/components/ServicesSection";
import { VisionSection } from "@/features/home/components/VisionSection";

export function HomePage() {
  return (
    <div className="app-landing">
      <PhoneHero />
      <AppHero />
      <VisionSection />
      <FeaturesSection />
      <ServicesSection />
      <BrandVideoSection />
      <DownloadCta />
    </div>
  );
}

import { PageHero } from "@/components/ui/PageHero";
import { FieldStories } from "@/features/impact/components/FieldStories";
import { ImpactMap } from "@/features/impact/components/ImpactMap";
import { ImpactStats } from "@/features/impact/components/ImpactStats";

export function ImpactPage() {
  return (
    <div className="impact-page">
      <PageHero title="Impact & Reach" crumb="Impact" />
      <ImpactStats />
      <ImpactMap />
      <FieldStories />
    </div>
  );
}

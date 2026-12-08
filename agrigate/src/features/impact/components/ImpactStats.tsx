import Image from "next/image";

import { PinSolidIcon } from "@/components/ui/icons";
import { images } from "@/config/images";
import { StatCard } from "@/features/impact/components/StatCard";
import { impactStats } from "@/features/impact/data/stats";

const { impact } = images;

export function ImpactStats() {
  return (
    <section className="impact-container impact-stats-section" aria-labelledby="impact-stats-title">
      <h2 id="impact-stats-title" className="sr-only">
        Agrigate impact by the numbers
      </h2>
      <div className="impact-stats">
        <StatCard stat={impactStats.districts} icon={<PinSolidIcon className="stat-pin" />} />
        <StatCard stat={impactStats.branches} className="stat-row" />
        <StatCard stat={impactStats.farmers} />
        <StatCard stat={impactStats.employees} />

        <div className="stat-person stat-person--farmer">
          <span className="stat-person-disc" aria-hidden="true" />
          <div className="stat-person-clip">
            <Image
              className="stat-person-photo"
              src={impact.farmerChicken.src}
              alt="A farmer holding a chicken"
              fill
              sizes="(max-width: 760px) 280px, 420px"
            />
          </div>
        </div>

        <StatCard stat={impactStats.birds} />
        <div className="stat-chicken-icon" aria-hidden="true">
          <Image {...impact.chickenOutline} alt="" sizes="130px" />
        </div>
        <StatCard stat={impactStats.chickens} className="stat-row" />

        <div className="stat-person stat-person--fish">
          <span className="stat-person-disc" aria-hidden="true" />
          <div className="stat-person-clip">
            <Image
              className="stat-person-photo"
              src={impact.farmerFish.src}
              alt="A fish farmer holding a fish"
              fill
              sizes="(max-width: 760px) 280px, 360px"
            />
          </div>
        </div>

        <StatCard stat={impactStats.fish} />
        <div className="stat-fish-faint" aria-hidden="true">
          <Image {...impact.fishOutline} alt="" sizes="140px" />
        </div>
        <div className="stat-fish-big" aria-hidden="true">
          <Image {...impact.fishOutline} alt="" sizes="190px" />
        </div>
      </div>
    </section>
  );
}

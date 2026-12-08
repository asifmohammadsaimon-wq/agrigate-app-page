import Image from "next/image";

import { SearchIcon } from "@/components/ui/icons";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { MapPinGraphic } from "@/features/impact/components/MapPinGraphic";
import { activeZones, headOffice } from "@/features/impact/data/map-pins";

export function ImpactMap() {
  return (
    <section className="impact-container impact-map-section" aria-labelledby="impact-map-title">
      <div className="impact-map-heading">
        <h2 id="impact-map-title">Serving Bangladesh, District by District</h2>
        <p>
          Agrigates nationwide presence is built on direct farmer engagement, scalable supply
          systems, and tech enabled traceability delivering consistent value from field to market.
        </p>
      </div>

      <div className="impact-map">
        <Image
          className="impact-map-image"
          {...images.impact.map}
          alt={`Map of Bangladesh showing the Agrigate head office in Dhaka and ${activeZones.length} active zones`}
          sizes="(max-width: 760px) 100vw, 1070px"
        />
        {activeZones.map(({ x, y }) => (
          <span key={`${x}-${y}`} className="impact-pin" style={{ left: `${x}%`, top: `${y}%` }}>
            <MapPinGraphic />
          </span>
        ))}
        <span
          className="impact-pin impact-pin--head"
          style={{ left: `${headOffice.x}%`, top: `${headOffice.y}%` }}
        >
          <MapPinGraphic variant="head" />
        </span>
        <ul className="impact-legend" aria-label="Map legend">
          <li>
            <span className="impact-legend-pin" aria-hidden="true">
              <MapPinGraphic variant="head" />
            </span>
            Head Office
          </li>
          <li>
            <span className="impact-legend-pin" aria-hidden="true">
              <MapPinGraphic />
            </span>
            Our Active Zones
          </li>
        </ul>
      </div>

      <a
        className="impact-map-link"
        href={siteConfig.links.googleMaps}
        target="_blank"
        rel="noopener noreferrer"
      >
        <SearchIcon size={22} />
        Find in Google Map
      </a>
    </section>
  );
}

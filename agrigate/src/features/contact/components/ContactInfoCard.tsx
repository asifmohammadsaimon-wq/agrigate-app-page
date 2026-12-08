import type { ReactNode } from "react";

import { GlobeIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { siteConfig } from "@/config/site";

const { phone, email, website, addressLines, visitingHours, callingHours } = siteConfig.contact;

function InfoItem({icon, label,children,href,}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  href?: string;
}) {
  const body = (
    <>
      <span className="contact-info-icon">{icon}</span>
      <span className="contact-info-text">
        <b>{label}</b>
        <span>{children}</span>
      </span>
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {body}
        </a>
      ) : (
        <div className="contact-info-static">{body}</div>
      )}
    </li>
  );
}

export function ContactInfoCard() {
  return (
    <aside className="contact-card contact-info-card" aria-labelledby="contact-info-title">
      <h2 id="contact-info-title">
        Hi!! We are always
        <br />
        here to help you
      </h2>
      <ul className="contact-info-list">
        <InfoItem
          icon={<PhoneIcon size={22} />}
          label="Hotline"
          href={`tel:${phone.replace(/\s/g, "")}`}
        >
          {phone}
        </InfoItem>
        <InfoItem icon={<MailIcon size={22} />} label="Email Us" href={`mailto:${email}`}>
          {email}
        </InfoItem>
        <InfoItem icon={<GlobeIcon size={22} />} label="Website" href={siteConfig.links.website}>
          {website}
        </InfoItem>
        <InfoItem icon={<MapPinIcon size={22} />} label="Office Address">
          {addressLines[0]} {addressLines[1]}
        </InfoItem>
      </ul>
      <dl className="contact-hours">
        <div>
          <dt>Visiting Hours</dt>
          <dd>{visitingHours}</dd>
        </div>
        <div>
          <dt>Calling Hours</dt>
          <dd>{callingHours}</dd>
        </div>
      </dl>
    </aside>
  );
}

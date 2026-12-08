import Image from "next/image";
import Link from "next/link";

import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  YoutubeIcon,
} from "@/components/ui/icons";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { images } from "@/config/images";
import { footerNav, legalLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";

const { phone, email, addressLines } = siteConfig.contact;
const { social } = siteConfig.links;

const socialLinks = [
  { label: "Facebook", href: social.facebook, Icon: FacebookIcon },
  { label: "LinkedIn", href: social.linkedin, Icon: LinkedinIcon },
  { label: "YouTube", href: social.youtube, Icon: YoutubeIcon },
  { label: "Instagram", href: social.instagram, Icon: InstagramIcon },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="footer-logo-link">
          <Image className="footer-logo" {...images.logo} alt={siteConfig.name} />
        </Link>
        <div className="footer-content">
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerNav.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="footer-line" />
          <address className="footer-contact">
            <a href={`tel:${phone.replace(/\s/g, "")}`}>
              <PhoneIcon size={20} />
              {phone}
            </a>
            <a href={`mailto:${email}`}>
              <MailIcon size={20} />
              {email}
            </a>
            <span>
              <MapPinIcon size={20} />
              <span>
                {addressLines[0]}
                <br />
                {addressLines[1]}
              </span>
            </span>
          </address>
          <div className="footer-bottom">
            {legalLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
            <small>{siteConfig.copyright}</small>
          </div>
        </div>
        <ul className="social-links" aria-label="Social links">
          {socialLinks.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon size={19} />
              </a>
            </li>
          ))}
        </ul>
        <BackToTopButton />
      </div>
    </footer>
  );
}

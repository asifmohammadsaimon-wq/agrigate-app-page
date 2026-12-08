import Image from "next/image";
import Link from "next/link";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MainNav } from "@/components/layout/MainNav";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="phone-header">
      <div className="phone-header-inner">
        <Link className="phone-brand" href="/" aria-label={`${siteConfig.name} home`}>
          <Image {...images.logo} alt={siteConfig.name} preload />
        </Link>
        <MainNav />
        <LanguageSwitcher />
      </div>
    </header>
  );
}

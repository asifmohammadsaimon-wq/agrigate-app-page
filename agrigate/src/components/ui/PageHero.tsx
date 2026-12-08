import Link from "next/link";

import { ChevronRightIcon } from "@/components/ui/icons";

interface PageHeroProps {
  title: string;
  
  crumb?: string;
}

/** Lime banner with title + breadcrumb shared by every inner page. */
export function PageHero({ title, crumb = title }: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <h1 id="page-title">{title}</h1>
      <nav aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-hidden="true">
            <ChevronRightIcon size={18} />
          </li>
          <li aria-current="page">{crumb}</li>
        </ol>
      </nav>
    </section>
  );
}

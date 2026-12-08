import type { NavLink } from "@/types";

export const mainNav: NavLink[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/#projects" },
  { label: "Impact", href: "/impact" },
  { label: "Apps", href: "/" },
  { label: "Contact us", href: "/contact-us" },
];

export const solutionsMenu: NavLink[] = [
  { label: "Solution for Farmers", href: "/solutions#farmers" },
  { label: "Solutions for Retailers", href: "/solutions#retailers" },
  { label: "Solution for Consumers", href: "/solutions#consumers" },
];

export const footerNav: NavLink[] = [
  { label: "Sustainability", href: "/#sustainability" },
  { label: "About", href: "/#about" },
  { label: "Blogs", href: "/#blogs" },
  { label: "Branch", href: "/#branch" },
  { label: "Career", href: "/#career" },
  { label: "Teams", href: "/#teams" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/#privacy" },
  { label: "Terms of Use", href: "/#terms" },
];

export const languages = ["English", "বাংলা"] as const;

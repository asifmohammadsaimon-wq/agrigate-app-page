"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { ChevronRightIcon } from "@/components/ui/icons";
import { mainNav, solutionsMenu } from "@/config/navigation";
import { cn } from "@/lib/cn";

function isActive(pathname: string, href: string) {
  if (href.startsWith("/#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MainNav() {
  const pathname = usePathname();
  // Remember the path the menu was opened on, so it closes by itself on navigation.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (value: boolean | ((current: boolean) => boolean)) => {
    const next = typeof value === "function" ? value(open) : value;
    setOpenPath(next ? pathname : null);
  };
  const menuId = useId();
  const itemRef = useRef<HTMLDivElement>(null);

  // Close the menu on outside click and Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!itemRef.current?.contains(event.target as Node)) setOpenPath(null);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpenPath(null);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav className="phone-nav" aria-label="Main navigation">
      {mainNav.map((link) =>
        link.label === "Solutions" ? (
          <div
            key={link.href}
            ref={itemRef}
            className="solutions-nav-item"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button
              className={cn(
                "phone-nav-trigger",
                (open || isActive(pathname, link.href)) && "is-active",
              )}
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              {link.label}
            </button>
            <div id={menuId} className={cn("solutions-menu", open && "is-open")}>
              {solutionsMenu.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                  <span>{item.label}</span>
                  <ChevronRightIcon size={26} />
                </Link>
              ))}
              <button
                className="solutions-menu-close"
                type="button"
                aria-label="Close solutions menu"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>
          </div>
        ) : (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive(pathname, link.href) ? "page" : undefined}
            className={cn(isActive(pathname, link.href) && "is-current")}
          >
            {link.label}
          </Link>
        ),
      )}
    </nav>
  );
}

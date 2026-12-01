"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LanguageSelector } from "./language-selector";
import { defaultLocale, isLocale, localizedPath, switchLocalePath } from "../lib/locales";
import { messagesFor } from "../lib/messages";
import { services } from "../lib/site";

const links = [
  ["/", "home"],
  ["/about/", "about"],
  ["/services/", "services"],
  ["/contact/", "contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const segment = pathname.split("/")[1];
  const locale = isLocale(segment) ? segment : defaultLocale;
  const currentPath = isLocale(segment) ? pathname.slice(segment.length + 1) || "/" : pathname;
  const labels = messagesFor(locale).navigation;
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);
  const isService = services.some(
    (service) =>
      currentPath === `/${service.slug}/` || currentPath === `/${service.slug}`,
  );
  return (
    <header className={open ? "menu-open" : undefined}>
      <Link className="brand" href={localizedPath(locale, "/")} aria-label={labels.brandHome} onClick={() => setOpen(false)}>
        <img src="/assets/logo.jpg" alt={messagesFor(locale).footer.logo} />
      </Link>
      <nav id="main-nav" aria-label={labels.main}>
        {links.map(([href, label]) => {
          const active =
            currentPath.replace(/\/$/, "") === href.replace(/\/$/, "") ||
            (href === "/services/" && isService);
          return (
            <Link
              key={href}
              href={localizedPath(locale, href)}
              className={active ? "active" : undefined}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {labels[label]}
            </Link>
          );
        })}
      </nav>
      <Link className="button gold header-cta" href={localizedPath(locale, "/appointment/")} onClick={() => setOpen(false)}>
        {labels.appointment} <span aria-hidden="true">↗</span>
      </Link>
      <LanguageSelector locale={locale} labels={labels} onSelect={(nextLocale) => {
        window.location.assign(switchLocalePath(window.location.pathname + window.location.search + window.location.hash, nextLocale));
      }} />
      <button
        className="menu-toggle"
        aria-label={open ? labels.close : labels.open}
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "×" : "☰"}
      </button>
    </header>
  );
}

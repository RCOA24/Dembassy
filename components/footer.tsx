"use client";

import { useTranslations } from "next-intl";
import Link from "./localized-link";
import { whatsappNumber, whatsappUrl } from "../lib/whatsapp";
export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("navigation");
  const careers = useTranslations("careers");
  const legal = useTranslations("legal");
  return (
    <footer>
      <div className="footer-top">
        <div>
          <Link className="footer-brand" href="/">
            <img src="/assets/logo.jpg" alt={t("logo")} />
          </Link>
          <p>{t("tagline")}</p>
          <div className="footer-social" aria-label={t("social")}>
            <a href="https://www.facebook.com/Dembassy2025/" aria-label={t("facebook")}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4Z" /></svg>
            </a>
            <a href="https://www.instagram.com/dembassy2025/" aria-label={t("instagram")}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
            </a>
            <a href="https://www.tiktok.com/@dembassy25" aria-label={t("tiktok")}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M16.7 3c.3 2.1 1.5 3.4 3.6 3.5v3.1a7.6 7.6 0 0 1-3.6-1v6.3c0 8-8.7 8.2-10.4 2.5-1.1-3.7 1.8-6.9 5.8-6.8v3.3c-.3 0-.6 0-.9.1-2.4.4-2.9 3.1-1.6 4.1 1.3 1.1 3.8.7 3.8-2.7V3h3.3Z" /></svg>
            </a>
          </div>
        </div>
        <div>
          <span className="eyebrow">{t("explore")}</span>
          <Link href="/about/">{nav("about")}</Link>
          <Link href="/services/">{nav("services")}</Link>
          <Link href="/careers/">{careers("title")}</Link>
          <Link href="/privacy-notice/">{legal("privacy")}</Link>
          <Link href="/terms-of-service/">{legal("terms")}</Link>
        </div>
        <div>
          <span className="eyebrow">{t("connect")}</span>
          <a href="mailto:admin@dembassy.ky">admin@dembassy.ky ↗</a>
          <a href="tel:+13459458006">+1 (345) 945-8006</a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp: {whatsappNumber} ↗</a>
          <Link href="/contact/">{t("visit")} ↗</Link>
        </div>
        <div>
          <span className="eyebrow">{t("find")}</span>
          <p>
            {t("address1")}
            <br />
            {t("address2")}
            <br />
            {t("address3")}
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 D’ Embassy. {t("rights")}</span>
        <a href="#main">{t("top")} ↑</a>
      </div>
    </footer>
  );
}

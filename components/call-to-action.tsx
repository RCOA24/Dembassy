"use client";

import { useTranslations } from "next-intl";
import Link from "./localized-link";

export function CallToAction() {
  const t = useTranslations("cta");
  const navigation = useTranslations("navigation");
  return (
    <div className="wrap cta">
      <div>
        <span className="eyebrow">{t("eyebrow")}</span>
        <h2>{t("headingFirst")}<br />{t("headingSecond")}</h2>
        <p>{t("body")}</p>
      </div>
      <Link className="button" href="/appointment/">
        {navigation("appointment")}<span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

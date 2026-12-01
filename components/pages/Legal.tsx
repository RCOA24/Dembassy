"use client";

import { useTranslations } from "next-intl";
import Link from "../localized-link";

function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const t = useTranslations("legal");
  const navigation = useTranslations("navigation");
  return (
    <section className="page-intro">
      <div className="wrap">
        <div className="breadcrumb">
          <Link href="/">{navigation("home")}</Link><span>/</span><span>{t(type)}</span>
        </div>
        <h1>{t(type)}</h1>
        <p>{t("comingSoon")}</p>
      </div>
    </section>
  );
}

export function PrivacyNotice() { return <LegalPage type="privacy" />; }
export function TermsOfService() { return <LegalPage type="terms" />; }

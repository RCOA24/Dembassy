"use client";

import { useTranslations } from "next-intl";
import Link from "../localized-link";
import { CallToAction } from '../service-detail';
import { ServiceDirectory } from "../service-directory";
export default function Services() {
  const t = useTranslations("servicesIntro");
  const nav = useTranslations("navigation");
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{nav("home")}</Link>
            <span>/</span>
            <span>{nav("services")}</span>
          </div>
          <span className="eyebrow">{nav("services")}</span>
          <h1>
            {t("first")}{" "}
            <em>{t("second")}</em>
          </h1>
          <p>
            {t("description")}
          </p>
        </div>
      </section>
      <section className="section wrap">
        <ServiceDirectory />
      </section>
      <CallToAction />
    </>
  );
}

"use client";

import { useTranslations } from "next-intl";
import Link from "../../components/localized-link";

export default function NotFound() {
  const tr = useTranslations("notFound");
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">{tr("home")}</Link><span>/</span><span>{tr("pageNotFound")}</span></div>
          <span className="eyebrow">{tr("pageNotFound2")}</span>
          <h1>{tr("letSGetYou")}<br /><em>{tr("backOnTrack")}</em></h1>
        </div>
      </section>
      <section className="section wrap">
        <p>{tr("needHelpEmail")}<a href="mailto:admin@dembassy.ky">{tr("adminDembassyKy")}</a>.</p>
        <Link className="button" href="/services/">{tr("exploreOurServices")}<span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}

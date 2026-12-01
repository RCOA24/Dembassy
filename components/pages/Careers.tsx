import Link from "../localized-link";
import { createTranslator } from "next-intl";
import { CallToAction } from '../service-detail';
import { localizedPath, type Locale } from "../../lib/locales";
import { messagesFor } from "../../lib/messages";

export default function Careers({ locale = "en" }: { locale?: Locale }) {
  const t = createTranslator({ locale, messages: messagesFor(locale), namespace: "careers" });
  const navigation = createTranslator({ locale, messages: messagesFor(locale), namespace: "navigation" });
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href={localizedPath(locale, "/")}>{navigation("home")}</Link>
            <span>/</span>
            <span>{t("title")}</span>
          </div>
          <span className="eyebrow">{t("title")}</span>
          <h1>
            {t("heroFirst")}
            <br />
            <em>{t("heroSecond")}</em>
          </h1>
          <p>
            {t("intro")}
          </p>
        </div>
      </section>
      <section className="section wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{t("grow")}</span>
            <h2>{t("perspective")}</h2>
          </div>
          <p>
            {t("collaboration")}
          </p>
        </div>
        <div className="value-grid">
          <article>
            <h3>{t("impact")}</h3>
            <p>{t("impactBody")}</p>
          </article>
          <article>
            <h3>{t("together")}</h3>
            <p>{t("togetherBody")}</p>
          </article>
          <article>
            <h3>{t("growing")}</h3>
            <p>{t("growingBody")}</p>
          </article>
        </div>
      </section>
      <section className="section wrap" style={{ paddingTop: "0" }}>
        <span className="eyebrow">{t("opportunities")}</span>
        <h2>{t("chapter")}</h2>
        <p style={{ marginTop: "20px" }}>
          {t("availability")}
        </p>
        <div className="job">
          <h3>{t("marketing")}</h3>
          <a
            href={
              "mailto:admin@dembassy.ky?subject=Career%20enquiry%3A%20Marketing%20%2F%20Sales%20Representative"
            }
          >
            {t("enquire")} ↗
          </a>
        </div>
        <div className="job">
          <h3>{t("assistant")}</h3>
          <a
            href={
              "mailto:admin@dembassy.ky?subject=Career%20enquiry%3A%20Administrative%20Assistant"
            }
          >
            {t("enquire")} ↗
          </a>
        </div>
        <div className="job">
          <h3>{t("salesAssistant")}</h3>
          <a
            href={
              "mailto:admin@dembassy.ky?subject=Career%20enquiry%3A%20Sales%20Representative%20%2F%20Administrative%20Assistant"
            }
          >
            {t("enquire")} ↗
          </a>
        </div>
        <div className="job">
          <h3>{t("technical")}</h3>
          <a
            href={
              "mailto:admin@dembassy.ky?subject=Career%20enquiry%3A%20Technical%20Support"
            }
          >
            {t("enquire")} ↗
          </a>
        </div>
      </section>
      <CallToAction />
    </>
  );
}

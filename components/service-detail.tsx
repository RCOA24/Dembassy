"use client";

import { useTranslations } from "next-intl";
import Link from "./localized-link";
import { CallToAction } from "./call-to-action";
import { services } from "../lib/site";

type Service = (typeof services)[number];

export function ServiceDetail({ service }: { service: Service }) {
  const tr = useTranslations("serviceDetail");
  const content = useTranslations(`serviceContent.${service.slug}`);
  const nav = useTranslations("navigation");
  const label = `${nav("services")} / ${content("name")}`;
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{tr("home")}</Link>
            <span>/</span>
            <span>{label}</span>
          </div>
          <span className="eyebrow">{label}</span>
          <h1>
            {content("name")}.<br />
            <em>{tr("withYouInMind")}</em>
          </h1>
          <p>{content("intro")}</p>
        </div>
      </section>
      <section className="section wrap detail-layout">
        <div>
          <span className="eyebrow">{content("tag")}</span>
          <h2>
            {service.slug === "visa-services"
              ? tr("destinations")
              : tr("help")}
          </h2>
          <ul className="offer-list">
            {service.items.map((item, index) => (
              <li key={item}>{content(`item${index}`)}</li>
            ))}
          </ul>
          <p className="detail-note">
            {tr("discussYourCircumstancesWith")}</p>
          <Link className="text-link" href="/services/">
            {tr("exploreAllServices")}</Link>
        </div>
        <aside className="aside">
          <span className="eyebrow">{tr("letSGetStarted")}</span>
          <h3>
            {tr("aLittleGuidance")}<br />{tr("aClearerNextStep")}</h3>
          <p>
            {tr("tellUsWhatYou")}</p>
          <Link
            className="button"
            href={`/appointment/?service=${encodeURIComponent(service.name)}`}
          >
            {tr("requestAnAppointment")}<span aria-hidden="true">↗</span>
          </Link>
          <a href="tel:+13459458006">+1 (345) 945-8006 ↗</a>
          <small style={{ marginTop: 20 }}>
            {tr("mondayFriday830am")}<br />
            {tr("saturdayByAppointment")}<br />
            {tr("caymanIslandsTime")}</small>
        </aside>
      </section>
      <section className="section wrap" style={{ paddingTop: 0 }}>
        <span className="eyebrow">{tr("whatToExpect")}</span>
        <h2>{tr("personalSupportStepBy")}</h2>
        <Steps />
      </section>
      <CallToAction />
    </>
  );
}

export function Steps() {
  const tr = useTranslations("serviceDetail");
  const steps = [
    [
      tr("step1"),
      tr("step1Body"),
    ],
    [
      tr("step2"),
      tr("step2Body"),
    ],
    [
      tr("step3"),
      tr("step3Body"),
    ],
  ];
  return (
    <div className="steps">
      {steps.map(([title, description], index) => (
        <article className="step" key={title}>
          <span className="number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}

export { CallToAction } from "./call-to-action";

"use client";

import { useTranslations } from "next-intl";
import Link from "../localized-link";
import { AppointmentForm } from "../appointment-form";
export default function Appointment() {
  const tr = useTranslations("appointment");
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{tr("home")}</Link>
            <span>/</span>
            <span>{tr("appointments")}</span>
          </div>
          <span className="eyebrow">{tr("appointments2")}</span>
          <h1>
            {tr("yourNextChapter")}<br />
            <em>{tr("letSTalkAbout")}</em>
          </h1>
          <p>
            {tr("tellUsWhatYou")}</p>
        </div>
      </section>
      <section className="section wrap contact-grid">
        <div>
          <span className="eyebrow">{tr("personalSupportStartsHere")}</span>
          <h2>
            {tr("aTimeToDiscuss")}<br />
            {tr("yourPossibilities")}</h2>
          <p>
            {tr("chooseAServiceAnd")}</p>
          <div className="contact-row">
            <span className="eyebrow">{tr("callOurTeam")}</span>
            <span className="contact-phone">+1 (345) 945-8006</span>
          </div>
          <div className="contact-row">
            <span className="eyebrow">{tr("emailUs")}</span>
            <a href="mailto:admin@dembassy.ky">{tr("adminDembassyKy")}</a>
          </div>
          <div className="contact-row">
            <span className="eyebrow">{tr("visitUs")}</span>
            <p>
              {tr("unit3cGrandCayman")}<br />
              {tr("elizabethanSquareAmerigoHouse")}<br />
              {tr("ky11503CaymanIslands")}</p>
            <a
              className="text-link"
              style={{ font: "12px Arial", marginTop: "15px" }}
              target="_blank"
              rel="noopener"
              href={
                "https://www.google.com/maps/dir/?api=1&destination=19.2940755%2C-81.3798832"
              }
            >
              {tr("getDirections")}</a>
          </div>
        </div>
        <AppointmentForm />
      </section>
      <section className="section wrap" style={{ paddingTop: "0" }}>
        <div className="faq">
          <span className="eyebrow">{tr("beforeWeTalk")}</span>
          <h2>{tr("aFewHelpfulAnswers")}</h2>
          <details>
            <summary>
              {tr("isMyAppointmentConfirmed")}</summary>
            <p>
              {tr("noTheFormSends")}</p>
          </details>
          <details>
            <summary>{tr("whatShouldIPrepare")}</summary>
            <p>
              {tr("shareTheServiceYou")}</p>
          </details>
          <details>
            <summary>{tr("canIContactThe")}</summary>
            <p>
              {tr("yesCall")}{" "}<span>+1 (345) 945-8006</span>{" "}
              {tr("orEmail")}{" "}<a href="mailto:admin@dembassy.ky">{tr("adminDembassyKy2")}</a>.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

"use client";

import { useTranslations } from "next-intl";
import Link from "../localized-link";
import { whatsappNumber, whatsappUrl } from "../../lib/whatsapp";
export default function Contact() {
  const tr = useTranslations("contact");
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{tr("home")}</Link>
            <span>/</span>
            <span>{tr("contact")}</span>
          </div>
          <span className="eyebrow">{tr("contact2")}</span>
          <h1>
            {tr("aConversationCan")}<br />
            <em>{tr("openNewDoors")}</em>
          </h1>
          <p>
            {tr("haveAQuestionOr")}</p>
        </div>
      </section>
      <section className="section wrap contact-grid">
        <div>
          <span className="eyebrow">{tr("weReHereTo")}</span>
          <h2>{tr("letSConnect")}</h2>
          <div className="contact-row">
            <span className="eyebrow">{tr("callOurTeam")}</span>
            <a href="tel:+13459458006">+1 (345) 945-8006 ↗</a>
          </div>
          <div className="contact-row">
            <span className="eyebrow">WhatsApp</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{whatsappNumber} ↗</a>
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
              rel="noopener noreferrer"
              href="https://maps.app.goo.gl/z6ERwCTSebbF7CXK9"
            >
              {tr("getDirections")}</a>
            <div className="contact-map">
              <iframe
                title={tr("mapTitle")}
                src="https://maps.google.com/maps?q=19.2940755%2C-81.3798832&z=17&output=embed"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
        <div>
          <img
            className="office-photo"
            src="/assets/office.jpg?v=reception"
            alt={tr("dEmbassyOfficeReception")}
          />
          <span className="eyebrow">{tr("officeHoursCaymanIslands")}</span>
          <div className="hours">
            <div>
              <span>{tr("mondayFriday")}</span>
              <span>{tr("label830am500pm")}</span>
            </div>
            <div>
              <span>{tr("saturday")}</span>
              <span>{tr("byAppointment")}</span>
            </div>
            <div>
              <span>{tr("sunday")}</span>
              <span>{tr("closed")}</span>
            </div>
          </div>
          <div style={{ marginTop: "28px" }}>
            <Link className="button " href="/appointment/">
              {tr("requestAnAppointment")}<span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

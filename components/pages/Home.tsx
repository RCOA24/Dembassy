"use client";

import { useTranslations } from "next-intl";
import Link from "../localized-link";
import Script from "next/script";
import { CallToAction } from '../service-detail';
import { ServiceCardImage } from "../service-card-image";
export default function Home() {
  const tr = useTranslations("home");
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">{tr("caymanIslandsGlobalPossibilities")}</span>
          <h1>
            {tr("bridgingBorders")}<br />
            {tr("opening")}<br />
            <em>{tr("possibilities")}</em>
          </h1>
          <p>
            {tr("personalGuidanceForLife")}<br />
            {tr("fromYourFirstQuestion")}<br />
            {tr("moveForwardWithD")}</p>
          <div className="actions">
            <Link className="button " href="/services/">
              {tr("exploreOurServices")}<span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/about/">
              {tr("ourStory")}<span>↗</span>
            </Link>
          </div>
          <div className="hero-note">
            <span className="seal">◎</span>
            {tr("forIndividualsFamiliesAnd")}</div>
        </div>
        <div className="hero-image">
          <img
            src="/assets/cayman.webp"
            alt={tr("aerialViewOfThe")}
            fetchPriority="high"
          />
          <div className="image-label">
            <div>
              <small>{tr("localUnderstandingGlobalOutlook")}</small>
              <strong>{tr("yourJourneyStartsHere")}</strong>
            </div>
            <span aria-hidden="true">↗</span>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <span>{tr("personalizedGuidance")}</span>
        <span>{tr("clearCommunication")}</span>
        <span>{tr("professionalSupport")}</span>
        <span>{tr("basedInTheCayman")}</span>
      </div>
      <section className="section wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{tr("howWeCanHelp")}</span>
            <h2>
              {tr("oneTrustedConnection")}<br />
              {tr("soManyWaysForward")}</h2>
          </div>
          <p>
            {tr("forThePlacesYou")}</p>
        </div>
        <div className="service-grid">
          <Link className="service-card" href="/immigration-services/">
            <ServiceCardImage slug="immigration-services" />
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9"></circle>
              <ellipse cx="12" cy="12" rx="4" ry="9"></ellipse>
              <path d="M3 12h18M5 6h14M5 18h14"></path>
            </svg>
            <h3>{tr("immigration")}</h3>
            <p>
              {tr("findYourWayThrough")}</p>
            <span className="mini">{tr("liveWorkInCayman")}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service-card" href="/visa-services/">
            <ServiceCardImage slug="visa-services" />
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m21 3-7 18-3-8-8-3 18-7Z M11 13 21 3"></path>
            </svg>
            <h3>{tr("visaServices")}</h3>
            <p>
              {tr("personalGuidanceForYour")}</p>
            <span className="mini">{tr("travelWithAClearer")}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service-card" href="/passport-services/">
            <ServiceCardImage slug="passport-services" />
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="3" width="14" height="18" rx="1"></rect>
              <circle cx="12" cy="10" r="4"></circle>
              <path d="M8 10h8M12 6v8M9 17h6"></path>
            </svg>
            <h3>{tr("passportServices")}</h3>
            <p>
              {tr("supportWithCaymanIslands")}</p>
            <span className="mini">{tr("yourNextJourneyStarts")}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service-card" href="/corporate-services/">
            <ServiceCardImage slug="corporate-services" />
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                d={
                  "M4 21V7h8V3h8v18M2 21h20M8 10v2M8 15v2M16 7v2M16 12v2M16 17v4"
                }
              ></path>
            </svg>
            <h3>{tr("corporateServices")}</h3>
            <p>
              {tr("practicalSupportToEstablish")}</p>
            <span className="mini">{tr("buildYourBusiness")}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service-card" href="/naturalization-services/">
            <ServiceCardImage slug="naturalization-services" />
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 3C7 2 3 8 5 15s14 4 15-12ZM4 21 15 9"></path>
            </svg>
            <h3>{tr("naturalization")}</h3>
            <p>
              {tr("guidanceForBritishOverseas")}</p>
            <span className="mini">{tr("takeTheNextStep")}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link
            className="service-card"
            href="/notary-public-justice-of-the-peace/"
          >
            <ServiceCardImage slug="notary-public-justice-of-the-peace" />
            <svg
              className="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m4 16 12-12 4 4L8 20H4v-4ZM13 7l4 4M12 21h9"></path>
            </svg>
            <h3>{tr("notaryJusticeOfThe")}</h3>
            <p>
              {tr("assistanceWithAffidavitsAuthentication")}</p>
            <span className="mini">{tr("documentsCarefullyHandled")}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "28px",
            gap: "25px",
          }}
        >
          <p style={{ fontSize: "12px", margin: "0" }}>
            {tr("lookingForOngoingSupport")}</p>
          <Link
            className="text-link"
            href="/services/"
            style={{ whiteSpace: "nowrap" }}
          >
            {tr("viewAllServices")}</Link>
        </div>
      </section>
      <section className="section dark-section">
        <div className="wrap split">
          <img
            src="/assets/team.jpg"
            alt={tr("amerigoHouseAtElizabethan")}
            loading="lazy"
          />
          <div className="split-copy">
            <span className="eyebrow">
              {tr("rootedInCaymanConnected")}</span>
            <h2>
              {tr("bigPossibilities")}<br />
              <em>{tr("aPersonalApproach")}</em>
            </h2>
            <p>
              {tr("behindEveryApplicationIs")}</p>
            <p>
              {tr("dEmbassyBringsPeople")}</p>
            <div className="values-inline">
              <span>{tr("trust")}</span>
              <span>{tr("integrity")}</span>
              <span>{tr("personalAttention")}</span>
            </div>
            <Link href="/about/" className="text-link">
              {tr("getToKnowD")}<span>↗</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{tr("aClearerPathForward")}</span>
            <h2>
              {tr("everyJourneyBegins")}<br />
              {tr("withAConversation")}</h2>
          </div>
          <Link className="text-link" href="/appointment/">
            {tr("letSTalk")}<span>↗</span>
          </Link>
        </div>
        <div className="steps">
          <article className="step">
            <span className="number">01</span>
            <h3>{tr("aConversationAboutYou")}</h3>
            <p>
              {tr("shareYourPlansAnd")}</p>
          </article>
          <article className="step">
            <span className="number">02</span>
            <h3>{tr("clarityOnThePaperwork")}</h3>
            <p>
              {tr("workThroughTheRelevant")}</p>
          </article>
          <article className="step">
            <span className="number">03</span>
            <h3>{tr("supportAlongTheWay")}</h3>
            <p>
              {tr("stayInformedAsYour")}</p>
          </article>
        </div>
      </section>
      <section className="quote-section" aria-label={tr("googleReviews")}>
        <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
        <div className="elfsight-app-1184b2d7-cdb1-41be-813e-02c91171d6cd" data-elfsight-app-lazy="" />
      </section>
      <CallToAction />
    </>
  );
}

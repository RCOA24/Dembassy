"use client";

import { useTranslations } from "next-intl";
import Link from "../localized-link";
import { CallToAction } from '../service-detail';
export default function About() {
  const tr = useTranslations("about");
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{tr("home")}</Link>
            <span>/</span>
            <span>{tr("aboutUs")}</span>
          </div>
          <span className="eyebrow">{tr("aboutUs2")}</span>
          <h1>
            {tr("connectionsThatGo")}<br />
            <em>{tr("beyondBorders")}</em>
          </h1>
          <p>
            {tr("weHelpIndividualsAnd")}</p>
        </div>
      </section>
      <section className="section wrap split">
        <img
          src="/assets/office.jpg"
          alt={tr("dEmbassyOfficeReception")}
        />
        <div className="split-copy">
          <span className="eyebrow">{tr("whoWeAre")}</span>
          <h2>
            {tr("peopleFirst")}<br />
            {tr("possibilitiesAlways")}</h2>
          <p>
            {tr("dEmbassyIsA")}</p>
          <p>
            {tr("weServePeopleFrom")}</p>
          <p>
            {tr("fromTheCaymanIslands")}</p>
          <Link className="button " href="/appointment/">
            {tr("meetYourNextStep")}<span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section className="section dark-section">
        <div className="wrap mission-grid">
          <div>
            <span className="eyebrow">{tr("ourMission")}</span>
            <h2>
              {tr("connectingPeople")}<br />
              {tr("withTheRightSolutions")}</h2>
            <p style={{ marginTop: "25px" }}>
              {tr("reliableServiceInnovativeThinking")}</p>
          </div>
          <div>
            <span className="eyebrow">{tr("ourVision")}</span>
            <h2>
              {tr("aTrustedPartner")}<br />
              {tr("forWhatComesNext")}</h2>
            <p style={{ marginTop: "25px" }}>
              {tr("toBeTheGo")}</p>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">{tr("whatGuidesUs")}</span>
            <h2>{tr("theWayWeWork")}</h2>
          </div>
        </div>
        <div className="value-grid">
          <article>
            <h3>{tr("trustIntegrity")}</h3>
            <p>
              {tr("lastingRelationshipsBeginWith")}</p>
          </article>
          <article>
            <h3>{tr("yourNeedsUnderstood")}</h3>
            <p>
              {tr("everyClientBringsA")}</p>
          </article>
          <article>
            <h3>{tr("ideasThatMoveYou")}</h3>
            <p>
              {tr("practicalProblemSolvingAnd")}</p>
          </article>
        </div>
      </section>
      <CallToAction />
    </>
  );
}

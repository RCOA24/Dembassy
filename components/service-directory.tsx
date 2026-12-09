"use client";

import { useTranslations } from "next-intl";
import Link from "./localized-link";

import { useState } from "react";
import { services } from "../lib/site";
import { ServiceCardImage } from "./service-card-image";

const filters = [
  ["all", "all"],
  ["individual", "individual"],
  ["business", "business"],
  ["documents", "documents"],
] as const;

function ServiceIcon({ name }: { name: string }) {
  const shapes: Record<string, React.ReactNode> = {
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18M5 6h14M5 18h14" />
      </>
    ),
    plane: <path d="m21 3-7 18-3-8-8-3 18-7Z M11 13 21 3" />,
    passport: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="1" />
        <circle cx="12" cy="10" r="4" />
        <path d="M8 10h8M12 6v8M9 17h6" />
      </>
    ),
    building: (
      <path d="M4 21V7h8V3h8v18M2 21h20M8 10v2M8 15v2M16 7v2M16 12v2M16 17v4" />
    ),
    leaf: <path d="M20 3C7 2 3 8 5 15s14 4 15-12ZM4 21 15 9" />,
    pen: <path d="m4 16 12-12 4 4L8 20H4v-4ZM13 7l4 4M12 21h9" />,
    file: <path d="M6 3h9l4 4v14H6zM15 3v5h4M9 12h7M9 16h7" />,
    conversation: <><path d="M4 4h16v12H9l-5 4V4Z" /><path d="M8 8h8M8 12h6" /></>,
  };
  return (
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
      {shapes[name]}
    </svg>
  );
}

export function ServiceDirectory() {
  const tr = useTranslations("serviceDirectory");
  const content = useTranslations("serviceContent");
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const results = services.filter(
    (service) =>
      (category === "all" || service.category === category) &&
      [content(`${service.slug}.name`), content(`${service.slug}.description`), ...service.items.map((_, index) => content(`${service.slug}.item${index}`))]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="filters" role="group" aria-label={tr("filterServices")}>
        {filters.map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={`filter${category === value ? " active" : ""}`}
            aria-pressed={category === value}
            onClick={() => setCategory(value)}
          >
            {tr(label)}
          </button>
        ))}
        <div className="search">
          <input
            type="search"
            id="service-search"
            aria-label={tr("searchServices")}
            placeholder={tr("searchServices2")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <div className="service-grid" id="service-results" aria-live="polite">
        {results.map((service) => (
          <Link
            className="service-card"
            href={`/${service.slug}/`}
            key={service.slug}
          >
            <ServiceCardImage slug={service.slug} />
            <ServiceIcon name={service.icon} />
            <h3>{content(`${service.slug}.name`)}</h3>
            <p>{content(`${service.slug}.description`)}</p>
            <span className="mini">{content(`${service.slug}.tag`)}</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        ))}
        {results.length === 0 && (
          <p className="empty">
            {tr("noServicesMatchYour")}</p>
        )}
        {category === "all" && !query.trim() && (
          <div className="service-card callout">
            <h3>{tr("notSureWhereTo")}</h3>
            <p>
              {tr("tellUsAboutYour")}</p>
            <Link className="text-link" href="/contact/">
              {tr("talkToOurTeam")}</Link>
          </div>
        )}
      </div>
    </>
  );
}

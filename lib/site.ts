import type { Metadata } from "next";
import services from "../public/api/services.json";
import en from "../messages/en.json";

export { services };
export const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://dembassy.ky";

const descriptions: Record<string, string> = {
  "": en.metadata.home,
  about: en.metadata.about,
  services: en.metadata.services,
  contact: en.metadata.contact,
  appointment: en.metadata.appointment,
  careers: en.metadata.careers,
};

export const titles: Record<string, string> = {
  "": en.navigation.home,
  about: en.navigation.about,
  services: en.navigation.services,
  contact: en.navigation.contact,
  appointment: en.appointment.appointments,
  careers: en.careers.title,
  "privacy-notice": en.legal.privacy,
  "terms-of-service": en.legal.terms,
  ...Object.fromEntries(
    services.map((service) => [service.slug, en.serviceContent[service.slug as keyof typeof en.serviceContent].name]),
  ),
};

export function metadataFor(slug: string): Metadata {
  const title = `${titles[slug]} — D’ Embassy`;
  const description =
    en.serviceContent[slug as keyof typeof en.serviceContent]?.description ??
    descriptions[slug];
  const url = new URL(slug ? `/${slug}/` : "/", origin).toString();

  return {
    title,
    description,
    ...(slug === "privacy-notice" || slug === "terms-of-service" ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "D’ Embassy",
    },
    twitter: { card: "summary", title, description },
  };
}

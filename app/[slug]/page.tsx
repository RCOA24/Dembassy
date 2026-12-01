import { NextIntlClientProvider } from "next-intl";
import Home from "../../components/pages/Home";
import { isLocale, locales } from "../../lib/locales";
import { messagesFor } from "../../lib/messages";
import { notFound } from "next/navigation";
import { pageComponents } from "../../components/pages";
import { ServiceDetail } from "../../components/service-detail";
import { metadataFor, services, titles } from "../../lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(titles)
    .filter(Boolean)
    .concat(locales.filter((locale) => locale !== "en"))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  return metadataFor(isLocale(slug) ? "" : slug);
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  if (isLocale(slug) && slug !== "en") return <NextIntlClientProvider locale={slug} messages={messagesFor(slug)}><Home /></NextIntlClientProvider>;
  const service = services.find((item) => item.slug === slug);
  if (service) return <ServiceDetail service={service} />;
  const Component = pageComponents[slug];
  if (!Component) notFound();
  return <Component />;
}

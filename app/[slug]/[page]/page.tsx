import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import Careers from "../../../components/pages/Careers";
import { pageComponents } from "../../../components/pages";
import { ServiceDetail } from "../../../components/service-detail";
import { isLocale, locales } from "../../../lib/locales";
import { messagesFor } from "../../../lib/messages";
import { services, titles } from "../../../lib/site";

type Props = { params: Promise<{ slug: string; page: string }> };
export async function generateMetadata({ params }: Props) {
  const { page } = await params;
  return page === "privacy-notice" || page === "terms-of-service"
    ? { robots: { index: false, follow: true } }
    : {};
}
export function generateStaticParams() {
  return locales.filter((locale) => locale !== "en").flatMap((slug) =>
    Object.keys(titles).filter(Boolean).map((page) => ({ slug, page })),
  );
}
export default async function LocalizedPage({ params }: Props) {
  const { slug, page } = await params;
  if (!isLocale(slug) || slug === "en") notFound();
  const service = services.find((item) => item.slug === page);
  const Component = pageComponents[page];
  if (!service && !Component) notFound();
  return <NextIntlClientProvider locale={slug} messages={messagesFor(slug)}>
    {page === "careers" ? <Careers locale={slug} /> : service ? <ServiceDetail service={service} /> : <Component />}
  </NextIntlClientProvider>;
}

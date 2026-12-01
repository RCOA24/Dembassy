import SiteLayout from "../../components/site-layout";
import { isLocale } from "../../lib/locales";
export { metadata } from "../../components/site-layout";

export default async function SlugLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <SiteLayout locale={isLocale(slug) ? slug : "en"}>{children}</SiteLayout>;
}

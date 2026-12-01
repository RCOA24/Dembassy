import SiteLayout from "../../components/site-layout";
export { metadata } from "../../components/site-layout";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}

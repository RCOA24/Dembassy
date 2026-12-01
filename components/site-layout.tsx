import { NextIntlClientProvider } from "next-intl";
import { messagesFor } from "../lib/messages";
import type { Locale } from "../lib/locales";
import type { Metadata } from "next";
import { Footer } from "./footer";
import { Header } from "./header";
import { origin } from "../lib/site";
import en from "../messages/en.json";
import { whatsappNumber, whatsappUrl } from "../lib/whatsapp";
import "../app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "D’ Embassy",
  description: en.metadata.description,
  icons: { icon: { url: "/assets/logodembassy.jpg", type: "image/jpeg" } },
};

export default function SiteLayout({
  children, locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const business = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "D’ Embassy",
    url: origin,
    telephone: "+1-345-945-8006",
    email: "admin@dembassy.ky",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Unit 3C, Grand Cayman, 80 Shedden Road, Elizabethan Square, Amerigo House",
      addressLocality: "Grand Cayman",
      postalCode: "KY1-1503",
      addressCountry: "KY",
    },
  };

  return (
    <html lang={locale}>
      <body>
        <a className="skip" href="#main">
          {messagesFor(locale).accessibility.skip}
        </a>
        <NextIntlClientProvider locale={locale} messages={messagesFor(locale)}>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${whatsappNumber}`}>
          <img src="/assets/whatsapp.png" alt="" width="56" height="56" />
        </a>
        </NextIntlClientProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(business).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}

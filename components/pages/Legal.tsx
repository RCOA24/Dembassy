"use client";

import { useTranslations } from "next-intl";
import Link from "../localized-link";

function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const t = useTranslations("legal");
  const navigation = useTranslations("navigation");
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{navigation("home")}</Link><span>/</span><span>{t(type)}</span>
          </div>
          <h1>{t(type)}</h1>
        </div>
      </section>
      <article className="section wrap legal-content" lang="en">
        <p><strong>Last Updated: November 2026</strong></p>
        {type === "privacy" ? <PrivacyContent /> : <TermsContent />}
      </article>
    </>
  );
}

function PrivacyContent() {
  return <>
    <p>At <strong>D’Embassy</strong>, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store and share your information when you visit our website, contact us or use our services.</p>
    <h2>1. Information We Collect</h2>
    <p>We may collect personal information that you provide to us, including:</p>
    <ul>
      <li>Your name, address, telephone number and email address.</li>
      <li>Passport details and other identification documents.</li>
      <li>Employment history, CVs, qualifications and references.</li>
      <li>Immigration, work permit, passport and application-related information.</li>
      <li>Business and company information.</li>
      <li>Payment and transaction details.</li>
      <li>Any other information necessary to provide the services you request.</li>
    </ul>
    <h2>2. How We Use Your Information</h2>
    <p>We use your information to respond to enquiries, provide administrative and business support, assist with recruitment and employment, coordinate immigration and documentation services, process payments and communicate with you about your requests. We only use your information for legitimate purposes connected with our business and the services you request.</p>
    <h2>3. Sharing Your Information</h2>
    <p>We do not sell or rent your personal information. Where necessary, we may share relevant information with employers, government departments, authorized representatives and service providers to complete the services you request.</p>
    <h2>4. Protecting Your Information</h2>
    <p>We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, loss or destruction. We take reasonable steps to ensure that your information remains secure and confidential.</p>
    <h2>5. Information Retention</h2>
    <p>We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected or as required by law.</p>
    <h2>7. Your Privacy Rights</h2>
    <p>You have the right to access your personal information, request correction of inaccurate information, request deletion of your information where applicable, and withdraw your consent at any time where consent is the basis for its use.</p>
    <h2>10. Changes to This Privacy Notice</h2>
    <p>We may update this Privacy Policy from time to time. Any changes will be published on our website with the revised date.</p>
    <h2>11. Contact Us</h2>
    <p>If you have questions about this Privacy Policy or how your personal information is handled, please contact us:</p>
    <p><strong>Email:</strong> <a href="mailto:admin@dembassy.ky">admin@dembassy.ky</a><br /><strong>Telephone:</strong> +1 (345) 948-8006</p>
    <p>At D’Embassy, we value your trust and are committed to handling your personal information with care, respect and confidentiality.</p>
  </>;
}

function TermsContent() {
  return <>
    <p>Welcome to <strong>D’Embassy</strong>. These Terms of Service outline the conditions under which we provide our services and govern your use of our website. By accessing our website or engaging our services, you agree to these terms.</p>
    <h2>1. Our Services</h2>
    <p>D’Embassy provides administrative assistance, recruitment support, business services, immigration and documentation assistance, and related consultancy services.</p>
    <h2>2. Client Responsibilities</h2>
    <p>To help us provide our services efficiently, clients are expected to:</p>
    <ul>
      <li>Provide accurate and complete information.</li>
      <li>Submit all required documents and information on time.</li>
      <li>Respond promptly to requests for additional details.</li>
      <li>Pay agreed service fees when due.</li>
      <li>Inform us of any changes that may affect their request or application.</li>
    </ul>
    <h2>3. Fees and Payments</h2>
    <p>Our service fees will be communicated to clients before work begins. Payment terms will be provided through the relevant invoice or service agreement. Any applicable government or third-party fees will be communicated separately.</p>
    <h2>4. Confidentiality</h2>
    <p>We respect the privacy of our clients and handle personal and confidential information with care. Information will only be shared where necessary to provide the requested services, with appropriate authorization, or where required or permitted by law. Please refer to our <Link href="/privacy-notice/">Privacy Policy</Link> for further details.</p>
    <h2>5. Applications and Processing</h2>
    <p>D’Embassy provides assistance with preparing, coordinating and submitting applications and documentation. However, final decisions on government applications, permits, approvals and other official matters are made by the relevant authorities. We cannot guarantee approval or specific processing times.</p>
    <h2>6. Cancellations and Refunds</h2>
    <p>If you wish to cancel a service, please contact us as soon as possible. Any refund of professional service fees will depend on the work already completed and the terms agreed upon. Government and third-party fees may be non-refundable.</p>
    <h2>7. Changes to Our Services and Terms</h2>
    <p>D’Embassy reserves the right to update its services and these Terms of Service when necessary. Any updates will be published on our website and will take effect from the date stated.</p>
    <h2>8. Governing Law</h2>
    <p>These Terms of Service are governed by the laws of the Cayman Islands.</p>
    <h2>9. Contact Us</h2>
    <p>If you have any questions about these Terms of Service or our services, please contact us:</p>
    <p><strong>D’Embassy</strong><br />Email: <a href="mailto:admin@dembassy.ky">admin@dembassy.ky</a><br />Telephone: +1 (345) 945-8006</p>
    <p>Thank you for choosing D’Embassy. We appreciate your trust and look forward to assisting you.</p>
  </>;
}

export function PrivacyNotice() { return <LegalPage type="privacy" />; }
export function TermsOfService() { return <LegalPage type="terms" />; }

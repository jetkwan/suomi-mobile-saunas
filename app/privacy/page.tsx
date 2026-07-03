import type { Metadata } from "next";
import Link from "next/link";
import GoogleAdsPhoneLink from "../components/google-ads-phone-link";

const EMAIL = "contact@suomimobilesaunas.com";
const PHONE_DISPLAY = "647-686-8101";

export const metadata: Metadata = {
  title: "Privacy Policy | Suomi Mobile Saunas",
  description:
    "Privacy Policy for Suomi Mobile Saunas, covering how inquiry, booking, and contact information is collected and used.",
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <div className="legal-topbar">
          <Link className="legal-back" href="/">
            Back to home
          </Link>
        </div>

        <article className="legal-card">
          <p className="eyebrow">Privacy Policy</p>
          <h1>Privacy Policy</h1>
          <p className="legal-effective">Effective date: June 8, 2026</p>
          <p>
            Suomi Mobile Saunas respects your privacy. This Privacy Policy explains what personal
            information we collect, how we use it, when we may share it, and how you can contact us
            with privacy-related questions.
          </p>

          <section className="legal-section">
            <h2>Who we are</h2>
            <p>
              Suomi Mobile Saunas provides mobile wood-burning sauna rentals for private,
              corporate, retreat, and partner rental use across Ontario, including the Greater
              Toronto Area and surrounding cottage country.
            </p>
          </section>

          <section className="legal-section">
            <h2>Information we collect</h2>
            <p>We may collect information you provide directly to us, including:</p>
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Preferred rental dates</li>
              <li>Location or postal code</li>
              <li>Rental type and duration</li>
              <li>Delivery, setup, access, and booking notes</li>
              <li>Any other information you choose to include in an inquiry or booking request</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>How we use your information</h2>
            <p>We may use your information to:</p>
            <ul>
              <li>Respond to inquiries and booking requests</li>
              <li>Confirm availability and coordinate delivery or setup</li>
              <li>Communicate about pricing, scheduling, and rental details</li>
              <li>Operate and improve our website, services, and booking process</li>
              <li>Maintain records related to customer service, bookings, and business operations</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Booking platform and third-party services</h2>
            <p>
              We may use third-party tools and service providers to help operate our website and
              rental process. These may include our booking platform, website hosting, email
              services, payment-related tools, and communications tools.
            </p>
            <p>
              Based on our current setup, this may include Booqable for booking-related
              functionality. If you interact with a third-party booking widget or service, your
              information may also be processed according to that third party&apos;s privacy practices.
            </p>
            <p>
              We may also introduce tools such as analytics platforms, scheduling tools, payment
              providers, communications tools, or advertising platforms in the future. If we do,
              this Privacy Policy should be updated to reflect those tools and how related personal
              information is handled.
            </p>
          </section>

          <section className="legal-section">
            <h2>How we share information</h2>
            <p>We do not sell your personal information. We may share information:</p>
            <ul>
              <li>With service providers that help us operate our business and website</li>
              <li>When needed to fulfill or manage a booking or customer request</li>
              <li>If required by law, legal process, or to protect our rights and safety</li>
              <li>As part of a business transition such as a sale, restructuring, or transfer</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Cookies and website data</h2>
            <p>
              Our website and third-party tools may use cookies, embedded scripts, or similar
              technologies to support functionality, improve performance, and understand how the
              site is used.
            </p>
            <p>
              At times this may include general website analytics, booking-related embeds,
              performance monitoring, payment-related workflows, or other tools that help us operate
              the business and improve the customer experience. If those tools materially change
              what information is collected, this policy should be updated.
            </p>
          </section>

          <section className="legal-section">
            <h2>Data retention</h2>
            <p>
              We retain personal information for as long as reasonably necessary to respond to
              inquiries, manage bookings, maintain business records, resolve disputes, and meet
              legal or operational obligations.
            </p>
          </section>

          <section className="legal-section">
            <h2>Your choices</h2>
            <p>
              You may contact us to request access to, correction of, or deletion of the personal
              information you have provided, subject to any legal or operational obligations we may
              have to retain certain records.
            </p>
          </section>

          <section className="legal-section">
            <h2>Security</h2>
            <p>
              We take reasonable steps to protect personal information, but no method of internet
              transmission or electronic storage is completely secure. For that reason, we cannot
              guarantee absolute security.
            </p>
          </section>

          <section className="legal-section">
            <h2>Children&apos;s privacy</h2>
            <p>
              Our website and services are not intended for children, and we do not knowingly
              collect personal information directly from children.
            </p>
          </section>

          <section className="legal-section">
            <h2>Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Updated versions will be posted
              on this page with a revised effective date.
            </p>
          </section>

          <section className="legal-section">
            <h2>Contact us</h2>
            <p>
              For privacy questions, contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or{" "}
              <GoogleAdsPhoneLink phoneNumber="+16476868101">{PHONE_DISPLAY}</GoogleAdsPhoneLink>.
            </p>
            <p>
              If you have a privacy concern, you may contact us first and we will make reasonable
              efforts to address the issue directly.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import GoogleAdsPhoneLink from "../components/google-ads-phone-link";

const EMAIL = "contact@suomimobilesaunas.com";
const PHONE_DISPLAY = "647-686-8101";

export const metadata: Metadata = {
  title: "Terms & Conditions | Suomi Mobile Saunas",
  description:
    "Terms and Conditions for Suomi Mobile Saunas, including booking, delivery, pricing, and rental-use expectations.",
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <div className="legal-topbar">
          <Link className="legal-back" href="/">
            Back to home
          </Link>
        </div>

        <article className="legal-card">
          <p className="eyebrow">Terms &amp; Conditions</p>
          <h1>Terms &amp; Conditions</h1>
          <p className="legal-effective">Effective date: June 8, 2026</p>
          <p>
            These Terms &amp; Conditions govern use of the Suomi Mobile Saunas website and the
            inquiry, booking, delivery, and rental of our mobile sauna services.
          </p>

          <section className="legal-section">
            <h2>Website use</h2>
            <p>
              By using this website, you agree to use it only for lawful purposes and in a way that
              does not interfere with the website, our operations, or other users.
            </p>
          </section>

          <section className="legal-section">
            <h2>Bookings and availability</h2>
            <p>
              Website information is provided for general guidance. Booking availability is subject
              to date selection, operational capacity, delivery feasibility, and final confirmation
              through our booking or communications process.
            </p>
            <p>
              We reserve the right to decline or cancel a booking request where timing, access,
              delivery conditions, location suitability, safety concerns, or other operational
              requirements cannot be reasonably met.
            </p>
          </section>

          <section className="legal-section">
            <h2>Pricing</h2>
            <p>
              Current listed base rates are: weekend rental (2 days) at $499, weekly rental (7
              days) at $699, and monthly rental (30 days) at $2,499, unless otherwise updated on
              the website or confirmed directly by us.
            </p>
            <p>
              Partner rentals, seasonal placements, and other custom arrangements may be quoted
              separately.
            </p>
          </section>

          <section className="legal-section">
            <h2>Payment terms</h2>
            <p>
              Unless otherwise stated in writing, full payment is due prior to delivery.
            </p>
          </section>

          <section className="legal-section">
            <h2>Delivery charges</h2>
            <p>
              Delivery is currently priced at $2/km to the destination. Delivery cost is not
              necessarily fully confirmed at the time of booking and may be finalized after review
              of the destination, access, route, and rental details.
            </p>
            <p>
              Based on our current website terms, the final delivery charge may be deducted from the
              security deposit after the rental.
            </p>
          </section>

          <section className="legal-section">
            <h2>Firewood policy</h2>
            <p>
              Firewood is currently priced at $20 per day. Unused firewood is refundable, subject
              to reasonable verification and our final rental review process.
            </p>
          </section>

          <section className="legal-section">
            <h2>Security deposit</h2>
            <p>
              A $500 security deposit may be required. The security deposit may be used to cover
              damage beyond regular use and normal wear and tear, as well as applicable delivery
              fees or other charges permitted under the booking or rental agreement.
            </p>
          </section>

          <section className="legal-section">
            <h2>Site access and setup requirements</h2>
            <p>
              Customers are responsible for providing accurate information about the delivery
              location, access conditions, and placement area. A suitable site generally requires
              safe trailer access, adequate clearance, and a reasonably level placement area.
            </p>
            <p>
              We may refuse delivery or setup, or require a revised plan, if the location is
              unsafe, inaccessible, legally restricted, or unsuitable for the sauna trailer.
            </p>
          </section>

          <section className="legal-section">
            <h2>Customer responsibilities during the rental</h2>
            <p>Customers agree to use the sauna responsibly and safely. This includes:</p>
            <ul>
              <li>Following any operating, heating, and safety instructions we provide</li>
              <li>Ensuring only appropriate and lawful use of the unit</li>
              <li>Taking reasonable care to avoid misuse, damage, or unsafe conditions</li>
              <li>Keeping the surrounding area suitable for use and pickup</li>
            </ul>
            <p>
              Additional use restrictions, safety terms, waiver language, and operational
              requirements may be set out in the rental contract or waiver provided for a specific
              booking.
            </p>
          </section>

          <section className="legal-section">
            <h2>Damage, loss, and security deposit</h2>
            <p>
              Customers may be responsible for damage, abnormal cleaning, misuse, missing items, or
              other loss related to the rental, subject to the final terms confirmed for the
              booking. We may apply charges against a security deposit where applicable.
            </p>
          </section>

          <section className="legal-section">
            <h2>Cancellations and changes</h2>
            <p>
              Unless otherwise stated in writing:
            </p>
            <ul>
              <li>10 or more business days&apos; notice: full refund</li>
              <li>
                3 to 9 business days&apos; notice: 50% refund or the option to rebook for a firm
                future date
              </li>
              <li>Less than 3 business days&apos; notice: non-refundable</li>
            </ul>
            <p>
              Rescheduling, refunds, and rebooking may also depend on the booking method, rental
              timing, and whether delivery or preparation work has already been committed.
            </p>
          </section>

          <section className="legal-section">
            <h2>Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, Suomi Mobile Saunas is not liable for
              indirect, incidental, special, or consequential damages arising from website use,
              booking requests, delays, delivery limitations, weather, site conditions, or rental
              use, except where liability cannot be excluded by law.
            </p>
          </section>

          <section className="legal-section">
            <h2>No guarantee of uninterrupted website access</h2>
            <p>
              We do not guarantee that the website or any embedded booking functionality will always
              be uninterrupted, error-free, or continuously available.
            </p>
          </section>

          <section className="legal-section">
            <h2>Changes to these terms</h2>
            <p>
              We may update these Terms &amp; Conditions from time to time. Updated versions will be
              posted on this page with a revised effective date.
            </p>
          </section>

          <section className="legal-section">
            <h2>Partner rentals</h2>
            <p>
              Partner rentals, seasonal placements, and custom business arrangements may be subject
              to different pricing, payment terms, cancellation terms, deposit structures, delivery
              terms, operational requirements, and contract terms than standard private rentals.
            </p>
          </section>

          <section className="legal-section">
            <h2>Governing law</h2>
            <p>
              These Terms &amp; Conditions are governed by the laws of the Province of Ontario and
              the applicable laws of Canada.
            </p>
          </section>

          <section className="legal-section">
            <h2>Contact us</h2>
            <p>
              For questions about these terms, contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>{" "}
              or <GoogleAdsPhoneLink phoneNumber="+16476868101">{PHONE_DISPLAY}</GoogleAdsPhoneLink>.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}

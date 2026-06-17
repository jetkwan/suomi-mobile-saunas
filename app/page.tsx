"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

const EMAIL = "contact@suomimobilesaunas.com";
const PHONE_DISPLAY = "647-686-8101";
const PHONE_E164 = "+16476868101";
const WHATSAPP_URL = "https://wa.me/16476868101";
const BOOKING_MODE: "google" | "calendar" | "booqable" = "booqable";
// TODO: Add the Google Appointment Schedule URL when the calendar is ready.
const GOOGLE_APPOINTMENT_SCHEDULE_URL = "";
const BOOQABLE_SCRIPT_URL =
  "https://e0d88120-3db7-4f3d-82ef-793f39e5d115.assets.booqable.com/v2/booqable.js";
const CHANGEROOM_IMAGE_URL =
  "https://content.booqablecdn.com/uploads/f415eaa580b49c3527b5f807d9af1c8b/photo/photo/d8c43980-bc86-41f0-909f-516a9082fb84/1758226862-487404342208094-0030-6684/PXL_20250826_151310818.jpeg";
const SAUNA_INTERIOR_IMAGE_URL =
  "https://content.booqablecdn.com/uploads/f415eaa580b49c3527b5f807d9af1c8b/photo/photo/afbe8166-7838-4cf4-9b4d-fe9004cdefdb/1758226895-134506476357258-0001-0470/PXL_20250825_192512270.jpeg";

const experienceSlides = [
  {
    label: "Our Sauna",
    alt: "Suomi mobile sauna exterior in a snowy Finnish-style winter landscape",
    src: "/sauna-winter-bg.png",
    type: "image",
    objectPosition: "center 58%",
  },
  {
    label: "Changeroom",
    alt: "Private changeroom inside the Suomi mobile sauna",
    src: CHANGEROOM_IMAGE_URL,
    type: "image",
    objectPosition: "center center",
  },
  {
    label: "Interior",
    alt: "Wood-lined sauna interior with benches",
    src: SAUNA_INTERIOR_IMAGE_URL,
    type: "image",
    objectPosition: "center center",
  },
];

const bookingProductDetails = [
  "Authentic wood-burning heat",
  "Private changeroom",
  "Fits 8+ adults",
  "Delivery from GTA",
];

// TODO: Add GSAP ScrollTrigger motion once gsap is approved for installation.
// TODO: Replace lightweight CSS/text icons with lucide-react once lucide-react is approved for installation.

const navItems = [
  { label: "Rentals", href: "#rentals" },
  { label: "Pricing", href: "#pricing" },
  { label: "Partnerships", href: "#partnerships" },
  { label: "Booking", href: "#booking" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const pricingPlans = [
  {
    name: "Weekend",
    duration: "2 days",
    price: "$499",
    bestFor: "Backyards, birthdays, short cottage stays, and small group events.",
  },
  {
    name: "Weekly",
    duration: "7 days",
    price: "$699",
    bestFor: "Cottage weeks, retreats, extended family gatherings, and wellness stays.",
  },
  {
    name: "Monthly",
    duration: "30 days",
    price: "$2,499",
    bestFor: "Longer cottage stays, seasonal testing, and extended private use.",
  },
];

const flagshipFeatures = [
  "Cottage weekends",
  "Private gatherings",
  "Wellness retreats",
];

const partnerBenefits = [
  ["Increase Guest Appeal", "Give visitors a wellness feature that makes your property easier to market."],
  ["Create New Revenue", "Package sauna access into stays, memberships, events, or private sessions."],
  [
    "No Permanent Build Required",
    "A trailer sauna lets you offer the experience without committing limited property space to a permanent structure.",
  ],
];

const partnerAudiences = [
  "Cottage properties",
  "Boutique stays",
  "Retreat spaces",
  "Event venues",
];

const processSteps = [
  ["Book Your Rental", "Choose your rental dates through our booking platform and complete your booking online."],
  ["We Plan the Details", "We confirm your date, access, firewood needs, and setup plan."],
  ["Prepare for the Rental", "Before the rental, you will receive clear arrival, setup, and use details."],
  ["We Deliver the Sauna", "The wood-burning trailer sauna is brought to your location, positioned, and prepared for use."],
];

const faqItems = [
  [
    "Where do you deliver?",
    "We are based in the GTA and serve suitable locations across the Greater Toronto Area and surrounding cottage country. We typically drive up to 2 to 3 hours depending on rental duration, location, and access.",
  ],
  [
    "How much does delivery cost?",
    "Delivery is priced at $2/km to your destination. The final delivery charge is deducted from the security deposit after the rental.",
  ],
  [
    "What are your rental prices?",
    "Weekend rentals are $499 for 2 days, weekly rentals are $699 for 7 days, and monthly rentals are $2,499 for 30 days. Partner rentals are custom quoted.",
  ],
  ["How does firewood work?", "Firewood is charged at $20/day. Any unused firewood is refundable."],
  [
    "Can businesses rent the sauna for a month or season?",
    "Yes. Partner rentals are available for suitable properties and businesses. These are custom quoted based on the use case, location, duration, and operational needs.",
  ],
  [
    "What clearance do I need?",
    "A suitable location generally needs a 10-foot wide and high delivery path, at least 17 feet of parking or placement length, a reasonably level surface, and safe trailer access. We will help confirm whether your location is suitable.",
  ],
];

const bookingFaqItems = [
  [
    "What clearance do I need?",
    "A suitable location generally needs a 10-foot wide and high delivery path, at least 17 feet of parking or placement length, and safe trailer access.",
  ],
  [
    "Can businesses rent your saunas?",
    "Yes. Partner rentals are available for suitable properties and businesses. These are custom quoted based on the use case, location, duration, and operational needs.",
  ],
];

const durationPrices: Record<string, number | null> = {
  "Weekend - 2 days - $499": 499,
  "Weekly - 7 days - $699": 699,
  "Monthly - 30 days - $2,499": 2499,
  "Custom / Partner Rental": null,
};

export default function Home() {
  useRevealMotion();

  return (
    <main className="site-shell">
      <Navbar />
      <Hero />
      <FlagshipSauna />
      <RentalPricing />
      <BookingSection />
      <PartnerRentals />
      <HowItWorks />
      <FAQ />
      <FinalCTA />
      <Footer />
      <MobileCTA />
    </main>
  );
}

function useRevealMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`floating-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="floating-nav-inner">
        <a className="brand-mark" href="#top" aria-label="Suomi Mobile Saunas home">
          <Image src="/suomi-logo.png" alt="Suomi Mobile Saunas" width={1260} height={600} priority />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-secondary" href="#partnerships">
            Partner With Us
          </a>
          <a className="nav-primary" href="#booking">
            Book Now
          </a>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-menu-overlay ${open ? "is-open" : ""}`} onClick={() => setOpen(false)}>
        <div className={`mobile-menu ${open ? "is-open" : ""}`} onClick={(event) => event.stopPropagation()}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <figure className="hero-media hero-media-picture">
        <picture className="hero-picture">
          <source media="(max-width: 760px)" srcSet="/sauna-hero-mobile.png" />
          <img
            className="hero-picture-image"
            src="/sauna-hero.png"
            alt="Wood-burning Suomi mobile sauna delivered lakeside"
          />
        </picture>
      </figure>
      <div className="hero-inner">
        <div className="hero-copy">
          <h1 className="hero-title-desktop">An Authentic Finnish Sauna Experience</h1>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href="#booking">
              Book Now
            </a>
            <a className="button button-ghost" href="#pricing">
              View Pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlagshipSauna() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = experienceSlides[activeSlide];
  const showPreviousSlide = () =>
    setActiveSlide((value) => (value === 0 ? experienceSlides.length - 1 : value - 1));
  const showNextSlide = () =>
    setActiveSlide((value) => (value === experienceSlides.length - 1 ? 0 : value + 1));

  return (
    <section className="section product-section" id="rentals" aria-labelledby="product-heading">
      <div className="product-layout">
        <div className="product-copy reveal">
          <p className="eyebrow">The experience</p>
          <h2 id="product-heading">Private heat, quiet reset, and room to gather.</h2>
          <p>
            Designed for cottage weekends, private gatherings, and wellness retreats, the Suomi
            sauna brings authentic wood-burning heat wherever you want the ritual to happen.
          </p>
        </div>

        <div
          className="product-gallery reveal"
          aria-label="Photos of the Suomi mobile sauna"
          aria-roledescription="carousel"
        >
          <figure className="product-photo product-photo-large experience-slide">
            <Image
              key={currentSlide.label}
              src={currentSlide.src ?? ""}
              alt={currentSlide.alt}
              fill
              sizes="(max-width: 760px) calc(100vw - 28px), (max-width: 1100px) 100vw, 56vw"
              style={{ objectPosition: currentSlide.objectPosition ?? "center center" }}
            />
            <button
              className="slide-arrow slide-arrow-prev"
              type="button"
              aria-label="Show previous sauna photo"
              onClick={showPreviousSlide}
            >
              &lt;
            </button>
            <button
              className="slide-arrow slide-arrow-next"
              type="button"
              aria-label="Show next sauna photo"
              onClick={showNextSlide}
            >
              &gt;
            </button>
            <figcaption>{currentSlide.label}</figcaption>
          </figure>
        </div>
      </div>
      <div className="feature-grid">
        {flagshipFeatures.map((feature) => (
          <div className="feature-card reveal" key={feature}>
            <span className="mini-icon" aria-hidden="true" />
            <p>{feature}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function RentalPricing() {
  return (
    <section className="section pricing-section" id="pricing" aria-labelledby="pricing-heading">
      <div className="section-header reveal">
        <p className="eyebrow">Rates and details</p>
        <h2 id="pricing-heading">Rental pricing</h2>
        <p>
          Firewood and delivery are shown clearly because the best rental experience starts with
          clean expectations.
        </p>
      </div>
      <div className="pricing-grid">
        {pricingPlans.map((plan) => (
          <article className="pricing-card reveal" key={plan.name}>
            <p className="plan-duration">{plan.duration}</p>
            <h3>{plan.name}</h3>
            <strong>{plan.price}</strong>
            <p>{plan.bestFor}</p>
          </article>
        ))}
      </div>
      <div className="pricing-notes reveal">
        <p>
          <strong>Firewood:</strong> charged at $20/day. Unused firewood is refundable.
        </p>
        <p>
          <strong>Delivery:</strong> charged at $2/km to the destination. We currently serve the
          GTA and surrounding cottage country, typically within a 2 to 3 hour driving range.
          The final delivery charge is deducted from the security deposit after the rental.
        </p>
      </div>
      <div className="pricing-partner-note reveal">
        <div className="pricing-partner-copy">
          <p className="pricing-partner-kicker">Seasonal and partner rentals</p>
          <p>
            <strong>Partner and seasonal placements</strong> are custom quoted for properties,
            retreats, and businesses.
          </p>
        </div>
        <a href="#partnerships">Explore partner rentals</a>
      </div>
      <div className="pricing-cta reveal">
        <a className="button button-primary" href="#booking">
          Book Now
        </a>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section className="section booking-section" id="booking" aria-labelledby="booking-heading">
      <div className="section-header reveal">
        <p className="eyebrow">Booking</p>
        <h2 id="booking-heading">
          {BOOKING_MODE === "booqable"
            ? "Book your sauna rental."
            : "Tell us when and where you would like the sauna."}
        </h2>
        <p>
          {BOOKING_MODE === "booqable"
            ? "Choose your rental dates directly through our booking platform. Questions about delivery, firewood, or setup? Text us anytime."
            : "Share your preferred date, rental length, and location. We will reply with availability, setup details, and next steps."}
        </p>
      </div>
      {BOOKING_MODE === "google" ? (
        <GoogleAppointmentSchedule />
      ) : BOOKING_MODE === "calendar" ? (
        <CustomBookingCalendar />
      ) : (
        <BooqableBookingEmbed />
      )}
    </section>
  );
}

function GoogleAppointmentSchedule() {
  const hasGoogleCalendarLink = GOOGLE_APPOINTMENT_SCHEDULE_URL.trim().length > 0;

  return (
    <div className="google-booking-card reveal">
      <div className="google-calendar-panel">
        <div className="calendar-head">
          <div>
            <p className="eyebrow">Availability calendar</p>
            <h3>Request a sauna rental date</h3>
          </div>
          <span className="calendar-note">
            {hasGoogleCalendarLink ? "Google Calendar" : "Email request"}
          </span>
        </div>

        {hasGoogleCalendarLink ? (
          <iframe
            className="google-calendar-frame"
            title="Suomi Mobile Saunas availability calendar"
            src={GOOGLE_APPOINTMENT_SCHEDULE_URL}
            loading="lazy"
          />
        ) : (
          <div className="google-calendar-placeholder">
            <p className="eyebrow">Calendar connection</p>
            <h3>Online availability calendar coming soon.</h3>
            <p>
              For now, send your preferred date, rental length, and location by email, text, or
              WhatsApp. We will reply with availability, setup details, and next steps.
            </p>
          </div>
        )}
      </div>

      <aside className="google-booking-details" aria-label="Availability request details">
        <p className="eyebrow">How requests work</p>
        <h3>
          {hasGoogleCalendarLink
            ? "Choose a time to request availability."
            : "Contact us to book for now."}
        </h3>
        <p>
          {hasGoogleCalendarLink
            ? "The calendar will collect your preferred date, rental length, location, and notes. We will reply with availability, setup details, and next steps."
            : "Send your preferred date, rental length, location, and notes. We will reply with availability, setup details, and next steps."}
        </p>
        <div className="summary-pricing">
          <span>Weekend $499</span>
          <span>Weekly $699</span>
          <span>Monthly $2,499</span>
          <span>Delivery $2/km</span>
        </div>
        {hasGoogleCalendarLink ? (
          <a
            className="button button-primary"
            href={GOOGLE_APPOINTMENT_SCHEDULE_URL}
            target="_blank"
            rel="noreferrer"
          >
            Open Calendar
          </a>
        ) : (
          <a className="button button-primary" href="#contact">
            Contact Us
          </a>
        )}
        <div className="contact-row">
          <a href={`tel:${PHONE_E164}`}>Call</a>
          <a href={`sms:${PHONE_E164}`}>Text</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`}>Email</a>
        </div>
      </aside>
    </div>
  );
}

function CustomBookingCalendar() {
  const [selectedDay, setSelectedDay] = useState(14);
  const [rentalType, setRentalType] = useState("Private Rental");
  const [duration, setDuration] = useState("Weekend - 2 days - $499");
  const [location, setLocation] = useState("");
  const [questions, setQuestions] = useState("");

  const unavailable = new Set([6, 12, 19, 20, 27]);
  const basePrice = durationPrices[duration];
  const selectedDate = `June ${selectedDay}, 2026`;

  return (
    <div className="booking-grid reveal">
      <div className="booking-widget">
        <div className="calendar-head">
          <div>
            <p className="eyebrow">Preferred date</p>
            <h3>June 2026</h3>
          </div>
          <span className="calendar-note">Choose your preferred date</span>
        </div>

        <div className="calendar" aria-label="Preferred rental date calendar">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
            <span className="weekday" key={`${day}-${index}`}>
              {day}
            </span>
          ))}
          <span className="calendar-empty" />
          {Array.from({ length: 30 }, (_, index) => {
            const day = index + 1;
            const isUnavailable = unavailable.has(day);
            const isSelected = day === selectedDay;

            return (
              <button
                className={`date-button ${isSelected ? "is-selected" : ""} ${
                  isUnavailable ? "is-unavailable" : ""
                }`}
                key={day}
                type="button"
                aria-pressed={isSelected}
                disabled={isUnavailable}
                onClick={() => setSelectedDay(day)}
              >
                <span>{day}</span>
                <small>{isUnavailable ? "Limited" : "Request"}</small>
              </button>
            );
          })}
        </div>

        <form className="inquiry-form" aria-label="Sauna rental inquiry details">
          <label>
            <span>Rental type</span>
            <select value={rentalType} onChange={(event) => setRentalType(event.target.value)}>
              <option>Private Rental</option>
              <option>Corporate / Organization Rental</option>
              <option>Cottage Rental</option>
              <option>Retreat / Event Rental</option>
              <option>Partner Rental</option>
            </select>
          </label>

          <label>
            <span>Rental duration</span>
            <select value={duration} onChange={(event) => setDuration(event.target.value)}>
              {Object.keys(durationPrices).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label>
            <span>Location / postal code</span>
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Example: Muskoka, M5V, Oakville"
            />
          </label>

          <label className="form-wide">
            <span>Notes or questions</span>
            <textarea
              value={questions}
              onChange={(event) => setQuestions(event.target.value)}
              placeholder="Tell us about timing, guests, cottage roads, corporate needs, or anything you would like help planning."
            />
          </label>
        </form>
      </div>

      <aside className="summary-panel" aria-label="Your request summary">
        <p className="eyebrow">Your request</p>
        <h3>{selectedDate}</h3>
        <dl>
          <div>
            <dt>Rental type</dt>
            <dd>{rentalType}</dd>
          </div>
          <div>
            <dt>Duration</dt>
            <dd>{duration}</dd>
          </div>
          <div>
            <dt>Base rental price</dt>
            <dd>{basePrice === null ? "Custom quote" : `$${basePrice.toLocaleString()}`}</dd>
          </div>
          <div>
            <dt>Firewood</dt>
            <dd>$20/day, unused refundable</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>$2/km to destination, deducted from the security deposit after the rental</dd>
          </div>
        </dl>
        <div className="next-step">
          <strong>What happens next</strong>
          <p>
            We will confirm your date, setup details, and next steps before you reserve.
          </p>
        </div>
        <div className="summary-pricing">
          <span>Weekend $499</span>
          <span>Weekly $699</span>
          <span>Monthly $2,499</span>
        </div>
        <a className="button button-primary" href="#contact">
          Contact Us
        </a>
        <div className="contact-row">
          <a href={`tel:${PHONE_E164}`}>Call</a>
          <a href={`sms:${PHONE_E164}`}>Text</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`}>Email</a>
        </div>
      </aside>
    </div>
  );
}

function BooqableBookingEmbed() {
  const [openBookingFaqIndex, setOpenBookingFaqIndex] = useState(0);

  return (
    <div className="booqable-booking-card reveal">
      <Script src={BOOQABLE_SCRIPT_URL} strategy="afterInteractive" />
      <div className="booqable-card">
        <div>
          <p className="eyebrow">The Suomi Wood Burning Sauna</p>
          <div className="booking-product-details" aria-label="Important sauna details">
            {bookingProductDetails.map((detail) => (
              <span key={detail}>{detail}</span>
            ))}
          </div>
        </div>
        <div className="booqable-embed" aria-label="Booqable booking embed">
          {/* TODO: Paste the product/date-picker embed div from Booqable here. */}
          <div className="booqable-product-list" />
        </div>
      </div>

      <aside className="booqable-helper-panel" aria-label="Booking helper details">
        <p className="eyebrow">Need help before booking?</p>
        <h3>Questions about delivery or setup?</h3>
        <p>
          We can help with delivery distance, firewood, access, and setup questions before you
          reserve.
        </p>
        <p>
          We will also help confirm trailer access, placement, and whether your location is a good
          fit.
        </p>
        <div className="booking-details-list" aria-label="Booking support details">
          <p>Delivery: $2/km, deducted after rental</p>
          <p>Firewood: $20/day, unused refundable</p>
          <p>Fits: 8+ adults</p>
          <p>Text us: {PHONE_DISPLAY}</p>
          <p>Email: {EMAIL}</p>
        </div>
        <div className="contact-row booking-contact-row">
          <a href={`sms:${PHONE_E164}`}>Text us</a>
          <a href="#contact">Email us</a>
        </div>
        <div className="booking-quick-answers" aria-label="Quick booking answers">
          <p className="booking-quick-answers-label">FAQ</p>
          <div className="booking-answer-list">
            {bookingFaqItems.map(([question, answer], index) => {
              const isOpen = index === openBookingFaqIndex;
              const panelId = `booking-faq-panel-${index}`;

              return (
                <div className="booking-faq-item" key={question}>
                  <button
                    className={isOpen ? "is-open" : ""}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenBookingFaqIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span aria-hidden="true">{isOpen ? "-" : "+"}</span>
                  </button>
                  <div
                    className={`booking-faq-answer ${isOpen ? "is-open" : ""}`}
                    id={panelId}
                    aria-hidden={!isOpen}
                  >
                    <div className="booking-faq-answer-inner">
                      <p>{answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}

function PartnerRentals() {
  return (
    <section className="section partner-section" id="partnerships" aria-labelledby="partner-heading">
      <div className="partner-showcase">
        <div className="partner-intro reveal">
          <p className="eyebrow">Partner rentals</p>
          <h2 id="partner-heading">Imagine a sauna experience on your property.</h2>
          <p>
            From cottages and boutique stays to retreat properties and event venues, a mobile
            sauna can create a memorable gathering place without requiring a permanent build.
          </p>
          <div className="partner-audience" aria-label="Who partner rentals are for">
            <ul className="partner-audience-list">
              {partnerAudiences.map((audience) => (
                <li key={audience}>{audience}</li>
              ))}
            </ul>
          </div>
          <div className="partner-contact-prompt">
            <p className="partner-contact-heading">Curious how this could work on your property?</p>
            <p className="partner-cta-note">
              Text or email us to explore timing, fit, and custom pricing.
            </p>
            <div className="partner-contact-links">
              <a href={`sms:${PHONE_E164}`}>Text: {PHONE_DISPLAY}</a>
              <a href={`mailto:${EMAIL}`}>Email: {EMAIL}</a>
            </div>
          </div>
        </div>
        <figure className="partner-visual reveal">
          <Image
            src="/partner-rentals-scene-v2.png"
            alt="Guests enjoying the Suomi mobile sauna as a premium property experience"
            width={1457}
            height={1092}
            sizes="(max-width: 1100px) 100vw, 48vw"
          />
        </figure>
      </div>
      <div className="partner-grid partner-grid-compact">
        {partnerBenefits.map(([title, copy]) => (
          <article className="partner-benefit reveal" key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section process-section" aria-labelledby="process-heading">
      <div className="section-header reveal">
        <p className="eyebrow">What to expect</p>
        <h2 id="process-heading">From booking to sauna day.</h2>
      </div>
      <div className="process-list">
        {processSteps.map(([title, copy], index) => (
          <article className="process-card reveal" key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="section-header reveal">
        <p className="eyebrow">FAQ</p>
        <h2 id="faq-heading">Questions before booking are welcome.</h2>
      </div>
      <div className="faq-list reveal">
        {faqItems.map(([question, answer], index) => {
          const isOpen = index === openIndex;
          const panelId = `faq-panel-${index}`;

          return (
            <div className="faq-item" key={question}>
              <button
                className={isOpen ? "is-open" : ""}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <span>{question}</span>
                <span aria-hidden="true">{isOpen ? "-" : "+"}</span>
              </button>
              <div className={`faq-answer ${isOpen ? "is-open" : ""}`} id={panelId} aria-hidden={!isOpen}>
                <div className="faq-answer-inner">
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="section final-cta" id="contact" aria-labelledby="final-heading">
      <div className="final-copy reveal">
        <p className="eyebrow">Contact</p>
        <h2 id="final-heading">Tell us about your rental.</h2>
        <p>
          Share your preferred dates, location, and rental type. We will follow up with the best
          next steps for your booking.
        </p>
        <ul className="contact-intro-list" aria-label="Helpful details to include">
          <li>Preferred dates</li>
          <li>Location or postal code</li>
          <li>Rental type</li>
          <li>Delivery or setup notes</li>
        </ul>
        <p className="contact-intro-note">
          Prefer to text? <a href={`sms:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
        </p>
      </div>
      <form className="contact-form reveal" action={`mailto:${EMAIL}`} method="post" encType="text/plain">
        <label>
          <span>Name</span>
          <input name="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          <span>Rental or partner note</span>
          <textarea
            name="message"
            placeholder="Share your date, location, rental type, and any questions."
            required
          />
        </label>
        <button className="button button-primary" type="submit">
          Send Inquiry Note
        </button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <a className="brand-mark" href="#top" aria-label="Suomi Mobile Saunas home">
          <Image src="/suomi-logo.png" alt="Suomi Mobile Saunas" width={1260} height={600} />
        </a>
        <p>Premium wood-burning trailer sauna rentals across the GTA and surrounding cottage country.</p>
        <div className="footer-status">
          <span aria-hidden="true" />
          Private rentals and partner placements available
        </div>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        {["Rentals", "Pricing", "Partnerships", "Booking", "FAQ", "Contact", "Privacy", "Terms"].map(
          (item) => (
            item === "Privacy" || item === "Terms" ? (
              <Link href={item === "Privacy" ? "/privacy" : "/terms"} key={item}>
                {item}
              </Link>
            ) : (
              <a href={`#${footerAnchor(item)}`} key={item}>
                {item}
              </a>
            )
          ),
        )}
      </nav>
    </footer>
  );
}

function MobileCTA() {
  return (
    <div className="mobile-cta" aria-label="Mobile quick actions">
      <a href="#booking">Book Now</a>
      <a href={`sms:${PHONE_E164}`}>Text Us</a>
    </div>
  );
}

function footerAnchor(label: string) {
  const map: Record<string, string> = {
    Rentals: "rentals",
    Pricing: "pricing",
    Partnerships: "partnerships",
    Booking: "booking",
    FAQ: "faq",
    Contact: "contact",
  };

  return map[label] ?? "contact";
}

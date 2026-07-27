"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, ReactNode, useEffect, useState } from "react";
import GoogleAdsPhoneLink from "./components/google-ads-phone-link";

const EMAIL = "contact@suomimobilesaunas.com";
const WEB3FORMS_ACTION = "https://api.web3forms.com/submit";
const WEB3FORMS_QUOTE_ACCESS_KEY = "0ff35c00-f055-4966-be25-e74a09117e62";
const WEB3FORMS_CONTACT_ACCESS_KEY = "64a847b0-33ef-44dc-8338-0a58fd99242a";
const PHONE_DISPLAY = "647-686-8101";
const PHONE_E164 = "+16476868101";
const WHATSAPP_URL = "https://wa.me/16476868101";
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

// TODO: Add GSAP ScrollTrigger motion once gsap is approved for installation.
// TODO: Replace lightweight CSS/text icons with lucide-react once lucide-react is approved for installation.

const navItems = [
  { label: "Rentals", href: "#rentals" },
  { label: "Pricing", href: "#pricing" },
  { label: "Partnerships", href: "#partnerships" },
  { label: "Quote", href: "#booking" },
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
    price: "$749",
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
  ["Request Your Quote", "Share your dates, location, and rental plans through the quote form."],
  ["We Review the Details", "We review timing, access, delivery distance, and the best setup for your rental."],
  ["We Confirm Pricing", "We follow up with custom pricing, logistics, and the clearest next steps."],
  ["Sauna Day", "Once everything is confirmed, our trailer sauna is delivered and prepared for use."],
];

const faqItems: Array<[string, ReactNode]> = [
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
    "Weekend rentals are $499 for 2 days, weekly rentals are $749 for 7 days, and monthly rentals are $2,499 for 30 days. Partner rentals are custom quoted.",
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
  [
    "Do you sell saunas?",
    <>
      We focus on sauna rentals. If you are looking to purchase a sauna, please contact our partner{" "}
      <a className="faq-partner-link" href="https://rytsaunas.ca/" target="_blank" rel="noreferrer">
        RYT SAUNAS
      </a>
      .
    </>,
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

const trustedOrganizations = [
  {
    alt: "Special Olympics Ontario logo",
    name: "Special Olympics Ontario",
    src: "/special-olympics-ontario-black.png",
    tier: "primary" as const,
  },
  {
    alt: "Toronto Police Service logo",
    name: "Toronto Police Service",
    src: "/toronto-police-service-clean.png",
    tier: "primary" as const,
  },
  {
    alt: "Camp Timberlane logo",
    name: "Camp Timberlane",
    src: "/camp-timberlane-black.png",
    tier: "primary" as const,
  },
  {
    alt: "York Regional Police logo",
    name: "York Regional Police",
    src: "/york-regional-police-15-text-wide-gap.png",
    tier: "primary" as const,
  },
  {
    alt: "Law Enforcement Torch Run for Special Olympics Ontario logo",
    name: "Law Enforcement Torch Run for Special Olympics Ontario",
    src: "/law-enforcement-torch-run-ontario-black.png",
    tier: "primary" as const,
  },
];

type FormStatus =
  | { type: "idle"; message: string }
  | { type: "submitting"; message: string }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

async function submitToWeb3Forms(form: HTMLFormElement, subject: string, accessKey: string) {
  const formData = new FormData(form);
  formData.set("access_key", accessKey);
  formData.set("subject", subject);

  const response = await fetch(WEB3FORMS_ACTION, {
    method: "POST",
    body: formData,
    headers: {
      Accept: "application/json",
    },
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || "Unable to send right now. Please try again.");
  }

  return result;
}

export default function Home() {
  useRevealMotion();

  return (
    <main className="site-shell">
      <Navbar />
      <Hero />
      <TrustBand />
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
      <div className="promo-banner" role="note" aria-label="Current promotion">
        <div className="promo-banner-inner">
          <div className="promo-booking-status">
            <span className="promo-badge">Fully booked</span>
            <span className="promo-message">
              <span className="promo-dates">Aug 21–Oct 31</span>
              <span className="promo-availability">Now booking November onward</span>
            </span>
          </div>
          <span className="promo-divider" aria-hidden="true" />
          <div className="promo-offer">
            <span className="promo-offer-label">First-time offer</span>
            <span className="promo-message">
              <span>7 days for $499</span>
              <span className="promo-regular-price">Regularly $749</span>
            </span>
          </div>
          <a href="#booking">
            Request your dates <span className="promo-cta-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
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
            Request a Quote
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
          <h1 className="hero-title-desktop">
            An Authentic Finnish
            <br />
            Sauna Experience
          </h1>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href="#booking">
              Request a Quote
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

function TrustBand() {
  const loopingOrganizations = [...trustedOrganizations, ...trustedOrganizations];

  return (
    <section className="trust-band" aria-labelledby="trust-band-heading">
      <div className="trust-band-inner reveal">
        <div className="trust-band-copy">
          <h2 id="trust-band-heading">
            Bringing authentic sauna to groups across Ontario
          </h2>
        </div>
        <div className="trust-logo-rail" aria-label="Organizations we have worked with">
          <div className="trust-logo-rail-track">
            {loopingOrganizations.map((organization, index) => (
              <div
                className={`trust-logo-rail-item trust-logo-rail-item-${organization.tier}`}
                key={`${organization.name}-${index}`}
                aria-hidden={index >= trustedOrganizations.length}
              >
                <Image
                  src={organization.src}
                  alt={index >= trustedOrganizations.length ? "" : organization.alt}
                  width={1216}
                  height={426}
                  sizes="(max-width: 760px) 40vw, 220px"
                />
              </div>
            ))}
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
          Request Your Quote
        </a>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section className="section booking-section" id="booking" aria-labelledby="booking-heading">
      <div className="section-header reveal">
        <p className="eyebrow">Request a quote</p>
        <h2 id="booking-heading">Tell us about your rental.</h2>
      </div>
      <QuoteRequestForm />
    </section>
  );
}

function QuoteRequestForm() {
  const [openQuoteFaqIndex, setOpenQuoteFaqIndex] = useState(0);
  const [formStatus, setFormStatus] = useState<FormStatus>({ type: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus({ type: "submitting", message: "Sending your quote request..." });

    try {
      await submitToWeb3Forms(form, "New Suomi quote request", WEB3FORMS_QUOTE_ACCESS_KEY);
      form.reset();
      setFormStatus({
        type: "success",
        message: "Thanks, your quote request was sent. We’ll follow up soon.",
      });
    } catch (error) {
      setFormStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to send your quote request.",
      });
    }
  }

  return (
    <div className="booking-grid reveal">
      <form className="booking-widget contact-form" action={WEB3FORMS_ACTION} method="POST" onSubmit={handleSubmit}>
        <input type="hidden" name="access_key" value={WEB3FORMS_QUOTE_ACCESS_KEY} />
        <div className="contact-botcheck" aria-hidden="true">
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
        </div>
        <label>
          <span>Name</span>
          <input name="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" placeholder="647-555-1234" />
        </label>
        <label>
          <span>Preferred dates</span>
          <input name="dates" placeholder="Example: July 12-14 or one weekend in August" />
        </label>
        <label>
          <span>Rental type</span>
          <input name="rental_type" placeholder="Private, cottage, corporate, partner, retreat" />
        </label>
        <label>
          <span>Location / postal code</span>
          <input name="location" placeholder="Example: Muskoka, M5V, Oakville" />
        </label>
        <label className="form-wide">
          <span>Rental or partner note</span>
          <textarea
            name="message"
            placeholder="Share your duration, guest count, property type, delivery access, and anything you would like help planning."
            required
          />
        </label>
        <button className="button button-primary" type="submit">
          {formStatus.type === "submitting" ? "Sending..." : "Send Quote Request"}
        </button>
        <p className={`form-feedback is-${formStatus.type}`} role="status" aria-live="polite">
          {formStatus.message}
        </p>
      </form>

      <aside className="booqable-helper-panel" aria-label="Quote helper details">
        <p className="eyebrow">Need help with your quote?</p>
        <h3>Questions about delivery or setup?</h3>
        <p>
          We can help with delivery distance, firewood, access, and setup questions before you
          commit to a rental.
        </p>
        <p>
          We will also help confirm trailer access, placement, and whether your location is a good
          fit for the sauna.
        </p>
        <div className="summary-pricing">
          <span>Weekend $499</span>
          <span>Weekly $749</span>
          <span>Monthly $2,499</span>
          <span>Delivery $2/km</span>
        </div>
        <div className="booking-details-list" aria-label="Quote support details">
          <p>Delivery: $2/km, deducted after rental</p>
          <p>Firewood: $20/day, unused refundable</p>
          <p>Fits: 8+ adults</p>
          <p>
            Call: <GoogleAdsPhoneLink phoneNumber={PHONE_E164}>{PHONE_DISPLAY}</GoogleAdsPhoneLink>
          </p>
          <p>Email: {EMAIL}</p>
        </div>
        <div className="contact-row booking-contact-row">
          <GoogleAdsPhoneLink phoneNumber={PHONE_E164}>Call</GoogleAdsPhoneLink>
          <a href={`sms:${PHONE_E164}`}>Text</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`}>Email</a>
        </div>
        <div className="booking-quick-answers" aria-label="Quick quote answers">
          <p className="booking-quick-answers-label">FAQ</p>
          <div className="booking-answer-list">
            {bookingFaqItems.map(([question, answer], index) => {
              const isOpen = index === openQuoteFaqIndex;
              const panelId = `quote-faq-panel-${index}`;

              return (
                <div className="booking-faq-item" key={question}>
                  <button
                    className={isOpen ? "is-open" : ""}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenQuoteFaqIndex(isOpen ? -1 : index)}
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
        <h2 id="process-heading">From quote to sauna day.</h2>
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
        <p className="eyebrow">Some common questions</p>
        <h2 id="faq-heading">FAQ</h2>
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
  const [formStatus, setFormStatus] = useState<FormStatus>({ type: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setFormStatus({ type: "submitting", message: "Sending your inquiry..." });

    try {
      await submitToWeb3Forms(form, "New Suomi general inquiry", WEB3FORMS_CONTACT_ACCESS_KEY);
      form.reset();
      setFormStatus({
        type: "success",
        message: "Thanks, your inquiry was sent. We’ll get back to you soon.",
      });
    } catch (error) {
      setFormStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to send your inquiry.",
      });
    }
  }

  return (
    <section className="section final-cta" id="contact" aria-labelledby="final-heading">
      <div className="final-copy reveal">
        <p className="eyebrow">Contact us</p>
        <h2 id="final-heading">Ask us anything.</h2>
        <p>
          Reach out with anything on your mind, from rental ideas and delivery questions to
          partner opportunities and custom requests.
        </p>
        <div className="direct-contact-card" aria-label="Direct contact details">
          <div className="direct-contact-copy">
            <p className="direct-contact-heading">Prefer to contact us directly?</p>
            <p className="direct-contact-note">Text is usually the fastest way to reach us.</p>
          </div>
          <div className="booking-details-list">
            <p>
              Call: <GoogleAdsPhoneLink phoneNumber={PHONE_E164}>{PHONE_DISPLAY}</GoogleAdsPhoneLink>
            </p>
            <p>Email: {EMAIL}</p>
          </div>
        </div>
      </div>

      <div className="reveal final-contact-form-column">
        <form className="contact-form" action={WEB3FORMS_ACTION} method="POST" onSubmit={handleSubmit}>
          <input type="hidden" name="access_key" value={WEB3FORMS_CONTACT_ACCESS_KEY} />
          <div className="contact-botcheck" aria-hidden="true">
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
          </div>
          <label>
            <span>Name</span>
            <input name="name" placeholder="Your name" required />
          </label>
          <div className="contact-form-row">
            <label>
              <span>Phone</span>
              <input name="phone" type="tel" placeholder="647-555-1234" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
          </div>
          <label>
            <span>Message</span>
            <textarea
              name="message"
              placeholder="Tell us what you are planning or ask us a question."
              required
            />
          </label>
          <button className="button button-primary" type="submit">
            {formStatus.type === "submitting" ? "Sending..." : "Send Your Inquiry"}
          </button>
          <p className={`form-feedback is-${formStatus.type}`} role="status" aria-live="polite">
            {formStatus.message}
          </p>
        </form>
      </div>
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
        {["Rentals", "Pricing", "Partnerships", "Quote", "FAQ", "Contact", "Privacy", "Terms"].map(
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
      <a href="#booking">Request a Quote</a>
      <a href={`sms:${PHONE_E164}`}>Text Us</a>
    </div>
  );
}

function footerAnchor(label: string) {
  const map: Record<string, string> = {
    Rentals: "rentals",
    Pricing: "pricing",
    Partnerships: "partnerships",
    Quote: "booking",
    FAQ: "faq",
    Contact: "contact",
  };

  return map[label] ?? "contact";
}

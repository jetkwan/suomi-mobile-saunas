"use client";

import type { MouseEvent, ReactNode } from "react";

const CLICK_TO_CALL_CONVERSION_ID = "AW-18269120050/iE1dCNGdlMocELLMsodE";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type GoogleAdsPhoneLinkProps = {
  children: ReactNode;
  phoneNumber: string;
};

export default function GoogleAdsPhoneLink({
  children,
  phoneNumber,
}: GoogleAdsPhoneLinkProps) {
  const href = `tel:${phoneNumber}`;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (typeof window.gtag !== "function") {
      return;
    }

    event.preventDefault();
    let hasOpenedPhoneLink = false;

    const openPhoneLink = () => {
      if (hasOpenedPhoneLink) {
        return;
      }

      hasOpenedPhoneLink = true;
      window.location.href = href;
    };

    window.gtag("event", "conversion", {
      send_to: CLICK_TO_CALL_CONVERSION_ID,
      value: 1,
      currency: "CAD",
      event_callback: openPhoneLink,
    });

    window.setTimeout(openPhoneLink, 1000);
  }

  return (
    <a className="tracked-phone-link" href={href} onClick={handleClick}>
      {children}
    </a>
  );
}

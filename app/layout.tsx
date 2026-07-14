import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const GOOGLE_TAG_ID = "G-42HD9MG79M";
const GOOGLE_ADS_ID = "AW-18269120050";

export const metadata: Metadata = {
  title: "Suomi Mobile Saunas | Private Finnish Sauna, Delivered",
  description:
    "Premium wood-burning trailer sauna rentals for private events, corporate wellness, cottages, retreats, and partner placements across the GTA and surrounding cottage country.",
  openGraph: {
    title: "Suomi Mobile Saunas",
    description:
      "Private Finnish sauna, delivered. Inquiry-first mobile sauna rentals across the GTA and cottage country.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body>{children}</body>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GOOGLE_TAG_ID}');
          gtag('config', '${GOOGLE_ADS_ID}');
        `}
      </Script>
    </html>
  );
}

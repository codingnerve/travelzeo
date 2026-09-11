import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCallBottom } from "@/components/layout/MobileCallBanner";
import { businessAddress, contactEmail, salesPhone, siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Flight Search and Booking Requests`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: `${siteConfig.name} | Flight Search and Booking Requests`,
    description: siteConfig.description,
    images: [
      {
        url: "/icon.png",
        width: 1024,
        height: 1024,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Flight Search and Booking Requests`,
    description: siteConfig.description,
    images: ["/icon.png"],
  },
};

/**
 * Organization structured data, emitted on every page so search engines and
 * Google Business surfaces read one consistent address and phone number.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  telephone: salesPhone.display,
  email: contactEmail,
  address: {
    "@type": "PostalAddress",
    streetAddress: businessAddress.street,
    addressLocality: businessAddress.city,
    addressRegion: businessAddress.region,
    postalCode: businessAddress.postalCode,
    addressCountry: "US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      {/*
        The bottom padding sits on the body, not on <main>: the fixed call bar
        would otherwise cover the last rows of the footer.
      */}
      <body className="flex min-h-full flex-col pb-20 lg:pb-0">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18443187659"
          strategy="afterInteractive"
        />
        <Script id="google-tag-aw-18443187659" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'AW-18443187659');
          `}
        </Script>
        <a href="#main-content" className="skip-link rounded-field bg-primary px-4 py-2 text-sm font-semibold text-white">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCallBottom />
        <script
          type="application/ld+json"
          // Static object built above - no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}

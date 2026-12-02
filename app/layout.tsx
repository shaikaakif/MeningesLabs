import type { Metadata, Viewport } from "next";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
import "@fontsource/allura/400.css";
import "./globals.css";
import "./experience.css";
import "./voice.css";
import SiteShell from "./site-shell";

const description =
  "Meninges Labs builds multilingual AI voice receptionists and intelligent voice agents that help Indian businesses answer calls, manage enquiries and serve customers.";

export const metadata: Metadata = {
  metadataBase: new URL("https://meningeslabs.com"),
  applicationName: "Meninges Labs",
  title: {
    default: "Meninges Labs | Multilingual AI Voice Agents India",
    template: "%s | Meninges Labs",
  },
  description,
  authors: [{ name: "Meninges Labs" }],
  creator: "Meninges Labs",
  publisher: "Meninges Labs",
  keywords: [
    "Meninges Labs",
    "AI voice agent company India",
    "AI voice agents India",
    "multilingual AI voice agents",
    "AI voice receptionist India",
    "AI receptionist for businesses",
    "voice AI company India",
    "AI calling agents India",
    "AI phone answering service",
    "multilingual voice bot India",
    "AI voice receptionist Hyderabad",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Meninges Labs",
    locale: "en_IN",
    title: "Meninges Labs — Intelligent Voice AI for Indian Businesses",
    description,
    url: "https://meningeslabs.com/",
    images: [
      {
        url: "/images/meninges-labs-voice-ai-social-preview.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Meninges Labs — multilingual AI voice receptionists for Indian businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meninges Labs — Intelligent Voice AI for Indian Businesses",
    description,
    images: ["/images/meninges-labs-voice-ai-social-preview.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF4E6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://meningeslabs.com/#organization",
      name: "Meninges Labs",
      alternateName: "MENINGES LABS",
      url: "https://meningeslabs.com/",
      description,
      disambiguatingDescription:
        "Meninges Labs is an India-focused B2B AI voice technology company. It is not a medical organisation and is not affiliated with the anatomical meninges, medicine or healthcare research.",
      slogan: "Every business conversation deserves an intelligent answer.",
      logo: {
        "@type": "ImageObject",
        "@id": "https://meningeslabs.com/#logo",
        url: "https://meningeslabs.com/brand-assets/logos/meninges-labs-lockup-ink.png",
        contentUrl: "https://meningeslabs.com/brand-assets/logos/meninges-labs-lockup-ink.png",
        width: 1600,
        height: 217,
        caption: "Meninges Labs logo",
      },
      image: {
        "@type": "ImageObject",
        url: "https://meningeslabs.com/images/meninges-labs-voice-ai-social-preview.png",
        width: 1200,
        height: 630,
        caption: "Meninges Labs — multilingual AI voice receptionists for Indian businesses",
      },
      email: "info@meningeslabs.com",
      telephone: "+91 80 6426 4953",
      identifier: { "@type": "PropertyValue", propertyID: "Udyam Registration", value: "UDYAM-TS-02-0398575" },
      sameAs: ["https://www.instagram.com/meningeslabs/"],
      foundingLocation: { "@type": "Place", name: "Hyderabad, Telangana, India" },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "City", name: "Hyderabad", containedInPlace: { "@type": "State", name: "Telangana" } },
      ],
      knowsAbout: [
        "AI voice receptionists",
        "AI voice agents",
        "Multilingual voice AI",
        "Appointment booking automation",
        "Lead qualification",
        "Customer support automation",
        "Indian language voice interfaces",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91 80 6426 4953",
        email: "info@meningeslabs.com",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Telugu", "Tamil", "Kannada", "Malayalam", "Marathi", "Bengali"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://meningeslabs.com/#website",
      name: "Meninges Labs",
      alternateName: "MENINGES LABS",
      url: "https://meningeslabs.com/",
      publisher: { "@id": "https://meningeslabs.com/#organization" },
      inLanguage: "en-IN",
    },
  ];

  return (
    <html lang="en-IN">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

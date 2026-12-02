import type { Metadata } from "next";
import HomePage from "./home-page";

const description =
  "Build smarter customer conversations with multilingual AI voice receptionists and voice agents from Meninges Labs. Serving businesses across India.";

export const metadata: Metadata = {
  title: { absolute: "Meninges Labs | Multilingual AI Voice Agents India" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Meninges Labs — Intelligent Voice AI for Indian Businesses",
    description,
    url: "https://meningeslabs.com/",
    images: [
      {
        url: "/images/meninges-labs-voice-ai-social-preview.png",
        width: 1200,
        height: 630,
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
};

export default function Page() {
  return <HomePage />;
}

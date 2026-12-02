import type { MetadataRoute } from "next";

const base = "https://meningeslabs.com";
const social = `${base}/images/meninges-labs-voice-ai-social-preview.png`;
const lockup = `${base}/brand-assets/logos/meninges-labs-lockup-ink.png`;
const monogram = `${base}/brand-assets/logos/meninges-labs-monogram-orange.png`;

const pages: { slug: string; priority: number; images?: string[] }[] = [
  { slug: "", priority: 1, images: [social, lockup] },
  { slug: "voice-receptionists", priority: 0.95, images: [social, monogram] },
  { slug: "ai-voice-agents", priority: 0.95, images: [social, monogram] },
  { slug: "industries", priority: 0.8, images: [social] },
  { slug: "industries/healthcare", priority: 0.85, images: [social] },
  { slug: "industries/real-estate", priority: 0.8, images: [social] },
  { slug: "industries/education", priority: 0.8, images: [social] },
  { slug: "industries/hospitality", priority: 0.8, images: [social] },
  { slug: "languages", priority: 0.85, images: [social] },
  { slug: "integrations", priority: 0.75, images: [social] },
  { slug: "how-it-works", priority: 0.75, images: [social] },
  { slug: "about", priority: 0.7, images: [lockup] },
  { slug: "contact", priority: 0.7, images: [social] },
  { slug: "book-a-demo", priority: 0.9, images: [social] },
  { slug: "hyderabad", priority: 0.7, images: [social, monogram] },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return pages.map(({ slug, priority, images }) => ({
    url: slug ? `${base}/${slug}` : `${base}/`,
    lastModified: now,
    changeFrequency: slug === "" ? "weekly" : "monthly",
    priority,
    images,
  }));
}

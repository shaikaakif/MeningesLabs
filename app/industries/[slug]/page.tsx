import { notFound } from "next/navigation";
import type { Metadata } from "next";
import VoicePage, { voiceMetadata } from "../../voice-page";
import { voicePages } from "../../voice-content";

const industrySlugs = ["healthcare", "real-estate", "education", "hospitality"] as const;

export function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = voicePages[slug];
  if (!data) return {};
  return voiceMetadata(data, `/industries/${slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = voicePages[slug];
  if (!data || !industrySlugs.includes(slug as (typeof industrySlugs)[number])) notFound();

  return (
    <VoicePage
      data={data}
      path={`/industries/${slug}`}
      crumbs={[
        { label: "Industries", href: "/industries" },
        { label: data.eyebrow.split(" / ").pop() ?? data.eyebrow, href: `/industries/${slug}` },
      ]}
    />
  );
}

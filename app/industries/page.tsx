import type { Metadata } from "next";
import Link from "next/link";
import { company, industries } from "../voice-content";
import VoiceHero from "../voice-hero";
import VoiceCTA from "../voice-cta";
import VoiceFAQ from "../voice-faq";
import { CallVisual } from "../voice-visuals";
import { Icon } from "../icons";

const path = "/industries";
const title = "AI Voice Agents by Industry | Meninges Labs";
const description =
  "See how Meninges Labs designs multilingual AI voice agents for healthcare, real estate, education and hospitality teams in India.";

export const metadata: Metadata = {
  title: "AI Voice Agents by Industry",
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    images: [{ url: "/images/meninges-labs-voice-ai-social-preview.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/meninges-labs-voice-ai-social-preview.png"] },
};

const patterns = [
  {
    title: "The reason for the call changes",
    copy: "A patient needs a slot. A buyer wants a site visit. A parent needs a fee structure. The agent asks the questions that belong to that decision.",
  },
  {
    title: "The systems are different",
    copy: "Clinic calendars, property CRMs, admission trackers and reservation desks all store information differently. The call flow follows the system you already use.",
  },
  {
    title: "The handoff has its own rules",
    copy: "Some calls need a nurse, a sales agent, a counsellor or a duty manager. Escalation is designed around your team, not a generic queue.",
  },
];

const faq = [
  {
    q: "Our industry is not listed. Can you still help?",
    a: "Possibly. The four pages cover the call patterns we can describe most clearly today. Other service businesses can be reviewed during a demo, but we only confirm fit after understanding the call flow and systems involved.",
  },
  {
    q: "Do you use the same script for every business?",
    a: "No. The structure is shared, but the questions, approved answers, booking rules and escalation path are configured for each deployment.",
  },
  {
    q: "Can we start with one use case?",
    a: "Yes. Most sensible starts are one call type, one location or one team. Additional flows are added only after the first one is tested and useful.",
  },
];

export default function IndustriesPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            url: `https://meningeslabs.com${path}`,
            name: title,
            description,
            about: { "@id": "https://meningeslabs.com/#organization" },
            isPartOf: { "@id": "https://meningeslabs.com/#website" },
          }),
        }}
      />

      <VoiceHero
        eyebrow="Industries"
        title={<>Voice AI designed around <em>how your industry answers calls.</em></>}
        intro="The same voice layer, configured differently for the decisions, systems and handoffs that shape each business. Choose an industry to see the calls we design for."
        visual={<CallVisual variant="reception" compact />}
      />

      <section className="ml-section ml-industries">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Four starting points</p>
              <h2 className="ml-h2">The call is the same. The context is not.</h2>
            </div>
            <p className="ml-lede">
              Each industry page shows real call scenarios, the information the agent needs and the systems it must
              reach. Every capability is confirmed for your deployment.
            </p>
          </div>

          <div className="ml-industry-grid">
            {industries.map((industry, index) => (
              <Link className="ml-industry" href={industry.href} key={industry.slug}>
                <span className="ml-industry-n">{String(index + 1).padStart(2, "0")}</span>
                <h3>{industry.label}</h3>
                <p>{industry.copy}</p>
                <small>{industry.stat}</small>
                <span className="ml-industry-arrow"><Icon name="arrow-up-right" size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-section ml-solution">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">What changes</p>
            <h2 className="ml-h2">A configured flow, not a renamed template.</h2>
            <p className="ml-lede">
              A voice agent is only useful when it understands the shape of the conversation in front of it. These
              three things are reviewed before anything is built.
            </p>
            <Link className="ml-link" href="/book-a-demo">
              Bring your call scenario <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
          <div className="ml-missed" aria-label="Industry configuration points">
            <div className="ml-missed-top">
              <span>Configuration review</span>
              <small>Per deployment</small>
            </div>
            {patterns.map((pattern, index) => (
              <div className="ml-missed-row" key={pattern.title}>
                <span className="ml-missed-time">{String(index + 1).padStart(2, "0")}</span>
                <span><b>{pattern.title}</b><small>{pattern.copy}</small></span>
                <Icon name="check" size={15} />
              </div>
            ))}
            <div className="ml-missed-foot">
              <span><b>One call flow</b> tested before launch</span>
              <span>Human path preserved</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-credibility">
        <div className="ml-wrap">
          <p className="ml-note">
            Meninges Labs is {company.udyamLine}. Registration details describe the business entity; they are not a
            claim of government endorsement of this product.
          </p>
        </div>
      </section>

      <VoiceFAQ items={faq} />
      <VoiceCTA />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { company } from "../voice-content";
import { DemoForm } from "../voice-interactive";
import { Icon } from "../icons";

const path = "/book-a-demo";
const title = "Book an AI Voice Agent Demo | Meninges Labs";
const description =
  "Book a working demo of a multilingual AI voice receptionist. Bring one real call scenario and see how the agent answers, qualifies and hands off.";

export const metadata: Metadata = {
  title: "Book a Demo",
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

const agenda = [
  ["One real scenario", "You describe a call your team handles today. We map how the agent would approach it."],
  ["The decision points", "Where it answers, where it asks, where it books and where a person takes over."],
  ["The system path", "What the outcome needs to reach: calendar, CRM, helpdesk or a simple handoff."],
  ["An honest fit check", "If voice AI is not the right first step, we will say so."],
];

export default function BookDemoPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              url: `https://meningeslabs.com${path}`,
              name: title,
              description,
              isPartOf: { "@id": "https://meningeslabs.com/#website" },
              about: { "@id": "https://meningeslabs.com/#organization" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://meningeslabs.com/" },
                { "@type": "ListItem", position: 2, name: "Book a demo", item: `https://meningeslabs.com${path}` },
              ],
            },
          ]),
        }}
      />

      <section className="ml-page-hero">
        <div className="ml-wrap">
          <nav className="ml-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Book a demo</span>
          </nav>

          <div className="ml-page-grid">
            <div className="ml-page-copy">
              <p className="ml-kicker">Book a demo</p>
              <h1 className="ml-display">
                Bring a real call. <em>See the agent handle it.</em>
              </h1>
              <p className="ml-lede">
                A working session, not a slide deck. We will map one call flow, show the agent&rsquo;s decisions and
                agree what would need to be true before it speaks to a customer.
              </p>
              <div className="ml-page-actions">
                <a className="ml-btn ml-btn-primary" href={company.phoneHref}>
                  Call {company.phone} <Icon name="phone" size={15} />
                </a>
                <a className="ml-btn ml-btn-ghost" href={company.emailHref}>
                  Email us <Icon name="mail" size={15} />
                </a>
              </div>
              <p className="ml-hero-trust">
                <span><i /> {company.udyamLine}</span>
                <span>{company.serviceArea}</span>
              </p>
            </div>

            <div className="ml-page-visual">
              <div className="ml-panel-label">
                <span><i aria-hidden="true" /> Demo agenda</span>
                <small>30–45 minutes</small>
              </div>
              <div className="ml-missed">
                <div className="ml-missed-top">
                  <span>What we will cover</span>
                  <small>Working session</small>
                </div>
                {agenda.map(([heading, copy], index) => (
                  <div className="ml-missed-row" key={heading}>
                    <span className="ml-missed-time">{String(index + 1).padStart(2, "0")}</span>
                    <span><b>{heading}</b><small>{copy}</small></span>
                    <Icon name="check" size={15} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-contact-form" id="request">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Request a slot</p>
              <h2 className="ml-h2">Tell us where to start.</h2>
            </div>
            <p className="ml-lede">
              Fill this in and send it through WhatsApp, or switch to email. We use your details only to respond to
              this request.
            </p>
          </div>
          <DemoForm />
          <p className="ml-note">
            Prefer to talk now? Call {company.phone} or email {company.email}. This site does not store form data.
          </p>
        </div>
      </section>
    </main>
  );
}

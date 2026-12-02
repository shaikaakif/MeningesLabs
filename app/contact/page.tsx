import type { Metadata } from "next";
import Link from "next/link";
import { company, whatsappLink } from "../voice-content";
import { DemoForm } from "../voice-interactive";
import VoiceFAQ from "../voice-faq";
import { Icon } from "../icons";

const path = "/contact";
const title = "Contact Meninges Labs | AI Voice Agents India";
const description =
  "Talk to Meninges Labs about multilingual AI voice receptionists and voice agents for your business. WhatsApp, call or send a demo request.";

export const metadata: Metadata = {
  title: "Contact",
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

const faq = [
  {
    q: "What happens after I send a request?",
    a: "We review the business, the call types and the systems involved, then reply with the next useful step. That may be a short call, a clarification or a demo if the fit is clear.",
  },
  {
    q: "Can I contact you on WhatsApp?",
    a: `Yes. Message ${company.whatsapp}. It is usually the fastest way to share a call scenario or ask a short question.`,
  },
  {
    q: "Do you work outside Hyderabad?",
    a: "Yes. We are based in Hyderabad and work with businesses across India. Delivery and calls are handled remotely unless a specific on-site requirement is agreed.",
  },
];

export default function ContactPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "ContactPage",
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
                { "@type": "ListItem", position: 2, name: "Contact", item: `https://meningeslabs.com${path}` },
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
            <span aria-current="page">Contact</span>
          </nav>

          <div className="ml-page-grid">
            <div className="ml-page-copy">
              <p className="ml-kicker">Contact</p>
              <h1 className="ml-display">
                Start with a call. <em>Leave with a next step.</em>
              </h1>
              <p className="ml-lede">
                Tell us what your phone lines handle today and where the conversation breaks down. We will reply with a
                useful next step, not a generic brochure.
              </p>
              <p className="ml-hero-trust">
                <span><i /> {company.udyamLine}</span>
                <span>{company.location}</span>
              </p>
            </div>

            <div className="ml-page-visual">
              <div className="ml-panel-label">
                <span><i aria-hidden="true" /> Direct contact</span>
                <small>India</small>
              </div>
              <div className="ml-contact-list">
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  <Icon name="message" size={18} />
                  <span><b>WhatsApp</b><small>{company.whatsapp}</small></span>
                  <Icon name="arrow-up-right" size={16} />
                </a>
                <a href={company.phoneHref}>
                  <Icon name="phone" size={18} />
                  <span><b>Business phone</b><small>{company.phone}</small></span>
                  <Icon name="arrow-up-right" size={16} />
                </a>
                <a href={company.emailHref}>
                  <Icon name="mail" size={18} />
                  <span><b>Email</b><small>{company.email}</small></span>
                  <Icon name="arrow-up-right" size={16} />
                </a>
                <div>
                  <Icon name="pin" size={18} />
                  <span><b>Service area</b><small>{company.serviceArea} · Based in Hyderabad</small></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-contact-form">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Demo request</p>
              <h2 className="ml-h2">Give us one real call scenario.</h2>
            </div>
            <p className="ml-lede">
              The form prepares a WhatsApp message with your details. Nothing is stored on this site. If you prefer
              email, use the email option after filling it in.
            </p>
          </div>
          <DemoForm />
        </div>
      </section>

      <VoiceFAQ items={faq} title="Before you reach out." copy="A few practical answers about the first conversation." />
    </main>
  );
}

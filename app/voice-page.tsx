import type { Metadata } from "next";
import Link from "next/link";
import { company, type VoicePageData, whatsappLink } from "./voice-content";
import { CallVisual, IntegrationVisual } from "./voice-visuals";
import { Icon } from "./icons";
import VoiceFAQ from "./voice-faq";

export function voiceMetadata(data: VoicePageData, path: string): Metadata {
  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: path,
      images: [{ url: "/images/meninges-labs-voice-ai-social-preview.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: data.metaTitle,
      description: data.metaDescription,
      images: ["/images/meninges-labs-voice-ai-social-preview.png"],
    },
  };
}

export default function VoicePage({
  data,
  path,
  crumbs = [],
}: {
  data: VoicePageData;
  path: string;
  crumbs?: { label: string; href: string }[];
}) {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${company.name}${path}#webpage`,
      url: `https://meningeslabs.com${path}`,
      name: data.metaTitle,
      description: data.metaDescription,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://meningeslabs.com/" },
        ...crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 2,
          name: crumb.label,
          item: `https://meningeslabs.com${crumb.href}`,
        })),
        ...(crumbs.length
          ? []
          : [{ "@type": "ListItem", position: 2, name: data.eyebrow, item: `https://meningeslabs.com${path}` }]),
      ],
    },
  ];

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="ml-page-hero">
        <div className="ml-wrap">
          <nav className="ml-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            {crumbs.map((crumb) => (
              <span key={crumb.href}>
                <Link href={crumb.href}>{crumb.label}</Link>
                <span aria-hidden="true"> / </span>
              </span>
            ))}
            <span aria-current="page">{crumbs.length ? data.eyebrow.split(" / ").pop() : data.eyebrow}</span>
          </nav>

          <div className="ml-page-grid">
            <div className="ml-page-copy">
              <p className="ml-kicker">{data.eyebrow}</p>
              <h1 className="ml-display">{data.h1}</h1>
              <p className="ml-lede">{data.intro}</p>
              <div className="ml-page-actions">
                <Link className="ml-btn ml-btn-primary" href="/book-a-demo">
                  Book a demo <Icon name="arrow-up-right" size={16} />
                </Link>
                <a className="ml-btn ml-btn-ghost" href={whatsappLink()} target="_blank" rel="noreferrer">
                  WhatsApp us <Icon name="message" size={15} />
                </a>
              </div>
              <p className="ml-hero-trust">
                <span><i /> Udyam registered MSME</span>
                <span>Hyderabad, India</span>
                <span>Serving businesses across India</span>
              </p>
            </div>

            <div className="ml-page-visual">
              <div className="ml-panel-label">
                <span><i aria-hidden="true" /> Live conversation concept</span>
                <small>Illustrative</small>
              </div>
              {data.visual === "integrations" ? (
                <IntegrationVisual />
              ) : (
                <CallVisual variant={data.visual} compact />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-problem">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">The problem</p>
            <h2 className="ml-h2">{data.problemTitle}</h2>
            <p className="ml-lede">{data.problemCopy}</p>
          </div>
          <div className="ml-missed" aria-label="Illustrative call friction log">
            <div className="ml-missed-top">
              <span>Friction log / Before</span>
              <small>Illustrative</small>
            </div>
            {data.problemPoints.map((point, index) => (
              <div className="ml-missed-row" key={point}>
                <span className="ml-missed-time">{String(index + 1).padStart(2, "0")}</span>
                <span><b>{point}</b></span>
                <Icon name="phone" size={15} />
              </div>
            ))}
            <div className="ml-missed-foot">
              <span><b>{data.problemPoints.length} gaps</b> in the conversation</span>
              <span>One designed flow</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-solution">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">The approach</p>
            <h2 className="ml-h2">{data.solutionTitle}</h2>
            <p className="ml-lede">{data.solutionCopy}</p>
            <Link className="ml-link" href="/how-it-works">
              See the delivery process <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
          <div className="ml-missed" aria-label="Illustrative conversation outcome">
            <div className="ml-missed-top">
              <span>Conversation outcome</span>
              <small>Concept</small>
            </div>
            {[
              ["Reason understood", "The caller's intent is captured, not guessed."],
              ["Approved action taken", "A booking, answer, ticket or qualified enquiry."],
              ["Record handed over", "Your team receives a short, usable summary."],
            ].map(([title, copy], index) => (
              <div className="ml-missed-row" key={title}>
                <span className="ml-missed-time">{String(index + 1).padStart(2, "0")}</span>
                <span><b>{title}</b><small>{copy}</small></span>
                <Icon name="check" size={15} />
              </div>
            ))}
            <div className="ml-missed-foot">
              <span><b>Every call</b> ends in a next step</span>
              <span>Human path preserved</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-capabilities" id="capabilities">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Capabilities</p>
              <h2 className="ml-h2">{data.capabilityTitle}</h2>
            </div>
            <p className="ml-lede">
              Each capability is configured as part of a defined workflow. We confirm what is available for your
              deployment rather than switching everything on at once.
            </p>
          </div>
          <div className="ml-grid-2">
            {data.capabilities.map((capability, index) => (
              <div className="ml-capability-row" key={capability.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{capability.title}</h3>
                  <p>{capability.copy}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="ml-note">
            Illustrative product descriptions. Production capabilities depend on your telephony, calendar, CRM and
            approval rules. Custom work is scoped separately.
          </p>
        </div>
      </section>

      <section className="ml-section ml-industries">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Call scenarios</p>
              <h2 className="ml-h2">{data.scenariosTitle}</h2>
            </div>
            <p className="ml-lede">
              These are example conversations, not recordings of client calls. They show the structure we design for:
              a clear intent, an approved action and a usable handoff.
            </p>
          </div>
          <div className="ml-grid-3">
            {data.scenarios.map((scenario, index) => (
              <div className="ml-scenario" key={scenario.title}>
                <small>Scenario {String(index + 1).padStart(2, "0")}</small>
                <h3>{scenario.title}</h3>
                {scenario.lines.map((line) => <p key={line}>{line}</p>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-section ml-integrations">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">Integration requirements</p>
            <h2 className="ml-h2">The conversation has to reach the right system.</h2>
            <p className="ml-lede">{data.integrationCopy}</p>
            <Link className="ml-link" href="/integrations">
              See integration options <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
          <IntegrationVisual />
        </div>
      </section>

      <section className="ml-section ml-services">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Related</p>
              <h2 className="ml-h2">Keep exploring the voice layer.</h2>
            </div>
          </div>
          <div className="ml-related">
            {data.related.map((item) => (
              <Link href={item.href} key={item.href}>
                <b>{item.label}</b>
                <Icon name="arrow-up-right" size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <VoiceFAQ items={data.faq} />

      <section className="ml-cta">
        <div className="ml-wrap ml-cta-grid">
          <div>
            <p className="ml-kicker is-light">Next step</p>
            <h2>See how this call flow would work for your business.</h2>
            <p>Bring one real call scenario. We will show you how the agent would handle it, what it needs and where a person stays in control.</p>
          </div>
          <div className="ml-cta-actions">
            <Link className="ml-btn ml-btn-light" href="/book-a-demo">
              Book a demo <Icon name="arrow-up-right" size={17} />
            </Link>
            <a className="ml-btn ml-btn-outline-light" href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp us <Icon name="message" size={16} />
            </a>
            <a className="ml-cta-mail" href={company.emailHref}>{company.email}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

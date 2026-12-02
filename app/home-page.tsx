import Link from "next/link";
import { capabilities, company, homeFaq, industries, whatsappLink } from "./voice-content";
import { CapabilityTabs, ProcessFlow } from "./voice-interactive";
import { CallVisual, CompanyStrip, IntegrationVisual, LanguageGrid } from "./voice-visuals";
import VoiceFAQ from "./voice-faq";
import { Icon } from "./icons";

const rail = ["Answer", "Understand", "Qualify", "Book", "Route", "Summarise"];

const serviceLinks = [
  { label: "AI voice receptionists", href: "/voice-receptionists", copy: "A first response for every inbound call." },
  { label: "AI voice agents", href: "/ai-voice-agents", copy: "Bookings, support, qualification and follow-up." },
  { label: "Multilingual voice AI", href: "/languages", copy: "Designed for India's language landscape." },
  { label: "Integrations", href: "/integrations", copy: "Calendar, CRM, telephony and helpdesk." },
];

export default function HomePage() {
  const url = "https://meningeslabs.com/";
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: "Meninges Labs | Multilingual AI Voice Agents India",
      description:
        "Build smarter customer conversations with multilingual AI voice receptionists and voice agents from Meninges Labs. Serving businesses across India.",
      isPartOf: { "@id": "https://meningeslabs.com/#website" },
      about: { "@id": "https://meningeslabs.com/#organization" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: url }],
    },
  ];

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="ml-hero">
        <div className="ml-hero-light" aria-hidden="true" />
        <div className="ml-wrap ml-hero-grid">
          <div className="ml-hero-copy">
            <p className="ml-eyebrow">
              <i aria-hidden="true" /> India&rsquo;s multilingual AI voice receptionist company
            </p>
            <h1 className="ml-display">
              India&rsquo;s multilingual
              <br />
              AI <em>voice receptionists</em>
              <br />
              for businesses.
            </h1>
            <p className="ml-hero-lede">
              <b>Every business conversation deserves an intelligent answer.</b> Meninges Labs builds AI voice
              receptionists and voice agents that answer calls, manage enquiries, book appointments and keep your
              business responsive — in the languages your customers speak.
            </p>
            <div className="ml-hero-actions">
              <Link className="ml-btn ml-btn-primary" href="/book-a-demo">
                Book a demo <Icon name="arrow-up-right" size={17} />
              </Link>
              <Link className="ml-btn ml-btn-ghost" href="/voice-receptionists">
                Explore voice solutions <Icon name="arrow-right" size={17} />
              </Link>
            </div>
            <div className="ml-hero-trust">
              <span><i aria-hidden="true" /> Udyam Registered MSME</span>
              <span>Hyderabad, India</span>
              <span>Serving businesses across India</span>
            </div>
          </div>

          <div className="ml-hero-stage">
            <span className="ml-hero-orbit is-one" aria-hidden="true" />
            <span className="ml-hero-orbit is-two" aria-hidden="true" />
            <div className="ml-hero-call">
              <div className="ml-hero-call-head">
                <span><i aria-hidden="true" /> Voice agent / Live concept</span>
                <small>01</small>
              </div>
              <CallVisual variant="reception" compact />
            </div>
            <div className="ml-float is-language">
              <Icon name="globe" size={16} />
              <span><b>Language aware</b><small>English · Hindi · Telugu</small></span>
            </div>
            <div className="ml-float is-action">
              <span className="ml-action-check"><Icon name="check" size={15} /></span>
              <span><b>Appointment booked</b><small>Calendar updated · Team notified</small></span>
            </div>
            <div className="ml-float is-handoff">
              <span><b>Human handoff</b><small>Context passed to your team</small></span>
              <Icon name="arrow-up-right" size={16} />
            </div>
          </div>
        </div>

        <div className="ml-wrap ml-hero-rail">
          {rail.map((item, index) => (
            <span key={item}><i>{String(index + 1).padStart(2, "0")}</i>{item}</span>
          ))}
          <small>One conversation layer</small>
        </div>
      </section>

      <section className="ml-section ml-problem">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">The problem</p>
            <h2 className="ml-h2">
              The call you miss is often
              <br />
              the customer you <em>never meet.</em>
            </h2>
            <p className="ml-lede">
              Calls arrive during consultations, site visits, classes and peak service hours. When nobody answers, the
              customer does not wait. They call the next business.
            </p>
            <Link className="ml-link" href="/voice-receptionists">
              See the receptionist workflow <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>

          <div className="ml-missed" aria-label="Illustrative missed call log">
            <div className="ml-missed-top">
              <span>Today / Front desk</span>
              <small>Illustrative</small>
            </div>
            {[
              { time: "9:12", label: "Appointment request", note: "Missed · no callback" },
              { time: "11:40", label: "New enquiry", note: "Missed · caller left voicemail" },
              { time: "14:05", label: "Reschedule request", note: "Missed · line busy" },
              { time: "18:46", label: "After-hours question", note: "Closed · no answer" },
            ].map((call) => (
              <div className="ml-missed-row" key={call.time}>
                <span className="ml-missed-time">{call.time}</span>
                <span><b>{call.label}</b><small>{call.note}</small></span>
                <Icon name="phone" size={16} />
              </div>
            ))}
            <div className="ml-missed-foot">
              <span><b>4 calls</b> outside the conversation</span>
              <span>00:00:00 answered</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-solution">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">The solution</p>
              <h2 className="ml-h2">
                One voice layer.
                <br />
                <em>Every useful next step.</em>
              </h2>
            </div>
            <p className="ml-lede">
              A Meninges Labs agent understands why the customer called, follows your approved rules and leaves the
              conversation in a usable state: a booking, a qualified lead, a ticket or a clean handoff.
            </p>
          </div>

          <div className="ml-flow">
            {[
              { n: "01", title: "Answer", copy: "Greet the caller and understand the reason.", icon: "phone" as const },
              { n: "02", title: "Understand", copy: "Ask the right questions in the right language.", icon: "globe" as const },
              { n: "03", title: "Act", copy: "Book, answer, qualify or route within your rules.", icon: "calendar" as const },
              { n: "04", title: "Hand over", copy: "Summarise the call and pass context to your team.", icon: "workflow" as const },
            ].map((node) => (
              <div className="ml-flow-node" key={node.n}>
                <span className="ml-flow-icon"><Icon name={node.icon} size={19} /></span>
                <span className="ml-flow-n">{node.n}</span>
                <h3>{node.title}</h3>
                <p>{node.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-section ml-capabilities">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Capabilities</p>
              <h2 className="ml-h2">
                Choose the conversation
                <br />
                your business needs.
              </h2>
            </div>
            <p className="ml-lede">
              Start with reception, then add booking, qualification, support or follow-up as the workflow becomes
              ready. Nothing is switched on without a defined job and a human path.
            </p>
          </div>
          <CapabilityTabs />
        </div>
      </section>

      <section className="ml-section ml-industries">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Industries</p>
              <h2 className="ml-h2">Built around the calls you already take.</h2>
            </div>
            <Link className="ml-link" href="/industries">
              All industries <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
          <div className="ml-industry-grid">
            {industries.map((industry, index) => (
              <Link className="ml-industry" href={industry.href} key={industry.slug}>
                <span className="ml-industry-n">{String(index + 1).padStart(2, "0")}</span>
                <span className="ml-industry-arrow"><Icon name="arrow-up-right" size={18} /></span>
                <h3>{industry.label}</h3>
                <p>{industry.copy}</p>
                <small>{industry.stat}</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-section ml-languages">
        <div className="ml-wrap ml-languages-grid">
          <div>
            <p className="ml-kicker">Multilingual by design</p>
            <h2 className="ml-h2">
              India does not speak
              <br />
              one language. <em>Neither should your line.</em>
            </h2>
            <p className="ml-lede">
              A customer should not have to switch to English to be understood. We design for India&rsquo;s major
              business languages, with the exact language set confirmed for your deployment.
            </p>
            <Link className="ml-link" href="/languages">
              Explore multilingual voice AI <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
          <LanguageGrid limit={8} />
        </div>
      </section>

      <section className="ml-section ml-how">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">How it works</p>
              <h2 className="ml-h2">
                From a call flow
                <br />
                to a working agent.
              </h2>
            </div>
            <p className="ml-lede">
              A voice agent is a business workflow, not a plugin. We define the calls, write the conversation, connect
              the systems and test the handoffs before launch.
            </p>
          </div>
          <ProcessFlow />
        </div>
      </section>

      <section className="ml-section ml-integrations">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">Integrations</p>
            <h2 className="ml-h2">
              The conversation should
              <br />
              reach the <em>right system.</em>
            </h2>
            <p className="ml-lede">
              A booking belongs in the calendar. A lead belongs in the CRM. A support request belongs in the helpdesk.
              We confirm what can connect before we promise it.
            </p>
            <Link className="ml-link" href="/integrations">
              See integration options <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
          <IntegrationVisual />
        </div>
      </section>

      <section className="ml-section ml-demo">
        <div className="ml-wrap ml-demo-grid">
          <div className="ml-demo-copy">
            <p className="ml-kicker is-light">Product demonstration</p>
            <h2 className="ml-h2">
              Hear the shape
              <br />
              of a <em>better call.</em>
            </h2>
            <p>
              This is an illustrative conversation, not a recording of a client call. It shows the rhythm we design
              for: a clear greeting, a useful question, a confirmed next step and a record your team can act on.
            </p>
            <ul className="ml-checks is-light">
              <li><Icon name="check" size={15} /> Understands the reason for the call</li>
              <li><Icon name="check" size={15} /> Works from approved business information</li>
              <li><Icon name="check" size={15} /> Hands complex requests to a person</li>
            </ul>
            <Link className="ml-btn ml-btn-light" href="/book-a-demo">
              Book a live walkthrough <Icon name="arrow-up-right" size={17} />
            </Link>
          </div>
          <div className="ml-demo-visual">
            <CallVisual variant="agent" />
            <div className="ml-demo-note">
              <span>Illustrative interface</span>
              <span>Not live customer data</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-services">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Explore</p>
              <h2 className="ml-h2">Start with the conversation you want to fix.</h2>
            </div>
          </div>
          <div className="ml-service-list">
            {serviceLinks.map((service, index) => (
              <Link className="ml-service-row" href={service.href} key={service.href}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{service.label}</b>
                <small>{service.copy}</small>
                <Icon name="arrow-up-right" size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-section ml-credibility">
        <div className="ml-wrap">
          <CompanyStrip />
        </div>
      </section>

      <VoiceFAQ items={homeFaq} id="faq" />

      <section className="ml-cta">
        <div className="ml-wrap ml-cta-grid">
          <div>
            <p className="ml-kicker is-light">Next step</p>
            <h2>Let&rsquo;s give every conversation an intelligent answer.</h2>
            <p>Book a demo, or send us the calls you want to stop missing. We will show you what can work for your business.</p>
          </div>
          <div className="ml-cta-actions">
            <Link className="ml-btn ml-btn-light" href="/book-a-demo">
              Book a demo <Icon name="arrow-up-right" size={17} />
            </Link>
            <a className="ml-btn ml-btn-outline-light" href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp us <Icon name="message" size={16} />
            </a>
            <a className="ml-cta-mail" href={company.emailHref}>{company.email}</a>
            <a className="ml-cta-mail" href={company.phoneHref}>{company.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}

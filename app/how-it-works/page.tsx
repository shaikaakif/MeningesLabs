import type { Metadata } from "next";
import VoiceHero from "../voice-hero";
import VoiceCTA from "../voice-cta";
import VoiceFAQ from "../voice-faq";
import { ProcessFlow } from "../voice-interactive";
import { CallVisual } from "../voice-visuals";
import { Icon } from "../icons";

const path = "/how-it-works";
const title = "How We Build AI Voice Agents | Meninges Labs";
const description =
  "Discover, design, build, test and improve. See the five-stage process Meninges Labs uses to deliver multilingual AI voice agents in India.";

export const metadata: Metadata = {
  title: "How It Works",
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

const needs = [
  ["A real call scenario", "One or two examples of the calls you want handled, including the awkward ones."],
  ["Approved information", "The answers, policies and limits the agent is allowed to use."],
  ["System access", "The calendar, CRM, helpdesk or telephony route the outcome must reach."],
  ["A decision owner", "One person who can approve the flow, the wording and the launch."],
];

const limits = [
  "We do not launch a flow that has not been tested with your team.",
  "We do not let the agent promise outcomes your business cannot guarantee.",
  "We do not hide the human path. Transfer or callback rules are agreed in advance.",
  "We do not claim a language, integration or capability works until it has been verified.",
];

const faq = [
  {
    q: "How long does a deployment take?",
    a: "It depends on the call flow, the systems involved and how quickly information can be approved. We give a scoped estimate after discovery rather than a generic number.",
  },
  {
    q: "Can we test before going live?",
    a: "Yes. Test calls are part of the process. The agent should be reviewed by the people who handle these calls today before it speaks to a real customer.",
  },
  {
    q: "What happens after launch?",
    a: "The first weeks are used to review transcripts, correct misunderstandings and tighten the flow. Any ongoing support or change process is agreed explicitly.",
  },
  {
    q: "Do you need recordings of our calls?",
    a: "They help, but they are not always necessary. A written description of the call types and the decisions involved can be enough to start discovery.",
  },
];

export default function HowItWorksPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            url: `https://meningeslabs.com${path}`,
            name: title,
            description,
            about: { "@id": "https://meningeslabs.com/#organization" },
            isPartOf: { "@id": "https://meningeslabs.com/#website" },
          }),
        }}
      />

      <VoiceHero
        eyebrow="How it works"
        title={<>From a real call to a <em>working voice agent.</em></>}
        intro="No black box and no instant switch-on. We understand the calls, design the flow, build around your systems and test the moments that matter."
        visual={<CallVisual variant="reception" compact />}
      />

      <section className="ml-section ml-process-section" id="process">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">The delivery process</p>
              <h2 className="ml-h2">Five stages. Each one has an output.</h2>
            </div>
            <p className="ml-lede">
              The process is deliberately unglamorous in the middle: approved information, real system access and test
              calls. That is what makes a launch calm.
            </p>
          </div>
          <ProcessFlow />
        </div>
      </section>

      <section className="ml-section ml-capabilities">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">What we need</p>
              <h2 className="ml-h2">The project moves when these four are clear.</h2>
            </div>
            <p className="ml-lede">
              You do not need a finished specification. You do need a real starting point and someone who can approve
              the call handling.
            </p>
          </div>
          <div className="ml-grid-2">
            {needs.map(([title, copy], index) => (
              <div className="ml-capability-row" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-section ml-solution">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">Boundaries</p>
            <h2 className="ml-h2">What we will not pretend.</h2>
            <p className="ml-lede">
              A voice agent is a layer in your business, not a replacement for judgement. These limits are part of the
              design.
            </p>
          </div>
          <div className="ml-missed" aria-label="Delivery boundaries">
            <div className="ml-missed-top">
              <span>Operating principles</span>
              <small>Non-negotiable</small>
            </div>
            {limits.map((limit, index) => (
              <div className="ml-missed-row" key={limit}>
                <span className="ml-missed-time">{String(index + 1).padStart(2, "0")}</span>
                <span><b>{limit}</b></span>
                <Icon name="shield" size={15} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <VoiceFAQ items={faq} title="Delivery questions." copy="What to expect before, during and after a launch." />
      <VoiceCTA
        title="Bring one call. Leave with a clearer flow."
        copy="A demo is a working session, not a slide deck. We will map one real scenario and show where the agent helps."
      />
    </main>
  );
}

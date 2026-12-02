import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "../voice-content";
import VoiceHero from "../voice-hero";
import VoiceCTA from "../voice-cta";
import { CompanyStrip } from "../voice-visuals";
import { Icon } from "../icons";

const path = "/about";
const title = "About Meninges Labs | Multilingual AI Voice Agents India";
const description =
  "Meninges Labs is a Hyderabad-based, Udyam registered MSME building multilingual AI voice receptionists and voice agents for businesses across India.";

export const metadata: Metadata = {
  title: { absolute: title },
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

const principles = [
  ["Useful before impressive", "A voice agent earns its place by handling a real call correctly, not by sounding futuristic in a demo."],
  ["Approved information only", "The agent works from the answers, rules and limits your business has agreed to stand behind."],
  ["A human path, always", "Transfer, callback and escalation rules are designed with the people who handle the calls today."],
  ["Honest about the stage", "We are an emerging company. We show what is configured and tested, and we say what is still planned."],
];

export default function AboutPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "AboutPage",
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
                { "@type": "ListItem", position: 2, name: "About", item: `https://meningeslabs.com${path}` },
              ],
            },
          ]),
        }}
      />

      <VoiceHero
        eyebrow="About"
        title={<>A small team building a <em>more useful voice layer</em> for Indian business.</>}
        intro="Meninges Labs is an India-focused technology startup working on multilingual AI voice receptionists and voice agents. We build practical systems for the calls that keep a business moving."
        visual={
          <figure className="ml-founder">
            <Image
              src="/brand-assets/photography/aakif-founder-meninges-labs-portrait.jpg"
              alt="Aakif, founder of Meninges Labs"
              width={480}
              height={640}
              sizes="(max-width: 900px) 80vw, 380px"
              priority
            />
            <figcaption>
              <b>Aakif</b>
              <span>Founder &amp; AI Product Developer</span>
            </figcaption>
          </figure>
        }
        label="Founder"
      />

      <section className="ml-section ml-solution">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">Why voice</p>
            <h2 className="ml-h2">The phone is still where intent arrives.</h2>
            <p className="ml-lede">
              A website can explain the business. A form can collect a request. But many customers still pick up the
              phone when the decision matters. When nobody answers, the enquiry does not wait — it calls someone else.
            </p>
            <p className="ml-lede">
              We focus on that moment: a real conversation, in a language the caller is comfortable in, handled with
              approved information and a clear next step.
            </p>
          </div>
          <div className="ml-missed" aria-label="Why voice conversations matter">
            <div className="ml-missed-top">
              <span>Why this focus</span>
              <small>Our view</small>
            </div>
            {[
              ["Calls carry intent", "A caller has already decided to act. The response should not feel like a form."],
              ["Language changes trust", "People explain a problem more clearly in the language they think in."],
              ["The handoff matters", "A good answer is wasted if the record never reaches the team that acts on it."],
            ].map(([heading, copy], index) => (
              <div className="ml-missed-row" key={heading}>
                <span className="ml-missed-time">{String(index + 1).padStart(2, "0")}</span>
                <span><b>{heading}</b><small>{copy}</small></span>
                <Icon name="check" size={15} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-section ml-capabilities">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">How we work</p>
              <h2 className="ml-h2">Four principles we do not want to trade away.</h2>
            </div>
            <p className="ml-lede">
              These are operating constraints, not brand values on a wall. They shape what we agree to build and how
              the agent behaves.
            </p>
          </div>
          <div className="ml-grid-2">
            {principles.map(([heading, copy], index) => (
              <div className="ml-capability-row" key={heading}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{heading}</h3>
                  <p>{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ml-section ml-solution">
        <div className="ml-wrap ml-split">
          <figure className="ml-quote">
            <blockquote>
              “The useful version of voice AI is not the one that can say anything. It is the one that knows what it
              should do, when to ask, and when to hand the conversation to a person.”
            </blockquote>
            <figcaption>
              <b>Aakif</b>
              <span>Founder, Meninges Labs</span>
            </figcaption>
          </figure>
          <div>
            <p className="ml-kicker">The company</p>
            <h2 className="ml-h2">Registered in India. Built from Hyderabad.</h2>
            <p className="ml-lede">
              Meninges Labs is an emerging startup, registered as a micro, small and medium enterprise. We work with
              businesses across India and scope each voice deployment around the systems and call flows already in
              place.
            </p>
            <p className="ml-lede">
              We do not publish client logos, ratings or performance numbers we cannot support. The work should speak
              through a tested call flow, not a claim on a page.
            </p>
            <Link className="ml-link" href="/contact">
              Talk to us <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="ml-section ml-credibility">
        <div className="ml-wrap">
          <CompanyStrip />
          <p className="ml-note">
            {company.udyamLine}. This registration identifies the business entity and does not constitute government
            certification, approval or endorsement of the product.
          </p>
        </div>
      </section>

      <VoiceCTA />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { company } from "../voice-content";
import VoiceHero from "../voice-hero";
import VoiceCTA from "../voice-cta";
import VoiceFAQ from "../voice-faq";
import { CallVisual, CompanyStrip } from "../voice-visuals";
import { Icon } from "../icons";

const path = "/hyderabad";
const title = "AI Voice Agents in Hyderabad | Meninges Labs";
const description =
  "Meninges Labs builds multilingual AI voice receptionists for businesses in Hyderabad and across India. Based in Hyderabad, serving teams remotely.";

export const metadata: Metadata = {
  title: "AI Voice Agents in Hyderabad",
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

const useCases = [
  ["Clinics and dental practices", "Appointment calls, rescheduling and after-hours enquiries."],
  ["Real estate teams", "Property enquiries qualified by location, budget and timeline."],
  ["Education providers", "Admissions questions and counselling slots handled consistently."],
  ["Hotels and venues", "Reservations, event enquiries and guest questions outside desk hours."],
];

const faq = [
  {
    q: "Are you based in Hyderabad?",
    a: "Yes. Meninges Labs is based in Hyderabad, Telangana. We work with businesses across India and handle delivery remotely unless an on-site requirement is agreed.",
  },
  {
    q: "Can we meet in person?",
    a: "We do not publish a walk-in office address. If an in-person meeting is necessary, it is arranged after the initial conversation.",
  },
  {
    q: "Do you only work with Hyderabad businesses?",
    a: "No. Hyderabad is our base, but the product is designed for businesses across India. Language and telephony coverage are confirmed for each deployment.",
  },
];

export default function HyderabadPage() {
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
              spatialCoverage: { "@type": "City", name: "Hyderabad" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://meningeslabs.com/" },
                { "@type": "ListItem", position: 2, name: "Hyderabad", item: `https://meningeslabs.com${path}` },
              ],
            },
          ]),
        }}
      />

      <VoiceHero
        eyebrow="Hyderabad"
        title={<>Voice AI built from Hyderabad, <em>for businesses across India.</em></>}
        intro="Meninges Labs is based in Hyderabad. We design multilingual voice receptionists for local teams and for businesses that serve customers in several states."
        visual={<CallVisual variant="reception" compact />}
      />

      <section className="ml-section ml-capabilities">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Local starting points</p>
              <h2 className="ml-h2">Calls that shape a Hyderabad business day.</h2>
            </div>
            <p className="ml-lede">
              The same voice layer can support a clinic in Jubilee Hills, a property team in Gachibowli or a
              hospitality group serving guests across the city. The flow is configured around the work.
            </p>
          </div>
          <div className="ml-grid-2">
            {useCases.map(([heading, copy], index) => (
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
          <div>
            <p className="ml-kicker">Working together</p>
            <h2 className="ml-h2">Based here. Not limited to here.</h2>
            <p className="ml-lede">
              Discovery, configuration and testing are handled remotely. If your team is in Hyderabad, we can arrange
              a working session after the first call. We do not publish a walk-in address.
            </p>
            <p className="ml-lede">
              For businesses outside Hyderabad, the process is the same: understand the call, confirm the systems and
              test before launch.
            </p>
            <Link className="ml-link" href="/contact">
              Start a conversation <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
          <div className="ml-missed" aria-label="Hyderabad service details">
            <div className="ml-missed-top">
              <span>Company details</span>
              <small>Public information</small>
            </div>
            <div className="ml-missed-row">
              <span className="ml-missed-time">01</span>
              <span><b>Base</b><small>{company.location}</small></span>
              <Icon name="pin" size={15} />
            </div>
            <div className="ml-missed-row">
              <span className="ml-missed-time">02</span>
              <span><b>Service area</b><small>{company.serviceArea}</small></span>
              <Icon name="globe" size={15} />
            </div>
            <div className="ml-missed-row">
              <span className="ml-missed-time">03</span>
              <span><b>Registration</b><small>{company.udyamLine}</small></span>
              <Icon name="shield" size={15} />
            </div>
            <div className="ml-missed-foot">
              <span><b>Remote-first</b> delivery</span>
              <span>Meetings by arrangement</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-credibility">
        <div className="ml-wrap">
          <CompanyStrip />
        </div>
      </section>

      <VoiceFAQ items={faq} title="Hyderabad questions." copy="Where we are, how we work and what to expect." />
      <VoiceCTA />
    </main>
  );
}

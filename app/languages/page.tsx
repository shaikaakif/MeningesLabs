import type { Metadata } from "next";
import Link from "next/link";
import { languages } from "../voice-content";
import VoiceHero from "../voice-hero";
import VoiceCTA from "../voice-cta";
import VoiceFAQ from "../voice-faq";
import { LanguageGrid } from "../voice-visuals";
import { Icon } from "../icons";

const path = "/languages";
const title = "Multilingual AI Voice Agents for Indian Languages | Meninges Labs";
const description =
  "Design multilingual AI voice receptionists for Indian callers. Language coverage is confirmed per deployment across English, Hindi, Telugu, Tamil and more.";

export const metadata: Metadata = {
  title: "Multilingual Voice AI for India",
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

const steps = [
  ["The caller speaks", "The agent listens for intent, names, numbers and the language the caller is comfortable in."],
  ["The agent responds", "Approved answers, next questions and confirmations are delivered in the configured language and voice."],
  ["Your team receives", "A short summary and structured outcome arrive in the system your team already uses, normally in English."],
];

const faq = [
  {
    q: "Which languages are live today?",
    a: "We do not publish a blanket list of live languages. Voice availability depends on the speech model, telephony route and the specific accent mix of your callers. The languages below are the coverage we plan for; the exact set is confirmed and tested during solution design.",
  },
  {
    q: "Can the agent switch language mid-call?",
    a: "That depends on the voice model and the flow you approve. We test the realistic mix of languages and accents your callers use before launch rather than promising seamless switching in every case.",
  },
  {
    q: "Will callers know they are speaking to an AI?",
    a: "Yes. The agent identifies itself as an AI assistant at the start of the call, and a human transfer or callback path is available where the flow allows it.",
  },
  {
    q: "Can the summary be in English if the call was in Telugu?",
    a: "That is the usual design. The caller is served in the language they choose, while the team receives a readable summary in the language they work in.",
  },
];

export default function LanguagesPage() {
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
            inLanguage: ["en-IN", "hi-IN", "te-IN", "ta-IN", "kn-IN", "ml-IN", "mr-IN", "bn-IN"],
          }),
        }}
      />

      <VoiceHero
        eyebrow="Languages"
        title={<>A conversation should not stop at <em>the first language.</em></>}
        intro="India does not answer the phone in one language. Meninges Labs designs voice agents around the languages your callers actually use — with coverage confirmed and tested before launch."
        visual={<LanguageGrid />}
        label="Language coverage we design for"
      />

      <section className="ml-section ml-languages">
        <div className="ml-wrap ml-split">
          <div>
            <p className="ml-kicker">How a multilingual call works</p>
            <h2 className="ml-h2">The caller stays in their language. Your team stays in control.</h2>
            <p className="ml-lede">
              The agent handles the conversation, but the outcome is what matters: a clear reason, an approved action
              and a record your team can use.
            </p>
            <Link className="ml-link" href="/integrations">
              See where the record goes <Icon name="arrow-up-right" size={16} />
            </Link>
          </div>
          <div className="ml-missed" aria-label="Illustrative multilingual call flow">
            <div className="ml-missed-top">
              <span>Multilingual call / Concept</span>
              <small>Illustrative</small>
            </div>
            {steps.map(([step, copy], index) => (
              <div className="ml-missed-row" key={step}>
                <span className="ml-missed-time">{String(index + 1).padStart(2, "0")}</span>
                <span><b>{step}</b><small>{copy}</small></span>
                <Icon name="check" size={15} />
              </div>
            ))}
            <div className="ml-missed-foot">
              <span><b>Language is a setting</b>, not a separate product</span>
              <span>Confirmed in testing</span>
            </div>
          </div>
        </div>
      </section>

      <section className="ml-section ml-solution">
        <div className="ml-wrap">
          <div className="ml-section-head">
            <div>
              <p className="ml-kicker">Coverage</p>
              <h2 className="ml-h2">Languages we plan around.</h2>
            </div>
            <p className="ml-lede">
              These are the languages we design for most often. Availability, voice quality and accent handling are
              verified for your callers during solution design — not assumed from a list.
            </p>
          </div>
          <div className="ml-langs ml-langs-light">
            {languages.map((language) => (
              <div className="ml-lang" key={language.name}>
                <span className="ml-lang-native">{language.native}</span>
                <b>{language.name}</b>
                <small>Confirmed per deployment</small>
              </div>
            ))}
          </div>
          <p className="ml-note">
            No language is represented as universally available. Some languages or mixes may need a different speech
            model, additional testing or a custom scope.
          </p>
        </div>
      </section>

      <VoiceFAQ items={faq} title="Language questions." copy="What we can confirm now, and what needs to be tested." />
      <VoiceCTA
        title="Test the language mix your callers actually use."
        copy="Tell us the languages, the call types and where the calls come from. We will show you what can be tested first."
      />
    </main>
  );
}

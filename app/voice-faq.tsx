import { Icon } from "./icons";

export type FaqItem = { q: string; a: string };

export default function VoiceFAQ({
  items,
  title = "Questions, answered.",
  copy = "Clear answers about the product, the setup and what happens next.",
  id,
}: {
  items: FaqItem[];
  title?: string;
  copy?: string;
  id?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="ml-section ml-faq" id={id}>
      <div className="ml-wrap ml-faq-grid">
        <div className="ml-faq-intro">
          <p className="ml-kicker">FAQ</p>
          <h2 className="ml-h2">{title}</h2>
          <p className="ml-lede">{copy}</p>
        </div>
        <div className="ml-faq-list">
          {items.map((item) => (
            <details className="ml-faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <i aria-hidden="true"><Icon name="plus" size={17} /></i>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  );
}

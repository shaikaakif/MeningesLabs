import Link from "next/link";
import { company, whatsappLink } from "./voice-content";
import { Icon } from "./icons";

export default function VoiceCTA({
  title = "See how this call flow would work for your business.",
  copy = "Bring one real call scenario. We will show you how the agent would handle it, what it needs and where a person stays in control.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="ml-cta">
      <div className="ml-wrap ml-cta-grid">
        <div>
          <p className="ml-kicker is-light">Next step</p>
          <h2>{title}</h2>
          <p>{copy}</p>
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
  );
}

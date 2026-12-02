import Link from "next/link";
import type { ReactNode } from "react";
import { company, whatsappLink } from "./voice-content";
import { Icon } from "./icons";

export default function VoiceHero({
  eyebrow,
  title,
  intro,
  visual,
  label = "Live conversation concept",
  crumbs = [],
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  visual: ReactNode;
  label?: string;
  crumbs?: { label: string; href: string }[];
}) {
  return (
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
          <span aria-current="page">{eyebrow}</span>
        </nav>

        <div className="ml-page-grid">
          <div className="ml-page-copy">
            <p className="ml-kicker">{eyebrow}</p>
            <h1 className="ml-display">{title}</h1>
            <p className="ml-lede">{intro}</p>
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
              <span>{company.location}</span>
              <span>{company.serviceArea}</span>
            </p>
          </div>

          <div className="ml-page-visual">
            <div className="ml-panel-label">
              <span><i aria-hidden="true" /> {label}</span>
              <small>Illustrative</small>
            </div>
            {visual}
          </div>
        </div>
      </div>
    </section>
  );
}

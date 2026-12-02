"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { capabilities, company, whatsappLink } from "./voice-content";
import { Icon, type IconName } from "./icons";
import { CallVisual } from "./voice-visuals";

const iconFor: Record<string, IconName> = {
  reception: "phone",
  booking: "calendar",
  leads: "users",
  support: "message",
  followup: "workflow",
};

export function CapabilityTabs() {
  const [active, setActive] = useState(capabilities[0].id);
  const current = capabilities.find((item) => item.id === active) ?? capabilities[0];

  return (
    <div className="ml-tabs">
      <div className="ml-tablist" role="tablist" aria-label="Voice agent capabilities">
        {capabilities.map((item, index) => (
          <button
            className={`ml-tab ${active === item.id ? "is-active" : ""}`}
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={active === item.id}
            aria-controls={`panel-${item.id}`}
            tabIndex={active === item.id ? 0 : -1}
            onClick={() => setActive(item.id)}
            onKeyDown={(event) => {
              if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
              event.preventDefault();
              const next = event.key === "ArrowRight" ? (index + 1) % capabilities.length : (index - 1 + capabilities.length) % capabilities.length;
              setActive(capabilities[next].id);
              document.getElementById(`tab-${capabilities[next].id}`)?.focus();
            }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <Icon name={iconFor[item.id]} size={17} />
            {item.label}
          </button>
        ))}
      </div>

      <div className="ml-tabpanel" role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`}>
        <div className="ml-tabpanel-copy">
          <p className="ml-kicker">Capability / {current.label}</p>
          <h3>{current.title}</h3>
          <p>{current.copy}</p>
          <ul className="ml-checks">
            {current.points.map((point) => (
              <li key={point}><Icon name="check" size={15} />{point}</li>
            ))}
          </ul>
          <Link className="ml-link" href="/book-a-demo">
            See it in a demo <Icon name="arrow-up-right" size={16} />
          </Link>
        </div>
        <div className="ml-tabpanel-visual">
          <div className="ml-panel-label">
            <span><i aria-hidden="true" /> {current.preview === "followup" ? "Outbound follow-up" : "Inbound conversation"}</span>
            <small>Illustrative</small>
          </div>
          <CallVisual variant={current.preview === "booking" ? "reception" : current.preview === "leads" ? "agent" : current.preview === "support" ? "healthcare" : current.preview === "followup" ? "education" : "reception"} compact />
        </div>
      </div>
    </div>
  );
}

const steps = [
  { n: "01", label: "Discover", copy: "We map the calls, the questions, the systems and the outcome your team needs.", cue: "Call flow" },
  { n: "02", label: "Design", copy: "We write the conversation, set boundaries and agree the escalation rules.", cue: "Knowledge" },
  { n: "03", label: "Integrate", copy: "We connect the agent to telephony, calendars, CRM or helpdesk where available.", cue: "Handoff rules" },
  { n: "04", label: "Test & launch", copy: "We run test calls, fix the gaps and launch with a review window.", cue: "Test calls" },
  { n: "05", label: "Improve", copy: "We review transcripts and outcomes, then tighten the flow as real calls appear.", cue: "Review" },
];

export function ProcessFlow() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const nodes = refs.current.filter(Boolean) as HTMLDivElement[];
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        });
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: 0 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ml-process">
      <div className="ml-process-sticky">
        <div className="ml-process-meter" aria-hidden="true">
          <span style={{ transform: `scaleY(${(active + 1) / steps.length})` }} />
        </div>
        <p className="ml-kicker">Delivery / 05 stages</p>
        <div className="ml-process-current">
          <span>{steps[active].n}</span>
          <h3>{steps[active].label}</h3>
          <p>{steps[active].copy}</p>
        </div>
        <div className="ml-process-visual-wrap">
          <div className="ml-process-visual" aria-hidden="true">
            <span className="ml-process-orbit" />
            <span className="ml-process-ring" />
            <span className="ml-process-core">
              <small>Stage</small>
              <b>{steps[active].label}</b>
              <em>MENINGES LABS</em>
            </span>
            <span className="ml-process-chip is-a">{steps[active].cue}</span>
            <span className="ml-process-chip is-b">Human escalation</span>
            <span className="ml-process-chip is-c">Approved answers</span>
          </div>
        </div>
      </div>

      <ol className="ml-process-list">
        {steps.map((step, index) => (
          <li key={step.n}>
            <div
              className={`ml-process-step ${active === index ? "is-active" : ""}`}
              data-index={index}
              ref={(node) => { refs.current[index] = node; }}
            >
              <span className="ml-process-number">{step.n}</span>
              <div>
                <h3>{step.label}</h3>
                <p>{step.copy}</p>
              </div>
              <Icon name="arrow-right" size={18} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function DemoForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [mailto, setMailto] = useState(company.emailHref);

  const set = (key: string) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  const buildMessage = (data: Record<string, string>) =>
    [
      "New voice AI demo request",
      `Business: ${data.business || "—"}`,
      `Contact: ${data.contact || "—"}`,
      `Email: ${data.email || "—"}`,
      `Phone: ${data.phone || "—"}`,
      `Industry: ${data.industry || "—"}`,
      `Monthly call volume: ${data.volume || "—"}`,
      `Languages: ${data.languages || "—"}`,
      `Preferred contact: ${data.method || "—"}`,
      "",
      "Requirement:",
      data.requirement || "—",
    ].join("\n");

  return (
    <form
      className={`ml-form ${compact ? "is-compact" : ""}`}
      aria-label="Book a voice AI demo"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const data = {
          business: String(form.get("business") || ""),
          contact: String(form.get("contact") || ""),
          email: String(form.get("email") || ""),
          phone: String(form.get("phone") || ""),
          industry: String(form.get("industry") || ""),
          volume: String(form.get("volume") || ""),
          languages: String(form.get("languages") || ""),
          requirement: String(form.get("requirement") || ""),
          method: String(form.get("method") || ""),
        };
        const message = buildMessage(data);
        setMailto(`mailto:${company.email}?subject=${encodeURIComponent("Voice AI demo request")}&body=${encodeURIComponent(message)}`);
        window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
        setStatus("Your WhatsApp message is ready to send. If the window did not open, use the email option below.");
      }}
    >
      <div className="ml-form-head">
        <p className="ml-kicker">Demo request</p>
        <p>Tell us enough to prepare a useful conversation. No data is stored on this site.</p>
      </div>

      <div className="ml-form-grid">
        <label>
          <span>Business name</span>
          <input name="business" autoComplete="organization" required value={values.business || ""} onChange={set("business")} placeholder="Your company" />
        </label>
        <label>
          <span>Contact person</span>
          <input name="contact" autoComplete="name" required value={values.contact || ""} onChange={set("contact")} placeholder="Your name" />
        </label>
        <label>
          <span>Business email</span>
          <input name="email" type="email" autoComplete="email" required value={values.email || ""} onChange={set("email")} placeholder="name@company.com" />
        </label>
        <label>
          <span>Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" required pattern="[0-9+() -]{7,18}" value={values.phone || ""} onChange={set("phone")} placeholder="+91" />
        </label>
        <label>
          <span>Industry</span>
          <select name="industry" value={values.industry || ""} onChange={set("industry")}>
            <option value="">Select industry</option>
            <option>Healthcare & dental</option>
            <option>Real estate</option>
            <option>Education</option>
            <option>Hospitality</option>
            <option>Other service business</option>
          </select>
        </label>
        <label>
          <span>Monthly call volume</span>
          <select name="volume" value={values.volume || ""} onChange={set("volume")}>
            <option value="">Select range</option>
            <option>Under 500</option>
            <option>500–2,000</option>
            <option>2,000–10,000</option>
            <option>10,000+</option>
            <option>Not sure</option>
          </select>
        </label>
        <label>
          <span>Languages required</span>
          <input name="languages" value={values.languages || ""} onChange={set("languages")} placeholder="English, Hindi, Telugu…" />
        </label>
        <label>
          <span>Preferred contact method</span>
          <select name="method" value={values.method || ""} onChange={set("method")}>
            <option value="">Select method</option>
            <option>WhatsApp</option>
            <option>Phone call</option>
            <option>Email</option>
          </select>
        </label>
        <label className="ml-form-full">
          <span>What should the agent handle?</span>
          <textarea name="requirement" rows={compact ? 3 : 4} required value={values.requirement || ""} onChange={set("requirement")} placeholder="Appointments, enquiries, after-hours calls, lead qualification…" />
        </label>
      </div>

      <div className="ml-form-actions">
        <button className="ml-btn ml-btn-primary" type="submit">
          Send via WhatsApp <Icon name="arrow-up-right" size={16} />
        </button>
        <a className="ml-btn ml-btn-quiet" href={mailto}>
          <Icon name="mail" size={15} /> Email instead
        </a>
      </div>

      <p className="ml-form-status" role="status" aria-live="polite">
        {status || `Prefer to talk? Call ${company.phone} or email ${company.email}.`}
      </p>
    </form>
  );
}

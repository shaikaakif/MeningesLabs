import Link from "next/link";
import { Icon } from "./icons";
import { company, languages } from "./voice-content";

type CallVariant = "reception" | "agent" | "healthcare" | "real-estate" | "education" | "hospitality";

const scripts: Record<CallVariant, { lang: string; lines: { who: "caller" | "agent"; text: string }[]; outcome: string }> = {
  reception: {
    lang: "English",
    lines: [
      { who: "caller", text: "I need an appointment this week." },
      { who: "agent", text: "I can help. Is this your first visit?" },
      { who: "caller", text: "Yes, on Thursday if possible." },
      { who: "agent", text: "Thursday 4:30 pm is open. Shall I confirm it?" },
    ],
    outcome: "Appointment confirmed · Team notified",
  },
  agent: {
    lang: "English",
    lines: [
      { who: "caller", text: "I'm looking for a 3BHK near the office." },
      { who: "agent", text: "What budget and move-in date should I note?" },
      { who: "caller", text: "Around 1.2 crore, by March." },
      { who: "agent", text: "I can book a site visit with an advisor." },
    ],
    outcome: "Qualified lead · Visit slot offered",
  },
  healthcare: {
    lang: "English",
    lines: [
      { who: "caller", text: "Can I reschedule my dental appointment?" },
      { who: "agent", text: "Of course. I can see the booking for Friday." },
      { who: "caller", text: "Saturday morning would be better." },
      { who: "agent", text: "Saturday 10:15 am is available. Confirming now." },
    ],
    outcome: "Rescheduled · Reminder queued",
  },
  "real-estate": {
    lang: "English",
    lines: [
      { who: "caller", text: "Is the project ready to move in?" },
      { who: "agent", text: "I can share the approved possession details." },
      { who: "caller", text: "And what about a site visit?" },
      { who: "agent", text: "The advisor has a slot tomorrow at 11 am." },
    ],
    outcome: "Site visit booked · Advisor briefed",
  },
  education: {
    lang: "English",
    lines: [
      { who: "caller", text: "What are the eligibility requirements?" },
      { who: "agent", text: "I can share the approved programme details." },
      { who: "caller", text: "Can I speak to an admissions counsellor?" },
      { who: "agent", text: "I can book a counselling call for tomorrow." },
    ],
    outcome: "Counselling slot booked · Details captured",
  },
  hospitality: {
    lang: "English",
    lines: [
      { who: "caller", text: "Do you have a room for this weekend?" },
      { who: "agent", text: "I can take the dates and preferences for reservations." },
      { who: "caller", text: "Two adults, Friday to Sunday." },
      { who: "agent", text: "Noted. The reservations team will confirm availability." },
    ],
    outcome: "Reservation request captured · Team assigned",
  },
};

export function CallVisual({ variant = "reception", compact = false }: { variant?: CallVariant; compact?: boolean }) {
  const script = scripts[variant];
  return (
    <div className={`ml-call ${compact ? "is-compact" : ""}`} aria-label="Illustrative voice agent call">
      <div className="ml-call-top">
        <span className="ml-call-live"><i aria-hidden="true" /> Incoming call</span>
        <span className="ml-call-tag">Illustrative</span>
      </div>
      <div className="ml-call-head">
        <span className="ml-call-avatar"><Icon name="phone" size={18} /></span>
        <span>
          <b>Meninges voice agent</b>
          <small>{script.lang} · Business line</small>
        </span>
        <span className="ml-wave" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, index) => <i key={index} style={{ animationDelay: `${index * 90}ms` }} />)}
        </span>
      </div>
      <div className="ml-call-body">
        {script.lines.map((line, index) => (
          <p className={`ml-bubble is-${line.who}`} key={index}>
            <span>{line.who === "caller" ? "Caller" : "Agent"}</span>
            {line.text}
          </p>
        ))}
      </div>
      <div className="ml-call-outcome">
        <Icon name="check" size={15} /> {script.outcome}
      </div>
    </div>
  );
}

export function LanguageGrid({ limit }: { limit?: number }) {
  const list = limit ? languages.slice(0, limit) : languages;
  return (
    <div className="ml-langs">
      {list.map((language, index) => (
        <div className="ml-lang" key={language.name} style={{ animationDelay: `${index * 45}ms` }}>
          <span className="ml-lang-native">{language.native}</span>
          <b>{language.name}</b>
          <small>{language.tone}</small>
        </div>
      ))}
    </div>
  );
}

export function IntegrationVisual() {
  return (
    <div className="ml-map" aria-label="Voice agent integration map">
      <span className="ml-map-core">
        <span className="ml-map-dot" aria-hidden="true" />
        <b>Voice agent</b>
        <small>Conversation layer</small>
      </span>
      {[
        { label: "Telephony", icon: "phone" as const, pos: "tl" },
        { label: "Calendar", icon: "calendar" as const, pos: "tr" },
        { label: "CRM", icon: "database" as const, pos: "bl" },
        { label: "Helpdesk", icon: "message" as const, pos: "br" },
      ].map((node) => (
        <span className={`ml-map-node is-${node.pos}`} key={node.label}>
          <Icon name={node.icon} size={17} />
          <b>{node.label}</b>
          <small>Confirmed per deployment</small>
        </span>
      ))}
      <svg className="ml-map-lines" viewBox="0 0 600 360" aria-hidden="true" preserveAspectRatio="none">
        <path d="M300 180 C200 180 180 95 112 95" />
        <path d="M300 180 C400 180 420 95 488 95" />
        <path d="M300 180 C200 180 180 265 112 265" />
        <path d="M300 180 C400 180 420 265 488 265" />
      </svg>
    </div>
  );
}

export function ProcessVisual({ step }: { step: string }) {
  return (
    <div className="ml-process-visual" aria-hidden="true">
      <span className="ml-process-orbit" />
      <span className="ml-process-ring" />
      <span className="ml-process-core">
        <small>Stage</small>
        <b>{step}</b>
        <em>MENINGES LABS</em>
      </span>
      <span className="ml-process-chip is-a">Call flow</span>
      <span className="ml-process-chip is-b">Knowledge</span>
      <span className="ml-process-chip is-c">Handoff rules</span>
      <span className="ml-process-chip is-d">Test calls</span>
    </div>
  );
}

export function CompanyStrip() {
  return (
    <div className="ml-cred">
      <div className="ml-cred-mark">
        <img src="/brand-assets/logos/meninges-labs-monogram-orange.png" alt="" width="828" height="485" loading="lazy" />
      </div>
      <div className="ml-cred-copy">
        <p className="ml-kicker">Company registration</p>
        <h3>Udyam Registered MSME</h3>
        <p>{company.udyamLine}</p>
        <code>{company.udyam}</code>
      </div>
      <div className="ml-cred-facts">
        <span><b>Based in</b>{company.location}</span>
        <span><b>Serving</b>{company.serviceArea}</span>
        <span><b>Focus</b>Multilingual AI voice agents</span>
      </div>
    </div>
  );
}

export function Breadcrumbs({ label, href }: { label: string; href: string }) {
  return (
    <nav className="ml-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{label}</span>
      <span className="sr-only">Current page: {label}</span>
      <span className="ml-crumbs-href" aria-hidden="true">{href}</span>
    </nav>
  );
}

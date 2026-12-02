export const SITE_URL = "https://meningeslabs.com";
export const SHARE_IMAGE = "/images/meninges-labs-voice-ai-social-preview.png";

export const company = {
  name: "Meninges Labs",
  positioning: "India's Multilingual AI Voice Receptionist Company",
  tagline: "Every business conversation deserves an intelligent answer.",
  email: "info@meningeslabs.com",
  emailHref: "mailto:info@meningeslabs.com",
  phone: "080 6426 4953",
  phoneHref: "tel:+918064264953",
  whatsapp: "+91 9396312932",
  whatsappHref: "https://wa.me/919396312932",
  udyam: "UDYAM-TS-02-0398575",
  udyamLine: "Udyam Registered MSME | Government of India – Ministry of MSME",
  location: "Hyderabad, Telangana, India",
  serviceArea: "Businesses across India",
};

export function whatsappLink(message = "Hello Meninges Labs, I would like to book a voice AI demo.") {
  return `${company.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export type NavLink = { label: string; href: string; note?: string };

export const solutionLinks: NavLink[] = [
  { label: "AI Voice Receptionists", href: "/voice-receptionists", note: "Answer, qualify and route every inbound call." },
  { label: "AI Voice Agents", href: "/ai-voice-agents", note: "Appointments, support, lead qualification and follow-up." },
  { label: "Appointment booking", href: "/ai-voice-agents#capabilities", note: "Book and reschedule without phone tag." },
  { label: "Lead qualification", href: "/ai-voice-agents#capabilities", note: "Capture intent before a human joins." },
  { label: "Customer support", href: "/ai-voice-agents#capabilities", note: "Answer approved questions, escalate the rest." },
];

export const industryLinks: NavLink[] = [
  { label: "Healthcare & dental", href: "/industries/healthcare", note: "Appointments, departments and after-hours calls." },
  { label: "Real estate", href: "/industries/real-estate", note: "Property enquiries and site-visit bookings." },
  { label: "Education", href: "/industries/education", note: "Admissions, course enquiries and counselling slots." },
  { label: "Hospitality", href: "/industries/hospitality", note: "Reservations, event enquiries and guest support." },
];

export const navLinks: NavLink[] = [
  { label: "Languages", href: "/languages" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Integrations", href: "/integrations" },
  { label: "About", href: "/about" },
];

export const languages = [
  { name: "English", native: "English", tone: "Inbound and outbound" },
  { name: "Hindi", native: "हिन्दी", tone: "Inbound and outbound" },
  { name: "Telugu", native: "తెలుగు", tone: "Inbound and outbound" },
  { name: "Tamil", native: "தமிழ்", tone: "Inbound and outbound" },
  { name: "Kannada", native: "ಕನ್ನಡ", tone: "Inbound and outbound" },
  { name: "Malayalam", native: "മലയാളം", tone: "Inbound and outbound" },
  { name: "Marathi", native: "मराठी", tone: "Inbound and outbound" },
  { name: "Bengali", native: "বাংলা", tone: "Inbound and outbound" },
];

export const capabilities = [
  {
    id: "reception",
    label: "Voice reception",
    title: "Answer every call, even after hours.",
    copy: "A multilingual voice receptionist greets callers, understands why they called and takes the next useful step.",
    points: ["Inbound call answering", "Approved FAQs and business information", "Caller details captured", "Warm transfer or escalation"],
    preview: "reception" as const,
  },
  {
    id: "booking",
    label: "Appointments",
    title: "Turn a conversation into a confirmed slot.",
    copy: "Check availability, book, reschedule or cancel appointments using the calendar rules your team already follows.",
    points: ["Calendar availability", "Booking and rescheduling", "Confirmation messages", "No-show follow-up"],
    preview: "booking" as const,
  },
  {
    id: "leads",
    label: "Lead qualification",
    title: "Understand intent before a human joins.",
    copy: "Ask the questions that matter, capture structured answers and route serious enquiries to the right person.",
    points: ["Budget, location and timeline questions", "Lead scoring rules", "CRM-ready summaries", "Human handoff"],
    preview: "leads" as const,
  },
  {
    id: "support",
    label: "Customer support",
    title: "Resolve routine questions. Escalate the rest.",
    copy: "Handle order, service and policy questions from an approved knowledge base, with a clean path to a human when needed.",
    points: ["Approved knowledge answers", "Identity and context capture", "Ticket or callback creation", "Clear escalation rules"],
    preview: "support" as const,
  },
  {
    id: "followup",
    label: "Follow-up",
    title: "Keep the conversation moving.",
    copy: "Call back missed enquiries, confirm appointments and follow up on open leads within the rules you set.",
    points: ["Outbound follow-up calls", "Appointment reminders", "Consent-aware calling", "Outcome summaries"],
    preview: "followup" as const,
  },
];

export const industries = [
  {
    slug: "healthcare",
    label: "Healthcare & dental",
    copy: "Appointment calls, department routing and after-hours enquiries for clinics, dental practices and hospitals.",
    href: "/industries/healthcare",
    stat: "Appointments · routing · reminders",
  },
  {
    slug: "real-estate",
    label: "Real estate",
    copy: "Property enquiries qualified by location, budget and timeline, with site visits booked into the right calendar.",
    href: "/industries/real-estate",
    stat: "Enquiries · qualification · site visits",
  },
  {
    slug: "education",
    label: "Education",
    copy: "Admissions and course enquiries handled consistently, with counselling slots booked for the right team.",
    href: "/industries/education",
    stat: "Admissions · courses · counselling",
  },
  {
    slug: "hospitality",
    label: "Hospitality",
    copy: "Reservations, event enquiries and guest questions answered clearly, including outside normal desk hours.",
    href: "/industries/hospitality",
    stat: "Reservations · events · guest support",
  },
];

export type VoicePageData = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  visual: "reception" | "agent" | "healthcare" | "real-estate" | "education" | "hospitality" | "integrations";
  problemTitle: string;
  problemCopy: string;
  problemPoints: string[];
  solutionTitle: string;
  solutionCopy: string;
  capabilityTitle: string;
  capabilities: { title: string; copy: string }[];
  scenariosTitle: string;
  scenarios: { title: string; lines: string[] }[];
  integrationCopy: string;
  faq: { q: string; a: string }[];
  related: NavLink[];
};

const commonFaq = [
  {
    q: "Is the voice agent live or a concept?",
    a: "The website demonstration is illustrative. Any production deployment is configured, tested and approved for your business before it handles live calls.",
  },
  {
    q: "Can the agent transfer a call to a person?",
    a: "Yes. Transfer and escalation rules are part of the setup. The agent can route a caller to a team member or take a callback request when a transfer is not possible.",
  },
  {
    q: "Do we need to replace our phone system?",
    a: "Not necessarily. The right approach depends on your telephony provider and call flow. We review the existing setup during discovery and confirm what can connect.",
  },
];

export const voicePages: Record<string, VoicePageData> = {
  "voice-receptionists": {
    slug: "voice-receptionists",
    metaTitle: "AI Voice Receptionist for Businesses in India | Meninges Labs",
    metaDescription:
      "Multilingual AI voice receptionists that answer business calls, handle enquiries, book appointments and route callers to your team. Built for businesses across India.",
    eyebrow: "Voice receptionists",
    h1: "An AI voice receptionist that answers every business call.",
    intro:
      "Your team cannot always reach the phone. A Meninges Labs voice receptionist answers incoming calls, understands the reason, helps with routine requests and hands the important ones to a person.",
    visual: "reception",
    problemTitle: "The call you miss is often the customer you never meet.",
    problemCopy:
      "Calls arrive during consultations, site visits, classes, check-ins and busy service hours. When the line is busy or the desk is closed, callers move on. A receptionist agent keeps the first conversation open without adding another manual queue.",
    problemPoints: [
      "Calls outside working hours go unanswered.",
      "Reception repeats the same information all day.",
      "Important enquiries are buried in missed-call logs.",
      "Language differences slow down simple requests.",
    ],
    solutionTitle: "A calm first response, every time.",
    solutionCopy:
      "The agent answers in the caller's preferred language where configured, asks only the questions your business needs and follows your rules for booking, information and escalation.",
    capabilityTitle: "What the receptionist can handle",
    capabilities: [
      { title: "Inbound answering", copy: "Greet callers, identify the business and understand the reason for the call." },
      { title: "Approved information", copy: "Share opening hours, location context, services and policies from an approved knowledge base." },
      { title: "Appointment requests", copy: "Check availability and book, reschedule or cancel within your calendar rules." },
      { title: "Caller capture", copy: "Record names, numbers, intent and preferred language for follow-up." },
      { title: "Routing and escalation", copy: "Transfer to the right team or create a callback when a person is needed." },
      { title: "Conversation summaries", copy: "Give your team a short, structured summary instead of a vague missed-call note." },
    ],
    scenariosTitle: "Three calls it can take",
    scenarios: [
      { title: "A patient asks for an appointment", lines: ["Caller: I need to see the doctor this week.", "Agent: I can help. Is this a new or existing patient?", "Agent checks the clinic calendar and offers two slots."] },
      { title: "A customer calls after hours", lines: ["Caller: Are you open tomorrow?", "Agent shares the approved hours and offers a callback.", "The team receives the reason and preferred time."] },
      { title: "A caller needs a person", lines: ["Caller: I need to discuss a bill.", "Agent captures the reference and context.", "The call is routed or a callback is created."] },
    ],
    integrationCopy:
      "Receptionist deployments can connect to telephony, calendars, CRM records, WhatsApp or SMS confirmations and helpdesk tools, subject to your provider and configuration.",
    faq: [
      ...commonFaq,
      { q: "Can it answer in Hindi or Telugu?", a: "Language availability depends on the voice model and telephony configuration selected for your deployment. We confirm the exact language list before go-live." },
    ],
    related: [
      { label: "AI voice agents", href: "/ai-voice-agents" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Languages", href: "/languages" },
    ],
  },
  "ai-voice-agents": {
    slug: "ai-voice-agents",
    metaTitle: "AI Voice Agents for Calls, Bookings and Lead Qualification | Meninges Labs",
    metaDescription:
      "AI voice agents for inbound and outbound business conversations: appointment booking, customer support, lead qualification and follow-up. Designed for Indian businesses.",
    eyebrow: "AI voice agents",
    h1: "Voice agents that do more than answer.",
    intro:
      "A voice agent can carry a business conversation from hello to a useful outcome: a booked appointment, a qualified enquiry, a resolved question or a clean handoff to your team.",
    visual: "agent",
    problemTitle: "A phone conversation has to end in an action.",
    problemCopy:
      "Answering is only the first step. Most callers want a slot, an answer, a callback or a person. The agent should understand the intent, follow the business rules and leave a record your team can use.",
    problemPoints: [
      "Enquiries arrive with too little context.",
      "Booking and rescheduling create phone tag.",
      "Routine support questions consume skilled time.",
      "Follow-up depends on someone remembering.",
    ],
    solutionTitle: "One agent, a defined set of jobs.",
    solutionCopy:
      "We configure the agent around the conversations your team actually has, with clear boundaries, approved answers and escalation rules. Capabilities are added only when the underlying workflow is ready.",
    capabilityTitle: "Agent capabilities",
    capabilities: [
      { title: "Appointment booking", copy: "Offer real availability and confirm the slot using your calendar rules." },
      { title: "Lead qualification", copy: "Ask the qualifying questions and pass a structured summary to sales or admissions." },
      { title: "Customer support", copy: "Answer approved questions and create a ticket or callback for anything outside scope." },
      { title: "Outbound follow-up", copy: "Call back missed enquiries and confirm upcoming appointments within consent rules." },
      { title: "Human handoff", copy: "Transfer with context, or create a task when a team member is unavailable." },
      { title: "Call intelligence", copy: "Summaries, outcomes and tags that make the conversation usable after it ends." },
    ],
    scenariosTitle: "Where an agent earns its place",
    scenarios: [
      { title: "A qualified property enquiry", lines: ["Agent asks for location, budget and timeline.", "The enquiry is tagged and routed to the right advisor.", "A site visit is offered when the rules allow."] },
      { title: "An admissions question", lines: ["Caller asks about a course and eligibility.", "Agent shares approved information.", "A counselling slot is booked with the admissions team."] },
      { title: "A missed callback", lines: ["An enquiry was missed during a busy period.", "The agent calls back within the approved window.", "The outcome is logged for the team."] },
    ],
    integrationCopy:
      "Agents can work with calendars, CRM, helpdesk, telephony and messaging tools. Custom integrations are scoped separately so the public promise stays honest.",
    faq: [
      ...commonFaq,
      { q: "Can the agent make outbound calls?", a: "Outbound calling is possible where consent, telephony rules and the use case support it. It is configured as a separate workflow, not switched on by default." },
      { q: "How do you stop it inventing answers?", a: "The agent is restricted to an approved knowledge base and defined actions. When a request falls outside that scope, it escalates or takes a callback." },
    ],
    related: [
      { label: "Voice receptionists", href: "/voice-receptionists" },
      { label: "Integrations", href: "/integrations" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },
  healthcare: {
    slug: "healthcare",
    metaTitle: "AI Voice Receptionist for Clinics and Hospitals in India | Meninges Labs",
    metaDescription:
      "AI voice receptionists for clinics, dental practices and hospitals: appointment calls, rescheduling, department routing and after-hours enquiries. Built for India.",
    eyebrow: "Industries / Healthcare",
    h1: "Fewer missed calls at the front desk.",
    intro:
      "Clinics and hospitals receive appointment requests, directions, report questions and urgent calls at the same time. A voice receptionist handles the routine load and routes the rest with care.",
    visual: "healthcare",
    problemTitle: "The front desk is also the call centre.",
    problemCopy:
      "Reception staff move between patients at the desk and callers on the phone. During peak hours, calls queue or go unanswered. The agent gives every caller a first response while protecting the team's attention for patients in front of them.",
    problemPoints: [
      "Appointment requests arrive during consultation hours.",
      "Departments receive calls meant for another desk.",
      "After-hours callers hear a closed line.",
      "Rescheduling creates repeated callbacks.",
    ],
    solutionTitle: "A careful, bounded reception workflow.",
    solutionCopy:
      "The agent books and reschedules within clinic rules, shares approved directions and preparation information, and routes clinical or urgent matters to a person. It does not provide medical advice or diagnosis.",
    capabilityTitle: "Built for clinic call flows",
    capabilities: [
      { title: "New and returning patients", copy: "Identify the caller type and collect only the details the clinic needs." },
      { title: "Appointment scheduling", copy: "Offer available slots by doctor, department or location within the configured calendar." },
      { title: "Department routing", copy: "Send the call to reception, billing, reports or another approved desk." },
      { title: "After-hours capture", copy: "Record the request and set expectations for the next working window." },
      { title: "Reminders", copy: "Confirm upcoming appointments and reduce avoidable no-shows." },
      { title: "Urgent escalation", copy: "Follow a clear rule to hand urgent calls to a person; no diagnosis or triage claims." },
    ],
    scenariosTitle: "Healthcare call examples",
    scenarios: [
      { title: "Book a dental appointment", lines: ["Caller: I have tooth pain and need an appointment.", "Agent checks the next available slots.", "The appointment is confirmed and preparation details are shared."] },
      { title: "Ask for a report", lines: ["Caller: Is my report ready?", "Agent explains the approved collection process.", "The call is routed to the reports desk if needed."] },
      { title: "Call after closing", lines: ["Caller: I need to reschedule tomorrow.", "Agent captures the request and offers a callback.", "The clinic receives the reason and preferred time."] },
    ],
    integrationCopy:
      "Clinic deployments may connect to appointment calendars, practice management systems, telephony and messaging. Availability depends on the systems currently in use; custom work is scoped separately.",
    faq: [
      ...commonFaq,
      { q: "Does the agent give medical advice?", a: "No. It shares approved administrative information and routes clinical questions to a qualified person. It is not a diagnostic or triage service." },
      { q: "Can it handle multiple doctors or departments?", a: "Yes, where the calendar and routing rules are available. The configuration maps each department or doctor to the right slots and handoff path." },
    ],
    related: [
      { label: "Voice receptionists", href: "/voice-receptionists" },
      { label: "Languages", href: "/languages" },
      { label: "Book a demo", href: "/book-a-demo" },
    ],
  },
  "real-estate": {
    slug: "real-estate",
    metaTitle: "AI Voice Agent for Real Estate Enquiries in India | Meninges Labs",
    metaDescription:
      "AI voice agents for real estate teams: answer property enquiries, qualify by location, budget and timeline, and book site visits. Designed for Indian businesses.",
    eyebrow: "Industries / Real estate",
    h1: "Qualify the enquiry before the site visit.",
    intro:
      "Property calls arrive at odd hours and often lack the details an advisor needs. A voice agent captures the requirement, answers approved project questions and books the visit when the fit is clear.",
    visual: "real-estate",
    problemTitle: "Every enquiry sounds urgent until you qualify it.",
    problemCopy:
      "Advisors spend time calling back numbers that are not ready, looking in the wrong location or outside the budget. The agent asks the same useful questions every time and gives the team a cleaner starting point.",
    problemPoints: [
      "Enquiries arrive without budget or location context.",
      "Site visits are booked without qualification.",
      "After-hours interest is lost to voicemail.",
      "Follow-up depends on individual advisor habits.",
    ],
    solutionTitle: "A consistent first conversation.",
    solutionCopy:
      "The agent captures the property type, location, budget and timeline, shares only approved project information and routes the enquiry to the right advisor or calendar.",
    capabilityTitle: "Real estate capabilities",
    capabilities: [
      { title: "Property enquiry capture", copy: "Understand what the caller is looking for and record it in a structured summary." },
      { title: "Qualification questions", copy: "Ask location, budget, timeline and decision-stage questions approved by your team." },
      { title: "Site-visit booking", copy: "Offer available slots and confirm the visit within the advisor's calendar rules." },
      { title: "Project information", copy: "Share approved details about projects, amenities, locations and documentation." },
      { title: "Advisor routing", copy: "Send the enquiry to the right person based on project or location." },
      { title: "Follow-up", copy: "Call back missed enquiries and confirm upcoming site visits where consent allows." },
    ],
    scenariosTitle: "Real estate call examples",
    scenarios: [
      { title: "A buyer asks about a project", lines: ["Agent asks for location, budget and timeline.", "Approved project details are shared.", "A site visit is offered if the requirement fits."] },
      { title: "An investor calls after hours", lines: ["Caller asks about rental yield.", "Agent shares only approved information.", "The enquiry is routed to an advisor with context."] },
      { title: "A site visit needs rescheduling", lines: ["Caller cannot make the booked time.", "Agent offers the next available slots.", "The advisor's calendar is updated."] },
    ],
    integrationCopy:
      "Real estate deployments can connect to CRM, calendars, telephony and messaging. Project inventory and pricing information must be approved and maintained by your team before the agent can share it.",
    faq: [
      ...commonFaq,
      { q: "Can the agent share live pricing and availability?", a: "Only when the source data is approved and connected. Otherwise it captures the requirement and routes the caller to an advisor." },
      { q: "Can it book site visits?", a: "Yes, where advisor calendars and visit rules are available. The agent confirms the slot and sends the details through the configured channel." },
    ],
    related: [
      { label: "AI voice agents", href: "/ai-voice-agents" },
      { label: "Integrations", href: "/integrations" },
      { label: "Book a demo", href: "/book-a-demo" },
    ],
  },
  education: {
    slug: "education",
    metaTitle: "AI Voice Agent for Education and Coaching Institutes | Meninges Labs",
    metaDescription:
      "AI voice agents for education and coaching institutes: answer admissions and course enquiries, capture student details and book counselling slots. Built for India.",
    eyebrow: "Industries / Education",
    h1: "Answer every admissions enquiry, even in peak season.",
    intro:
      "Admissions teams receive the same course, eligibility and fee questions while counselling students. A voice agent handles the first conversation and books the right slot for the team.",
    visual: "education",
    problemTitle: "Peak season exposes every gap in the enquiry desk.",
    problemCopy:
      "Calls arrive faster than counsellors can answer, and parents expect a clear response. The agent gives consistent approved information, captures the student's context and routes serious enquiries to admissions.",
    problemPoints: [
      "Repeated course and eligibility questions.",
      "Counselling slots booked without basic qualification.",
      "Calls missed during classes and events.",
      "Follow-up left to individual counsellors.",
    ],
    solutionTitle: "A consistent admissions front door.",
    solutionCopy:
      "The agent answers approved course questions, captures the student's background and interest, and books a counselling slot with the right team.",
    capabilityTitle: "Education capabilities",
    capabilities: [
      { title: "Course enquiries", copy: "Share approved information about programmes, duration, eligibility and admission steps." },
      { title: "Student capture", copy: "Record name, contact, course interest and current stage in a structured summary." },
      { title: "Counselling slots", copy: "Book a call or campus visit with the admissions team using available slots." },
      { title: "Parent and student calls", copy: "Handle both audiences with clear, approved language." },
      { title: "Seasonal overflow", copy: "Absorb peak call volume without adding a temporary phone desk." },
      { title: "Follow-up", copy: "Call back missed enquiries and confirm counselling appointments." },
    ],
    scenariosTitle: "Education call examples",
    scenarios: [
      { title: "A parent asks about a programme", lines: ["Agent shares approved course and eligibility information.", "The parent's interest and timeline are captured.", "A counselling slot is offered."] },
      { title: "A student calls during exams", lines: ["Caller asks about admission deadlines.", "Agent shares the approved dates.", "The call is routed to admissions for an exception."] },
      { title: "A missed enquiry is followed up", lines: ["A call was missed during a campus event.", "The agent calls back within the approved window.", "The outcome is logged for the counsellor."] },
    ],
    integrationCopy:
      "Education deployments can connect to admission CRMs, calendars, telephony and messaging. Course and fee details must be approved and maintained by the institution.",
    faq: [
      ...commonFaq,
      { q: "Can it handle multiple courses and campuses?", a: "Yes, where the approved content and routing rules are available. The agent can distinguish programmes and send the enquiry to the right admissions team." },
      { q: "Can parents speak to a person?", a: "Yes. The agent can transfer or create a callback according to the institution's escalation rules." },
    ],
    related: [
      { label: "AI voice agents", href: "/ai-voice-agents" },
      { label: "Languages", href: "/languages" },
      { label: "Book a demo", href: "/book-a-demo" },
    ],
  },
  hospitality: {
    slug: "hospitality",
    metaTitle: "AI Voice Receptionist for Hotels and Hospitality | Meninges Labs",
    metaDescription:
      "AI voice receptionists for hotels, resorts and hospitality businesses: reservations, event enquiries and guest questions, including after-hours calls. Built for India.",
    eyebrow: "Industries / Hospitality",
    h1: "A warm welcome, even when the desk is busy.",
    intro:
      "Guests call about rooms, events, directions and services at every hour. A voice agent answers the routine questions, captures reservation details and routes the rest to your team.",
    visual: "hospitality",
    problemTitle: "The desk cannot always pick up.",
    problemCopy:
      "Check-in, checkout and guest requests compete with incoming calls. The agent keeps the line open, shares approved information and makes sure a reservation or event enquiry is not lost.",
    problemPoints: [
      "Reservation calls queue during peak check-in.",
      "Event enquiries need details before a callback.",
      "After-hours calls go to voicemail.",
      "Repeated directions and policy questions.",
    ],
    solutionTitle: "Helpful before anyone reaches the desk.",
    solutionCopy:
      "The agent answers approved questions, captures reservation and event requirements, and routes the conversation to the right team with context.",
    capabilityTitle: "Hospitality capabilities",
    capabilities: [
      { title: "Reservation enquiries", copy: "Capture dates, guests, room preference and contact details for the reservations team." },
      { title: "Event enquiries", copy: "Record event type, date, guest count and requirements before a callback." },
      { title: "Guest information", copy: "Share approved information about check-in, amenities, directions and policies." },
      { title: "After-hours answering", copy: "Keep a helpful line open when the front desk is closed." },
      { title: "Routing", copy: "Send reservations, events and guest requests to the right team." },
      { title: "Follow-up", copy: "Confirm enquiries and call back missed requests within approved hours." },
    ],
    scenariosTitle: "Hospitality call examples",
    scenarios: [
      { title: "A reservation enquiry", lines: ["Caller asks for a room next weekend.", "Agent captures dates, guests and preferences.", "The reservations team receives a complete request."] },
      { title: "An event enquiry", lines: ["Caller asks about a small wedding.", "Agent captures date, guest count and requirements.", "The events team receives the brief and a callback time."] },
      { title: "A late-night question", lines: ["Caller asks about check-in time.", "Agent shares the approved policy.", "A request outside scope is routed to the duty team."] },
    ],
    integrationCopy:
      "Hospitality deployments can connect to reservation systems, calendars, telephony and messaging. Live room availability is shared only when the source system is connected and approved.",
    faq: [
      ...commonFaq,
      { q: "Can it check live room availability?", a: "Only when the reservation system is connected and the rules are approved. Otherwise the agent captures the request for the reservations team." },
      { q: "Can it handle event enquiries?", a: "Yes. It captures the event type, date, guest count and requirements, then routes the enquiry to the events team." },
    ],
    related: [
      { label: "Voice receptionists", href: "/voice-receptionists" },
      { label: "Integrations", href: "/integrations" },
      { label: "Book a demo", href: "/book-a-demo" },
    ],
  },
  integrations: {
    slug: "integrations",
    metaTitle: "Voice AI Integrations: Calendar, CRM and Telephony | Meninges Labs",
    metaDescription:
      "Connect an AI voice agent to your calendar, CRM, helpdesk and telephony. Meninges Labs scopes integrations around the systems your business already uses.",
    eyebrow: "Integrations",
    h1: "Connect voice AI to the tools your team already uses.",
    intro:
      "An agent is only useful when the conversation reaches the right system. We map the call flow, confirm what can connect and keep custom work clearly scoped.",
    visual: "integrations",
    problemTitle: "A good conversation should not end in a scribbled note.",
    problemCopy:
      "If the booking never reaches the calendar, the lead never reaches the CRM or the request never reaches the helpdesk, the agent has only moved the manual work. Integration is part of the design.",
    problemPoints: [
      "Bookings need to land in the right calendar.",
      "Leads need structured fields, not free text.",
      "Support calls need a ticket or callback task.",
      "Telephony rules determine what is possible.",
    ],
    solutionTitle: "Map the handoff before choosing the tool.",
    solutionCopy:
      "We start with the systems you already use, the data each one needs and the person who acts on it. Then we confirm which connections are standard, which need configuration and which are custom.",
    capabilityTitle: "Common connection points",
    capabilities: [
      { title: "Telephony", copy: "Inbound numbers, call routing, transfers and provider-specific call handling." },
      { title: "Calendars", copy: "Availability checks, booking, rescheduling and confirmations within your rules." },
      { title: "CRM", copy: "Lead and contact records, structured fields, notes and routing to the right owner." },
      { title: "Helpdesk", copy: "Ticket creation, callbacks and escalation when a request needs a person." },
      { title: "Messaging", copy: "WhatsApp or SMS confirmations and follow-up where the channel is approved." },
      { title: "Custom APIs", copy: "Scoped connections to internal systems when a standard integration is not enough." },
    ],
    scenariosTitle: "What a connected call can leave behind",
    scenarios: [
      { title: "A booking that reaches the calendar", lines: ["The agent checks availability.", "The slot is confirmed.", "The team sees the appointment in the same calendar."] },
      { title: "A lead that reaches the CRM", lines: ["The agent captures the requirement.", "Structured fields are written to the record.", "The right owner receives the follow-up."] },
      { title: "A support call that becomes a ticket", lines: ["The agent identifies the request.", "A ticket or callback is created.", "The team receives the context."] },
    ],
    integrationCopy:
      "Standard connections and custom work are confirmed during discovery. We do not claim an integration is available until the provider, permissions and call flow have been tested.",
    faq: [
      { q: "Which CRMs can you connect?", a: "It depends on the CRM's API, permissions and the data model. We confirm the specific connection during discovery rather than promising a universal integration." },
      { q: "Can you work with our existing phone number?", a: "Often, but it depends on the telephony provider and how the number is configured. We review the setup before proposing a call flow." },
      { q: "Do you build custom integrations?", a: "Yes, when a standard connection is not enough. Custom work is scoped separately with clear requirements and testing." },
    ],
    related: [
      { label: "AI voice agents", href: "/ai-voice-agents" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Book a demo", href: "/book-a-demo" },
    ],
  },
};

export const homeFaq = [
  {
    q: "What does Meninges Labs do?",
    a: "Meninges Labs builds multilingual AI voice receptionists and voice agents for businesses in India. The agents answer calls, handle routine enquiries, book appointments, qualify leads and route complex requests to a team.",
  },
  {
    q: "Is this a general software agency?",
    a: "No. Our public work is focused on voice AI for business conversations. We do not present website development, performance marketing or generic software services as our positioning.",
  },
  {
    q: "Which languages can the voice agent speak?",
    a: "We design for English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi and Bengali. The exact languages available in a deployment depend on the voice model and telephony configuration, and are confirmed before go-live.",
  },
  {
    q: "Can it book appointments?",
    a: "Yes, where calendar access and booking rules are available. The agent can check availability, book, reschedule or cancel within the limits your team sets.",
  },
  {
    q: "Does it work after hours?",
    a: "An agent can answer outside normal working hours, subject to your deployment, telephony and escalation setup. It can capture requests and set expectations for the next working window.",
  },
  {
    q: "How do we start?",
    a: "Book a demo or send a short brief. We review the call flow, systems, languages and volume, then propose a scoped pilot with clear success measures.",
  },
];

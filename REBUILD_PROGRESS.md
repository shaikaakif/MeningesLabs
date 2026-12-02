# Meninges Labs rebuild progress

## Current direction
Meninges Labs is positioned as an India-focused B2B multilingual AI voice receptionist and voice-agent company. Public agency services, public pricing and the old digital-engineering positioning have been removed.

## Status
- [x] Repository and brand assets audited
- [x] Graphify project graph generated; Ponytail active in full mode
- [x] Brand film and poster located and reviewed
- [x] Voice-AI content model and shared design system
- [x] Voice-AI homepage and interactive components
- [x] Navigation, footer, metadata, schema, sitemap and redirects
- [x] Product, industry, language, integration, process, about, contact and demo pages
- [x] Responsive/browser QA
- [x] Typecheck and production build
- [x] Commit and push branch (no Vercel deploy)

## Pages
- `/` voice-AI homepage
- `/voice-receptionists`, `/ai-voice-agents`
- `/industries`, `/industries/healthcare`, `/industries/real-estate`, `/industries/education`, `/industries/hospitality`
- `/languages`, `/integrations`, `/how-it-works`
- `/about`, `/contact`, `/book-a-demo`, `/hyderabad`
- `/not-found`

Old agency URLs permanently redirect to the closest voice-AI page. `/brand-assets` redirects to `/about`.

## Decisions
- Public contact: info@meningeslabs.com, WhatsApp +91 9396312932, telephone 080 6426 4953.
- Udyam wording: “Udyam Registered MSME | Government of India – Ministry of MSME”. Registration number UDYAM-TS-02-0398575.
- Public address is not displayed because customer-facing eligibility is unconfirmed; Hyderabad/Telangana and India-wide service area are shown instead.
- No pricing, fake metrics, testimonials, client logos or unverified language claims.
- Demo form composes a WhatsApp message and provides an email fallback; no data is stored on the site.
- The existing brand film is not used because it presents the retired digital-agency positioning. The new homepage uses a product-style illustrative call interface instead.

## Design system
Warm cream and white surfaces, charcoal type, editorial serif headings, Geist body/UI, Geist Mono labels and orange accents with forest and navy contrast sections. Tokens live in `app/globals.css`; the voice-site layer is `app/voice.css`. All interactive demonstrations are labelled illustrative.

## Changed files
See `git diff` on branch `redesign-v2`.

## Tests
- `npx tsc --noEmit` passed.
- `npm run build` passed.
- Puppeteer QA: 15 routes desktop 1440×900 and 5 routes mobile 390×844 returned 200, no horizontal overflow, no console/page errors.
- 12 legacy redirects resolve correctly.
- Desktop solutions menu and mobile menu open with expected links.
- Demo form: required-field validation, submission status, WhatsApp message and email fallback verified.
- axe-core with reduced motion: no detected accessibility violations on `/`, `/book-a-demo`, `/contact`, `/languages`, `/about`, `/industries/healthcare`.
- Reduced-motion and full-page layout checks completed.

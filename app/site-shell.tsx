"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { company, industryLinks, solutionLinks, whatsappLink } from "./voice-content";
import { Icon } from "./icons";

const nav = [
  { href: "/languages", label: "Languages" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/integrations", label: "Integrations" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

type Dropdown = "solutions" | "industries" | null;

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [dropdown, setDropdown] = useState<Dropdown>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDropdown(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!dropdown) return;
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setDropdown(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdown(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdown]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuButton.current?.focus();
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="ml-header">
        <div className="ml-wrap ml-header-inner">
          <Link className="ml-brand" href="/" aria-label="Meninges Labs home">
            <img src="/brand-assets/logos/meninges-labs-lockup-ink.png" alt="Meninges Labs" width="1600" height="217" />
          </Link>

          <nav className="ml-nav" aria-label="Primary" ref={navRef}>
            <div className="ml-nav-drop">
              <button
                type="button"
                className={`ml-nav-link ${dropdown === "solutions" || pathname === "/voice-receptionists" || pathname === "/ai-voice-agents" ? "is-active" : ""}`}
                aria-expanded={dropdown === "solutions"}
                aria-controls="solutions-menu"
                onClick={() => setDropdown((value) => (value === "solutions" ? null : "solutions"))}
              >
                Voice solutions <Icon name="chevron-down" size={13} />
              </button>
              <AnimatePresence>
                {dropdown === "solutions" ? (
                  <motion.div
                    id="solutions-menu"
                    className="ml-dropdown is-wide"
                    initial={reduced ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <p className="ml-dropdown-label">What the agent can do</p>
                    <div className="ml-dropdown-grid">
                      {solutionLinks.map((item, index) => (
                        <Link href={item.href} key={item.href} onClick={() => setDropdown(null)}>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          <b>{item.label}</b>
                          <small>{item.note}</small>
                        </Link>
                      ))}
                    </div>
                    <div className="ml-dropdown-foot">
                      <Link href="/voice-receptionists" onClick={() => setDropdown(null)}>Voice receptionists <Icon name="arrow-up-right" size={14} /></Link>
                      <Link href="/ai-voice-agents" onClick={() => setDropdown(null)}>All voice agent capabilities <Icon name="arrow-up-right" size={14} /></Link>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <div className="ml-nav-drop">
              <button
                type="button"
                className={`ml-nav-link ${dropdown === "industries" || pathname.startsWith("/industries") ? "is-active" : ""}`}
                aria-expanded={dropdown === "industries"}
                aria-controls="industries-menu"
                onClick={() => setDropdown((value) => (value === "industries" ? null : "industries"))}
              >
                Industries <Icon name="chevron-down" size={13} />
              </button>
              <AnimatePresence>
                {dropdown === "industries" ? (
                  <motion.div
                    id="industries-menu"
                    className="ml-dropdown"
                    initial={reduced ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <p className="ml-dropdown-label">Industry call flows</p>
                    {industryLinks.map((item) => (
                      <Link href={item.href} key={item.href} onClick={() => setDropdown(null)}>
                        <b>{item.label}</b>
                        <small>{item.note}</small>
                      </Link>
                    ))}
                    <div className="ml-dropdown-foot">
                      <Link href="/industries" onClick={() => setDropdown(null)}>All industries <Icon name="arrow-up-right" size={14} /></Link>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {nav.map((item) => (
              <Link className={`ml-nav-link ${pathname === item.href ? "is-active" : ""}`} href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-header-actions">
            <Link className="ml-btn ml-btn-primary ml-header-cta" href="/book-a-demo">
              Book a demo <Icon name="arrow-up-right" size={15} />
            </Link>
            <button
              ref={menuButton}
              type="button"
              className="ml-menu-button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" size={18} /> Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="ml-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Meninges Labs navigation"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onKeyDown={(event) => {
              if (event.key === "Escape") closeMenu();
              if (event.key !== "Tab") return;
              const items = [...event.currentTarget.querySelectorAll<HTMLElement>("a,button")];
              const first = items[0];
              const last = items[items.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
              }
            }}
          >
            <div className="ml-wrap ml-mobile-top">
              <Link href="/" onClick={closeMenu} aria-label="Meninges Labs home">
                <img src="/brand-assets/logos/meninges-labs-lockup-white.png" alt="Meninges Labs" width="1600" height="217" />
              </Link>
              <button type="button" onClick={closeMenu} autoFocus>Close <Icon name="close" size={18} /></button>
            </div>

            <div className="ml-wrap ml-mobile-body">
              <div className="ml-mobile-group">
                <p>Voice solutions</p>
                {solutionLinks.slice(0, 2).map((item) => (
                  <Link href={item.href} key={item.href} onClick={closeMenu}>
                    <span>{item.label}</span><small>{item.note}</small><Icon name="arrow-up-right" size={17} />
                  </Link>
                ))}
                <Link href="/ai-voice-agents#capabilities" onClick={closeMenu}><span>All capabilities</span><Icon name="arrow-up-right" size={17} /></Link>
              </div>
              <div className="ml-mobile-group">
                <p>Industries</p>
                {industryLinks.map((item) => (
                  <Link href={item.href} key={item.href} onClick={closeMenu}>
                    <span>{item.label}</span><Icon name="arrow-up-right" size={17} />
                  </Link>
                ))}
              </div>
              <div className="ml-mobile-group">
                <p>Company</p>
                {nav.map((item) => (
                  <Link href={item.href} key={item.href} onClick={closeMenu}>
                    <span>{item.label}</span><Icon name="arrow-up-right" size={17} />
                  </Link>
                ))}
                <Link href="/contact" onClick={closeMenu}><span>Contact</span><Icon name="arrow-up-right" size={17} /></Link>
              </div>
            </div>

            <div className="ml-wrap ml-mobile-foot">
              <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp {company.whatsapp}</a>
              <a href={company.emailHref}>{company.email}</a>
              <Link className="ml-btn ml-btn-light" href="/book-a-demo" onClick={closeMenu}>Book a demo <Icon name="arrow-up-right" size={16} /></Link>
              <small>{company.udyamLine}</small>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {children}

      <footer className="ml-footer">
        <div className="ml-wrap ml-footer-top">
          <div className="ml-footer-brand">
            <img src="/brand-assets/logos/meninges-labs-lockup-tagline-white.png" alt="Meninges Labs — Every business conversation deserves an intelligent answer." width="1800" height="263" loading="lazy" />
            <p>
              India-focused AI voice receptionists and voice agents for businesses. Answer calls, manage enquiries and
              keep conversations moving.
            </p>
            <span><Icon name="pin" size={14} /> {company.location} · Serving businesses across India</span>
          </div>

          <div className="ml-footer-col">
            <p>Voice solutions</p>
            <Link href="/voice-receptionists">Voice receptionists</Link>
            <Link href="/ai-voice-agents">AI voice agents</Link>
            <Link href="/languages">Languages</Link>
            <Link href="/integrations">Integrations</Link>
          </div>

          <div className="ml-footer-col">
            <p>Industries</p>
            {industryLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
            <Link href="/industries">All industries</Link>
          </div>

          <div className="ml-footer-col">
            <p>Company</p>
            <Link href="/about">About</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/book-a-demo">Book a demo</Link>
          </div>

          <div className="ml-footer-col ml-footer-contact">
            <p>Start a conversation</p>
            <a href={company.emailHref}>{company.email}</a>
            <a href={company.phoneHref}>{company.phone}</a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp {company.whatsapp}</a>
            <span className="ml-footer-udyam">{company.udyamLine}<br /><code>{company.udyam}</code></span>
          </div>
        </div>

        <div className="ml-wrap ml-footer-bottom">
          <span>© {new Date().getFullYear()} Meninges Labs</span>
          <span>Every business conversation deserves an intelligent answer.</span>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

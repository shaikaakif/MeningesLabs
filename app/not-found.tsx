import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "./icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="ml-page-hero">
      <div className="ml-wrap">
        <div className="ml-page-grid">
          <div className="ml-page-copy">
            <p className="ml-kicker">Error 404</p>
            <h1 className="ml-display">
              This line is not <em>connected.</em>
            </h1>
            <p className="ml-lede">
              The address may have changed, or the link may be incomplete. The useful routes are still close by.
            </p>
            <div className="ml-page-actions">
              <Link className="ml-btn ml-btn-primary" href="/">
                Back to home <Icon name="arrow-right" size={16} />
              </Link>
              <Link className="ml-btn ml-btn-ghost" href="/voice-receptionists">
                Explore voice solutions <Icon name="arrow-up-right" size={16} />
              </Link>
            </div>
            <p className="ml-hero-trust">
              <Link href="/contact">Contact</Link>
              <span aria-hidden="true">/</span>
              <Link href="/about">About</Link>
              <span aria-hidden="true">/</span>
              <Link href="/languages">Languages</Link>
              <span aria-hidden="true">/</span>
              <Link href="/how-it-works">How it works</Link>
            </p>
          </div>
          <div className="ml-page-visual">
            <div className="ml-panel-label">
              <span><i aria-hidden="true" /> Route check</span>
              <small>404</small>
            </div>
            <div className="ml-missed">
              <div className="ml-missed-top">
                <span>Requested page</span>
                <small>Not found</small>
              </div>
              <div className="ml-missed-row">
                <span className="ml-missed-time">01</span>
                <span><b>Address not recognised</b><small>The page may have moved.</small></span>
                <Icon name="search" size={15} />
              </div>
              <div className="ml-missed-row">
                <span className="ml-missed-time">02</span>
                <span><b>Start from a known route</b><small>Home, voice solutions or contact.</small></span>
                <Icon name="check" size={15} />
              </div>
              <div className="ml-missed-foot">
                <span><b>Nothing is broken</b> behind this page</span>
                <span>Try again from home</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";
import { FeatureIcons } from "../../components/site/FeatureIcons";
import { TrackingPanel } from "../../components/site/TrackingPanel";
import { SOLUTION_LINKS } from "../../lib/site-content";

export const metadata = { title: "Home" };

export default function HomePage() {
  return (
    <>
      <section className="df-hero" style={{ backgroundImage: "url(/site/hero-home.jpg)" }}>
        <div className="df-deliver">DELIVER</div>
      </section>
      <div className="df-hexes">
        <Link href="/rate" className="df-hex">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 16l6-8 4 5 6-9" />
            <path d="M14 4h6v6" />
          </svg>
          <span>Rate + Ship</span>
        </Link>
        <a href="#track" className="df-hex active">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6" />
            <path d="M20 20l-3.2-3.2" />
          </svg>
          <span>Track</span>
        </a>
        <Link href="/service-map" className="df-hex">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.2" />
          </svg>
          <span>Service Map</span>
        </Link>
      </div>
      <div id="track">
        <TrackingPanel />
      </div>
      <p className="df-quick">
        Same or next day delivery with live-tracking for:{" "}
        {SOLUTION_LINKS.map((link, index) => (
          <span key={link.href}>
            {index > 0 ? " • " : null}
            <Link href={link.href}>{link.label}</Link>
          </span>
        ))}
      </p>
      <section className="df-band">
        <h2>
          <span>SAME</span> and <span>NEXT-DAY</span> deliveries
        </h2>
        <p className="df-kicker">Save $ • Faster • Easier</p>
        <p>
          Delivery Force has provided final-mile delivery in the U.S. Northwest since 2016 and is offering
          updated rates. <Link href="/rate">Find my rate now</Link>
        </p>
        <FeatureIcons />
      </section>
      <section className="df-split">
        <div>
          <h2>
            Helping E-Commerce <span>DELIVER</span>
          </h2>
          <p>
            Partner with Delivery Force before peak season so residential and e-commerce parcels are picked
            up and delivered on time, with fewer fees.
          </p>
          <p>
            Track shipment status and notify customers with automated SMS when their delivery is next on
            the route.
          </p>
          <Link href="/ecommerce" className="df-text-link">
            Let&apos;s Get Started
          </Link>
        </div>
        <img src="/site/delivery-door.jpg" alt="Courier handing a package to a customer at the door" />
      </section>
    </>
  );
}

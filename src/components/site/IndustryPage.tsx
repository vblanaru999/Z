import Link from "next/link";
import { INDUSTRY_PAGES, type IndustryPage as Industry } from "../../lib/site-content";
import { ComparisonTable } from "./ComparisonTable";
import { FeatureIcons } from "./FeatureIcons";
import { SavingsBoard } from "./SavingsBoard";
import { SignUpForm } from "./SignUpForm";

const SHORT_FEATURES = [
  { title: "Courier Pro Unlimited", text: "A trained and uniformed professional will deliver your package with care." },
  { title: "No Peak Surcharge", text: "Published rates stay easy to read, without a peak-season add-on." },
  { title: "Visual Picture POD", text: "GPS tracking, text notifications, and a photo at the door are included." },
];

export function IndustryPage({ page }: { page: Industry }) {
  const [before, after] = page.heading.split(page.accent);

  return (
    <>
      <section className="df-hero" style={{ backgroundImage: `url(${page.hero})` }}>
        <div className="df-deliver">DELIVER</div>
      </section>
      <section className="df-section df-center">
        <div className="df-wrap">
          <h1 className="df-page-title">
            {before}
            <span>{page.accent}</span>
            {after}
          </h1>
          <p>{page.lede}</p>
          <div className="df-actions">
            <Link href="/contact-us" className="df-btn">
              Get Started Now
            </Link>
            <Link href="/savings-calculator" className="df-btn">
              Savings Calculator
            </Link>
            <Link href="/big-shipping-advantages" className="df-btn">
              Compare Shippers
            </Link>
          </div>
          <FeatureIcons items={SHORT_FEATURES} />
        </div>
      </section>
      <section className="df-section gray">
        <div className="df-wrap">
          <h2 className="df-help-title">
            <span>Logistics Practices</span> To Help You
          </h2>
          <div className="df-split df-signup-split">
            <div>
              {page.slug === "ecommerce" ? (
                <>
                  <p>
                    From Shipment to next delivery up, to package delivered with{" "}
                    <em>picture proof of delivery</em>, your customers will know where their Parcel is at
                    from start to finish. And all the information will be available to you via Integration.
                  </p>
                  <p>
                    We have the <em>expertise</em> and <em>capacity</em> to handle your Peak Season
                    shipments and with <em>NO Peak Surcharges!</em> Don’t be stranded without delivery
                    options this peak season.
                  </p>
                </>
              ) : (
                page.practices.map((text) => <p key={text}>{text}</p>)
              )}
              <h3>Sign Up Process:</h3>
              <ul>
                <li>Sign up</li>
                <li>Tell us your goals, wants, and needs</li>
                <li>Educate us on your customers’ needs</li>
                <li>Point out specifics about what you want from us</li>
                <li>Set your desired start date</li>
              </ul>
              <div className="df-pair-btns">
                <Link href="/savings-calculator">Savings Calculator</Link>
                <Link href="/big-shipping-advantages">Compare Shippers</Link>
              </div>
            </div>
            <div className="df-signup-side">
              <img src="/site/logo.png" alt="Delivery Force" />
              <p>Get set up now, before the season starts, so your peak packages get delivered on time.</p>
              <SignUpForm />
            </div>
          </div>
        </div>
      </section>
      <ComparisonTable />
      <SavingsBoard />
      <section className="df-banner-photo" style={{ backgroundImage: "url(/site/fleet-dusk.jpg)" }}>
        <div className="df-deliver">DELIVER</div>
      </section>
    </>
  );
}

export function industryBySlug(slug: string) {
  return INDUSTRY_PAGES.find((page) => page.slug === slug);
}

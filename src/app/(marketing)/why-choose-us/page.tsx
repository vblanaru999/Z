import Link from "next/link";
import { ComparisonTable } from "../../../components/site/ComparisonTable";
import { SavingsBoard } from "../../../components/site/SavingsBoard";
import { SignUpForm } from "../../../components/site/SignUpForm";

export const metadata = { title: "What We Do" };

export default function WhyChooseUsPage() {
  return (
    <>
      <section className="df-section df-center">
        <div className="df-wrap">
          <h1 className="df-page-title">
            We Will Proudly <span>Deliver</span> For You
          </h1>
          <p>
            Shippers can save time and money with a dedicated Delivery Force service that is built around
            quality, flexibility, and the customer’s own delivery rules.
          </p>
          <div className="df-actions">
            <Link href="/contact-us" className="df-btn">
              Dedicated Delivery Program
            </Link>
            <Link href="/services" className="df-btn">
              Outsource Your Fleet Program
            </Link>
          </div>
          <p className="df-quote">
            Let us help you cover unplanned sick calls, breakdowns, vacation coverage, turnover, and peak
            season.
          </p>
        </div>
      </section>
      <section className="df-banner-photo" style={{ backgroundImage: "url(/site/vans-street.jpg)" }} />
      <section className="df-section">
        <div className="df-wrap">
          <h2>
            Logistics Practices <span>That Will Free You</span>
          </h2>
          <p>
            If you need specific delivery times, a set stop order, or special handling, the route can be
            built to those instructions. If the goal is the most efficient path, the route can be optimized
            for that instead.
          </p>
          <p>
            Next-day residential delivery can stay separate from other shippers’ parcels. Same-day
            e-commerce work can run as its own local pickup and delivery route. Half-day, full-day, and
            custom routes are available.
          </p>
          <blockquote className="df-quote">
            Effective last-mile logistics is more than a timely drop-off. Every action on the route reflects
            on the shipper’s brand.
            <br />– Bogdan Momotyuk, CEO
          </blockquote>
        </div>
      </section>
      <section className="df-section gray">
        <div className="df-wrap df-center">
          <h2>
            Last Mile That <span>Works For You</span>
          </h2>
          <p>
            Happiness guaranteed: if the service is not a fit and you want your own employee driver again,
            Delivery Force will pay the cost of hiring that next driver.
          </p>
          <div className="df-features three">
            <article className="df-feature">
              <h3>Unlimited Fleet</h3>
              <p>A maintained fleet sized for the stops on your route.</p>
            </article>
            <article className="df-feature">
              <h3>Easy Set-up</h3>
              <p>The team handles the setup so you can stay on the rest of the business.</p>
            </article>
            <article className="df-feature">
              <h3>Your Brand</h3>
              <p>Packages go out in the style you want, so the delivery supports the brand.</p>
            </article>
          </div>
        </div>
      </section>
      <ComparisonTable />
      <SavingsBoard />
      <section className="df-orange-band">
        <h1>S.T.E.P.S TO SUCCESS</h1>
      </section>
      <section className="df-section">
        <div className="df-wrap df-split" style={{ padding: 0 }}>
          <div>
            <h2>Sign Up Process</h2>
            <ol>
              <li>Sign up</li>
              <li>Tell us your goals, wants, and needs</li>
              <li>Educate us on your customers’ needs</li>
              <li>Point out specifics about what you want from us</li>
              <li>Set your desired start date</li>
            </ol>
          </div>
          <SignUpForm />
        </div>
      </section>
    </>
  );
}

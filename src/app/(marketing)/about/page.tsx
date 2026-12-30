import Link from "next/link";
import { NEWS_POSTS } from "../../../lib/site-content";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="df-hero about df-about-hero" style={{ backgroundImage: "url(/site/van-city.jpg)" }}>
        <div className="df-hero-copy">
          <div>
            <strong>
              DELIVERY <span style={{ color: "#ff8624" }}>FORCE</span>
            </strong>
            <span>Last mile delivery for Northwest shippers</span>
          </div>
        </div>
        <div className="df-script">Reliable Delivery Solution for Everyone!</div>
      </section>
      <section className="df-section df-center">
        <div className="df-wrap">
          <h1 className="df-page-title">MISSION STATEMENT</h1>
          <p>
            The mission is to be a first choice for delivery by improving the work every day. That includes
            the success of the people who drive the routes.
          </p>
          <p>
            <strong>Our promise is to deliver excellence, one package at a time.</strong>
          </p>
        </div>
      </section>
      <section className="df-stats">
        <div>
          <strong>1,000,000</strong>
          Packages delivered every month
        </div>
        <div>
          <strong>100+</strong>
          Vehicles out for delivery every day
        </div>
        <div>
          <strong>15,000+</strong>
          Miles covered by drivers every day
        </div>
      </section>
      <section className="df-section df-center">
        <div className="df-deliver" style={{ WebkitTextStroke: "2px #ff8624", fontSize: "4rem" }}>
          DELIVER
        </div>
        <div className="df-features three">
          <article className="df-feature">
            <h3>Innovation</h3>
            <p>The team looks for practical ways to move a customer’s business forward.</p>
          </article>
          <article className="df-feature">
            <h3>Laser Focus</h3>
            <p>Each project gets a clear owner and a finish line.</p>
          </article>
          <article className="df-feature">
            <h3>Built to Grow</h3>
            <p>A new location or more fleet can be added as the customer grows.</p>
          </article>
        </div>
        <p>
          Delivery Force is a family owned business. Leadership cares about family, employees, and
          customers, and the work is built around lasting delivery relationships.
        </p>
      </section>
      <section className="df-section gray">
        <div className="df-wrap df-split" style={{ padding: 0 }}>
          <div>
            <h2>TEAM DELIVERY</h2>
            <p>
              Drivers who want hard work, career growth, and a team that shows up for each other may find a
              fit here.
            </p>
            <ul>
              <li>Positive environment</li>
              <li>Opportunities for growth</li>
              <li>Support from all levels</li>
              <li>Flexibility in scheduling</li>
              <li>Very good pay from the start</li>
            </ul>
            <Link href="/apply" className="df-btn">
              Become a Driver
            </Link>
          </div>
          <img src="/site/driver-portrait.jpg" alt="Delivery driver standing beside a van" />
        </div>
      </section>
      <section className="df-section">
        <div className="df-wrap">
          <h2>A more compassionate corporate culture</h2>
          <p>
            The work includes safe, well-paying routes for drivers, not only the delivery promise made to
            customers.
          </p>
          <h2>Trusted by local businesses</h2>
          <p>
            Delivery Force serves local shippers and has worked as a last-mile partner in the Northwest.
            Customers rely on the team to represent their business at the door.
          </p>
          <h2>Raising the bar for reliability</h2>
          <p>
            Drivers, leaders, and route planners work to find hidden capacity, tighten routes, lower
            transportation cost, and improve the customer’s delivery experience.
          </p>
        </div>
      </section>
      <section className="df-section gray">
        <div className="df-wrap">
          <h2>What drivers are saying</h2>
          <div className="df-features three">
            <blockquote className="df-quote">
              “Working at Delivery Force makes me feel like I’m my own boss, and people are friendly.”
              <br />— Maaoud
            </blockquote>
            <blockquote className="df-quote">
              “Doing the right thing matters here. Hard work and efficiency are appreciated.”
              <br />— Lulian
            </blockquote>
            <blockquote className="df-quote">
              “I like the hours, the people, and the wages. It’s a great company to work for.”
              <br />— Andre’
            </blockquote>
          </div>
        </div>
      </section>
      <section className="df-section">
        <div className="df-wrap">
          <h2>Latest news</h2>
          <div className="df-features three">
            {NEWS_POSTS.slice(0, 3).map((post) => (
              <article key={post.slug}>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link href={`/news/${post.slug}`} className="df-btn">
                  Read More
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

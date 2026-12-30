import Link from "next/link";

export const metadata = { title: "Jobs" };

export default function JobsPage() {
  return (
    <section className="df-section df-center">
      <div className="df-wrap">
        <h1 className="df-page-title">
          Join the <span>team</span>
        </h1>
        <p>Delivery driver openings are listed on the careers page, with locations and the basic requirements.</p>
        <div className="df-actions">
          <Link href="/apply" className="df-btn">
            See driver openings
          </Link>
          <Link href="/about" className="df-btn">
            About the team
          </Link>
        </div>
      </div>
    </section>
  );
}

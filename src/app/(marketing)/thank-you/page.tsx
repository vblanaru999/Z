import Link from "next/link";

export const metadata = { title: "Thank you" };

export default function ThankYouPage() {
  return (
    <section className="df-section df-center">
      <div className="df-wrap">
        <h1 className="df-page-title">Thank you</h1>
        <p>The message stayed on this demo site. Call 253.399.3654 if you need the Seattle office.</p>
        <Link href="/" className="df-btn">
          Back to tracking
        </Link>
      </div>
    </section>
  );
}

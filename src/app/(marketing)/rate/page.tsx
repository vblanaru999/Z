import { SignUpForm } from "../../../components/site/SignUpForm";

export const metadata = { title: "Rate + Ship" };

export default function RatePage() {
  return (
    <section className="df-section">
      <div className="df-wrap">
        <h1 className="df-page-title">
          Rate + <span>Ship</span>
        </h1>
        <p>
          Tell us the pickup city, the daily volume, and whether the work is same-day or next-day. This demo
          form stays on the page. For a live quote, call 253.656.5787.
        </p>
        <SignUpForm />
      </div>
    </section>
  );
}

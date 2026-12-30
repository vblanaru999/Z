import Link from "next/link";
import "./site.css";

export default function NotFound() {
  return (
    <div className="df">
      <section className="df-section df-center">
        <h1 className="df-page-title">Page not found</h1>
        <p>That address is not on this site.</p>
        <Link href="/" className="df-btn">
          Back to tracking
        </Link>
      </section>
    </div>
  );
}

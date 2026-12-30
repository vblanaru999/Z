import { SERVICE_AREAS } from "../../../lib/site-content";

export const metadata = { title: "Service Map" };

export default function ServiceMapPage() {
  return (
    <section className="df-section">
      <div className="df-wrap df-center">
        <h1 className="df-page-title">
          Service <span>Map</span>
        </h1>
        <p>Same-day and next-day routes cover these Northwest markets. Ask the office about a specific ZIP code.</p>
        <div className="df-locations">
          {SERVICE_AREAS.map((area) => (
            <div key={area}>{area}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

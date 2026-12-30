import { ContactForm } from "../../../components/site/ContactForm";
import { COMPANY } from "../../../lib/site-content";

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <section className="df-hero" style={{ backgroundImage: "url(/site/vans-waterfront.jpg)", minHeight: 280 }}>
        <div className="df-deliver" style={{ fontSize: "5rem" }}>
          DELIVER
        </div>
      </section>
      <section className="df-section">
        <div className="df-wrap">
          <h1 className="df-page-title df-center">
            Contact <span>Us</span>
          </h1>
          <div className="df-split" style={{ padding: "28px 0 0" }}>
            <div>
              <p>
                Our team can be reached {COMPANY.hours}. For immediate assistance, please contact us at our
                Seattle office.
              </p>
              <p>{COMPANY.address}</p>
              <p>
                <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              </p>
              <p>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </p>
              <iframe
                className="df-map"
                title="Map of the Seattle office"
                loading="lazy"
                src="https://maps.google.com/maps?q=16400%20Southcenter%20Pkwy%20%23206%20Seattle%20WA%2098188&z=14&output=embed"
              />
            </div>
            <div className="df-panel">
              <h2>Contact Our Office</h2>
              <ContactForm tone="orange" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

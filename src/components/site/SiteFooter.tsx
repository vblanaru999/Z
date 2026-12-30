import { COMPANY } from "../../lib/site-content";
import { ContactForm } from "./ContactForm";

export function SiteFooter() {
  return (
    <>
      <section className="df-contact" id="contact">
        <h2>
          CONTACT <span>US</span>
        </h2>
        <div className="df-contact-grid">
          <div>
            <p>
              Our team can be reached {COMPANY.hours}. For immediate assistance, please contact us at our
              Seattle office.
            </p>
            <div className="df-fact">
              <i aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
              </i>
              <span>{COMPANY.address}</span>
            </div>
            <div className="df-fact">
              <i aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6.5 4.5h3l1.5 4-2 1.5a12 12 0 0 0 5 5l1.5-2 4 1.5v3c0 1-1 2-2 2C10 19.5 4.5 14 4.5 6.5c0-1 1-2 2-2z" />
                </svg>
              </i>
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            </div>
            <div className="df-fact">
              <i aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3.5" y="6" width="17" height="12" rx="2" />
                  <path d="M4 7.5l8 6 8-6" />
                </svg>
              </i>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </div>
          </div>
          <ContactForm />
        </div>
        <p className="df-note">
          For immediate assistance please call our office. This site is a recreation of the public Delivery
          Force marketing pages. Forms here do not send mail to the company.
        </p>
      </section>
      <p className="df-legal">© 2016-2026 All rights reserved. {COMPANY.legal}</p>
    </>
  );
}

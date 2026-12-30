import Link from "next/link";
import {
  SAVINGS_PERIODS,
  SAVINGS_VOLUMES,
  formatUsd,
  savingsAmount,
} from "../../lib/site-content";

export function SavingsBoard() {
  return (
    <section className="df-section gray">
      <div className="df-wrap df-center">
        <h2>
          <span>Savings</span> Calculator
        </h2>
        <p>You can earn a lot, by saving a lot</p>
        <div className="df-savings">
          <div className="df-save-card">
            <header>
              Saving Formula
              <strong>$2.25</strong>
              Residential Fee Savings / Package
            </header>
            <ul>
              {SAVINGS_PERIODS.map((period) => (
                <li key={period.label}>{period.label}</li>
              ))}
            </ul>
            <Link href="/contact-us" className="df-btn">
              Get Started Now
            </Link>
          </div>
          <div className="df-save-grid">
            {SAVINGS_VOLUMES.map((volume) => (
              <div className="df-save-col" key={volume}>
                <span>If you ship</span>
                <strong>{volume.toLocaleString("en-US")}</strong>
                <span>Packages per day</span>
                {SAVINGS_PERIODS.map((period) => (
                  <p key={period.days}>{formatUsd(savingsAmount(volume, period.days))}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

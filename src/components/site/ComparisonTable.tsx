import Link from "next/link";
import { COMPARISON_ROWS } from "../../lib/site-content";

export function ComparisonTable() {
  return (
    <section className="df-section">
      <div className="df-wrap df-center">
        <h2>
          <span>Big Shipping Advantages</span> For You
        </h2>
        <p>See it for yourself and save big on even better shipping solutions.</p>
        <div className="df-table-wrap">
          <table className="df-table">
            <thead>
              <tr>
                <th>
                  Carrier Comparison
                  <div>Savings based on package volume</div>
                </th>
                <th className="best">
                  Delivery Force
                  <div>Best Choice</div>
                </th>
                <th>
                  Carrier I
                  <div>Regional Provider</div>
                </th>
                <th>
                  Carrier II
                  <div>Regional Provider</div>
                </th>
                <th>
                  Carrier III
                  <div>National Provider</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className={index === 1 ? "best" : undefined}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="df-actions">
          <Link href="/contact-us" className="df-btn">
            Let&apos;s Go
          </Link>
          <Link href="/savings-calculator" className="df-btn">
            Savings Calculator
          </Link>
        </div>
      </div>
    </section>
  );
}

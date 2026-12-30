import { FEATURES } from "../../lib/site-content";

const ICONS = [
  <svg key="courier" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="7" r="3" />
    <path d="M5 20c1.5-4 4-6 7-6s5.5 2 7 6" />
  </svg>,
  <svg key="time" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v5l3 2" />
  </svg>,
  <svg key="gps" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.2" />
  </svg>,
  <svg key="pod" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4" y="6" width="16" height="13" rx="2" />
    <circle cx="12" cy="12.5" r="3" />
  </svg>,
  <svg key="peak" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 19V9l7-5 7 5v10" />
    <path d="M9 19v-6h6v6" />
  </svg>,
];

export function FeatureIcons({ items = FEATURES }: { items?: readonly { title: string; text: string }[] }) {
  return (
    <div className={items.length === 3 ? "df-features three" : "df-features"}>
      {items.map((item, index) => (
        <article className="df-feature" key={item.title}>
          <div className="df-icon">{ICONS[index] ?? ICONS[0]}</div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "df-logo compact" : "df-logo"}>
      <svg viewBox="0 0 72 48" aria-hidden="true">
        <path d="M8 24c8-10 14-14 22-16-4 6-5 12-4 18-6-1-12-2-18-2z" fill="#1a1a1a" />
        <path d="M64 24c-8-10-14-14-22-16 4 6 5 12 4 18 6-1 12-2 18-2z" fill="#1a1a1a" />
        <path d="M14 28c7-2 13-2 18 0-5 6-10 10-18 12 2-4 2-8 0-12z" fill="#2b2b2b" />
        <path d="M58 28c-7-2-13-2-18 0 5 6 10 10 18 12-2-4-2-8 0-12z" fill="#2b2b2b" />
        <path d="M36 8l12 7v14l-12 7-12-7V15z" fill="#ff8624" />
        <path d="M36 14l6 3.4v7.2L36 28l-6-3.4v-7.2z" fill="#fff" />
        <path d="M36 14v14M30 17.4l6 3.4 6-3.4" fill="none" stroke="#ff8624" strokeWidth="1.4" />
      </svg>
      <span className="df-wordmark">
        DELIVERY <em>FORCE</em>
      </span>
    </span>
  );
}

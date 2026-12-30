"use client";

import { FormEvent, useState } from "react";
import { lookupTracking, type TrackingHit, type TrackingMiss } from "../../lib/tracking";
import { ContactForm } from "./ContactForm";

export function TrackingPanel() {
  const [value, setValue] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [results, setResults] = useState<Array<TrackingHit | TrackingMiss>>([]);

  function onTrack(event: FormEvent) {
    event.preventDefault();
    setResults(lookupTracking(value));
  }

  return (
    <div className="df-track-wrap">
      <form className="df-track" onSubmit={onTrack}>
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Tracking ID"
          aria-label="Tracking ID"
        />
        <button type="submit" className="df-btn wide">
          TRACK
        </button>
      </form>
      <div className="df-help-row">
        <button
          type="button"
          onClick={() => {
            setHint(false);
            setHelpOpen(true);
          }}
        >
          Need Help?
        </button>
        {" | "}
        <button type="button" onClick={() => setHint((open) => !open)}>
          Multiple Tracking Numbers
        </button>
        {hint ? <div className="df-tooltip">Place tracking numbers separated by comma and click TRACK</div> : null}
      </div>
      {results.length > 0 ? (
        <div className="df-results">
          {results.map((result) => (
            <article className="df-result" key={result.id}>
              <strong>{result.id}</strong>
              <div>{result.status}</div>
              <div>{result.detail}</div>
              {"eta" in result ? <div>{result.eta}</div> : null}
            </article>
          ))}
        </div>
      ) : null}
      {helpOpen ? (
        <div className="df-modal-back" role="dialog" aria-modal="true" aria-labelledby="need-help-title">
          <div className="df-modal">
            <button type="button" className="df-modal-close" aria-label="Close" onClick={() => setHelpOpen(false)}>
              ×
            </button>
            <h2 id="need-help-title">Need Help?</h2>
            <ContactForm tone="orange" />
          </div>
        </div>
      ) : null}
    </div>
  );
}

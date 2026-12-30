import { DEMO_SHIPMENTS } from "./site-content";

export type TrackingHit = {
  id: string;
  status: string;
  detail: string;
  eta: string;
};

export type TrackingMiss = {
  id: string;
  status: "Not found";
  detail: string;
};

export function normalizeTrackingIds(raw: string): string[] {
  return raw
    .split(/[,\s]+/)
    .map((part) => part.trim().toUpperCase())
    .filter(Boolean);
}

export function lookupTracking(raw: string): Array<TrackingHit | TrackingMiss> {
  return normalizeTrackingIds(raw).map((id) => {
    const found = DEMO_SHIPMENTS.find((item) => item.id === id);
    if (found) return found;
    return {
      id,
      status: "Not found",
      detail: "No sample shipment uses that number. Try DF-1001, DF-1002, or DF-1003.",
    };
  });
}

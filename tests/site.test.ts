import { describe, expect, it } from "vitest";
import { formatUsd, savingsAmount } from "../src/lib/site-content";
import { lookupTracking, normalizeTrackingIds } from "../src/lib/tracking";

describe("savings calculator", () => {
  it("uses $2.25 per residential package", () => {
    expect(savingsAmount(100, 1)).toBe(225);
    expect(savingsAmount(500, 5)).toBe(5625);
    expect(savingsAmount(2500, 250)).toBe(1406250);
    expect(formatUsd(225)).toBe("$225.00");
  });
});

describe("tracking lookup", () => {
  it("splits comma-separated ids", () => {
    expect(normalizeTrackingIds(" df-1001, DF-1002 ")).toEqual(["DF-1001", "DF-1002"]);
  });

  it("returns sample shipments and a miss", () => {
    const results = lookupTracking("DF-1001, missing");
    expect(results[0]).toMatchObject({ id: "DF-1001", status: "Out for delivery" });
    expect(results[1]).toMatchObject({ id: "MISSING", status: "Not found" });
  });
});

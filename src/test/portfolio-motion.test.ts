import { describe, expect, it } from "vitest";
import { OPENING_ZOOM_MS } from "../lib/portfolio-motion";

describe("Portfolio opening", () => {
  it("zooms for between three and five seconds", () => {
    expect(OPENING_ZOOM_MS).toBeGreaterThanOrEqual(3000);
    expect(OPENING_ZOOM_MS).toBeLessThanOrEqual(5000);
  });
});
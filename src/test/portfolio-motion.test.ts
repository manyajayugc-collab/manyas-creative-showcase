import { describe, expect, it } from "vitest";
import { OPENING_ZOOM_MS } from "../lib/portfolio-motion";

describe("Portfolio opening", () => {
  it("zooms into the landing image for exactly three seconds", () => {
    expect(OPENING_ZOOM_MS).toBe(3000);
  });
});
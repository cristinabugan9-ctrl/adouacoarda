import { describe, expect, it } from "vitest";
import { formatPrice } from "@/lib/instruments";

describe("formatPrice", () => {
  it("shows prices in lei with a dot for thousands", () => {
    expect(formatPrice(420)).toBe("420 lei");
    expect(formatPrice(1150)).toBe("1.150 lei");
  });
});

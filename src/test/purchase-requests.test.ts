import { describe, expect, it } from "vitest";
import { cardOrderSchema, cardProblem, purchaseRequestSchema } from "@/lib/purchase-requests";

const valid = {
  slug: "ukulele-harley-benton",
  name: "Ana Pop",
  phone: "0722 123 456",
  email: "",
  message: "",
  trap: "",
};

describe("purchase request rules", () => {
  it("accepts a request with only name and phone", () => {
    expect(purchaseRequestSchema.safeParse(valid).success).toBe(true);
  });

  it("requires a name and a phone number", () => {
    expect(purchaseRequestSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
    expect(purchaseRequestSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false);
  });

  it("rejects a malformed email when one is given", () => {
    expect(purchaseRequestSchema.safeParse({ ...valid, email: "ana@" }).success).toBe(false);
    expect(purchaseRequestSchema.safeParse({ ...valid, email: "ana@example.com" }).success).toBe(true);
  });
});

describe("card order rules", () => {
  const order = {
    slug: "chitara-yamaha",
    name: "Ana Pop",
    phone: "0722 123 456",
    email: "",
    address: "Str. Exemplu nr. 1, Cluj-Napoca",
    trap: "",
  };
  const now = new Date(2026, 11, 16);
  const card = { number: "4242 4242 4242 4242", expiry: "12/30", cvc: "123" };

  it("requires a delivery address", () => {
    expect(cardOrderSchema.safeParse(order).success).toBe(true);
    expect(cardOrderSchema.safeParse({ ...order, address: "" }).success).toBe(false);
  });

  it("accepts the test card and rejects a mistyped number", () => {
    expect(cardProblem(card, now)).toBeNull();
    expect(cardProblem({ ...card, number: "4242 4242 4242 4241" }, now)).toBe(
      "Numărul cardului nu este valid.",
    );
  });

  it("rejects an expired card but accepts one expiring this month", () => {
    expect(cardProblem({ ...card, expiry: "11/26" }, now)).toBe("Cardul este expirat.");
    expect(cardProblem({ ...card, expiry: "12/26" }, now)).toBeNull();
  });

  it("rejects a bad CVC", () => {
    expect(cardProblem({ ...card, cvc: "12" }, now)).toBe("Codul CVC are 3 sau 4 cifre.");
  });
});

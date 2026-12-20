import { createServerFn } from "@tanstack/react-start";
import { cardOrderSchema, purchaseRequestSchema } from "./purchase-requests";
import { storePurchaseRequest } from "./purchase-requests.server";

export const submitPurchaseRequest = createServerFn({ method: "POST" })
  .inputValidator((input) => purchaseRequestSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> =>
    storePurchaseRequest({ ...data, paymentMethod: "request" }),
  );

// Card details never reach the server: the payment is simulated in the browser.
export const submitCardOrder = createServerFn({ method: "POST" })
  .inputValidator((input) => cardOrderSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> =>
    storePurchaseRequest({ ...data, paymentMethod: "card" }),
  );

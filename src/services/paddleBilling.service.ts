import crypto from "crypto";
import { getTenantPrisma, prisma } from "../lib/prisma.js";

export interface PaddleCheckoutResult {
  clientToken: string;
  environment: "sandbox";
  sandboxMode: true;
  checkoutUrl?: string;
  transactionId?: string;
  priceId?: string;
  planTier: string;
  amount: number;
  trialDays: number;
}

const PADDLE_PRICE_MAP: Record<string, { monthlyPriceId: string; annualPriceId: string; monthly: number; annual: number }> = {
  STARTER: {
    monthlyPriceId: "pri_01m2jbwbynrf5kfj0v6ck2qmnx",
    annualPriceId: "pri_01m2jbwc7jygtp5hcvyy2c23f6",
    monthly: 19,
    annual: 15
  },
  GROWTH: {
    monthlyPriceId: "pri_01m2jbwctqe0zjdmyg4afkn01c",
    annualPriceId: "pri_01m2jbwd4jetxt4y6c5n9xp965",
    monthly: 49,
    annual: 39
  },
  SCALE: {
    monthlyPriceId: "pri_01m2jbwdqktbfh8vjh0t91272y",
    annualPriceId: "pri_01m2jbwe0bvz0528m87d796f9e",
    monthly: 99,
    annual: 79
  },
  ENTERPRISE: {
    monthlyPriceId: "pri_01m2jbwemq25yyqykz8t17zbn1",
    annualPriceId: "pri_01m2jbwexj5x33hena6k7wd6jv",
    monthly: 199,
    annual: 159
  },
  BASIC: {
    monthlyPriceId: "pri_01m2jbwbynrf5kfj0v6ck2qmnx",
    annualPriceId: "pri_01m2jbwc7jygtp5hcvyy2c23f6",
    monthly: 19,
    annual: 15
  },
  PRO: {
    monthlyPriceId: "pri_01m2jbwctqe0zjdmyg4afkn01c",
    annualPriceId: "pri_01m2jbwd4jetxt4y6c5n9xp965",
    monthly: 49,
    annual: 39
  }
};

export class PaddleBillingService {
  /**
   * Generates real transaction on Paddle Sandbox API for STARTER, GROWTH, SCALE, or ENTERPRISE.
   * Strictly sandbox-only — never calls production Paddle endpoints or processes real charges.
   */
  static async createCheckoutSession(
    tenantId: string,
    planTier: string,
    isAnnual: boolean
  ): Promise<PaddleCheckoutResult> {
    const PADDLE_CLIENT_TOKEN = process.env.PADDLE_CLIENT_TOKEN || "";
    const PADDLE_API_KEY = process.env.PADDLE_API_KEY;

    const normalizedTier = planTier.toUpperCase();
    const planConfig = PADDLE_PRICE_MAP[normalizedTier] || PADDLE_PRICE_MAP.GROWTH;
    const priceId = isAnnual ? planConfig.annualPriceId : planConfig.monthlyPriceId;
    const amount = isAnnual ? planConfig.annual * 12 : planConfig.monthly;

    let checkoutUrl = "";
    let transactionId = "";

    // Call Paddle Sandbox API only (never production)
    if (PADDLE_API_KEY) {
      try {
        const res = await fetch("https://sandbox-api.paddle.com/transactions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${PADDLE_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            items: [
              {
                quantity: 1,
                price_id: priceId
              }
            ],
            custom_data: {
              tenantId,
              planTier: normalizedTier
            }
          })
        });

        if (res.ok) {
          const json = await res.json();
          transactionId = json.data?.id || "";
          checkoutUrl = json.data?.checkout?.url || "";
          console.log(`[Paddle Sandbox API] Created draft transaction for tier ${normalizedTier}: ${transactionId}`);
        } else {
          const errJson = await res.json().catch(() => ({}));
          console.error(`[Paddle Sandbox API] Error creating transaction for tier ${normalizedTier}:`, errJson);
        }
      } catch (err) {
        console.error(`[Paddle Sandbox API] Fetch error for tier ${normalizedTier}:`, err);
      }
    }

    // Mark trial initiation in PostgreSQL (subscription becomes ACTIVE only on verified webhook)
    try {
      await prisma.tenant.update({
        where: { id: tenantId },
        data: { planTier: normalizedTier, subscriptionStatus: "TRIALING" }
      });
    } catch (dbErr) {
      console.error("[Paddle DB Error] Failed to update tenant planTier:", dbErr);
    }

    return {
      clientToken: PADDLE_CLIENT_TOKEN,
      environment: "sandbox",
      sandboxMode: true,
      checkoutUrl,
      transactionId,
      priceId,
      planTier: normalizedTier,
      amount,
      trialDays: 14
    };
  }

  /**
   * Verifies Paddle Billing webhook HMAC-SHA256 signature (`Paddle-Signature: ts=...;h1=...`)
   * using timing-safe comparison against the raw request body.
   */
  static verifyWebhookSignature(
    rawBody: Buffer | undefined,
    signatureHeader: string | undefined
  ): boolean {
    const secret = process.env.PADDLE_WEBHOOK_SECRET?.trim();
    if (!secret || !rawBody || !signatureHeader) {
      return false;
    }

    const parts = signatureHeader.split(";").reduce<Record<string, string>>((acc, part) => {
      const idx = part.indexOf("=");
      if (idx > 0) {
        acc[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
      }
      return acc;
    }, {});

    const ts = parts["ts"];
    const h1 = parts["h1"];
    if (!ts || !h1) {
      return false;
    }

    const signedPayload = `${ts}:${rawBody.toString("utf8")}`;
    const expectedHex = crypto.createHmac("sha256", secret).update(signedPayload).digest("hex");

    const expectedBuf = Buffer.from(expectedHex, "hex");
    const receivedBuf = Buffer.from(h1, "hex");
    if (expectedBuf.length !== receivedBuf.length) {
      return false;
    }

    return crypto.timingSafeEqual(expectedBuf, receivedBuf);
  }

  /**
   * Activates a subscription in LedgerPulse DB after successful Paddle Checkout / Webhook
   */
  static async activateSubscription(tenantId: string, planTier: string): Promise<void> {
    try {
      await prisma.tenant.update({
        where: { id: tenantId },
        data: { planTier: planTier.toUpperCase(), subscriptionStatus: "ACTIVE" }
      });
      console.log(`[Paddle DB] Subscription activated for tenant ${tenantId} on tier ${planTier}`);
    } catch (err) {
      console.error(`[Paddle DB Error] Failed activating subscription for tenant ${tenantId}:`, err);
    }
  }

  /**
   * Process incoming Paddle Webhook Events (transaction.payment_failed, subscription.canceled, etc.)
   */
  static async handleWebhookEvent(eventType: string, payload: any): Promise<void> {
    console.log(`[Paddle Webhook] Processing event: ${eventType}`);

    const tenantId = payload?.data?.custom_data?.tenantId;
    if (!tenantId) {
      console.warn(`[Paddle Webhook] Missing tenantId in custom_data for event ${eventType}`);
      return;
    }

    try {
      if (eventType === "transaction.payment_failed" || eventType === "subscription.past_due") {
        await prisma.tenant.update({
          where: { id: tenantId },
          data: { subscriptionStatus: "PAST_DUE" }
        });
        console.log(`[Paddle Webhook] Tenant ${tenantId} marked as PAST_DUE (Dunning grace period started)`);
      } else if (eventType === "subscription.canceled") {
        await prisma.tenant.update({
          where: { id: tenantId },
          data: { subscriptionStatus: "CANCELED" }
        });
        console.log(`[Paddle Webhook] Tenant ${tenantId} subscription CANCELED post dunning window`);
      } else if (eventType === "transaction.completed" || eventType === "subscription.activated") {
        await prisma.tenant.update({
          where: { id: tenantId },
          data: { subscriptionStatus: "ACTIVE" }
        });
        console.log(`[Paddle Webhook] Tenant ${tenantId} subscription activated / renewed`);
      }
    } catch (err) {
      console.error(`[Paddle Webhook Error] Failed processing event ${eventType}:`, err);
    }
  }
}

export interface EmailTemplate {
  subject: string;
  htmlContent: string;
  textContent: string;
}

const escapeHtml = (input: string): string =>
  input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export function buildWelcomeEmail(params: {
  firstName?: string;
  dashboardUrl?: string;
}): EmailTemplate {
  const safeName = escapeHtml(params.firstName?.trim() || "Seller");
  const dashboardUrl = params.dashboardUrl || "https://ledger-pulse-five.vercel.app/";

  return {
    subject: "Welcome to LedgerPulse — Know Your Real Profit. Grow Smarter.",
    textContent: [
      `Hi ${params.firstName?.trim() || "Seller"},`,
      "",
      "Welcome to LedgerPulse! We're excited to help you replace messy spreadsheets with real-time net profit tracking.",
      "",
      "Get started in 3 quick steps:",
      "1. Connect your Shopify or Etsy store from Integrations.",
      "2. Add your unit COGS and packaging overhead in Products & COGS (or upload a CSV).",
      "3. Open Executive Analytics to view true Net Profit, Margin %, and ad spend.",
      "",
      `Open LedgerPulse: ${dashboardUrl}`,
      "",
      "Know Your Real Profit. Grow Smarter.",
      "— The LedgerPulse Team",
    ].join("\n"),
    htmlContent: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#090d16;font-family:Arial,Helvetica,sans-serif;color:#f1f5f9;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#090d16;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#111827;border:1px solid #1f2937;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px;background:linear-gradient(135deg,#4f46e5,#9333ea);color:#ffffff;">
              <h1 style="margin:0;font-size:22px;font-weight:800;">LedgerPulse</h1>
              <p style="margin:6px 0 0;font-size:12px;color:#e0e7ff;">Know Your Real Profit. Grow Smarter.</p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;font-size:14px;line-height:1.6;color:#cbd5e1;">
              <p style="margin:0 0 14px;color:#f1f5f9;font-weight:600;">Hi ${safeName},</p>
              <p style="margin:0 0 16px;">Welcome to <strong style="color:#ffffff;">LedgerPulse</strong>! You're now on our list to get practical profit-tracking insights and early access updates.</p>
              <p style="margin:0 0 10px;color:#f1f5f9;font-weight:600;">Get started in 3 quick steps:</p>
              <ol style="margin:0 0 22px;padding-left:20px;color:#cbd5e1;">
                <li style="margin-bottom:6px;">Connect your <strong>Shopify</strong> or <strong>Etsy</strong> store in Integrations.</li>
                <li style="margin-bottom:6px;">Enter your unit COGS &amp; packaging overhead (or upload a CSV).</li>
                <li>Open <strong>Executive Analytics</strong> to see true Net Profit &amp; Margins.</li>
              </ol>
              <p style="margin:0 0 24px;">
                <a href="${escapeHtml(dashboardUrl)}" style="display:inline-block;padding:12px 24px;background:#6366f1;color:#ffffff;text-decoration:none;font-weight:700;border-radius:10px;">Open LedgerPulse</a>
              </p>
              <p style="margin:0;font-size:12px;color:#64748b;">You received this email because you opted in on LedgerPulse. Reply anytime or unsubscribe whenever you wish.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  };
}

export function buildAbandonedCheckoutEmail(params: {
  firstName?: string;
  planName?: string;
  billingUrl?: string;
}): EmailTemplate {
  const safeName = escapeHtml(params.firstName?.trim() || "there");
  const safePlan = escapeHtml(params.planName?.trim() || "Growth Plan");
  const billingUrl = params.billingUrl || "https://ledger-pulse-five.vercel.app/billing";

  return {
    subject: "Still deciding on your LedgerPulse plan?",
    textContent: [
      `Hi ${params.firstName?.trim() || "there"},`,
      "",
      `It looks like you started exploring the LedgerPulse ${params.planName?.trim() || "Growth Plan"} but didn't finish checkout.`,
      "Remember: every plan includes a 14-day free trial so you can track real COGS, fees, and ad spend risk-free.",
      "",
      `Complete your setup: ${billingUrl}`,
      "",
      "Know Your Real Profit. Grow Smarter.",
      "— The LedgerPulse Team",
    ].join("\n"),
    htmlContent: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#090d16;font-family:Arial,Helvetica,sans-serif;color:#f1f5f9;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#090d16;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#111827;border:1px solid #1f2937;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:24px 32px;border-bottom:1px solid #1f2937;">
              <h1 style="margin:0;font-size:20px;color:#a5b4fc;font-weight:800;">LedgerPulse</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;font-size:14px;line-height:1.6;color:#cbd5e1;">
              <p style="margin:0 0 14px;color:#f1f5f9;font-weight:600;">Hi ${safeName},</p>
              <p style="margin:0 0 16px;">It looks like you started setting up your <strong style="color:#ffffff;">${safePlan}</strong> on LedgerPulse but didn't finish checkout.</p>
              <p style="margin:0 0 22px;">Every plan starts with a <strong style="color:#10b981;">14-day free trial</strong>, so you can connect your store, calculate SKU-level COGS, and spot hidden profit leaks before paying anything.</p>
              <p style="margin:0 0 24px;">
                <a href="${escapeHtml(billingUrl)}" style="display:inline-block;padding:12px 24px;background:#10b981;color:#052e16;text-decoration:none;font-weight:700;border-radius:10px;">Complete Your Setup</a>
              </p>
              <p style="margin:0;font-size:12px;color:#64748b;">Need help choosing a plan? Reply to this email. You may unsubscribe at any time.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
  };
}

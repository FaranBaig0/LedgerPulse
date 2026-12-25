import { buildWelcomeEmail, EmailTemplate } from "./emailTemplates.js";

const BREVO_API_BASE = "https://api.brevo.com/v3";

export interface BrevoSendResult {
  configured: boolean;
  sent: boolean;
  contactSaved: boolean;
  messageId?: string;
}

export class BrevoEmailService {
  static isConfigured(): boolean {
    return Boolean(process.env.BREVO_API_KEY?.trim() && process.env.BREVO_SENDER_EMAIL?.trim());
  }

  private static getHeaders(): Record<string, string> {
    const apiKey = process.env.BREVO_API_KEY?.trim();
    if (!apiKey) {
      throw new Error("BREVO_API_KEY is not configured.");
    }
    return {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    };
  }

  /**
   * Saves an opted-in contact in Brevo Contacts (idempotent via updateEnabled: true).
   */
  static async upsertContact(email: string, firstName?: string): Promise<boolean> {
    if (!this.isConfigured()) return false;

    const listIdRaw = process.env.BREVO_LIST_ID?.trim();
    const listId = listIdRaw ? parseInt(listIdRaw, 10) : NaN;

    const body: Record<string, unknown> = {
      email: email.toLowerCase(),
      updateEnabled: true,
      attributes: {
        ...(firstName ? { FIRSTNAME: firstName } : {}),
        OPT_IN_SOURCE: "LedgerPulse Landing Page",
      },
      ...(Number.isInteger(listId) && listId > 0 ? { listIds: [listId] } : {}),
    };

    const res = await fetch(`${BREVO_API_BASE}/contacts`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(body),
    });

    if (!res.ok && res.status !== 204) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Brevo contact save failed (${res.status}): ${errText}`);
    }
    return true;
  }

  /**
   * Sends a transactional email through Brevo REST API v3.
   */
  static async sendTransactionalEmail(
    toEmail: string,
    template: EmailTemplate,
    toName?: string
  ): Promise<{ messageId?: string }> {
    const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim();
    const senderName = process.env.BREVO_SENDER_NAME?.trim() || "LedgerPulse";

    if (!senderEmail) {
      throw new Error("BREVO_SENDER_EMAIL is not configured.");
    }

    const res = await fetch(`${BREVO_API_BASE}/smtp/email`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: toEmail.toLowerCase(), ...(toName ? { name: toName } : {}) }],
        subject: template.subject,
        htmlContent: template.htmlContent,
        textContent: template.textContent,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Brevo email send failed (${res.status}): ${errText}`);
    }

    const json = (await res.json().catch(() => ({}))) as { messageId?: string };
    return { messageId: json.messageId };
  }

  /**
   * Handles a validated, explicitly consented newsletter/waitlist signup.
   */
  static async handleSubscriberSignup(email: string, firstName?: string): Promise<BrevoSendResult> {
    if (!this.isConfigured()) {
      return {
        configured: false,
        sent: false,
        contactSaved: false,
      };
    }

    const contactSaved = await this.upsertContact(email, firstName);
    const welcomeTemplate = buildWelcomeEmail({
      firstName,
      dashboardUrl: process.env.FRONTEND_URL || "https://ledger-pulse-five.vercel.app/",
    });
    const { messageId } = await this.sendTransactionalEmail(email, welcomeTemplate, firstName);

    return {
      configured: true,
      sent: true,
      contactSaved,
      messageId,
    };
  }
}

import { Request, Response, NextFunction } from "express";
import { SubscribeEmailSchema } from "./email.schema.js";
import { BrevoEmailService } from "../../services/brevoEmail.service.js";
import {
  buildAbandonedCheckoutEmail,
  buildWelcomeEmail,
} from "../../services/emailTemplates.js";

export class EmailController {
  /**
   * GET /api/v1/email/status
   * Safe readiness check — never exposes API keys or secrets.
   */
  static getStatus(_req: Request, res: Response): void {
    res.status(200).json({
      success: true,
      data: {
        provider: "brevo",
        configured: BrevoEmailService.isConfigured(),
      },
    });
  }

  /**
   * POST /api/v1/email/subscribe
   * Validates email + explicit consent, stores contact in Brevo, and sends Welcome email.
   */
  static async subscribe(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, name } = SubscribeEmailSchema.parse(req.body);

      const result = await BrevoEmailService.handleSubscriberSignup(email, name);

      if (!result.configured) {
        res.status(503).json({
          success: false,
          error: "EMAIL_PROVIDER_NOT_CONFIGURED",
          message:
            "Email service is not configured yet. Add BREVO_API_KEY and BREVO_SENDER_EMAIL in backend environment variables.",
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: "Subscribed successfully! Please check your inbox for the welcome email.",
        data: {
          contactSaved: result.contactSaved,
          sent: result.sent,
          messageId: result.messageId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/email/templates
   * Returns preview metadata & HTML templates for Welcome and Abandoned Checkout emails.
   */
  static getTemplates(_req: Request, res: Response): void {
    const welcome = buildWelcomeEmail({ firstName: "Seller" });
    const abandonedCheckout = buildAbandonedCheckoutEmail({
      firstName: "Seller",
      planName: "Growth Plan",
    });

    res.status(200).json({
      success: true,
      data: {
        welcome,
        abandonedCheckout,
      },
    });
  }
}

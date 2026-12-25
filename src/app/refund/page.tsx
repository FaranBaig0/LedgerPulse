import Link from "next/link";
import type { Metadata } from "next";
import { TrendingUp, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "LedgerPulse free trial, cancellation, and refund policy.",
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-200 px-4 sm:px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-5">
          <Link href="/" className="flex items-center gap-2 text-indigo-400 text-sm font-semibold hover:underline">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-indigo-400" />
            <span className="font-bold gradient-text">LedgerPulse</span>
          </div>
        </div>

        <article className="space-y-6 text-sm leading-relaxed text-slate-300">
          <header className="space-y-2">
            <h1 className="text-3xl font-extrabold text-white">Refund &amp; Cancellation Policy</h1>
            <p className="text-xs text-slate-500">Effective Date: December 25, 2026</p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. 14-Day Free Trial</h2>
            <p>
              All LedgerPulse subscription tiers include a 14-day free trial. You may cancel anytime before the trial
              ends without charge.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Sandbox Test Environment</h2>
            <p>
              During academic evaluation, checkout uses Paddle Sandbox test mode only. No real money is collected, so
              sandbox test transactions do not incur actual charges.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Future Live Subscriptions</h2>
            <p>
              When live billing launches, subscription cancellations take effect at the end of the current billing cycle.
              Refund requests for accidental duplicate charges may be submitted to{" "}
              <a href="mailto:support@ledgerpulse.app" className="text-indigo-400 hover:underline">
                support@ledgerpulse.app
              </a>{" "}
              within 7 days of billing.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}

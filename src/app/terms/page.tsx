import Link from "next/link";
import type { Metadata } from "next";
import { TrendingUp, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of service governing the use of the LedgerPulse SaaS platform.",
};

export default function TermsPage() {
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
            <h1 className="text-3xl font-extrabold text-white">Terms &amp; Conditions</h1>
            <p className="text-xs text-slate-500">Effective Date: December 25, 2026</p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing or creating an account on LedgerPulse, you agree to be bound by these Terms &amp; Conditions
              and our Privacy Policy.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Academic &amp; Sandbox Notice</h2>
            <p>
              LedgerPulse is currently operated as a University of Lahore Software Engineering final project
              (CS17402). Billing operates strictly in Paddle Sandbox test mode—no real customer payments are processed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Accuracy of Financial Estimates</h2>
            <p>
              LedgerPulse calculates profit estimates based on the COGS, fees, and ad spend data supplied by you and
              connected platforms. It does not constitute certified accounting, tax, or legal advice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Acceptable Use</h2>
            <p>
              Users may not attempt unauthorized access, scrape other tenants’ data, or disrupt platform queues and
              webhook endpoints.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { TrendingUp, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LedgerPulse collects, protects, and uses merchant account and store integration data.",
};

export default function PrivacyPolicyPage() {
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
            <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
            <p className="text-xs text-slate-500">Effective Date: December 25, 2026</p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Information We Collect</h2>
            <p>
              When you register for LedgerPulse, we collect your store/business name, email address, hashed password,
              and preferred base currency. If you connect Shopify, Etsy, Meta Ads, or Google Ads, we store only the
              API data required to calculate COGS, platform fees, ad spend, and net profit metrics.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Security &amp; Tenant Isolation</h2>
            <p>
              Passwords are hashed with bcrypt, third-party OAuth tokens are encrypted using AES-256-GCM, and database
              queries are scoped by tenant ID so each merchant can only access their own records.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Analytics &amp; Email Communications</h2>
            <p>
              We may use privacy-conscious analytics (such as Microsoft Clarity when enabled) to improve usability, and
              we only send marketing emails to users who explicitly opt in. You may unsubscribe at any time.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Contact &amp; Data Deletion</h2>
            <p>
              You may disconnect any store integration or request account deletion by emailing{" "}
              <a href="mailto:support@ledgerpulse.app" className="text-indigo-400 hover:underline">
                support@ledgerpulse.app
              </a>.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}

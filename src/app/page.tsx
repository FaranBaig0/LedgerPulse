import Link from "next/link";
import {
  TrendingUp,
  ArrowRight,
  Store,
  Package,
  PieChart,
  Megaphone,
  Globe,
  ShieldCheck,
  Check,
  ChevronDown,
  Mail,
} from "lucide-react";
import { EmailSignupForm } from "../components/EmailSignupForm";

const FEATURES = [
  {
    icon: Store,
    title: "Multi-Channel Store Sync",
    description:
      "Connect Shopify (OAuth & webhooks) and Etsy (Open API v3 PKCE) inside one unified profit dashboard.",
  },
  {
    icon: Package,
    title: "SKU-Level COGS & CSV Upload",
    description:
      "Track unit cost, packaging overhead, and immutable order-time COGS snapshots so historical margins never drift.",
  },
  {
    icon: PieChart,
    title: "Automated Fee Engine",
    description:
      "Integer-cent tracking for transaction fees, listing fees, payment gateway cuts, regulatory fees, and refunds.",
  },
  {
    icon: Megaphone,
    title: "Meta & Google Ad Spend",
    description:
      "Daily ad spend synchronization to measure true Net Profit and POAS (Profit on Ad Spend) beside every order.",
  },
  {
    icon: Globe,
    title: "Multi-Currency (incl. PKR)",
    description:
      "Switch your reporting display seamlessly between USD ($), GBP (£), EUR (€), and Pakistani Rupees (PKR).",
  },
  {
    icon: ShieldCheck,
    title: "Multi-Tenant Security",
    description:
      "Row-level tenant isolation via Prisma, JWT authentication, and AES-256-GCM encrypted platform tokens.",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: 19,
    annual: 15,
    orders: "Up to 200 orders/mo",
    channels: "1 Store (Shopify or Etsy)",
    features: ["Static Unit COGS & CSV upload", "Shopify / Etsy fee extraction", "30-day profit history"],
    popular: false,
  },
  {
    name: "Growth",
    price: 49,
    annual: 39,
    orders: "Up to 1,000 orders/mo",
    channels: "Up to 3 Stores",
    features: ["Everything in Starter", "Meta Ads daily sync", "1-year profit history"],
    popular: true,
  },
  {
    name: "Scale",
    price: 99,
    annual: 79,
    orders: "Up to 3,000 orders/mo",
    channels: "Up to 6 Stores",
    features: ["Everything in Growth", "Google Ads spend sync", "Multi-currency reporting"],
    popular: false,
  },
  {
    name: "Enterprise",
    price: 199,
    annual: 159,
    orders: "5,000+ orders/mo",
    channels: "Unlimited Stores",
    features: ["Everything in Scale", "Custom ERP/FIFO workflows", "Priority support SLA"],
    popular: false,
  },
];

const FAQS = [
  {
    q: "How is LedgerPulse different from Shopify or Etsy's built-in analytics?",
    a: "Store dashboards highlight gross revenue. LedgerPulse deducts product COGS, packaging overhead, exact platform & payment gateway fees, and daily Meta/Google ad spend to show your true net profit per day and per SKU.",
  },
  {
    q: "Does LedgerPulse support Pakistani Rupees (PKR)?",
    a: "Yes. You can format your dashboard in USD ($), GBP (£), EUR (€), or PKR (Rs) at any time from the top navigation bar.",
  },
  {
    q: "What happens if my supplier changes a product's cost later?",
    a: "LedgerPulse stores an immutable cogsAtOrderCents snapshot at order creation time, so updating today's COGS never corrupts last month's historical profit report.",
  },
  {
    q: "Will I be charged during the 14-day free trial?",
    a: "No. Every plan includes a 14-day free trial, and current billing runs in Paddle Sandbox test mode while the venture is in academic evaluation.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/25">
              <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-indigo-400" />
              </div>
            </div>
            <span className="font-bold text-lg tracking-tight gradient-text">LedgerPulse</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:text-white hover:bg-slate-900 border border-slate-800 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25 transition-all"
            >
              Start Free
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-6">
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[36rem] h-[20rem] rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <span>Built for Shopify, Etsy &amp; POD Sellers</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Know Your Real Profit.{" "}
              <span className="gradient-text">Grow Smarter.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Stop guessing your margins from revenue-only dashboards. LedgerPulse automatically tracks{" "}
              <strong className="text-white">unit COGS, platform fees, and daily ad spend</strong> across Shopify and
              Etsy—down to the individual SKU, in integer cents.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/register"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/analytics"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-100 font-semibold text-sm transition-colors"
              >
                Open Dashboard
              </Link>
            </div>

            {/* Profit Formula Highlight Card */}
            <div className="mt-10 glass-card rounded-2xl p-5 sm:p-6 border border-slate-800 max-w-3xl mx-auto">
              <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-400 mb-2">
                True Net Profit Formula
              </p>
              <p className="text-sm sm:text-base font-mono text-slate-200">
                <span className="gradient-text-emerald font-bold">Net Profit</span> = Gross Revenue − (COGS + Platform Fees + Daily Ad Spend)
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 sm:py-20 px-4 sm:px-6 border-t border-slate-800/60">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Everything Needed to Spot Hidden Profit Leaks
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Engineered for independent merchants who outgrew messy spreadsheets and notebook tracking.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800/80 space-y-3"
                  >
                    <div className="h-10 w-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">{feat.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{feat.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-16 sm:py-20 px-4 sm:px-6 border-t border-slate-800/60">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Simple, Transparent SaaS Pricing
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Every plan includes a 14-day free trial and 20% discount on annual billing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`glass-card p-6 rounded-2xl flex flex-col justify-between gap-6 ${
                    plan.popular
                      ? "border-2 border-indigo-500 bg-indigo-950/20 shadow-xl shadow-indigo-500/15"
                      : "border border-slate-800"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      {plan.popular && (
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                          Recommended
                        </span>
                      )}
                      <h3 className="text-lg font-extrabold text-white">{plan.name}</h3>
                    </div>

                    <div>
                      <span className="text-3xl font-black text-white">${plan.price}</span>
                      <span className="text-xs text-slate-400"> / month</span>
                      <p className="text-[11px] text-emerald-400 mt-1">
                        Or ${plan.annual}/mo billed annually
                      </p>
                    </div>

                    <div className="text-xs text-slate-300 space-y-1 border-y border-slate-800/80 py-3">
                      <p className="font-semibold">{plan.orders}</p>
                      <p className="text-slate-400">{plan.channels}</p>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-300">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/register"
                    className={`w-full py-2.5 rounded-xl text-center text-xs font-semibold transition-all ${
                      plan.popular
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-md shadow-indigo-500/20"
                        : "bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200"
                    }`}
                  >
                    Start Free Trial
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 sm:py-20 px-4 sm:px-6 border-t border-slate-800/60">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="glass-card rounded-2xl border border-slate-800 p-5 group"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-sm text-white">
                    <span>{item.q}</span>
                    <ChevronDown className="h-4 w-4 text-slate-400 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-sm text-slate-400 mt-3 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Email Signup & Contact Section */}
        <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 border-t border-slate-800/60">
          <div className="max-w-3xl mx-auto glass-card rounded-3xl border border-indigo-500/30 bg-indigo-950/15 p-8 sm:p-12 text-center space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Ready to See Your Real Profit?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
                Join our early-access email list for profit-tracking tips, or create your free tenant account in under a minute.
              </p>
            </div>

            <EmailSignupForm />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-slate-800/60">
              <Link
                href="/register"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-xs transition-colors"
              >
                Create Free Account
              </Link>
              <a
                href="mailto:support@ledgerpulse.app"
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-indigo-400" />
                <span>Contact Team</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Policy Links */}
      <footer className="border-t border-slate-800/80 py-10 px-4 sm:px-6 bg-slate-950/60">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-indigo-400" />
            <span className="font-semibold text-slate-200">LedgerPulse</span>
            <span>— Know Your Real Profit. Grow Smarter.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
            <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
          </div>
        </div>
        <p className="text-center text-[11px] text-slate-600 mt-6">
          © 2026 LedgerPulse. University of Lahore — E-Commerce (CS17402) Final Project.
        </p>
      </footer>
    </div>
  );
}

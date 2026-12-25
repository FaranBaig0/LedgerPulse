"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { apiUrl } from "../lib/api";

export function EmailSignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    if (!consent) {
      setStatus({
        type: "error",
        message: "Please confirm your consent to receive updates from LedgerPulse.",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(apiUrl("/api/v1/email/subscribe"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || undefined,
          email: trimmedEmail,
          consent: true,
        }),
      });

      const json = await response.json().catch(() => null);

      if (response.ok && json?.success) {
        setStatus({
          type: "success",
          message:
            json.message ||
            "Thanks for subscribing! Please check your inbox for your welcome email.",
        });
        setName("");
        setEmail("");
        setConsent(false);
      } else {
        setStatus({
          type: "error",
          message: json?.message || "Could not complete signup. Please try again shortly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Unable to reach the email server right now. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto text-left" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="lp-signup-name" className="block text-xs font-medium text-slate-300 mb-1">
            First Name (optional)
          </label>
          <input
            id="lp-signup-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Hamza"
            maxLength={80}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="lp-signup-email" className="block text-xs font-medium text-slate-300 mb-1">
            Email Address <span className="text-rose-400">*</span>
          </label>
          <div className="relative">
            <Mail className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
            <input
              id="lp-signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seller@yourstore.com"
              required
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-400 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
        />
        <span>
          I agree to receive product updates and profit-tracking tips from LedgerPulse in accordance with the{" "}
          <Link href="/privacy" className="text-indigo-400 hover:underline">
            Privacy Policy
          </Link>
          . I can unsubscribe at any time.
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-60 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all"
      >
        <span>{loading ? "Subscribing..." : "Get Free Profit Tips & Early Access"}</span>
        <ArrowRight className="h-4 w-4" />
      </button>

      {status && (
        <div
          role="alert"
          className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
            status.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-rose-500/10 border-rose-500/30 text-rose-300"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          )}
          <span>{status.message}</span>
        </div>
      )}
    </form>
  );
}

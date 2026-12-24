
"use client";

import { useState } from "react";
import type { PublicReport } from "@/types/report";

interface ShareReportProps {
  report: PublicReport;
}

export default function ShareReport({
  report,
}: ShareReportProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [reportUrl, setReportUrl] = useState("");
  const [message, setMessage] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setReportUrl("");

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          report,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setReportUrl(data.reportUrl);
      setEmailSent(data.emailSent);
      setMessage(data.message);

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to share report."
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(reportUrl);
      setMessage("Report link copied successfully!");
    } catch {
      setMessage("Unable to copy the link.");
    }
  }

  return (
    <section className="mx-auto mt-14 max-w-4xl rounded-2xl border border-white/10 bg-[#101725] p-6 md:p-8">

      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
          Report Sharing
        </p>

        <h2 className="text-2xl font-bold">
          Save & Share Your Report
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Get your AI savings report delivered directly
          to your email.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Your Email Address
          </label>

          <input
            type="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/10 bg-[#080B14] px-4 py-3 text-white outline-none transition focus:border-cyan-400"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? "Saving Your Report..."
            : "Save & Send Report"}
        </button>

      </form>

      {message && (
        <p
          className={`mt-5 rounded-lg p-3 text-sm ${
            emailSent
              ? "bg-emerald-500/10 text-emerald-400"
              : reportUrl
                ? "bg-amber-500/10 text-amber-400"
                : "bg-red-500/10 text-red-400"
          }`}
        >
          {message}
        </p>
      )}

      {reportUrl && (
        <div className="mt-7 border-t border-white/10 pt-6">

          <h3 className="mb-2 font-semibold">
            Your Public Report Link
          </h3>

          <p className="mb-4 text-sm text-gray-400">
            Anyone with this link can view your report.
            Your email address and company name are not
            included in the public report.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
              readOnly
              value={reportUrl}
              className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#080B14] px-3 py-3 text-sm text-gray-300"
            />

            <button
              type="button"
              onClick={copyLink}
              className="rounded-lg border border-cyan-400 px-5 py-3 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400/10"
            >
              Copy Link
            </button>

          </div>
        </div>
      )}

    </section>
  );
}

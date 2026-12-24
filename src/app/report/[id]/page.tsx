import { Suspense } from "react";
import { notFound } from "next/navigation";

import { connectDB } from "@/lib/db";
import Report from "@/models/Report";
import type { PublicReport } from "@/types/report";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function ReportContent({ params }: PageProps) {
  const { id } = await params;

  // Validate generated public ID
  if (!/^[a-f0-9]{32}$/.test(id)) {
    notFound();
  }

  await connectDB();

  // Fetch only public information
  const savedReport = await Report.findOne({
    publicId: id,
  })
    .select("publicReport createdAt -_id")
    .lean();

  if (!savedReport) {
    notFound();
  }

  const report = savedReport.publicReport as PublicReport;

  const monthlySavings =
    report.currentMonthlySpend -
    report.optimizedMonthlySpend;

  const annualSavings = monthlySavings * 12;

  const money = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <main className="min-h-screen bg-[#080B14] px-4 py-16 text-white">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Shared AI Cost Report
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            AI Savings Report
          </h1>

          <p className="mt-3 text-gray-400">
            View the AI workload cost analysis and optimisation recommendations.
          </p>
        </div>

        {/* Savings Metrics */}
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            {
              title: "Current Monthly Spending",
              value: report.currentMonthlySpend,
            },
            {
              title: "Optimised Monthly Spending",
              value: report.optimizedMonthlySpend,
            },
            {
              title: "Monthly Savings",
              value: monthlySavings,
            },
            {
              title: "Annual Savings",
              value: annualSavings,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#101725] p-6"
            >
              <p className="text-sm text-gray-400">
                {item.title}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-cyan-400">
                {money(item.value)}
              </h2>
            </div>
          ))}
        </div>

        {/* Model Recommendations */}
        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold">
            Recommended AI Models
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {report.recommendedModels.slice(0, 3).map((model) => (
              <div
                key={model.name}
                className="rounded-2xl border border-white/10 bg-[#101725] p-6"
              >
                <h3 className="text-lg font-bold">
                  {model.name}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  {model.provider}
                </p>

                <p className="mt-5 text-cyan-400">
                  {money(model.monthlyCost)} / month
                </p>

                {model.reason && (
                  <p className="mt-3 text-sm text-gray-400">
                    {model.reason}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Optimisation Savings */}
        <section className="mt-12 rounded-2xl border border-white/10 bg-[#101725] p-6">
          <h2 className="mb-6 text-2xl font-bold">
            Savings by Optimisation Technique
          </h2>

          {report.techniqueSavings.map((item) => {
            const maxSavings = Math.max(
              ...report.techniqueSavings.map(
                (saving) => saving.savings
              ),
              1
            );

            return (
              <div key={item.technique} className="mb-5">
                <div className="mb-2 flex justify-between text-sm">
                  <span>{item.technique}</span>
                  <span className="text-emerald-400">
                    {money(item.savings)}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-cyan-400"
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(100, (item.savings / maxSavings) * 100)
                      )}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        <p className="mt-10 text-center text-sm text-gray-500">
          Shared AI Savings Report
        </p>

      </div>
    </main>
  );
}

export default function PublicReportPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#080B14] text-cyan-400">
          Loading AI savings report...
        </main>
      }
    >
      <ReportContent params={params} />
    </Suspense>
  );
}
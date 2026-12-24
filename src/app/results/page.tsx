
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  DollarSign,
  Gauge,
  Lightbulb,
  TrendingDown,
  Zap,
} from "lucide-react";

import { MODEL_PRICING } from "@/lib/calculateCost";

interface Workload {
  provider: string;
  model: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  repeatedPrompt: number;
  batchRequests: number;
}

interface CostResult {
  currentMonthlyCost: number;
  modelDowngradeSavings: number;
  cachingSavings: number;
  batchSavings: number;
  routingSavings: number;
  meterlineSavings: number;
  finalMonthlyCost: number;
  totalSavings: number;
  savingsPercentage: number;
}

interface Report {
  workload: Workload;
  result: CostResult;
}

const currency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);

export default function ResultsPage() {
  const [report, setReport] = useState<Report | null>(null);

  useEffect(() => {
    const savedReport = sessionStorage.getItem("tokenwise-report");

    if (!savedReport) return;

    try {
      setReport(JSON.parse(savedReport));
    } catch {
      sessionStorage.removeItem("tokenwise-report");
    }
  }, []);

  if (!report) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080B14] px-4 text-white">
        <div className="text-center">
          <Gauge className="mx-auto mb-4 text-blue-500" size={42} />

          <h1 className="text-2xl font-bold">
            No results available
          </h1>

          <p className="mt-2 text-gray-400">
            Please calculate your AI workload first.
          </p>

          <Link
            href="/calculator"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500"
          >
            <ArrowLeft size={18} />
            Go to Calculator
          </Link>
        </div>
      </main>
    );
  }

  const { workload, result } = report;

  const annualSavings = result.totalSavings * 12;

  // Compare the configured models using the same workload.
  const modelComparisons = Object.entries(MODEL_PRICING)
    .map(([name, pricing]) => {
      const inputCost =
        (workload.requestsPerMonth *
          workload.inputTokens *
          pricing.inputPricePerMillion) /
        1_000_000;

      const outputCost =
        (workload.requestsPerMonth *
          workload.outputTokens *
          pricing.outputPricePerMillion) /
        1_000_000;

      return {
        name,
        monthlyCost: inputCost + outputCost,
      };
    })
    .sort((a, b) => a.monthlyCost - b.monthlyCost)
    .slice(0, 3);

  const optimizationData = [
    {
      label: "Model downgrade",
      amount: result.modelDowngradeSavings,
      color: "bg-blue-500",
    },
    {
      label: "Prompt caching",
      amount: result.cachingSavings,
      color: "bg-purple-500",
    },
    {
      label: "Batch processing",
      amount: result.batchSavings,
      color: "bg-cyan-500",
    },
    {
      label: "Intelligent routing",
      amount: result.routingSavings,
      color: "bg-indigo-500",
    },
    {
      label: "Meterline discount",
      amount: result.meterlineSavings,
      color: "bg-green-500",
    },
  ];

  const maximumSaving = Math.max(
    ...optimizationData.map((item) => item.amount),
    1
  );

  const meterlineEligible = result.totalSavings > 1000;
  const alreadyEfficient = result.totalSavings < 50;

  return (
    <main className="min-h-screen bg-[#080B14] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/calculator"
              className="mb-5 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
            >
              <ArrowLeft size={16} />
              Back to calculator
            </Link>

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-400">
              TokenWise / Analysis Report
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Your AI savings report
            </h1>

            <p className="mt-3 text-gray-400">
              Here's how your AI workload costs could be optimized.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            <CheckCircle2 size={18} />
            Analysis completed
          </div>
        </div>

        {/* Main Metrics */}
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <MetricCard
            title="Current monthly spending"
            value={currency(result.currentMonthlyCost)}
            icon={<DollarSign size={21} />}
            color="text-gray-300"
          />

          <MetricCard
            title="Optimised monthly spending"
            value={currency(result.finalMonthlyCost)}
            icon={<TrendingDown size={21} />}
            color="text-blue-400"
          />

          <MetricCard
            title="Monthly savings"
            value={currency(result.totalSavings)}
            icon={<ArrowDownRight size={21} />}
            color="text-green-400"
            highlight
          />

          <MetricCard
            title="Estimated annual savings"
            value={currency(annualSavings)}
            icon={<Zap size={21} />}
            color="text-purple-400"
          />

        </section>

        {/* Savings Overview */}
        <section className="mt-8 grid gap-6 lg:grid-cols-3">

          <div className="rounded-2xl border border-gray-800 bg-[#0D1422] p-6 lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Optimization breakdown
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Savings contributed by each technique
                </p>
              </div>

              <TrendingDown className="text-green-400" size={23} />
            </div>

            <div className="space-y-6">
              {optimizationData.map((item) => {
                const width =
                  (item.amount / maximumSaving) * 100;

                return (
                  <div key={item.label}>
                    <div className="mb-2 flex justify-between gap-3 text-sm">
                      <span className="text-gray-300">
                        {item.label}
                      </span>

                      <span className="font-semibold text-white">
                        {currency(item.amount)}
                      </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-gray-800">
                      <div
                        className={`h-full rounded-full ${item.color} transition-all duration-700`}
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 border-t border-gray-800 pt-5">
              <div className="flex justify-between">
                <span className="text-sm text-gray-400">
                  Total estimated savings
                </span>

                <span className="font-bold text-green-400">
                  {currency(result.totalSavings)}
                </span>
              </div>
            </div>
          </div>

          {/* Savings Percentage */}
          <div className="flex flex-col justify-center rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-[#0D1422] p-6">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
              <Gauge size={25} />
            </div>

            <p className="text-sm text-gray-400">
              Potential cost reduction
            </p>

            <h2 className="mt-2 text-5xl font-bold text-white">
              {result.savingsPercentage.toFixed(1)}%
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-400">
              Estimated reduction in monthly AI spending after applying
              the selected optimization assumptions.
            </p>
          </div>

        </section>

        {/* Workload Details */}
        <section className="mt-8 rounded-2xl border border-gray-800 bg-[#0D1422] p-6">
          <h2 className="mb-5 text-lg font-bold">
            Your workload summary
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Detail label="AI provider" value={workload.provider} />
            <Detail label="Current model" value={workload.model} />
            <Detail
              label="Monthly requests"
              value={workload.requestsPerMonth.toLocaleString()}
            />
            <Detail
              label="Input tokens / request"
              value={workload.inputTokens.toLocaleString()}
            />
            <Detail
              label="Output tokens / request"
              value={workload.outputTokens.toLocaleString()}
            />
            <Detail
              label="Repeated prompts"
              value={`${workload.repeatedPrompt}%`}
            />
            <Detail
              label="Batch requests"
              value={`${workload.batchRequests}%`}
            />
          </div>
        </section>

        {/* Model Comparison */}
        <section className="mt-8 rounded-2xl border border-gray-800 bg-[#0D1422] p-6">
          <div className="mb-6 flex items-center gap-3">
            <Cpu className="text-blue-400" size={23} />

            <div>
              <h2 className="text-lg font-bold">
                AI model cost comparison
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Estimated monthly costs for the same token workload.
              </p>
            </div>
          </div>

          {modelComparisons.length === 0 ? (
            <p className="rounded-xl border border-gray-800 bg-[#080B14] p-5 text-sm text-gray-400">
              No model comparisons available. Add verified model
              pricing in MODEL_PRICING to see recommendations.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[450px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-400">
                    <th className="pb-4 font-medium">Model</th>
                    <th className="pb-4 font-medium">Monthly cost</th>
                    <th className="pb-4 font-medium">Comparison</th>
                  </tr>
                </thead>

                <tbody>
                  {modelComparisons.map((item, index) => (
                    <tr
                      key={item.name}
                      className="border-b border-gray-800/70 last:border-0"
                    >
                      <td className="py-4 font-semibold text-white">
                        {item.name}
                        {item.name.toLowerCase() ===
                          workload.model.toLowerCase() && (
                          <span className="ml-2 text-xs text-blue-400">
                            Current
                          </span>
                        )}
                        {index === 0 && (
                          <span className="ml-2 text-xs text-green-400">
                            Lowest cost
                          </span>
                        )}
                      </td>

                      <td className="py-4 text-gray-300">
                        {currency(item.monthlyCost)}
                      </td>

                      <td className="py-4">
                        {item.monthlyCost <
                        result.currentMonthlyCost ? (
                          <span className="text-green-400">
                            {currency(
                              result.currentMonthlyCost -
                                item.monthlyCost
                            )}{" "}
                            less
                          </span>
                        ) : (
                          <span className="text-gray-400">
                            Baseline or higher
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-5 text-xs leading-5 text-gray-500">
            Cost comparison is based on configured token prices only.
            It does not establish equivalent quality, latency,
            capabilities, or suitability. Validate model quality
            before switching.
          </p>
        </section>

        {/* Meterline Recommendation */}
        {meterlineEligible && (
          <section className="mt-8 rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-600/20 to-[#0D1422] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">
                  <Zap size={14} />
                  METERLINE OPPORTUNITY
                </div>

                <h2 className="text-2xl font-bold">
                  You could save over $1,000 every month!
                </h2>

                <p className="mt-3 max-w-2xl leading-6 text-gray-300">
                  Your estimated savings suggest that committed-capacity
                  optimization may be worth exploring. Consider speaking
                  with Meterline about its service and eligibility.
                </p>
              </div>

              <div className="shrink-0">
                <p className="text-sm text-gray-400">
                  Estimated annual savings
                </p>

                <p className="mt-1 text-3xl font-bold text-green-400">
                  {currency(annualSavings)}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Efficient Setup Message */}
        {alreadyEfficient && (
          <section className="mt-8 rounded-2xl border border-green-500/20 bg-green-500/10 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-1 shrink-0 text-green-400"
                size={24}
              />

              <div>
                <h2 className="text-lg font-bold text-green-400">
                  Your AI setup is already efficient!
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-300">
                  Our current assumptions indicate less than $50 in
                  potential monthly savings. There may be little
                  financial benefit in changing your setup right now.
                  Keep monitoring your usage and revisit optimization
                  as your workload grows.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 sm:flex-row">
          <p className="text-xs text-gray-500">
            TokenWise · AI Cost Intelligence
          </p>

          <Link
            href="/calculator"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Recalculate workload
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </main>
  );
}

function MetricCard({
  title,
  value,
  icon,
  color,
  highlight = false,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        highlight
          ? "border-green-500/30 bg-green-500/5"
          : "border-gray-800 bg-[#0D1422]"
      }`}
    >
      <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ${color}`}>
        {icon}
      </div>

      <p className="text-sm text-gray-400">{title}</p>

      <h3 className={`mt-2 text-2xl font-bold ${color}`}>
        {value}
      </h3>
    </div>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 break-words font-semibold text-gray-200">
        {value || "Not specified"}
      </p>
    </div>
  );
}

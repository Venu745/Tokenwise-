import type { PublicReport } from "@/types/report";
import ShareReport from "@/app/workload/ResultsDashboard";
// import ShareReport from "./ShareReport";


interface ResultsDashboardProps {
  results: PublicReport;
}

export default function ResultsDashboard({
  results,
}: ResultsDashboardProps) {

  const {
    currentMonthlySpend = 0,
    optimizedMonthlySpend = 0,
    recommendedModels = [],
    techniqueSavings = [],
  } = results;

  const monthlySavings =
    currentMonthlySpend - optimizedMonthlySpend;

  const annualSavings = monthlySavings * 12;

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(amount);

  const maxSavings = Math.max(
    ...techniqueSavings.map((item) => item.savings),
    1
  );

  const savingsPercentage =
    currentMonthlySpend > 0
      ? (monthlySavings / currentMonthlySpend) * 100
      : 0;

  return (
    <section className="px-4 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            AI Cost Intelligence
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Your AI Savings Report
          </h2>

          <p className="mt-3 text-gray-400">
            Your personalised AI spending analysis and
            optimisation recommendations.
          </p>
        </div>

        {/* Main Metrics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <MetricCard
            title="Current Monthly Spending"
            value={formatMoney(currentMonthlySpend)}
            icon="💳"
            color="text-white"
          />

          <MetricCard
            title="Optimised Monthly Spending"
            value={formatMoney(optimizedMonthlySpend)}
            icon="⚡"
            color="text-cyan-400"
          />

          <MetricCard
            title="Monthly Savings"
            value={formatMoney(monthlySavings)}
            icon="📉"
            color="text-emerald-400"
          />

          <MetricCard
            title="Annual Savings"
            value={formatMoney(annualSavings)}
            icon="🚀"
            color="text-purple-400"
          />

        </div>

        {/* Savings Overview */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 p-7">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div>
              <p className="text-sm text-gray-400">
                Potential cost reduction
              </p>

              <h3 className="mt-2 text-4xl font-bold text-emerald-400">
                {savingsPercentage.toFixed(1)}%
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Estimated reduction in your monthly AI expenses.
              </p>
            </div>

            <div className="w-full max-w-md">
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-gray-400">Current cost</span>
                <span>{formatMoney(currentMonthlySpend)}</span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                  style={{
                    width: `${Math.min(Math.max(savingsPercentage, 0), 100)}%`,
                  }}
                />
              </div>

              <div className="mt-2 flex justify-between text-sm">
                <span className="text-gray-400">Potential savings</span>
                <span className="text-emerald-400">
                  {formatMoney(monthlySavings)}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* AI Model Recommendations */}
        <div className="mt-14">
          <h3 className="mb-2 text-2xl font-bold">
            Recommended AI Models
          </h3>

          <p className="mb-6 text-sm text-gray-400">
            Top three models based on your workload and cost requirements.
          </p>

          <div className="grid gap-5 md:grid-cols-3">

            {recommendedModels.slice(0, 3).map((model, index) => (
              <div
                key={model.name}
                className="rounded-2xl border border-white/10 bg-[#101725] p-6 transition hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm text-gray-400">
                    Recommendation #{index + 1}
                  </span>

                  {index === 0 && (
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-400">
                      Best Match
                    </span>
                  )}
                </div>

                <h4 className="text-xl font-bold">
                  {model.name}
                </h4>

                <p className="mt-1 text-sm text-gray-400">
                  {model.provider}
                </p>

                <div className="my-5 border-t border-white/10" />

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Monthly Cost</span>
                    <span>{formatMoney(model.monthlyCost)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">Quality</span>
                    <span>{model.quality ?? "N/A"}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">Speed</span>
                    <span>{model.speed ?? "N/A"}</span>
                  </div>
                </div>

                {model.reason && (
                  <p className="mt-5 text-sm leading-6 text-gray-400">
                    {model.reason}
                  </p>
                )}
              </div>
            ))}

          </div>
        </div>

        {/* Top Three Model Comparison */}
        <div className="mt-14">
          <h3 className="mb-6 text-2xl font-bold">
            AI Model Comparison
          </h3>

          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[#151F30] text-gray-400">
                <tr>
                  <th className="p-5">Model</th>
                  <th className="p-5">Provider</th>
                  <th className="p-5">Monthly Cost</th>
                  <th className="p-5">Quality</th>
                  <th className="p-5">Speed</th>
                </tr>
              </thead>

              <tbody>
                {recommendedModels.slice(0, 3).map((model) => (
                  <tr
                    key={model.name}
                    className="border-t border-white/10"
                  >
                    <td className="p-5 font-semibold">
                      {model.name}
                    </td>
                    <td className="p-5 text-gray-400">
                      {model.provider}
                    </td>
                    <td className="p-5 text-cyan-400">
                      {formatMoney(model.monthlyCost)}
                    </td>
                    <td className="p-5">
                      {model.quality ?? "N/A"}
                    </td>
                    <td className="p-5">
                      {model.speed ?? "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Optimisation Techniques Chart */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#101725] p-6 md:p-8">

          <h3 className="text-2xl font-bold">
            Savings by Optimisation Technique
          </h3>

          <p className="mb-8 mt-2 text-sm text-gray-400">
            Estimated monthly savings from each optimisation method.
          </p>

          <div className="space-y-7">
            {techniqueSavings.map((item) => (
              <div key={item.technique}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="text-gray-300">
                    {item.technique}
                  </span>

                  <span className="font-semibold text-emerald-400">
                    {formatMoney(item.savings)}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                    style={{
                      width: `${Math.max(
                        0,
                        (item.savings / maxSavings) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conditional Recommendations */}
        {monthlySavings > 1000 ? (
          <div className="mt-12 rounded-2xl border border-purple-400/30 bg-gradient-to-r from-purple-500/15 to-cyan-500/10 p-8">

            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-300">
              Enterprise Opportunity
            </p>

            <h3 className="text-2xl font-bold md:text-3xl">
              You're leaving significant AI savings on the table.
            </h3>

            <p className="mt-4 max-w-3xl leading-7 text-gray-300">
              Your estimated savings exceed $1,000 per month.
              Meterline can help businesses take AI cost optimisation
              further through workload analysis, model selection,
              and ongoing cost management.
            </p>

            <p className="mt-5 text-lg font-bold text-emerald-400">
              Potential annual savings: {formatMoney(annualSavings)}
            </p>

            <p className="mt-3 text-sm text-gray-400">
              Explore Meterline's AI cost optimisation service.
            </p>
          </div>
        ) : monthlySavings < 50 && monthlySavings >= 0 ? (
          <div className="mt-12 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-8">
            <h3 className="text-2xl font-bold text-emerald-400">
              Your AI setup is already efficient!
            </h3>

            <p className="mt-3 leading-7 text-gray-300">
              Your current configuration is already cost-efficient.
              We found limited opportunities for additional savings.
              Keep monitoring your usage as your workload grows.
            </p>
          </div>
        ) : monthlySavings < 0 ? (
          <div className="mt-12 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-8">
            <h3 className="text-xl font-bold text-amber-400">
              Your optimisation needs another review.
            </h3>
            <p className="mt-3 text-gray-300">
              The recommended setup currently costs more than your
              existing setup. Review the model recommendations before
              making changes.
            </p>
          </div>
          
        ) : null}

        <ShareReport report={results} />

      </div>
    </section>
  );
  
}

interface MetricCardProps {
  title: string;
  value: string;
  icon: string;
  color: string;
}

function MetricCard({
  title,
  value,
  icon,
  color,
}: MetricCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101725] p-6 transition hover:border-cyan-400/30">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-gray-400">{title}</p>
        <span className="text-2xl">{icon}</span>
      </div>

      <h3 className={`text-2xl font-bold ${color}`}>
        {value}
      </h3>
    </div>
  );
}